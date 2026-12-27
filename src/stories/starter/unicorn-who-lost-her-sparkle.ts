import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Twinkle the unicorn! Sparkle!',
  'Oh no! No sparkle!',
  'Look here. Look there.',
  'A baby bird! Up you go!',
  'Look! One sparkle!',
  'A snail! Flip! Sparkle!',
  '“Be kind!” says {name}.',
  'Share! Help! Sparkle, sparkle!',
  'So shiny now!',
  'The parade! Glow!',
  '“I forgot to be kind.”',
  'Kind and sparkly. Yay!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Twinkle is a little unicorn. Her hair sparkles like stars. She plays with {name} and Dream every day.',
  'Tonight there is a parade, and Twinkle’s sparkle will light the way. But when she wakes up, her sparkle is gone! “Oh no! Now the parade will be dark!”',
  'They look for it in the grass, by the waterfall and under a big mushroom. They can’t find it.',
  'On the way home, they see a baby bird on the ground. It fell out of its nest! Twinkle lifts it back up.',
  '{name} looks at Twinkle. Now there’s one tiny sparkle on her horn! Hmm!',
  'Then they see a snail on its back. It can’t get up! Twinkle helps it turn over. And now there’s a sparkle on her tail!',
  '“I know!” says {name}. “You helped the bird, and you got a sparkle. You helped the snail, and you got one more. Your sparkle comes back when you are kind!”',
  'So Twinkle does kind things all day. She shares her apples. She helps Dream carry lanterns for the parade. Each time, she gets more sparkles!',
  'When night comes, Twinkle sparkles from her ears to her tail!',
  'The parade starts. Twinkle goes first, and she lights up the path for everyone.',
  '“I know why my sparkle went away,” says Twinkle. “Yesterday I was grumpy, and I didn’t share.”',
  'Now Twinkle does something kind every morning, and she sparkles all day long. So does {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Crystal Valley lives Twinkle, a little unicorn whose mane sparkles like stardust and whose horn glows like a star. {name} and Dream the bunny play with her every day.',
  'Tonight is the Moonlight Parade, and Twinkle’s sparkle always lights the way. But this morning, she wakes up, and her sparkle is gone! “Oh no! The parade will be dark!”',
  'They search everywhere: in Glitter Meadow, by Rainbow Falls and under the Big Mushroom. There isn’t a single sparkle anywhere.',
  'On the way home, a baby bird tumbles out of its nest. Twinkle gently scoops it up with her horn and lifts it back. The mama bird sings a thank-you song.',
  '{name} looks closely at Twinkle’s horn. There, right on the tip, is one tiny sparkle. Hmm!',
  'Then they find a little snail stuck on its back. Twinkle flips it over very gently with her nose. Twinkle! Another sparkle, right on her tail!',
  '“Twinkle!” says {name}. “I know where your sparkle is! It comes back every time you do something kind!”',
  'So all afternoon, Twinkle does kind things. She shares her apples with the goats. She helps Dream carry lanterns. Sparkle, sparkle, sparkle!',
  'By the time the moon comes up, Twinkle’s mane shimmers, her tail glitters, and her horn glows brighter than ever before.',
  'The Moonlight Parade begins. Twinkle leads the way, lighting the path through the valley, and everyone follows with their lanterns, singing.',
  '“I think I know why my sparkle went away,” says Twinkle. “Yesterday I was grumpy and didn’t share my swing. My sparkle went to sleep.”',
  'Now Twinkle does one kind thing every single morning, and she sparkles all day long. And so does {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the Crystal Valley, where the flowers chime like bells, lives Twinkle, a little unicorn whose mane sparkles like stardust and whose horn glows like a star. {name} and Dream the bunny play with her every single day.',
  'Tonight is the Moonlight Parade, and Twinkle’s sparkle always lights the way for everyone. But this morning, she wakes up, looks in the pond, and gasps. Her sparkle is gone! “Oh no! Without me, the parade will be dark!”',
  'They search everywhere: in Glitter Meadow, behind Rainbow Falls, under the Big Mushroom and even inside the hollow log. There isn’t a single sparkle anywhere.',
  'On the way home, a baby bird tumbles out of its nest and lands in the grass, peeping. Twinkle gently scoops it up with her horn and lifts it back into the nest. The mama bird sings a thank-you song.',
  '{name} looks very closely at Twinkle’s horn. There, right on the very tip, is one tiny sparkle that wasn’t there before. Hmm! What could that mean?',
  'Then they find a little snail stuck on its back, wiggling. Twinkle flips it over very gently with her soft nose. Twinkle! Another sparkle, right on the end of her tail!',
  '“Twinkle!” says {name}, jumping up and down. “I know where your sparkle is! It comes back every time you do something kind!”',
  'So all afternoon, Twinkle does kind things. She shares her apples with the hungry goats. She helps Dream carry the parade lanterns. She gives a shy little fawn a turn on her swing. Sparkle, sparkle, sparkle!',
  'By the time the moon comes up, Twinkle’s mane shimmers, her tail glitters, and her horn glows brighter than it has ever glowed before.',
  'The Moonlight Parade begins. Twinkle leads the way, lighting the path through the whole valley, and everyone follows behind her with their lanterns, singing.',
  '“I think I know why my sparkle went away,” says Twinkle softly. “Yesterday I was grumpy, and I wouldn’t share my swing with anyone. I think my sparkle went to sleep.”',
  'Now Twinkle does one kind thing every single morning, first thing, and she sparkles all day long. And if you look closely, so does {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the Crystal Valley, where the flowers chime like little bells, lives Twinkle, a little unicorn whose mane sparkles like stardust and whose horn glows like a star. {name} and Dream the bunny play with her every single day.',
  'Tonight is the Moonlight Parade, and Twinkle’s sparkle always lights the way for everyone. But this morning, she wakes up, looks in the pond, and gasps. Her sparkle is gone! “Oh no! Without me, the parade will be completely dark!”',
  'They search everywhere: in Glitter Meadow, behind Rainbow Falls, under the Big Mushroom and even inside the hollow log where the hedgehogs live. There isn’t a single sparkle anywhere.',
  'On the way home, a baby bird tumbles out of its nest and lands in the grass, peeping. Twinkle gently scoops it up with her horn and lifts it back into the nest. The mama bird sings a thank-you song.',
  '{name} looks very closely at Twinkle’s horn. There, right on the very tip, is one tiny sparkle that wasn’t there before. Hmm! What could that possibly mean?',
  'Then they find a little snail stuck on its back, wiggling its feelers. Twinkle flips it over very gently with her soft nose. Twinkle! Another sparkle, right on the end of her tail!',
  '“Twinkle!” says {name}, jumping up and down. “I know where your sparkle is! It isn’t lost at all. It comes back every time you do something kind!”',
  'So all afternoon, Twinkle does kind things. She shares her apples with the hungry goats. She helps Dream carry the parade lanterns. She gives a shy little fawn a turn on her swing. Sparkle, sparkle, sparkle!',
  'By the time the moon comes up, Twinkle’s mane shimmers, her tail glitters, and her horn glows brighter than it has ever glowed before. Dream has to shade her eyes.',
  'The Moonlight Parade begins. Twinkle leads the way, lighting the path through the whole valley, and everyone follows behind her with their lanterns, singing the parade song.',
  '“I think I know why my sparkle went away,” says Twinkle softly. “Yesterday I was grumpy, and I wouldn’t share my swing with anyone. I think my sparkle went to sleep until I remembered.”',
  'Now Twinkle does one kind thing every single morning, first thing, and she sparkles all day long. And if you look very closely, so does {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the Crystal Valley, where the flowers chime like little bells in the breeze, lives Twinkle, a little unicorn whose mane sparkles like stardust and whose horn glows like a star. {name} and Dream the bunny play with her every single day.',
  'Tonight is the Moonlight Parade, and Twinkle’s sparkle always lights the way for everyone. But this morning, she wakes up, looks into the pond, and gasps. Her sparkle is gone! Her mane is plain, and her horn is dull. “Oh no! Without me, the parade will be completely dark!”',
  'They search everywhere: in Glitter Meadow, behind Rainbow Falls, under the Big Mushroom and even inside the hollow log where the hedgehogs live. There isn’t a single sparkle anywhere, not even a speck.',
  'On the way home, a baby bird tumbles out of its nest and lands in the grass, peeping for its mother. Twinkle gently scoops it up with her horn and lifts it back into the nest. The mama bird sings a thank-you song.',
  '{name} looks very closely at Twinkle’s horn. There, right on the very tip, is one tiny sparkle that definitely wasn’t there before. Hmm! What could that possibly mean?',
  'Then they find a little snail stuck on its back, wiggling its feelers helplessly. Twinkle flips it over very gently with her soft nose. Twinkle! Another sparkle, right on the end of her tail!',
  '“Twinkle!” says {name}, jumping up and down. “I know where your sparkle is! It isn’t lost at all. It comes back every single time you do something kind!”',
  'So all afternoon, Twinkle does kind things. She shares her apples with the hungry goats. She helps Dream carry the heavy parade lanterns. She gives a shy little fawn the first turn on her swing. Sparkle, sparkle, sparkle!',
  'By the time the moon comes up, Twinkle’s mane shimmers, her tail glitters, and her horn glows brighter than it has ever glowed before. Dream has to shade her eyes with her ears.',
  'The Moonlight Parade begins. Twinkle leads the way, lighting the path through the whole valley like a walking star, and everyone follows behind her with their lanterns, singing the parade song.',
  '“I think I know why my sparkle went away,” says Twinkle softly. “Yesterday I was grumpy, and I wouldn’t share my swing with anyone. I think my sparkle went to sleep until I remembered how to be kind.”',
  'Now Twinkle does one kind thing every single morning, first thing, before breakfast, and she sparkles all day long. And if you look very, very closely, so does {name}.',
];

export default {
  id: 'unicorn-who-lost-her-sparkle',
  title: 'The Unicorn Who Lost Her Sparkle',
  mood: 'daytime',
  genre: 'sparkle',
  blurb:
    'On the morning of the Moonlight Parade, Twinkle the unicorn wakes up with no sparkle at all! {name} and Dream search the whole valley, until {name} spots one tiny sparkle and works out where it comes from.',
  lesson: 'Kindness makes you shine from the inside out.',
  artStyle:
    'Dreamy, sparkly picture-book art in glowing watercolor and gouache with a soft galaxy shimmer: a crystal valley of chiming pastel flowers, a little white unicorn with a stardust mane and glowing horn (and, when she loses it, a plain mane and dull horn), Glitter Meadow, Rainbow Falls, a giant spotted mushroom, a baby bird in a nest, a snail, friendly goats and a shy fawn, a moonlit parade of lanterns led by the glowing unicorn, pinks, lilacs and soft golds. Dream is a white bunny with a pink nose.',
  scenes: [
    'Twinkle the sparkly unicorn playing with the child and Dream in the Crystal Valley.',
    'Twinkle gasping at her plain reflection in the pond.',
    'Searching Glitter Meadow, Rainbow Falls and under the Big Mushroom.',
    'Twinkle lifting a baby bird back into its nest with her horn.',
    'The child spotting one tiny sparkle on Twinkle’s horn.',
    'Twinkle gently flipping a snail; a sparkle on her tail.',
    'The child jumping with excitement: “Be kind!”',
    'Twinkle sharing apples with goats and helping Dream carry lanterns.',
    'Twinkle shimmering from mane to tail under the rising moon.',
    'Twinkle leading the Moonlight Parade; friends following with lanterns.',
    'Twinkle explaining softly to the child and Dream.',
    'Twinkle and the child both sparkling in the morning sun.',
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
      ask: 'Where should {name} look for Twinkle’s sparkle first: Glitter Meadow, or Rainbow Falls?',
      options: [
        {
          icon: '🌸',
          label: 'Glitter Meadow',
          line: '“Let’s start at Glitter Meadow!” says {name}. Off they go, looking everywhere.',
        },
        {
          icon: '🌈',
          label: 'Rainbow Falls',
          line: '“Let’s start at Rainbow Falls!” says {name}. Off they go, looking everywhere.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What kind thing should {name} help Twinkle do next: share her apples, or help carry the lanterns?',
      options: [
        {
          icon: '🍎',
          label: 'Share apples',
          line: '{name} and Twinkle share her apples with the hungry goats. Sparkle! And that’s just the beginning.',
        },
        {
          icon: '🏮',
          label: 'Carry lanterns',
          line: '{name} and Twinkle help carry the parade lanterns. Sparkle! And that’s just the beginning.',
        },
      ],
    },
  ],
} satisfies StarterStory;
