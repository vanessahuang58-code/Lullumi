import { voicePromise } from '@/family/promise';

/** The date shown on the privacy page. Change it whenever the policy's words change. */
export const policyUpdated = 'December 27, 2026';

/** Where parents send privacy questions and requests. */
export const privacyEmail = 'privacy@lullumi.app';

export type PolicySection = {
  readonly title: string;
  /** Paragraphs, shown in order. */
  readonly text?: readonly string[];
  /** Points, shown as a list after the paragraphs. */
  readonly points?: readonly string[];
};

/**
 * Lullumi's public privacy policy, describing only what the app does today.
 * Draft wording that a children's-privacy lawyer reviews before launch; the
 * longer draft, with future features, lives in the project's legal doc.
 */
export const policy: readonly PolicySection[] = [
  {
    title: 'The short version',
    points: [
      'A grown-up makes the account and agrees to our promise before a child uses the parts that need one.',
      'Your child’s name, birth month and year, character and stories stay on your device. They are not sent to us.',
      voicePromise.short,
      'No ads, no selling, no tracking. We never use your family’s information to train AI.',
      'You can delete your account and your child’s details at any time.',
    ],
  },
  {
    title: 'What we keep about grown-ups',
    points: [
      'Your email address, to make your account and let you log in.',
      'Your password, stored scrambled by our account service so nobody can read it, not even us.',
      'Your OK: the time you agreed to our promise and which version of it you agreed to.',
      'If you sign in with Google, Google tells us your email address, your name and the web address of your profile picture. Our account service keeps them with your account. We use only the email to run your account.',
    ],
  },
  {
    title: 'What stays on your device',
    text: [
      'These are saved in your browser or app on the device you use, and are not sent to us: your child’s first name or nickname, birth month and year (never the day), the character they build, the stories they read and make, their stars and prizes, safety notes from the story maker, and your settings. If you tick “Remember me”, your email is saved there too so it is filled in next time, and you stay logged in.',
      'Removing Lullumi or clearing its data on the device deletes these for good. They don’t move to another device yet, even when you log in.',
    ],
  },
  {
    title: 'Voices and the microphone',
    text: [
      `${voicePromise.short} ${voicePromise.more}`,
      'The microphone turns on only when someone taps its button. Every feature also works with a tap instead, and you can block the microphone at any time in your browser’s or phone’s settings.',
    ],
  },
  {
    title: 'Stories and the story maker',
    text: [
      'Stories, including the ones a child makes from their own idea, are put together inside the app on your device. Today no AI service receives your child’s ideas. If we ever add one, we will update this policy and tell you first.',
    ],
  },
  {
    title: 'Who helps us run Lullumi',
    text: [
      'We never sell or rent anyone’s information. Only these services handle it, and only to run Lullumi:',
    ],
    points: [
      'Supabase keeps grown-up accounts (email, scrambled password, your OK).',
      'Cloudflare hosts our website and pictures and forwards email sent to our lullumi.app addresses. Like any web host, it sees basic technical details such as your internet address and browser type when pages load.',
      'Google, only if you choose “Continue with Google” to sign in.',
    ],
  },
  {
    title: 'What we don’t do',
    points: [
      'No ads, and no advertising or analytics trackers.',
      'No photos of your child, no exact location, no contacts.',
      'No links from the children’s area to other websites or social media.',
      'We don’t ask a child for more than an activity needs.',
    ],
  },
  {
    title: 'Your choices',
    points: [
      'Delete your account in the grown-ups area: log in, open For grown-ups, and choose “Delete my account”. This removes your account and your OK from our account service.',
      'Clear Lullumi’s data on your device to remove your child’s details.',
      `Or email ${privacyEmail} and we will help. We check that you are the parent before acting.`,
    ],
  },
  {
    title: 'Children’s privacy',
    text: [
      'Lullumi is made for children ages 2 to 8 and is set up by their grown-ups. We follow the US Children’s Online Privacy Protection Act (COPPA): before a parent’s account is made, they read what we keep and tick to confirm they are the child’s parent or guardian and agree. A parent can take back that OK at any time by deleting the account.',
    ],
  },
  {
    title: 'How long we keep things',
    text: [
      'We keep your account while it is open. When you delete it, your account and OK are removed from our account service right away. What stays on your device is under your control and is removed when you clear it.',
    ],
  },
  {
    title: 'Changes to this policy',
    text: [
      'When we change how we handle information, we update this page and the date at the top. If a change affects children’s information, we tell parents first and, where the law requires, ask for a new OK.',
    ],
  },
  {
    title: 'Contact us',
    text: [`Questions or requests: ${privacyEmail}.`],
  },
];
