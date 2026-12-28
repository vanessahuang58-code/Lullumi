import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Fly, reindeer, fly!',
  'Wobble! Plop! Scared.',
  'Hello, Juniper.',
  'Tiny steps.',
  'Up a snowbank.',
  'Up a little hill.',
  'Look at the stars!',
  'Oops! A present fell.',
  'Only Juniper can go.',
  'Up, up! {name} rides!',
  'Present delivered!',
  'Brave Juniper!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s almost Christmas. The young reindeer are learning to fly.',
  'Juniper goes up a little. She looks down. Oh no! She’s scared to be up high. Plop! She falls in the snow.',
  '{name}, Lumi and Dream find Juniper hiding. She is sad.',
  '“It’s okay to be scared,” says {name}. “Let’s try one tiny step at a time.”',
  'First, Juniper hops onto a little pile of snow. That’s okay!',
  'Next, she floats over a little hill. She breathes in and out.',
  '“Don’t look down,” says {name}. “Look up at the stars.” It works! Juniper floats over the fence!',
  'It’s Christmas Eve. Santa’s sleigh flies away. But one present falls off into the snow!',
  'The sleigh is gone. The present is for a house far away. Only Juniper can take it there.',
  'Juniper takes a big breath. She looks up at the stars. And she flies, with {name} on her back!',
  'They put the present by the door of the little house. They did it!',
  '“I was scared, but I did it anyway!” says Juniper. Merry Christmas, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the snowy North Pole, the young reindeer are practicing flying for Christmas Eve.',
  'Juniper hops up, looks down, and her legs go wobbly. Plop! Into the snow. “I’m scared of heights.”',
  '{name}, Lumi and Dream find Juniper hiding behind the stable, feeling sad.',
  '“It’s okay to feel scared,” says {name}. “Let’s try tiny steps, one at a time.”',
  'First, Juniper hops up onto a snowbank. Wobble, wobble. Then she smiles. That was okay!',
  'Next, she floats over a little hill, just a tiny bit. Breathe in. Breathe out.',
  '“Don’t look down,” says {name}. “Look up at the stars.” Juniper floats right over the fence!',
  'On Christmas Eve, the big sleigh takes off. But one little present tumbles into the snow!',
  'It’s for a cabin far over the hill. The sleigh is already gone. Only Juniper is left.',
  'Juniper takes a big breath, looks at the stars, and flies, with {name} holding the present!',
  'Over the hill they go, and leave the present by the cabin door. Done!',
  'Juniper lands, proud and glowing. “Brave means scared and trying anyway.” Merry Christmas, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the snowy North Pole, where the stars twinkle all day in winter, the young reindeer are practicing their flying, ready to help on Christmas Eve.',
  'Little Juniper hops up into the air. Then she looks down. The ground is so far away! Her legs go wobbly, and plop, she lands in a snowbank. “I’m scared of heights,” she whispers.',
  '{name}, Lumi the fox and Dream the bunny, all wrapped up in scarves and mittens, find Juniper hiding behind the stable, with her nose tucked under her hoof.',
  '“It’s okay to feel scared,” says {name} gently. “Everybody feels scared sometimes. Let’s try tiny steps, one at a time. You can stop whenever you want.”',
  'First, Juniper hops up onto a small snowbank, just a little higher than the ground. Wobble, wobble. Then she smiles. “That wasn’t so bad!”',
  'Next, she runs and floats over a little hill, just a tiny bit above the snow. “Breathe in,” says {name}. “And breathe out.” Juniper floats a little longer.',
  '“Here’s a secret,” says {name}. “Don’t look down. Look up at the stars.” So Juniper looks up, and floats right over the fence without even noticing!',
  'On Christmas Eve, the big sleigh takes off with a jingle, piled high with presents. But as it swoops away, one little present tumbles off into the snow!',
  'The tag says it’s for a little cabin far away, over the hill. The sleigh is already gone. All the other reindeer are pulling it. Only Juniper is left.',
  'Juniper takes a big, deep breath. She looks up at the stars, not down. And she flies, up and up, with {name} on her back, holding the present tight!',
  'Over the hill they fly, quietly through the falling snow, and they leave the little present on the doorstep of the cabin, right under the glowing window.',
  'Juniper lands back home, proud and glowing. “I was scared,” she says, “but I did it anyway.” “That’s what brave means,” says {name}. Merry Christmas, Juniper. Merry Christmas, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the snowy North Pole, where the stars twinkle all day long in the winter, the young reindeer are practicing their flying in the big field, getting ready to help on Christmas Eve.',
  'Little Juniper hops up into the air with the others. Then she looks down. The ground is so far away! Her legs go wobbly, her tummy flips, and plop, she lands in a snowbank. “I’m scared of heights,” she whispers.',
  '{name}, Lumi the fox and Dream the bunny, all wrapped up warmly in scarves and mittens, find Juniper hiding behind the stable, with her nose tucked sadly under her hoof.',
  '“It’s okay to feel scared,” says {name} gently, sitting down in the snow beside her. “Everybody feels scared sometimes. Let’s try tiny steps, one at a time. And you can stop whenever you want.”',
  'First, Juniper hops up onto a small snowbank, just a little bit higher than the ground. Wobble, wobble. Then she stands still and smiles. “That wasn’t so bad after all!”',
  'Next, she runs and floats over a little hill, just a tiny bit above the snow. “Breathe in slowly,” says {name}. “And breathe out.” Juniper floats a little longer, and a little higher.',
  '“Here’s a secret,” says {name}. “Don’t look down. Look up at the stars instead.” So Juniper looks up at the sparkly sky, and floats right over the fence without even noticing!',
  'On Christmas Eve, the big red sleigh takes off with a jingle of bells, piled high with presents. But as it swoops away over the trees, one little present tumbles off and lands in the snow!',
  'The tag says it’s for a little cabin, far away over the hill. But the sleigh is already gone, and all the other reindeer are pulling it. Only Juniper is left behind.',
  'Juniper takes a big, deep breath. She looks up at the stars, not down. And she flies, up and up and up, with {name} riding on her back, holding the little present tight.',
  'Over the hill they fly, quietly through the falling snow, and they leave the little present on the doorstep of the cabin, right under the warm, glowing window.',
  'Juniper lands back home, proud and glowing. “I was scared,” she says, “but I did it anyway.” “That’s exactly what brave means,” says {name}. Merry Christmas, Juniper. Merry Christmas, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the snowy North Pole, where the stars twinkle all day long in the deep of winter, the young reindeer are practicing their flying in the big white field, leaping and swooping, getting ready to help on Christmas Eve.',
  'Little Juniper hops up into the air with all the others. Then she makes a mistake: she looks down. The ground is so far away! Her legs go wobbly, her tummy flips over, and plop, she lands headfirst in a snowbank. “I’m scared of heights,” she whispers.',
  '{name}, Lumi the fox and Dream the bunny, all wrapped up warmly in stripy scarves and mittens, find Juniper hiding behind the stable later that day, with her nose tucked sadly under her hoof, watching the others fly.',
  '“It’s okay to feel scared,” says {name} gently, sitting down in the cold snow beside her. “Everybody feels scared sometimes, even grown-ups. Let’s try tiny steps, one at a time. And you can stop whenever you want to.”',
  'First, Juniper hops up onto a small snowbank, only a little bit higher than the ground. Wobble, wobble, wobble. Then she stands very still, takes a breath, and smiles. “That wasn’t so bad after all!”',
  'Next, she runs and floats over a little hill, just a tiny bit above the snow, like a feather. “Breathe in slowly,” says {name}, walking beside her. “And breathe out.” Juniper floats a little longer, and a little higher, each time.',
  '“Here’s a secret,” says {name}. “Don’t look down at the ground. Look up at the stars instead.” So Juniper looks up at the sparkling sky, and before she knows it, she has floated right over the stable fence without even noticing!',
  'On Christmas Eve, the big red sleigh takes off with a merry jingle of bells, piled high with presents. But as it swoops away over the tops of the pine trees, one little present wobbles, tumbles off, and lands softly in the snow!',
  'The tag says it’s for a little cabin, far away over the hill, where a family lives all on its own. But the sleigh is already gone, and all the other reindeer are busy pulling it. Only Juniper is left behind.',
  'Juniper’s legs start to wobble. Then she takes a big, deep breath. She looks up at the stars, not down. And she flies, up and up and up, into the night, with {name} riding on her back, holding the little present tight.',
  'Over the hill they fly, quietly through the gently falling snow, past sleeping owls and snowy treetops. And they leave the little present on the doorstep of the cabin, right under the warm, glowing window.',
  'Juniper lands back home, proud and glowing all over. “I was still scared,” she says, “but I did it anyway.” “That’s exactly what brave means,” says {name}. Merry Christmas, Juniper. Merry Christmas, {name}.',
];

export default {
  id: 'reindeer-afraid-of-heights',
  title: 'The Reindeer Who Was Afraid of Heights',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'For Christmas. At the snowy North Pole, the young reindeer are learning to fly for Christmas Eve. But every time little Juniper looks down, her legs go wobbly. She’s scared of heights.',
  lesson:
    'Brave doesn’t mean not scared. Tiny steps, slow breaths and looking up can help us do hard things.',
  artStyle:
    'Cozy, twinkly Christmas picture-book art in soft watercolor and gouache: the snowy North Pole with starry skies, a red stable, young reindeer leaping in a white field, a sweet little reindeer named Juniper with a wobbly look tumbling into a snowbank, friends in stripy scarves and mittens, tiny-step practice over a snowbank and a little hill, a big red sleigh piled with presents swooping over pine trees, one small present in the snow, Juniper flying under the stars with the child on her back, a little cabin with a glowing window. Snowy white, starry navy, holly red and pine green. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Warm, magical and encouraging.',
  scenes: [
    'Young reindeer practicing flying in a snowy field at the North Pole under stars.',
    'Little Juniper looking down, legs wobbling, landing in a snowbank.',
    'The child, Lumi the orange fox and Dream the white bunny in scarves finding Juniper behind the stable.',
    'The child sitting in the snow beside Juniper, talking gently.',
    'Juniper hopping onto a small snowbank, wobbling, then smiling.',
    'Juniper floating a little way over a small hill; the child walking beside her.',
    'Juniper looking up at the stars, floating over the stable fence.',
    'The red sleigh swooping away; one small present tumbling into the snow.',
    'The present’s tag pointing to a cabin far over the hill; Juniper alone.',
    'Juniper flying up into the stars with the child on her back holding the present.',
    'Leaving the present on the doorstep of a cabin with a warm glowing window.',
    'Juniper landing proudly at the stable; everyone celebrating.',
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
      ask: 'What should {name} give Juniper for courage: a little jingle bell, or a warm red scarf?',
      options: [
        {
          icon: '🔔',
          label: 'A jingle bell',
          line: '{name} ties a little jingle bell on Juniper. Every step goes jingle, jingle.',
        },
        {
          icon: '🧣',
          label: 'A red scarf',
          line: '{name} wraps a warm red scarf around Juniper’s neck. She feels cozy and brave.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} whisper to Juniper before take-off: “Look at the stars,” or “I’m right here”?',
      options: [
        {
          icon: '⭐',
          label: '“Look at the stars”',
          line: '“Look at the stars,” whispers {name}. Juniper lifts her head high.',
        },
        {
          icon: '🤝',
          label: '“I’m right here”',
          line: '“I’m right here with you,” whispers {name}. Juniper takes a steadying breath.',
        },
      ],
    },
  ],
} satisfies StarterStory;
