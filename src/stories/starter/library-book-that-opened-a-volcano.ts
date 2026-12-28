import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A volcano book! Why?',
  'Step in, {name}!',
  'Why so black?',
  'A rock with holes!',
  'Smooth rock. Rough rock.',
  'Ferns! Honk honk!',
  'Volcanoes make land!',
  'Rumble! Hold on.',
  'Far away… glow!',
  'Why does it glow?',
  'Back home!',
  'Ash on our shoes!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} opens a library book about volcanoes. A volcano is a mountain that can have fire inside. Whoosh! Warm wind blows out of the book!',
  'It’s a magic book! {name} and Lumi step right into the picture. Now they are on an island called Hawaii. “Aloha!” says Ranger Kai. That means hello.',
  '“Why is the ground black?” asks {name}. “It’s old lava,” says Kai. “Lava is hot, melted rock. It came out of the volcano, and then it got cold and hard.”',
  'Lumi picks up a rock. It’s so light! It is full of tiny holes. Air bubbles made the holes when the rock was hot.',
  'Some of the lava rock is smooth and twisty, like rope. Some of it is rough and crunchy, like burnt toast.',
  'Little green plants grow on the rock. A goose walks by. This goose is called a nene. “Nay-nay!” it says.',
  '“Volcanoes made this whole island!” says Kai. “Lava came up out of the sea. It piled up higher and higher.”',
  'Rumble! The ground shakes. Lumi hides behind {name}. “That was a small one,” says Kai. “Let’s go to a safe place and look.”',
  'They stand far away and look. A volcano is awake! It glows orange. “We stay back because it’s so hot,” says Kai.',
  '“Why does it glow?” asks {name}. “Because the lava is so hot!” says Kai. “It’s like the red wires in a toaster.”',
  'The wind blows, and the pages flap. It’s time to go. {name} and Lumi wave goodbye and step out of the book.',
  'They are back in the library. Was it real? {name} looks down. There is black ash on their shoes!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the Hollis Street Library, {name} finds a fat book about volcanoes. “Why do mountains have holes on top?” The book flaps open.',
  'It’s a magic book! Warm wind blows out. {name} and Lumi step through onto a black, rocky island in Hawaii. “Aloha!” says Ranger Kai.',
  '“Why is the ground black?” asks {name}. “It’s old lava,” says Kai. “Melted rock that came up and cooled down hard.”',
  'Lumi likes to keep things. Lumi picks up a rock full of holes. It’s so light! “Bubbles made those holes,” says Kai. “They were in the hot lava.”',
  'Some lava rock is smooth and twisty, like rope. Some is rough and crunchy, like burnt toast. {name} touches both. Ouch! The rough one is pointy.',
  '“Why are plants growing on rock?” Kai points at ferns. “Volcano ash makes the soil rich.” A goose honks hello.',
  '“Where did this island come from?” asks {name}. “Volcanoes made it,” says Kai, “layer by layer, out of the sea.” The lava piled up higher and higher until it was an island.',
  'Rumble! The ground shakes. Lumi hides behind {name}. Kai stops joking. “That’s a small earthquake. Let’s walk to the lookout.”',
  'From far away, they watch a wide-awake volcano. An orange glow lights up the clouds. “Why so far?” “Lava is hotter than an oven.” We stay back to be safe.',
  '“Why does lava glow?” asks {name}. “Because it’s so very hot,” says Kai, “like the wires in a toaster.”',
  'The wind flips the pages. “Time to go,” says Kai. {name} and Lumi wave, and step back into the library.',
  'There is ash on their shoes. A small black pebble falls out of Lumi’s tail. {name} tucks it back in the book.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a rainy afternoon at the Hollis Street Library, {name} finds a fat book about volcanoes. “Why do some mountains have holes on top?” Before anyone can answer, the book flaps open by itself.',
  'Warm wind blows out of the pages. {name} and Lumi step through onto a black, rocky island in Hawaii. A ranger in a wide hat waves. “Aloha! I’m Kai. This old volcano is asleep. Lava-ly news!”',
  '“Why is the ground so black?” asks {name}. “It’s old lava,” says Kai. “Deep underground, rock gets so hot it melts. That’s magma. When it comes out, we call it lava.”',
  'Lumi keeps everything: buttons, acorns, socks. Now Lumi picks up a rock full of holes. It’s so light! “Gas bubbles got trapped as the lava cooled,” says Kai. “But rocks stay here, please.”',
  'Lumi puts the rock back with a big sigh. Some lava rock is smooth and twisty, like rope. Some is rough and crunchy, like burnt toast. {name} walks on both, very carefully.',
  '“Why are plants growing on rock?” asks {name}. Kai points to ferns and a tree with fluffy red flowers. “Volcano ash makes the soil rich.” A nēnē goose waddles by and honks.',
  '“But where did this whole island come from?” asks {name}. “Volcanoes made it,” says Kai. “Lava poured out under the sea, layer on layer, until it rose above the waves.”',
  'Rumble! The ground shakes. Lumi’s fur stands straight up. Kai stops joking. “That’s a small earthquake. Magma is moving deep down. No jokes now. We walk to the lookout, nice and calm.”',
  'From the lookout, far, far away, they see a wide-awake volcano. An orange glow lights up the clouds above it. “Why so far away?” “Lava is hotter than any oven,” says Kai.',
  '“Why does lava glow?” asks {name}. “Because it’s so very hot,” says Kai, “like the wires in a toaster.” Then Kai grins. “That’s my glowing report.” Lumi laughs again.',
  'The wind starts flipping pages in the sky. “Time to go home,” says Kai, tipping that wide hat. {name} and Lumi wave goodbye and step back into the quiet library.',
  'There is gray ash on their shoes. Then a small black pebble drops out of Lumi’s tail. Oops. {name} tucks it back into the book, where it belongs. The book closes with a happy thump.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a rainy afternoon at the Hollis Street Library, {name} finds a fat book about volcanoes. “Why do some mountains have holes on top?” Before anyone can answer, the book flaps open all by itself.',
  'Warm wind blows out of the pages. {name} and Lumi step through onto a black, rocky island in Hawaii, with the blue ocean all around. A ranger in a wide hat waves. “Aloha! I’m Kai. This old volcano is asleep. Lava-ly news!”',
  '“Why is the ground so black?” asks {name}. “It’s old lava,” says Kai. “Deep underground, rock gets so hot that it melts. That’s called magma. When it comes out of the ground, we call it lava.”',
  'Lumi keeps everything: buttons, acorns, one odd sock. Now Lumi picks up a rock full of tiny holes. It’s so light! “Gas bubbles got trapped as the lava cooled,” says Kai. “But rocks stay on the island, please.”',
  'Lumi puts the rock back with a big, dramatic sigh. Some lava rock is smooth and twisty, like rope. Some is rough and crunchy, like burnt toast. {name} walks on both, very carefully, in sturdy shoes.',
  '“Why are plants growing on rock?” asks {name}. Kai points to curly ferns and a tree with fluffy red flowers. “They’re some of the first to grow here. Volcano ash makes the soil rich.” A nēnē goose waddles by and honks.',
  '“But where did this whole island come from?” asks {name}. “Volcanoes made it,” says Kai. “Lava poured out under the sea, layer on layer, for a very long time, until it rose above the waves.”',
  'Rumble! The ground shakes. Lumi’s fur stands straight up like a brush. Kai stops joking. “That’s a small earthquake. Magma is moving deep down. No jokes now. We walk to the lookout, nice and calm.”',
  'From the lookout, far, far away, they see the island’s wide-awake volcano. An orange glow lights up the clouds above it, and steam curls up. “Why so far away?” “Lava is hotter than any oven,” says Kai.',
  '“Why does lava glow?” asks {name}. “Because it’s so very hot,” says Kai, “like the wires inside a toaster.” Then Kai grins again. “And that’s my glowing report.” Lumi laughs so hard that the shaking feels far away.',
  'The wind starts flipping giant pages across the sky. “Time to go home,” says Kai, tipping that wide hat. {name} and Lumi wave goodbye, take one big step, and land back in the quiet library.',
  'There is gray ash on their shoes. Then a small black pebble drops out of Lumi’s tail. Oops. {name} tucks it back into the book, where it belongs, and the book closes with a happy thump. “Why does the sea have waves?” {name} wonders.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On a rainy afternoon at the Hollis Street Library, {name} finds a fat, dusty book about volcanoes. “Why do some mountains have holes on top?” Before anyone can answer, the book flaps open all by itself, and its pages feel warm.',
  'Warm wind blows out of the pages. {name} and Lumi step through onto a black, rocky island in Hawaii, with the blue ocean all around. A ranger in a wide hat waves. “Aloha! I’m Kai. This old volcano is asleep. Which is lava-ly news!”',
  '“Why is the ground so black?” asks {name}. “It’s old lava,” says Kai. “Deep underground, rock gets so hot that it melts into a thick, glowing goo. That’s called magma. When it comes out of the ground, we call it lava.”',
  'Lumi keeps everything: buttons, acorns, one odd sock. Now Lumi picks up a rock full of tiny holes. It’s so light! “Gas bubbles got trapped inside as the lava cooled,” says Kai. “But rocks stay on the island, please. That’s the rule.”',
  'Lumi puts the rock back with a big, dramatic sigh. Some lava rock is smooth and twisty, like rope, and has a long name: pāhoehoe. Some is rough and crunchy, like burnt toast: ʻaʻā. {name} walks on both, very carefully.',
  '“Why are plants growing on rock?” asks {name}. Kai points to curly ferns and a tree with fluffy red flowers. “They’re some of the very first to grow here. Volcano ash makes the soil rich.” A nēnē goose waddles by and honks.',
  '“But where did this whole island come from?” asks {name}. “Volcanoes made it,” says Kai. “Lava poured out under the sea, layer on layer, for a very, very long time, until one day it rose above the waves.”',
  'Rumble! The ground shakes. Lumi’s fur stands straight up like a bottle brush. Kai stops joking at once. “That’s a small earthquake. Magma is moving deep down. No jokes now. We walk to the lookout, nice and calm, together.”',
  'From the lookout, far, far away, they see the island’s wide-awake volcano. An orange glow lights up the clouds above it, and steam curls into the sky. “Why so far away?” “Lava is hotter than any oven,” says Kai. “Far is safe.”',
  '“Why does lava glow?” asks {name}. “Because it’s so very hot,” says Kai, “like the wires inside a toaster.” Then the grin comes back. “And that’s my glowing report.” Lumi laughs so hard that the rumble feels far, far away.',
  'The wind starts flipping giant pages across the sky, like a book turning itself. “Time to go home,” says Kai, tipping that wide hat. {name} and Lumi wave goodbye, take one big step, and land back in the quiet library.',
  'There is gray ash on their shoes. Then a small black pebble drops out of Lumi’s tail. Oops. {name} tucks it back into the book, where it belongs, and the book closes with a happy thump. “Why does the sea have waves?” {name} wonders, and reaches for the next shelf.',
];

export default {
  id: 'library-book-that-opened-a-volcano',
  title: 'The Library Book That Opened a Volcano',
  mood: 'daytime',
  genre: 'learn',
  voice: 'curious-why',
  touches: ['ask-why', 'pretend-turns-real'],
  blurb:
    'A library book about volcanoes blows warm wind, and {name} and Lumi step right through to an island in Hawaii, where a joke-loving ranger answers every why.',
  lesson:
    'Every good answer leads to a new question, and some things are best enjoyed from far away.',
  artStyle:
    'Bold, sunny risograph-style prints in layered spot colors with a little grainy misregistration, like a science zine. Two worlds: a quiet library with rain on tall windows, wooden shelves and a green reading lamp; and a Hawaiian island of black lava rock, ropy and crunchy, with bright green ferns, trees with fluffy red flowers, a nēnē goose, the blue ocean, and a far-off orange glow on the clouds. Ranger Kai is a cheerful ranger with a wide-brimmed hat, a khaki shirt and a big grin. Lumi is a small orange fox with a white-tipped tail and a habit of carrying little treasures. Palette of lava black, fern green, ocean blue, hot orange and library brown.',
  scenes: [
    '{name} in the library opening a big volcano book; warm wind lifting Lumi’s fur.',
    'Stepping out of the book onto black rock; Ranger Kai waving.',
    'Kai kneeling by the black ground, explaining.',
    'Lumi holding a light rock full of holes, eyes shining.',
    '{name} walking on ropy smooth lava and rough crunchy lava.',
    'Ferns and a red-flowered tree on lava; a nēnē goose honking.',
    'A cutaway picture of an island growing from the sea, layer by layer.',
    'The ground rumbling; Lumi’s fur on end behind {name}.',
    'A far-off volcano glowing orange under the clouds, seen from a lookout.',
    'Kai grinning; Lumi laughing.',
    'Giant pages flipping in the sky; {name} and Lumi stepping back into the library.',
    'Ash on shoes; a pebble dropping from Lumi’s tail into the book.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} bring on the hike with Kai: a water bottle, or a sun hat?',
      options: [
        {
          icon: '💧',
          label: 'A water bottle',
          line: '{name} grabs a water bottle, because hikes are thirsty work.',
        },
        {
          icon: '👒',
          label: 'A sun hat',
          line: '{name} pops on a sun hat, because the island sun is bright.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How can {name} help Lumi feel brave: hold paws, or take a big, slow breath together?',
      options: [
        {
          icon: '🐾',
          label: 'Hold paws',
          line: '{name} holds Lumi’s paw, nice and tight, all the way there.',
        },
        {
          icon: '🌬️',
          label: 'Breathe together',
          line: '{name} and Lumi take one big, slow breath together, then walk on.',
        },
      ],
    },
  ],
} satisfies StarterStory;
