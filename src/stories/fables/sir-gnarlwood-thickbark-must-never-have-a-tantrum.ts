import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, oak, {name}!',
  'Rule one: stand still.',
  'Rule two: count acorns.',
  'Rule three: NO tantrums!',
  'Beavers! Chomp, chomp!',
  '“NO!” says Oak.',
  'CLONK! Boing!',
  'Tantrum! Twigs everywhere!',
  '{name} spots a crack.',
  'Tap, tap. CREAK!',
  '“My own twigs!”',
  'Sunshine! Wave, wave!',
  'New rule: visitors!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! This is Sir Gnarlwood. He’s an oak, a big old tree. He’s very grumpy. Here are the rules about oaks.',
  'Rule one: oaks love to stand still. He’s been standing here for three hundred years! He likes it.',
  'Rule two: oaks love acorns. He has four thousand and twelve of them! He counts them every day.',
  'Rule three is the BIG one. An oak must NEVER have a tantrum! If he gets too mad, he throws his twigs.',
  'Here come two beavers. The river washed their bridge away. They need one old branch to make a new one.',
  '“Please, may we have that branch?” they ask. There aren’t even any leaves on it. “NO!” he says. “It’s MINE!”',
  'The beavers try to bite it off. CLONK! It’s too hard for their teeth. “Ha!” says Sir Gnarlwood.',
  'Now he’s so mad that he has a tantrum! He shakes and shakes. Twigs fly all over!',
  '{name} picks up a twig. There’s a crack in the old branch. “Look! The twigs fit in the crack!”',
  'They tap the twigs in. Tap, tap, tap! The crack gets bigger. CREAK! The branch falls across the river. Now it’s a bridge!',
  '“Those were MY twigs!” says Sir Gnarlwood. “I threw them, so I did this to myself!” That’s why oaks must never have a tantrum.',
  'But look! The branch was in his way. Now he can see the whole town! Everyone waves to him. He likes that.',
  'So he makes a new rule. People can see him on Tuesdays. And {name} can come any day!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about oaks, {name}. This oak is Sir Gnarlwood Thickbark, the grumpiest tree on Puddlebridge Hill.',
  'Rule one: oaks love standing still. Sir Gnarlwood has stood still for three hundred years. He likes it that way.',
  'Rule two: oaks love their acorns. Sir Gnarlwood has four thousand and twelve, and he knows every one by name.',
  'Rule three, the BIG one: an oak must NEVER have a tantrum. Because when an oak gets cross, it throws its twigs.',
  'Here come the Chompsworth beavers, Gnawbert and Splinter. The river washed the bridge away. They need one old, bare branch.',
  '“Please may we have that branch?” asks Gnawbert. “NO!” booms Sir Gnarlwood. “It’s mine! Go away!”',
  'The beavers try chomping anyway. CLONK! Their teeth bounce off. Oak bark is far too hard. “Ha!” says Sir Gnarlwood.',
  'Splinter sings a chomping song, very badly. Sir Gnarlwood gets crosser and crosser, and has a TANTRUM! Twigs fly everywhere!',
  '{name} picks up a twig and spots a long crack in the bare branch. “Look! The twigs fit right in that crack!”',
  'Tap, tap, tap go the twigs into the crack. CREEEAK! The old branch drops, right across the river. A bridge!',
  '“My own twigs!” groans Sir Gnarlwood. “I did this to myself.” That’s why oaks must never, ever have a tantrum.',
  'But now the sun shines in, and Sir Gnarlwood can see the whole village. Everyone crosses the bridge and waves.',
  'So Sir Gnarlwood adds a new rule: oaks may have visitors. On Tuesdays. Maybe Wednesdays. {name} can come any day.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about oaks, {name}. This oak is Sir Gnarlwood Thickbark, the oldest and grumpiest tree on Puddlebridge Hill, with a knobbly nose and a long mossy beard.',
  'Rule one: oaks love standing still. Sir Gnarlwood has stood in the very same spot for three hundred years. He does not like hurrying, chatting or visitors. Especially visitors.',
  'Rule two: oaks love their acorns. Sir Gnarlwood has four thousand and twelve, and he knows every single one by name. That one is Squawksby. That one is also Squawksby.',
  'Rule three, the BIG one: an oak must NEVER, EVER have a tantrum. Because when an oak gets cross, it shakes, and it throws its twigs. And twigs have a way of coming back.',
  'Here come the Chompsworth beavers. Gnawbert measures everything with a yellow tape. Splinter sings while she works. The river washed Puddlebridge’s bridge away, and they need one long, bare branch.',
  '“Please may we have that old branch over the river?” asks Gnawbert. “You don’t even use it.” “NO!” booms Sir Gnarlwood. “It’s mine! Rule four: go AWAY!”',
  'So the beavers try chomping anyway. CLONK! CLONK! Their teeth bounce right off. Oak bark is far too hard. “Ha!” says Sir Gnarlwood. “Three hundred years of practice!”',
  'Splinter sings a chomping song, extremely badly. Sir Gnarlwood gets crosser, and crosser, and CROSSER, until he has a great big TANTRUM! He shakes and shakes, and twigs fly everywhere!',
  '{name} picks up one of the flung twigs and looks at the bare branch. There’s a long crack in it. “Look!” says {name}. “The twigs are just the right size for that crack!”',
  'Gnawbert measures. “Perfect!” Tap, tap, tap go Sir Gnarlwood’s own twigs, into the crack, one after another. CREEEAK! The old branch drops, right across the river. A bridge!',
  '“My own twigs!” groans Sir Gnarlwood. “If I hadn’t thrown them, they’d never have done it. I did this to myself!” And that is exactly why oaks must never have tantrums.',
  'But wait. With the bare branch gone, sunshine pours in, and for the first time Sir Gnarlwood can see the whole village. Everyone hurries over the new bridge to wave at him.',
  'So Sir Gnarlwood adds a brand-new rule: oaks may have visitors. On Tuesdays. Maybe Wednesdays. Splinter sings, Sir Gnarlwood hums along, and {name} may visit any day at all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about oaks, {name}. This oak is Sir Gnarlwood Thickbark, the oldest, grumpiest tree on Puddlebridge Hill, with a knobbly nose and a long mossy beard.',
  'Rule one: oaks love standing still. Sir Gnarlwood has stood in the very same spot for three hundred years. He does not like hurrying, chatting, singing or visitors. Especially not visitors.',
  'Rule two: oaks love their acorns. Sir Gnarlwood has four thousand and twelve, and he knows every single one by name. That one is Squawksby. That one is also Squawksby. He ran out of names.',
  'Rule three, the BIG one: an oak must NEVER, EVER have a tantrum. Because when an oak gets cross, it shakes, and it throws its twigs at everybody. And twigs have a funny way of coming back.',
  'Here come the Chompsworth beavers. Gnawbert measures everything with a yellow tape. Splinter sings while she works, always out of tune. Last night the river washed Puddlebridge’s bridge away, and they need one long, bare branch.',
  '“Please may we have that old branch hanging over the river?” asks Gnawbert politely. “You don’t even use it.” “NO!” booms Sir Gnarlwood. “It’s MINE! And here’s rule four: go AWAY!”',
  'So the beavers try chomping anyway. CLONK! CLONK! Their teeth bounce right off, boing, boing. Oak bark is far too hard for beavers. “Ha!” says Sir Gnarlwood. “Three hundred years of practice!”',
  'Splinter sings a chomping song, extremely badly, to cheer everyone up. Sir Gnarlwood gets crosser, and crosser, and CROSSER, until he has a great big TANTRUM! He shakes and shakes, and twigs fly everywhere!',
  '{name} picks up one of the flung twigs and looks at the bare branch. There’s a long crack running along it. “Look!” says {name}. “These twigs are just the right size for that crack!”',
  'Gnawbert measures with the yellow tape. “Perfect!” Tap, tap, tap go Sir Gnarlwood’s very own twigs, into the crack, one after another. CREEEAK! The old branch drops, right across the river. A bridge!',
  '“My own twigs!” groans Sir Gnarlwood. “If I hadn’t thrown them, they could never have done it. I did this to MYSELF!” And that, {name}, is exactly why oaks must never have tantrums.',
  'But wait. With the bare branch gone, warm sunshine pours in, and for the first time in years, Sir Gnarlwood can see the whole village. Everyone hurries over the new bridge to wave up at him.',
  'So Sir Gnarlwood adds a brand-new rule: oaks may have visitors. On Tuesdays. Maybe Wednesdays. Splinter sings, Sir Gnarlwood hums along, just as badly, and {name} may visit any day at all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is everything you need to know about oaks, {name}. This oak is Sir Gnarlwood Thickbark, the oldest, grumpiest tree on Puddlebridge Hill, with a knobbly nose, a long mossy beard and a sleepy squirrel living in his knothole.',
  'Rule one: oaks love standing still. Sir Gnarlwood has stood in the very same spot for three hundred years, and he plans to stand there for three hundred more. He does not like hurrying, chatting, singing or visitors. Especially not visitors.',
  'Rule two: oaks love their acorns. Sir Gnarlwood has four thousand and twelve, and he knows every single one by name. That one is Squawksby. That one is also Squawksby. He ran out of names quite a long time ago.',
  'Rule three, the BIG one: an oak must NEVER, EVER have a tantrum. Because when an oak gets cross, it shakes from root to tip, and it throws its twigs at everybody. And twigs have a funny way of coming back.',
  'Here come the Chompsworth beavers. Gnawbert measures absolutely everything with a yellow tape. Splinter sings while she works, always out of tune. Last night the river washed Puddlebridge’s little bridge away, and now they need one long, bare branch.',
  '“Please may we have that old branch hanging over the river?” asks Gnawbert politely. “It hasn’t grown a leaf in years.” “NO!” booms Sir Gnarlwood, so loudly the squirrel falls out. “It’s MINE! And here’s rule four: go AWAY!”',
  'So the beavers try chomping anyway. CLONK! CLONK! Their teeth bounce right off, boing, boing, and their whiskers go wobbly. Oak bark is far too hard for beavers. “Ha!” says Sir Gnarlwood. “Three hundred years of practice!”',
  'Splinter sings a chomping song, extremely badly, to cheer everyone up. Sir Gnarlwood gets crosser, and crosser, and CROSSER, until he has a great big, root-stomping TANTRUM! He shakes and shakes, and twigs fly everywhere like a storm!',
  '{name} picks up one of the flung twigs and looks carefully at the bare branch. There’s a long crack running all the way along it. “Look!” says {name}. “These twigs are just the right size and shape for that crack!”',
  'Gnawbert measures with the yellow tape. “Perfect!” Tap, tap, tap go Sir Gnarlwood’s very own twigs, into the crack, one after another, wider and wider. CREEEAK! The old branch drops, right across the river. A bridge!',
  '“My own twigs!” groans Sir Gnarlwood. “If I hadn’t thrown them, they could never have done it. I did this to MYSELF, and that’s the worst kind of trouble!” And that, {name}, is exactly why oaks must never have tantrums.',
  'But wait. With the bare branch gone, warm sunshine pours in, and for the first time in years, Sir Gnarlwood can see the whole village: the chimneys, the bakery, the duck pond. Everyone hurries over the new bridge to wave up at him.',
  'So Sir Gnarlwood adds a brand-new rule: oaks may have visitors. On Tuesdays. Maybe Wednesdays. Splinter sings, Sir Gnarlwood hums along, just as badly, and {name}, as everyone knows, may visit any day at all.',
];

export default {
  id: 'sir-gnarlwood-thickbark-must-never-have-a-tantrum',
  title: 'Sir Gnarlwood Thickbark Must Never Have a Tantrum',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'silly-rules',
  touches: ['grumpy-heart', 'small-outsmarts-big', 'oops-to-wow'],
  source: {
    tale: 'The Oak and the Woodcutters',
    origin: 'Aesop’s Fables (Townsend no. 166)',
  },
  blurb:
    'Rule one: oaks love standing still. Rule two: oaks love their acorns (all of them called Squawksby). Rule three: an oak must NEVER have a tantrum. So when two beavers ask grumpy Sir Gnarlwood for one bare branch, guess what happens, and guess whose twigs {name} picks up.',
  lesson:
    'The trouble we cause ourselves is the hardest kind, so calm down before you start flinging.',
  artStyle:
    'Thick, textured oil-pastel and crayon art on warm brown kraft paper, with chunky scribbled bark, bold outlines and bright highlights: Puddlebridge Hill is a grassy green hump beside a fast blue river, with a little village of crooked chimneys, a bakery with a striped awning and a duck pond on the far bank. Palette of acorn brown, moss green, river blue, sunflower yellow and berry red. Sir Gnarlwood Thickbark is an enormous, ancient oak with a face in his trunk: a big knobbly nose, deep frowning eyebrow-ridges, and a long beard of hanging green moss; a sleepy red squirrel in a knothole; and one long, grey, leafless branch stretching out over the river, with a crack along it. When he is cross his leaves bristle and twigs fly. Gnawbert Chompsworth is a stout brown beaver with a yellow tape measure always half pulled out; Splinter Chompsworth is a smaller, ginger beaver with a big wide mouth always open mid-song, musical notes drawn wonky. Each rule appears as a hand-lettered wooden sign. Bold, cheerful and funny.',
  scenes: [
    'Puddlebridge Hill: the child looking up at huge grumpy Sir Gnarlwood, knobbly nose, mossy beard, a squirrel in his knothole.',
    'A wooden sign RULE ONE: STAND STILL; Sir Gnarlwood perfectly still while a snail overtakes a passing rabbit.',
    'A sign RULE TWO; hundreds of acorns in rows, little name labels all saying SQUAWKSBY.',
    'A big red sign RULE THREE: NEVER HAVE A TANTRUM; a small picture of twigs flying out and boomeranging back.',
    'The two beaver twins at the riverbank beside broken bridge posts; Gnawbert measuring, Splinter singing wonky notes.',
    'Sir Gnarlwood booming NO, the squirrel tumbling out of the knothole; the bare branch over the river behind.',
    'The beavers biting the bark, CLONK, teeth bouncing, whiskers wobbly; Sir Gnarlwood smirking.',
    'Sir Gnarlwood mid-tantrum, leaves bristling, twigs flying everywhere; the beavers ducking.',
    'The child holding up a twig next to a long crack in the bare grey branch.',
    'Gnawbert measuring, twigs tapped into the crack, the bare branch dropping neatly across the river to make a bridge.',
    'Sir Gnarlwood groaning, eyebrows drooping, a twig stuck in his own beard.',
    'Sunshine pouring in where the branch was; the whole village crossing the new bridge, waving up at the oak.',
    'A new sign RULE FOUR: VISITORS (TUESDAYS, MAYBE WEDNESDAYS); Splinter singing, Sir Gnarlwood humming, the child waving.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Sir Gnarlwood said NO! What should {name} do: ask nicely one more time, or tell the oak a joke?',
      options: [
        {
          icon: '🙏',
          label: 'Ask nicely again',
          line: '{name} asks nicely one more time. “NO,” says Sir Gnarlwood.',
        },
        {
          icon: '😄',
          label: 'Tell a joke',
          line: '{name} tells a tree joke. Sir Gnarlwood does not laugh.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Sir Gnarlwood is sulking. How should {name} cheer up the old oak: a big hug, or a thank-you sign?',
      options: [
        {
          icon: '🤗',
          label: 'A big hug',
          line: '{name} gives the knobbly old trunk a big hug.',
        },
        {
          icon: '🪧',
          label: 'A thank-you sign',
          line: '{name} hangs a THANK YOU sign on a low branch.',
        },
      ],
    },
  ],
} satisfies StarterStory;
