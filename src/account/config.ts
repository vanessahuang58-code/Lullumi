/**
 * Lullumi's free Supabase project, which keeps parent accounts. Both values
 * are public by design (they ship in every web page); the project's secret
 * key never goes in this repository. Emptying them switches sign-up off.
 */
export const supabaseUrl: string = 'https://xqhlijcfpzomfqufpfos.supabase.co';
export const supabasePublishableKey: string = 'sb_publishable_Z3roiwVP2e2SffZgmd91vA_ohbMMeTb';

/**
 * "Continue with Google" on the website. Switch it on only once Google is
 * switched on in the Supabase project (Authentication, Sign In / Providers).
 */
export const googleSignInOn: boolean = true;

/**
 * "Continue with Apple" on the website. Switch it on only once Apple is
 * switched on in the Supabase project, which needs a paid Apple Developer
 * membership (a Services ID and a signing key).
 */
export const appleSignInOn: boolean = false;
