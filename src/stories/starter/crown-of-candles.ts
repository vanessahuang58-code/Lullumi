import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lucia Day. So dark!',
  'A crown of lights.',
  'Astrid leads.',
  'Blink! Lights out!',
  'Bump! Oops!',
  'Too dark!',
  'Oh, Astrid.',
  '{name} sees a switch.',
  'Click! Glow!',
  'Sing, sing.',
  'Saffron buns. Yum.',
  'Sleepy Lumi. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Astrid in Sweden. It’s winter. The sun goes down very early here, so it’s dark a lot.',
  'Today is Lucia Day. It’s a day to bring light! One girl wears a white dress and a crown with lights on it. She leads a procession. That’s a long line of people.',
  'This year, that girl is Astrid! She will walk first, and the singers will walk behind her.',
  'The hall is dark. Astrid walks in. But then, blink, blink! The lights on her crown go out!',
  'Now it’s so dark that nobody can see. Bump! Oops! The singers bump into each other!',
  'They all have to stop. They can’t see which way to go.',
  '“My crown is broken,” whispers Astrid. She is sad.',
  '{name} looks at the back of the crown. There’s a tiny switch. It isn’t pushed all the way on!',
  '{name} pushes the switch. Click! The crown lights up again!',
  'Now Astrid can lead the way. Everyone sings a soft, slow song.',
  'Then they all eat sweet buns.',
  'Lumi falls asleep by the warm lights. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Sweden, in December, the days are short and very dark. The sun goes down in the middle of the afternoon!',
  'So on December 13, Lucia Day, people bring light. A girl called Lucia wears a white gown and a crown of candle lights, and leads a line of singers.',
  'This year, Astrid gets to be Lucia at the church concert! Her crown has little lights that look just like candles.',
  'The hall goes dark. Astrid walks in first, slow and proud. But then… blink, blink! Her crown lights go out!',
  'Now it’s so dark that the singers bump into each other. Bump! Oops! A star on a stick pokes a hat. Lumi steps on a toe.',
  'The singers stop. Nobody can see the way to the front.',
  '“My crown is broken,” whispers Astrid. “Now there’s no light.”',
  'Then {name} notices something small. On the back of the crown is a tiny switch, pushed only halfway. Astrid’s braid must have bumped it!',
  '{name} pushes it all the way. Click! The crown glows bright and golden again.',
  'Astrid leads the way, and everyone sings the soft, slow Lucia song. The whole hall glows.',
  'Afterward, they share saffron buns, curled like an S, with raisins for eyes, and warm cocoa.',
  'Lumi curls up by the warm, glowing lights and falls fast asleep. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Sweden, in December, the days are short and very dark. The sun goes down in the middle of the afternoon, and it doesn’t come back until late morning!',
  'So on December 13, Lucia Day, people bring light into the dark. A girl called Lucia wears a long white gown, a red sash and a crown of candle lights, and leads a line of singers.',
  'This year, Astrid gets to be Lucia at the church concert! Her crown has little lights that look just like real candles, and she has practiced for weeks.',
  'The hall goes dark and quiet. Astrid walks in first, slow and proud, with the singers behind her. But then… blink, blink! Her crown lights go out!',
  'Now it’s so dark that the singers bump into each other. Bump! Oops! A star boy’s star on a stick pokes a pointy hat. Lumi steps on someone’s toe.',
  'The singers stop. The hall is so dark that nobody can see the way to the front.',
  '“My crown is broken,” whispers Astrid. “Lucia is supposed to bring the light.”',
  'Then {name} notices something small. On the back of the crown is a tiny switch, pushed only halfway. Astrid’s long braid must have bumped it!',
  '{name} pushes it all the way. Click! The crown glows bright and golden again, like a ring of little suns.',
  'Astrid leads the way, and everyone sings the soft, slow Lucia song. The whole hall glows, and the grown-ups smile.',
  'Afterward, they share saffron buns, golden and curled like an S, with raisins for eyes, and cups of warm cocoa.',
  'Lumi curls up by the warm, glowing lights, and with a happy sigh, falls fast asleep. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Sweden, in December, the days are short and very dark. The sun goes down in the middle of the afternoon, and it doesn’t come back until late the next morning!',
  'So on December 13, Lucia Day, people bring light into the dark. A girl called Lucia wears a long white gown, a red sash and a crown of candle lights, and leads a line of singers in white, carrying candles.',
  'This year, Astrid gets to be Lucia at the church concert! Her crown has little lights that look just like real candles but are safe and cool, and she has practiced the songs for weeks.',
  'The hall goes dark and quiet. Astrid walks in first, slow and proud, with the singers behind her. But then… blink, blink, blink! Her crown lights go out, one by one!',
  'Now it’s so dark that the singers bump into each other. Bump! Oops! A star boy’s star on a stick pokes a pointy hat, and Lumi steps on somebody’s toe.',
  'The singers stop. The hall is so dark that nobody can see the way to the front, and somebody giggles nervously.',
  '“My crown is broken,” whispers Astrid. “Lucia is supposed to bring the light, and now there isn’t any.”',
  'Then {name} notices something small. On the back of the crown is a tiny switch, pushed only halfway. Astrid’s long braid must have bumped it when she turned her head!',
  '{name} pushes it all the way. Click! The crown glows bright and golden again, like a ring of little suns.',
  'Astrid leads the way, and everyone sings the soft, slow Lucia song about light in the darkest night. The whole hall glows, and the grown-ups smile.',
  'Afterward, they share saffron buns, golden and curled like an S, with raisins for eyes, gingerbread cookies and cups of warm cocoa.',
  'Lumi curls up by the warm, glowing lights, and with a happy, sleepy sigh, falls fast asleep. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Sweden, in December, the days are short and very dark. In the north, the sun hardly comes up at all, and even in the south it goes down in the middle of the afternoon!',
  'So on December 13, Lucia Day, people bring light into the dark. A girl called Lucia wears a long white gown, a red sash and a crown of candle lights, and leads a line of singers in white, carrying candles and stars.',
  'This year, Astrid gets to be Lucia at the church concert! Her crown has little lights that look just like real candles but are safe and cool, and she has practiced the songs every evening for weeks.',
  'The hall goes dark and quiet. Astrid walks in first, slow and proud, with the singers behind her. But then… blink, blink, blink! Her crown lights go out, one by one!',
  'Now it’s so dark that the singers bump into each other. Bump! Oops! A star boy’s star on a stick pokes a pointy hat, a candle wobbles, and Lumi steps on somebody’s toe.',
  'The singers stop. The hall is so dark that nobody can see the way to the front, and somebody giggles nervously in the shadows.',
  '“My crown is broken,” whispers Astrid. “Lucia is supposed to bring the light, and now there isn’t any at all.”',
  'Then {name} notices something small. On the back of the crown is a tiny switch, pushed only halfway. Astrid’s long braid must have bumped it when she turned her head!',
  '{name} pushes it all the way. Click! The crown glows bright and golden again, like a ring of little suns shining in the dark.',
  'Astrid leads the way, and everyone sings the soft, slow Lucia song about light coming in the darkest night. The whole hall glows, and the grown-ups smile, and some of them wipe their eyes.',
  'Afterward, they share saffron buns, golden and curled like an S, with raisins for eyes, thin gingerbread cookies and cups of warm cocoa.',
  'Lumi curls up by the warm, glowing lights, and with a happy, sleepy sigh, falls fast asleep, dreaming of saffron buns. Goodnight, {name}.',
];

export default {
  id: 'crown-of-candles',
  title: 'The Crown of Candles',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'On Lucia Day in Sweden, Astrid leads the singers in a crown of candle lights to bring light into the dark. But in the middle of the dark hall, her crown blinks out!',
  lesson: 'Even a little light can help everyone find the way.',
  artStyle:
    'Soft, glowing Swedish picture-book art with deep blue winter shadows and warm golden light: a wooden church hall on a dark snowy December evening, a girl in a long white gown with a red sash and a crown of candle-shaped lights, a line of children in white carrying candles, boys in pointy white hats holding stars on sticks, red wooden houses and snow outside the windows, a table of golden S-shaped saffron buns with raisins, gingerbread and cocoa. Calm, peaceful and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A dark, snowy Swedish town in the afternoon.',
    'A girl in white with a crown of candle lights.',
    'Astrid trying on her Lucia crown.',
    'The crown lights blinking out in the dark hall.',
    'Singers bumping in the dark; a star on a stick poking a hat.',
    'The dark hall; nobody can see the way.',
    'Astrid whispering in the dark.',
    'A tiny switch on the back of the crown.',
    'Click! The crown glowing golden.',
    'Astrid leading the glowing procession, everyone singing.',
    'Saffron buns, gingerbread and cocoa.',
    'Lumi asleep by the warm lights.',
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
      ask: 'What should {name} carry in the procession: a little candle light, or a star on a stick?',
      options: [
        {
          icon: '🕯️',
          label: 'A candle light',
          line: '{name} holds a little candle light, warm and steady.',
        },
        {
          icon: '⭐',
          label: 'A star on a stick',
          line: '{name} holds a golden star on a stick, high up like a real star.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Astrid: shake the crown, or tap it gently?',
      options: [
        {
          icon: '🫨',
          label: 'Shake it',
          line: '{name} gives the crown a little shake. Rattle! Still dark.',
        },
        {
          icon: '👆',
          label: 'Tap it',
          line: '{name} taps the crown gently. Flicker… and dark again.',
        },
      ],
    },
  ],
} satisfies StarterStory;
