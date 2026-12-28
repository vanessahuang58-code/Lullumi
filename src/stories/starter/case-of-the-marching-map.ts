import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Picnic! Ants! March, march!',
  'Who leads them, {name}? Nova sweeps.',
  'A tiny map? No.',
  'One straight line.',
  'Six legs! Three parts!',
  'Tap, tap. Hello!',
  'Sisters! They share!',
  'Tidy swish! Oops. Lost!',
  'Paper! Stop! Sniff, sniff.',
  'A smelly path!',
  'An idea!',
  'Found it! Yum!',
  'March, march, that way!',
  'An ant house! Hello, queen!',
  'Old path? All gone!',
  'Two picnics. Case closed!',
  'Jam on Nova! Oh no. March, march!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Nova the cat have a picnic in the park. Then here come some ants! March, march, march!',
  '{name} and Nova are detectives. How do all the ants know where to go? They want to find out! Nova sweeps up some crumbs with her tail.',
  '“I think somebody gave them a map,” says Nova. They look for a map. But there isn’t one.',
  'Here’s the first clue. The ants all walk in one straight line. Nobody gets lost.',
  '{name} looks at one ant very closely. It has six legs. It has a head, a middle and a big round back end. All bugs like ants have six legs!',
  'Here’s another clue. Ants have two little feelers on their heads. When two ants meet, their feelers touch. Tap, tap! That’s how ants smell things!',
  'All these ants are sisters! They live together and help each other. When one finds food, she takes it home to share. Nobody eats it all by herself.',
  'Then Nova’s tail sweeps across the line. Swish! Now the ants don’t know where to go! They walk in circles.',
  '{name} wants to test it. {name} puts some paper on the ground, right across their line. The ants stop! They tap, tap the paper with their feelers. They can’t find the way!',
  '“I know!” says {name}. “The ants put a smell on the ground. They all follow the smell! Nova’s tail wiped it away.”',
  '“We don’t want to step on the ants,” says {name}. “Let’s make them their own picnic, far away from ours!”',
  'One ant walks far away from the others. It finds the treat on the big leaf. Yum!',
  'The ant runs home. It leaves a new smell on the ground as it goes. So now all the ants follow the new smell to the treat!',
  '{name} and Nova follow the ants to their home. It’s under a little hill of dirt. It has lots of rooms! One room is for food. One is for babies. And one is for the queen. She’s the mother of all the ants!',
  'What about the old line, by the blanket? No ants! When they stop walking there, the smell goes away. So no one goes the wrong way.',
  'Now there are two picnics. One is for the ants. One is for {name} and Nova. The detectives did it!',
  'But wait. Nova has some jam on her face. She doesn’t know it. Uh-oh! Here come the ants again. March, march, march!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '12:00. Detectives {name} and Nova the cat are having a picnic under the willow in Wexley Park. 12:01. Ants! A long line of them, marching over the blanket.',
  'March, march, past the sandwiches. How do they all know where to go? It’s a new case! Nova hates crumbs, so she sweeps them up with her tail.',
  '12:03. Nova has a guess. “Someone gave them a map!” They look everywhere. No map. Not even a tiny one.',
  '12:05. Clue number one: the ants walk in one neat line. The same path, again and again. Nobody gets lost.',
  '12:06. {name} looks closely at one ant. Six legs. Three body parts: a head, a middle and a round back end. That means an ant is an insect. Every insect has six legs!',
  '12:07. Clue number two: when two ants meet, they touch antennas. Tap, tap. Ants smell with their antennas!',
  '12:08. {name} writes a fact. All these ants are sisters! They work as a team. An ant even has an extra tummy, just for carrying food home to share.',
  '12:09. Clue number three: Nova sweeps crumbs with her tail, right across the line. Swish! Suddenly the ants go round in muddled circles.',
  'Time for a test! {name} lays a strip of paper across the path. The ants stop at the edge. Tap, tap. It’s only flat paper. So what’s missing? {name} starts to think.',
  '12:10. {name} puts it together. “The ants leave a smell on the ground, and Nova wiped it away! The path is a smell map!”',
  '12:11. But nobody wants squished ants. {name} spots the sugar bowl. “Let’s give them a picnic of their own!”',
  '12:15. Far away on a big leaf, a scout ant finds the treat. Antennas up. Jackpot!',
  '12:16. The scout hurries home, leaving a new smell path behind it. The other ants smell it, and the whole line turns. March, march, that way!',
  '12:18. {name} and Nova follow the line to a little hill of dirt. Underneath are tunnels and rooms: a pantry for food, a nursery for babies, and a room for the queen. She lays all the eggs!',
  '12:19. And the old path across the blanket? Empty! When the food is gone, the ants stop leaving a smell there, and the old smell fades. So nobody marches the wrong way.',
  '12:20. Two picnics, side by side. Ants can carry crumbs bigger than they are! Case closed.',
  '12:21. Nova, who hates mess, has strawberry jam on one whisker. She does not know. Tap, tap. March, march, march!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '12:00. A picnic under the willow in Wexley Park: sandwiches, strawberries, lemonade. 12:01. Ants! A long line of them, marching straight over the blanket.',
  'March, march, past the sandwiches. Detectives {name} and Nova the cat open the Case of the Marching Map. Nova cannot stand crumbs. She keeps sweeping them away with her tail.',
  '12:03. Nova has a guess. “Somebody gave them a map!” They look under every napkin. No map. Not even a tiny one the size of a crumb.',
  '12:05. Clue number one: the ants walk in one neat line, all on the same path, again and again. Not one ant wanders off. Nobody gets lost.',
  '12:06. Detective {name} bends down for a closer look. Six legs, and three body parts: a head, a middle and a round back end. That’s how you know an ant is an insect. Nova counts her own legs. “Four,” she says, crossly.',
  '12:07. Clue number two: when two ants meet, they stop and touch antennas. Tap, tap. Why? Ants smell with their antennas. It’s how they say who they are.',
  '12:08. {name} writes down a fact. The ants in this line are all sisters, and they work as a team. An ant has two stomachs: one for her own lunch, and one for carrying food home to share. “I don’t share my lunch,” says Nova.',
  '12:09. Clue number three: Nova sweeps a few crumbs off the blanket with her tail. Swish! Right across the line! Suddenly the ants are muddled and go round in little circles.',
  'Good detectives test their ideas. So {name} gently lays a strip of paper across the path. The first ant stops at the edge. Tap, tap. Then the next one stops, and the next. It’s only flat paper. They could walk right over it! What’s missing?',
  '12:10. {name} puts it all together. “Ants leave a smell on the ground wherever they walk. The path is the map! A smell map, and only ants can read it!”',
  '12:11. But nobody wants squished ants, and nobody wants ants in the lemonade. {name} spots the sugar bowl. “Let’s give them a picnic of their own!”',
  '12:15. Far away on a big flat leaf, a scout ant finds the treat. Antennas up, wiggle, wiggle. Jackpot! It’s the biggest snack this ant has ever seen.',
  '12:16. The scout hurries home, leaving a brand-new smell path behind. One ant follows it, then ten, then the whole line turns. March, march, that way!',
  '12:18. The detectives follow the line all the way to a little hill of crumbly dirt. That’s only the roof! Down below are tunnels and rooms: a pantry for food, a nursery for the babies, and a room for the queen, who lays all the eggs. “It’s very tidy,” says Nova. From Nova, that’s high praise.',
  '12:19. And the old path across the blanket? Not one ant! When there’s no more food at the end, they stop adding smell, and the old smell slowly fades into the air. It’s a map that rubs itself out.',
  '12:20. Two picnics, side by side. The ants carry off sugar crumbs bigger than their own heads. Ants are very strong for their size. Case closed!',
  '12:21. Nova, the tidiest cat in Wexley Park, washes her paws. But she has a blob of strawberry jam on one whisker, and she doesn’t know. Tap, tap. March, march, march!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '12:00. A picnic under the willow in Wexley Park: cucumber sandwiches, strawberries and pink lemonade. 12:01. Ants! A long line of them, marching straight across the blanket.',
  'March, march, past the sandwiches. Detectives {name} and Nova the cat open the Case of the Marching Map. Nova cannot stand crumbs. Every time she sees one, she sweeps it away with her fluffy tail. Swish.',
  '12:03. Nova has a guess, and she’s very sure. “Somebody gave them a map!” They look under every napkin and inside every cup. No map. Not even a tiny one the size of a crumb.',
  '12:05. Clue number one: the ants walk in one neat line, all on exactly the same path, again and again. Not one ant wanders off for a look. Nobody gets lost.',
  '12:06. Detective {name} bends down for a closer look. Six legs, and three body parts: a head, a middle and a round back end. That’s how you know an ant is an insect. Spiders have eight legs, so they don’t count. Nova counts her own legs. “Four,” she says, a little crossly.',
  '12:07. Clue number two: when two ants meet, they stop and touch antennas. Tap, tap. Why? Ants smell with their antennas. A quick tap tells them who’s who and where they’ve been.',
  '12:08. {name} writes down a fact. The ants in this line are all sisters, and they work as a team. An ant has two stomachs: one for her own lunch, and one for carrying food home to share. When a hungry sister taps her, she passes some over. “I don’t share my lunch,” says Nova.',
  '12:09. Clue number three: Nova spots a crumb, and of course she sweeps it with her tail. Swish! Right across the line! Suddenly the ants are muddled. They go round in little circles, sniffing for the way.',
  'Good detectives test their ideas. So {name} gently lays a strip of paper across the path. The first ant stops at the edge. Tap, tap. Then the next one stops, and the next. It’s only flat paper. They could walk right over it! But something that was on the ground isn’t on the paper. What’s missing?',
  '12:10. {name} puts all three clues together. “Ants leave a smell on the ground wherever they walk. The path is the map! It’s a smell map, and only ants can read it!”',
  '12:11. But nobody wants squished ants, and nobody wants ants in the lemonade either. Then {name} spots the little sugar bowl. “I know. Let’s give them a picnic of their very own!”',
  '12:15. Far away, on a big flat leaf under the oak tree, a scout ant finds the treat. Antennas up, wiggle, wiggle. Jackpot! It’s the biggest snack this ant has ever seen.',
  '12:16. The scout hurries home, leaving a brand-new smell path behind. One ant follows it, then ten, then a hundred, until the whole line bends away from the blanket. March, march, that way!',
  '12:18. The detectives follow the line all the way to a little hill of crumbly dirt. That’s only the roof! Down below are tunnels and rooms: a pantry for food, a nursery for the babies, and a room for the queen, who lays all the eggs. Thousands of ants can live in one nest. “It’s very tidy,” says Nova. From Nova, that’s high praise.',
  '12:19. And the old path across the blanket? Not one ant! When there’s no more food at the end, they stop adding smell, and the old smell slowly fades into the air. So the map is always up to date. It’s a map that rubs itself out.',
  '12:20. Two picnics, side by side. The ants carry off sugar crumbs bigger than their own heads. For their size, ants are some of the strongest animals around. Case closed!',
  '12:21. Nova, the tidiest cat in Wexley Park, washes her paws and smooths her fur. But she has a blob of strawberry jam on one whisker, and she doesn’t know. One ant stops. Tap, tap. March, march, march!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '12:00. A picnic under the willow in Wexley Park: cucumber sandwiches, a bowl of strawberries and a jug of pink lemonade. 12:01. Ants! A long line of them, marching straight across the blanket like they own it.',
  'March, march, past the sandwiches. March, march, around the cup. Detectives {name} and Nova the cat open a brand-new file: the Case of the Marching Map. Nova cannot stand crumbs. Every time she sees one, she sweeps it away with her fluffy tail. Swish.',
  '12:03. Nova has a guess, and she’s very sure about it. “Somebody gave them a map!” They look under every napkin and inside every cup. No map. Not even a tiny one the size of a breadcrumb.',
  '12:05. Clue number one: the ants walk in one neat line, all on exactly the same path, again and again, there and back. Not one ant wanders off to look around. Nobody gets lost. How do they know?',
  '12:06. Detective {name} bends down for a closer look. Six legs, and three body parts: a head, a middle and a round back end. That’s how you know an ant is an insect. Spiders have eight legs, so they don’t count. Nova counts her own legs. “Four,” she says, a little crossly. “I was hoping for more.”',
  '12:07. Clue number two: when two ants meet, they stop and touch antennas. Tap, tap. Why? Ants smell with their antennas, and a quick tap tells them who’s from their nest and what they’ve found.',
  '12:08. {name} writes down a fact. The ants in this line are all sisters, and they work as a team. An ant has two stomachs: one for her own lunch, and one for carrying food home to share. When a hungry sister taps her, she passes some over. “I don’t share my lunch,” says Nova. Then she thinks about it, and gives {name} a strawberry.',
  '12:09. Clue number three: Nova spots one more crumb, and of course she sweeps it away with her tail. Swish! Right across the line! Suddenly the ants are muddled. They go round and round in little circles, sniffing and sniffing, until one finds the way again.',
  'Good detectives test their ideas. So {name} gently lays a strip of paper across the path. The first ant stops at the edge. Tap, tap. Then the next one stops, and the next. It’s only flat paper. They could walk right over it! But something that was on the ground isn’t on the paper. What’s missing? {name} looks at the paper. Then {name} looks at Nova’s tail.',
  '12:10. {name} puts all three clues together. “Ants leave a smell on the ground wherever they walk, and the others follow it. The path is the map! It’s a smell map, and only ants can read it!”',
  '12:11. But nobody wants squished ants, and nobody wants ants doing the backstroke in the lemonade either. Then {name} spots the little sugar bowl. “I know. Let’s give them a picnic of their very own!”',
  '12:15. Far away, on a big flat leaf under the oak tree, a scout ant finds the treat. Antennas up, wiggle, wiggle. Jackpot! It’s the biggest, sweetest, most amazing snack this ant has ever seen.',
  '12:16. The scout hurries home, leaving a brand-new smell path behind. One ant follows it, then ten, then a hundred, until the whole marching line bends away from the blanket. March, march, that way!',
  '12:18. The detectives follow the line all the way to a little hill of crumbly dirt. That’s only the roof! Down below are tunnels and rooms: a pantry for food, a nursery for the babies, and a room for the queen, who lays all the eggs. Thousands of ants can live in one nest. “It’s very tidy,” says Nova. “They carry their garbage outside, you know.” From Nova, that’s high praise.',
  '12:19. And the old path across the blanket? Not one ant! When there’s no more food at the end, they stop adding smell, and the old smell slowly fades into the air. So the map is always up to date. It’s a map that rubs itself out. “Now THAT is tidy,” says Nova.',
  '12:20. Two picnics, side by side, and everybody happy. The ants carry off sugar crumbs bigger than their own heads. For their size, ants are some of the strongest animals on Earth. Case closed!',
  '12:21. Nova, the tidiest cat in all of Wexley Park, washes her paws and smooths every hair. But she has a blob of strawberry jam on one whisker, and she has no idea. One ant stops and turns. Tap, tap. March, march, march!',
];

export default {
  id: 'case-of-the-marching-map',
  title: 'The Case of the Ants’ Marching Map',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  blurb:
    'A line of ants marches straight through the picnic, and nobody can find their map. Detective {name} and Nova the cat crack the case, minute by minute, and give the ants a picnic of their own.',
  lesson: 'Clever, kind ideas can share a space instead of fighting over it.',
  artStyle:
    'Bright, busy, close-to-the-ground picture-book art in risograph-style printing with chunky grain and three or four punchy inks (tomato red, grass green, sunflower yellow, ink blue): a checkered picnic blanket under a drooping willow in a city park, cucumber sandwiches, a bowl of strawberries, a jug of pink lemonade, a little sugar bowl, a big flat oak leaf. Ants are small, friendly and drawn simply, with dotted lines showing their invisible smell path. Each page has a stamped time (12:01, 12:03…) in the corner like a detective’s log. Nova the cat is a fluffy gray cat with a long plumy tail she uses as a broom and a tiny notebook. Lively, funny and warm, seen from an ant’s-eye view, nothing creepy or crawly-scary.',
  scenes: [
    'A picnic under a willow; a line of ants marching across the blanket.',
    'The child and Nova the cat opening a notebook, ants marching past a sandwich.',
    'Nova peering under napkins for a tiny map.',
    'A neat single line of ants, close up, all on one path.',
    'A big close-up of one ant through a magnifying glass: six legs, three body parts, two bent antennas.',
    'Two ants touching antennas, little tap-tap marks.',
    'Two ants sharing food mouth to mouth in the line, others trotting home with crumbs.',
    'Nova’s tail swishing across the line; ants going round in circles.',
    '{name} laying a strip of paper across the ants’ path; the ants stopping at its edge, feeling with their antennas.',
    'The child pointing to a dotted smell trail drawn on the ground.',
    'The child holding up a sugar cube, Nova surprised.',
    'A scout ant on a big oak leaf discovering a sugar cube.',
    'The ant line bending away from the blanket toward the oak tree.',
    'A cutaway of an anthill: tunnels, a nursery with tiny white eggs, a pantry, and the big queen in her room.',
    'The old empty path across the blanket fading away, faint dots disappearing; not an ant in sight.',
    'Two picnics side by side; ants carrying sugar crumbs.',
    'Nova with jam on a whisker, one ant turning toward her.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Where should Detective {name} look next: under the blanket, or in the picnic basket?',
      options: [
        {
          icon: '🧺',
          label: 'Picnic basket',
          line: '{name} peeks in the basket. No map. Just ants.',
        },
        {
          icon: '🟥',
          label: 'Under the blanket',
          line: '{name} lifts the blanket. No map. Just ants.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} put out for the ants’ own picnic: a sugar cube, or a dab of honey?',
      options: [
        {
          icon: '🧊',
          label: 'A sugar cube',
          line: '{name} sets a sugar cube on a big leaf, far from the blanket.',
        },
        {
          icon: '🍯',
          label: 'A dab of honey',
          line: '{name} sets a dab of honey on a big leaf, far from the blanket.',
        },
      ],
    },
  ],
} satisfies StarterStory;
