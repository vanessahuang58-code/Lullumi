import { beforeEach, describe, expect, it, jest } from '@jest/globals';

// jest.mock calls below run first, so this module sees an open account service.
import {
  AccountProblem,
  changePassword,
  deleteAccount,
  getAccount,
  isSignedIn,
  logIn,
  logOut,
  signUp,
} from './session';

const mockAuth = {
  getSession: jest.fn<() => Promise<unknown>>(),
  signUp: jest.fn<(input: unknown) => Promise<unknown>>(),
  signInWithPassword: jest.fn<(input: unknown) => Promise<unknown>>(),
  updateUser: jest.fn<(input: unknown) => Promise<unknown>>(),
  signOut: jest.fn<(input: unknown) => Promise<unknown>>(),
};
const mockRpc = jest.fn<(name: string) => Promise<unknown>>();

jest.mock('./config', () => ({
  supabaseUrl: 'https://example.supabase.co',
  supabasePublishableKey: 'sb_publishable_test',
}));
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({ auth: mockAuth, rpc: mockRpc }),
}));

const user = { email: 'parent@example.com' };

beforeEach(() => {
  jest.clearAllMocks();
});

describe('who is signed in', () => {
  it('reads the saved login', async () => {
    mockAuth.getSession.mockResolvedValue({ data: { session: { user } } });
    await expect(isSignedIn()).resolves.toBe(true);
    await expect(getAccount()).resolves.toEqual({
      id: 'me',
      signedIn: true,
      email: 'parent@example.com',
    });
  });

  it('is signed out with no saved login', async () => {
    mockAuth.getSession.mockResolvedValue({ data: { session: null } });
    await expect(isSignedIn()).resolves.toBe(false);
    await expect(getAccount()).resolves.toMatchObject({ signedIn: false, email: '' });
  });
});

describe('signUp', () => {
  it('keeps the consent record with the account', async () => {
    mockAuth.signUp.mockResolvedValue({ data: { user, session: {} }, error: null });
    await expect(signUp({ email: ' parent@example.com ', password: 'moonbeam' })).resolves.toEqual({
      id: 'me',
      signedIn: true,
      email: 'parent@example.com',
    });
    expect(mockAuth.signUp).toHaveBeenCalledWith({
      email: 'parent@example.com',
      password: 'moonbeam',
      options: {
        data: { consentedAt: expect.any(String), consentVersion: expect.any(String) },
      },
    });
  });

  it('says so in plain words when the email is taken', async () => {
    mockAuth.signUp.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: 'User already registered', code: 'user_already_exists' },
    });
    const tried = signUp({ email: 'parent@example.com', password: 'moonbeam' });
    await expect(tried).rejects.toBeInstanceOf(AccountProblem);
    await expect(tried).rejects.toThrow('already has an account');
  });

  it('keeps the time the parent gave their OK, when they gave it earlier', async () => {
    mockAuth.signUp.mockResolvedValue({ data: { user, session: {} }, error: null });
    const consentedAt = '2026-12-20T10:00:00.000Z';
    await signUp({ email: 'parent@example.com', password: 'moonbeam', consentedAt });
    expect(mockAuth.signUp).toHaveBeenCalledWith(
      expect.objectContaining({
        options: { data: { consentedAt, consentVersion: expect.any(String) } },
      }),
    );
  });

  it('spots a taken email that the service hides', async () => {
    mockAuth.signUp.mockResolvedValue({
      data: { user: { ...user, identities: [] }, session: null },
      error: null,
    });
    await expect(signUp({ email: 'parent@example.com', password: 'moonbeam' })).rejects.toThrow(
      'already has an account',
    );
  });

  it('asks the parent to check their email when the account waits for a click', async () => {
    mockAuth.signUp.mockResolvedValue({ data: { user, session: null }, error: null });
    await expect(signUp({ email: 'parent@example.com', password: 'moonbeam' })).rejects.toThrow(
      'Check your email',
    );
  });
});

describe('logIn and logOut', () => {
  it('logs in, and explains a wrong password', async () => {
    mockAuth.signInWithPassword.mockResolvedValueOnce({ data: { user }, error: null });
    await expect(
      logIn({ email: 'parent@example.com', password: 'moonbeam' }),
    ).resolves.toMatchObject({ signedIn: true });
    mockAuth.signInWithPassword.mockResolvedValueOnce({
      data: { user: null },
      error: { message: 'Invalid login credentials', code: 'invalid_credentials' },
    });
    await expect(logIn({ email: 'parent@example.com', password: 'nope' })).rejects.toThrow(
      'don’t match',
    );
  });

  it('asks for the email link first when the account still waits for it', async () => {
    mockAuth.signInWithPassword.mockResolvedValue({
      data: { user: null },
      error: { message: 'Email not confirmed', code: 'email_not_confirmed' },
    });
    await expect(logIn({ email: 'parent@example.com', password: 'moonbeam' })).rejects.toThrow(
      'tap the link',
    );
  });

  it('says so when logging out fails and the login is still here', async () => {
    mockAuth.signOut.mockResolvedValue({ error: { message: 'Network error' } });
    mockAuth.getSession.mockResolvedValue({ data: { session: { user } } });
    await expect(logOut()).rejects.toBeInstanceOf(AccountProblem);
  });

  it('counts as logged out when only telling the service failed', async () => {
    mockAuth.signOut.mockResolvedValue({ error: { message: 'Network error' } });
    mockAuth.getSession.mockResolvedValue({ data: { session: null } });
    await expect(logOut()).resolves.toMatchObject({ signedIn: false });
  });

  it('logs out on this device only', async () => {
    mockAuth.signOut.mockResolvedValue({ error: null });
    await expect(logOut()).resolves.toMatchObject({ signedIn: false });
    expect(mockAuth.signOut).toHaveBeenCalledWith({ scope: 'local' });
  });
});

describe('deleteAccount', () => {
  it('deletes the account, then forgets the login here', async () => {
    mockRpc.mockResolvedValue({ error: null });
    mockAuth.signOut.mockResolvedValue({ error: null });
    await expect(deleteAccount()).resolves.toMatchObject({ signedIn: false });
    expect(mockRpc).toHaveBeenCalledWith('delete_my_account');
    expect(mockAuth.signOut).toHaveBeenCalledWith({ scope: 'local' });
  });

  it('keeps the login when the account could not be deleted', async () => {
    mockRpc.mockResolvedValue({ error: { message: 'Network error' } });
    await expect(deleteAccount()).rejects.toBeInstanceOf(AccountProblem);
    expect(mockAuth.signOut).not.toHaveBeenCalled();
  });
});

describe('changePassword', () => {
  const values = { current: 'moonbeam', password: 'starlight' };

  it('checks the password they have now, then saves the new one', async () => {
    mockAuth.getSession.mockResolvedValue({ data: { session: { user } } });
    mockAuth.signInWithPassword.mockResolvedValue({ data: { user }, error: null });
    mockAuth.updateUser.mockResolvedValue({ data: { user }, error: null });
    await expect(changePassword(values)).resolves.toMatchObject({ signedIn: true });
    expect(mockAuth.signInWithPassword).toHaveBeenCalledWith({
      email: 'parent@example.com',
      password: 'moonbeam',
    });
    expect(mockAuth.updateUser).toHaveBeenCalledWith({ password: 'starlight' });
  });

  it('changes nothing when the password they have now is wrong', async () => {
    mockAuth.getSession.mockResolvedValue({ data: { session: { user } } });
    mockAuth.signInWithPassword.mockResolvedValue({
      data: { user: null },
      error: { message: 'Invalid login credentials', code: 'invalid_credentials' },
    });
    await expect(changePassword(values)).rejects.toThrow('isn’t the password you have now');
    expect(mockAuth.updateUser).not.toHaveBeenCalled();
  });
});
