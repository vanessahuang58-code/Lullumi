import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“BYE, small jackdaws!”',
  '“Suit yourself. Haddow.”',
  '“Dear Ravens: me, please?”',
  '“Rule one: hush.”',
  '“Raven life is GRAND…”',
  'Chack! Wobble! Plop!',
  '“Please go home.”',
  '“I AM COMING HOME!”',
  '“No, thank you.”',
  'Tiny words? Look, {name}!',
  '“I miss you.”',
  '“Sorry. Love, Fenimore.”',
  '“Come home. Goodnight.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} reads letters for the jackdaws. They’re black birds. Here’s one in very big letters! “BYE, SMALL JACKDAWS! I’M LEAVING!”',
  'It’s from Fenimore, the biggest jackdaw. He thinks he’s too big for them. Old Haddow writes back. “Okay. We’ll keep your spot.”',
  'Fenimore writes to the ravens. They’re even bigger birds. “DEAR RAVENS, I’M BIG TOO! CAN I LIVE WITH YOU?”',
  '“You can try,” the ravens write. “But here are our rules. No chatter, or talking, at night. Stand on one leg.”',
  '“DEAR JACKDAWS, IT’S GREAT HERE!” writes Fenimore. But there are some tiny words at the bottom. What do they say?',
  'The ravens write to Fenimore. “You talked all night. You made noise at dinner. And you fell off when you stood on one leg.”',
  '“You’re a very good jackdaw,” they write. “But you’re not a raven. Please go home.”',
  '“DEAR JACKDAWS, I’M COMING HOME!” writes Fenimore. There are more tiny words squashed at the bottom.',
  'The jackdaws are mad. “You said we were too small for you,” they write. “Go live with someone big.”',
  'It’s bedtime. {name} takes the letters and holds them under the lamp. Now the tiny words are easy to see!',
  '{name} reads them to the jackdaws. “I miss you. I miss home. I’m sorry.” He was too shy to write it big!',
  '{name} helps Fenimore write a new letter. This time, he isn’t showing off. “I’m sorry. You’re my family. Love, Fenimore.”',
  '“Come home, Fenimore,” writes Old Haddow. “We kept your spot warm.” Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The jackdaws bring their letters to {name}’s window to be read. This one is huge: “BYE, SMALL JACKDAWS! I AM OFF.”',
  'It is from Fenimore Jackaby, the biggest jackdaw on Chimney Row. Old Haddow writes back: “Suit yourself. Your perch is here.”',
  'Fenimore writes to Raven Tower: “DEAR RAVENS, I AM BIG AND GLOSSY. MAY I BE A RAVEN? Yours hugely, Fenimore.”',
  'A neat silver reply: “Dear Mr Jackaby, You may try. No chatter after dusk. Stand on one leg. Madam Sablewick.”',
  '“DEAR JACKDAWS, RAVEN LIFE IS GRAND. WE STAND VERY STILL.” At the bottom, tiny words are squashed in.',
  '“Dear Mr Jackaby, You chacked at supper. You chattered after dusk. You fell off one leg into the gutter.”',
  '“Dear Mr Jackaby, You are a very fine jackdaw. That is the trouble. Please go home. Kindly, Madam Sablewick.”',
  '“DEAR JACKDAWS, I AM COMING HOME.” The big letters fill the page again. More tiny words are squashed in.',
  'The jackdaws are cross. “Dear Fenimore, You said we were too small. Find a bigger chimney. From the small jackdaws.”',
  'At bedtime, {name} holds all of Fenimore’s letters under the lamp and looks very closely at the squashed bits.',
  '{name} reads them aloud. “I miss you.” “I miss our chimney.” “I am sorry.” The jackdaws go very quiet.',
  '{name} helps Fenimore write small this time: “Dear Jackdaws, I’m sorry. You are my flock. Love, Fenimore.”',
  'Haddow writes back: “Dear Fenimore, Come home. Your perch is still warm. Goodnight.” And a note for {name}: “Goodnight too.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every night, the jackdaws of Chimney Row drop their letters on {name}’s windowsill, because {name} is the best reader in the street. Tonight’s letter is enormous: “BYE, SMALL JACKDAWS! I AM OFF!”',
  'It is from Fenimore Jackaby, the biggest jackdaw on Chimney Row, who writes in giant letters to match. Old Haddow sends a short reply: “Suit yourself. Your perch is still here. Haddow.”',
  'Fenimore writes to the ravens at the old star tower on the hill: “DEAR RAVENS, I AM BIG AND GLOSSY. MAY I PLEASE BE A RAVEN? Yours hugely, Fenimore Jackaby.”',
  'A reply comes in neat silver ink: “Dear Mr Jackaby, You may try. Raven rules: No chatter after dusk. Stand on one leg. Croak, never chack. Sincerely, Madam Sablewick.”',
  'Fenimore writes home: “DEAR JACKDAWS, RAVEN LIFE IS GRAND. WE STAND VERY STILL. WE…” And there the page runs out. At the bottom, some tiny words are squashed in.',
  'Madam Sablewick writes again: “Dear Mr Jackaby, You chacked at supper. You chattered after dusk, twice. You wobbled off one leg and fell into the gutter. Sincerely, Madam Sablewick.”',
  'Then: “Dear Mr Jackaby, You are a very fine jackdaw. That is the trouble. We are ravens, and you are not. Please go home. Kindly, Madam Sablewick.”',
  'Fenimore writes: “DEAR JACKDAWS, I AM COMING HOME.” His big letters fill the whole page again. At the very bottom, more tiny words are squashed in.',
  'The jackdaws send a cross reply: “Dear Fenimore, You said we were too small. Find a bigger chimney. From the small jackdaws.” Fenimore sits alone on a weather vane.',
  'At bedtime, {name} spreads out all of Fenimore’s letters under the lamp. The giant words say the same old things. But {name} looks very closely at the squashed bits at the bottom.',
  '{name} reads them out loud to the jackdaws. “It is a bit boring and I miss you.” “I miss our chimney.” “I am sorry.” The jackdaws go very quiet.',
  '{name} lends Fenimore a pencil. This time Fenimore writes small, with plenty of room: “Dear Jackdaws, I’m sorry I looked down on you. You are my flock. Love, Fenimore.”',
  'Old Haddow writes back: “Dear Fenimore, Come home. Your perch is still warm. Goodnight.” And one more note, for {name}: “Thank you for reading the small bits. Sleep well.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every night, the jackdaws of Chimney Row drop their letters on {name}’s windowsill, because {name} is the best reader in the street. Tonight’s letter is enormous: “BYE, SMALL JACKDAWS! I AM OFF TO BETTER THINGS!”',
  'It is from Fenimore Jackaby, the biggest jackdaw on Chimney Row, who writes in giant letters to match his size. Old Haddow sends a short reply: “Suit yourself. Your perch is still here. Haddow.”',
  'Fenimore writes to the ravens at the old star tower on the hill: “DEAR RAVENS, I AM BIG AND GLOSSY AND VERY IMPORTANT. MAY I PLEASE BE A RAVEN? Yours hugely, Fenimore Jackaby.”',
  'A reply arrives in neat silver ink: “Dear Mr Jackaby, You may try. Raven rules: No chatter after dusk. Stand on one leg. Croak, never chack. Sincerely, Madam Sablewick, Keeper of the Tower.”',
  'Fenimore writes home: “DEAR JACKDAWS, RAVEN LIFE IS GRAND. WE STAND VERY STILL. WE…” And there the page runs out, as it always does. At the bottom, some tiny words are squashed in.',
  'Madam Sablewick writes again: “Dear Mr Jackaby, You chacked at supper. You chattered after dusk, twice. You wobbled off one leg and fell into the gutter with a splash. Sincerely, Madam Sablewick.”',
  'Then: “Dear Mr Jackaby, You are a very fine jackdaw. That is exactly the trouble. We are ravens, and you are not, and that is perfectly all right. Please go home. Kindly, Madam Sablewick.”',
  'Fenimore writes: “DEAR JACKDAWS, I AM COMING HOME.” His enormous letters fill the whole page again, every corner. At the very bottom, more tiny words are squashed in, smaller than crumbs.',
  'The jackdaws send a cross reply: “Dear Fenimore, You said we were too small. Find yourself a bigger chimney. From the small jackdaws.” Fenimore sits alone on a weather vane, slowly spinning.',
  'At bedtime, {name} spreads all of Fenimore’s letters out under the lamp. The giant words are full of showing off. But {name} looks very, very closely at the squashed bits at the bottom.',
  '{name} reads them out loud to the jackdaws. “It is a bit boring and I miss you.” “I miss our chimney.” “I am sorry.” The jackdaws go very quiet. Haddow clears his throat.',
  '{name} lends Fenimore a pencil. This time Fenimore writes small, leaving plenty of room: “Dear Jackdaws, I’m sorry I looked down on you. You are my flock, and I’m glad. Love, Fenimore.”',
  'Old Haddow writes back: “Dear Fenimore, Come home. Your perch is still warm. Goodnight.” And one more little note, for {name}: “Thank you for reading the small bits. Sleep well.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Every night, the jackdaws of Chimney Row drop their letters on {name}’s windowsill, because {name} is the best reader in the whole street. Tonight’s letter is so enormous it hangs over the edge: “BYE, SMALL JACKDAWS! I AM OFF TO BETTER THINGS!”',
  'It is from Fenimore Jackaby, the biggest jackdaw on Chimney Row, who writes in giant letters to match his giant size. Old Haddow sends a short, scratchy reply: “Suit yourself. Your perch is still here. Haddow.”',
  'Fenimore writes to the ravens at the old star tower on the hill, where the big telescope points at the moon: “DEAR RAVENS, I AM BIG AND GLOSSY AND VERY IMPORTANT. MAY I PLEASE BE A RAVEN? Yours hugely, Fenimore Jackaby.”',
  'A reply arrives in neat, curly silver ink that smells faintly of moon dust: “Dear Mr Jackaby, You may try. Raven rules: No chatter after dusk. Stand on one leg. Croak, never chack. Sincerely, Madam Sablewick, Keeper of the Tower.”',
  'Fenimore writes home: “DEAR JACKDAWS, RAVEN LIFE IS GRAND. WE STAND VERY STILL. WE…” And there the page runs out, as it always does with letters that big. At the bottom, some tiny words are squashed in.',
  'Madam Sablewick writes again: “Dear Mr Jackaby, You chacked at supper. You chattered after dusk, twice. You told a joke during moon-watching. You wobbled off one leg and fell into the gutter with a splash. Sincerely, Madam Sablewick.”',
  'Then: “Dear Mr Jackaby, You are a very fine jackdaw. That is exactly the trouble. We are ravens, and you are not, and that is perfectly all right. Please go home to your own flock. Kindly, Madam Sablewick.”',
  'Fenimore writes: “DEAR JACKDAWS, I AM COMING HOME.” His enormous letters fill the whole page again, right into every corner. At the very bottom, more tiny words are squashed in, smaller than toast crumbs.',
  'The jackdaws send a cross reply: “Dear Fenimore, You said we were too small for you. Find yourself a bigger chimney. From the small jackdaws.” Fenimore sits all alone on a weather vane, slowly spinning in the wind.',
  'At bedtime, {name} spreads all of Fenimore’s letters out under the lamp. The giant words are full of showing off, every single one. But {name} looks very, very closely at the squashed bits at the bottom of each page.',
  '{name} reads them out loud to the jackdaws on the sill. “It is a bit boring and I miss you.” “I miss our chimney.” “I am sorry.” The jackdaws go very quiet. Old Haddow clears his throat.',
  '{name} lends Fenimore a pencil. For once, Fenimore writes small, leaving plenty of room for the important part: “Dear Jackdaws, I’m sorry I looked down on you. You are my flock, and I’m glad. Love, Fenimore (normal size).”',
  'Old Haddow writes back: “Dear Fenimore, Come home. Your perch is still warm. Goodnight.” And one more little note, tucked under {name}’s pillow: “Thank you for reading the small bits. Sleep well. The Jackdaws.”',
];

export default {
  id: 'fenimore-jackaby-writes-very-big',
  title: 'Fenimore Jackaby Writes Very Big',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'letters',
  touches: ['big-little-moments', 'grumpy-heart'],
  source: { tale: 'The Jackdaw and the Ravens', origin: 'Aesopic tradition' },
  blurb:
    'Fenimore Jackaby is too big for his flock, so he writes in giant letters and flies off to be a raven. The ravens have rules. Lots of rules. Only {name}, reading by lamplight, spots what Fenimore keeps squashing in at the bottom of the page.',
  lesson: 'Be glad to be you, and never look down on the friends who love you.',
  artStyle:
    'Ink and wash on cream paper with every page built around a real-looking letter: torn envelopes, crinkled notepaper, string and wax blobs, laid over soft night scenes of rooftops. Palette of slate blue, chimney-brick red, lamplight amber, soot grey and a shimmer of silver for the ravens’ ink. Chimney Row is a crooked line of rooftops with tall chimney pots and a creaky weather vane; Raven Tower is an old round stone observatory on a hill with a brass telescope pointing at a big moon. Fenimore Jackaby is a large, puffed-up grey-and-black jackdaw with a silver-grey hood, very pale blue eyes and a fat, blotchy dip pen; his letters are always written in huge wobbly capitals that run off the page, with tiny cramped words squeezed along the bottom edge. Old Haddow is a small, scruffy jackdaw with a bent tail feather. Madam Sablewick is a tall, sleek, glossy raven with a silver quill, writing in neat curly silver script. The other jackdaws are small and round. The child reads at a windowsill under a warm desk lamp.',
  scenes: [
    'The child’s windowsill at night, a row of jackdaws dropping an enormous letter in giant capitals that hangs over the edge.',
    'Fenimore, big and puffed-up on a chimney pot, waving goodbye; Old Haddow’s small, scratchy reply note beside him.',
    'Fenimore at Raven Tower’s door with a huge letter; the brass telescope pointing at the moon.',
    'A neat silver-ink letter listing raven rules; Madam Sablewick standing on one leg.',
    'Fenimore’s giant letter home running off the page, tiny squashed words at the bottom edge.',
    'Fenimore wobbling off one leg into a gutter with a splash; ravens frowning; Madam Sablewick writing.',
    'Madam Sablewick handing Fenimore a kind, firm letter; Fenimore’s feathers drooping.',
    'Fenimore writing “I AM COMING HOME” so big it fills every corner; tiny words crammed at the bottom.',
    'The jackdaws’ cross reply; Fenimore alone on a weather vane, slowly spinning.',
    'The child at the windowsill spreading out all the letters under a lamp, peering at the bottoms.',
    'Close-up of the tiny squashed words; the child reading them aloud; jackdaws silent, Haddow clearing his throat.',
    'Fenimore holding a borrowed pencil, writing small with plenty of room; the child helping.',
    'Fenimore snuggled back on Chimney Row beside Haddow and the flock; a tiny note under the sleeping child’s pillow.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'Which raven rule will be hardest for Fenimore? What does {name} think?',
      options: [
        {
          icon: '🤫',
          label: 'No chatter',
          line: '“No chatter will be hardest,” guesses {name}, and opens the next letter.',
        },
        {
          icon: '🦩',
          label: 'Stand on one leg',
          line: '“Standing on one leg!” guesses {name}, and opens the next letter.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} look at the squashed bits: with the lamp, or with a magnifying glass?',
      options: [
        {
          icon: '💡',
          label: 'With the lamp',
          line: '{name} clicks on the lamp and leans in close.',
        },
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} fetches a magnifying glass and clicks on the lamp too.',
        },
      ],
    },
  ],
} satisfies StarterStory;
