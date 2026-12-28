import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Hello! Sorry!”',
  '“No room! Shoo!”',
  '“They don’t like me.”',
  '“Sorry, sorry, sorry.”',
  'WEEEEE! Bath!',
  '“My MUD!”',
  '“My perch!” “MY perch!”',
  '“Oh! Not me!”',
  '{name}: “Why?”',
  '“Sorry, perch.” Wobble!',
  '…Steady.',
  '“Fine. Stay.”',
  '“Not about me.”',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} carries Pipsalina to the hen house. She’s a small, round bird. “Hello! Sorry!” she says. She says sorry a lot!',
  'Two grumpy roosters sit on the perch. That’s a long stick where birds sleep. “No room! Go away!” Bonk! They push her out.',
  'Pipsalina is sad. “They don’t like me,” she says. Truffleton the pig sits in his mud. “Mm,” he says.',
  '“Why don’t they like me? Is it my spots? Is it my suitcase? Sorry, sorry, sorry!”',
  'Then the goose picks Truffleton up. It’s time for his bath. “WEEEEE!” he yells. He doesn’t like it at all!',
  'Truffleton comes back. He’s all clean. “A bath takes away my MUD,” he says. “That’s why I yelled.”',
  'Now the two roosters yell at each other. “It’s MY perch!” “No, it’s MINE!” Bonk! Bonk!',
  '“Oh!” says Pipsalina. “They’re grumpy with each other too! So it’s not because of me!”',
  '“But why are they so grumpy?” asks {name}. “Go and look,” says Truffleton.',
  'Pipsalina hops up on the perch. “Sorry, perch,” she says. It wobbles! One of its legs is too short.',
  '{name} puts a corncob under the short leg. Now the perch doesn’t wobble. And the roosters stop yelling!',
  'They were grumpy because it wobbled! “You can stay,” says one rooster. “Sleep in the middle,” says the other. “It’s warm.”',
  '“They weren’t mad at me,” Pipsalina tells Truffleton. “Mm,” he says. He’s back in his mud.',
  'Now everyone is asleep. The roosters snore. Truffleton snores. Goodnight, Pipsalina. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At sunset, {name} carries a small, round partridge to the hen house. “Hello!” she says. “I’m Pipsalina. Sorry! Hello!”',
  'Two roosters puff up on the top perch. “No room,” says Ruckus. “Shoo,” says Rumpus. Bonk! Pipsalina tumbles out.',
  'By the pig pen fence, Pipsalina sniffs. “They don’t like me.” Truffleton the pig tastes his mud. “Mm. Turnippy.”',
  '“Is it because I’m round? Or brown? Or my spotty suitcase?” asks Pipsalina. “Sorry. Sorry. Sorry.” “Hmm,” says Truffleton.',
  'Then Nanny Plumbelly the goose scoops Truffleton up for his bath. “WEEEEEEE!” he squeals. The sheep tut. “We never squeal.”',
  'Truffleton comes back, pink and dripping. “They only lose their wool,” he says. “A bath takes my MUD. Different fuss, different reason.”',
  'From the hen house comes a racket. “My perch!” “No, MY perch!” Bonk! Bonk! The roosters are squabbling with each other.',
  '“Oh!” says Pipsalina. “They bonk each other too!” “So…” says Truffleton, “maybe it isn’t about you.” She crosses out her list.',
  '{name} peeks in. “But why are they so grumpy?” “Different fuss,” yawns Truffleton, “different reason. Go and look.”',
  'Pipsalina hops up. “Sorry, perch,” she says, out of habit. The perch wobbles. CLONK. One leg is shorter than the others!',
  '{name} tucks Truffleton’s old corncob under the short leg. The perch stops wobbling. The roosters stop squabbling. “…Huh.”',
  '“Fine,” grumbles Ruckus. “You can stay.” “Take the middle,” mutters Rumpus. “It’s the warmest. Don’t tell anyone.”',
  'Pipsalina leans out to the fence. “It wasn’t about me,” she whispers. “Mm,” says Truffleton, in fresh mud. “It hardly ever is.”',
  'Two little moons rise. The roosters snore. Truffleton snores. Pipsalina tucks her head under her wing. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At sunset on Thimbleweed Farm, {name} carries a small, round partridge with a spotty suitcase to the hen house. “Hello!” she chirps. “I’m Pipsalina Fernsby. Sorry! Hello!”',
  'Two roosters puff up on the top perch. “No room,” says Ruckus Strutwell. “Shoo,” says his brother Rumpus. Bonk! Pipsalina tumbles out onto the straw.',
  'By the pig pen fence, Pipsalina sniffs. “They don’t like me.” Truffleton Trufflebottom the pig is tasting his mud, very slowly. “Mm. Notes of turnip,” he says.',
  '“Is it because I’m round? Or brown? Or my spotty suitcase?” Pipsalina writes in her tiny notebook. “Sorry. Sorry. Sorry.” “Hmm,” says Truffleton. “Have you finished?”',
  'Just then, Nanny Plumbelly the goose scoops Truffleton up for his bath. “WEEEEEEE!” he squeals. The sheep tut. “We get carried to the shearing shed and never squeal.”',
  'Truffleton comes back, pink and dripping. “Shearing only takes their wool,” he grumbles. “A bath takes my MUD. Different fuss, different reason.” “Oh,” says Pipsalina.',
  'From the hen house comes a racket. “My perch!” “No, MY perch!” Bonk! Bonk! Feathers float out of the door. The roosters are squabbling with each other.',
  '“Oh!” says Pipsalina. “They bonk each other too!” “So…” says Truffleton, “maybe it isn’t about you.” Pipsalina looks at her list. Then she crosses it all out.',
  '{name} peeks in through the little door. “But why are they so grumpy?” “Different fuss,” yawns Truffleton, “different reason. Go and see.”',
  'Pipsalina hops onto the top perch. “Sorry, perch,” she says, out of habit. The perch wobbles. CLONK. “Oh! One leg is shorter than the others!”',
  '{name} tucks Truffleton’s old corncob under the short leg. The perch stops wobbling. The roosters stop squabbling. They look at the perch. “…Huh.”',
  '“Fine,” grumbles Ruckus. “You can stay.” “Take the middle,” mutters Rumpus, shuffling over. “It’s the warmest spot. Don’t tell anyone.”',
  'Pipsalina leans out to the fence. “It wasn’t about me,” she whispers. Truffleton is back in fresh mud. “Mm,” he says. “Notes of moonlight. It hardly ever is.”',
  'Two little moons rise over the barn. The roosters snore. Truffleton snores. Pipsalina tucks her head under her wing and doesn’t say sorry once. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At sunset on Thimbleweed Farm, {name} carries a small, round partridge with a spotty suitcase to the hen house. “Hello!” she chirps. “I’m Pipsalina Fernsby. Sorry! I mean, hello! Sorry!”',
  'Two roosters puff up on the top perch, chests out like cushions. “No room,” says Ruckus Strutwell. “Shoo,” says his brother Rumpus. Bonk! Pipsalina tumbles out onto the straw.',
  'By the pig pen fence, Pipsalina sniffs. “They don’t like me.” Truffleton Trufflebottom the pig is tasting his mud, very slowly, like a fancy chef. “Mm. Notes of turnip,” he says.',
  '“Is it because I’m round? Or brown? Or my spotty suitcase?” Pipsalina writes it all in her tiny notebook. “Sorry. Sorry. Sorry.” “Hmm,” says Truffleton. “Have you quite finished?”',
  'Just then, Nanny Plumbelly the goose scoops Truffleton up for his bath. “WEEEEEEE!” he squeals, legs kicking. The sheep tut. “We get carried to the shearing shed and never squeal.”',
  'Truffleton comes back, pink and dripping and cross. “Shearing only takes their wool,” he grumbles. “A bath takes my MUD. Different fuss, different reason.” “Oh,” says Pipsalina slowly.',
  'From the hen house comes a racket. “My perch!” “No, MY perch!” Bonk! Bonk! Feathers float out of the little door. The roosters aren’t bonking Pipsalina now. They’re squabbling with each other.',
  '“Oh!” says Pipsalina. “They bonk each other too!” “So…” says Truffleton, “maybe it isn’t about you at all.” Pipsalina looks at her list for a long time. Then she crosses it all out.',
  '{name} peeks in through the little door. Ruckus and Rumpus have saggy eyes and droopy combs. “But why are they so grumpy?” “Different fuss,” yawns Truffleton, “different reason. Go and see.”',
  'Pipsalina hops onto the top perch. “Sorry, perch,” she says, out of habit, and pats it. The perch wobbles. CLONK. “Oh! One of its legs is shorter than the others!”',
  '{name} tucks Truffleton’s old corncob under the short leg. The perch stops wobbling. The roosters stop squabbling. They look at the perch. They look at each other. “…Huh,” they say together.',
  '“Fine,” grumbles Ruckus. “You can stay. I suppose.” “Take the middle,” mutters Rumpus, shuffling over to make room. “It’s the warmest spot. Don’t tell anyone we were nice.”',
  'Pipsalina leans out to the fence. “It wasn’t about me,” she whispers. Truffleton is back in fresh mud, eyes half closed. “Mm,” he says. “Notes of moonlight. It hardly ever is.”',
  'Two little moons rise softly over the barn. The roosters snore. Truffleton snores. Pipsalina tucks her head under her wing and doesn’t say sorry once. Goodnight, Pipsalina. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At sunset on Thimbleweed Farm, {name} carries a small, round partridge with a spotty suitcase to the hen house. “Hello!” she chirps. “I’m Pipsalina Fernsby, the new one. Sorry! I mean, hello! Sorry about the suitcase!”',
  'Two roosters puff up on the top perch, chests out like sofa cushions. “No room,” says Ruckus Strutwell, with the floppy red comb. “Shoo,” says his brother Rumpus, with one tail feather missing. Bonk! Pipsalina tumbles out onto the straw.',
  'By the pig pen fence, Pipsalina sniffs. “They don’t like me.” Truffleton Trufflebottom the pig is tasting his mud, very slowly, like a fancy chef tasting soup. “Mm. Notes of turnip,” he says. “And a hint of boot.”',
  '“Is it because I’m round? Or brown? Or my spotty suitcase?” Pipsalina writes it all down in her tiny notebook, under REASONS. “Sorry. Sorry. Sorry.” “Hmm,” says Truffleton, after a long pause. “Have you quite finished?”',
  'Just then, Nanny Plumbelly the goose scoops Truffleton up for his bedtime bath. “WEEEEEEE!” he squeals, little legs kicking. The sheep tut over the wall. “We get carried to the shearing shed every summer and never squeal once.”',
  'Truffleton comes back, pink and dripping and very cross. “Shearing only takes their wool,” he grumbles. “A bath takes my MUD. Different fuss, different reason. You can’t tell from the outside.” “Oh,” says Pipsalina slowly.',
  'From the hen house comes a racket. “My perch!” “No, MY perch!” Bonk! Bonk! Feathers float out of the little door like snow. The roosters aren’t bonking Pipsalina now. They’re squabbling with each other, louder than ever.',
  '“Oh!” says Pipsalina. “They bonk each other too!” “So…” says Truffleton, “maybe it isn’t about you at all.” Pipsalina looks at her list of REASONS for a long, long time. Then, very carefully, she crosses every single one out.',
  '{name} peeks in through the little door. Ruckus and Rumpus have saggy eyes and droopy combs, like they haven’t slept in weeks. “But why are they so grumpy?” “Different fuss,” yawns Truffleton, “different reason. Go and see.”',
  'Pipsalina hops onto the top perch. “Sorry, perch,” she says, out of habit, and gives it a pat. The perch wobbles. CLONK. She peers down. “Oh! One of its legs is shorter than the others! No wonder nobody can sleep!”',
  '{name} tucks Truffleton’s old corncob under the short leg. The perch stops wobbling. The roosters stop squabbling. They look at the perch. They look at each other. They look at Pipsalina. “…Huh,” they say together.',
  '“Fine,” grumbles Ruckus. “You can stay. I suppose.” “Take the middle,” mutters Rumpus, shuffling over to make room. “It’s the warmest spot.” Then Rumpus glares at {name}. “Don’t tell anyone we were nice.”',
  'Pipsalina leans out towards the fence. “It wasn’t about me,” she whispers. Truffleton is back in fresh mud, already sinking into it, eyes half closed. “Mm,” he says. “Notes of moonlight. And no, it hardly ever is.”',
  'Two little moons rise softly over the barn. The roosters snore, one high, one low. Truffleton snores like a slow tractor. Pipsalina tucks her head under her wing and doesn’t say sorry once. Goodnight, Pipsalina. Goodnight, {name}.',
];

export default {
  id: 'pipsalina-fernsby-is-sorry-about-everything',
  title: 'Pipsalina Fernsby Is Sorry About Everything',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart'],
  source: {
    tale: 'The Gamecocks and the Partridge',
    origin: 'Aesop’s Fables (Townsend no. 238)',
  },
  blurb:
    'Pipsalina the partridge says sorry to everyone, even furniture, so when two cranky roosters bonk her off the perch she is sure it’s all her fault. A very slow pig who tastes mud like soup, a squealing bathtime and {name} help her see that grumpy is not always about you.',
  lesson: 'When someone is grumpy with you, it might not be about you at all.',
  artStyle:
    'Soft watercolor and colored-pencil illustrations on warm cream paper, with speech bubbles hand-lettered in brown ink and lots of white space around the two pals, like a comic for small hands. Dusky palette that slides from apricot sunset to deep blue-violet night, with two small silver moons rising over a red barn. Thimbleweed Farm has a wooden hen house with a little ramp and door, a perch with one short leg, a pig pen of glossy brown mud by a low fence, and a stone wall with woolly sheep peering over. Pipsalina Fernsby is a small, very round grey-brown partridge with a rusty-orange face, speckled sides and a tiny white polka-dot suitcase, often holding a thumb-sized notebook and pencil; her eyebrows tilt up with worry until the last pages. Truffleton Trufflebottom is a big, slow, pink pig with half-closed eyes, mud up to his knees and a calm, wise little smile; after his bath he is shiny pink and dripping. Ruckus Strutwell is a tall rooster with a big floppy red comb that flops over one eye; Rumpus Strutwell is a stout rooster missing one tail feather; both have saggy, tired eyes until the perch is fixed. Nanny Plumbelly is a huge white goose in a frilly apron who carries Truffleton like a baby. Gentle, funny and cosy.',
  scenes: [
    'Sunset on Thimbleweed Farm: the child carrying a round little partridge with a polka-dot suitcase up the hen house ramp; Pipsalina waving and apologising.',
    'Inside the hen house: two puffed-up roosters on the top perch, floppy comb and missing tail feather, bonking Pipsalina off onto the straw.',
    'At the pig pen fence: Pipsalina sniffling; Truffleton the pig knee-deep in mud, tasting a spoonful thoughtfully like a chef.',
    'Pipsalina scribbling REASONS in her tiny notebook (round, brown, suitcase); Truffleton waiting with one eyebrow raised.',
    'Nanny Plumbelly the goose in her frilly apron carrying a squealing, kicking Truffleton to a tin bath; sheep tutting over the stone wall.',
    'Truffleton back at the fence, shiny pink and dripping, very cross; Pipsalina thinking with her beak open.',
    'The hen house shaking with noise, feathers floating out of the little door; silhouettes of two roosters bonking each other.',
    'Pipsalina crossing out her whole list with a big line; Truffleton nodding slowly.',
    'The child peeking in the hen house door: the roosters with saggy eyes and droopy combs, glaring at each other.',
    'Pipsalina on the top perch patting it; the perch tilting with a CLONK; a close-up of one short wooden leg.',
    'The child tucking a chewed corncob under the short leg; the roosters staring at the steady perch, beaks open.',
    'The roosters shuffling apart to make a warm middle spot; Pipsalina hopping in; Rumpus pretending not to smile.',
    'Pipsalina leaning out of the hen house window toward the fence; Truffleton sinking happily into fresh mud under the moons.',
    'Night: two silver moons over the barn, two snoring roosters with a little round partridge asleep between them, Truffleton snoring in the mud, the notebook closed on the straw.',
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
      ask: 'How should {name} cheer up Pipsalina: say her suitcase is lovely, or give her a gentle stroke?',
      options: [
        {
          icon: '🧳',
          label: 'Your suitcase is lovely',
          line: '“Your suitcase is lovely,” says {name}. Pipsalina’s feathers fluff up, just a little.',
        },
        {
          icon: '🤲',
          label: 'A gentle stroke',
          line: '{name} gives Pipsalina a gentle stroke. Her feathers fluff up, just a little.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} tuck under the wobbly perch leg: Truffleton’s old corncob, or a folded cabbage leaf?',
      options: [
        {
          icon: '🌽',
          label: 'The old corncob',
          line: '“Truffleton, may I borrow your old corncob?” asks {name}. “Mm. It was my second best,” says Truffleton.',
        },
        {
          icon: '🥬',
          label: 'A cabbage leaf',
          line: '{name} folds a cabbage leaf, but it squashes flat. “Take my old corncob,” sighs Truffleton.',
        },
      ],
    },
  ],
} satisfies StarterStory;
