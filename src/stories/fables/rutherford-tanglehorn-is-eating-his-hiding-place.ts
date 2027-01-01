import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clap, clap! Hide, {name}!',
  'Ninety-eleven! Oh no!',
  'Hide in me, dear!',
  'FREEZE! Rumble…',
  'Munch. Just one.',
  'Munch, munch, crunch!',
  '{name} whispers, “Stop!”',
  'Crunch! No leaves!',
  'FREEZE! Found you!',
  'Oh. Poor Curlicue.',
  'Sorry! Help, help!',
  'Grow, grow, grow!',
  'Wiggle! Hide again!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Clap, clap! {name} is playing hide-and-seek. Rutherford plays too. He’s a big deer with antlers on his head.',
  'Petula the pig counts. Where can Rutherford hide? His antlers are too big! They stick out everywhere.',
  '“Hide in my leaves, dear!” It’s Auntie Curlicue. She’s a plant who can talk! He hides, and nobody can see him.',
  'Petula comes close. Everybody FREEZE! Rutherford is scared that she’ll find him. His tummy rumbles.',
  'When he’s scared, he eats. “I’ll just eat one leaf,” he whispers. Munch! “That tickles, dear!”',
  'Munch, munch, crunch, crunch! Is it his hiding place? Or is it his lunch?',
  '{name} is hiding in a barrel. “Rutherford!” whispers {name}. “Stop! You’re eating your hiding place!”',
  'But he can’t stop. Crunch, crunch, crunch! Now all of the leaves are gone!',
  'Petula turns around. FREEZE! There’s nothing to hide him now. “I found you!” she says.',
  'Now Auntie Curlicue has no leaves, and she’s cold. “I hid you, dear,” she says. “And you ate me.”',
  '“I’m so sorry,” says Rutherford. “How can we help?” asks {name}. They all bring her water.',
  'Clap, clap! She needs something to climb up. So Rutherford stands still, and she grows up his antlers!',
  'Now her leaves are back. When they play, he wears her like a hat! And he eats carrots, not leaves.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Clap, clap! It is the Great Hide-and-Seek at Twelve Moons Vineyard, and {name} is playing with Rutherford Tanglehorn the stag.',
  'Petula Snufflebum the warthog counts: “…ninety, ninety-eleven!” Rutherford tries a barrel and a bush. His antlers stick out every time.',
  '“Hide in me, dear,” whispers Auntie Curlicue, a chatty grapevine. Rutherford squeezes in. Where’s the stag? Nobody knows!',
  'Snuffle, snuffle. Petula comes closer. Everybody FREEZE! Rutherford holds still as a statue. But his tummy goes rumble-grumble.',
  'Rutherford munches when he’s nervous. “Just one leaf,” he whispers. Munch. “Ooh, that tickles, dear,” says Auntie Curlicue.',
  'Munch, munch, crunch, crunch! Is it his hideout, or is it his lunch? Now his teapot is poking out.',
  '{name} is hiding in a barrel next door, and peeks out. “Rutherford! You’re eating your hiding place!”',
  'But the nervous munching won’t stop. Crunch, crunch, crunch! Soon Auntie Curlicue has no leaves left at all.',
  'Petula turns around. FREEZE! There stands a stag in a bare vine, with socks on his antlers. “Found you!”',
  'Rutherford cheers, then stops. Auntie Curlicue is bare and shivering. “I hid you, dear,” she says softly. “And you nibbled me.”',
  '“I’m so sorry,” says Rutherford. {name} asks, “How can we help Auntie Curlicue grow back?” Everyone fetches water and string.',
  'Clap, clap! Rutherford stands still as a trellis while she climbs his antlers. By summer’s end she is green again.',
  'Next game, Rutherford hides wearing Auntie Curlicue like a hat, with carrots for nervous snacks. Wiggle! Only {name} knows.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Clap, clap! It’s the Great Hide-and-Seek at Twelve Moons Vineyard. {name} is playing with Rutherford Tanglehorn, a tall stag. He hangs everything on his enormous antlers, even his teapot.',
  'Petula Snufflebum the warthog shuts her eyes and counts: “…ninety, ninety-eleven!” Rutherford tries a barrel, a wheelbarrow and a bush. His antlers stick out every single time.',
  '“Hide in me, dear,” whispers Auntie Curlicue, a chatty grapevine with grapes like earrings. Rutherford squeezes in, and her leaves close around him. Where’s the stag? Nobody knows!',
  'Snuffle, snuffle. Petula comes closer. Everybody FREEZE! Rutherford holds as still as a statue. Not a twitch. But his tummy goes rumble-grumble, because he is very nervous.',
  'Rutherford always munches when he’s nervous. “Just one leaf,” he whispers. Munch. “Ooh, that tickles, dear,” says Auntie Curlicue. “That one was mine.”',
  'Munch, munch, crunch, crunch! Is it his hideout, or is it his lunch? Leaf by leaf, the vine gets thinner. Now the teapot is poking out, and one stripy sock.',
  '{name} is hiding in a barrel next door and peeks out. “Rutherford!” {name} whispers. “Stop munching! You’re eating your hiding place!”',
  'But nervous munching is hard to stop. Crunch, crunch, crunch! Soon Auntie Curlicue has no leaves left at all, just bare, curly stems. Twitterpin the wren hops out of the antlers, tutting.',
  'Petula turns around. FREEZE! There stands a very tall stag inside a very bare vine, with socks and a teapot on his antlers. Where’s the stag? Everybody knows! “Found you!”',
  'Rutherford cheers, then stops. Auntie Curlicue is bare and shivering, her grapes drooping. “I hid you, dear,” she says softly. “And you nibbled me all up.”',
  'Rutherford’s ears go flat. “I’m so sorry. You helped me, and I hurt you.” {name} asks, “How can we help Auntie Curlicue grow back?” Everyone runs for water and string.',
  'Clap, clap! Rutherford holds still as a trellis while Auntie Curlicue climbs up his antlers. Twitterpin brings twigs. Petula waters. By summer’s end she is green and grapey again.',
  'Next game, Rutherford hides wearing Auntie Curlicue like a leafy hat, with a bag of carrots for nervous snacks. Wiggle, wiggle! Where’s the stag? Nobody knows, except {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Clap, clap! It’s the Great Hide-and-Seek at Twelve Moons Vineyard. {name} is playing with Rutherford Tanglehorn, a gangly stag. He hangs everything on his enormous antlers: socks, a scarf, even his teapot.',
  'Petula Snufflebum the warthog shuts her eyes and counts: “…eighty, ninety, ninety-eleven!” Rutherford tries a barrel, a wheelbarrow and a bush. His antlers stick out every single time, teapot and all.',
  '“Psst! Hide in me, dear,” whispers Auntie Curlicue, a chatty grapevine with bunches of grapes like earrings. Rutherford squeezes in, and her leaves close around him. Where’s the stag? Nobody knows!',
  'Snuffle, snuffle. Petula comes closer, sniffing the air. Everybody FREEZE! Rutherford holds as still as a statue. Not a twitch, not a blink. But his tummy goes rumble-grumble, because he is very nervous.',
  'Now, Rutherford always munches when he’s nervous. “Just one leaf,” he whispers. Munch. “Ooh, that tickles, dear,” says Auntie Curlicue. “And that one was mine.” Rutherford gulps. And munches another.',
  'Munch, munch, crunch, crunch! Is it his hideout, or is it his lunch? Leaf by leaf, the vine gets thinner and thinner. Now the teapot is poking out, and one stripy sock is waving.',
  '{name} is hiding in a barrel next door and peeks out. “Rutherford!” {name} whispers, as loudly as a whisper can go. “Stop munching! You’re eating your hiding place!”',
  'But nervous munching is hard to stop. Crunch, crunch, crunch! Soon Auntie Curlicue has no leaves left at all, just bare, curly stems. Twitterpin the wren hops out of the antlers, tutting loudly.',
  'Petula turns around. FREEZE! There stands a very tall stag inside a very bare vine, with socks, a scarf and a teapot on his antlers. Where’s the stag? Everybody knows! “Found you!” snorts Petula.',
  'Rutherford cheers, then stops. Auntie Curlicue is bare and shivering in the breeze, her grapes drooping. “I hid you, dear,” she says softly. “I kept you safe. And you nibbled me all up.”',
  'Rutherford’s ears go flat. “I’m so sorry. You helped me, and I hurt you. That’s the worst way to say thank you.” {name} asks, “How can we help Auntie Curlicue grow back?”',
  'Clap, clap! Rutherford holds still as a trellis while Auntie Curlicue climbs his antlers. Twitterpin brings twigs. Petula carries water in the teapot. By summer’s end, she is green and grapey again.',
  'Next game, Rutherford hides wearing Auntie Curlicue like a leafy hat, with a bag of carrots for nervous snacks. He never nibbles a leaf. Wiggle, wiggle! Where’s the stag? Nobody knows, except {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Clap, clap! It’s the Great Hide-and-Seek at Twelve Moons Vineyard, under twelve pale daytime moons. {name} is playing with Rutherford Tanglehorn, a tall, gangly stag. He hangs everything on his enormous antlers: socks, a scarf, even his teapot.',
  'Petula Snufflebum the warthog shuts her eyes, blows her whistle and counts: “…eighty, ninety, ninety-eleven!” Rutherford tries a barrel, a wheelbarrow and a gooseberry bush. His antlers stick out every single time, teapot and all.',
  '“Psst! Hide in me, dear,” whispers Auntie Curlicue, a chatty grapevine with bunches of purple grapes dangling like earrings. Rutherford squeezes in, and her big leaves close around him. Where’s the stag? Nobody knows!',
  'Snuffle, snuffle. Petula comes closer, sniffing the air with her round pink snout. Everybody FREEZE! Rutherford holds as still as a statue. Not a twitch, not a blink. But his tummy goes rumble-grumble, because he is terribly nervous.',
  'Now, Rutherford always munches when he’s nervous. It’s just how he is. “Just one leaf,” he whispers. Munch. “Ooh, that tickles, dear,” says Auntie Curlicue. “And that one was mine.” Rutherford gulps. Then he munches another.',
  'Munch, munch, crunch, crunch! Is it his hideout, or is it his lunch? Leaf by leaf, the vine gets thinner and thinner, like a curtain full of holes. Now the teapot is poking out, and one stripy sock is waving.',
  '{name} is hiding in a barrel next door and peeks out over the rim. “Rutherford!” {name} whispers, as loudly as a whisper can possibly go. “Stop munching! You’re eating your own hiding place!”',
  'But nervous munching is very hard to stop. Crunch, crunch, crunch! Soon Auntie Curlicue has no leaves left at all, just bare, curly stems like bedsprings. Twitterpin the wren hops out of the antlers, tutting at everybody.',
  'Petula turns around. FREEZE! There stands a very tall stag inside a very bare vine, with socks, a scarf and a teapot dangling from his antlers. Where’s the stag? Everybody knows! “Found you!” snorts Petula. “Nice socks.”',
  'Rutherford cheers, then stops mid-cheer. Auntie Curlicue is bare and shivering in the breeze, her grapes drooping sadly. “I hid you, dear,” she says softly. “I kept you safe. And you nibbled me all up.”',
  'Rutherford’s ears go flat. “I’m so sorry. You helped me, and I hurt you. That’s the very worst way to say thank you.” {name} climbs out of the barrel. “Then let’s help Auntie Curlicue grow back. All of us.”',
  'Clap, clap! Rutherford holds as still as a garden trellis while Auntie Curlicue curls up his antlers. Twitterpin brings twigs. Petula carries water in the teapot. By summer’s end, she is green and grapey and chatty again.',
  'Next game, Rutherford hides wearing Auntie Curlicue like a leafy hat, with a bag of carrots for nervous snacks. He never nibbles a single leaf. Wiggle, wiggle, freeze! Where’s the stag? Nobody knows, except {name}.',
];

export default {
  id: 'rutherford-tanglehorn-is-eating-his-hiding-place',
  title: 'Rutherford Tanglehorn Is Eating His Hiding Place',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'sing-along',
  touches: ['dance-break', 'shout-along'],
  source: { tale: 'The Hart and the Vine', origin: "Aesop's Fables (Townsend no. 194)" },
  blurb:
    'Rutherford the stag finds the perfect hiding place: inside kind Auntie Curlicue the grapevine. There is just one problem. He munches when he is nervous. Clap along, freeze, and help {name} shout, “Stop eating your hideout!”',
  lesson: 'Never hurt a friend who helps you. Say thank you by helping back.',
  artStyle:
    'Chunky, joyful gouache with crayon outlines and lots of movement lines, like a bouncy songbook: Twelve Moons Vineyard is rows of grapevines on a sunny hillside grape farm, full of barrels, a red wheelbarrow, a gooseberry bush and twelve pale daytime moons in a lilac-blue sky. Big hand-lettered sound words (MUNCH, CRUNCH, FREEZE) sit in the pictures. Rutherford Tanglehorn is a tall, gangly russet stag with knobbly knees and huge branching antlers hung with two stripy socks (one red, one green), a long yellow scarf, a blue spotted teapot, and a tiny nest where Twitterpin lives; his ears go flat when he is sorry. Twitterpin is a round brown wren with a cocked tail and a bossy expression. Auntie Curlicue is a chatty grapevine with a friendly face made of leaves and curly tendril eyebrows, and purple grape bunches hanging like earrings; she grows thinner with holes as he munches and is bare, curly stems at her lowest. Petula Snufflebum is a stout grey warthog with a round pink snout, little tusks, a referee whistle on a cord and a striped sweatband. Palette: vine green, grape purple, barrel brown, sunny yellow, with the stag’s russet coat warm in every scene.',
  scenes: [
    'Twelve Moons Vineyard: the child clapping, Rutherford with socks, scarf and teapot on his antlers, a Hide-and-Seek banner.',
    'Petula counting with her eyes shut and whistle in her mouth; Rutherford in a barrel, a wheelbarrow and a bush, antlers poking out of each.',
    'Auntie Curlicue’s leaves opening like curtains; Rutherford squeezing in; only a tiny bit of teapot showing.',
    'FREEZE: Petula sniffing close by; Rutherford rigid inside the vine; zigzag rumble lines at his tummy; the child in a barrel, peeking.',
    'Rutherford, eyes guilty, nibbling one leaf; Auntie Curlicue’s eyebrows shooting up.',
    'MUNCH CRUNCH: the vine full of holes; the teapot and a stripy sock sticking out.',
    'The child peeking over a barrel rim, hands cupped, whispering loudly.',
    'Auntie Curlicue down to bare curly stems; Rutherford with cheeks full; Twitterpin hopping out, tutting.',
    'Petula pointing triumphantly at a very tall stag standing in a very bare vine, socks dangling.',
    'Auntie Curlicue bare and shivering, grapes drooping; Rutherford’s face falling.',
    'Rutherford with ears flat saying sorry; the child climbing out of the barrel; everyone grabbing water and string.',
    'Auntie Curlicue climbing up Rutherford’s antlers like a trellis; Petula watering from the teapot; Twitterpin with a twig.',
    'A new game: Rutherford wearing the green vine like a leafy hat, carrot bag on his antler; Petula searching; the child winking.',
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
      ask: 'Help Rutherford hide, {name}! Should he try the big barrel, or the bushy bush?',
      options: [
        {
          icon: '🛢️',
          label: 'The big barrel',
          line: 'The antlers will not fit the barrel. Then a little voice calls out.',
        },
        {
          icon: '🌳',
          label: 'The bushy bush',
          line: 'The antlers poke out of the bush. Then a little voice calls out.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should Rutherford say sorry, {name}: with a gentle hug, or a sorry song?',
      options: [
        {
          icon: '🤗',
          label: 'A gentle hug',
          line: 'Rutherford gives Auntie Curlicue a very gentle hug.',
        },
        {
          icon: '🎵',
          label: 'A sorry song',
          line: 'Rutherford sings a small, wobbly sorry song.',
        },
      ],
    },
  ],
} satisfies StarterStory;
