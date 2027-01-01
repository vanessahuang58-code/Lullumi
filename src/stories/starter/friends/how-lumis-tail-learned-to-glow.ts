import type { PageTexts, StarterStory } from '../types';

// Told like an old legend, a "how it came to be" tale with a refrain, from the
// Finnish story that the northern lights are fox fires (revontulet), sparks
// thrown into the sky by a fox's tail running over the snow.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Long ago, no lights. Dark, dark.',
  'Bump! Who is there?',
  'Little Lumi. Fast fox!',
  'Hello, {name}!',
  'Up the hill. Oops! Down.',
  'Brr. Cold paws.',
  '“I can do it!” says Lumi.',
  'Up we go, together.',
  'Wiggle! A chick in the snow!',
  'Top! Swish, swish. Nothing.',
  'Run together! Swish!',
  'Sparks! Lights in the sky!',
  'Green and pink. Pretty!',
  'Everyone can see!',
  'A spark in Lumi’s tail!',
  'Look up. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Long ago, there were no lights in the sky. In winter, it was dark all day and all night. And the dark went on and on.',
  'The animals could not see. They bumped into each other. They got lost. And the dark went on and on.',
  'A little fox named Lumi lived under a tree. Lumi ran very fast, and liked to do everything alone.',
  'A child named {name} lived at the edge of the woods. {name} was tired of the dark too.',
  '“I’ll fix the dark myself!” said Lumi, and ran up the big hill to the sky. But the snow was deep. Tumble! Lumi rolled back down.',
  '{name} found Lumi in the snow, cold and wet. “Where are you going?” “To the top of the hill,” said Lumi, “where the sky is.”',
  '“They say a fox’s tail can make sparks up there,” said Lumi. “Sparks could light the sky! I can do it myself.” But Lumi was shivering.',
  '“It’s warmer with two,” said {name}. So up the hill they went, side by side.',
  'Lumi stopped. Something was wiggling under the snow! Lumi dug it out. It was a little lost chick. They took the chick with them.',
  'At the top, Lumi swished that tail across the snow, all alone. Swish! Swish! No sparks.',
  '“Let’s run together!” said {name}. {name}’s boots kicked up the snow, and Lumi’s tail swished right through it. Swish! Swish!',
  'It worked! Crackle! Bright sparks flew off the snow and up into the sky!',
  'The sparks turned into lights, all across the sky. The lights were green and pink, and they danced!',
  'Now it wasn’t dark, so everyone could see. The animals found their way home. The little chick found her mama.',
  'One tiny spark stayed on the tip of Lumi’s tail. That is why Lumi’s tail glows!',
  'So look for lights in the winter sky. Maybe a fox is running in the snow. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Long ago, before the sky had any lights in it, winter in Aurora Woods was one long night. And the dark went on and on.',
  'The reindeer could not find their path. The little birds lost their nests. Everyone bumped into everyone. And the dark went on and on.',
  'Under a snowy spruce tree lived a little fox kit named Lumi, the fastest runner in all the woods. Lumi liked to do everything alone.',
  'At the edge of the woods, in a cabin with one small window, lived a child named {name}. And {name} was tired of the dark too.',
  '“I’ll fix the dark myself,” said Lumi, and ran up the tall snowy hill. But the snow was deep. Lumi tumbled all the way back down.',
  '{name} found Lumi in a snowdrift, cold and shivering. “Where are you going?” “To the top of the hill, where the sky touches the snow.”',
  '“The old stories say a fox’s tail can throw sparks up there. I can do it myself,” said Lumi. “Maybe,” said {name}. “But two is warmer.”',
  'So up the hill they went. {name} stamped a path, and Lumi followed in the footprints. The wind blew, but they kept each other warm. Lumi kept trying to go first anyway, and kept sinking in up to the ears. “I meant to do that,” said Lumi, every time.',
  'Halfway up, Lumi stopped. “Shh, something’s wiggling under the snow. I can hear it!” Snow-pounce! Out came a lost little bird chick, cold but safe.',
  'At the top, the sky was so close they could almost touch it. Lumi ran in a big circle, swishing that tail over the snow. Swish! Nothing. Swish! Nothing.',
  '“Let’s run together,” said {name}. So they ran side by side, and {name}’s boots kicked up sparkly snow right into Lumi’s swishing tail.',
  'Crackle! Sparks flew up from the snow, up and up into the sky!',
  'Ribbons of light rolled across the sky: green and pink and violet, dancing like curtains in the wind.',
  'Down in the woods, everything glowed. The reindeer found their path. The little chick found her mama. And the dark did not go on and on anymore. One old reindeer still said “Sorry” to a tree, just out of habit.',
  'One tiny spark stayed caught in the tip of Lumi’s tail. It glowed like a little lantern, and it never went out.',
  'That is why, people in the north say, the sky lights are “fox fires”: a fox is running over the snow. Maybe it’s Lumi. Maybe with a friend. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Long, long ago, before the sky had any lights in it at all, winter in Aurora Woods was one long, long night. The sun went away and forgot to come back. And the dark went on and on.',
  'The reindeer could not find their path through the trees. The little white birds lost their nests. Everybody bumped into everybody else, and said “Sorry,” and bumped again. And the dark went on and on.',
  'Under a snowy spruce tree lived a little fox kit named Lumi, the quickest runner in all of Aurora Woods. Lumi was clever and brave, and liked to do everything all alone.',
  'At the edge of the woods, in a cabin with one small round window, lived a child named {name}. Every night {name} looked out at the dark, and wished it could be a little less dark.',
  '“I will fix the dark myself,” said Lumi, and raced up the tall snowy hill called the fell. But the snow was deep and soft. Lumi sank, and slipped, and tumbled all the way back down.',
  '{name} found Lumi in a snowdrift, cold and wet and shivering. “Where are you going in all this snow?” “To the top of the fell,” said Lumi, “where the sky touches the ground.”',
  '“The old stories say that up there, a fox’s tail can throw sparks into the sky. I can do it myself,” said Lumi, teeth chattering. “Maybe you can,” said {name}. “But two of us would be warmer.”',
  'So up the fell they went. {name} stamped a path through the deep snow, and Lumi hopped along in the footprints. The wind howled around them, but they huddled close and kept each other warm. Lumi kept trying to go first anyway, and kept sinking in up to the ears. “I meant to do that,” said Lumi, every time.',
  'Halfway up, Lumi’s ears pricked. “Shh! Something’s wiggling under the snow. I can hear it!” Lumi leaped high and dived nose-first into the snow. Snow-pounce! Out came a lost little bird chick, cold but safe.',
  'At the top, the sky was so close they could almost reach up and touch it. Lumi ran in a big circle, swishing that bushy tail over the snow. Swish! Nothing. Swish! Still nothing. Lumi’s ears drooped.',
  '“Let’s run together,” said {name}. So they ran, side by side, round and round, and {name}’s boots kicked up sparkly snow crystals right into Lumi’s swishing tail.',
  'Crackle! Crackle! Sparks flew up from the snow, first one, then ten, then a thousand, up and up and up into the sky!',
  'Ribbons of light rolled across the whole sky: green and pink and violet, swaying and dancing like curtains in the wind.',
  'Down in the woods, everything glowed. The reindeer found their path. The little chick ran to her mama. And for the very first time, the dark did not go on and on. One old reindeer still said “Sorry” to a tree, just out of habit.',
  'One tiny spark stayed caught in the white tip of Lumi’s tail. It glowed like a little lantern, and it never went out. It shines brighter, even now, whenever Lumi is close to something important.',
  'That is why people in the far north call the sky lights “fox fires.” When the sky dances, they say a fox is running over the snow. Maybe it’s Lumi. Maybe with a friend. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Long, long ago, before the sky had any lights in it at all, winter in Aurora Woods was one long, long night. The sun slipped behind the hills in autumn and forgot to come back until spring. And the dark went on and on.',
  'The reindeer could not find their path between the trees. The little white snow birds lost their nests. Everybody bumped into everybody else, and said “Sorry,” and then bumped into somebody else. And the dark went on and on.',
  'Under a snowy spruce tree lived a little fox kit named Lumi, the quickest runner in all of Aurora Woods. Lumi was clever, Lumi was brave, and Lumi liked to do absolutely everything all alone.',
  'At the edge of the woods, in a wooden cabin with one small round window, lived a child named {name}. Every night {name} looked out at the dark, and wished, just a little, that it could be a little less dark.',
  '“I will fix the dark myself,” said Lumi, and raced off up the tall snowy hill that everyone called the fell. But the snow was deep and soft as flour. Lumi sank, and slipped, and slid, and tumbled all the way back down to the bottom.',
  '{name}, out with a lantern, found Lumi in a snowdrift, cold and wet and shivering. “Where are you going in all this snow?” “To the top of the fell,” said Lumi, “up where the sky comes down to touch the ground.”',
  '“The old stories say that up there, a fox’s tail can throw sparks right into the sky. I can do it myself,” said Lumi, teeth chattering. “Maybe you can,” said {name} kindly. “But two of us would be warmer.”',
  'So up the fell they went. {name} stamped a path through the deep snow, step by step, and Lumi hopped along in the footprints. The wind howled around them like a wolf, but they huddled close together and kept each other warm. Lumi kept trying to go first anyway, and kept sinking in up to the ears. “I meant to do that,” said Lumi, every time.',
  'Halfway up, Lumi’s ears pricked straight up. “Shh! Something’s wiggling under the snow. I can hear it!” Lumi leaped high into the air and dived nose-first into the snow. Snow-pounce! Out came a lost little bird chick, cold and fluffy but safe.',
  'At the very top, the sky was so close they could almost reach up and touch it. Lumi ran in a great big circle, swishing that bushy tail over the snow. Swish! Nothing happened. Swish! Still nothing. Lumi’s ears drooped all the way down.',
  '“Let’s run together,” said {name}. So they ran, side by side, round and round the top of the fell, and {name}’s heavy boots kicked up clouds of sparkly snow crystals, right into the path of Lumi’s swishing tail.',
  'Crackle! Crackle! CRACKLE! Sparks flew up from the snow, first one, then ten, then a thousand, whirling up and up and up into the dark sky!',
  'Ribbons of light rolled across the whole sky: green and pink and violet, swaying and rippling and dancing like great curtains in the wind.',
  'Down in the woods, everything glowed. The reindeer found their path. The little chick ran to her mama and snuggled under her wing. And for the very first time, the dark did not go on and on. One old reindeer still said “Sorry” to a tree, just out of habit.',
  'One tiny spark stayed caught in the white tip of Lumi’s tail. It glowed like a little lantern, and it has never gone out. Even now, it shines brighter whenever Lumi is close to something important, like a game of “warmer, warmer.”',
  'That is why people in the far north of Finland call the sky lights revontulet, which means “fox fires.” When the sky dances on a winter night, they say a fox is running over the snow. Maybe it’s Lumi. Maybe with a friend. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Long, long ago, before the sky had any lights in it at all, winter in Aurora Woods was one long, long night. Every autumn the sun slipped behind the hills and forgot to come back until spring, and there was no moon to speak of. And the dark went on and on.',
  'The reindeer could not find their path between the tall black trees. The little white snow birds lost their nests. Everybody bumped into everybody else, and said “Sorry,” and then bumped straight into somebody else. And the dark went on and on.',
  'Under a snowy spruce tree lived a little fox kit named Lumi, the quickest runner in all of Aurora Woods, with a bushy orange tail and a white tip on the end. Lumi was clever, Lumi was brave, and Lumi liked to do absolutely everything all alone, thank you very much.',
  'At the edge of the woods, in a wooden cabin with one small round window, lived a child named {name}. Every night {name} looked out at the dark, and listened to the animals bumping and saying sorry, and wished, just a little, that it could be a little less dark.',
  '“I will fix the dark myself,” said Lumi one night, and raced off up the tall snowy hill that everyone called the fell. But the snow was deep and soft as flour. Lumi sank, and slipped, and slid, and tumbled all the way back down to the bottom, nose over tail.',
  '{name}, out walking with a small lantern, found Lumi in a snowdrift, cold and wet and shivering. “Where are you going in all this snow?” “To the top of the fell,” said Lumi, “up where the sky comes all the way down to touch the ground.”',
  '“The old stories say that up there, a fox’s tail can throw sparks right into the sky. I can do it myself,” said Lumi, though Lumi’s teeth were chattering. “Maybe you can,” said {name} kindly. “But two of us would be warmer. And it’s a long way up.”',
  'So up the fell they went. {name} stamped a path through the deep snow, step by heavy step, and Lumi hopped along in the footprints. The wind howled around them like a wolf with a cold, but they huddled close together and kept each other warm. Lumi kept trying to go first anyway, and kept sinking in up to the ears. “I meant to do that,” said Lumi, every time.',
  'Halfway up, Lumi’s ears pricked straight up. “Shh! Something’s wiggling under the snow. I can hear it!” Foxes can hear the tiniest sounds under the snow. Lumi leaped high into the air and dived nose-first into the drift. Snow-pounce! Out came a lost little bird chick, cold and fluffy but safe.',
  'At the very top, the sky was so close they could almost reach up and touch it. Lumi ran in a great big circle, swishing that bushy tail over the snow as hard as a fox can swish. Swish! Nothing happened. Swish! Still nothing at all. Lumi’s ears drooped all the way down.',
  '“Let’s run together,” said {name}. So they ran, side by side, round and round the top of the fell, laughing and puffing, and {name}’s heavy boots kicked up great clouds of sparkly snow crystals, right into the path of Lumi’s swishing tail.',
  'Crackle! Crackle! CRACKLE! Sparks flew up from the snow, first one, then ten, then a thousand thousand, whirling up and up and up into the dark winter sky!',
  'Ribbons of light rolled across the whole sky from one edge to the other: green and pink and violet, swaying and rippling and dancing like great silk curtains in the wind.',
  'Down in the woods, everything glowed. The reindeer found their path and trotted home. The little chick ran to her mama and snuggled under her wing. The animals stopped bumping and started dancing. And for the very first time, the dark did not go on and on. One old reindeer still said “Sorry” to a tree, just out of habit.',
  'One tiny spark stayed caught in the white tip of Lumi’s tail. It glowed like a little lantern, and it has never gone out. Even now, it shines brighter whenever Lumi is close to something important, like a game of “warmer, warmer.” And Lumi never forgot: the sky lit up when two ran together.',
  'That is why people in the far north of Finland call the sky lights revontulet, which means “fox fires.” When the sky dances on a cold winter night, they say a fox is running over the snow. Maybe it’s Lumi. Maybe with a friend. Look up, {name}. Goodnight.',
];

export default {
  id: 'how-lumis-tail-learned-to-glow',
  title: 'How Lumi’s Tail Learned to Glow',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Long ago, winter in Aurora Woods was one long night. A little fox named Lumi tries to light up the sky alone, until {name} comes along. A legend of how the northern lights began.',
  lesson: 'Some things only work when we do them together.',
  artStyle:
    'A glowing winter legend in watercolour and ink, in the Lullumi Storybook Galaxy look, with a hint of Nordic folk art (simple shapes, patterned borders of snowflakes and spruce). Deep blue snowy night, a wooden cabin with a round window, tall dark spruce trees, a huge snowy hill under a black sky that later fills with green, pink and violet northern-light ribbons. Lumi is a small orange fox kit with a white-tipped bushy tail; after the sparks the tail tip glows warm gold. Reindeer, small white snow birds (ptarmigan), a fluffy chick. Calm, wondrous and hushed.',
  scenes: [
    'Aurora Woods in total darkness, just dim shapes of trees and snow.',
    'Reindeer and little snow birds bumping into each other in the dark.',
    'Lumi the fox kit peeking out from under a snowy spruce.',
    'The child at a round cabin window, looking out into the dark.',
    'Lumi tumbling down the deep snow of the fell.',
    'The child with a small lantern finding Lumi in a snowdrift.',
    'Lumi shivering but stubborn; the child kneeling, offering a scarf.',
    'The child stamping a path up the fell, Lumi hopping in the footprints, wind blowing.',
    'Lumi mid snow-pounce, nose in the snow; a fluffy chick popping out.',
    'The top of the fell under a vast black sky; Lumi swishing, nothing happening.',
    'The child and Lumi running side by side, snow crystals flying into Lumi’s tail.',
    'Sparks flying up from the snow into the sky.',
    'Green, pink and violet northern lights rippling across the whole sky.',
    'The woods glowing below; reindeer on their path; the chick back with its mother.',
    'A single golden spark glowing in the tip of Lumi’s tail.',
    'The child and Lumi sitting together under the dancing fox fires.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'How should {name} keep Lumi warm on the way up: share a scarf, or carry Lumi inside a big coat?',
      options: [
        {
          icon: '🧣',
          label: 'Share a scarf',
          line: '{name} wraps a woolly scarf around Lumi, snug as a nest.',
        },
        {
          icon: '🧥',
          label: 'Inside a coat',
          line: 'Lumi peeks out of {name}’s big coat, just two ears and a nose.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The sky is filling with light! Which color should {name} wish for first: green, or pink?',
      options: [
        {
          icon: '💚',
          label: 'Green',
          line: 'A green ribbon swirls up first, just for {name}.',
        },
        {
          icon: '💗',
          label: 'Pink',
          line: 'A pink ribbon swirls up first, just for {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
