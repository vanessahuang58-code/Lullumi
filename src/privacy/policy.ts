/** The date shown on the privacy page. Change it whenever the policy's words change. */
export const policyUpdated = 'January 1, 2027';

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
 * Lullumi's public privacy policy. It describes only what the app does today:
 * change it in the same pull request as any feature that changes what is
 * collected or where it goes. Draft wording that a children's-privacy lawyer
 * reviews before launch; the longer draft, with future features, lives in the
 * project's legal doc.
 */
export const policy: readonly PolicySection[] = [
  {
    title: 'The short version',
    points: [
      'Accounts are for grown-ups. A grown-up reads what we keep and confirms they are the child’s parent or guardian. If an account is first made with Google, we ask for that OK right after, and an account without it can be deleted at any time.',
      'What your child does in Lullumi, like their name, reading level and the stories they make, stays in the browser on your device. It is not sent to us, except short picture descriptions for the stories your family makes, with names taken out (see “Stories and the story maker”), and the picture of a toy, if a grown-up says yes to it (see “Favorite toys”).',
      'We never keep or send anyone’s voice.',
      'No ads, no selling, no tracking. We never use your family’s information to train AI.',
      'You can delete your account at any time.',
    ],
  },
  {
    title: 'What we keep about grown-ups',
    points: [
      'Your email address, to make your account and let you log in.',
      'Your password, stored scrambled by our account service so nobody can read it, not even us.',
      'Your OK: the time you agreed to our promise and which version of it you agreed to.',
      'Basic technical details our account service records when you sign up or log in, such as your internet address, browser type and the time, to keep accounts secure.',
      'If you sign in with Google, where that is offered, Google tells us your email address, your name, the web address of your profile picture and your Google account number. Our account service keeps them with your account. We use only the email to run your account.',
    ],
  },
  {
    title: 'What stays on your device',
    text: [
      'These are saved in the browser on the device you use, and are not sent to us, except what is explained under “Stories and the story maker” and “Favorite toys”: the child’s name or nickname you type, their birth month and year (never the day), their school grade and how hard the words should be, what your family wants from Lullumi, the character they make, the drawings and names of their favorite toys, their stickers, stars, goals, prizes, shop purchases and arcade scores, the words they meet and save, where they stopped in each book, how to say their name, the stories they make and the notes the story maker keeps so new stories feel fresh, how many new stories a day are allowed, safety notes from the story maker, the language for books, and your Day, Night and music choices. If you tick “Remember me”, your email and your login are saved there too, so you stay logged in and your email is filled in next time.',
      'Clearing Lullumi’s data in your browser deletes these for good. They don’t move to another device, even when you log in.',
    ],
  },
  {
    title: 'Voices and the microphone',
    text: [
      'The microphone is off unless someone turns it on, for reading aloud, the say-it games or speaking a story idea. While it is on, your device turns what it hears into words or sounds right there, and the sound is thrown away. We never keep or send anyone’s voice.',
      'Some devices, often iPhones and iPads, use their keyboard’s microphone instead. That microphone belongs to the device’s maker, such as Apple or Google, which may receive the sound under its own privacy rules.',
    ],
  },
  {
    title: 'Stories and the story maker',
    text: [
      'Stories, including the ones a child makes from their own idea, are put together inside the app on your device. The idea itself is not sent to us.',
      'Once a grown-up has agreed to our promise, pictures for a story your family makes are painted by an AI picture service that runs at our web host, Cloudflare. Until then nothing is sent, and the story shows our ready-made pictures. To paint a page, the app sends a short description of what happens on it, which can use words from the idea, and the art style. The app takes out the child’s name, and names it finds in the idea, first.',
      'If your child made a character, the description also says how that character looks: whether it is a girl or a boy, the skin color, the hair, and the clothes, shoes and hat. These are words the app picks from the choices in our character builder. The app never sends the character’s name, your child’s real age, a photo, or anyone’s voice. Without a character, the pictures show a child we made up.',
      'A grown-up can also take or choose a photo of a picture book page to find a look for a story. The photo is read on your device and thrown away, and is never sent. If your family makes a new look from it, we save its colors and a few words about it with the story on your device, and they go to the picture service as the art style.',
      'We don’t keep the descriptions. The finished picture is kept with our other pictures, without anything that says whose story it is, so it doesn’t have to be painted again. To share the free pictures fairly, we count how many each visitor asks for in a day, using a scrambled form of the internet address.',
    ],
  },
  {
    title: 'Favorite toys',
    text: [
      'A child can add a favorite toy to their character by taking or choosing a picture of it. Each time, a grown-up is told what happens to the picture and has to say yes first.',
      'The photo stays on your device and is thrown away. The app cuts out the toy and sends only that part to our AI picture service at our web host, Cloudflare, which draws it like a storybook. We don’t keep the cut-out or the drawing. Please keep people out of the picture: the service checks for them and turns such a picture away. On a busy day the service may turn a toy down, and then your device draws it.',
      'The finished drawing and the toy’s name are saved only on your device. We count how many drawings each visitor asks for in a day, the same way as for story pictures.',
    ],
  },
  {
    title: 'Who helps us run Lullumi',
    text: [
      'We never sell or rent anyone’s information. These services handle it, only to run Lullumi:',
    ],
    points: [
      'Supabase keeps grown-up accounts: email, scrambled password, your OK and the sign-in details above.',
      'Cloudflare hosts our website and pictures, paints pictures for stories families make, draws favorite toys, and passes on emails sent to our lullumi.app addresses. Like any web host, it sees basic technical details such as your internet address and browser type when pages load.',
      'Google (Gmail) holds the emails you send to our lullumi.app addresses, which are forwarded to our inbox there.',
      'Google sign-in, only if you choose to sign in with Google.',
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
      'Clear Lullumi’s data in your browser to remove what is kept on your device.',
      `Or email ${privacyEmail} and we will help. We may ask you to confirm the request from the email on your account.`,
    ],
  },
  {
    title: 'Children’s privacy',
    text: [
      'Lullumi is made for children ages 3 to 8 and is set up by their grown-ups. We built it with the US Children’s Online Privacy Protection Act (COPPA) in mind: a grown-up reads what we keep and ticks to confirm they are the child’s parent or guardian and agree. With email sign-up this happens before the account is made; with Google, right after the first sign-in. A parent can take back that OK at any time by deleting the account.',
    ],
  },
  {
    title: 'How long we keep things',
    text: [
      'We keep your account while it is open. When you delete it, your account and OK are removed from our account service right away. Our account service’s security logs may still hold a record of past sign-ins, which can include your email and internet address. Email us and we will erase it. What stays on your device is under your control and is removed when you clear it.',
      'The daily picture counts, with the scrambled internet address, are deleted after 2 days. It can take up to one more day for them to disappear.',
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
