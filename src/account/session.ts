import { Endpoint, Entity } from '@data-client/endpoint';
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

import { promiseVersion } from '@/family/promise';
import { forget, forNow, loadSaved, save } from '@/storage/device';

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

const rememberName = 'account.remember';
const emailName = 'account.email';

/**
 * Whether this device keeps the parent logged in. On by default; a parent on
 * a shared computer turns it off, and the login then ends when the browser
 * tab closes.
 */
export function remembersLogin(): boolean {
  return loadSaved<boolean>(rememberName) ?? true;
}

/** The email last used to log in on this device, when the parent asked us to remember it. */
export function rememberedEmail(): string {
  return remembersLogin() ? (loadSaved<string>(emailName) ?? '') : '';
}

/**
 * Where the login this tab is making right now goes: 'device' keeps it,
 * 'tab' ends it with the tab. Unset outside a log in or sign-up.
 */
let newLoginPlace: 'device' | 'tab' | undefined;

/** Makes a login in this tab, kept where the parent chose, whatever other tabs chose. */
async function placingLogin<T>(on: boolean, make: () => Promise<T>): Promise<T> {
  newLoginPlace = on ? 'device' : 'tab';
  try {
    return await make();
  } finally {
    newLoginPlace = undefined;
  }
}

/**
 * After a login works, keeps the parent's choice as the tick box's default
 * and, when they want it, their email for next time. The password is left to
 * the browser's or phone's own password saver.
 */
function remember(on: boolean, email: string): void {
  save(rememberName, on);
  if (on) save(emailName, email.trim());
  else forget(emailName);
}

let client: SupabaseClient | undefined;

/** The account service, made the first time it is needed (never while pre-rendering). */
function accounts(): SupabaseClient {
  client ??= createClient(supabaseUrl, supabasePublishableKey, {
    auth: {
      // A remembered login stays on this device with the rest of Lullumi's
      // saves; any other lasts until the browser tab closes. A new login goes
      // where this tab's parent chose and replaces any older login on this
      // device; after that it stays where it is kept, so another tab's choice
      // never moves it. Removing a login clears both places, so logging out
      // never brings back another parent's login.
      storage: {
        getItem: (key) => forNow.load(key) ?? loadSaved<string>(key) ?? null,
        setItem: (key, value) => {
          const forThisTab = newLoginPlace ? newLoginPlace === 'tab' : forNow.load(key) !== null;
          if (forThisTab) {
            forNow.save(key, value);
            if (newLoginPlace) forget(key);
          } else {
            save(key, value);
            forNow.forget(key);
          }
        },
        removeItem: (key) => {
          forNow.forget(key);
          forget(key);
        },
      },
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
  });
  return client;
}

/**
 * Whether a parent is signed in on this device, for code outside React, such
 * as a last check right before an action that needs an account.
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

/** What a parent sees when the cause isn't one they can fix. */
export const somethingWentWrong =
  'Something went wrong. Please check your connection and try again.';

/** Turns the account service's errors into words a parent can act on. */
function explain(error: { message: string; code?: string }): AccountProblem {
  const code = error.code ?? '';
  if (code === 'user_already_exists' || /already registered/i.test(error.message))
    return new AccountProblem(alreadyHasAccount);
  if (code === 'email_not_confirmed')
    return new AccountProblem('Please tap the link in the email we sent you first, then log in.');
  if (code === 'invalid_credentials')
    return new AccountProblem('That email and password don’t match. Please try again.');
  if (code === 'weak_password')
    return new AccountProblem(
      `Please pick a longer password, at least ${passwordMinLength} characters.`,
    );
  if (code === 'email_address_invalid' || code === 'validation_failed')
    return new AccountProblem('Please check the email address.');
  if (code === 'over_request_rate_limit' || code === 'over_email_send_rate_limit')
    return new AccountProblem('Too many tries just now. Please wait a minute and try again.');
  return new AccountProblem(somethingWentWrong);
}

export interface SignUpValues {
  readonly email: string;
  readonly password: string;
  /** When the parent gave their OK to the privacy promise (ISO time); now if left out. */
  readonly consentedAt?: string;
  /** Keep the parent logged in on this device and fill in their email next time (default on). */
  readonly rememberMe?: boolean;
}

const alreadyHasAccount = 'That email already has an account. Try logging in instead.';

/**
 * Makes a parent account. The parent has already ticked that they are the
 * child's parent or guardian and agree to the privacy promise, so the account
 * keeps that consent record (time and version), as kids'-privacy law asks.
 */
export const signUp = new Endpoint(
  async ({
    email,
    password,
    consentedAt = new Date().toISOString(),
    rememberMe = true,
  }: SignUpValues) => {
    const { data, error } = await placingLogin(rememberMe, () =>
      accounts().auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { consentedAt, consentVersion: promiseVersion },
        },
      }),
    );
    if (error) throw explain(error);
    // With email confirmation on, the service hides that an email is taken:
    // it answers with a user that has no sign-in identities.
    if (data.user?.identities?.length === 0) throw new AccountProblem(alreadyHasAccount);
    // With email confirmation on, the account waits for the parent's click.
    if (!data.session)
      throw new AccountProblem('Check your email and tap the link we sent, then log in here.');
    remember(rememberMe, email);
    return fromUser(data.user);
  },
  { schema: Account, name: 'signUp', sideEffect: true },
);

export interface LogInValues {
  readonly email: string;
  readonly password: string;
  /** Keep the parent logged in on this device and fill in their email next time (default on). */
  readonly rememberMe?: boolean;
}

export const logIn = new Endpoint(
  async ({ email, password, rememberMe = true }: LogInValues) => {
    const { data, error } = await placingLogin(rememberMe, () =>
      accounts().auth.signInWithPassword({ email: email.trim(), password }),
    );
    if (error) throw explain(error);
    remember(rememberMe, email);
    return fromUser(data.user);
  },
  { schema: Account, name: 'logIn', sideEffect: true },
);

export const logOut = new Endpoint(
  async () => {
    if (accountsReady) {
      const { error } = await accounts().auth.signOut({ scope: 'local' });
      // The login on this device can be gone even when the service couldn't be told.
      if (error && (await isSignedIn())) throw explain(error);
    }
    return signedOut;
  },
  { schema: Account, name: 'logOut', sideEffect: true },
);

/**
 * Deletes the signed-in parent's account for good (the project's
 * `delete_my_account` function, in supabase/migrations), then forgets the
 * login on this device.
 */
export const deleteAccount = new Endpoint(
  async () => {
    if (!accountsReady) throw new AccountProblem('Accounts aren’t open yet.');
    const { error } = await accounts().rpc('delete_my_account');
    if (error) throw explain(error);
    forget(emailName);
    const { error: signOutError } = await accounts().auth.signOut({ scope: 'local' });
    if (signOutError && (await isSignedIn()))
      throw new AccountProblem('Your account is deleted. Please reload the page to finish.');
    return signedOut;
  },
  { schema: Account, name: 'deleteAccount', sideEffect: true },
);
