import type { Href } from 'expo-router';

import { accountsReady } from './session';

/**
 * Where a family that used its free story signs up for more. Null while
 * accounts are closed, which turns off everything that asks a family to sign
 * up, so nobody is ever asked to with nowhere to go.
 */
export const accounts: { signUpPage: Href | null } = {
  signUpPage: accountsReady ? { pathname: '/signup', params: { next: '/make' } } : null,
};

/** Whether a family is trying Lullumi before signing up. Never while there is nowhere to sign up. */
export function isTrying(signedIn: boolean): boolean {
  return accounts.signUpPage !== null && !signedIn;
}
