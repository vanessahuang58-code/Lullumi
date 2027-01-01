import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Snow! Sleepy time.',
  'Bear can’t sleep.',
  'Hello, bear.',
  'Warm milk. Sip.',
  'Count snowflakes.',
  'Sing, sing.',
  'Look! Shiny ice.',
  'A curtain. Dark.',
  'Droopy eyes.',
  'Snore, snore.',
  'See you in spring.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The first snow is falling. It is time for the animals to sleep all winter long.',
  'But Bramble the bear can’t sleep. Bramble rolls this way and that way in the cave.',
  '{name}, Lumi and Dream come to help Bramble fall asleep.',
  'First they make warm milk with honey. Sip, sip. But Bramble is still awake.',
  'Next they count snowflakes. One, two, three! But Bramble is still awake.',
  'Then they sing a soft, slow song. Bramble yawns. But Bramble’s eyes stay open.',
  '{name} looks around. Moonlight is bouncing off an icicle, right onto Bramble’s face! It is too bright to sleep.',
  'They hang pine branches over the cave door, like a curtain. Now the light can’t get in. It is dark and cozy.',
  '“That’s better,” says Bramble. Bramble’s eyes get heavy and start to close.',
  'Outside, the snow falls. Inside, Bramble is asleep at last. Snore… snore…',
  '“See you in spring,” whispers {name}. The friends tiptoe out of the cave.',
  '{name} goes home and closes the curtains too. It is dark and cozy. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The first snow is falling. All the animals are going to sleep for the winter.',
  'But in the cave, Bramble the bear tosses and turns. “I can’t sleep,” Bramble sighs. “I’ve been rolling around all day!”',
  '{name}, Lumi and Dream come to help. “I’ve tried everything,” says Bramble sadly.',
  'They make a warm cup of honey milk. Bramble sips it all up. Still awake.',
  'They count snowflakes outside. One, two, three, a hundred. Still awake. “Now I’m cold and awake!” says Bramble.',
  'They sing a soft, slow lullaby. Bramble yawns a big yawn, but the eyes stay open.',
  '{name} notices something. A big icicle shines moonlight right on Bramble’s face! It’s much too bright to sleep. That’s the problem!',
  'They hang a curtain of pine branches over the cave door. Now it’s dark and cozy.',
  'Bramble’s eyes go droopy, droopy. “Ahh,” sighs Bramble. “That’s much better.”',
  'Outside, the snow falls softly. Inside, Bramble snores a slow, rumbly snore.',
  '“See you in spring,” whispers {name}. The friends tiptoe out into the snow.',
  'At home, {name} closes the curtains, nice and snug. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The first snow of winter is falling, soft and white. All over the forest, the animals are curling up in their burrows and nests to sleep until spring.',
  'But deep in the cave, Bramble the big brown bear tosses and turns, this way and that. “I can’t sleep,” sighs Bramble. “And winter has already started.”',
  '{name}, Lumi the fox and Dream the bunny crunch through the snow to help. “I’ve tried everything,” says Bramble sadly. “I just can’t drift off.”',
  'First they make a warm cup of honey milk. Bramble sips it slowly, every last sweet drop, and lies back down. But Bramble is still wide awake.',
  'Next they count the snowflakes floating past the cave. One, two, three, all the way up to a hundred. But Bramble is still wide awake.',
  'Then they sing a soft, slow lullaby together. Bramble gives a big yawn that shows all those teeth. But Bramble’s eyes stay open.',
  '{name} looks around carefully and notices something. A big icicle hangs by the cave door. It catches the moonlight and shines it right on Bramble’s face, like a lamp!',
  'So they hang a curtain of soft pine branches over the cave door. The bright light disappears. Now the cave is dark and quiet and cozy.',
  'Bramble’s eyes go droopy, droopy, droopy. “Ahh,” sighs Bramble, snuggling down. “That’s much better. It was too bright to sleep.”',
  'Outside, the snow keeps falling, softly covering the trees. Inside, Bramble begins to snore a slow, rumbly snore, like a far-off train.',
  '“See you in spring, Bramble,” whispers {name}. The three friends tiptoe out of the cave, leaving little footprints in the snow.',
  'At home, {name} closes the bedroom curtains, nice and snug, so the room is dark and cozy too. Just right for sleeping. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The first snow of winter is falling, soft and white and quiet. All over the forest, the animals are curling up in their burrows and nests and hollows, to sleep all the way until spring.',
  'But deep in the cave on the hillside, Bramble the big brown bear tosses and turns, this way and that way. “I can’t sleep,” sighs Bramble. “And winter has already started without me.”',
  '{name}, Lumi the fox and Dream the bunny crunch through the fresh snow to help. “I’ve tried everything I can think of,” says Bramble sadly. “I just can’t drift off.”',
  'First they make a warm cup of honey milk, with a sprinkle of cinnamon on top. Bramble sips it slowly, every last sweet drop, and lies back down. But Bramble is still wide awake.',
  'Next they count the snowflakes floating past the mouth of the cave. One, two, three, all the way up to a hundred and one. But Bramble is still wide, wide awake.',
  'Then they sing a soft, slow lullaby together, swaying gently. Bramble gives a big yawn that shows every single tooth. But Bramble’s eyes stay stubbornly open.',
  '{name} looks around the cave very carefully and notices something. A big icicle hangs by the cave door. It catches the moonlight and shines it right onto Bramble’s face, like a lamp left on!',
  'So they hang a curtain of soft, sweet-smelling pine branches over the cave door. The bright light disappears at once. Now the cave is dark and quiet and wonderfully cozy.',
  'Bramble’s eyes go droopy, droopy, droopy. “Ahh,” sighs Bramble, snuggling down into the leaves. “That’s much better. It was simply too bright to sleep.”',
  'Outside, the snow keeps falling, softly covering the trees and the rocks and the path. Inside, Bramble begins to snore a slow, rumbly snore, like a far-off train on a quiet night.',
  '“See you in spring, Bramble,” whispers {name}. The three friends tiptoe out of the cave, leaving a trail of little footprints in the fresh snow behind them.',
  'At home, {name} closes the bedroom curtains, nice and snug, so that the room is dark and cozy too. Just right for sleeping, like a bear in a cave. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The first snow of winter is falling, soft and white and quiet as feathers. All over the forest, the animals are curling up in their burrows and nests and hollow logs, getting ready to sleep all the way through until spring.',
  'But deep in the cave on the hillside, Bramble the big brown bear tosses and turns, this way and that way, rumpling up the bed of leaves. “I can’t sleep,” sighs Bramble unhappily. “And winter has already started without me.”',
  '{name}, Lumi the fox and Dream the bunny crunch through the fresh snow to help, their breath making little clouds in the cold air. “I’ve tried everything I can think of,” says Bramble sadly. “I just can’t drift off.”',
  'First they make a warm cup of honey milk, with a sprinkle of cinnamon on top, and carry it carefully into the cave. Bramble sips it slowly, every last sweet drop, and lies back down. But Bramble is still wide awake.',
  'Next they sit at the mouth of the cave and count the snowflakes floating past. One, two, three, all the way up to a hundred and one, which takes quite a long time. But Bramble is still wide, wide awake.',
  'Then they sing a soft, slow lullaby together, swaying gently from side to side. Bramble gives an enormous yawn that shows every single tooth. But Bramble’s eyes stay stubbornly open, staring at the ceiling.',
  '{name} stops and looks around the cave very carefully, the way a detective would. And there it is. A big icicle hangs by the cave door. It catches the moonlight and shines it right onto Bramble’s face, like a lamp left on!',
  'So they gather soft, sweet-smelling pine branches and hang them like a curtain over the cave door. The bright light disappears at once. Now the cave is dark and quiet and wonderfully cozy, and it smells like a forest.',
  'Bramble’s eyes go droopy, droopy, droopy. “Ahh,” sighs Bramble, snuggling deep down into the leaves. “That’s so much better. I think it was simply too bright to sleep. Thank you, my friends.”',
  'Outside, the snow keeps falling, softly covering the trees and the rocks and the winding path. Inside, Bramble begins to snore a slow, rumbly snore, like a far-off train rolling through a quiet night.',
  '“See you in spring, Bramble,” whispers {name}, patting the big furry paw. The three friends tiptoe out of the cave, leaving a long trail of little footprints in the fresh snow behind them.',
  'At home, {name} closes the bedroom curtains, nice and snug, so that the room is dark and cozy and still. Just right for sleeping, like a bear tucked up in a cave for the winter. Goodnight, Bramble. Goodnight, {name}.',
];

export default {
  id: 'bear-who-couldnt-hibernate',
  title: 'The Bear Who Couldn’t Hibernate',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'The first snow is falling and every animal is tucked in for winter, except Bramble the bear, who tosses and turns all night. Honey milk doesn’t help. Counting snowflakes doesn’t help. What will?',
  lesson:
    'When something isn’t working, look carefully: a small change can make everything feel right.',
  artStyle:
    'Soft, cozy winter bedtime picture-book art in watercolor and soft pastel: a snowy moonlit forest, a hillside cave with a big gentle brown bear tossing on a bed of leaves, a cup of honey milk, snowflakes drifting past, a long icicle at the cave door glinting with moonlight like a lamp, a curtain of pine branches, footprints in fresh snow, a bedroom with curtains drawn. Snowy blue, warm brown, pine green and silver moonlight. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Hushed, snug and calm.',
  scenes: [
    'The first snow falling on a forest; animals curling up in burrows and nests.',
    'Bramble the big brown bear tossing and turning on a bed of leaves in a cave.',
    'The child, Lumi the orange fox and Dream the white bunny crunching through snow to the cave.',
    'The friends giving Bramble a warm cup of honey milk.',
    'The friends counting snowflakes at the mouth of the cave; Bramble still awake.',
    'The friends singing a lullaby; Bramble yawning a huge yawn with eyes open.',
    'The child noticing a long icicle shining a beam of moonlight onto Bramble’s face.',
    'The friends hanging a curtain of pine branches over the cave door; the cave turns cozy and dark.',
    'Bramble’s eyes drooping, snuggling into the leaves.',
    'Snow falling outside the curtained cave; Bramble snoring softly.',
    'The friends tiptoeing away, leaving footprints in the fresh snow.',
    'The child closing bedroom curtains, then asleep in a dark, cozy room.',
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
      ask: 'What should {name} give Bramble to snuggle: a soft pillow, or a pair of big woolly socks?',
      options: [
        {
          icon: '🛏️',
          label: 'A soft pillow',
          line: '{name} tucks a soft pillow under Bramble’s big head. “Thank you,” rumbles Bramble.',
        },
        {
          icon: '🧦',
          label: 'Woolly socks',
          line: '{name} helps Bramble pull on big woolly socks. Bramble’s toes feel toasty now.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} leave beside Bramble for spring: a pot of honey, or a little drawing?',
      options: [
        {
          icon: '🍯',
          label: 'A pot of honey',
          line: '{name} leaves a little pot of honey beside Bramble, for a spring breakfast.',
        },
        {
          icon: '🖍️',
          label: 'A little drawing',
          line: '{name} leaves a little drawing of the four friends beside Bramble, for spring.',
        },
      ],
    },
  ],
} satisfies StarterStory;
