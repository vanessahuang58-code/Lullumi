import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Jack has a cow. Moo!',
  'Swap! Five magic beans.',
  'A starstalk grows up high!',
  'Climb, climb, {name}!',
  'Fee-fi-fo-fum! Hide!',
  'The Giant is sad.',
  'Gold eggs! Not ours.',
  'Hello, Giant!',
  'Fix the harp. It sings!',
  'Ho ho ho! He laughs.',
  'The Giant comes to visit.',
  'Soup for all. Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Jack lives with his mum and an old cow called Milky White.',
  'Jack swaps the cow for five magic beans. Mum throws them outside.',
  'In the night, a starstalk grows up and up, all the way to the stars!',
  'Jack, {name} and Lumi climb up the starstalk. Higher and higher!',
  'At the top is a cloud castle. “Fee-fi-fo-fum!” They hide in a teacup.',
  'It’s a giant! He looks sad. His golden harp won’t sing.',
  'Jack sees golden eggs. {name} says, “Those aren’t ours.”',
  'So they say hello. “Nobody visits,” says the Giant. “They just take.”',
  '{name} fixes a broken harp string. The harp sings again!',
  'The Giant laughs a big, booming laugh. “Thank you, friends!”',
  'Now the Giant comes down to visit. He helps pick the high apples.',
  'Everyone shares a big pot of soup. The harp sings. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Jack lives in a tiny cottage with his mum and an old cow called Milky White. {name} and Lumi the fox live next door.',
  'One day, Jack swaps the cow for five magic beans. “Beans?” sighs Mum, and she throws them out of the window.',
  'In the night, the beans grow into a starstalk. It grows up, up, up, past the clouds, all the way to the stars!',
  'Jack, {name} and Lumi climb the starstalk, leaf by leaf. The houses below look as tiny as crumbs.',
  'At the top is a castle on a cloud. Boom, boom! “Fee-fi-fo-fum!” They hide inside a giant teacup.',
  'In comes a giant. But he doesn’t look scary. He looks sad. His golden harp is silent, and his golden goose won’t lay.',
  'Jack whispers, “Let’s grab a golden egg and run!” {name} shakes a head. “No. Those aren’t ours to take.”',
  'So they climb out and say hello. The Giant blinks. “Nobody ever visits me. They only come to take my things.”',
  '{name} spots a broken string on the harp. Lumi fetches a silver thread, and they tie it on. The harp sings again!',
  'The goose lays an egg, and the Giant laughs a big, booming laugh. “You are honest friends. Thank you!”',
  'Now the Giant climbs down to visit the village. He picks the highest apples and carries everyone’s shopping.',
  'Jack’s mum makes a huge pot of soup, and they all share it while the golden harp sings a lullaby. Goodnight!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Jack lives in a tiny cottage with his mum and an old cow called Milky White, who doesn’t give milk anymore. {name} and Lumi the fox live right next door.',
  'One day, Jack goes to market and swaps the cow for five shiny magic beans from a funny old man. “Beans?” sighs Mum. “Only beans?” And she tosses them out of the window.',
  'In the night, the beans grow into a starstalk. It twists and grows up, up, up, past the clouds and the moon, all the way to the stars!',
  'In the morning, Jack, {name} and Lumi climb the starstalk, leaf by leaf. The houses below look as tiny as breadcrumbs, and the clouds tickle their noses.',
  'At the very top is a castle sitting on a cloud. Boom, boom, boom! Giant footsteps! “Fee-fi-fo-fum!” says a big voice. Quick, they hide inside a giant teacup.',
  'In comes the Giant. But he doesn’t look scary. He looks sad. His golden harp sits silent, and his golden goose won’t lay a single egg. “Nobody sings anymore,” he sighs.',
  'Jack spots a pile of golden eggs and whispers, “Let’s grab one and run!” But {name} shakes a head. “No, Jack. They aren’t ours to take. That’s not fair.”',
  'So they climb out of the teacup and say, “Hello!” The Giant jumps. Then he blinks. “Nobody ever visits me,” he says. “People only come to take my things.”',
  '{name} looks closely at the harp and spots a broken string. Lumi fetches a silver thread from the starstalk, and together they tie it on. Ting! The harp begins to sing again.',
  'The golden goose honks happily and lays an egg, and the Giant laughs a big, booming laugh. “You could have taken my treasures, but you didn’t. You are honest friends!”',
  'After that, the Giant climbs carefully down the starstalk to visit the village. He picks the highest apples, carries everyone’s shopping, and gives the best piggyback rides ever.',
  'Jack’s mum makes an enormous pot of soup, and they all share it in the garden while the golden harp sings a soft lullaby. Goodnight, Jack. Goodnight, Giant!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Jack lives in a tiny cottage with his mum and an old cow called Milky White, who doesn’t give milk anymore, not even a drop. {name} and Lumi the fox live right next door.',
  'One day, Jack goes to market and swaps the cow for five shiny magic beans from a funny old man with a twinkle in his eye. “Beans?” sighs Mum. “Only beans?” And she tosses them out of the window.',
  'In the night, the beans grow into a starstalk. It twists and curls and grows up, up, up, past the clouds and the moon, all the way to the stars!',
  'In the morning, Jack, {name} and Lumi climb the starstalk, leaf by leaf. The houses below look as tiny as breadcrumbs, and the fluffy clouds tickle their noses as they pass.',
  'At the very top is a castle sitting on a cloud. Boom, boom, boom! Giant footsteps shake the floor! “Fee-fi-fo-fum!” says a big voice. Quick, they hide inside a giant teacup.',
  'In comes the Giant. But he doesn’t look scary. He looks sad. His golden harp sits silent, and his golden goose won’t lay a single egg. “Nobody sings in this castle anymore,” he sighs.',
  'Jack spots a pile of golden eggs and whispers, “Let’s grab one and run! We’d be rich!” But {name} shakes a head. “No, Jack. They aren’t ours to take. That’s not fair.”',
  'So they climb out of the teacup and say, “Hello!” The Giant jumps in surprise. Then he blinks. “Nobody ever visits me,” he says slowly. “People only come to take my things.”',
  '{name} looks closely at the harp and spots one broken string. Lumi fetches a silver thread from the starstalk, and together they tie it on, nice and tight. Ting! The harp begins to sing again.',
  'The golden goose honks happily and lays an egg, and the Giant laughs a big, booming laugh. “You could have taken my treasures, but you didn’t. You are honest friends, and that’s worth more than gold!”',
  'After that, the Giant climbs carefully down the starstalk to visit the village. He picks the highest apples, carries everyone’s shopping, and gives the best piggyback rides in the world.',
  'Jack’s mum makes an enormous pot of soup, and they all share it in the garden while the golden harp sings a soft lullaby. The Giant needs a very big spoon. Goodnight, Jack. Goodnight, Giant!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Jack lives in a tiny cottage with his mum and an old cow called Milky White, who doesn’t give milk anymore, not even a drop. {name} and Lumi the fox live right next door, over the crooked fence.',
  'One day, Jack goes to market and swaps the cow for five shiny magic beans from a funny old man with a twinkle in his eye. “Beans?” sighs Mum. “Only beans?” And she tosses them out of the window into the garden.',
  'In the night, the beans grow into a starstalk. It twists and curls and grows up, up, up, past the clouds and the moon and the sleepy satellites, all the way to the stars!',
  'In the morning, Jack, {name} and Lumi climb the starstalk, leaf by leaf. The houses below look as tiny as breadcrumbs, and the fluffy clouds tickle their noses as they climb past.',
  'At the very top is a castle sitting on a cloud. Boom, boom, boom! Giant footsteps shake the floor! “Fee-fi-fo-fum!” rumbles a big voice. Quick, they hide inside a giant teacup.',
  'In comes the Giant. But he doesn’t look scary. He looks sad. His golden harp sits silent, and his golden goose won’t lay a single egg. “Nobody sings in this castle anymore,” he sighs, slumping into his chair.',
  'Jack spots a pile of golden eggs and whispers, “Let’s grab one and run! We’d be rich!” But {name} shakes a head. “No, Jack. They aren’t ours to take. How would you feel if someone took yours?”',
  'So they climb out of the teacup and say, “Hello!” The Giant jumps in surprise. Then he blinks. “Nobody ever visits me,” he says slowly. “People only climb up here to take my things.”',
  '{name} looks closely at the harp and spots one snapped string. Lumi fetches a silver thread from the starstalk, and together they tie it on, nice and tight. Ting! The harp begins to sing again.',
  'The golden goose honks happily and lays an egg, and the Giant laughs a big, booming laugh. “You could have taken my treasures, but you didn’t. You are honest friends, and that’s worth more than all the gold in the sky!”',
  'After that, the Giant climbs very carefully down the starstalk to visit the village. He picks the highest apples, carries everyone’s shopping, and gives the best piggyback rides in the whole world.',
  'Jack’s mum makes an enormous pot of soup, and they all share it in the garden while the golden harp sings a soft lullaby. The Giant needs a very, very big spoon. Goodnight, Jack. Goodnight, Giant!',
];

export default {
  id: 'jack-and-the-starstalk',
  title: 'Jack and the Starstalk',
  mood: 'daytime',
  genre: 'fairytales',
  source: {
    tale: 'Jack and the Beanstalk',
    origin: 'English folk tale, told by Joseph Jacobs, 1890',
  },
  blurb:
    'Five magic beans grow a stalk all the way to the stars, and {name}, Jack and Lumi find a lonely giant at the top who needs friends more than anyone needs his gold.',
  lesson: 'Honesty makes friends, and a true friend is worth more than treasure.',
  artStyle:
    'Bright painterly storybook art with a gentle galaxy glow: a tiny cottage and village below, a twisting green starstalk with leaves like stairs climbing past clouds and moon to the stars, a castle on a cloud, golden harp and golden goose, rounded friendly shapes and a warm, playful mood. Lumi is a small orange fox with a softly glowing tail. The Giant is huge, round-faced and bearded with a soft, sad-then-happy face, never scary.',
  scenes: [
    'A tiny cottage; Jack, his mum and old cow Milky White; the child and Lumi waving over the fence.',
    'Jack holding five shiny beans; Mum tossing them out of the window.',
    'A twisting starstalk growing up past the clouds and moon to the stars at night.',
    'Jack, the child and Lumi climbing the leaves; the village tiny below.',
    'A castle on a cloud; giant boots; the friends hiding in a huge teacup.',
    'The sad Giant in his chair beside a silent golden harp and a golden goose.',
    'Jack eyeing a pile of golden eggs; the child shaking a head.',
    'The friends climbing out of the teacup to say hello; the Giant surprised.',
    'The child and Lumi tying a silver thread onto the harp; music notes floating up.',
    'The goose laying an egg; the Giant laughing.',
    'The Giant visiting the village, picking apples and giving piggyback rides.',
    'Everyone sharing a huge pot of soup in the garden; the harp singing; the child yawning.',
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
      ask: 'How should {name} start climbing the starstalk: hop up like a frog, or swing up like a monkey?',
      options: [
        {
          icon: '🐸',
          label: 'Hop like a frog',
          line: '{name} hops from leaf to leaf like a frog. Ribbit, ribbit, up we go!',
        },
        {
          icon: '🐒',
          label: 'Swing like a monkey',
          line: '{name} swings from vine to vine like a monkey. Ooh-ooh-ah-ah!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How could {name} cheer up the sad Giant: hum him a happy tune, or make a funny face from the teacup?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a tune',
          line: '{name} hums a happy little tune from inside the teacup. The Giant’s ear twitches.',
        },
        {
          icon: '😜',
          label: 'Make a funny face',
          line: '{name} peeks out of the teacup and makes a very funny face, but the Giant doesn’t see.',
        },
      ],
    },
  ],
} satisfies StarterStory;
