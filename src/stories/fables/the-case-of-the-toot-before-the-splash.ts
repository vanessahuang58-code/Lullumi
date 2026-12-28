import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case file, {name}!',
  'Soggy, soggy castles!',
  '“They did!” “No, THEY did!”',
  'Clue one: TOOT!',
  'Foghorn? No!',
  'A white feather.',
  'Webbed footprints. Up!',
  '“TOOT! Catch me!”',
  'Trumpet swan! Match!',
  'Flump. “Um, hello.”',
  'Brave up high.',
  '“I only tooted!”',
  'Rude toots.',
  '“Sorry,” says Trumbull.',
  'TOOT! Sorry, everyone!',
  'Build together!',
  'Case closed!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Inspector Sidle is a detective. She’s a crab, and she lives in a teapot! {name} helps her find out who did it.',
  'The sea lions and the pelicans each made a sandcastle. Then there was a big splash fight! Now it’s all wet. Who started it?',
  '“The pelicans did it!” say the sea lions. “No, the SEA LIONS did it!” say the pelicans.',
  'Clue one! They all heard a big TOOT first. Then somebody said something mean.',
  'Is it the foghorn? That’s a big, loud horn by the sea. But it only toots in fog, and today it’s sunny. So no!',
  'Clue two! {name} finds a white feather. It’s so long! It’s from a very big bird.',
  'Clue three! Here are some big footprints. They go up into the lighthouse!',
  'There’s Trumbull, at the top. He’s a swan, a big white bird. “TOOT! You can’t get me up HERE!”',
  'He toots just like a trumpet. So it was him! But how can they get him to come down?',
  'Here he is! Now he’s not so loud. He’s shy! “Um. Hello,” he says.',
  '“I feel brave when I’m up high,” says Trumbull. “But I don’t feel brave down here.”',
  '“Did you start the splash fight?” “No! I didn’t splash anyone!” he says. “I just tooted!”',
  '“What did you toot?” asks {name}. He tooted mean things about the castles! So they all got mad at each other.',
  '“Your mean words started the fight,” says the Inspector. “I’m sorry,” says Trumbull.',
  'So he goes back up, and he toots it to all of them. “TOOT! It was me! I’m sorry! Let’s all build together!”',
  'And they do! The pelicans bring water. The sea lions pat the sand. It’s one big castle!',
  '“Case closed!” says the Inspector. Now it’s time for some ice cream, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: The Toot Before the Splash. Detective: Inspector Sidle, a hermit crab in a blue teapot. Helper: {name}.',
  'At the Sandcastle Fair, two prize castles are soggy heaps. Everyone is dripping and cross. Who started the Great Splash?',
  'The Inspector walks sideways, so she reaches the ice cream hut first. “The sea lions started it!” “No, the PELICANS did!”',
  'Clue one: both sides heard a big, brassy TOOT, then a rude voice. “Aha,” says the Inspector. “A tooter!”',
  '“The foghorn! Case closed!” But {name} knows a fact: foghorns only sound in fog. Today is sunny. Not closed!',
  'Clue two: a long white feather, as long as {name}’s arm. Fact: a big swan has about twenty-five thousand feathers!',
  'Clue three: big webbed footprints up the lighthouse steps. The Inspector goes round three times before she finds the door.',
  'On top stands Trumbull, a trumpeter swan in a red jacket. “TOOT!” he blares. “Nobody can catch me up HERE!”',
  'Fact: trumpeter swans have a loopy windpipe inside, like a trumpet. That TOOT is a match! But how to get him down?',
  'Flump. Down on the sand, Trumbull does not look so big. “Oh. Um. Hello,” he mumbles. “Lovely weather.”',
  '“Up there I feel tall,” Trumbull admits, going pink. “It wasn’t me being brave. It was the lighthouse.”',
  '“Did you start the Great Splash?” asks the Inspector. “Me? I never threw one drop!” says Trumbull. “I only tooted!”',
  '“What did you toot?” asks {name}. Rude things about both castles, says Trumbull. So each side blamed the other.',
  '“Stirring up a squabble is joining in,” says the Inspector, “even if you stay dry.” “I’m sorry,” whispers Trumbull.',
  '{name} has an idea. Trumbull toots from the top: “It was me! Sorry! TOOT! Let’s build one castle together!”',
  'Pelicans carry water in their big pouches. Sea lions pat the sand. Trumbull toots the beat. One enormous castle!',
  '“Case closed!” says the Inspector. {name} writes: Words that start a squabble count too. Then, ice cream for everyone!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file forty-seven: The Toot Before the Splash. Detective: Inspector Lucastra Sidle, a hermit crab who lives in a blue teapot. Junior Detective: {name}. Let’s begin.',
  'The scene: the Barnacleby Sandcastle Fair. The pelicans’ castle and the sea lions’ castle are now two soggy heaps. Everyone is dripping and cross. Somebody started a Great Splash.',
  'The Inspector walks sideways, as hermit crabs do, so she reaches the ice cream hut first. “The sea lions started it!” squawk the pelicans. “The PELICANS did!” bark the sea lions.',
  '{name} writes down clue one. Both sides heard a huge, brassy TOOT just before the splash, then a voice saying something rude about their castle. “Aha,” says the Inspector. “A tooter.”',
  'She points at the lighthouse foghorn. “Case closed!” But {name} checks the notebook. Fact: foghorns only sound in fog, to warn ships. Today the sky is blue. “Case… not closed.”',
  'Clue two: a long white feather, as long as {name}’s arm. Fact: a big swan has about twenty-five thousand feathers. “A large white bird,” murmurs the Inspector.',
  'Clue three: big webbed footprints, leading up the lighthouse steps. The Inspector scuttles sideways round the lighthouse three times before she finds the door. {name} waits at the top.',
  'On the balcony stands Trumbull Honksworth, a trumpeter swan in a red band jacket. “TOOT!” he blares. “Go away, little crab! Nobody can catch me up HERE!”',
  '{name} remembers a fact. Trumpeter swans are named for their loud call. Their windpipe loops inside their chest, like a trumpet. That TOOT is a match! But how to get him down?',
  'Flump. Down on the sand, Trumbull does not look so big. He shuffles his feet. “Oh. Um. Hello,” he mumbles. “Lovely weather.” The Inspector raises one eyestalk.',
  '“Bold on the roof, shy on the beach,” notes the Inspector. Trumbull goes pink. “Up there I feel tall,” he admits. “It wasn’t me being brave. It was the lighthouse.”',
  '“Did you start the Great Splash?” asks the Inspector. “Me?” gasps Trumbull. “I never threw one drop! I never flicked one grain of sand! I only tooted.” {name} writes that down.',
  '“What did you toot?” asks {name}. Trumbull told the pelicans their castle looked like a lumpy potato, and the sea lions theirs smelled of seaweed soup. Each side blamed the other.',
  'The Inspector snaps her claw. “You stayed dry, Trumbull. But stirring up a squabble is joining in, even if you never splash a drop.” Trumbull’s neck droops. “I’m sorry.”',
  '{name} has an idea: a loud voice can fix things too. Trumbull climbs back up and blares, “TOOT! Nobody said those rude things. It was me! Sorry! Let’s build together!”',
  'Fact: a pelican’s pouch holds more water than its tummy. So pelicans carry water, sea lions pat sand, and Trumbull toots the beat. Soon there is one enormous castle.',
  '“Case closed!” says Inspector Sidle. {name} writes the last line: Words that start a squabble count too. Then the Inspector sidles off for an ice cream, and reaches the right hut first.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file forty-seven: The Toot Before the Splash. Detective: Inspector Lucastra Sidle, a hermit crab who lives in a borrowed blue teapot. Junior Detective: {name}, with a notebook. Let’s begin.',
  'The scene: the Barnacleby Sandcastle Fair. Two prize sandcastles, one by the pelicans and one by the sea lions, are now two soggy heaps. Everyone is dripping and cross. Somebody started a Great Splash.',
  'Inspector Sidle walks sideways, as hermit crabs do, so she reaches the ice cream hut first. “The sea lions started it!” squawk the pelicans. “The PELICANS did!” bark the sea lions.',
  '{name} writes down clue one. Both sides heard the same thing just before the splash: a huge, brassy TOOT, then a voice saying something rude about their sandcastle. “Aha,” says the Inspector. “A tooter.”',
  'She points at the lighthouse foghorn. “Foghorns toot! Case closed!” But {name} checks the notebook. Fact: a foghorn only sounds in fog, to warn ships. Today the sky is blue. “Case… not closed,” sighs the Inspector.',
  'Clue two: a long white feather on the sand, as long as {name}’s arm. Fact: a big swan has about twenty-five thousand feathers. “A large white bird,” murmurs the Inspector, snapping her claw.',
  'Clue three: big webbed footprints leading up the lighthouse steps. The Inspector scuttles after them sideways, and goes round the lighthouse three times before she finds the door. {name} waits at the top.',
  'On the balcony stands Trumbull Honksworth, a trumpeter swan in a red band jacket with brass buttons. “TOOT!” he blares. “Go away, little crab! Nobody can catch me up HERE!”',
  '{name} remembers a fact. Trumpeter swans are named for their loud, brassy call. Their windpipe loops inside their chest, like the tubes of a trumpet. That TOOT is a match! But how to get him down?',
  'Flump. Down on the sand, Trumbull does not look so big. He shuffles his black feet. He fiddles with a button. “Oh. Um. Hello,” he mumbles. “Lovely weather.” The Inspector raises one eyestalk.',
  '“Bold on the roof, shy on the beach,” the Inspector notes. Trumbull goes pink. “Up there I feel tall,” he admits. “It wasn’t me being brave. It was the lighthouse.”',
  '“Did you start the Great Splash?” asks the Inspector. “Me?” gasps Trumbull. “I never threw one drop! I never flicked one grain of sand! I only tooted.” {name} writes that down carefully.',
  '“What did you toot?” asks {name}. Trumbull stares at his feet. He told the pelicans their castle looked like a lumpy potato, and the sea lions theirs smelled of seaweed soup. Each side blamed the other.',
  'The Inspector snaps her claw. “You stayed dry as toast, Trumbull. But stirring up a squabble is joining in, even if you never splash a drop.” Trumbull’s long neck droops. “I’m sorry,” he whispers.',
  '{name} has an idea: a voice that loud could fix things too. So Trumbull climbs back up and blares, “TOOT! Nobody said those rude things. It was me! Sorry! TOOT! Let’s build one castle together!”',
  'Fact: a pelican’s pouch holds more water than its tummy. So the pelicans carry water, the sea lions pat sand with their flippers, and Trumbull toots the beat. By lunch there is one enormous castle.',
  '“Case closed!” says Inspector Sidle, with a snap. {name} writes the last line: Words that start a squabble count too. Then the Inspector sidles off for an ice cream, and reaches the right hut first.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Case file number forty-seven: The Toot Before the Splash. Detective: Inspector Lucastra Sidle, a hermit crab who lives in a borrowed blue teapot. Junior Detective: {name}, with a notebook and a very sharp pencil. Let’s begin.',
  'The scene: the Barnacleby Sandcastle Fair, this morning. Two prize sandcastles, one built by the pelicans and one by the sea lions, are now two soggy heaps. Everyone is dripping, sandy and extremely cross. Somebody started a Great Splash.',
  'Inspector Sidle walks sideways, as hermit crabs do, so she arrives at the ice cream hut first. Then the pier. Then, finally, the beach. “The sea lions started it!” squawk the pelicans. “The PELICANS started it!” bark the sea lions.',
  '{name} writes down clue one. Both sides heard the very same thing just before the splash: a huge, brassy TOOT, and then a voice saying something very rude about their sandcastle. “Aha,” says the Inspector. “A tooter.”',
  'She points her claw at the lighthouse foghorn. “Foghorns toot! Case closed!” But {name} checks the notebook. Fact: a foghorn only sounds in fog, to warn ships. Today the sky is as blue as a swimming pool. “Case… not closed,” sighs the Inspector.',
  'Clue two: a long white feather lying on the sand, as long as {name}’s arm. Fact: a big swan has about twenty-five thousand feathers, so it can easily spare one. “A large white bird,” murmurs the Inspector, snapping her claw.',
  'Clue three: big webbed footprints, leading up the lighthouse steps. The Inspector scuttles after them sideways, and goes all the way round the lighthouse three times before she finds the door. {name} waits politely at the top.',
  'There on the balcony stands Trumbull Honksworth, a trumpeter swan in a red band jacket with shiny brass buttons. “TOOT!” he blares down. “Go away, little crab! Nobody can catch me up HERE!” He wiggles his tail feathers rudely.',
  '{name} remembers a fact. Trumpeter swans are named for their loud, brassy call, and their long windpipe loops round inside their chest, like the tubes of a trumpet. That TOOT is a perfect match. But how to get him down?',
  'Flump. Down on the sand, Trumbull does not look so big. He shuffles his big black feet. He fiddles with a brass button. “Oh. Um. Hello,” he mumbles. “Lovely weather for it.” The Inspector raises one eyestalk.',
  '“Bold on the roof, shy on the beach,” the Inspector notes. Trumbull goes pink. “Up there I feel tall,” he admits. “It was never me being brave. It was the lighthouse. Anyone can be rude from a high place.”',
  '“Did you start the Great Splash?” asks the Inspector. “Me?” gasps Trumbull. “I never threw one drop of water! I never flicked one grain of sand! I only tooted.” {name} writes that down very carefully.',
  '“What did you toot?” asks {name}. Trumbull stares at his feet. He told the pelicans their castle looked like a lumpy potato. He told the sea lions theirs smelled of seaweed soup. Each side thought the other had said it.',
  'The Inspector snaps her claw. “Trumbull Honksworth, you stayed as dry as toast. But stirring up a squabble is joining in, even if you never splash one drop.” Trumbull’s long neck droops like a wilted flower. “I’m sorry,” he whispers.',
  '{name} has an idea: a voice that loud could fix things too. So Trumbull climbs back up the lighthouse and blares, “TOOT! Nobody said those rude things. It was me! I’m sorry! TOOT! Shall we build one castle together?”',
  'Fact: a pelican’s pouch holds more water than its tummy. So the pelicans carry water, the sea lions pat sand with their flippers, and Trumbull toots the beat. By lunch, there is one enormous castle, with a tiny lighthouse on top.',
  '“Case closed!” says Inspector Sidle, with a snap of her claw. {name} writes the last line in the notebook: Words that start a squabble count too. Then the Inspector sidles off for an ice cream, and arrives at the right hut first.',
];

export default {
  id: 'the-case-of-the-toot-before-the-splash',
  title: 'The Case of the Toot Before the Splash',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'case-file',
  touches: ['animal-detectives', 'kind-heroes'],
  source: {
    tale: 'The Trumpeter Taken Prisoner',
    origin: 'Aesop’s Fables (Townsend no. 249)',
  },
  blurb:
    'Who started the Great Splash at the Sandcastle Fair? A sideways hermit-crab Inspector suspects the foghorn. Junior Detective {name} follows a feather, some webbed footprints and a very brassy TOOT to the top of the lighthouse, where someone is much braver than he is on the ground.',
  lesson: 'Stirring other people up to squabble is joining in, even if you never touch a thing.',
  artStyle:
    'Sunny, chunky clay-model picture-book art, like handmade plasticine figures photographed on a real sandy set, with thumbprint textures, little clay shells and soft afternoon shadows. Palette: sand gold, sea turquoise, lighthouse red and white, and ice-cream pastels. Barnacleby beach has a striped red-and-white lighthouse with a round balcony and a foghorn, a wooden pier, a pink ice cream hut and rock pools. Inspector Lucastra Sidle is a small orange hermit crab living in a chipped blue teapot (her eyestalks poke out of the lid, her legs out of the spout side), carrying a magnifying glass in one claw, always scuttling sideways. Trumbull Honksworth is a large white trumpeter swan with an all-black beak and black feet, wearing a red band jacket with shiny brass buttons; up on the lighthouse he puffs his chest out, on the sand he shrinks and fiddles with a button. The pelicans are big and grey-white with stretchy pouches; the sea lions are glossy brown with whiskers. The child carries a small notebook and a very sharp pencil.',
  scenes: [
    'A case-file title card pinned to a cork board; Inspector Sidle peeking out of her blue teapot with a magnifying glass; the child with a notebook.',
    'Two soggy, collapsed sandcastles; dripping pelicans on one side, sandy sea lions on the other, all scowling.',
    'Inspector Sidle scuttling sideways past the ice cream hut and the pier; pelicans and sea lions pointing at each other.',
    'The child writing CLUE ONE: TOOT! in the notebook; a big brassy sound word hanging in the air above the beach.',
    'The Inspector pointing at the lighthouse foghorn; the child pointing at a cloudless blue sky.',
    'A long white feather on the sand next to the child’s outstretched arm, the same length.',
    'Big webbed footprints going up the lighthouse steps; the Inspector going round and round the base; the child at the top.',
    'Trumbull the swan on the lighthouse balcony, chest puffed, tooting down, wiggling his tail.',
    'A cutaway fact drawing of a swan with a looping windpipe like trumpet tubes; the child nodding.',
    'Trumbull on the sand, suddenly small, shuffling his black feet and fiddling with a brass button.',
    'Trumbull blushing pink, glancing up at the tall lighthouse; the Inspector taking notes.',
    'Trumbull with wings spread, looking innocent; the child writing carefully.',
    'Two thought bubbles: a pelican sandcastle drawn as a lumpy potato, a sea lion castle with wavy smell lines; Trumbull staring at his feet.',
    'The Inspector snapping her claw; Trumbull’s long neck drooping like a wilted flower.',
    'Trumbull back on the balcony, tooting a big SORRY; pelicans and sea lions looking up in surprise.',
    'Pelicans carrying water in their pouches, sea lions patting sand, Trumbull keeping time; one enormous castle with a tiny lighthouse on top.',
    'CASE CLOSED stamped on the file; the Inspector at the ice cream hut with a cone; the child closing the notebook.',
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
      ask: 'The foghorn didn’t do it! Where should {name} look next: under the pier, or by the rock pools?',
      options: [
        {
          icon: '🌊',
          label: 'Under the pier',
          line: '{name} looks under the pier, and spots something white.',
        },
        {
          icon: '🦀',
          label: 'By the rock pools',
          line: '{name} looks by the rock pools, and spots something white.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} get Trumbull to come down: ask politely, or hold up a pondweed sandwich?',
      options: [
        {
          icon: '🙏',
          label: 'Ask politely',
          line: '“Please come down,” calls {name}. And down Trumbull flaps.',
        },
        {
          icon: '🥪',
          label: 'Pondweed sandwich',
          line: '{name} holds up a pondweed sandwich. And down Trumbull flaps.',
        },
      ],
    },
  ],
} satisfies StarterStory;
