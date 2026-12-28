import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Marjorie! Hi, {name}!',
  'Watch the meadow!',
  'A snail. No trouble!',
  'A bunny. No trouble!',
  'Prickly! TROUBLE!',
  'Hmph! Singing!',
  '{name} sees… a whale!',
  'PFOOSH! Soggy!',
  'A quilt. Hmph.',
  'Both ways, together.',
  'Meadow. Sea. Friends!',
  'Shhh. Lullaby.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is sleeping over with Marjorie. She’s a deer who worries a lot. They’re up high, by the sea.',
  'Marjorie can see with only one eye. She keeps it on the grass. “If something bad comes, it will come from there,” she says.',
  '“Marjorie, what do you see?” “A snail on a stone. No trouble for me!” But behind her, something is in the sea!',
  '“Marjorie, what do you see?” “A bunny in pajamas. No trouble for me!” The thing in the sea comes closer.',
  '“Marjorie, what do you see?” “A porcupine! He’s stomping! TROUBLE for me!” She hides.',
  'It’s Gorsewick. He’s just grumpy. “Hmph! Something is singing out there. It’s so loud that I can’t sleep!”',
  '{name} turns around and looks at the sea. “It’s a whale, as big as can be!”',
  'PFOOSH! The whale sneezes. Water goes everywhere! Now their bed is all wet. “Sorry, dears!” says the whale.',
  'They have no dry bed. So Gorsewick gives them his own warm quilt. “Hmph! Take it.” He’s nice after all!',
  '“I only looked at the grass,” says Marjorie. “So I didn’t see the whale.” “Let’s look both ways, together!” says {name}.',
  '“Friends, what do you see?” “The grass,” says Marjorie. “The sea,” says Gorsewick. “And all of us!” says {name}.',
  'They make a new bed in a dry spot. The whale sings softly now. Marjorie isn’t worried anymore.',
  '“Friends, what do you see?” Nobody says a thing. They’re all asleep! Goodnight, whale. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Up on Lantern Point, {name} is sleeping over with Marjorie Fernwhistle, a worried doe with a clipboard of lists.',
  'Marjorie has one bright eye and one daisy eyepatch. She keeps her eye on the meadow. “Trouble comes from there.”',
  '“Marjorie, Marjorie, what do you see?” “A snail on a stone. No trouble for me!” Out at sea, something spouts.',
  '“Marjorie, Marjorie, what do you see?” “A bunny in pajamas. No trouble for me!” The something in the sea comes closer.',
  '“Marjorie, Marjorie, what do you see?” “A prickly porcupine, stomping! TROUBLE for me!” She hides behind her clipboard.',
  'It is Gorsewick Quillsby, rumpled and cross. “Hmph! Something out there is singing far too loudly. Nobody can sleep!”',
  'Marjorie checks her list. “Trouble comes from the meadow.” But {name} turns around. “A whale, as big as can be!”',
  'The whale sneezes in the middle of her song. PFOOSH! The clover bed, the list and the nightcap are soaked.',
  '“Sorry, dears,” booms the whale. Gorsewick grumbles, then hands over his patchwork quilt. “Hmph. It’s itchy anyway.”',
  '“I watched one side so hard, I forgot the other,” sighs Marjorie. {name} says, “Let’s watch both ways, together.”',
  '“Friends, friends, what do you see?” “The meadow,” says Marjorie. “The sea,” says Gorsewick. “And all of us,” says {name}.',
  'They make a new bed under the lighthouse. The whale hums a soft lullaby. Marjorie writes a new list: “1. Friends.”',
  '“Sleepy friends, what do you see?” Nobody answers. Everybody is asleep, even Gorsewick. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Up on Lantern Point, {name} is sleeping over with Marjorie Fernwhistle, a doe who worries. She carries a clipboard with a list called Things That Might Go Wrong.',
  'Marjorie has one bright eye and a daisy eyepatch. She makes her clover bed at the cliff edge, eye on the meadow. “Trouble always comes from there,” she says.',
  '“Marjorie, Marjorie, what do you see?” “A snail on a stone. No trouble for me!” Behind her, far out at sea, a little fountain shoots up.',
  '“Marjorie, Marjorie, what do you see?” “A bunny in pajamas. No trouble for me!” {name} tugs at a soft ear. “Shh,” says Marjorie. “I’m watching.” The fountain comes closer.',
  '“Marjorie, Marjorie, what do you see?” “A prickly porcupine, stomping this way! TROUBLE for me!” She ducks behind her clipboard and checks her list twice.',
  'It is Gorsewick Quillsby, rumpled and cross, with leaves stuck on his quills. “Hmph! Something out there is singing far too loudly,” he grumbles. “Nobody can sleep!”',
  '“Nonsense,” says Marjorie. “Trouble comes from the meadow. It says so on my list.” But {name} turns around to look at the sea. “A whale, as big as can be!”',
  'The whale, Bathsheba Bellowmere, sneezes in the middle of her song. PFOOSH! Her spout rains down on the cliff, soaking the clover bed, the clipboard and the nightcap.',
  '“Oh, sorry, dears,” booms Bathsheba. Gorsewick grumbles and stomps about. Then he pushes his patchwork quilt at them. “Hmph. Take it. It’s too itchy anyway.”',
  '“I watched one side so hard, I forgot the other,” sighs Marjorie. “And the trouble came from the sea.” {name} smiles. “Nobody can watch every side alone. Let’s watch together.”',
  '“Friends, friends, what do you see?” “The meadow,” says Marjorie. “The sea,” says Gorsewick, grumpily. “And all of us,” says {name}, “close as can be.”',
  'They make a new bed under the lighthouse, far from the edge. Bathsheba hums a lullaby, softly now. Marjorie crosses out her long list and writes: “1. Friends.”',
  '“Sleepy friends, sleepy friends, what do you see?” Nobody answers. The lighthouse winks. Even Gorsewick is snoring under his itchy quilt. Goodnight, Marjorie. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Up on Lantern Point, {name} is sleeping over with Marjorie Fernwhistle, a doe who worries about everything. She carries a clipboard with a long list called Things That Might Go Wrong.',
  'Marjorie has one bright eye and a daisy eyepatch. She makes her clover bed at the cliff edge, the sea on one side, the meadow on the other. She points her eye at the meadow.',
  '“Trouble always comes from the meadow,” she says. “Marjorie, Marjorie, what do you see?” “A snail on a stone. No trouble for me!” Far out at sea, a little fountain shoots up.',
  '“Marjorie, Marjorie, what do you see?” “A bunny in pajamas. No trouble for me!” {name} tugs gently at a soft ear. “Shh,” says Marjorie. “I’m watching.” Out at sea, the fountain comes closer.',
  '“Marjorie, Marjorie, what do you see?” “A prickly porcupine, stomping this way! TROUBLE for me!” She ducks behind her clipboard and checks her list twice, then three times, just in case.',
  'It is Gorsewick Quillsby, rumpled and cross, with leaves and a sock stuck on his quills. “Hmph! Something out there is singing far too loudly,” he grumbles. “Nobody in this meadow can sleep!”',
  '“Nonsense,” says Marjorie. “Trouble comes from the meadow. It says so on my list.” But {name} turns around to look at the sea. “A whale, as big as can be!”',
  'The whale, Bathsheba Bellowmere, wears a seashell necklace and has a voice like a foghorn. She sneezes mid-song. PFOOSH! Her spout soaks the clover bed, the clipboard and the nightcap.',
  '“Oh, I am sorry, dears,” booms Bathsheba. Gorsewick grumbles and stomps in a circle. Then he pushes his patchwork quilt at them. “Hmph. Take it. It’s far too itchy anyway.”',
  '“I watched one side so hard, I forgot the other,” sighs Marjorie. “And the trouble came from the sea, not the meadow.” {name} smiles. “Nobody can watch every side alone. Let’s watch together.”',
  '“Friends, friends, what do you see?” “The meadow,” says Marjorie. “The sea,” says Gorsewick, grumpily. “And all of us,” says {name}, “as close as close can be.” Bathsheba blows a polite bubble.',
  'They make a new bed under the lighthouse, well away from the edge. Bathsheba hums her lullaby, very softly now. Marjorie crosses out her long list and writes a new one: “1. Friends.”',
  '“Sleepy friends, sleepy friends, what do you see?” Nobody answers. The lighthouse winks over the water. Even Gorsewick is snoring under his itchy quilt. Goodnight, Marjorie. Goodnight, Bathsheba. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Up on Lantern Point, where the lighthouse blinks over the sea, {name} is sleeping over with Marjorie Fernwhistle, a doe who worries about everything. She carries a clipboard with a list called Things That Might Go Wrong.',
  'Marjorie has one bright brown eye and a daisy-stitched eyepatch. She makes her clover bed right at the cliff edge, with the sea on one side and the meadow on the other. Then she points her good eye at the meadow.',
  '“Trouble always comes from the meadow,” she explains, tapping her list. “Marjorie, Marjorie, what do you see?” “A snail on a stone. No trouble for me!” Behind her, far out on the dark sea, a little fountain shoots up.',
  '“Marjorie, Marjorie, what do you see?” “A bunny in pajamas. No trouble for me!” {name} tugs gently at a soft ear to point the other way. “Shh,” says Marjorie. “I’m watching.” Out at sea, the fountain comes closer.',
  '“Marjorie, Marjorie, what do you see?” “A prickly porcupine, stomping this way! TROUBLE for me!” She ducks behind her clipboard and checks her list twice, then three times, in case it changed.',
  'It is Gorsewick Quillsby, rumpled and cross, with leaves, a pinecone and one odd sock stuck on his quills. “Hmph! Something out there is singing far too loudly,” he grumbles. “Nobody in this whole meadow can sleep a wink!”',
  '“Nonsense,” says Marjorie. “Trouble comes from the meadow. It says so right here on my list, underlined.” But {name} turns all the way around to look at the sea, and gasps. “A whale, as big as can be!”',
  'The whale, Bathsheba Bellowmere, wears a seashell necklace and has a voice like a friendly foghorn. Right in the middle of her song, she sneezes. PFOOSH! Her spout rains down, soaking the clover bed, the clipboard and the nightcap.',
  '“Oh, I am sorry, dears,” booms Bathsheba. Gorsewick grumbles and stomps around in a circle. Then he pushes his patchwork quilt at them. “Hmph. Take it. It’s far too itchy anyway.” It is full of tiny quill holes.',
  '“I watched one side so hard, I forgot the other,” sighs Marjorie. “And the trouble came from the sea, not the meadow.” {name} smiles. “Nobody can watch every side alone. That’s what friends are for. Let’s watch together.”',
  '“Friends, friends, what do you see?” “The meadow,” says Marjorie. “The sea,” says Gorsewick, as grumpily as he can manage. “And all of us,” says {name}, “as close as close can be.” Bathsheba blows a tiny, polite bubble.',
  'Together they make a new bed under the lighthouse, well away from the edge. Bathsheba hums her lullaby again, very softly now. Marjorie crosses out her long, long list and writes a short new one instead: “1. Friends.”',
  '“Sleepy friends, sleepy friends, what do you see?” Nobody answers. The lighthouse winks slowly over the water, and the waves whisper. Even Gorsewick is snoring under his itchy quilt. Goodnight, Marjorie. Goodnight, Bathsheba. Goodnight, {name}.',
];

export default {
  id: 'marjorie-fernwhistle-is-watching-the-wrong-way',
  title: 'Marjorie Fernwhistle Is Watching (the Wrong Way)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'repeat-predict',
  touches: ['shout-along', 'grumpy-heart'],
  source: { tale: 'The One-Eyed Doe', origin: "Aesop's Fables (Townsend no. 108)" },
  blurb:
    'Marjorie the worried doe keeps her one good eye on the meadow, where grumpy Gorsewick the porcupine lives. “What do you see?” “No trouble for me!” But {name} can see what is singing its way in from the sea…',
  lesson:
    'Trouble can come from the side you are not watching, so it helps to have friends watching with you.',
  artStyle:
    'Soft watercolor and colored pencil on toothy paper, a bedtime palette of dusk violet, sea teal, clover green and lighthouse gold, with the lighthouse beam drawn as a gentle pale stripe that moves a little on every page. Every page is split down the middle by the cliff top: the meadow side on the left, the sea side on the right, so children can watch the sea side change while Marjorie stares the other way (a tiny spout far off, then nearer, then a tail, then a huge friendly eye). Marjorie Fernwhistle is a slim fawn-brown doe with one big brown eye and a round white eyepatch embroidered with a yellow daisy, a lilac knitted nightcap with a pompom, and a clipboard hanging on a red string round her neck. Gorsewick Quillsby is a round, rumpled porcupine with drooping grey-brown quills, bushy eyebrows, leaves, a pinecone and one odd striped sock stuck in his quills, carrying a tin lantern and later a patchwork quilt full of little quill holes. Bathsheba Bellowmere is an enormous blue-grey whale with a kind, crinkly eye, barnacle freckles and a seashell necklace, who turns pink when embarrassed. A bunny in striped pajamas and a snail appear on the meadow side.',
  scenes: [
    'Lantern Point at dusk: the lighthouse, the child arriving with a pillow, Marjorie with her clipboard reading a long list.',
    'Marjorie making a clover bed right on the cliff edge, good eye toward the meadow; on the sea side a tiny spout far away.',
    'Marjorie staring at a snail on a stone; on the sea side the spout is nearer.',
    'A bunny in striped pajamas on the meadow side; the child tugging Marjorie’s ear; a whale tail rising from the sea behind.',
    'Gorsewick stomping in with his lantern; Marjorie hiding behind her clipboard, checking her list.',
    'Gorsewick close up, rumpled, a sock and pinecone stuck on his quills, pointing crossly at the sea.',
    'The child turned toward the sea, mouth open: an enormous whale eye and seashell necklace right beside the cliff.',
    'PFOOSH: the spout raining down on the bed, the clipboard and Marjorie’s nightcap; Marjorie dripping.',
    'Bathsheba blushing pink; Gorsewick holding out a patchwork quilt full of quill holes, looking away.',
    'Marjorie sitting in the soggy clover, the child beside her, pointing both ways.',
    'Marjorie, Gorsewick and the child back to back: one watching the meadow, one the sea, one looking at both.',
    'A new bed of quilt and dry clover under the lighthouse; Bathsheba humming; Marjorie’s new list: “1. Friends.”',
    'Everyone asleep under the quilt, Gorsewick snoring, the whale dozing in the moonlit water, the lighthouse beam passing softly.',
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
      ask: 'The prickly porcupine is stomping closer! Should {name} hide behind Marjorie, or wave hello?',
      options: [
        {
          icon: '🙈',
          label: 'Hide behind Marjorie',
          line: '{name} peeks out from behind Marjorie as the porcupine arrives.',
        },
        {
          icon: '👋',
          label: 'Wave hello',
          line: '{name} waves hello as the porcupine arrives.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} thank grumpy Gorsewick for the quilt: a careful hug, or a polite bow?',
      options: [
        {
          icon: '🤗',
          label: 'A careful hug',
          line: 'A careful hug, mind the quills! Gorsewick goes a bit pink.',
        },
        {
          icon: '🙇',
          label: 'A polite bow',
          line: 'A deep, polite bow. Gorsewick goes a bit pink.',
        },
      ],
    },
  ],
} satisfies StarterStory;
