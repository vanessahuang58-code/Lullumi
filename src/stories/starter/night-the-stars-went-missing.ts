import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dark sky, {name}!',
  'No stars at all.',
  'Golden dust!',
  'Up, up we go.',
  'A big cave.',
  'A sleepy dragon!',
  'Scared dragon.',
  'Hic! Hiccups!',
  'Hello, Pudding.',
  'A silly joke.',
  'Tickle, tickle.',
  'Big breath in…',
  'AH-CHOO!',
  'Stars everywhere!',
  'A new friend!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'One night, {name} looks out the window. Oh no! The sky is all dark. Where did the stars go?',
  'There are no stars at all. Even the moon isn’t bright. Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup come to help.',
  '{name} sees some gold dust by the window. It makes a path that goes up into the sky. “Let’s see where it goes!”',
  'Up, up, up they go. They follow the gold dust past the planets. But the planets are dark, too.',
  'The gold dust goes into a big cave. The cave is inside a cloud! They go in very quietly.',
  'A very big dragon is asleep in the cave. A light is glowing in its tummy. It’s a star! It’s the star that lights up all the others!',
  'The dragon wakes up and sees them. It’s scared! It hides behind its wings. “Please don’t be mad at me!”',
  'Dream hops up to the dragon slowly. “We won’t hurt you,” she says. Then the dragon goes HIC! It has the hiccups!',
  '“My name is Pudding,” says the dragon. “I yawned, and a star flew into my mouth! Now I have the hiccups, and the star won’t come out.”',
  '“We’ll help you!” says {name}. First, Lumi tells a funny joke. Pudding laughs and laughs. HIC! But the star doesn’t come out.',
  'Next, Nova tickles Pudding’s nose with her soft tail. Pudding’s nose starts to move. HIC! But the star still doesn’t come out.',
  '{name} has an idea. “Let’s make Pudding sneeze! A big sneeze will blow the star out. Take a very big breath, Pudding!”',
  'Lumi tells the joke. Nova tickles Pudding’s nose. Pudding breathes in and in and in. AH… AH… AH-CHOO!',
  'Out flies the star! It goes way up high. Then it breaks into lots and lots of little stars, all over the sky.',
  'Now the sky is bright again. The moon is bright, too. Pudding’s hiccups are gone. And now Pudding has lots of new friends!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'One evening, {name} looks out of the window and gasps. The whole sky has gone dark!',
  'There are no stars at all. The planets have stopped glowing, and even the moon has lost its sparkle. Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup hurry over.',
  'Then {name} spots something on the windowsill: a faint trail of golden dust, twinkling softly, leading up into the sky.',
  'Up they go, following the golden dust higher and higher, past grey, sleepy planets that have forgotten how to shine.',
  'The trail gets brighter and brighter. It leads to a cave inside a giant, swirly cloud of stardust.',
  'Inside, curled up like a cat, is a huge purple space dragon. And glowing in its round tummy is the galaxy’s brightest star! It’s the star that lights all the others, like one candle lighting many more.',
  'The dragon opens one eye and sees the visitors. It squeaks and hides its face behind its wings, trembling. “Please don’t be cross!”',
  'Dream hops forward very slowly and gently. “We won’t hurt you,” she whispers. Then she hears it. HIC! The dragon has the hiccups!',
  '“I’m Pudding,” sniffs the dragon. “I yawned, and the star floated right in. Now I can’t stop hiccuping, and it won’t come out!”',
  '“Let’s help,” says {name}. First, Lumi tells the silliest joke in the galaxy. Pudding giggles and giggles. HIC! The star wobbles, but stays.',
  'Next, Nova tickles Pudding’s nose with the tip of her fluffy tail. Pudding’s nose twitches and wiggles… HIC! Still stuck.',
  '{name} has an idea. “Let’s do it all together!” Luna stands tall. “Take one enormous breath, Pudding. Like this.”',
  'Lumi giggles, Nova tickles, and Pudding breathes in, and in, and IN, until… AH… AH… AH-CHOO! What a sneeze!',
  'Out flies the missing star! It zooms up high and bursts into thousands of tiny lights all across the sky.',
  'The planets glow, the moon sparkles, and the galaxy shines brighter than ever. Pudding’s hiccups are gone, and the friends have a brand-new friend.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'One evening, just before bedtime, {name} looks out of the window and gasps. The whole sky has gone dark, as if someone has switched off the night!',
  'There are no stars at all. The planets have stopped glowing, and even the moon has lost its sparkle. Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup come hurrying over. Lumi’s glowing tail is the only light around.',
  'Then {name} spots something on the windowsill: a faint trail of golden dust, twinkling softly, leading out of the window and up into the sky.',
  'Up they go, following the golden dust higher and higher, past grey, sleepy planets that have forgotten how to shine. Saturn’s rings look like old string.',
  'The trail gets brighter and brighter. At last it leads to a cave hidden inside a giant, swirly cloud of purple stardust.',
  'Inside, curled up like a sleeping cat, is a huge purple space dragon with starry freckles. And glowing right in the middle of its round tummy is the galaxy’s brightest star!',
  'The dragon opens one big eye and sees the visitors. It squeaks, covers its face with its wings and starts to tremble. “Please don’t be cross with me!”',
  'Luna and Nova stay back, so they don’t frighten it. Dream hops forward very slowly and gently. “We won’t hurt you,” she whispers. Then she hears it. HIC! The dragon has the hiccups!',
  '“I’m Pudding,” sniffs the dragon. “I was yawning a big yawn, and the star floated right in. Now I can’t stop hiccuping, and it just won’t come out!”',
  '“We’ll help you,” says {name}. First, Lumi tells the silliest joke in the whole galaxy. Pudding giggles and giggles. HIC! The star wobbles in Pudding’s tummy, but stays put.',
  'Next, Nova tiptoes up and tickles Pudding’s nose with the very tip of her fluffy tail. Pudding’s nose twitches and wiggles and crinkles… HIC! Still stuck.',
  '{name} thinks hard, then smiles. “Let’s do it all together!” Luna stands tall and calm. “Take one enormous breath, Pudding. Slowly. Like this.”',
  'So Lumi giggles, Nova tickles, and Pudding breathes in, and in, and IN, until… AH… AH… AH-CHOOOOO! It is the biggest sneeze the galaxy has ever heard!',
  'Out flies the missing star! It zooms up, up, up, and bursts into thousands and thousands of tiny lights, scattering across the whole dark sky.',
  'The planets glow, the moon sparkles, and the galaxy shines brighter than ever before. Pudding’s hiccups are gone, and the friends fly home with a brand-new friend.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'One evening, just before bedtime, {name} looks out of the window and gasps. The whole sky has gone completely dark, as if someone has reached up and switched off the night!',
  'There are no stars at all. The planets have stopped glowing, and even the moon has lost its silvery sparkle. Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup come hurrying over. Lumi’s glowing tail is the only light for miles.',
  'Then {name} spots something on the windowsill: a faint trail of golden dust, twinkling softly, drifting out of the window and leading up, up into the sky.',
  'Up they go, following the golden dust higher and higher, past grey, sleepy planets that have forgotten how to shine. Saturn’s rings droop like old string, and Mars looks pale and tired.',
  'The trail gets brighter and brighter, until it sparkles like glitter. At last it leads to a cave hidden deep inside a giant, swirly cloud of purple stardust.',
  'Inside, curled up like a sleeping cat, is a huge purple space dragon covered in starry freckles. And glowing right in the middle of its big round tummy is the galaxy’s brightest star!',
  'The dragon opens one enormous eye and sees the visitors. It gives a tiny squeak, covers its face with its wings and starts to tremble from horns to tail. “Please don’t be cross with me!”',
  'Luna and Nova stay back, so they don’t frighten it. Dream hops forward very slowly, very gently. “We won’t hurt you,” she whispers. “We just want to help.” Then she hears it. HIC! The dragon has the hiccups!',
  '“I’m Pudding,” sniffs the dragon. “I was yawning the biggest yawn, and the star floated right in. Now I can’t stop hiccuping, and every time I try, it just won’t come out!”',
  '“We’ll help you,” says {name}. First, Lumi tells the silliest joke in the whole galaxy, about a comet who forgot its tail. Pudding giggles and giggles. HIC! The star wobbles in Pudding’s tummy, but stays put.',
  'Next, Nova tiptoes up and tickles Pudding’s nose with the very tip of her fluffy tail. Pudding’s nose twitches and wiggles and crinkles up… HIC! Still stuck.',
  '{name} thinks very hard, then smiles. “One thing alone isn’t enough. Let’s do it all together!” Luna stands tall and calm. “Take one enormous breath, Pudding. Slowly. Like this.”',
  'So Lumi giggles, Nova tickles, and Pudding breathes in, and in, and IN, wings spreading wide, until… AH… AH… AH-CHOOOOO! It is the biggest sneeze the galaxy has ever heard!',
  'Out flies the missing star! It zooms up, up, up, spinning like a firework, and bursts into thousands and thousands of tiny lights that scatter across the whole dark sky.',
  'The planets glow, the moon sparkles, and the galaxy shines brighter than ever before. Pudding’s hiccups are gone for good, and the friends fly home on the back of their brand-new friend.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'One evening, just before bedtime, {name} looks out of the window and gasps. The whole sky has gone completely dark, as if someone has reached up and switched off the night like a lamp.',
  'There are no stars at all. The planets have stopped glowing, and even the moon has lost its silvery sparkle. Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup come hurrying over, worried. Lumi’s glowing tail is the only light for miles.',
  'Then {name} spots something on the windowsill: a faint trail of golden dust, twinkling softly, drifting out of the window and leading up, up, up into the sky like a path made of glitter.',
  'Up they go, following the golden dust higher and higher, past grey, sleepy planets that have forgotten how to shine. Saturn’s rings droop like old string, Mars looks pale and tired, and Jupiter’s stripes have faded to grey.',
  'The trail gets brighter and brighter, until it sparkles like spilled glitter. At last it leads to a cave hidden deep inside a giant, swirly cloud of purple stardust, humming softly.',
  'Inside, curled up like an enormous sleeping cat, is a huge purple space dragon covered in starry freckles. And glowing right in the middle of its big round tummy, like a lantern behind a curtain, is the galaxy’s brightest star!',
  'The dragon opens one enormous eye and sees the visitors. It gives a tiny squeak, much too small for such a big dragon, covers its face with its wings and starts to tremble from horns to tail. “Please don’t be cross with me!”',
  'Luna and Nova stay back, so they don’t frighten it. Dream hops forward very slowly, very gently, with her ears down. “We won’t hurt you,” she whispers. “We just want to help.” Then she hears it. HIC! The dragon has the hiccups!',
  '“I’m Pudding,” sniffs the dragon. “I was yawning the biggest yawn of my life, and the star floated right in. Now I can’t stop hiccuping, and every time I try to cough it out, it just won’t budge!”',
  '“We’ll help you,” says {name}. First, Lumi tells the silliest joke in the whole galaxy, about a comet who forgot its own tail. Pudding giggles and giggles until the cave shakes. HIC! The star wobbles in Pudding’s tummy, but stays put.',
  'Next, Nova tiptoes up and tickles Pudding’s nose with the very tip of her fluffy tail, round and round. Pudding’s nose twitches and wiggles and crinkles up like a raisin… HIC! Still stuck.',
  '{name} thinks very hard, then smiles. “One thing on its own isn’t enough. Let’s do them all together!” Luna stands tall and calm. “Take one enormous breath, Pudding. Slowly, all the way down to your toes. Like this.”',
  'So Lumi giggles, Nova tickles, and Pudding breathes in, and in, and IN, wings spreading wide, cheeks puffing out, until… AH… AH… AH-CHOOOOO! It is the biggest sneeze the galaxy has ever heard!',
  'Out flies the missing star! It zooms up, up, up, spinning like a firework, and bursts into thousands and thousands of tiny lights that scatter across the whole dark sky, filling every empty space.',
  'The planets glow, the moon sparkles, and the galaxy shines brighter than ever before. Pudding’s hiccups are gone for good, and the friends fly home on the back of their brand-new friend, waving to every star they pass.',
];

export default {
  id: 'night-the-stars-went-missing',
  title: 'The Night the Stars Went Missing',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'The whole galaxy goes dark, and a trail of golden dust leads {name} and the friends to a shy space dragon with the brightest star stuck inside, and the worst hiccups in the universe.',
  lesson:
    'Being gentle and kind, and working together, can solve problems that look too big and too scary at first.',
  artStyle:
    'Glowing galaxy picture-book art in soft watercolour and gouache with sparkly gold accents: a sky gone dark and grey, a twinkling trail of golden dust, faded sleepy planets with droopy rings, a cave inside a swirly purple stardust cloud, a big gentle purple space dragon with starry freckles and a star glowing in its round tummy, a giant sneeze bursting the star into thousands of lights, the galaxy shining bright again. Deep indigo, stardust purple, gold and moonlight cream. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny, Nova a fluffy grey cat, Luna a small grey wolf pup with a glowing gold star on her head. Exciting, warm and never scary: the dragon is shy and sweet.',
  scenes: [
    'The child at a bedroom window, gasping at a completely dark night sky.',
    'The four friends, Lumi the orange fox with a glowing tail, Dream the white bunny, Nova the grey cat and Luna the grey wolf pup, hurrying over under a starless sky.',
    'A faint trail of golden dust on the windowsill leading up into the sky.',
    'The friends rising along the golden trail past grey, faded planets with droopy rings.',
    'A cave inside a giant swirly cloud of purple stardust, the golden trail leading in.',
    'A huge purple space dragon curled up asleep, the brightest star glowing in its round tummy.',
    'The dragon hiding its face behind its wings, trembling.',
    'Dream hopping gently toward the dragon, who gives a big HIC.',
    'Pudding the dragon explaining sadly, a tear on its cheek.',
    'Lumi telling a joke; Pudding giggling; the star wobbling in its tummy.',
    'Nova tickling Pudding’s nose with her fluffy tail.',
    'The child with an idea; Luna showing Pudding how to take a big breath.',
    'Everyone together and Pudding’s enormous sneeze.',
    'The star bursting into thousands of tiny lights across the sky.',
    'The bright galaxy; the friends riding home on Pudding’s back.',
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
      ask: 'How should {name} follow the golden dust into the sky: slide up a moonbeam, or float up in a soap bubble?',
      options: [
        {
          icon: '🌙',
          label: 'A moonbeam',
          line: '{name} hops onto a moonbeam, and it carries everyone up like an escalator. Whoosh!',
        },
        {
          icon: '🫧',
          label: 'A bubble',
          line: '{name} blows a big soap bubble, and everyone floats up inside it, light as air.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} help Pudding feel brave: hold Pudding’s big claw, or sit close and hum a song?',
      options: [
        {
          icon: '🤝',
          label: 'Hold a claw',
          line: '{name} holds Pudding’s big claw. It stops trembling, just a little.',
        },
        {
          icon: '🎶',
          label: 'Hum a song',
          line: '{name} sits close and hums a soft song. Pudding’s wings slowly fold down.',
        },
      ],
    },
  ],
} satisfies StarterStory;
