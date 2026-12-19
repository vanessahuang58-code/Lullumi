import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about anger, guided by Rory the lion, whose big
// feelings come out as big roars: anger is a normal feeling everyone has,
// grown-ups too; feelings are okay, but hurting people or things is not;
// anger shows up in the body as a hot face, tight fists, a fast heart and a
// loud voice; a part of the brain works like a smoke alarm and can shout
// "danger!" even for small problems, while the thinking part goes quiet; an
// anger thermometer helps notice anger early; naming a feeling ("I feel
// angry") helps calm it; calming tools include squeezing and letting go,
// pushing a wall, stomping, counting slowly and hugging a cushion; "I feel
// ... because ... I need ..." helps say what's wrong; after anger, we can
// repair things with sorry and fixing together.
//
// Based on child-development guidance from: KidsHealth (Nemours), "Taming
// Your Temper" and "Feelings"; American Academy of Pediatrics
// (HealthyChildren.org), "Helping Children Handle Anger"; UCLA research on
// affect labelling ("name it to tame it"); Zero to Three, "Coping with
// Tantrums and Big Feelings."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'ROAR! My tower fell! Hi, {name}.',
  'I feel angry!',
  'Hot face! Tight paws!',
  'Brain alarm! Beep!',
  'Little angry. Big angry!',
  'I say, “I feel angry.”',
  'Squeeze... let go. Stomp!',
  'I use my words.',
  'Sorry! Build again!',
  'Calm now. Night, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'ROAR! Hi, {name}. I’m Rory. Tiny the dinosaur knocked over my tower. I feel SO angry!',
  'Being angry is a feeling. Everyone feels angry sometimes, even grown-ups. Feelings are okay. Hurting is not.',
  'When I’m angry, my face gets hot, my paws go tight and my heart beats fast.',
  'A little part of my brain is like a smoke alarm. BEEP BEEP! It shouts, “Danger!”',
  'Anger can be little, like grumpy, or big, like a volcano. Let’s catch it while it’s little!',
  'Say it out loud: “I feel angry.” Saying the feeling helps it get smaller.',
  'Squeeze your paws tight, then let go. Stomp like a lion. Count to ten. Hug a pillow.',
  'Now I can use my words: “I feel angry because my tower fell.”',
  'Tiny says sorry. I say sorry for roaring. We build a new tower together!',
  'Everyone feels angry sometimes. You’re still good, and so am I. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'ROAR! Hi, {name}. I’m Rory the lion. I built the tallest block tower ever, and Tiny the dinosaur bumped it with his tail. CRASH! I feel SO angry, my mane is puffing up!',
  'Being angry is a feeling, like happy or sad. Everyone feels angry sometimes, even grown-ups and lions. Feelings are always okay. Hurting people or breaking things is not.',
  'Anger shows up in your body. My face gets hot, my paws go tight, my heart beats fast, and my voice gets LOUD. What does yours do?',
  'A little part of your brain is like a smoke alarm. BEEP BEEP! It shouts, “Danger!” even when it’s only a tower. When the alarm is loud, the thinking part of your brain goes quiet.',
  'Anger can be little or big, like a thermometer. Calm is at the bottom. Grumpy is in the middle. A volcano is at the top! It’s easier to cool down when you catch it early.',
  'Try saying it out loud: “I feel angry.” Scientists have found that naming a feeling helps your brain calm down. Name it to tame it!',
  'Calm-down tools: squeeze your paws tight, then let go. Push hard against a wall. Stomp like a lion. Count to ten slowly. Hug a pillow.',
  'When the alarm is quiet, I can use my words: “I feel angry because my tower fell. I need some space, then I want to build it again.”',
  'Tiny says, “Sorry, Rory, I didn’t mean to.” I say, “Sorry for roaring.” We build a new tower together, even taller!',
  'Everyone feels angry sometimes. Anger isn’t bad, and neither are you. You can learn what to do with it. My mane is flat now. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'ROAR! Hi, {name}. I’m Rory the lion. I built the tallest block tower ever, all the way up to my nose, and Tiny the dinosaur bumped it with his big tail. CRASH! I feel SO angry, my mane is puffing up like a dandelion!',
  'Being angry is a feeling, just like happy, sad or scared. Everyone feels angry sometimes, even grown-ups, teachers and lions. Feelings are always okay. Hurting people, shouting mean words or breaking things is not.',
  'Anger shows up in your body first, like clues. My face gets hot, my paws go tight, my heart beats fast, my teeth clench, and my voice gets LOUD. What does your body do when you’re angry?',
  'A little part of your brain is like a smoke alarm. BEEP BEEP! It shouts, “Danger! Danger!” even when it’s only a tower. When the alarm is loud, the thinking part of your brain, the part that solves problems, goes quiet.',
  'Anger can be little or big, like a thermometer. Calm is at the bottom. Grumpy and cross are in the middle. A volcano is at the top! It’s much easier to cool down when you catch it while it’s still little.',
  'Try saying it out loud: “I feel angry.” Scientists have found that putting a feeling into words helps the alarm part of your brain calm down. Some people say, “Name it to tame it!”',
  'Then use a calm-down tool. Squeeze your paws tight, then let them go floppy. Push hard against a wall. Stomp like a lion. Count to ten slowly. Hug a pillow tight. Different tools work for different people.',
  'When the alarm is quiet, the thinking part wakes up, and I can use my words: “I feel angry because my tower fell. I need some space, and then I want to build it again.”',
  'Tiny says, “Sorry, Rory. I didn’t mean to. My tail is just big.” I say, “Sorry for roaring at you.” Then we build a new tower together, even taller than before!',
  'Everyone feels angry sometimes. Anger isn’t bad, and neither are you. It’s a signal that something feels wrong. You can learn what to do with it, one tool at a time. My mane is flat now. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'ROAR! Hi, {name}. I’m Rory the lion. I spent all morning building the tallest block tower ever, all the way up to my nose, and Tiny the dinosaur bumped it with his big tail. CRASH! I feel SO angry, my mane is puffing up like a dandelion, and the roar came out before I could stop it.',
  'Being angry is a feeling, just like happy, sad or scared. Everyone feels angry sometimes, even grown-ups, teachers and lions. It often comes when something feels unfair, or when we lose something we cared about. Feelings are always okay. Hurting people, shouting mean words or breaking things is not.',
  'Anger shows up in your body first, like clues. My face gets hot, my paws go tight, my heart beats fast, my teeth clench, my breathing gets quick, and my voice gets LOUD. What does your body do when you’re angry? Noticing the clues is the first step.',
  'A little part of your brain is like a smoke alarm. BEEP BEEP! It shouts, “Danger! Danger!” even when it’s only a tower, not a tiger. When the alarm is loud, the thinking part of your brain, the part that solves problems and makes good choices, goes quiet for a while.',
  'Anger can be little or big, like a thermometer. Calm is at the bottom. Grumpy and cross are in the middle. A volcano is at the top! It’s much easier to cool down when you catch it while it’s still little, before it bubbles over.',
  'Try saying it out loud: “I feel angry.” Scientists have found that putting a feeling into words helps the alarm part of your brain calm down. Some people say, “Name it to tame it!” You can even say, “I feel frustrated,” or “I feel disappointed.”',
  'Then use a calm-down tool. Squeeze your paws tight, then let them go floppy. Push hard against a wall. Stomp like a lion. Count to ten slowly, or backwards from ten. Hug a pillow tight. Get a drink of cold water. Different tools work for different people, so try them all.',
  'When the alarm is quiet, the thinking part wakes up, and I can use my words: “I feel angry because my tower fell. I need some space, and then I want to build it again.” That way, people know what’s wrong and how to help.',
  'Tiny says, “Sorry, Rory. I didn’t mean to. My tail is just really big.” I say, “Sorry for roaring at you. That was scary.” Then we build a new tower together, even taller than before, and Tiny keeps his tail tucked in!',
  'Everyone feels angry sometimes. Anger isn’t bad, and neither are you. It’s a signal that something feels wrong. You can learn what to do with it, one tool at a time, and fix things afterwards. My mane is flat now. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'ROAR! Hi, {name}. I’m Rory the lion. I spent all morning building the tallest block tower ever, all the way up to my nose, and Tiny the dinosaur bumped it with his big tail. CRASH! I feel SO angry, my mane is puffing up like a dandelion, and the roar came out before I could stop it. Now Tiny looks upset too.',
  'Being angry is a feeling, just like happy, sad or scared. Everyone feels angry sometimes, even grown-ups, teachers and lions. It often comes when something feels unfair, when we lose something we cared about, or when we feel hurt or embarrassed underneath. Feelings are always okay. Hurting people, shouting mean words or breaking things is not.',
  'Anger shows up in your body first, like clues. My face gets hot, my paws go tight, my heart beats fast, my teeth clench, my breathing gets quick, and my voice gets LOUD. What does your body do when you’re angry? Noticing the clues is the first step, because they come before the roar.',
  'A little part of your brain is like a smoke alarm. BEEP BEEP! It shouts, “Danger! Danger!” even when it’s only a tower, not a tiger. It gets your body ready to fight or run. When the alarm is loud, the thinking part of your brain, the part that solves problems and makes good choices, goes quiet for a while.',
  'Anger can be little or big, like a thermometer. Calm is at the bottom. Annoyed, grumpy and cross are in the middle. A volcano is at the top! It’s much easier to cool down when you catch it while it’s still little, before it bubbles over. Where on the thermometer was I?',
  'Try saying it out loud: “I feel angry.” Scientists have found that putting a feeling into words helps the alarm part of your brain calm down, so the thinking part can switch back on. Some people say, “Name it to tame it!” You can choose an exact word too, like frustrated, disappointed or jealous.',
  'Then use a calm-down tool. Squeeze your paws tight, then let them go floppy. Push hard against a wall. Stomp like a lion. Count to ten slowly, or backwards from ten. Hug a pillow tight. Get a drink of cold water. Different tools work for different people, so try them all when you’re calm, and pick your favourites.',
  'When the alarm is quiet, the thinking part wakes up, and I can use my words: “I feel angry because my tower fell. I need some space, and then I want to build it again.” That way, people know what’s wrong and how to help, and nobody has to guess.',
  'Tiny says, “Sorry, Rory. I didn’t mean to. My tail is just really big.” I say, “Sorry for roaring at you. That was scary.” Saying sorry and fixing things together is called repair. We build a new tower together, even taller than before, and Tiny keeps his tail tucked in!',
  'Everyone feels angry sometimes. Anger isn’t bad, and neither are you. It’s a signal that something feels wrong, and it can even give you the energy to fix unfair things. You can learn what to do with it, one tool at a time, and fix things afterwards. My mane is flat now. Goodnight, {name}.',
];

export default {
  id: 'when-i-feel-angry',
  title: 'When I Feel Angry',
  mood: 'daytime',
  genre: 'learnFeelings',
  blurb:
    'Tiny the dinosaur knocks over Rory’s tower, and Rory ROARS. Together, Rory and {name} learn what anger really is: body clues, a brain alarm that beeps for small things, an anger thermometer, “name it to tame it,” calm-down tools, using words, and saying sorry and building again.',
  lesson:
    'Feelings facts: anger is a normal feeling everyone has, and feelings are okay while hurting is not; anger shows up as body signals (hot face, tight fists, fast heart, loud voice); a part of the brain acts like an alarm and can quiet the thinking part; an anger thermometer helps catch anger early; research shows naming a feeling (“name it to tame it”) helps calm it; calming tools include squeezing and releasing, pushing a wall, stomping, slow counting, hugging a pillow and cold water; “I feel ... because ... I need ...” helps say what is wrong; repair means saying sorry and fixing things together.',
  artStyle:
    'Warm, gentle feelings picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at bedtime), with a cool-down palette that moves from hot reds and oranges to calm blues and greens as the book goes on, with a little thermometer border. Rory is a young lion with a fluffy golden mane that puffs up like a dandelion when he is angry and lies flat when he is calm. Tiny is a big, gentle green dinosaur with a long tail who is always a bit clumsy. Anger is never scary: the brain alarm is a little cartoon smoke alarm, and the volcano is a soft, friendly drawing. The pages show the tower crashing, Rory’s puffed mane, body clues with little labels, a smoke alarm in a cartoon brain, an anger thermometer from calm to volcano, Rory saying the feeling, calm tools in little panels, Rory talking calmly, Rory and Tiny building together, and Rory asleep with a smooth mane.',
  scenes: [
    'A tall block tower crashing down after Tiny the dinosaur’s tail bumps it, Rory roaring with his mane puffed up; the child watching.',
    'Rory, the child and grown-ups each showing a different feeling face: happy, sad, scared and angry.',
    'Rory with little labels pointing to body clues: hot cheeks, tight paws, a fast-beating heart and a loud voice.',
    'A friendly cartoon brain with a little smoke alarm going BEEP BEEP, and a sleepy thinking part beside it.',
    'A big anger thermometer from calm blue at the bottom to grumpy orange to a soft, friendly volcano at the top.',
    'Rory taking a breath and saying “I feel angry” in a speech bubble, his mane starting to settle.',
    'Little panels of calm-down tools: squeezing paws, pushing a wall, stomping, counting fingers and hugging a pillow.',
    'Rory sitting calmly, talking to the child, his mane smoothing down.',
    'Rory and Tiny saying sorry and building a new, even taller tower together, Tiny’s tail tucked in.',
    'Rory asleep in a cosy bed with a smooth mane, a little block tower standing proudly on the shelf.',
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
      ask: 'Which calm-down tool should {name} show Rory: squeeze and let go, or stomp like a lion?',
      options: [
        {
          icon: '✊',
          label: 'Squeeze and let go',
          line: '{name} squeezes both hands tight, then lets them go floppy. Rory copies. Down goes the anger thermometer!',
        },
        {
          icon: '🦁',
          label: 'Stomp like a lion',
          line: '{name} stomps like a lion: stomp, stomp, stomp! Rory copies. Down goes the anger thermometer!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name}, Rory and Tiny build next: a tall tower, or a long bridge?',
      options: [
        {
          icon: '🗼',
          label: 'Tall tower',
          line: '{name}, Rory and Tiny build a tower so tall it touches the shelf. Teamwork!',
        },
        {
          icon: '🌉',
          label: 'Long bridge',
          line: '{name}, Rory and Tiny build a bridge that stretches across the whole rug. Teamwork!',
        },
      ],
    },
  ],
  voice: 'pals-dialogue',
  touches: ['feelings-strategy', 'feelings-as-colors', 'kind-heroes'],
} satisfies StarterStory;
