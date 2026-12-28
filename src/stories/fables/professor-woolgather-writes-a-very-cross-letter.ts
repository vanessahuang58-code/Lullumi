import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Monday. Hmm, {name}.',
  'Zip! Cancelled!',
  'Unfair! Point one!',
  'Tuesday. Two pages!',
  'Wednesday. Three! Ants!',
  'Thursday. OUCH!',
  'Swish! Oh no!',
  'Friday. A letter!',
  'Same letter! Oops.',
  'Saturday. Build, build!',
  'Sorry, ants.',
  'Sunday. Lanterns!',
  'Glow, glow, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Monday. {name} goes to see the Professor. He’s a llama. He sits on a stump all day, and he thinks.',
  'Zip! A bird brings some news. “There’s no Lantern Parade this Sunday! A goat ate some of the lanterns.”',
  '“That’s not fair!” says the Professor. “Just ONE goat did it! Why should we all miss the parade?” So he writes a letter.',
  'It’s Tuesday. Nobody wrote back. So he writes two more pages. Some tiny ants walk by. He doesn’t see them.',
  'It’s Wednesday. He writes three pages. The ants walk right over them! “Go away!” he says.',
  'It’s Thursday. He writes and writes. He doesn’t see that his foot is on the ants’ door! So one tiny ant bites his toe. “OUCH!”',
  'He’s so mad! Swish! He hits the anthill with his big tail. Now it’s flat. The ants have no home!',
  'It’s Friday. Now HE gets a letter. It’s from the ants! “Just ONE ant bit you. Why did we ALL lose our home?”',
  '{name} looks at the Professor’s letter and the ants’ letter. “They say the same thing!” Oh no. He wasn’t fair to the ants!',
  'It’s Saturday. The Professor helps the ants make a new home. They do it one little bit at a time.',
  'He says sorry to the ant who bit him. The ant says sorry too. Then he writes one more letter. “How can I help?”',
  'It’s Sunday. The parade needs new lanterns. So they fold up all his mad letters, and they make lanterns out of them!',
  'Now it’s dark, and the parade starts. Look at all the lights! Even the ants have tiny lanterns. {name} counts a hundred!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Monday, {name} visits Professor Woolgather, a tall llama who sits on a Thinking Stump and thinks about everything.',
  'Zip! Quillabee the hummingbird brings a notice: “Sunday’s Moon Lantern Parade is cancelled! Gobbins the goat nibbled the lanterns.”',
  'The Professor’s topknot goes boing. “Unfair! Point one: only ONE goat nibbled. Why should everyone miss out?” He writes a one-page letter.',
  'On Tuesday, no answer. He writes a two-page letter. A line of tiny ants marches past his stump. He doesn’t notice.',
  'On Wednesday, he writes a three-page letter. The ants march right across his slate. “Shoo!” he says. He’s too busy to look at them.',
  'On Thursday, he writes four pages, with his hoof on the ants’ front door. One tiny ant nips his toe. “OUCH!”',
  'Swish! The Professor sweeps his big tail and flattens the whole anthill. A hundred dizzy ants tumble out. Their tunnels are gone.',
  'On Friday, Quillabee brings a letter from the ants. “One ant nipped you. Why should ALL of us lose our home?”',
  '{name} holds up both letters, side by side. “Professor, they say the same thing!” The Professor’s topknot slowly droops. He wasn’t being fair to the ants!',
  'On Saturday, the Professor helps rebuild the anthill, grain by grain. Quillabee whizzes by. “Still sure you’re the one to judge?”',
  'The Professor says sorry to Itty, the smallest ant. Itty says sorry for the nip. Then he writes a one-line letter: “How can I help?”',
  'On Sunday, Madame Lumenwing writes back: “Every lantern got nibbled. I need new ones!” So they fold his ten grumpy pages into lanterns.',
  'Sunday night, the parade glows! {name} counts ten paper lanterns, a hundred tiny ant lanterns, and one happy llama.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Monday, {name} visits Professor Erasmus Woolgather, a tall, fluffy llama with a woolly topknot. He sits on his Thinking Stump in the plum orchard and thinks about everything, in points.',
  'Zip! Quillabee Zipwing, the tiny hummingbird postmistress, brings a notice: “Sunday’s Moon Lantern Parade is CANCELLED. Gobbins the goat nibbled the lanterns.” Quillabee’s mailbag is bigger than she is.',
  'The Professor’s topknot goes boing. “Unfair! Point one: only ONE goat nibbled. Point two: why should everyone miss the parade because of him?” He writes a one-page letter to Madame Lumenwing.',
  'On Tuesday, there is no answer, so he writes a two-page letter, with more points. A long line of tiny ants marches past his stump, carrying crumbs. The Professor doesn’t notice.',
  'On Wednesday, he writes a three-page letter, all the way up to point forty-seven. The ants march right across his slate, leaving tiny footprints in the chalk. “Shoo!” he snorts.',
  'On Thursday, he writes four whole pages, with his big hoof planted right on the ants’ front door. One tiny ant can’t get home, so she nips his toe. “OUCH!”',
  'Swish! In a huff, the Professor sweeps his big woolly tail and flattens the whole anthill. A hundred dizzy ants tumble out, rubbing their heads. Their tunnels and rooms are gone.',
  'On Friday, Quillabee zips in with a letter for the Professor. It’s from the ants. “Point one: only ONE ant nipped you. Point two: why should ALL of us lose our home?”',
  '{name} holds up the Professor’s letter and the ants’ letter, side by side. “Professor, look! They say the same thing!” The Professor reads them twice. His topknot slowly droops.',
  'On Saturday, the Professor helps rebuild the anthill, grain by grain, while {name} counts the ants back in. Quillabee whizzes past. “Still sure you’re the right one to judge, Professor?”',
  'The Professor says sorry to Itty Nipwell, the smallest ant. Itty says sorry for the nip. Then he writes a brand-new letter. It is only one line long: “How can I help?”',
  'On Sunday, Madame Lumenwing writes back: “Gobbins nibbled every lantern. There were none left! I need new ones.” So everyone folds the Professor’s ten grumpy pages into paper lanterns.',
  'Sunday night, the parade glows through the orchard! {name} counts ten paper lanterns, a hundred tiny ant lanterns, one sorry goat holding the string, and one very happy llama.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Monday, {name} visits Professor Erasmus Woolgather, a tall, fluffy llama with a woolly topknot. He sits on his Thinking Stump in the plum orchard and thinks about absolutely everything, always in points.',
  'Zip! Quillabee Zipwing, the tiny hummingbird postmistress, brings a notice: “Sunday’s Moon Lantern Parade is CANCELLED. Gobbins the goat nibbled the lanterns.” Quillabee’s mailbag is much bigger than she is.',
  'The Professor’s topknot goes boing. “Unfair! Point one: only ONE goat nibbled. Point two: why should everyone miss the parade because of him?” He writes a one-page letter of complaint to Madame Lumenwing.',
  'On Tuesday, there is no answer, so he writes a two-page letter, with even more points. A long line of tiny ants marches past his stump, carrying crumbs home. The Professor doesn’t even notice.',
  'On Wednesday, he writes a three-page letter, all the way up to point forty-seven. The ants march right across his slate, leaving tiny footprints in the chalk dust. “Shoo!” he snorts. “I’m thinking!”',
  'On Thursday, he writes four whole pages, with his big hoof planted right on the ants’ front door. One tiny ant is stuck outside and can’t get home, so she nips his toe. “OUCH!”',
  'Swish! In a great huff, the Professor sweeps his big woolly tail and flattens the whole anthill. A hundred dizzy ants tumble out, rubbing their heads. All their tunnels and tiny rooms are gone.',
  'On Friday, Quillabee zips in with a letter for the Professor. It’s from the ants, in very small writing. “Point one: only ONE ant nipped you. Point two: why should ALL of us lose our home?”',
  '{name} holds up the Professor’s letter and the ants’ letter, side by side. “Professor, look! They say exactly the same thing!” The Professor reads them twice, then three times. His topknot slowly droops.',
  'On Saturday, the Professor helps rebuild the anthill, grain by grain, while {name} counts the ants back inside. Quillabee whizzes past and hovers. “So, Professor. Still sure you’re the right one to judge?”',
  'The Professor kneels down low and says sorry to Itty Nipwell, the smallest ant. Itty says sorry for the nip. Then he writes a brand-new letter. It is only one line long: “How can I help?”',
  'On Sunday, Madame Lumenwing writes back: “Gobbins nibbled every single lantern. There were none left! I wasn’t being unfair. I need new ones.” So everyone folds the Professor’s ten grumpy pages into paper lanterns.',
  'Sunday night, the parade glows through the orchard! {name} counts ten paper lanterns, a hundred tiny ant lanterns, one sorry goat carefully holding the string, and one very happy llama with an ant on top.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Monday, {name} visits Professor Erasmus Woolgather, a tall, fluffy llama with a woolly topknot and a chalk slate. He sits on his Thinking Stump in the plum orchard and thinks about absolutely everything, always in numbered points.',
  'Zip! Quillabee Zipwing, the tiny hummingbird postmistress, zooms in with a notice: “Sunday’s Moon Lantern Parade is CANCELLED. Gobbins the goat nibbled the lanterns.” Quillabee’s mailbag is much bigger than she is, so she flies a bit lopsided.',
  'The Professor’s topknot goes boing. “Unfair! Point one: only ONE goat nibbled. Point two: why should everyone miss the parade because of one goat?” He writes a one-page letter of complaint to Madame Lumenwing, who runs the parade.',
  'On Tuesday, there is no answer, so he writes a two-page letter, with even more points and some underlining. A long line of tiny ants marches past his stump, carrying crumbs home. The Professor doesn’t even notice them.',
  'On Wednesday, he writes a three-page letter, all the way up to point forty-seven. The ants march right across his slate, leaving tiny footprints in the chalk dust. “Shoo!” he snorts. “Can’t you see I’m busy being right?”',
  'On Thursday, he writes four whole pages, with his big hoof planted right on top of the ants’ front door. One tiny ant is stuck outside and can’t get home for lunch, so she nips his toe. “OUCH!”',
  'Swish! In a great huff, the Professor sweeps his big woolly tail across the ground and flattens the whole anthill. A hundred dizzy ants tumble out, rubbing their heads. All their tunnels and tiny rooms are gone, every one.',
  'On Friday, Quillabee zips in with a letter for the Professor. It’s from the ants, in very small, very neat writing. “Point one: only ONE ant nipped you. Point two: why should ALL one hundred of us lose our home?”',
  '{name} holds up the Professor’s letter and the ants’ letter, side by side. “Professor, look! They say exactly the same thing!” The Professor reads them twice, then three times. His topknot slowly, slowly droops.',
  'On Saturday, the Professor helps rebuild the anthill, grain by grain and tunnel by tunnel, while {name} counts the ants back inside. Quillabee whizzes past and hovers by his ear. “So, Professor. Still sure you’re the right one to judge?”',
  'The Professor kneels down as low as a llama can go and says sorry to Itty Nipwell, the smallest ant. Itty says sorry for the nip. Then he writes a brand-new letter. It is only one line long: “How can I help?”',
  'On Sunday, Madame Lumenwing writes back: “Gobbins nibbled every single lantern. There were none left to carry! I wasn’t being unfair. I just need new ones.” So everyone folds the Professor’s ten grumpy pages into paper lanterns.',
  'Sunday night, the parade glows through the plum orchard! {name} counts ten paper lanterns, a hundred tiny ant lanterns, one sorry goat carefully holding the string, and one very happy llama with a small ant riding on the very top of a woolly topknot.',
];

export default {
  id: 'professor-woolgather-writes-a-very-cross-letter',
  title: 'Professor Woolgather Writes a Very Cross Letter',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'counting-days',
  touches: ['counting-along', 'grumpy-heart', 'oops-to-wow'],
  source: {
    tale: 'The Philosopher, the Ants, and Mercury',
    origin: 'Aesop’s Fables (Townsend no. 154)',
  },
  blurb:
    'One goat nibbles the lanterns, so the whole parade is cancelled, and Professor Woolgather the llama writes a longer complaint every day of the week. Then one ant nips his toe, and his tail flattens all hundred of them. {name} spots something funny about the ants’ reply.',
  lesson: 'Before you call someone unfair, check you aren’t doing the very same thing.',
  artStyle:
    'Cut-paper collage with torn tissue, printed lined notepaper and bits of real handwriting texture, layered on warm cream card, with a little ink line for faces: a plum orchard on a gentle slope with purple plums, a mossy Thinking Stump, and an anthill like a tiny sandy castle with round doors; the Moon Lantern Parade at the end glows against a deep teal sky with a big lemon moon. Palette of plum purple, mossy green, mustard, coral and teal. Each page shows the day of the week as a little paper tag pinned in a corner, and the Professor’s growing stack of letters (one page on Monday, then two, three, four). Professor Erasmus Woolgather is a tall, fluffy cream llama with a huge woolly topknot that springs up (boing) when he is cross and droops when he is sorry, a long woolly tail, and a small chalk slate on a string. Quillabee Zipwing is a tiny emerald hummingbird flying lopsided under a red mailbag far bigger than she is. Itty Nipwell is the smallest red ant, with one bent feeler; the other ants carry crumbs in a neat line. Gobbins is a scruffy white goat with a guilty face and paper scraps on his beard. Madame Lumenwing is a huge, kind, soft grey moth whose wings are patterned like glowing lanterns. Dry, warm and funny.',
  scenes: [
    'Monday tag: the child arriving at the plum orchard; tall fluffy Professor Woolgather on his Thinking Stump with a chalk slate.',
    'Quillabee the hummingbird flying lopsided under a huge mailbag, holding up a notice: PARADE CANCELLED; Gobbins the goat in the background with paper on his beard.',
    'The Professor’s topknot springing up; the Professor writing a one-page letter with a feather pen.',
    'Tuesday tag: two pages of letter; a tiny line of ants carrying crumbs past the stump, unnoticed.',
    'Wednesday tag: three pages; ants marching across the slate, leaving footprints in the chalk; the Professor snorting.',
    'Thursday tag: four pages; the Professor’s hoof planted on a little round ant door; Itty the ant nipping his toe; “OUCH!”',
    'A big swish of woolly tail; the anthill flattened; a hundred dizzy ants tumbling out with stars round their heads.',
    'Friday tag: Quillabee delivering a tiny envelope; the Professor reading the ants’ neat little letter.',
    'The child holding the two letters side by side, the same words on both; the Professor’s topknot drooping.',
    'Saturday tag: the Professor carefully patting the anthill back into shape; the child counting ants back in; Quillabee hovering by his ear.',
    'The Professor kneeling low, nose to nose with tiny Itty; then writing a one-line letter: How can I help?',
    'Sunday tag: Madame Lumenwing the huge kind moth with lantern-patterned wings; everyone folding letter pages into paper lanterns, the words still showing.',
    'Night: the Moon Lantern Parade glowing through the orchard, ten paper lanterns, a hundred tiny ant lanterns, Gobbins holding the string, Itty riding on the Professor’s topknot.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'The ants are marching past again. What should {name} do: count them, or give them a plum crumb?',
      options: [
        {
          icon: '🔢',
          label: 'Count the ants',
          line: '{name} counts the marching ants: ninety-eight, ninety-nine, one hundred!',
        },
        {
          icon: '🍑',
          label: 'Give a plum crumb',
          line: '{name} drops the ants a plum crumb, and they wave their feelers.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should the Professor say sorry to the ants, {name}: with a very low bow, or with a whole plum?',
      options: [
        {
          icon: '🙇',
          label: 'A very low bow',
          line: 'The Professor makes a bow so low that his topknot touches the grass.',
        },
        {
          icon: '🍑',
          label: 'A whole plum',
          line: 'The Professor brings the ants a whole plum, which is like a castle for an ant.',
        },
      ],
    },
  ],
} satisfies StarterStory;
