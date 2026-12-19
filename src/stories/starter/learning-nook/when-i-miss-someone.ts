import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about missing someone who lives far away, guided by
// Dream the bunny, whose grandma lives far across the sea and whose cousin is
// the Moon Rabbit: missing someone comes from loving them; it can feel like a
// heavy heart, a lump in the throat or tears, and crying is okay and can
// help let the feeling out; talking about it helps; looking at photos and
// keepsakes brings back happy memories; making drawings and letters and
// posting them keeps people close; video calls let us see faces far away,
// and time zones mean it might be morning there when it's bedtime here;
// everyone on Earth sees the same Moon; counting sleeps on a calendar and
// planning a visit gives something to look forward to; love doesn't get
// smaller with distance.
//
// Based on child-development guidance from: KidsHealth (Nemours), "Feeling
// Sad" and "Moving"; Zero to Three, "Separation" guidance; American Academy
// of Pediatrics (HealthyChildren.org); NASA Space Place, "The Moon" and
// "What is a time zone?" This book is about people who live far away, not
// about loss.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Dream. I miss Grandma.',
  'Missing means I love her!',
  'Heavy heart. Tears. Okay.',
  'I say, “I miss her.”',
  'Look! Photos!',
  'Draw! Post!',
  'Ring ring! Hi, Grandma!',
  'Same moon! Wave!',
  'Count the sleeps!',
  'Love goes far, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. My grandma lives far, far away. I miss her!',
  'Missing someone is a feeling. It comes from loving them very much.',
  'When I miss Grandma, my heart feels heavy and I want to cry. Crying is okay.',
  'It helps to say it: “I miss Grandma.” Then someone can give you a hug.',
  'I look at photos of Grandma and me. I remember baking carrot cake together!',
  'I draw Grandma a picture and post it to her. She’ll get it in a few days!',
  'Ring ring! A video call! When it’s bedtime here, it’s breakfast time for Grandma.',
  'Grandma and I see the same moon. We wave at it, and it’s like waving to each other!',
  'I count the sleeps on my calendar until Grandma comes to visit.',
  'Love can stretch all the way across the world. Goodnight, Grandma. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. My grandma lives far, far away, across the sea. And my cousin lives even farther, on the Moon! Today I miss Grandma so much, my ears are drooping.',
  'Missing someone is a feeling. It comes from loving them. The more you love someone, the more you can miss them. So missing is really a kind of love!',
  'When I miss Grandma, my heart feels heavy, my throat feels lumpy, and sometimes I cry. Crying is okay. Tears can help let a big feeling out.',
  'It helps to say it out loud: “I miss Grandma.” Then the people around you know, and they can listen, or give you a big hug.',
  'I look at photos of Grandma and me, and I hold the soft scarf she gave me. I remember baking carrot cake together, and the flour on her nose!',
  'I draw Grandma a picture of us and write “I love you” on it. Then we post it. In a few days, it will be in her hands, all the way over there!',
  'Ring ring! A video call! I can see Grandma’s face and show her my wobbly tooth. When it’s bedtime here, it’s breakfast time for Grandma. The world is that big!',
  'Grandma and I see the very same Moon. When I wave at it, she waves at it too, and my cousin, the Moon Rabbit, waves back from up there!',
  'I count the sleeps on my calendar until Grandma comes to visit. We’re making a list of things to do together. Number one: carrot cake!',
  'Love can stretch all the way across the world, and all the way to the Moon, and it never gets thinner. Goodnight, Grandma. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. My grandma lives far, far away, across the sea, in the town where I was born. And my cousin lives even farther, on the Moon! Today I miss Grandma so much, my ears are drooping and my nose won’t wiggle.',
  'Missing someone is a feeling. It comes from loving them. The more you love someone, the more you can miss them when they’re not here. So missing is really love that has nowhere to go for a moment.',
  'When I miss Grandma, my heart feels heavy, my throat feels lumpy, and sometimes I cry. Crying is okay, for bunnies, kids and grown-ups. Tears can help let a big feeling out, and afterwards you often feel a little lighter.',
  'It helps to say it out loud: “I miss Grandma.” Then the people around you know what’s wrong. They can listen, tell you a story about her, or give you a big, squeezy hug.',
  'I look at photos of Grandma and me, and I hold the soft scarf she gave me. It still smells a bit like her kitchen. I remember baking carrot cake together, and the flour on her nose! Happy memories are like little treasures you keep inside.',
  'I draw Grandma a picture of us and write “I love you” on it. Then we put it in an envelope, add a stamp and post it. It travels by van and plane, and in a few days, it will be in her hands, all the way over there!',
  'Ring ring! A video call! I can see Grandma’s face and show her my wobbly tooth. The Earth spins, so when it’s bedtime here, it’s breakfast time where Grandma lives. Those are called time zones!',
  'Grandma and I see the very same Moon. There’s only one Moon for the whole world. When I wave at it, I know she’ll wave at it too, and my cousin, the Moon Rabbit, waves back from up there!',
  'I count the sleeps on my calendar until Grandma comes to visit, and cross one off every morning. We’re making a list of things to do together. Number one: carrot cake! Having something to look forward to helps.',
  'Love can stretch all the way across the world, and all the way to the Moon, and it never gets thinner, however far it goes. Missing someone means you have someone wonderful to miss. Goodnight, Grandma. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. My grandma lives far, far away, across the sea, in the town where I was born. And my cousin lives even farther, on the Moon! Today I miss Grandma so much, my ears are drooping, my nose won’t wiggle, and even my favourite carrot doesn’t taste right.',
  'Missing someone is a feeling. It comes from loving them. The more you love someone, the more you can miss them when they’re not here. So missing is really love that has nowhere to go for a moment. Lots of people feel it: kids whose friends move away, grandparents, even astronauts in space!',
  'When I miss Grandma, my heart feels heavy, my throat feels lumpy, and sometimes I cry. Crying is okay, for bunnies, kids and grown-ups. Tears can help let a big feeling out, and afterwards you often feel a little lighter, like after rain.',
  'It helps to say it out loud: “I miss Grandma.” Keeping a big feeling secret makes it heavier. When you say it, the people around you know what’s wrong. They can listen, tell you a story about her, or give you a big, squeezy hug.',
  'I look at photos of Grandma and me, and I hold the soft scarf she gave me. It still smells a bit like her kitchen. I remember baking carrot cake together, and the flour on her nose! Happy memories are like little treasures you keep inside, and you can take them out whenever you like.',
  'I draw Grandma a picture of us and write “I love you” on it. Then we put it in an envelope, add a stamp and post it. It travels by van and plane, maybe thousands of kilometres, and in a few days, it will be in her hands, all the way over there!',
  'Ring ring! A video call! I can see Grandma’s face and show her my wobbly tooth. The Earth spins, so the Sun rises at different times in different places. When it’s bedtime here, it’s breakfast time where Grandma lives. Those are called time zones!',
  'Grandma and I see the very same Moon. There’s only one Moon for the whole world, and everyone, everywhere, looks up at it. When I wave at it, I know she’ll wave at it too, and my cousin, the Moon Rabbit, waves back from up there!',
  'I count the sleeps on my calendar until Grandma comes to visit, and cross one off every morning. We’re making a list of things to do together. Number one: carrot cake! Having something to look forward to helps the waiting feel shorter.',
  'Love can stretch all the way across the world, and all the way to the Moon, and it never gets thinner, however far it goes. Missing someone means you have someone wonderful to miss. Goodnight, Grandma, far away. Goodnight, {name}, right here.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. My grandma lives far, far away, across the sea, in the town where I was born, before my family moved here. And my cousin lives even farther, on the Moon! Today I miss Grandma so much, my ears are drooping, my nose won’t wiggle, and even my favourite carrot doesn’t taste right.',
  'Missing someone is a feeling. It comes from loving them. The more you love someone, the more you can miss them when they’re not here. So missing is really love that has nowhere to go for a moment. Lots of people feel it: kids whose best friends move away, families who live in different countries, even astronauts on the space station!',
  'When I miss Grandma, my heart feels heavy, my throat feels lumpy, and sometimes I cry. Crying is okay, for bunnies, kids and grown-ups. Tears can help let a big feeling out, and afterwards you often feel a little lighter and calmer, like the air after rain.',
  'It helps to say it out loud: “I miss Grandma.” Keeping a big feeling secret makes it heavier. When you say it, the people around you know what’s wrong. They can listen, tell you a story about her, or give you a big, squeezy hug. Sometimes they miss her too, and you can miss her together.',
  'I look at photos of Grandma and me, and I hold the soft scarf she gave me. It still smells a bit like her kitchen, and smells are great at bringing back memories. I remember baking carrot cake together, and the flour on her nose! Happy memories are like little treasures you keep inside, and you can take them out whenever you like.',
  'I draw Grandma a picture of us and write “I love you” on it. Then we put it in an envelope, add a stamp and post it. It travels by van, sorting machine and plane, maybe thousands of kilometres, and in a few days, it will be in her hands, all the way over there! A letter is something she can hold and keep.',
  'Ring ring! A video call! I can see Grandma’s face and show her my wobbly tooth. The Earth spins, so the Sun rises at different times in different places. When it’s bedtime here, it’s breakfast time where Grandma lives. Those are called time zones, so we pick a time when we’re both awake!',
  'Grandma and I see the very same Moon. There’s only one Moon for the whole world, and everyone, everywhere, looks up at it, even if at different times of night. When I wave at it, I know she’ll wave at it too, and my cousin, the Moon Rabbit, waves back from up there!',
  'I count the sleeps on my calendar until Grandma comes to visit, and cross one off every morning. We’re making a list of things to do together. Number one: carrot cake! Having something to look forward to helps the waiting feel shorter and the missing feel softer.',
  'Love can stretch all the way across the world, and all the way to the Moon, and it never gets thinner, however far it goes. Missing someone means you have someone wonderful to miss, and they’re probably missing you too. Goodnight, Grandma, far away. Goodnight, {name}, right here.',
];

export default {
  id: 'when-i-miss-someone',
  title: 'When I Miss Someone',
  mood: 'daytime',
  genre: 'learnFeelings',
  blurb:
    'Dream the bunny misses her grandma, who lives far across the sea, so she and {name} learn what missing someone really means, and what helps: saying it out loud, photos and memories, a drawing in the post, a video call across time zones, waving at the same Moon, and counting the sleeps.',
  lesson:
    'Feelings facts: missing someone comes from loving them; it can feel like a heavy heart, a lump in the throat or tears, and crying is okay and can help; saying the feeling out loud lets others help; photos, keepsakes and smells bring back happy memories; drawings and letters keep people connected; video calls work across time zones because the Earth spins and the Sun rises at different times in different places; there is one Moon that everyone can see; counting days and planning a visit gives something to look forward to. Love doesn’t get smaller with distance.',
  artStyle:
    'Tender, cosy feelings picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending under a big moon), with a moon-garden palette: soft jade, moon silver, warm peach, carrot orange and night blue, with a little border of hearts and tiny moons. Dream is a white bunny with long ears that droop when she is sad and perk up when she feels better, wearing a soft knitted scarf from her grandma. Grandma Bun is a kind older bunny with round glasses and a flowery apron, seen far away across a sea, in photos and on a video call. The pages show Dream with drooping ears at a window, a heart full of love with a long string, a gentle tear, a hug, a photo album and the scarf, drawing a picture and posting it, a video call with Grandma at breakfast while Dream is in pyjamas, Dream waving at a big Moon with the Moon Rabbit waving back, a calendar with sleeps crossed off, and Dream asleep with the scarf under the Moon.',
  scenes: [
    'Dream the bunny at a window with drooping ears, looking out across the sea; the child sitting beside her.',
    'A big, warm heart full of love, with a soft line stretching from it far across the sea to a little house.',
    'Dream with one gentle tear, holding her scarf, the child holding Dream’s paw.',
    'Dream saying “I miss Grandma,” and her family gathering round for a big, squeezy hug.',
    'A photo album open on a rug: Dream and Grandma Bun baking carrot cake, flour on Grandma’s nose.',
    'Dream drawing a picture with “I love you” on it, then dropping the envelope into a red postbox.',
    'A video call on a screen: Grandma Bun eating breakfast in the sunshine, Dream in pyjamas at night, both waving.',
    'Dream waving up at a big, glowing Moon, and a tiny Moon Rabbit waving back from the Moon.',
    'A calendar on the wall with sleeps crossed off and a carrot cake drawn on the visiting day.',
    'Dream asleep under the moonlight, wrapped in Grandma’s scarf, a little smile on her face.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'What should {name} make for someone who lives far away: a bright drawing, or a little letter?',
      options: [
        {
          icon: '🖍️',
          label: 'A drawing',
          line: '{name} draws a bright picture to post far away. Then, ring ring! Someone is calling!',
        },
        {
          icon: '✉️',
          label: 'A letter',
          line: '{name} writes a little letter with a big “I love you.” Then, ring ring! Someone is calling!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} whisper to the Moon for someone far away: “I love you,” or “See you soon”?',
      options: [
        {
          icon: '💗',
          label: '“I love you”',
          line: '{name} whispers “I love you” to the Moon. Dream whispers it too. Now, how many sleeps until a visit?',
        },
        {
          icon: '👋',
          label: '“See you soon”',
          line: '{name} whispers “See you soon” to the Moon. Dream whispers it too. Now, how many sleeps until a visit?',
        },
      ],
    },
  ],
  voice: 'letters',
  touches: ['feelings-strategy', 'big-little-moments', 'talks-to-reader'],
} satisfies StarterStory;
