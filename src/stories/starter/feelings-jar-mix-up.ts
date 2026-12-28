import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Five jars. Glow!',
  'Ah… ah… CHOO!',
  'Uh-oh! Swirl!',
  'Feelings, feelings!',
  'Yellow. Happy!',
  'Blue. Sad.',
  'Red. MAD!',
  'Green. Calm.',
  'Pink. Love.',
  'This one won’t go.',
  'Happy AND sad.',
  'A new jar, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dream the bunny has five jars. She keeps her feelings in them! They glow. Each jar has its own feeling.',
  'Dream sniffs a fluffy flower. It tickles her nose! Ah… ah… ah-CHOO!',
  'Her sneeze knocks down the jars! The feelings come out and get all mixed up. Now Dream feels everything at once!',
  '{name} holds her paw and sings. “Feelings, feelings, big or small, say their names and sort them all!”',
  'Here comes a bouncy yellow one. “That’s happy!” says {name}. “When I feel happy, I can share it.” Back in its jar it goes!',
  'Here comes a blue one. It drips like tears. “That’s sad,” says {name}. “When I feel sad, I can ask for a hug.”',
  'Here comes a hot red one. “That’s mad!” says {name}. “When I feel mad, I can stomp my feet.”',
  'Here comes a slow green one. “That’s calm,” says {name}. “When I feel calm, I can rest.”',
  'Here comes a warm pink one. “That’s love,” says {name}. “When I feel love, I can say I love you.”',
  'There’s one more feeling. It’s yellow AND blue! It won’t go in the yellow jar. It won’t go in the blue jar.',
  '“It’s happy and sad at the same time,” says {name}. “Like when a fun party ends. That’s okay!”',
  'So Dream gets a new jar for it. She writes on it, “Mixed. That’s okay.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dream the bunny labels everything: DOOR, SPOON, BED. On her shelf sit five glowing feelings jars, labeled too.',
  'Dream loves dandelions, even though they make her sneeze. She takes a big sniff. Ah… ah… ah-CHOO!',
  'The shelf shakes! The jars tip! Out swirl the feelings, all mixed into one muddy, grumbly rainbow.',
  'Dream feels everything at once. {name} takes her paw and sings, “Feelings, feelings, big or small, say their names and sort them all!”',
  'A fizzy yellow feeling bounces by. “That’s happy!” says {name}. “When I feel happy, I can share it.” Into its jar!',
  'A drippy blue feeling floats down. “That’s sad. When I feel sad, I can ask for a hug.” {name} hugs Dream.',
  'A hot red feeling stomps around. “That’s mad! When I feel mad, I can move it out, then breathe slow.”',
  'A slow green feeling sways like grass. “That’s calm. When I feel calm, I can lie down and listen.”',
  'A warm pink feeling curls around them both. “That’s love. When I feel love, I can say it out loud.”',
  'But one last feeling won’t sort. It is yellow AND blue, in stripes. It won’t fit any label!',
  '“Maybe it’s happy and sad together,” says {name}, “like when a party ends.” Some feelings stay mixed. That’s okay.',
  'Dream gets a new jar and writes a new label: “MIXED. THAT’S OKAY.” Six jars glow on the shelf.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dream the bunny labels everything in her burrow: DOOR, SPOON, BED, even TAIL. On her shelf sit five old jam jars of glowing feelings: yellow, blue, red, green and pink.',
  'Dream loves dandelions, even though they make her sneeze. Today she has a big fluffy one. She takes a long, happy sniff. Ah… ah… ah… ah-CHOO!',
  'The shelf shakes. The jars wobble and tip. The lids pop off! Out swirl all the feelings, mixed into one muddy, grumbly, giggly rainbow.',
  'Dream feels giggly and grumpy and teary, all at once. {name} takes her paw and sings their sorting song: “Feelings, feelings, big or small, say their names and sort them all!”',
  'A fizzy yellow feeling bounces off the ceiling. “That’s happy!” says {name}. “When I feel happy, I can share it.” Dream does a hop, and the yellow fizz zips into its jar.',
  'A drippy blue feeling floats down like rain. “That’s sad,” says {name}. “When I feel sad, I can ask for a hug.” {name} hugs Dream, and the blue slips into its jar.',
  'A hot red feeling stomps around, puffing. Dream’s ears go stiff. “That’s mad!” says {name}. “When I feel mad, I can move it out of my body, then breathe out slow.”',
  'A slow green feeling sways like tall grass. “That’s calm,” says {name}, and sings the song again, softly. “When I feel calm, I can lie down and listen to the wind.”',
  'A warm pink feeling curls around them both like a scarf. “That’s love,” says {name}. “When I feel love, I can say it out loud.” “I love you, jars,” says Dream.',
  'But one last feeling won’t sort. It is yellow AND blue, in swirly stripes. It won’t go in the happy jar. It won’t go in the sad jar. It has no label!',
  'Dream’s whiskers twitch. No label! “Maybe it’s happy and sad together,” says {name}, “like when a party ends, or when a friend waves goodbye.” Some feelings stay mixed. That’s okay.',
  'So Dream gets a brand-new jar and writes a brand-new label: “MIXED. THAT’S OKAY.” Now six jars glow on the shelf. Then Dream sniffs the dandelion again. Ah… ah… everyone grabs a jar!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dream the bunny labels everything in her burrow under the chestnut tree: DOOR, SPOON, BED, even TAIL. On her shelf sit five old jam jars of glowing feelings: yellow, blue, red, green and pink. Each has a label.',
  'Dream loves dandelions, even though they always make her sneeze. Today she has the biggest, fluffiest one in the meadow. She takes a long, happy sniff. Her nose twitches. Ah… ah… ah… ah-CHOO!',
  'The shelf shakes. The jars wobble and tip. The lids pop off, one, two, three, four, five! Out swirl all the feelings, mixed into one muddy, grumbly, giggly rainbow that fills the burrow.',
  'Dream feels giggly and grumpy and teary, all at the same time. It is a lot. {name} takes her paw and sings their sorting song: “Feelings, feelings, big or small, say their names and sort them all!”',
  'A fizzy yellow feeling bounces off the ceiling. “That’s happy!” says {name}. “When I feel happy, I can share it.” Dream does a happy hop, and the yellow fizz zips right into its jar. Pop!',
  'A drippy blue feeling floats down like rain on a window. “That’s sad,” says {name}. “When I feel sad, I can ask for a hug.” {name} gives Dream a long hug, and the blue slips into its jar.',
  'A hot red feeling stomps around the burrow, puffing like a kettle. Dream’s ears go stiff. “That’s mad!” says {name}. “When I feel mad, I can move it out of my body, then breathe out slow.”',
  'A slow green feeling sways like tall grass in a field. “That’s calm,” says {name}, and sings the song again, softly this time. “When I feel calm, I can lie down and listen to the wind.”',
  'A warm pink feeling curls around them both like a soft scarf. “That’s love,” says {name}. “When I feel love, I can say it out loud.” “I love you, jars,” says Dream. The pink glows brighter.',
  'But one last feeling won’t sort. It is yellow AND blue, in swirly stripes. It won’t go in the happy jar. It won’t go in the sad jar. It bobs in the air with no label at all.',
  'Dream’s whiskers twitch. No label! “Maybe it’s happy and sad together,” says {name}, “like when a party ends, or when a friend waves goodbye from the bus.” Some feelings stay mixed. That’s okay.',
  'So Dream gets a brand-new jar and writes a brand-new label: “MIXED. THAT’S OKAY.” Six jars glow on the shelf. Then Dream picks up the dandelion and sniffs it again. Ah… ah… Everyone grabs a jar!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dream the bunny labels everything in her burrow under the old chestnut tree: DOOR, SPOON, BED, even TAIL, which is mostly a joke. On her shelf sit five old jam jars of glowing feelings: yellow, blue, red, green and pink. Each one has a label.',
  'Dream loves dandelions, even though they always, always make her sneeze. Today she has found the biggest, fluffiest one in the whole meadow. She takes a long, happy sniff. Her nose twitches. Her whiskers wiggle. Ah… ah… ah… ah-CHOO!',
  'The shelf shakes. The jars wobble and tip. The lids pop off, one, two, three, four, five! Out swirl all the feelings, mixed together into one muddy, grumbly, giggly rainbow that fills the whole burrow, right up to the roots.',
  'Dream feels giggly and grumpy and teary, all at the same time, and her ears can’t decide which way to point. It is a lot. {name} takes her paw and sings their sorting song: “Feelings, feelings, big or small, say their names and sort them all!”',
  'A fizzy yellow feeling bounces off the ceiling like a ball. “That’s happy!” says {name}. “When I feel happy, I can share it.” Dream does a happy hop, and the yellow fizz zips right into its jar. Pop! On goes the lid.',
  'A drippy blue feeling floats down slowly, like rain on a window. “That’s sad,” says {name}. “When I feel sad, I can ask for a hug.” {name} gives Dream a long, squishy hug, and the blue slips quietly into its jar.',
  'A hot red feeling stomps around the burrow, puffing like a kettle on the stove. Dream’s ears go stiff as sticks. “That’s mad!” says {name}. “When I feel mad, I can move it out of my body first, then breathe out slow.”',
  'A slow green feeling sways like tall grass in a summer field. “That’s calm,” says {name}, and sings the song again, softly this time, almost a whisper. “When I feel calm, I can lie down and listen to the wind in the chestnut leaves.”',
  'A warm pink feeling curls around them both like a soft, knitted scarf. “That’s love,” says {name}. “When I feel love, I can say it out loud.” “I love you, jars,” says Dream, a little embarrassed. The pink glows even brighter.',
  'But one last feeling won’t sort. It is yellow AND blue, in swirly stripes like a marble. It won’t go in the happy jar. It won’t go in the sad jar. It just bobs in the air with no label at all, which Dream finds very hard.',
  'Dream’s whiskers twitch. No label! “Maybe it’s happy and sad together,” says {name}, “like when a birthday party ends, or when a friend waves goodbye from the bus window.” Some feelings stay mixed, and that’s okay. They don’t need fixing.',
  'So Dream finds a brand-new jar and writes a brand-new label in her best carrot-orange crayon: “MIXED. THAT’S OKAY.” Now six jars glow on the shelf. Then Dream picks up the dandelion and sniffs it again. Ah… ah… Everyone grabs a jar!',
];

export default {
  id: 'feelings-jar-mix-up',
  title: 'The Feelings Jar Mix-Up',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'feelings-song',
  touches: ['feelings-as-colors', 'feelings-strategy'],
  blurb:
    'Dream the bunny labels everything, especially her five glowing feelings jars, until one dandelion sneeze swirls them into a muddy rainbow. {name} sings the sorting song and names each feeling, one by one.',
  lesson:
    'Naming a feeling helps you know what to do with it, and some feelings stay mixed, which is okay.',
  artStyle:
    'Warm watercolor with soft, bleeding edges and pencil linework, like a cozy sketchbook. Dream’s burrow under an old chestnut tree has curly roots in the ceiling, a round wooden door, a shelf made from a fence plank and little handwritten paper labels stuck on everything: DOOR, SPOON, BED, and one on her own tail. The feelings are small glowing wisps with tiny faces: fizzy yellow happy, drippy blue sad, puffing red mad, swaying green calm, curling pink love, and one striped yellow-and-blue mixed feeling like a marble. When they spill they swirl into a muddy rainbow across the page. Five old jam jars, later six, glow on the shelf. Dream is a soft white bunny with pink-lined ears that point every which way when she feels a lot, and a fluffy dandelion always nearby. Earthy browns and creams lit by the jar colors. Gentle, clear and comforting.',
  scenes: [
    'Dream’s cozy burrow with labels on everything; five glowing jam jars on a plank shelf.',
    'Dream sniffing a huge fluffy dandelion, nose twitching, about to sneeze.',
    'The jars tipping, lids popping, feelings swirling into a muddy rainbow across the burrow.',
    'The child holding Dream’s paw and singing, Dream’s ears pointing every which way.',
    'A fizzy yellow feeling bouncing off the ceiling and zipping into its jar as Dream hops.',
    'A drippy blue feeling floating down like rain; the child hugging Dream.',
    'A puffing red feeling stomping like a kettle; the child and Dream stomping it out.',
    'A swaying green feeling like tall grass; the child and Dream lying down, listening.',
    'A warm pink feeling curled around both like a scarf.',
    'A striped yellow-and-blue feeling bobbing in the air, refusing every jar.',
    'The child explaining, a little picture of a party ending in a thought bubble.',
    'Six jars glowing, one labeled MIXED; Dream sniffing the dandelion again as the child grabs a jar.',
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
      ask: 'How should {name} sing the sorting song: loud and bouncy, or soft and slow?',
      options: [
        {
          icon: '🎺',
          label: 'Loud and bouncy',
          line: '{name} sings it loud and bouncy. The feelings start to listen.',
        },
        {
          icon: '🎶',
          label: 'Soft and slow',
          line: '{name} sings it soft and slow. The feelings start to listen.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} and Dream move the mad feeling out: stomp three times, or squeeze a pillow?',
      options: [
        {
          icon: '🦶',
          label: 'Stomp three times',
          line: 'Stomp! Stomp! Stomp! Then a slow breath out. The red feeling floats into its jar.',
        },
        {
          icon: '🛏️',
          label: 'Squeeze a pillow',
          line: 'Squeeze! Then a slow breath out. The red feeling floats into its jar.',
        },
      ],
    },
  ],
} satisfies StarterStory;
