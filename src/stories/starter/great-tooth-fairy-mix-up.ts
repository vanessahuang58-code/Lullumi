import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wobbly tooth, {name}!',
  'Under the pillow.',
  'Flutter! A fairy!',
  'The comb? Oops!',
  'Grandpa’s teeth!',
  'Zip? Gone!',
  'The crocodile!',
  'Tiny glasses!',
  'Now she sees!',
  'Coins for Grandpa!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a wobbly tooth. Wiggle, wiggle, POP! It falls out!',
  '{name} puts the tooth under the pillow. The tooth fairy will take it and leave a coin.',
  'In flies Twinkle the tooth fairy. But she can’t see very well tonight. Everything looks blurry!',
  'She is looking for a tooth. But she takes the comb! A comb has teeth too. She leaves a coin for it.',
  'Then she goes to Grandpa’s room. His false teeth are in a glass of water. She takes them too!',
  'Zippers have little teeth. So she takes the teeth from every zipper! Now Grandpa’s pants won’t stay up!',
  'Next she flies to the zoo. She sees a crocodile with lots of teeth. Oh no, Twinkle, not those!',
  '{name} finds something tiny by the window. It’s a pair of glasses! They are Twinkle’s. That’s why she can’t see!',
  'Twinkle puts on her glasses. “Oh my! I took all the wrong teeth!” She gives everything back. Then she takes {name}’s real tooth.',
  'In the morning, {name} has a shiny coin. And Grandpa has coins under his pillow too, for his false teeth!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} has a wobbly tooth. Wiggle, wiggle… POP! It comes out! Lumi the fox and Dream the bunny cheer.',
  'At bedtime, {name} puts the tiny tooth under the pillow and tries very hard to stay awake.',
  'Flutter, flutter! In flies Twinkle, the tooth fairy. But she squints. Everything looks blurry! Where are her glasses?',
  'She grabs the comb from the dresser. “What a lot of teeth!” she says, and leaves a coin. That isn’t right!',
  'Then she flies to Grandpa’s room and takes his false teeth out of the glass! “Lovely teeth!”',
  'Zippers have little teeth too! She takes the teeth of every zipper in the house. Grandpa’s trousers fall down in the morning!',
  'Then she flies to the zoo and tries to take the crocodile’s teeth. The crocodile grins a big, toothy grin!',
  '{name} finds something on the windowsill: tiny, sparkly glasses! Twinkle dropped them. She can’t see!',
  '{name} gives Twinkle her glasses. “Oh my!” she gasps. She gives everything back and takes the real tooth.',
  'In the morning, {name} finds a shiny coin. And Grandpa finds a pile of coins under his pillow, for his teeth!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} has had a wobbly tooth for days. Wiggle, wiggle, wiggle… POP! At dinner, it finally comes out, right into the mashed potatoes. Lumi the fox and Dream the bunny cheer and clap.',
  'At bedtime, {name} puts the tiny tooth under the pillow, in a little box, and tries very, very hard to stay awake to see the tooth fairy. But {name}’s eyes close anyway.',
  'Flutter, flutter! In through the window flies Twinkle, the tooth fairy, with a sparkly bag. But she squints and blinks. Everything looks blurry and fuzzy. “Now where’s that tooth?”',
  'She spots the comb on the dresser. “Oh my! What a lot of teeth!” she says happily. She puts the comb in her bag and leaves a shiny coin beside it.',
  'Then she flutters to Grandpa’s room and spots his false teeth, soaking in a glass. “Such lovely big teeth!” In they go, into her sparkly bag, and she leaves another coin.',
  'Then she takes the teeth of every zipper in the house. Zip, zip, zip! In the morning, Grandpa’s coat won’t close, Dream’s backpack spills, and Grandpa’s trousers fall right down!',
  'Twinkle flies on to the zoo and flutters right up to the crocodile. “Goodness, what a lot of teeth!” The crocodile opens wide and grins an enormous, toothy grin. “Oh, no, you don’t!”',
  'Back home, {name} wakes up and finds something glittering on the windowsill: a pair of teeny, tiny, sparkly glasses. “Twinkle dropped her glasses!” says {name}. “She can’t see properly!”',
  '{name}, Lumi and Dream find Twinkle just in time, at the zoo. {name} hands her the glasses. She puts them on and gasps. “Oh my! A comb! False teeth! Zippers!” She gives everything back and takes the real tooth.',
  'In the morning, {name} finds a shiny coin under the pillow. Grandpa finds a whole pile of coins under his pillow, a thank-you for lending his teeth. “I’ll do that every night!” he laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} has had a wobbly tooth for days and days. Wiggle, wiggle, wiggle… POP! At dinner, it finally comes out, right into the mashed potatoes. Lumi the fox and Dream the bunny cheer and clap. “Your first tooth!”',
  'At bedtime, {name} puts the tiny tooth under the pillow, in a little matchbox, and tries very, very hard to stay awake to see the tooth fairy. But {name}’s eyes get heavier and heavier, and close anyway.',
  'Flutter, flutter! In through the window flies Twinkle, the tooth fairy, carrying a sparkly bag. But she squints and blinks and rubs her eyes. Everything looks blurry and fuzzy. “Now where’s that tooth?” she mutters.',
  'She spots the comb on the dresser. “Oh my! What a lot of teeth!” she says happily. “This child has been very busy!” She pops the comb in her bag and leaves a shiny coin beside where it was.',
  'Then she flutters down the hall to Grandpa’s room and spots his false teeth, soaking in a glass by the bed. “Such lovely big teeth!” In they go, into her sparkly bag, and she leaves another coin.',
  'Then she takes the teeth of every zipper in the whole house. Zip, zip, zip! In the morning, Grandpa’s coat won’t close, Dream’s backpack spills everywhere, and Grandpa’s trousers fall right down at breakfast!',
  'Twinkle flies on to the zoo and flutters right up to the crocodile’s pool. “Goodness gracious, what a lot of teeth!” The crocodile opens wide and grins an enormous, toothy grin. “Oh, no, you don’t,” he says.',
  'Back home, {name} wakes up early and finds something glittering on the windowsill: a pair of teeny, tiny, sparkly glasses. “Twinkle dropped her glasses on the way in!” says {name}. “That’s why she can’t see properly!”',
  '{name}, Lumi and Dream race to the zoo and find Twinkle just in time. {name} hands her the glasses. She puts them on and gasps. “Oh my! A comb! False teeth! Zippers!” She gives everything back and takes the real tooth at last.',
  'In the morning, {name} finds a shiny coin under the pillow. And Grandpa finds a whole pile of coins under his pillow, as a thank-you for lending his teeth. “Well!” he laughs. “I’ll leave them out every night from now on!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} has had a wobbly tooth for days and days, wiggling it with a tongue at every meal. Wiggle, wiggle, wiggle… POP! At dinner, it finally comes out, right into the mashed potatoes. Lumi the fox and Dream the bunny cheer and clap. “Your very first tooth!”',
  'At bedtime, {name} puts the tiny tooth under the pillow, safe in a little matchbox, and tries very, very hard to stay awake to see the tooth fairy. But {name}’s eyes get heavier and heavier, and they close all by themselves.',
  'Flutter, flutter! In through the open window flies Twinkle, the tooth fairy, carrying a sparkly bag over her shoulder. But she squints and blinks and rubs her eyes. Everything looks blurry and fuzzy, like a painting in the rain. “Now where’s that tooth?” she mutters.',
  'She spots the comb on the dresser. “Oh my! What a lot of teeth!” she says happily. “This child has been very busy indeed!” She pops the comb in her bag and leaves a shiny coin right where it was.',
  'Then she flutters down the hall to Grandpa’s room and spots his false teeth, soaking in a glass of water by the bed. “Such lovely big teeth! Very well looked after!” In they go, into her sparkly bag, and she leaves another coin.',
  'Then she takes the teeth of every zipper in the whole house. Zip, zip, zip! In the morning, Grandpa’s coat won’t close, Dream’s backpack spills crayons everywhere, and Grandpa’s trousers fall right down at the breakfast table!',
  'Meanwhile, Twinkle flies on to the zoo and flutters right up to the crocodile’s pool. “Goodness gracious, what a lot of teeth! I’ll need a bigger bag!” The crocodile opens wide and grins an enormous, toothy grin. “Oh, no, you don’t,” he says politely.',
  'Back home, {name} wakes up early and finds something glittering on the windowsill: a pair of teeny, tiny, sparkly glasses, no bigger than a ladybird. “Twinkle dropped her glasses on the way in!” says {name}. “That’s why she can’t see properly!”',
  '{name}, Lumi and Dream race to the zoo and find Twinkle just in time. {name} hands her the glasses. She puts them on, blinks and gasps. “Oh my! A comb! False teeth! Zippers! A crocodile!” She gives everything back, very embarrassed, and takes the real tooth at last.',
  'In the morning, {name} finds a shiny coin under the pillow and a note that says “Thank you!” in tiny writing. And Grandpa finds a whole pile of coins under his pillow, as a thank-you for lending his teeth. “Well!” he laughs. “I’ll leave them out every night from now on!”',
];

export default {
  id: 'great-tooth-fairy-mix-up',
  title: 'The Great Tooth Fairy Mix-Up',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    '{name}’s first tooth falls out! But Twinkle the tooth fairy can’t see very well tonight. She takes the comb, Grandpa’s false teeth and every zipper in the house, and then heads for the crocodile!',
  lesson:
    'When someone keeps getting things wrong, there may be a simple reason; helping them find it fixes everything.',
  artStyle:
    'Twinkly, comic night-time picture-book art in watercolor and glittery gouache with exaggerated details: a cozy bedroom with a matchbox under a pillow, a tiny squinting tooth fairy with a sparkly bag in blurry soft focus, a comb with a coin beside it, Grandpa’s false teeth in a glass being carried off, zippers unzipping themselves, Grandpa’s trousers falling at breakfast, a moonlit zoo with a crocodile grinning an enormous toothy grin at the tiny fairy, teeny sparkly glasses glittering on a windowsill, a pile of coins under Grandpa’s pillow. Night blues and violets, fairy-dust gold, warm bedroom lamplight. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny, magical and clear.',
  scenes: [
    'Dinner: the child’s wobbly tooth popping into the mashed potatoes; Lumi the orange fox and Dream the white bunny cheering.',
    'Bedtime: the child placing a tiny matchbox under the pillow, trying to stay awake.',
    'Twinkle the tooth fairy fluttering in the window, squinting; the room drawn blurry.',
    'Twinkle happily taking a comb from the dresser and leaving a coin.',
    'Twinkle lifting Grandpa’s false teeth from a glass by his bed.',
    'Morning: zippers gone; Grandpa’s coat open, Dream’s backpack spilling, Grandpa’s trousers falling.',
    'A moonlit zoo: Twinkle facing a crocodile grinning an enormous toothy grin.',
    'The child finding teeny sparkly glasses on the windowsill.',
    'The child handing Twinkle her glasses at the zoo; Twinkle gasping and returning everything.',
    'The child with a coin and a tiny note; Grandpa laughing at a pile of coins under his pillow.',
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
      ask: 'How should {name} try to stay awake for the tooth fairy: count stars, or hum a song?',
      options: [
        {
          icon: '⭐',
          label: 'Count stars',
          line: '{name} counts stars out of the window. One, two, three… zzz.',
        },
        {
          icon: '🎵',
          label: 'Hum a song',
          line: '{name} hums a little song. Hmm, hmm, hmm… zzz.',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'What should sleepy {name} do while the fairy flutters about: stay snuggled up, or peek with one eye?',
      options: [
        {
          icon: '😴',
          label: 'Stay snuggled',
          line: '{name} stays snuggled up, snug as a bug. Zzz. The fairy keeps fluttering.',
        },
        {
          icon: '👁️',
          label: 'Peek with one eye',
          line: '{name} peeks with one eye and sees a faint sparkle in the doorway. Then back to sleep.',
        },
      ],
    },
  ],
} satisfies StarterStory;
