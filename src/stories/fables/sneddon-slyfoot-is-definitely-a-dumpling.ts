import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Zibble! Flumpet! Buns!',
  'Creak-a-squeak!',
  'FLUMPH! A dumpling?',
  'ZOOP! Scary bird!',
  'Squishy! Plop, plop!',
  'Tiptoe, Titch…',
  'Knots in her tail.',
  'Whiskers! Look twice!',
  'Loud is not bad.',
  'A-FLUMPH-CHOO!',
  'Why, Sneddon?',
  'We need you!',
  'Good idea, {name}!',
  'COCK-A-DOODLE-ZOOP!',
  'Look twice, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps at the bakery. What a nice treat! There are zibbleberry buns, and they’re so good to eat!',
  'Old Sneddon’s a weasel. He keeps the mice out. His knees creak! “I’ll hide and I’ll trick them, no doubt!”',
  'He rolls in the flour, and curls up in a ball. He looks like a dumpling. Not a weasel at all!',
  'Here’s little Titch. He’s a mouse, and he’s sweet. He’s scared of the rooster. But that dumpling looks neat!',
  'Three mice hop on top. “Oh, it’s squishy!” they squeak. Plop! Into Sneddon’s basket! They can’t even peek.',
  'Now little Titch wants to go to it too. He’s up on his toes. Oh, what will he do?',
  'Here comes old Whiskerdew. She’s a wise mouse. She knows every trick that they do in this house.',
  '“Look twice!” she tells him. “Don’t go near it! Wait! That dumpling has whiskers! It’s Sneddon! That’s bait!”',
  '“The rooster is loud, but he’s kind as can be. It’s the quiet one there who will trick you. You see?”',
  'The flour tickles Sneddon, right up in his nose. A-FLUMPH-CHOO! He sneezes, and off it all blows!',
  '“Why did you do that?” asks {name}. “I’m old. If I can’t catch mice, I’ll be out in the cold.”',
  '“Oh, no!” says the baker. “You’ll stay with us here! You taste all my buns. And I need you, my dear!”',
  '{name} says, “I know! Let the mice have the crumbs. And Sneddon can sweep up the floor when night comes!”',
  'COCK-A-DOODLE-ZOOP! That’s the rooster. He’s loud! But Titch isn’t scared now. He’s ever so proud.',
  'A white, floury lump’s in the basket all day. Titch looks at it twice. “Hi, Sneddon!” he’ll say.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the Flumpington Bakery on Wibblewick Street, there are zibbleberry buns and hot flumpets to eat! {name} helps on Saturdays.',
  'Old Sneddon the weasel shoos mice out of here. But his knees creak-a-squeak, and the mice disappear!',
  'So he rolls in the flour, and he curls up so round, like a big floury dumpling, not making a sound.',
  'Out comes young Titch. On the sill, with a thrill, sits Bugle the rooster. “ZOOP!” Titch keeps still. “How scary! But oh, that dumpling looks sweet.”',
  'Three mice hop on top. “Ooh, it’s squishy!” they squeak. Then FLUMPH! In the basket! Plop, plop, plop! Not a peek.',
  'Now Titch tiptoes closer, with a hop and a skip, to the soft, squishy dumpling, for one little nip…',
  'But here comes old Whiskerdew, wrinkly and pale, with a knot for each lesson tied all down her tail.',
  '“Rule one: look twice at what’s floury,” she said. “That dumpling has whiskers, and knees, and a head!”',
  '“And Bugle?” said Whiskerdew. “He’s loud, but he’s kind. It’s the soft, quiet ones you should keep in your mind.”',
  'Then the flour tickled Sneddon. His nose gave a twitch. “A-FLUMPH-CHOO!” went the dumpling, all over Titch!',
  '“Why pretend?” asked {name}. Sneddon sighed. “I’m so old. If I can’t catch the mice, I’ll be sent out in the cold.”',
  '“Sent out?” cried Mrs Dumpleford. “Never, my dear! Who tastes all my buns? We need you right here!”',
  '{name} had an idea. “The crumbs, every night, go out for the mice, and the buns stay all right! And Sneddon can sweep!”',
  'COCK-A-DOODLE-ZOOP! Bugle crowed from the sill. Everyone jumped. But Titch just sat still.',
  'Now a floury lump naps in the basket each day. Titch looks twice. “It’s Sneddon!” Look twice, {name}, okay?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the Flumpington Bakery on Wibblewick Street, there are zibbleberry buns and hot flumpets to eat, there are wobble-loaves, twizzles and moon-muffin pie, and {name} is the helper who stacks them up high!',
  'Old Sneddon Slyfoot shoos mice out of here, but his knees creak-a-squeak, and he’s slow as a snail, and the mice zip right past him and tickle his tail.',
  'So he rolls in the flour, and he curls up so round, like a big floury dumpling, not making a sound. “I’m a dumpling,” he whispers. “Just leave me alone.”',
  'Out comes young Titch. On the sill, with a thrill, sits Bugle the rooster. “ZOOP!” Titch keeps still. “What a big flappy beak! How scary!” Titch thinks. “But oh, that soft dumpling looks sweet.”',
  'Three mice hop on top. “Ooh, it’s squishy!” they squeak. Then FLUMPH! In the basket! Plop, plop, plop! Not a peek. The lid goes down with a clonk, and Sneddon smiles a floury smile.',
  'Now Titch tiptoes closer, with a hop and a skip, to the soft, squishy dumpling, for one little nip. Just one little nibble. Just one little bite. Just one little hop, and…',
  'But here comes old Whiskerdew, wrinkly and pale, with a knot for each lesson tied all down her tail. She has dodged ninety-nine traps and a spoon and a broom.',
  'She feels the first knot. “Rule one: look twice at what’s floury,” she said. “That dumpling has whiskers, and knees, and a head! If you’re a real dumpling, I’m a dandelion!”',
  '“And Bugle?” said Whiskerdew. “He’s loud, but he’s kind. He just shouts at the sunrise and eats seeds. Never mind how things look. It’s the soft, quiet ones you should keep in your mind.”',
  'Then the flour tickled Sneddon. His nose gave a twitch, and a wiggle, a wobble, a jiggle, a hitch. “A-FLUMPH-CHOO!” went the dumpling. A great floury cloud! Now everyone’s white, and the mice laugh out loud.',
  '“Why pretend?” asked {name}. Sneddon sighed. “I’m so old. If I can’t catch the mice, I’ll be sent out in the cold. A Mouse-Shooer who can’t shoo is no use at all.”',
  '“Sent out?” cried Mrs Dumpleford, the big baking hippo. “Never, my dear! Who tastes all my buns? Who hums to the dough? We need you right here, creaky knees and all!”',
  '{name} had an idea. “The crumbs, every night, go out for the mice, and the buns stay all right! And Sneddon can sweep them. Sweeping is slow, and slow is just right.” Out hopped the mice.',
  'COCK-A-DOODLE-ZOOP! Bugle crowed from the sill. Everyone jumped, flour flying. But Titch just sat still. “Only Bugle,” Titch said. “Loud outside. Kind inside.”',
  'Now a floury lump naps in the bread basket each day. Titch looks twice. “It’s not a dumpling. It’s Sneddon!” Whiskerdew ties a new knot in her tail. Look twice, {name}, okay?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the Flumpington Bakery on Wibblewick Street, there are zibbleberry buns and hot flumpets to eat, there are wobble-loaves, twizzles and moon-muffin pie, and {name} is the helper who stacks them up high, high, HIGH!',
  'Old Sneddon Slyfoot shoos mice out of here, with a basket and lid, to the garden, not near. But his knees creak-a-squeak, and he’s slow as a snail, and the mice zip right past him and tickle his tail.',
  'So he rolls in the flour, and he curls up so round, like a big floury dumpling, not making a sound. He lies in the bread basket, still as a stone. “I’m a dumpling,” he whispers. “A dumpling. Alone.”',
  'Out comes young Titch, on a first trip, to see. On the sill sits Bugle the rooster. “ZOOP-A-DOO-DEE!” “What a big flappy beak! What a wobbly red top! How scary!” Titch thinks. “But that dumpling looks tip-top.”',
  'Three mice hop on top. “Ooh, it’s squishy!” they squeak. Then FLUMPH! In the basket! Plop, plop, plop! Not a peek. The lid goes down with a clonk and a clunk, and Sneddon smiles a floury, sneaky smile.',
  'Now Titch tiptoes closer, with a hop and a skip, to the soft, squishy dumpling, for one little nip. Just one little nibble. Just one little bite. Just one little hop, and one little…',
  'But here comes old Whiskerdew, wrinkly and pale, with a knot for each lesson tied all down her tail. She has dodged ninety-nine traps and a spoon and a broom, and she peers round the corner and into the room.',
  'She feels the first knot. “Rule one: look twice at what’s floury,” she said. “That dumpling has whiskers, and knees, and a head! And its knees go creak-a-squeak! If you’re a dumpling, I’m a dandelion!”',
  '“And Bugle?” said Whiskerdew. “He’s loud, but he’s kind. He just shouts at the sunrise and eats seeds. Never mind how things look on the outside, Titch. It’s the soft, quiet ones you should keep in your mind.”',
  'Then the flour tickled Sneddon. His nose gave a twitch, and a wiggle, a wobble, a jiggle, a hitch. “A-FLUMPH-CHOO!” went the dumpling. A great floury cloud! Now everyone’s white as a snow-muffin, and the mice laugh out loud.',
  '“Why pretend?” asked {name}. Sneddon sighed. “I’m so old. If I can’t catch the mice, I’ll be sent out in the cold. A Mouse-Shooer who can’t shoo is no use at all. I used to be fast. I could zip up a wall.”',
  '“Sent out?” cried Mrs Dumpleford, the big baking hippo. “Never, my dear! Who tastes all my buns? Who hums to the dough? Who tells me my flumpets are flumpy enough? We need you right here, creaky knees and all!”',
  '{name} had an idea. “The crumbs, every night, go out for the mice, and the buns stay all right! And Sneddon can sweep them. Sweeping is slow, and slow is just right.” Out hopped the mice, cheering.',
  'COCK-A-DOODLE-ZOOP! Bugle crowed from the sill. Everyone jumped, and the flour flew. But Titch just sat still. “Only Bugle,” Titch said. “Loud on the outside. Kind on the inside. I looked twice.”',
  'Now a floury lump naps in the bread basket each day, after sweeping. Titch looks twice. “Not a dumpling. It’s Sneddon!” Whiskerdew ties a brand-new knot in her tail. Look twice, {name}, okay?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the Flumpington Bakery on Wibblewick Street, on the sunny side of the moon, there are zibbleberry buns and hot flumpets to eat, there are wobble-loaves, twizzles and moon-muffin pie, and {name} is the helper who stacks them up high, high, HIGH!',
  'Old Sneddon Slyfoot shoos mice out of here, with a basket and lid, to the garden, not near. But his knees creak-a-squeak, and he’s slow as a snail, and the mice zip right past him and tickle his tail. “Oh, Sneddon,” sighs the baker.',
  'So he rolls in the flour, and he curls up so round, like a big floury dumpling, not making a sound. He lies in the bread basket, still as a stone, with his tail tucked away. “I’m a dumpling,” he whispers. “A dumpling. Alone.”',
  'Out comes young Titch, on a first trip, to see. On the sill sits Bugle the rooster. “ZOOP-A-DOO-DEE!” “What a big flappy beak! What a wobbly red top! How scary!” Titch thinks. “But that dumpling looks soft, and lovely, and tip-top.”',
  'Three mice hop on top. “Ooh, it’s squishy!” they squeak. Then FLUMPH! In the basket! Plop, plop, plop! Not a peek. The lid goes down with a clonk and a clunk, and Sneddon smiles a floury, sneaky, slightly guilty smile.',
  'Now Titch tiptoes closer, with a hop and a skip, to the soft, squishy dumpling, for one little nip. Just one little nibble. Just one little bite. Just one little hop, one little skip, one little…',
  'But here comes old Whiskerdew, wrinkly and pale, with a knot for each lesson tied all down her tail. She has dodged ninety-nine traps and a spoon and a broom and a very cross teapot, and she peers round the corner and into the room.',
  'She feels the first knot. “Rule one: look twice at what’s floury,” she said. “That dumpling has whiskers, and knees, and a head! And its knees go creak-a-squeak, squeak-a-creak! If you’re a real dumpling, then I’m a dandelion!”',
  '“And Bugle?” said Whiskerdew. “He’s loud, but he’s kind. He just shouts at the sunrise and nibbles his seeds. Never mind how things look on the outside, young Titch. It’s the soft, quiet ones you should keep in your mind.”',
  'Then the flour tickled Sneddon. His nose gave a twitch, and a wiggle, a wobble, a jiggle, a hitch. “A-FLUMPH-CHOO!” went the dumpling. A great floury cloud! Now everyone’s white as a snow-muffin, and the mice in the basket laugh out loud.',
  '“Why pretend?” asked {name}. Sneddon sighed. “I’m so old. If I can’t catch the mice, I’ll be sent out in the cold. A Mouse-Shooer who can’t shoo is no use at all. I used to be fast. I could zip up a wall.”',
  '“Sent out?” cried Mrs Dumpleford, the big baking hippo, with flour on her nose. “Never, my dear! Who tastes all my buns? Who hums to the dough? Who tells me my flumpets are flumpy enough? We need you right here, creaky knees and all!”',
  '{name} had an idea. “The crumbs, every night, go out for the mice, and the buns stay all right! And Sneddon can sweep them. Sweeping is slow, and slow is just right.” The lid came off. Out hopped the mice, cheering and floury.',
  'COCK-A-DOODLE-ZOOP! Bugle crowed from the sill. Everyone jumped, and the flour flew like snow. But Titch just sat still. “Only Bugle,” Titch said. “Loud on the outside. Kind on the inside. I looked twice, like Whiskerdew said.”',
  'Now a floury lump naps in the bread basket each day, after sweeping. Titch looks twice. “Not a dumpling. It’s Sneddon!” Sneddon snores a creaky snore. Whiskerdew ties a brand-new knot in her tail. Look twice, {name}, okay?',
];

export default {
  id: 'sneddon-slyfoot-is-definitely-a-dumpling',
  title: 'Sneddon Slyfoot Is Definitely a Dumpling (A-FLUMPH-CHOO!)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'nonsense-bounce',
  touches: ['silly-food', 'small-outsmarts-big', 'grumpy-heart'],
  source: { tale: 'The Weasel and the Mice', origin: 'Aesop’s Fables (Townsend no. 208)' },
  blurb:
    'Creaky old Sneddon the weasel rolls in flour and pretends to be a dumpling to catch the bakery mice. Little Titch thinks the noisy rooster is the scary one, until old Whiskerdew, with a knot in her tail for every lesson, says: look twice.',
  lesson:
    'Look twice before you trust something: a soft disguise can hide a trick, and a loud, scary-looking friend can be kind.',
  artStyle:
    'Bouncy, squiggly ink line with bright flat watercolour and lots of white space and flying flour, like a joyful nonsense book: the Flumpington Bakery on Wibblewick Street, on the sunny side of a moon, with crooked shelves of zibbleberry buns (purple-spotted), curly twizzles, wobbly loaves and moon-muffin pies, a big wicker bread basket and a lidded mouse basket. Palette of buttery yellows, flour white, raspberry pink and sky blue. Sneddon Slyfoot is a long, thin, old caramel-brown weasel with a grey muzzle, droopy whiskers and knobbly knees drawn with little creak lines; dusted in flour he becomes a round white lump with whiskers poking out. Titch is a tiny grey mouse with oversized ears. Whiskerdew is a wrinkly, silvery old mouse with a long pale tail tied with many little knots. Bugle is a lanky rooster with a huge wobbly red comb and a beak wide open mid-ZOOP. Mrs Dumpleford is a large, cheerful lilac hippo in a striped apron with flour on her nose. Silly, bright and full of bounce.',
  scenes: [
    'The Flumpington Bakery with towering shelves of nonsense bakes; the child stacking buns sky-high; Mrs Dumpleford the hippo waving a rolling pin.',
    'Old Sneddon the weasel with creaky knees chasing mice too slowly with a lidded basket; mice zipping past tickling his tail.',
    'Sneddon curled in the bread basket, rolled in flour, a round white lump with whiskers poking out.',
    'Little Titch peeking out of a mousehole at Bugle the rooster shouting ZOOP on the windowsill; a thought bubble of the lovely soft dumpling.',
    'Three mice bouncing on the squishy dumpling, then plopping into the mouse basket as the lid clonks shut.',
    'Titch tiptoeing toward the dumpling, one paw raised, the dumpling’s eye peeking open.',
    'Old Whiskerdew mouse peering round a flour sack, her long tail tied with many knots.',
    'Whiskerdew pointing at the dumpling’s whiskers, knees and head, with labels and arrows; Titch frozen mid-hop.',
    'Whiskerdew telling Titch about loud-but-kind Bugle, who is pecking seeds and humming; the quiet dumpling side-eyeing them.',
    'A giant A-FLUMPH-CHOO flour cloud filling the bakery; everyone turned white; mice laughing in the basket.',
    'The child kneeling beside the floury, droopy Sneddon, listening; a thought bubble of young Sneddon zipping up a wall.',
    'Mrs Dumpleford scooping Sneddon into a floury hug, flour on her nose.',
    'The child showing a broom and a crumb plate; the basket lid off and mice hopping out cheering.',
    'Bugle crowing a huge ZOOP; everyone leaping in the air with flour flying like snow, except calm little Titch.',
    'Evening: a floury lump snoring in the bread basket beside a broom; Titch checking it with a smile; Whiskerdew tying a new knot.',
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
      ask: 'What should sneaky Sneddon roll in, {name}: flour or icing sugar?',
      options: [
        {
          icon: '🌾',
          label: 'Flour',
          line: 'Into the flour goes Sneddon. Roll, roll, roll!',
        },
        {
          icon: '🍬',
          label: 'Icing sugar',
          line: 'Sneddon tries icing sugar, but it’s far too sticky, so into the flour he goes!',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should everyone celebrate the crumb deal, {name}?',
      options: [
        {
          icon: '🧁',
          label: 'A crumb feast',
          line: 'Everyone shares a crumb feast on the back step.',
        },
        {
          icon: '💃',
          label: 'A floury dance',
          line: 'Everyone does a bouncy, floury, wiggly dance.',
        },
      ],
    },
  ],
} satisfies StarterStory;
