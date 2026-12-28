import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Magic earmuffs, {name}!',
  'Wag, wag! Hooray!',
  'Meow! Dinner?',
  'Hawk! Hide!',
  'Rumble, rumble!',
  'Whistle! My name!',
  'Whale song!',
  'Blink, blink!',
  'Smile! Hug!',
  'Squirrel! Squirrel!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Grandpa gives {name} magic earmuffs. When {name} puts them on, animal sounds turn into words!',
  'The dog wags his tail. It means, “Hooray! You’re home!” Dogs talk with their tails and their ears.',
  'The cat says, “Meow!” to Grandpa. It means, “Dinner, please!” Cats meow to talk to people.',
  'Prairie dogs are little animals that live in holes. One sees a big bird. It squeaks, “A hawk! Hide!” They all run into their holes.',
  'Elephants make a low, low rumble. It shakes the ground. Elephants far away can feel it with their feet!',
  'Dolphins whistle. Every dolphin has its own whistle, like a name. “Hi, I’m Splash!”',
  'A big whale sings a long, long song. The song goes a long way under the water, so other whales can hear it.',
  'At night, fireflies blink their lights on and off. Blink, blink! That is how they say, “Here I am!”',
  'People talk with words. We talk with smiles and hugs too! Dream gives {name} a hug.',
  'Back at home, the dog barks at the window. {name} listens. What is he saying? “Squirrel! Squirrel!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Grandpa finds fuzzy earmuffs in the attic. “Magic listening earmuffs,” he winks. {name} puts them on. Now animal talk turns into words!',
  'Grandpa’s dog wags his whole body. “Hooray! Hooray! You’re home!” Dogs talk with their tails, ears and wiggles.',
  'The cat meows at Grandpa. “Dinner, please!” Grown-up cats mostly meow to talk to people, not to other cats!',
  'In a field, prairie dogs pop up and squeak. “Hawk! Hide!” They have different calls for a hawk, a coyote or a person!',
  'At the elephant park, elephants rumble so low that people can’t hear it. Other elephants far away can, and they feel it through their feet!',
  'At the sea, dolphins whistle. Each dolphin has its own special whistle, like a name. “Hi, I’m Splash!”',
  'Deep in the ocean, a humpback whale sings a long, beautiful song. Whale songs travel a long way underwater.',
  'At night, fireflies blink their lights. Blink, blink-blink! Each kind has its own blinking pattern to find friends.',
  '“Animals talk in so many ways,” says {name}. Lumi the fox smiles, and Dream the bunny gives a hug. “So do we!”',
  'Back home, the dog barks at the window. {name} listens. “Squirrel! Squirrel! SQUIRREL!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Up in the attic, Grandpa finds a pair of fuzzy old earmuffs. “Magic listening earmuffs,” he says with a wink. {name} puts them on, with Lumi the fox and Dream the bunny listening close. Suddenly, animal talk turns into words!',
  'Grandpa’s dog wiggles his whole body, wagging hard. “Hooray! Hooray! You’re home! Best day ever!” Dogs talk with their tails, their ears and their whole wiggly bodies.',
  'The cat winds around Grandpa’s legs and meows. “Dinner. Now, please.” Here’s a surprise: grown-up cats hardly ever meow at each other. They mostly meow to talk to people!',
  'In a grassy field, prairie dogs pop up out of their burrows and squeak. “Hawk! Hide!” Scientists found they have different calls for a hawk, a coyote or a person, and can even describe what a person is wearing!',
  'At the elephant sanctuary, the elephants make rumbles so low that people can’t hear them. But other elephants far away can, and they can even feel the rumbles through their big, soft feet!',
  'At the sea, a pod of dolphins leaps and whistles. Each dolphin has its own special whistle that works like a name. “Hi, I’m Splash!” “I’m Flip!” They call each other’s whistles to say hello.',
  'Out in the deep ocean, a humpback whale sings a long, beautiful song of moans, squeaks and whoops. Whale songs travel a long way underwater, and the whales slowly change their songs over time.',
  'That night, fireflies blink their lights in the garden. Blink, blink-blink! Blink! Each kind of firefly has its own blinking pattern, like a secret code, so they can find their friends in the dark.',
  '“Animals talk with sounds, wiggles, rumbles and lights,” says {name}, amazed. Lumi gives a big smile, and Dream gives a warm hug. “People talk with smiles and hugs too!”',
  'Back home, the dog is barking and barking at the window. {name} listens through the magic earmuffs. “Squirrel! Squirrel! SQUIRREL! Squirrel!” That’s all he’s been saying all along.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Up in the dusty attic, Grandpa finds a pair of fuzzy old earmuffs. “Magic listening earmuffs,” he says, with a twinkle in his eye. {name} puts them on, with Lumi the fox and Dream the bunny pressing close. Suddenly, all the animal sounds around them turn into words!',
  'Grandpa’s dog wiggles his whole body, wagging so hard his bottom swings. “Hooray! Hooray! You’re home! Best day ever!” Dogs talk with their tails, their ears, their eyebrows and their whole wiggly bodies.',
  'The cat winds around Grandpa’s legs and meows. “Dinner. Now, please. Thank you.” Here’s a surprise: grown-up cats hardly ever meow at each other. They mostly meow to talk to people!',
  'In a grassy field, prairie dogs pop up out of their burrows and squeak. “Hawk! Hide!” Scientists discovered they have different calls for a hawk, a coyote or a person, and they can even describe how big a person is and what color they’re wearing!',
  'At the elephant sanctuary, the elephants make rumbles so low that people can’t hear them at all. But other elephants far away can, and they can even feel the rumbles through the ground with their big, soft feet!',
  'At the sea, a pod of dolphins leaps and whistles. Each dolphin has its own special whistle that works just like a name. “Hi, I’m Splash!” “I’m Flip!” Dolphins call each other’s whistles to find each other and say hello.',
  'Out in the deep, dark ocean, a humpback whale sings a long, beautiful song of moans, squeaks and whoops that can last for many minutes. Whale songs travel a long way underwater, and the whales slowly change their songs over time.',
  'That night, fireflies blink their lights over the garden. Blink, blink-blink! Blink! Each kind of firefly has its own blinking pattern, like a secret flashing code, so they can find their friends in the dark.',
  '“Animals talk with sounds and wiggles and rumbles and lights,” says {name}, amazed. Lumi gives a big, toothy smile, and Dream gives {name} a warm hug. “And people talk with smiles and hugs too, not just words!”',
  'Back home, the dog is barking and barking at the window. {name} listens carefully through the magic earmuffs. “Squirrel! Squirrel! SQUIRREL! Squirrel!” That’s all he has been saying, all day, every day.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Up in the dusty attic, Grandpa finds a pair of fuzzy old earmuffs in a box labeled “Do Not Lose.” “Magic listening earmuffs,” he says, with a twinkle in his eye. {name} puts them on, with Lumi the fox and Dream the bunny pressing close. Suddenly, all the animal sounds around them turn into words!',
  'Grandpa’s dog wiggles his whole body, wagging so hard that his bottom swings from side to side. “Hooray! Hooray! You’re home! Best day ever!” Dogs talk with their tails, their ears, their eyebrows and their whole wiggly bodies, not just their barks.',
  'The cat winds slowly around Grandpa’s legs and meows. “Dinner. Now, please. Thank you.” Here’s a surprise: grown-up cats hardly ever meow at each other. They mostly meow to talk to people, because they’ve learned it works!',
  'In a grassy field, prairie dogs pop up out of their burrows and squeak urgently. “Hawk! Hide!” Scientists discovered they have different calls for a hawk, a coyote or a person, and they can even describe how big a person is and what color they’re wearing!',
  'At the elephant sanctuary, the elephants make rumbles so low that people can’t hear them at all. But other elephants a long way off can, and they can even feel the rumbles through the ground with their big, soft, sensitive feet!',
  'At the sea, a pod of dolphins leaps and whistles. Each dolphin has its own special whistle that works just like a name. “Hi, I’m Splash!” “I’m Flip!” Dolphins call out each other’s whistles to find each other in the big blue ocean and say hello.',
  'Out in the deep, dark ocean, a humpback whale sings a long, beautiful song of moans, squeaks and whoops that can last for many minutes. Whale songs travel a long way underwater, and the whales slowly change their songs over time, like music that keeps getting new verses.',
  'That night, fireflies blink their lights over the garden. Blink, blink-blink! Blink! Each kind of firefly has its own blinking pattern, like a secret flashing code, so they can find the right friends in the dark.',
  '“Animals talk with sounds and wiggles and rumbles and lights,” says {name}, amazed. Lumi gives a big, toothy smile, and Dream gives {name} a warm hug without saying a word. “And people talk with smiles and hugs too,” says {name}, “not just with words!”',
  'Back home, the dog is barking and barking at the window. {name} listens very carefully through the magic earmuffs, hoping for something wise. “Squirrel! Squirrel! SQUIRREL! Squirrel!” That’s all he has been saying, all day, every day, for years.',
];

export default {
  id: 'how-animals-talk',
  title: 'How Animals Talk',
  mood: 'daytime',
  genre: 'learn',
  blurb:
    'Grandpa’s magic listening earmuffs turn animal sounds into words! {name} hears prairie dogs warn of hawks, dolphins call each other by name, elephants rumble and whales sing.',
  lesson:
    'True facts: dolphins have name whistles, elephants hear rumbles through their feet, prairie dogs have different warning calls and cats meow mostly to people.',
  artStyle:
    'Bright, lively nature picture-book art in watercolor and ink, with sounds drawn as colorful visible shapes: a dusty attic box labeled Do Not Lose, fuzzy magic earmuffs, a wiggling dog, a cat winding around Grandpa’s legs, prairie dogs popping out of burrows and squeaking at a hawk, elephants with low rumbles drawn as slow ripples through the ground into other elephants’ feet, leaping dolphins with whistle swirls, a humpback whale singing in deep blue water, fireflies blinking coded patterns over a night garden, a dog barking at a squirrel in the window. Grassy greens, ocean blues, savanna golds and firefly gold. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny, curious and accurate.',
  scenes: [
    'A dusty attic: Grandpa handing the child fuzzy earmuffs; Lumi the orange fox and Dream the white bunny leaning close.',
    'Grandpa’s dog wiggling and wagging with joy.',
    'A cat winding around Grandpa’s legs, meowing for dinner.',
    'Prairie dogs popping out of burrows, squeaking a warning at a hawk overhead.',
    'Elephants rumbling, with low ripples spreading through the ground to faraway elephants.',
    'Dolphins leaping and whistling; whistle swirls like name tags.',
    'A humpback whale singing in deep blue water; song ripples spreading.',
    'Fireflies blinking coded patterns over a night garden.',
    'The child, Lumi and Dream sharing smiles and a hug.',
    'The dog barking at a squirrel outside the window; the child listening with earmuffs.',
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
      ask: 'What should {name} say back to the cat: “Please wait,” or a big meow?',
      options: [
        {
          icon: '⏳',
          label: 'Please wait',
          line: '“Please wait a minute,” says {name}. The cat flicks her tail. “Hmph.”',
        },
        {
          icon: '🐱',
          label: 'A big meow',
          line: '{name} gives a big meow. The cat stares. “Your accent is terrible,” she says.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What whistle should {name} make up for a dolphin name: a long one, or a twirly one?',
      options: [
        {
          icon: '〰️',
          label: 'A long whistle',
          line: '{name} whistles a long, low whistle. A dolphin whistles it right back!',
        },
        {
          icon: '🌀',
          label: 'A twirly whistle',
          line: '{name} whistles a twirly up-and-down whistle. A dolphin whistles it right back!',
        },
      ],
    },
  ],
} satisfies StarterStory;
