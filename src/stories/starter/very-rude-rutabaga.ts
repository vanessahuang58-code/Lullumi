import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am rude.',
  'Me first! Hmph.',
  'Thank you? No.',
  'Bonk! Toes!',
  'Scoot, scoot. Bye!',
  'Just me. Hmph.',
  'Bonk! Hi, {name}.',
  'Good morning? Oh!',
  'Puh… puh… please!',
  'Please. Please. Please.',
  'Thank you!',
  'A polite lump.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am a rutabaga. That’s a big, round vegetable. I am lumpy. And I am rude. That means I’m not nice to people.',
  'I live at a market. When there’s a line, I don’t wait. I roll right to the front!',
  'Farmer Ada rubs me until I shine. Do I say thank you? No!',
  'I roll onto people’s toes. Bonk! I do it on purpose.',
  'The radishes move away from me. The cabbage hides behind a leaf. Nobody wants to sit with me.',
  'So I sit all alone in a box. Hmph. I’m a little bit lonely. Don’t tell anyone.',
  'Then {name} comes to see me. Bonk! I roll on {name}’s toe.',
  '{name} isn’t mad. {name} smiles at me! Nobody ever smiled at me before. I feel warm inside.',
  '“Try to say please,” says {name}. I try. It’s so hard! “Puh-leeze!” Oops. That’s not right.',
  'So I practice. Please. Please. Please. It gets better.',
  'Then I roll to the radishes. “I’m sorry I hurt your toes. Please may I sit here?” They make room for me! “Thank you!” I say.',
  'I am still lumpy. But now I’m nice, and I have friends.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am a rutabaga. Purple on top, yellow underneath, lumpy all over. And I am rude. Very rude. I also can’t fib. Not even a little one.',
  'At the Saturday market on Barley Lane, I roll right past the potatoes to the front of the line.',
  'Farmer Ada polishes me with her apron until I shine. Do I say thank you? Hmph. No.',
  'I roll on toes. On purpose. Bonk! Sorry, toes. Actually, no. Not sorry. Rude, remember?',
  'Nobody wants to share a crate with me. The radishes scoot away. Mrs. Waverley the cabbage says “Pardon me” and hides behind a leaf.',
  'So I sit alone in the corner crate. Lumpy. Rude. A tiny bit lonely. Don’t tell anyone that part.',
  'Then {name} comes to my crate. I roll right onto {name}’s toe. Bonk!',
  'But {name} just smiles. Nobody has ever smiled at me after a bonk. My lumps go warm.',
  '“Want to try a please?” asks {name}. I try. It comes out squashed and grumpy. “Puh-LEEZE.”',
  'So I practice. Please to the onions. Please to the jam jars. Please is a hard word for a lumpy mouth.',
  'Then I roll to the radishes. “Sorry about your toes.” I can’t fib, so they know it’s true. “Please may I sit here?” They scoot over! And I say “Thank you.” Out loud!',
  'I am still lumpy. Still grumpy before lunch. But now I wait my turn. I am a polite lump.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am a rutabaga. Purple on top, yellow underneath, lumpy all over. And I am rude. Very rude. I am not saying that to be cute. I can’t fib, so it is just true.',
  'At the Saturday market on Barley Lane, there is a line for the weighing scale. I don’t wait in it. I roll right past the potatoes to the front.',
  'Farmer Ada polishes me with the corner of her apron until I shine like a plum. Do I say thank you? Hmph. No. I never say thank you.',
  'I roll on toes. On purpose. Bonk! Bonk! Sorry, toes. Actually, no. Not sorry. I am a rude rutabaga, remember? Keep up.',
  'So nobody wants to share a crate with me. The radishes scoot to the far end. Mrs. Waverley the cabbage, who says “Pardon me” even to the wind, holds up one big leaf like a wall.',
  'So I sit alone in the corner crate, next to a sign that says MIND YOUR TOES. Lumpy. Rude. A tiny bit lonely. Don’t tell anyone that part.',
  'Then {name} comes along Barley Lane with a basket. {name} stops at my crate. And what do I do? I roll right onto {name}’s toe. Bonk!',
  'But {name} doesn’t shout. {name} doesn’t scoot. {name} just smiles at me. Nobody has ever smiled at me after a bonk. My lumps go warm and wobbly.',
  '“Want to try a please?” asks {name}. I try. I really do. It comes out squashed and grumpy and sideways. “Puh-LEEZE.” {name} nods. “That’s a start.”',
  'So I practice. Please to the onions. Please to the jam jars. Please to a pigeon. It turns out please is a very hard word for a lumpy mouth.',
  'Then I roll to the radishes, slowly, no bonking. “Sorry about your toes,” I say. I can’t fib, so they know I mean it. “Please may I sit here?” The radishes look at each other. Then they scoot over! And I say “Thank you.” Out loud!',
  'So here is the truth. I am still lumpy. I am still grumpy before lunch. But now I wait my turn at the scale. I am not a rude lump anymore. I am a polite lump.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am a rutabaga. Purple on top, yellow underneath, lumpy all over. And I am rude. Very rude. I am not saying that to be cute, and I am not saying it to be sorry. I can’t fib. I’ve tried. My lumps go red.',
  'At the Saturday market on Barley Lane, there is a long, polite line for the weighing scale. I don’t wait in it. I roll right past the potatoes, the pumpkins and a lady with a baby, straight to the front.',
  'Farmer Ada polishes me with the corner of her flowery apron until I shine like a plum. Do I say thank you? Hmph. No. I never say thank you. Not even on my birthday.',
  'I roll on toes. On purpose. Bonk! Bonk! Big toes, small toes, toes in sandals. Sorry, toes. Actually, no. Not sorry. I am a rude rutabaga, remember? Keep up.',
  'So nobody wants to share a crate with me. The radishes scoot to the far end in a bunch. Mrs. Waverley the cabbage says “Pardon me” very politely and holds up one big leaf like a wall.',
  'So I sit alone in the corner crate, next to a sign Farmer Ada wrote just for me: MIND YOUR TOES. Lumpy. Rude. A tiny bit lonely, if I’m honest. Don’t tell anyone that part.',
  'Then {name} comes along Barley Lane with a basket and a list. {name} stops at my crate and leans in close. And what do I do? I roll right onto {name}’s toe. Bonk!',
  'But {name} doesn’t shout. {name} doesn’t scoot. {name} just smiles, as if bonks happen all the time. Nobody has ever smiled at me after a bonk. My lumps go warm and wobbly.',
  '“Want to try a please?” asks {name}. I try. I really do. It comes out squashed and grumpy and sideways, like a sneeze in a sock. “Puh-LEEZE.” {name} nods. “That’s a start.”',
  'So I practice all morning. Please to the onions. Please to the jam jars. Please to a pigeon, who did not care. It turns out please is a very hard word for a lumpy mouth.',
  'Then I roll to the radishes, slowly, with no bonking at all. “Sorry about your toes,” I say. I can’t fib, so they know I mean it. “Please may I sit here?” The radishes look at each other. Then they scoot over! And I say “Thank you.” Out loud! In public!',
  'So here is the truth. I am still lumpy. I am still grumpy before lunch. But now I wait my turn at the scale, and the radishes save me a spot. I am not a rude lump anymore. I am a polite lump.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'I am a rutabaga. Purple on top, yellow underneath, lumpy all over, like a potato that tried too hard. And I am rude. Very rude. I am not saying that to be cute, and I am not saying it to be sorry. I can’t fib. I’ve tried. My lumps go red.',
  'At the Saturday market on Barley Lane, there is a long, polite line for the weighing scale. I don’t wait in it. I roll right past the potatoes, the pumpkins, a man with a cello and a lady with a baby, straight to the front.',
  'Farmer Ada polishes me with the corner of her flowery apron until I shine like a plum. Do I say thank you? Hmph. No. I never say thank you. Not on Saturdays, not on birthdays, not even when it rains and she covers me first.',
  'I roll on toes. On purpose. Bonk! Bonk! Big toes, small toes, toes in sandals, toes in fuzzy socks. Sorry, toes. Actually, no. Not sorry. I am a rude rutabaga, remember? Keep up.',
  'So nobody wants to share a crate with me. The radishes scoot to the far end in a nervous red bunch. Mrs. Waverley the cabbage says “Pardon me,” which she says even to the wind, and holds up one big leaf like a wall.',
  'So I sit alone in the corner crate, next to a sign Farmer Ada wrote just for me in wobbly chalk: MIND YOUR TOES. Lumpy. Rude. A tiny bit lonely, if I’m being honest. Don’t tell anyone that part.',
  'Then {name} comes along Barley Lane with a woven basket and a shopping list. {name} stops at my crate and leans in close to look at me. And what do I do? Of course. I roll right onto {name}’s toe. Bonk!',
  'But {name} doesn’t shout. {name} doesn’t scoot away. {name} just smiles, as if bonks happen all the time. Nobody has ever smiled at me after a bonk. Not once. My lumps go warm and wobbly, and I don’t know where to look.',
  '“Want to try a please?” asks {name}. I try. I really do. It comes out squashed and grumpy and sideways, like a sneeze in a sock. “Puh-LEEZE.” {name} nods, as if that was a perfectly good first try. “That’s a start.”',
  'So I practice all morning. Please to the onions. Please to the jam jars. Please to a pigeon, who did not care one bit. It turns out please is a very hard word for a lumpy mouth. My lumps get tired. I keep going.',
  'Then I roll to the radishes, slowly, carefully, with no bonking at all. “Sorry about your toes,” I say. I can’t fib, so they know I mean it. “Please may I sit here?” The radishes look at each other. Then they scoot over and make room! And I say “Thank you.” Out loud! In public! Mrs. Waverley drops her leaf in surprise.',
  'So here is the truth, because I am still honest. I am still lumpy. I am still grumpy before lunch. But now I wait my turn at the scale, and the radishes save me a spot. I am not a rude lump anymore. I am a polite lump. Thank you for asking.',
];

export default {
  id: 'very-rude-rutabaga',
  title: 'I Am a Very Rude Rutabaga',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'silly-food'],
  blurb:
    'A lumpy rutabaga at the Saturday market admits it is rude: it cuts in line and rolls on toes. Then {name} smiles at it anyway, and it starts practicing the hardest word there is.',
  lesson: 'Being polite takes practice, and a little kindness helps you start.',
  artStyle:
    'Chunky hand-pulled linocut prints with visible ink texture and slightly off-register color, in plum purple, mustard yellow, moss green, brick red and cream paper. A busy little outdoor farmers market on a cobbled lane: striped awnings, wooden crates, a chalkboard sign that says MIND YOUR TOES, a big brass weighing scale. The rutabaga is a round, very lumpy root, purple on top and yellow below, with tiny stubby arms, thick frowning eyebrows and a scraggly leaf tuft like messy hair; by the end its eyebrows soften. Farmer Ada wears a flowery apron and rolled sleeves; the radishes are a nervous red bunch with little leaf hair; Mrs. Waverley is a big, dignified green cabbage. Funny, warm, nothing scary.',
  scenes: [
    'A lumpy rutabaga with grumpy eyebrows, arms crossed, facing the reader.',
    'The rutabaga rolling past a line of potatoes and pumpkins to the scale.',
    'Farmer Ada polishing the rutabaga with her apron; the rutabaga says hmph.',
    'The rutabaga rolling onto a row of toes in sandals. Bonk!',
    'Radishes scooting away; Mrs. Waverley the cabbage hiding behind a big leaf.',
    'The rutabaga alone in a corner crate under a MIND YOUR TOES sign.',
    '{name} with a basket, the rutabaga rolling onto one toe.',
    '{name} smiling down; the rutabaga blushing, lumps glowing warm.',
    'The rutabaga straining to say please, the word coming out wobbly.',
    'The rutabaga practicing please to onions, jam jars and a bored pigeon.',
    'The radishes scooting over to make room; the cabbage dropping her leaf.',
    'The rutabaga waiting politely in line with the radishes, eyebrows soft.',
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
      ask: 'What should {name} say to the rude rutabaga after the bonk: “Good morning!” or “Hello, lumpy!”?',
      options: [
        {
          icon: '🌞',
          label: 'Good morning!',
          line: '“Good morning!” says {name}, rubbing one toe.',
        },
        {
          icon: '👋',
          label: 'Hello, lumpy!',
          line: '“Hello, lumpy!” says {name}, rubbing one toe.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help the rutabaga practice: a tiny whisper please, or a great big PLEASE?',
      options: [
        {
          icon: '🤫',
          label: 'A whisper please',
          line: '{name} and I try a whisper “please.” It squeaks.',
        },
        {
          icon: '📣',
          label: 'A great big PLEASE',
          line: '{name} and I try a great big “PLEASE!” It squeaks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
