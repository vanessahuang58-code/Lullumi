/**
 * Whether children light reading stars. Only the test site has them, until Vanessa
 * has tried them: until then the public site counts nothing and gives nothing.
 */
export const streakOn: boolean = !!process.env.EXPO_PUBLIC_PREVIEW;
