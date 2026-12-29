import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Notes under the plate!',
  '“I am NOT a tree!”',
  '“I want LOUDER!”',
  '“Lonely.” Tiny Pea.',
  '“No complaints.” Potato.',
  '{name} writes back.',
  'Party plate!',
  'Broccoli, star guest!',
  'Ting! Tong! Carrot!',
  'Pea, come home!',
  'Best. Dinner. Ever.',
  'Uh-oh. Pudding?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s dinner time. {name} lifts up the plate. There are tiny notes under it! They’re from the vegetables. They’re not happy!',
  'Broccoli’s note says: “I am NOT a tree. Please stop climbing me with your fork!”',
  'Carrot’s note says: “I’m so crunchy, but nobody hears me! I want to be LOUD!”',
  'Pea’s note is so tiny! It says: “I rolled away from my friends. I’m lonely.”',
  'Potato’s note says: “I’m fine, thank you. I’m very cozy.”',
  '{name} writes back: “I’m sorry! Come to a party tonight, and I’ll make it better!”',
  '{name} makes a party on the plate. The potato is nice and flat, so it can be the stage!',
  'Broccoli stands in the middle with a little flag. Now nobody will think it’s a tree!',
  'Carrot plays the drums on a glass. Ting, ting, TONG! Now that’s LOUD!',
  '{name} looks for Pea. There it is, all alone by the edge! {name} rolls it back to its friends.',
  'Now there’s a new note. “That was the best dinner ever! Love, the Vegetables.”',
  'Then it’s time for pudding. There’s a note under the bowl! “Dear {name}, I want to talk to you too. Love, Pudding.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At dinner, {name} lifts the plate, and underneath are tiny folded notes. The top one says: OFFICIAL COMPLAINTS. PLEASE READ.',
  'Complaint Number One. “I am NOT a tree. Please stop marching your fork up me. Signed, Broccoli, Head of Greens, Keeper of Florets.”',
  'Complaint Number Two. “NOBODY HEARS ME! I am the crunchiest thing in this kitchen, and I sit in a drawer. I want to be LOUDER! Carrot.”',
  'Complaint Number Three is so tiny, {name} needs a magnifying glass. “I rolled away. I am lonely. Pea (the one under the rim).”',
  'And one more: “No complaints. I am very comfortable. Mashed Potato.” Even complaints need a quiet one.',
  '{name} writes back on a napkin: “Dear Vegetables, I’m sorry. I hear you. Party at six fifteen. Love, {name}.”',
  'So {name} turns the plate into a party! Mashed Potato says it would be honored to be the stage.',
  'Broccoli is the guest of honor, standing in the middle with a toothpick flag. Not a tree. A VIP!',
  'Carrot gets to drum on the water glass. Ting, ting, TONG! “What’s that racket?” calls Dad. Carrot is thrilled.',
  'With the magnifying glass, {name} spots Pea under the rim, and rolls it gently back to the other peas. A pea choir!',
  'After the party, a new note: “Best. Dinner. Ever.” Broccoli’s name takes up three whole lines.',
  'Then pudding arrives. And under the pudding bowl, one more note: “Dear {name}, the Pudding would like a word.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At dinner on Thursday, {name} lifts the plate to wipe up a drip, and underneath are tiny folded notes. The top one says, in very serious letters: OFFICIAL COMPLAINTS. PLEASE READ AT ONCE.',
  'Complaint Number One. “I am NOT a tree. Please stop marching your fork up me like a mountain climber. It is undignified. Signed, Broccoli, Head of Greens, Keeper of Florets, et cetera.”',
  'Complaint Number Two. “NOBODY HEARS ME! I am the crunchiest thing in this whole kitchen, and I spend all week in a drawer in silence. I want to be LOUDER! Yours, Carrot.”',
  'Complaint Number Three is written so small that {name} has to fetch Grandpa’s magnifying glass. “I rolled away from the others. I am lonely. Pea (the one under the rim).”',
  'And there’s one more note, in neat round writing: “No complaints. I am very comfortable. Thank you for asking. Mashed Potato.” Every family has one like that.',
  '{name} takes a napkin and a pencil and writes back: “Dear Vegetables, I’m sorry. I didn’t know. I hear you, every one. Party on this plate at six fifteen. Love, {name}.”',
  'So {name} turns the whole plate into a party! Mashed Potato says it would be honored to be the stage, and settles into a lovely, smooth hill.',
  'Broccoli is the guest of honor, standing tall in the very middle with a little toothpick flag. Not a tree. A VIP. Broccoli bows, very slowly, to everyone.',
  'Carrot gets to play the drums on the water glass. Ting, ting, TONG! Ting, ting, TONG! “What’s that racket?” calls Dad from the kitchen. Carrot has never been happier.',
  'With the magnifying glass, {name} spots Pea hiding under the rim of the plate, and rolls it gently, gently back to the other peas. Together, they sing a very small song.',
  'After the party, a new note appears under the salt shaker: “Best. Dinner. Ever.” Everyone has signed it. Broccoli’s name takes up three whole lines.',
  'Then pudding arrives, wobbly and pink. And under the pudding bowl, there’s one more folded note. “Dear {name},” it says. “The Pudding would like a word.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At dinner on Thursday, {name} lifts the plate to wipe up a drip of gravy, and underneath are tiny folded notes. The top one says, in very serious letters: OFFICIAL COMPLAINTS. PLEASE READ AT ONCE. THANK YOU.',
  'Complaint Number One. “I am NOT a tree. Please stop marching your fork up me like a mountain climber. It is most undignified. Signed, Broccoli, Head of Greens, Keeper of the Florets, Et Cetera, Et Cetera.”',
  'Complaint Number Two. “NOBODY HEARS ME! I am the crunchiest, snappiest thing in this whole kitchen, and I spend all week in the bottom drawer of the fridge in silence. I want to be LOUDER! Yours, Carrot.”',
  'Complaint Number Three is written so small that {name} has to fetch Grandpa’s magnifying glass to read it. “I rolled away from the others. It is very quiet over here. I am lonely. Pea (the one under the rim).”',
  'And there’s one more note, in neat round writing: “No complaints. I am very comfortable. Thank you for asking. Mashed Potato.” Every family has one like that, and everybody needs one.',
  '{name} takes a napkin and a pencil and writes back: “Dear Vegetables, I’m sorry. I didn’t know you felt that way. I hear you, every one. Party on this plate at six fifteen. Love, {name}.”',
  'So {name} turns the whole plate into a party! Mashed Potato says it would be honored to be the stage, and settles into a lovely, smooth, buttery hill right in the middle.',
  'Broccoli is the guest of honor, standing tall in the very middle with a little toothpick flag. Not a tree. Not a mountain. A VIP. Broccoli bows, very slowly, to absolutely everyone.',
  'Carrot gets to play the drums on the water glass with a spoon. Ting, ting, TONG! Ting, ting, TONG! “What on earth is that racket?” calls Dad from the kitchen. Carrot has never been happier.',
  'With the magnifying glass, {name} spots Pea hiding under the rim of the plate, and rolls it gently, gently back to the other peas. Together, the peas sing a very small song, very slightly out of tune.',
  'After the party, a new note appears under the salt shaker: “Best. Dinner. Ever.” Every vegetable has signed it. Broccoli’s name, with all its titles, takes up three whole lines.',
  'Then pudding arrives, wobbly and pink, with a cherry on top. And under the pudding bowl, there’s one more folded note. “Dear {name},” it says, in wobbly writing. “The Pudding would like a word.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At dinner on Thursday, {name} lifts the plate to wipe up a drip of gravy, and underneath are tiny folded notes, stacked like a little paper tower. The top one says, in very serious letters: OFFICIAL COMPLAINTS. PLEASE READ AT ONCE. THANK YOU.',
  'Complaint Number One. “I am NOT a tree. Please stop marching your fork up me like a mountain climber with a flag. It is most undignified. Signed, Broccoli, Head of Greens, Keeper of the Florets, Et Cetera, Et Cetera, Et Cetera.”',
  'Complaint Number Two. “NOBODY HEARS ME! I am the crunchiest, snappiest, most musical thing in this whole kitchen, and I spend all week in the bottom drawer of the fridge in total silence. I want to be LOUDER! Yours loudly, Carrot.”',
  'Complaint Number Three is written so small that {name} has to fetch Grandpa’s magnifying glass from the drawer with the batteries. “I rolled away from the others. It is very quiet over here. I am lonely. Pea (the one under the rim).”',
  'And there’s one more note, in neat round writing: “No complaints. I am very comfortable. Thank you for asking. Mashed Potato.” Every family has one like that, and, honestly, everybody needs one.',
  '{name} takes a napkin and a pencil and writes back, very carefully: “Dear Vegetables, I’m sorry. I didn’t know you felt that way. I hear you, every one of you. There will be a party on this plate at six fifteen. Love, {name}.”',
  'So {name} turns the whole plate into a party! Mashed Potato says it would be honored to be the stage, and settles into a lovely, smooth, buttery hill right in the middle, perfectly comfortable, as usual.',
  'Broccoli is the guest of honor, standing tall in the very middle with a little toothpick flag. Not a tree. Not a mountain. A Very Important Vegetable. Broccoli bows, very slowly, to absolutely everyone, twice.',
  'Carrot gets to play the drums on the water glass with a spoon. Ting, ting, TONG! Ting, ting, TONG! “What on earth is that racket?” calls Dad from the kitchen. Carrot has never been happier in its whole crunchy life.',
  'With the magnifying glass, {name} spots Pea hiding under the rim of the plate, and rolls it gently, gently back to the other peas. Together, the peas sing a very small song, very slightly out of tune, and nobody minds at all.',
  'After the party, a new note appears under the salt shaker: “Best. Dinner. Ever.” Every vegetable has signed it. Broccoli’s name, with all its titles and two et ceteras, takes up three whole lines and part of a fourth.',
  'Then pudding arrives, wobbly and pink, with a cherry on top. {name} slides the bowl gently aside, just in case. And under the pudding bowl, there’s one more folded note. “Dear {name},” it says, in rather wobbly writing. “The Pudding would like a word.”',
];

export default {
  id: 'vegetables-wrote-a-complaint',
  title: 'The Vegetables Wrote a Complaint',
  mood: 'daytime',
  genre: 'funny',
  voice: 'letters',
  touches: ['objects-with-feelings', 'silly-food'],
  blurb:
    'Under {name}’s dinner plate: OFFICIAL COMPLAINTS. Broccoli is not a tree, Carrot wants to be LOUDER, a tiny Pea is lonely, and Mashed Potato has no complaints at all. Time to throw a party on the plate.',
  lesson: 'Everyone wants to be heard, even the smallest pea.',
  artStyle:
    'Crisp, funny ink-and-wash with flat colored-pencil fills, like a comic picture book, set on a big round white dinner plate seen from above and from the side: a checked tablecloth, a water glass, a salt shaker, a kitchen doorway with Dad’s arm in an oven mitt. Each complaint is shown as a real little folded note with its own handwriting: Broccoli’s grand curly script with a wax seal, Carrot’s huge shouty capitals, Pea’s writing so tiny it needs a magnifying glass, Mashed Potato’s neat round letters. Broccoli is a proud floret with a thin mustache and a monocle-like dewdrop; Carrot is a bright orange show-off with big eyebrows; Pea is a tiny shy green ball; Mashed Potato is a calm, creamy hill with a contented smile. Fresh greens, carrot orange and creamy yellows; the pudding at the end is a nervous wobbly pink.',
  scenes: [
    'The child lifting a dinner plate to find a little tower of folded notes.',
    'Broccoli’s grand complaint with a wax seal; a fork climbing broccoli, crossed out.',
    'Carrot’s shouty all-caps note; Carrot in the silent fridge drawer.',
    'The child reading a tiny note through a magnifying glass; Pea alone under the rim.',
    'Mashed Potato’s calm little note; Mashed Potato smiling, perfectly comfortable.',
    'The child writing a reply on a napkin.',
    'The plate turning into a party, Mashed Potato as a smooth stage.',
    'Broccoli in the middle with a toothpick flag, bowing.',
    'Carrot drumming on the water glass with a spoon; Dad’s oven mitt in the doorway.',
    'The child rolling Pea back to the other peas; a tiny pea choir.',
    'A note under the salt shaker: Best. Dinner. Ever., Broccoli’s long signature.',
    'A wobbly pink pudding with a nervous note underneath.',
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
      ask: 'Whose note should {name} answer first: grand Broccoli’s, or tiny Pea’s?',
      options: [
        {
          icon: '🥦',
          label: 'Grand Broccoli',
          line: '{name} picks up Broccoli’s grand note first and takes a deep breath.',
        },
        {
          icon: '🟢',
          label: 'Tiny Pea',
          line: '{name} picks up Pea’s tiny note first and holds it very carefully.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should the party plate have for {name}’s vegetables: a gravy pond, or a cheese-sauce waterfall?',
      options: [
        {
          icon: '🌊',
          label: 'A gravy pond',
          line: '{name} pours a little gravy pond beside the stage. Fancy!',
        },
        {
          icon: '🧀',
          label: 'A cheese waterfall',
          line: '{name} drizzles a cheese-sauce waterfall down one side. Fancy!',
        },
      ],
    },
  ],
} satisfies StarterStory;
