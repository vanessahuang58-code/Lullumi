import { Endpoint, Entity } from '@data-client/endpoint';
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

import { promiseVersion } from '@/family/profile';
import { loadSaved, save } from '@/storage/device';

import { supabasePublishableKey, supabaseUrl } from './config';

/** True once Lullumi's account service is set up, so sign-up and login work. */
export const accountsReady = supabaseUrl !== '' && supabasePublishableKey !== '';

/** The shortest password we accept. */
export const passwordMinLength = 8;

/** The signed-in parent, or a signed-out one. Only the parent's email is kept here. */
export class Account extends Entity {
  readonly id = 'me';
  readonly signedIn: boolean = false;
  readonly email: string = '';

  static override key = 'Account';
}

const signedOut = { id: 'me', signedIn: false, email: '' } as const;

function fromUser(user: User | null | undefined) {
  return user ? { id: 'me', signedIn: true, email: user.email ?? '' } : signedOut;
}

let client: SupabaseClient | undefined;

/** The account service, made the first time it is needed (never while pre-rendering). */
function accounts(): SupabaseClient {
  client ??= createClient(supabaseUrl, supabasePublishableKey, {
    auth: {
      // The login stays on this device with the rest of Lullumi's saves.
      storage: {
        getItem: (key) => loadSaved<string>(key) ?? null,
        setItem: (key, value) => save(key, value),
        removeItem: (key) => save(key, null),
      },
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
  });
  return client;
}

/**
 * Whether a parent is signed in on this device, for code outside React (the
 * story maker checks it again right before it saves a story).
 */
export async function isSignedIn(): Promise<boolean> {
  if (!accountsReady) return false;
  const { data } = await accounts().auth.getSession();
  return data.session !== null;
}

/** Who is signed in. Read it with useSuspense so screens update right after sign-up. */
export const getAccount = new Endpoint(
  async () => {
    if (!accountsReady) return signedOut;
    const { data } = await accounts().auth.getSession();
    return fromUser(data.session?.user);
  },
  { schema: Account, name: 'getAccount' },
);

/** Something the parent can fix, said in words for them. */
export class AccountProblem extends Error {
  override name = 'AccountProblem';
}

/** Turns the account service's errors into words a parent can act on. */
function explain(error: { message: string; code?: string }): AccountProblem {
  const code = error.code ?? '';
  if (code === 'user_already_exists' || /already registered/i.test(error.message))
    return new AccountProblem('That email already has an account. Try logging in instead.');
  if (code === 'invalid_credentials')
    return new AccountProblem('That email and password don’t match. Please try again.');
  if (code === 'weak_password')
    return new AccountProblem(
      `Please pick a longer password, at least ${passwordMinLength} letters.`,
    );
  if (code === 'email_address_invalid' || code === 'validation_failed')
    return new AccountProblem('Please check the email address.');
  if (code === 'over_request_rate_limit' || code === 'over_email_send_rate_limit')
    return new AccountProblem('Too many tries just now. Please wait a minute and try again.');
  return new AccountProblem('Something went wrong. Please check your connection and try again.');
}

export interface SignUpValues {
  readonly email: string;
  readonly password: string;
}

/**
 * Makes a parent account. The parent has already ticked that they are the
 * child's parent or guardian and agree to the privacy promise, so the account
 * keeps that consent record (time and version), as kids'-privacy law asks.
 */
export const signUp = new Endpoint(
  async ({ email, password }: SignUpValues) => {
    const { data, error } = await accounts().auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { consentedAt: new Date().toISOString(), consentVersion: promiseVersion },
      },
    });
    if (error) throw explain(error);
    // With email confirmation on, the account waits for the parent's click.
    if (!data.session)
      throw new AccountProblem('Check your email and tap the link we sent, then log in here.');
    return fromUser(data.user);
  },
  { schema: Account, name: 'signUp', sideEffect: true },
);

export interface LogInValues {
  readonly email: string;
  readonly password: string;
}

export const logIn = new Endpoint(
  async ({ email, password }: LogInValues) => {
    const { data, error } = await accounts().auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw explain(error);
    return fromUser(data.user);
  },
  { schema: Account, name: 'logIn', sideEffect: true },
);

export const logOut = new Endpoint(
  async () => {
    if (accountsReady) await accounts().auth.signOut({ scope: 'local' });
    return signedOut;
  },
  { schema: Account, name: 'logOut', sideEffect: true },
);
