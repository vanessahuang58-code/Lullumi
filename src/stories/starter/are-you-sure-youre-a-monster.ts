import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'STOP! A monster!',
  'Me! Tuft! Scared?',
  'Look! TEETH! Two.',
  'Look! CLAWS! Pink.',
  'ROAR! ...squeak.',
  'Shake the book! No?',
  'Hmph. Sigh.',
  '{name} has an idea.',
  'Bad dreams? A job!',
  '“Shoo!” Squeak! They run!',
  'Tuft guards the bed.',
  'Goodnight. Tuft is on duty.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'STOP! Don’t turn the page! There’s a SCARY monster in this book!',
  'It’s me! My name is Tuft. I’m the scariest monster in the world! Are you scared?',
  'Look at my big, sharp TEETH! Okay, I only have two. And they’re small. Stop smiling!',
  'Look at my CLAWS! My auntie painted my nails pink. But they’re still scary!',
  'Now I will ROAR! It will be so loud! Cover your ears. ROOOAR! …squeak. Oh. That came out very small.',
  'Are you scared now? If you’re scared, shake the book! …You didn’t shake it. Hmm.',
  'Fine! I’m mad now. I’m going to sit here in the corner and not talk to you.',
  '“Tuft,” says {name}, “you’re not very scary. But you’re brave! Do you want to be a helper monster?”',
  '“Bad dreams come at night,” says {name}. “We need a monster to scare them away.” Tuft sits up. “A job? For ME?”',
  'Tuft tries it. “Shoo, bad dreams!” Squeak! Bad dreams are very tiny, and they get scared. So they all run away!',
  'Now Tuft sits by {name}’s bed every night. His roar is just a little squeak, so it doesn’t wake anyone up. It’s just right!',
  'I’m still the scariest monster in the world! But only bad dreams are scared of me. Now go to sleep. Goodnight!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'STOP! Do NOT turn this page. There is a SCARY monster in this book. A really, really scary one. You’ve been warned.',
  'It’s me! I’m Tuft, the scariest monster in the whole world. I am VERY fuzzy and VERY fierce. Are you scared yet?',
  'Look at my TEETH! Sharp, pointy TEETH! ...Yes, there are only two. Yes, they are small. Stop smiling. It’s rude.',
  'Look at my CLAWS! My Auntie Gloria painted them pink. She says they bring out my eyes. They are still VERY scary.',
  'Okay. Now I will ROAR. Cover your ears. Ready? Here it comes. ROOOOAAAR! ...squeak. That was a warm-up.',
  'Are you scared NOW? Shake the book if you’re scared. Go on. Shake it. ...You didn’t shake it. I saw.',
  'Fine. FINE. I’m not talking to you anymore. I’m sitting in the corner of this page. Sigh. Are you still there?',
  'Then {name} says, “Tuft, you’re not very scary. But you’re VERY good at being loud and brave. Could you be a helper monster?”',
  '“Sometimes bad dreams come at night,” says {name}. “They need a monster to scare them away.” Tuft sits up. “A JOB? For ME?”',
  'Tuft practices. “Shoo, bad dreams!” Squeak! And the bad dreams, who are tiny and jumpy, run away! Say it with Tuft: Shoo, bad dreams!',
  'Now, every night, Tuft guards {name}’s bed. Pink claws ready. Two teeth showing. A big roar would wake everybody up. A squeak is just right.',
  'I am the scariest monster in the whole world. To bad dreams. You can close the book now. Goodnight. I’m on duty.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'STOP! Do NOT turn this page. I mean it. There is a SCARY monster in this book. A really, really, REALLY scary one. Don’t say I didn’t warn you.',
  'It’s me! I’m Tuft, the scariest monster in the whole wide world. I am VERY fuzzy and VERY fierce and VERY purple. So. Are you scared yet? You should be.',
  'Look at my TEETH! Sharp, pointy, terrifying TEETH! ...Okay, yes, there are only two. Yes, they are quite small. Stop smiling. It’s rude to smile at a monster.',
  'Look at my CLAWS! Long, scary CLAWS! My Auntie Gloria painted them pink, with glitter. She says they bring out my eyes. They are STILL very, very scary.',
  'Okay. Now I will ROAR. You’d better cover your ears. Ready? Here it comes. Deep breath... ROOOOAAAR! ...squeak. That was just a warm-up. It doesn’t count.',
  'Are you scared NOW? Shake the book if you’re scared. Go on. Shake it hard. ...You didn’t shake it, did you? I saw. I can see you, you know.',
  'Fine. FINE. I’m not talking to you anymore. I’m going to sit in the corner of this page and sulk. Siiigh. That was a very big sigh. ...Are you still there?',
  'Then {name} says, “Tuft, you’re not very scary. But you are VERY brave and VERY loud about it. Could you be a helper monster instead?” “A WHAT?” says Tuft.',
  '“Sometimes bad dreams come at night,” says {name}. “Little grumbly ones. They need a monster to scare them away.” Tuft sits up very straight. “A JOB? For a monster? For ME?”',
  'Tuft practices. “Shoo, bad dreams!” Squeak! And the bad dreams, who are tiny and jumpy and scared of everything, run away! Help Tuft. Say it loud: Shoo, bad dreams!',
  'Now, every night, Tuft guards {name}’s bed. Pink claws ready. Both teeth showing. A great big roar would wake the whole house. But a squeak? A squeak is just right.',
  'So, I AM the scariest monster in the whole world. To bad dreams. You can close the book now. Goodnight. I’m on duty. And I’m not sulking anymore. Much.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'STOP! Do NOT turn this page. I mean it. There is a SCARY monster in this book. A really, really, REALLY scary one. Turn back now. Don’t say I didn’t warn you, because I did.',
  'It’s me! I’m Tuft, the scariest monster in the whole wide world. I am VERY fuzzy and VERY fierce and VERY purple, with one ear that flops. So. Are you scared yet? You should be.',
  'Look at my TEETH! Sharp, pointy, terrifying TEETH! ...Okay, yes, there are only two. Yes, they are quite small. One is a bit wobbly. Stop smiling. It’s rude to smile at a monster.',
  'Look at my CLAWS! Long, dangerous CLAWS! My Auntie Gloria painted them pink, with glitter, while I was napping. She says they bring out my eyes. They are STILL very, very scary.',
  'Okay. Now I will ROAR. You’d better cover your ears and hold onto something. Ready? Here it comes. Deep breath... ROOOOAAAR! ...squeak. That was just a warm-up. It doesn’t count.',
  'Are you scared NOW? Shake the book if you’re scared. Go on. Shake it hard, so I know. ...You didn’t shake it, did you? I saw. I can see you, you know. I’m right here.',
  'Fine. FINE. I’m not talking to you anymore. I’m going to sit in the corner of this page and sulk, all by myself. Siiigh. That was a very big, very sad sigh. ...Are you still there?',
  'Then {name} says, “Tuft, you’re not very scary. But you are VERY brave, and VERY loud about it. Could you be a helper monster instead?” Tuft peeks out of the corner. “A WHAT?”',
  '“Sometimes bad dreams come at night,” says {name}. “Little grey grumbly ones. They need a monster to scare them away.” Tuft sits up very straight. “A JOB? For a monster? For ME?”',
  'Tuft practices, very seriously. “Shoo, bad dreams!” Squeak! And the bad dreams, who are tiny and jumpy and scared of absolutely everything, run away! Help Tuft. Say it loud: Shoo, bad dreams!',
  'Now, every night, Tuft guards {name}’s bed, standing on the pillow. Pink claws ready. Both teeth showing. A great big roar would wake the whole house. But a squeak? A squeak is just right.',
  'So it’s true. I AM the scariest monster in the whole world. To bad dreams. You can close the book now. Goodnight. I’m on duty. And I’m not sulking anymore. Well, only a tiny bit.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'STOP! Do NOT turn this page. I mean it. There is a SCARY monster in this book. A really, really, REALLY scary one, the kind they write warnings about. Turn back now. Don’t say I didn’t warn you, because I did, just now.',
  'It’s me! I’m Tuft, the scariest monster in the whole wide world. I am VERY fuzzy and VERY fierce and VERY purple, with one ear that flops over. So. Are you scared yet? You should be. Most people faint by now.',
  'Look at my TEETH! Sharp, pointy, terrifying TEETH! ...Okay, yes, there are only two. Yes, they are quite small. One of them is a bit wobbly. Stop smiling. It’s extremely rude to smile at a monster.',
  'Look at my CLAWS! Long, dangerous CLAWS! My Auntie Gloria painted them pink, with glitter, while I was napping. She says they bring out my eyes. They do not. They are STILL very, very scary.',
  'Okay. Now I will ROAR. You’d better cover your ears and hold on to something heavy. Ready? Here it comes. Deep breath, bigger breath... ROOOOAAAR! ...squeak. That was just a warm-up. It doesn’t count. Nobody heard that.',
  'Are you scared NOW? Shake the book if you’re scared. Go on. Shake it hard, so I know. ...You didn’t shake it, did you? I saw. I can see you, you know. I’m right here on the page.',
  'Fine. FINE. I’m not talking to you anymore. I’m going to sit in the corner of this page and sulk, all by myself, for a hundred years. Siiigh. That was a very big, very sad, very dramatic sigh. ...Are you still there?',
  'Then {name} says, “Tuft, you’re not very scary. But you are VERY brave, and VERY loud about being brave. Could you be a helper monster instead?” Tuft peeks out of the corner of the page. “A WHAT?”',
  '“Sometimes bad dreams come at night,” says {name}. “Little grey grumbly ones that sneak under the bed. They need a monster to scare them away.” Tuft sits up very straight. “A JOB? For a monster? For ME?”',
  'Tuft practices, very seriously, in front of a mirror. “Shoo, bad dreams!” Squeak! And the bad dreams, who are tiny and jumpy and scared of absolutely everything, run away! Help Tuft. Say it as loud as you can: Shoo, bad dreams!',
  'Now, every night, Tuft guards {name}’s bed, standing tall on the pillow. Pink claws ready. Both teeth showing. A great big roar would wake up the whole house, and the neighbors. But a squeak? A squeak is exactly right.',
  'So it’s true after all. I AM the scariest monster in the whole world. To bad dreams. You can close the book now. Goodnight. I’m on duty. And I’m not sulking anymore. Well, only a very, very tiny bit.',
];

export default {
  id: 'are-you-sure-youre-a-monster',
  title: 'Are You Sure You’re a Monster?',
  mood: 'daytime',
  genre: 'funny',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'grumpy-heart'],
  blurb:
    'Tuft insists to the reader that it is the SCARIEST monster ever. Two tiny teeth, pink claws and a roar that squeaks say otherwise, until {name} finds Tuft the perfect job.',
  lesson: 'Being yourself, squeak and all, can be exactly what someone needs.',
  artStyle:
    'Bold, simple picture-book art in thick crayon lines and flat bright color on a plain off-white background, with lots of empty page so the monster can talk straight out of the book: Tuft is a small, round, very fuzzy purple monster with one floppy ear, two tiny white teeth, big round eyes and stubby claws painted bubblegum pink with glitter. Big hand-lettered words for ROAR and squeak. Tuft sulks in the corner of the page, peeks around the gutter and stands on the bed pillow at night. The bad dreams are little grey grumbly puffs with worried faces, never frightening. Purple, pink and sunny yellow on cream; cheeky, warm and funny.',
  scenes: [
    'Tuft holding up both paws: STOP!',
    'Tuft puffing out its fuzzy chest, trying to look huge.',
    'A close-up of Tuft’s two tiny teeth.',
    'Tuft proudly showing glittery pink claws.',
    'Tuft mid-ROAR; a tiny “squeak” floating out.',
    'Tuft leaning out of the page, asking the reader to shake the book.',
    'Tuft sulking in the corner of the page, arms crossed.',
    '{name} talking to Tuft, who peeks out of the corner.',
    'Tuft sitting up straight, eyes shining: a JOB?',
    'Tuft squeaking; little grey bad-dream puffs scattering.',
    'Tuft standing guard on {name}’s pillow at night.',
    'Tuft saluting goodnight, a little bit smug.',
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
      ask: 'Tuft wants to know: is {name} scared?',
      options: [
        {
          icon: '😨',
          label: 'A little bit?',
          line: '“Um... a little bit?” says {name}. Tuft looks very pleased.',
        },
        {
          icon: '😄',
          label: 'Not scared at all',
          line: '“Not scared at all,” says {name}. Tuft looks very cross.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should Tuft wear for the helper job? {name} gets to pick.',
      options: [
        {
          icon: '🦸',
          label: 'A tiny cape',
          line: 'Tuft ties on a tiny cape. Very official.',
        },
        {
          icon: '⭐',
          label: 'A glowing badge',
          line: 'Tuft pins on a glowing star badge. Very official.',
        },
      ],
    },
  ],
} satisfies StarterStory;
