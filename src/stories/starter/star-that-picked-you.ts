import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Luna says, “Listen.”',
  'Hello, baby {name}!',
  'Who will watch?',
  '“Pick me! I’m big!”',
  '“Pick me! I’m fast!”',
  '“Pick me! I stay!”',
  'Tiny star. Flicker!',
  '“Every night.”',
  '“Yes!” say the stars.',
  'A bit brighter.',
  'Look! Flicker!',
  'Goodnight, star.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime. Luna the star pup lies down by your feet. “Do you want a story, {name}?” she asks. “It’s about the night you were born.”',
  '“On that night,” says Luna, “the sky was very quiet. All the stars looked down. They saw a new baby. It was you!”',
  '“The stars wanted to take care of you. But only one star could do it. So they all came together to pick one.”',
  '“‘Pick me!’ said the biggest star. ‘I’m the biggest star in the sky!’ She was so loud!”',
  '“Then a comet flew by. ‘Pick me!’ he said. ‘I’m so fast! I can go anywhere!’ But he was late for the meeting.”',
  '“‘Pick me,’ said the North Star. ‘I never move. I stay in the same place all night.’”',
  '“There was a tiny star in the back. It was scared to talk. When it’s scared, its light goes on and off, on and off.”',
  '“‘I’m not big,’ said the tiny star. ‘I’m not fast. But I’ll shine for {name} every night.’”',
  '“‘Every night?’ asked the other stars. ‘Even when {name} is all grown up?’ ‘Yes,’ said the tiny star. ‘Every night!’”',
  '“So all the stars picked the tiny star. And it came to live right over your house.”',
  '“Look out the window, {name},” says Luna. “Do you see a star that blinks on and off? That’s the one! That’s your star.”',
  '“It shines for you every night,” says Luna. “Wave goodnight to it.” Now you can go to sleep. Your star is looking after you.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Luna the star pup curls up at the end of {name}’s bed. “Shall I tell you about the night you were born?”',
  '“That night,” says Luna, “the whole sky went quiet. Every star leaned down to look. A brand-new person had arrived.”',
  '“So the stars held a meeting on the edge of the Milky Way. Who would watch over this new little person?”',
  '“The biggest star boomed, ‘Pick me! I am the biggest star in the sky!’ And she said it twice, in case anyone missed it.”',
  '“Then a comet zoomed in, late, with its long tail. ‘Sorry! Pick me! I am the fastest! I can go anywhere!’”',
  '“The North Star spoke slowly. ‘Pick me. I never move. I stay in one place all night.’ Her neck was a bit stiff from looking ahead.”',
  '“Then, at the very back, a tiny star flickered. It always flickered when it was nervous. Flick, flick, flicker.”',
  '“‘I am not big,’ said the tiny star. ‘I am not fast. But I will glow a little brighter for {name}, every single night.’”',
  '“The stars whispered. ‘Every night? Even when {name} is grown up?’ ‘Every night,’ said the tiny star. ‘Forever, and a bit more.’”',
  '“So all the stars said yes. And the tiny star took its place, right above your window. Still flickering, a little.”',
  'Luna lifts the curtain with her nose. “Look, {name}. Which one is flickering? Yes. That one. It picked you.”',
  '“Every night since, it has glowed a tiny bit brighter, just for you.” Luna yawns. “Wave goodnight, {name}. Your star is watching.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Luna the star pup turns around twice and curls up at the end of {name}’s bed, her tail glowing softly. “Shall I tell you a true story?” she whispers. “About the night you were born?”',
  '“That night,” says Luna, “the whole sky went quiet. The wind stopped. The owls stopped. Every star in the sky leaned down to look, because a brand-new person had just arrived. You.”',
  '“So the stars held a meeting, right on the shining edge of the Milky Way. There was only one question. Who would get to watch over this new little person, every night?”',
  '“The biggest star went first. ‘Pick me!’ she boomed. ‘I am the biggest star in the whole sky!’ Then she said it again, a little louder, in case anyone at the back had missed it.”',
  '“Then a comet zoomed in, late, with its long, swishy tail. Comets are nearly always late. ‘Sorry, sorry! Pick me! I am the fastest! I can go anywhere in the sky!’”',
  '“Then the North Star spoke, slowly. ‘Pick me. I never move. I stay in one place all night long, so everyone can find me.’ She had stayed still so long her neck was a bit stiff.”',
  '“Then, at the very back, a tiny star flickered. It always flickered when it was nervous, which was most of the time. Flick, flick, flicker. The big stars looked at it. It flickered more.”',
  '“‘I am not big,’ said the tiny star. ‘And I am not fast. And I wobble. But I promise to glow a little brighter for {name}, every single night, for as long as there are nights.’”',
  '“The stars whispered together. ‘Every night? Even when {name} is all grown up?’ ‘Every night,’ said the tiny star. ‘Forever. And then a little bit more than forever.’”',
  '“So all the stars said yes, even the biggest one. And the tiny star took its place, right above your window. And it was so happy, it flickered all night long.”',
  'Luna lifts the corner of the curtain with her nose. “Look out there, {name}. Can you see one that flickers, just a little? Yes. That one. That is the star that picked you.”',
  '“Every night since, it has glowed a tiny bit brighter. Too tiny to see, but it has.” Luna yawns a long, glowing yawn. “Wave goodnight, {name}. Your star is watching. Sleep now.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Luna the star pup turns around twice and curls up at the end of {name}’s bed, her tail glowing softly in the dark. “Shall I tell you a true story?” she whispers. “About the night you were born?”',
  '“That night,” says Luna, “the whole sky went quiet. The wind stopped. The owls stopped. Every star in the sky leaned down to look, because a brand-new person had just arrived in the world. You.”',
  '“So the stars held a meeting, right on the shining edge of the Milky Way, where it is all sparkly and crowded. There was only one question. Who would get to watch over this new little person, every night?”',
  '“The biggest star went first. ‘Pick me!’ she boomed. ‘I am the biggest star in the whole sky!’ Then she said it again, a little louder, in case anyone at the very back had missed it. Nobody had.”',
  '“Then a comet zoomed in, late, with its long, swishy tail. Comets are nearly always late. They have such long loops to travel. ‘Sorry, sorry! Pick me! I am the fastest! I can go anywhere in the sky!’”',
  '“Then the North Star spoke, slowly. ‘Pick me. I never move. I stay in one place all night long, so everyone can find me.’ She had stayed still for so long that her neck was a bit stiff.”',
  '“Then, at the very back, a tiny star flickered. It always flickered when it was nervous, which was most of the time. Flick, flick, flicker. The big stars turned to look at it. So it flickered even more.”',
  '“‘I am not big,’ said the tiny star. ‘And I am not fast. And I wobble when I shine. But I promise to glow a little brighter for {name}, every single night, for as long as there are nights.’”',
  '“The stars whispered together, a soft silver hum. ‘Every night? Even when {name} is all grown up and tall?’ ‘Every night,’ said the tiny star. ‘Forever. And then a little bit more than forever.’”',
  '“So all the stars said yes, even the biggest one, who said it twice. And the tiny star took its place, right above your window. And it was so happy that it flickered all night long.”',
  'Luna lifts the corner of the curtain with her nose. “Look out there, {name}. Can you see one that flickers, just a little, like it is waving? Yes. That one. That is the star that picked you.”',
  '“Every night since, it has glowed a tiny bit brighter. Too tiny for anyone to see, but it has.” Luna yawns a long, glowing yawn. “Wave goodnight, {name}. Your star is watching. Sleep now.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Luna the star pup turns around twice and curls up at the end of {name}’s bed, her tail glowing softly in the dark like a little lamp. “Shall I tell you a true story?” she whispers. “The one about the night you were born?”',
  '“That night,” says Luna, “the whole sky went quiet. The wind stopped blowing. The owls stopped hooting. Every star in the sky leaned down to look, because a brand-new person had just arrived in the world. You.”',
  '“So the stars held a meeting, right on the shining edge of the Milky Way, where it is sparkly and very crowded. There was only one question on the list. Who would get to watch over this new little person, every single night?”',
  '“The biggest star went first, of course. ‘Pick me!’ she boomed. ‘I am the biggest star in the whole sky!’ Then she said it again, a little louder, in case anyone at the very back had missed it. Nobody had missed it.”',
  '“Then a comet zoomed in, late, with its long, swishy, glittering tail. Comets are nearly always late. They have such enormous loops to travel. ‘Sorry, sorry! Pick me! I am the fastest! I can go anywhere in the sky!’”',
  '“Then the North Star spoke, very slowly. ‘Pick me. I never move. I stay in one place all night long, so travelers can always find me.’ She had stayed still for so very long that her neck was a little bit stiff.”',
  '“Then, at the very back, a tiny star flickered. It always flickered when it was nervous, which was most of the time. Flick, flick, flicker. The big stars all turned around to look at it. So, naturally, it flickered even more.”',
  '“‘I am not big,’ said the tiny star, in a tiny voice. ‘And I am not fast. And I wobble when I shine. But I promise to glow a little brighter for {name}, every single night, for as long as there are nights.’”',
  '“The stars whispered together, a soft silver hum across the sky. ‘Every night? Even when {name} is all grown up and tall and busy?’ ‘Every night,’ said the tiny star. ‘Forever. And then a little bit more than forever.’”',
  '“So all the stars said yes, even the biggest one, who said it twice. And the tiny star took its place, right above your window, where it could see you best. And it was so happy that it flickered all night long.”',
  'Luna lifts the corner of the curtain with her nose. “Look out there, {name}. Can you find one that flickers, just a little, as if it is waving hello? Yes. That one. The wobbly one. That is the star that picked you.”',
  '“Every night since, it has glowed a tiny bit brighter. Too tiny for anyone to see, but it has, every night, without missing one.” Luna yawns a long, glowing yawn. “Wave goodnight, {name}. Your star is watching. Sleep now.”',
];

export default {
  id: 'star-that-picked-you',
  title: 'The Star That Picked You',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'tender-lyrical',
  touches: ['you-can-be', 'love-game'],
  blurb:
    'Luna tells {name} the story of the night {name} was born, when every star wanted the job of watching over this new little person, and one tiny, wobbly star won with a promise.',
  lesson: 'You are loved more and more every single night, not for being big, but for being you.',
  artStyle:
    'Soft, glowing bedtime art in deep indigo watercolor with gold-leaf stars and gentle crayon texture, told as a story inside a story: a cozy child’s bedroom with a curtain and a window, and Luna, a small grey wolf pup with a glowing gold star on her head and a softly glowing tail, curled at the end of the bed; then the storybook sky, where stars have sleepy, kind faces: a huge round boastful golden star, a rushing comet with a long glitter tail, a calm silvery North Star holding very still, and one tiny, wobbly, flickering star with little motion lines around it. The Milky Way is a creamy ribbon across the sky. Indigo, plum, warm gold and moonlight cream. The last page returns to the dark window with the tiny star shining just above it.',
  scenes: [
    'A dim bedroom: Luna the glowing star pup curling up at the end of the child’s bed, ready to tell a story.',
    'The night sky going hushed; every star leaning down toward a tiny lit window.',
    'Stars gathered for a meeting on the edge of the creamy Milky Way.',
    'The biggest golden star booming, puffing itself up.',
    'A comet zooming in late with a long glittering tail.',
    'The calm silver North Star holding very still, a little stiff.',
    'A tiny star at the back, flickering nervously, with wobble lines around it.',
    'The tiny star making its promise; the other stars listening.',
    'The stars whispering together in a soft silver hum.',
    'The tiny star settling into place just above the child’s window, flickering happily.',
    'Luna lifting the curtain with her nose; the child looking out at one flickering star.',
    'The child waving goodnight; the tiny star glowing; Luna asleep at the foot of the bed.',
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
      ask: 'Which star does {name} think will win?',
      options: [
        {
          icon: '🌟',
          label: 'The biggest',
          line: '“The biggest one!” guesses {name}. Luna’s ears twitch. “Let’s see…”',
        },
        {
          icon: '☄️',
          label: 'The fastest',
          line: '“The fastest one!” guesses {name}. Luna’s ears twitch. “Let’s see…”',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} say hello to the little star?',
      options: [
        {
          icon: '😘',
          label: 'Blow a kiss',
          line: '{name} blows a kiss toward the window. Somewhere out there, something flickers.',
        },
        {
          icon: '😉',
          label: 'Wink back',
          line: '{name} winks one eye at the window. Somewhere out there, something flickers.',
        },
      ],
    },
  ],
} satisfies StarterStory;
