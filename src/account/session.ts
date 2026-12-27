import { Endpoint, Entity } from '@data-client/endpoint';
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

import { promiseVersion } from '@/family/promise';
import { forget, loadSaved, save } from '@/storage/device';

import { appleSignInOn, googleSignInOn, supabasePublishableKey, supabaseUrl } from './config';

/** True once Lullumi's account service is set up, so sign-up and login work. */
export const accountsReady = supabaseUrl !== '' && supabasePublishableKey !== '';

/** True once "Continue with Google" is switched on in the account service (website only). */
export const googleReady = accountsReady && googleSignInOn;

/** True once "Continue with Apple" is switched on in the account service (website only). */
export const appleReady = accountsReady && appleSignInOn;

/** The companies a parent can sign in with instead of a password. */
export type SignInCompany = 'google' | 'apple';

const companyNames: Readonly<Record<SignInCompany, string>> = { google: 'Google', apple: 'Apple' };

/** The shortest password we accept. */
export const passwordMinLength = 8;

/** The signed-in parent, or a signed-out one. Only the parent's email is kept here. */
export class Account extends Entity {
  readonly id = 'me';
  readonly signedIn: boolean = false;
  readonly email: string = '';
  /** Whether the parent has given their OK to the privacy promise. */
  readonly consented: boolean = false;

  static override key = 'Account';
}

const signedOut = { id: 'me', signedIn: false, email: '', consented: false } as const;

function fromUser(user: User | null | undefined) {
  return user
    ? {
        id: 'me',
        signedIn: true,
        email: user.email ?? '',
        consented: typeof user.user_metadata?.consentedAt === 'string',
      }
    : signedOut;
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
        removeItem: (key) => forget(key),
      },
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      // Google sends the parent back with a one-time code, which only this browser can use.
      flowType: 'pkce',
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
}

const alreadyHasAccount = 'That email already has an account. Try logging in instead.';

/**
 * Makes a parent account. The parent has already ticked that they are the
 * child's parent or guardian and agree to the privacy promise, so the account
 * keeps that consent record (time and version), as kids'-privacy law asks.
 */
export const signUp = new Endpoint(
  async ({ email, password, consentedAt = new Date().toISOString() }: SignUpValues) => {
    const { data, error } = await accounts().auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { consentedAt, consentVersion: promiseVersion },
      },
    });
    if (error) throw explain(error);
    // With email confirmation on, the service hides that an email is taken:
    // it answers with a user that has no sign-in identities.
    if (data.user?.identities?.length === 0) throw new AccountProblem(alreadyHasAccount);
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
    const { error: signOutError } = await accounts().auth.signOut({ scope: 'local' });
    if (signOutError && (await isSignedIn()))
      throw new AccountProblem('Your account is deleted. Please reload the page to finish.');
    return signedOut;
  },
  { schema: Account, name: 'deleteAccount', sideEffect: true },
);

/** The page Google sends the parent back to. */
export const backFromGooglePage = '/signed-in';

/** Where the OK a parent gave just before leaving for Google waits, on this device. */
const pendingConsentName = 'account.pendingConsent';

/** How long that OK still counts, so an old tick never lands on a different account. */
const pendingConsentLife = 15 * 60 * 1000;

/** Forgets an OK waiting for a Google sign-in that didn't happen. */
export function dropPendingConsent(): void {
  forget(pendingConsentName);
}

export interface GoogleValues {
  /** Who the parent signs in with; Google unless said. */
  readonly company?: SignInCompany;
  /** The page to go on to once signed in. */
  readonly next: string;
  /** When the parent ticked their OK on the sign-up page, kept until they're back. */
  readonly consentedAt?: string;
  /** The page the parent is on: sign-up or login. */
  readonly here?: string;
}

/**
 * Sends the parent to Google (or Apple) to sign in or sign up, then back to
 * `backFromGooglePage`, which goes on to `next`.
 */
export async function startGoogle({
  company = 'google',
  next,
  consentedAt,
  here = globalThis.location.href,
}: GoogleValues): Promise<void> {
  if (!(company === 'apple' ? appleReady : googleReady))
    throw new AccountProblem(`${companyNames[company]} sign-in isn’t open yet.`);
  // Only this trip to Google carries an OK: one from an earlier trip never does.
  if (consentedAt) save(pendingConsentName, consentedAt);
  else forget(pendingConsentName);
  // A sibling of the sign-up and login pages, so previews under /pr-N/ come back to themselves.
  const back = new URL(backFromGooglePage.slice(1), here);
  back.searchParams.set('next', next);
  const { error } = await accounts().auth.signInWithOAuth({
    provider: company,
    options: {
      redirectTo: back.href,
      // Google asks which of the parent's Google accounts to use.
      ...(company === 'google' ? { queryParams: { prompt: 'select_account' } } : {}),
    },
  });
  if (error) throw explain(error);
}

/** The OK the parent gave before leaving for Google, if it's recent; it's used once. */
function takePendingConsent(): string | undefined {
  const at = loadSaved<string>(pendingConsentName);
  forget(pendingConsentName);
  if (!at) return undefined;
  const age = Date.now() - Date.parse(at);
  return age >= 0 && age < pendingConsentLife ? at : undefined;
}

/**
 * Finishes a Google sign-in with the one-time `code` Google sent back, and
 * keeps the parent's OK with the account when they gave it before leaving.
 */
export const finishGoogle = new Endpoint(
  async ({ code }: { readonly code: string }) => {
    const { data, error } = await accounts().auth.exchangeCodeForSession(code);
    const consentedAt = takePendingConsent();
    if (error || !data.user)
      throw new AccountProblem('That sign-in didn’t finish. Please try again.');
    let user = data.user;
    if (consentedAt && !fromUser(user).consented) {
      const saved = await accounts().auth.updateUser({
        data: { consentedAt, consentVersion: promiseVersion },
      });
      if (!saved.error && saved.data.user) user = saved.data.user;
    }
    return fromUser(user);
  },
  { schema: Account, name: 'finishGoogle', sideEffect: true },
);

/** Keeps the signed-in parent's OK to the privacy promise with their account. */
export const giveConsent = new Endpoint(
  async () => {
    const { data, error } = await accounts().auth.updateUser({
      data: { consentedAt: new Date().toISOString(), consentVersion: promiseVersion },
    });
    if (error) throw explain(error);
    return fromUser(data.user);
  },
  { schema: Account, name: 'giveConsent', sideEffect: true },
);
