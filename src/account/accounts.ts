import type { Href } from 'expo-router';

/**
 * What the app asks about parent accounts. There are none yet, so there is
 * no page to sign up on and nobody is signed in. Naming the page here turns
 * on everything that asks a family to sign up, so nobody is ever asked to
 * with nowhere to go.
 */
export const accounts: {
  signUpPage: Href | null;
  /** Read by plain code and by screens alike; screens don't yet notice it change. */
  isSignedIn: () => boolean;
} = {
  signUpPage: null,
  isSignedIn: () => false,
};

/** Whether this family is trying Lullumi before signing up. Never while there is nowhere to sign up. */
export function isTrying(): boolean {
  return accounts.signUpPage !== null && !accounts.isSignedIn();
}
