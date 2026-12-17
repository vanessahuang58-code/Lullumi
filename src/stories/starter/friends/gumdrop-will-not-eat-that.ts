import type { PageTexts, StarterStory } from '../types';

// Told entirely in dialogue, like a comic strip: every friend offers Gumdrop
// a dish, Gumdrop says no, and the reason turns out to be a good one.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Gumdrop: “I will not eat that.”',
  'Lumi: “A party!” Gumdrop: “Leaves.”',
  '{name}: “Leaves?” Gumdrop: “Yes!”',
  'Dream: “Cake?” Gumdrop: “No.”',
  'Cheddar: “Cheese?” Gumdrop: “No.”',
  'Pebble: “Fish?” Gumdrop: “NO.”',
  'Barnaby: “Honey?” Gumdrop: “No.”',
  'Dream: “Why not?” Gumdrop: “…”',
  '{name}: “Why, Gumdrop?”',
  'Gumdrop: “Koalas eat leaves.” All: “Oh!”',
  'All: “Sorry, Gumdrop.”',
  '{name}: “Eat together!”',
  'Storm: “New leaves!” Gumdrop: “Gasp!”',
  'Gumdrop: “One bite.” Munch.',
  'Gumdrop: “…Fine.” All: “HOORAY!”',
  '{name}: “See you tomorrow!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Gumdrop: “Hello. I’m Gumdrop. I will not eat that.” Lumi: “Eat what?” Gumdrop: “Anything.”',
  'Lumi: “It’s the party! Everyone brings food!” Gumdrop: “I brought leaves.”',
  '{name}: “Hi, Gumdrop! What’s in your bowl?” Gumdrop: “Leaves. Want one?”',
  'Dream: “Try my carrot cake!” Gumdrop: “No, thank you.”',
  'Cheddar: “Cheese? Moon cheese?” Gumdrop: “No, thank you.”',
  'Pebble: “Fish soup!” Gumdrop: “Absolutely not.”',
  'Barnaby: “Honey?” Gumdrop: “No.” Barnaby: “More for me.”',
  'Dream: “Why won’t you try anything?” Gumdrop: “I’m not being rude…”',
  '{name}: “Gumdrop, why only leaves?”',
  'Gumdrop: “Koalas eat eucalyptus leaves. Other food hurts my tummy.” All: “Oh.”',
  'Dream: “Sorry I kept asking.” Gumdrop: “That’s okay. I only eat leaves from MY tree.”',
  '{name}: “Let’s all eat our favorites, together!” Lumi: “A favorites feast!”',
  'Storm: “I brought new eucalyptus leaves!” Gumdrop: “From another tree?”',
  'Gumdrop: “One tiny bite.” Munch, munch. All: “Well?”',
  'Gumdrop: “It’s… fine.” All: “HOORAY!” Gumdrop: “Please stop cheering.”',
  '{name}: “Same time tomorrow?” Gumdrop: “Yes. I’ll bring leaves.” All: “Of course.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Gumdrop: “Hello. I’m Gumdrop. I’m a koala. Before we start, I have one thing to say.” Lumi: “What?” Gumdrop: “I will not eat that.” Lumi: “Eat what?” Gumdrop: “Whatever it is.”',
  'Lumi: “But it’s the Lantern Meadow Party! Everybody brings food to share!” Gumdrop: “I brought leaves.” Lumi: “Just leaves?” Gumdrop: “Eucalyptus leaves. The best leaves.”',
  '{name}: “Hi, Gumdrop! What’s in your bowl?” Gumdrop: “Leaves. Would you like one?”',
  'Dream: “Gumdrop! Try my carrot cake!” Gumdrop: “No, thank you.” Dream: “It has a carrot on top.” Gumdrop: “I see the carrot. No, thank you.”',
  'Cheddar: “Cheese?” Gumdrop: “No.” Cheddar: “Blue cheese? Holey cheese? Cheese shaped like the moon?” Gumdrop: “No, no, and that’s very clever, but no.”',
  'Pebble: “Fish soup!” Gumdrop: “Absolutely not.” Pebble: “But it’s got a fish in it!” Gumdrop: “That is the problem.”',
  'Barnaby: “Honey…?” Gumdrop: “No.” Barnaby: “Okay.” Slurp. Barnaby: “More for me.”',
  'Dream: “Why won’t you try anything?” Cheddar: “It’s a bit rude.” Pebble: “It’s a party!” Gumdrop, very quietly: “I’m not trying to be rude.”',
  '{name}: “Gumdrop, why do you only eat leaves?”',
  'Gumdrop: “Koalas eat eucalyptus leaves, and almost nothing else. Our tummies are made for them. Other food makes my tummy hurt.” Everyone: “Ohhh.”',
  'Dream: “I’m sorry I kept asking.” Cheddar: “Me too. Even about the moon cheese.” Gumdrop: “That’s all right. Also, I’m a little bit picky. Even about leaves. I only eat the ones from MY tree.”',
  '{name}: “What if we all eat together anyway? Everybody with their favorite thing?” Lumi: “A favorites feast!” Gumdrop: “I like that idea.”',
  'Storm: “Wait for me! I brought eucalyptus leaves! From the other side of the hill!” Gumdrop: “Those are… not from my tree.” Storm: “Want to try one?” Everyone holds their breath.',
  'Gumdrop: “One. Tiny. Bite.” Munch. Munch. Munch. Everyone: “…Well?” Gumdrop: “It’s…” Everyone: “Yes?”',
  'Gumdrop: “…fine.” Everyone: “HOORAY! Gumdrop tried something new!” Gumdrop: “Please stop cheering. It was only a leaf.” (Gumdrop is smiling.)',
  'Gumdrop: “Thank you for the party, {name}. Same time tomorrow?” {name}: “Yes! What will you bring?” Gumdrop: “Leaves.” Everyone: “Of course.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Gumdrop: “Hello. I’m Gumdrop. I’m a koala. Before we start this story, I have one thing to say.” Lumi: “What is it?” Gumdrop: “I will not eat that.” Lumi: “Eat what?” Gumdrop: “Whatever it is.”',
  'Lumi: “But it’s the Lantern Meadow Party! Everybody brings food to share with everybody!” Gumdrop: “I brought leaves.” Lumi: “Just leaves?” Gumdrop: “Eucalyptus leaves. The very best leaves.”',
  '{name}: “Hi, Gumdrop! What’s in your bowl?” Gumdrop: “Leaves. Would you like to try one?”',
  'Dream: “Gumdrop! Try my carrot cake! I made it myself!” Gumdrop: “No, thank you.” Dream: “It has a carrot on top.” Gumdrop: “I can see the carrot. No, thank you.”',
  'Cheddar: “Cheese?” Gumdrop: “No.” Cheddar: “Blue cheese? Holey cheese? Cheese shaped like the moon?” Gumdrop: “No, no, and that is very clever, but no.”',
  'Pebble: “Fish soup! My famous fish soup!” Gumdrop: “Absolutely not.” Pebble: “But it’s got a whole fish in it!” Gumdrop: “Yes. That is the problem.”',
  'Barnaby: “Honey…?” Gumdrop: “No, thank you.” Barnaby: “Okay.” Slurp. Slurp. Barnaby: “More for me, then.”',
  'Dream: “Why won’t you try anything?” Cheddar: “It’s a bit rude, Gumdrop.” Pebble: “It’s a party!” Gumdrop, very quietly: “I’m not trying to be rude. Honestly.”',
  '{name}: “Gumdrop, can I ask you something? Why do you only eat leaves?”',
  'Gumdrop: “Koalas eat eucalyptus leaves, and almost nothing else. Our tummies are made just for them. Other food makes my tummy hurt.” Everyone: “Ohhh.”',
  'Dream: “I’m sorry I kept asking.” Cheddar: “Me too. Even about the moon cheese.” Gumdrop: “That’s all right. Also, I’m a little bit picky. Even about leaves. I only eat the ones from MY tree.”',
  '{name}: “What if we all eat together anyway? Everybody with their own favorite thing?” Lumi: “A favorites feast!” Gumdrop: “I like that idea very much.”',
  'Storm: “Wait for me! I brought eucalyptus leaves! From the other side of the hill!” Gumdrop: “Those are… not from my tree.” Storm: “Want to try just one?” Everyone holds their breath.',
  'Gumdrop: “One. Tiny. Bite.” Munch. Munch. Munch. Everyone: “…Well?” Gumdrop: “It’s…” Everyone: “Yes? YES?”',
  'Gumdrop: “…fine.” Everyone: “HOORAY! Gumdrop tried something new!” Gumdrop: “Please stop cheering. It was only a leaf.” (But Gumdrop is smiling, just a little.)',
  'Gumdrop: “Thank you for the party, {name}. Same time tomorrow?” {name}: “Yes! What will you bring?” Gumdrop: “Leaves.” Everyone: “Of course.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Gumdrop: “Hello. I’m Gumdrop. I’m a koala. Before we start this story, I have one important thing to say.” Lumi: “What is it?” Gumdrop: “I will not eat that.” Lumi: “Eat what?” Gumdrop: “Whatever it is. Whatever anybody offers.”',
  'Lumi: “But it’s the Lantern Meadow Party! Everybody brings a special dish to share with everybody else!” Gumdrop: “I brought leaves.” Lumi: “Just leaves?” Gumdrop: “Eucalyptus leaves. The very best leaves in the world.”',
  '{name}: “Hi, Gumdrop! What’s in your bowl?” Gumdrop: “Leaves. Would you like to try one? They’re very good.”',
  'Dream: “Gumdrop! Try my carrot cake! I made it myself, all morning!” Gumdrop: “No, thank you.” Dream: “It has a carrot on top.” Gumdrop: “I can see the carrot. It’s a lovely carrot. No, thank you.”',
  'Cheddar: “Cheese?” Gumdrop: “No.” Cheddar: “Blue cheese? Holey cheese? Cheese shaped exactly like the moon?” Gumdrop: “No, no, and that is very clever, Cheddar, but no.”',
  'Pebble: “Fish soup! My famous fish soup!” Gumdrop: “Absolutely not.” Pebble: “But it’s got a whole fish in it! Look, it’s waving!” Gumdrop: “Yes. That is exactly the problem.”',
  'Barnaby: “Honey…?” Gumdrop: “No, thank you, Barnaby.” Barnaby: “Okay.” Slurp. Slurp. Slurp. Barnaby: “More for me, then.”',
  'Dream: “Why won’t you try anything?” Cheddar: “It’s a bit rude, Gumdrop.” Pebble: “It’s a party! You’re supposed to try things!” Gumdrop, very quietly: “I’m not trying to be rude. Honestly, I’m not.”',
  '{name}: “Gumdrop, can I ask you something? Why do you only eat leaves?”',
  'Gumdrop: “Koalas eat eucalyptus leaves, and almost nothing else. Our tummies are made just for them, nothing else. Other food makes my tummy hurt.” Everyone: “Ohhh.”',
  'Dream: “I’m sorry I kept asking.” Cheddar: “Me too. Even about the moon cheese.” Gumdrop: “That’s all right. Also, I’ll be honest, I’m a little bit picky. Even about leaves. I only eat the ones from MY tree.”',
  '{name}: “What if we all eat together anyway? Everybody with their very own favorite thing, side by side?” Lumi: “A favorites feast!” Gumdrop: “I like that idea very much indeed.”',
  'Storm: “Wait for me! I brought eucalyptus leaves! From the other side of the hill!” Gumdrop: “Those are… not from my tree.” Storm: “Want to try just one? Only if you want.” Everyone holds their breath.',
  'Gumdrop: “One. Tiny. Bite.” Munch. Munch. Munch. Everyone, leaning in: “…Well?” Gumdrop: “It’s…” Everyone: “Yes? YES?”',
  'Gumdrop: “…fine.” Everyone: “HOORAY! Gumdrop tried something new!” Gumdrop: “Please stop cheering. It was only a leaf. A slightly different leaf.” (But Gumdrop is smiling, just a little.)',
  'Gumdrop: “Thank you for the party, {name}. Same time tomorrow?” {name}: “Yes! What will you bring?” Gumdrop: “Leaves.” Everyone: “Of course.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Gumdrop: “Hello. I’m Gumdrop. I’m a koala. Before we start this story, I have one important thing to say, so that nobody is surprised later.” Lumi: “What is it?” Gumdrop: “I will not eat that.” Lumi: “Eat what?” Gumdrop: “Whatever it is. Whatever anybody offers.”',
  'Lumi: “But it’s the Lantern Meadow Party! Everybody brings a special dish to share with everybody else!” Gumdrop: “I brought leaves.” Lumi: “Just leaves?” Gumdrop: “Eucalyptus leaves. The very best leaves in the whole world.”',
  '{name}: “Hi, Gumdrop! What’s in your bowl?” Gumdrop: “Leaves. Would you like to try one? They’re very good. A bit minty.”',
  'Dream: “Gumdrop! Try my carrot cake! I made it myself, all morning long!” Gumdrop: “No, thank you.” Dream: “It has a carrot on top.” Gumdrop: “I can see the carrot. It’s a lovely carrot. No, thank you.”',
  'Cheddar: “Cheese?” Gumdrop: “No.” Cheddar: “Blue cheese? Holey cheese? Cheese shaped exactly like the moon, with craters?” Gumdrop: “No, no, and that is very clever, Cheddar, but no.”',
  'Pebble: “Fish soup! My famous fish soup!” Gumdrop: “Absolutely not.” Pebble: “But it’s got a whole fish in it! Look, it’s waving at you!” Gumdrop: “Yes. That is exactly the problem.”',
  'Barnaby: “Honey…?” Gumdrop: “No, thank you, Barnaby.” Barnaby: “Okay.” Slurp. Slurp. Slurp. Barnaby: “More for me, then. That’s fine. That’s very fine.”',
  'Dream: “Why won’t you try anything?” Cheddar: “It’s a bit rude, Gumdrop.” Pebble: “It’s a party! You’re supposed to try things at parties!” Gumdrop, very quietly: “I’m not trying to be rude. Honestly, I’m not.”',
  '{name}: “Gumdrop, can I ask you something? Why do you only eat leaves? Is there a reason?”',
  'Gumdrop: “Koalas eat eucalyptus leaves, and almost nothing else. Our tummies are made just for them, and nothing else. Other food makes my tummy hurt. A lot.” Everyone: “Ohhh.”',
  'Dream: “I’m sorry I kept asking.” Cheddar: “Me too. Even about the moon cheese.” Gumdrop: “That’s all right. Also, I’ll be honest, I’m a little bit picky. Even about leaves. I only eat the ones from MY tree.”',
  '{name}: “What if we all eat together anyway? Everybody with their very own favorite thing, side by side, at one big table?” Lumi: “A favorites feast!” Gumdrop: “I like that idea very much indeed.”',
  'Storm: “Wait for me! I brought eucalyptus leaves! From the other side of the hill!” Gumdrop: “Those are… not from my tree.” Storm: “Want to try just one? Only if you want to.” Everyone holds their breath.',
  'Gumdrop: “One. Tiny. Bite.” Munch. Munch. Munch. Munch. Everyone, leaning in closer: “…Well?” Gumdrop: “It’s…” Everyone: “Yes? YES?”',
  'Gumdrop: “…fine.” Everyone: “HOORAY! Gumdrop tried something new!” Gumdrop: “Please stop cheering. It was only a leaf. A slightly different leaf.” (But Gumdrop is smiling, just a little bit, around the edges.)',
  'Gumdrop: “Thank you for the party, {name}. Same time tomorrow?” {name}: “Yes! What will you bring?” Gumdrop: “Leaves.” Everyone: “Of course.”',
];

export default {
  id: 'gumdrop-will-not-eat-that',
  title: 'Gumdrop Will Not Eat That',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'At the Lantern Meadow Party, everyone offers Gumdrop the koala their dish, and Gumdrop says no to all of it. Told all in speech bubbles, until {name} asks the question nobody else thought to ask.',
  lesson:
    'Some people can’t eat certain foods, and asking “why?” kindly helps us include everyone.',
  artStyle:
    'Bright comic-strip picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode): panels with speech bubbles, no narration boxes. Gumdrop is a small, fluffy grey koala with a big dark nose, very expressive eyebrows and a wooden bowl of eucalyptus leaves he holds close. A long party table in Lantern Meadow with dishes: carrot cake with a carrot on top, moon-shaped cheese, fish soup with a fish waving out of it, a honey pot. Friends: Lumi (a small fox), Dream (a white bunny), Cheddar (a tiny mouse), Pebble (a brown otter), Barnaby (a big bear in a striped nightcap), Storm (a grey wolf pup).',
  scenes: [
    'Gumdrop facing the reader, paw up: “I will not eat that.”',
    'Lumi showing the party table; Gumdrop holding his bowl of leaves.',
    'The child peeking into Gumdrop’s bowl.',
    'Dream offering carrot cake; Gumdrop shaking his head.',
    'Cheddar offering three cheeses, one shaped like the moon.',
    'Pebble’s fish soup with a fish waving; Gumdrop gasping.',
    'Barnaby happily slurping the honey himself.',
    'Friends frowning; Gumdrop small and quiet.',
    'The child asking Gumdrop why.',
    'A thought bubble showing a koala tummy and eucalyptus leaves; everyone saying “Ohhh.”',
    'Friends saying sorry; Gumdrop pointing to his tree.',
    'Everyone at one table, each with a favorite dish.',
    'Storm running in with new leaves; Gumdrop’s eyebrows up.',
    'Everyone leaning in as Gumdrop takes one bite.',
    'Everyone cheering; Gumdrop pretending not to smile.',
    'Gumdrop waving goodbye with his bowl.',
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
      ask: 'Gumdrop offers {name} a leaf. What should {name} do: take a tiny nibble, or just sniff it?',
      options: [
        {
          icon: '🌿',
          label: 'A tiny nibble',
          line: '{name}: (nibble) “Hmm. Very… leafy.” Gumdrop: “Isn’t it wonderful?”',
        },
        {
          icon: '👃',
          label: 'Just sniff it',
          line: '{name}: (sniff) “It smells minty!” Gumdrop: “Isn’t it wonderful?”',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What favorite should {name} bring to the feast: noodles, or a big sandwich?',
      options: [
        {
          icon: '🍜',
          label: 'Noodles',
          line: '{name}: “Noodles! My favorite!” Gumdrop: “Very slurpy. I approve.”',
        },
        {
          icon: '🥪',
          label: 'A big sandwich',
          line: '{name}: “A big sandwich! My favorite!” Gumdrop: “Very tall. I approve.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
