import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I’m a TV show! Tap!',
  'The {name} Show!',
  'Run! Swing! Jump!',
  'One more? Please?',
  'Slow boat. Drift…',
  'One more? Yaaawn.',
  'Episode three: yawn.',
  'Not sleepy. Yaaawn.',
  'The last one. Shh.',
  '{name} goes to sleep.',
  'In… out…',
  'Click. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello! Tonight I’m not a book. I’m a TV show! Do you want to turn me on? Then tap your nose!',
  'Da-da-DAAA! It’s The {name} Show! Here’s {name}! And here’s Luna the star pup. She runs around and around when she’s happy.',
  'Here’s the first show! Run through the jungle! Swing on a vine! Jump over the river! Hooray, we got the slipper back! The end!',
  'Wow, that was so good! Can we watch just one more? Please? Say yes! Did you say yes? I think you did!',
  'Here’s the next show. {name} and Luna are in a boat. It goes very, very slowly down the river. A frog waves to them.',
  'That was nice and slow. Can we watch one more? Whisper “one more.” I’m not sleepy. Yawn! No, not at all.',
  'Here’s the next show. Luna opens her mouth. Yaaawn. She closes it. The end! That was the whole show.',
  'That was very short! I’m still not sleepy. Are you? Show me your biggest yawn. Oh! Now I’m yawning, too.',
  'Okay. We can watch one last episode, and then it’s time for bed. An episode is one show. Rub your eyes, and the lights will go down.',
  'This is the last show. It’s called “{name} Goes to Sleep.” {name} gets into bed. Luna lies down by {name}’s feet.',
  'And now nothing happens. It’s so nice and quiet. Breathe in. Breathe out. Breathe in. Breathe out.',
  'The end. There are no more shows tonight. Now I’m going to turn off. Click! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello! Tonight I am not a book. Nope. Tonight I am a TV show. To switch me on, tap your nose. Go on. Tap!',
  'Da-da-DAAA! Welcome to The {name} Show! Starring {name}, and Luna the star pup, who chases her own tail when she’s excited. Which is always.',
  'Episode one: The Great Jungle Chase! Run through the ferns! Swing on a vine! Jump over the river! Luna spins in circles! Got the slipper! The end!',
  'Wow. That was GOOD. Please, please, please, just one more episode? Just one? Say yes. Say it! …Did you say yes? I’m sure you did.',
  'Episode two: The Very Slow Boat. {name} and Luna drift down a quiet river. A frog waves, slowly. The water goes lap… lap… lap.',
  'Ooh, that one was nice and drifty. Can we have one more? Turn the volume down first. Whisper “one more.” I’m not sleepy. Yaaawn. Not at all.',
  'Episode three: Luna Yawns. Luna opens her mouth. Yaaaaawn. She closes it. The end. That was the whole episode.',
  'Hmm. That was a short one. I am NOT sleepy, by the way. Not one bit. Show me your biggest yawn. …Oh. Now I’m doing one too.',
  'Okay. One more. The very last one, and the best one. Rub your eyes slowly, like you’re turning down the lights.',
  'The final episode: “{name} Goes to Sleep.” {name} snuggles under the blanket. Luna turns round three times and curls up at the end of the bed.',
  'And then… nothing happens. That’s the best part. Just breathing. In… and out. In… and out. Luna’s ears twitch, then stop.',
  'The end. No more episodes. Not even one. Not even a little one. I’m switching off now. Click. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello! Tonight I am not a book. Nope. Absolutely not. Tonight I am a TV show, with buttons and everything. To switch me on, tap your nose. Go on. Tap! Bzzzt!',
  'Da-da-DAAA! Welcome to The {name} Show! Starring {name}, and Luna the star pup, who chases her own tail whenever she gets excited. Which is always. She’s doing it now.',
  'Episode one: The Great Jungle Chase! Run through the giant ferns! Swing on a twisty vine! Jump over the muddy river! Luna spins so fast she gets dizzy! Got the slipper! The end!',
  'Wow. That was GOOD. Please, please, please, just one more episode? Just a tiny one? Say yes. Say it out loud! …Did you say yes? I think you did. I’m sure you did.',
  'Episode two: The Very Slow Boat. {name} and Luna drift down a wide, quiet river on a little wooden boat. A frog on a lily pad waves, very slowly. The water goes lap… lap… lap.',
  'Ooh, that one was nice and drifty. Can we have one more? But turn the volume down first. Whisper it: “one more.” I am not sleepy, by the way. Yaaawn. Not even slightly.',
  'Episode three: Luna Yawns. Luna opens her mouth, very wide. Yaaaaawn. Then she closes it. The end. That was the whole episode. Short, but very good acting.',
  'Hmm. That was a short one. I am NOT sleepy, in case you were wondering. Not one bit. Show me your biggest, widest yawn. …Oh no. Now I’m doing one too. Yaaawn.',
  'Okay. One more. The very last one, and the very best one. Dim the lights: rub your eyes slowly, like you’re turning down two little light switches. Slowly. That’s it.',
  'The final episode: “{name} Goes to Sleep.” {name} snuggles down under the soft blanket. Luna chases her tail, once, twice, three times, and curls up into a circle at the end of the bed.',
  'And then… nothing happens. That’s the very best part. Just breathing. In… and out. In… and out. Luna’s ears twitch once, and then they stop. The room is warm and still.',
  'The end. No more episodes. Not even one. Not even a teeny one. Please don’t ask. I’m switching off now… very… slowly. Click. Goodnight, {name}. Goodnight, Luna. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello! Tonight I am not a book. Nope. Absolutely not. Tonight I am a TV show, with buttons and a theme tune and everything. To switch me on, tap your nose. Go on. Tap! Bzzzt! It works!',
  'Da-da-DAAA! Welcome to The {name} Show! Starring {name}, and Luna the star pup, who chases her own tail whenever she gets excited. Which is always. She’s doing it right now. Hi, Luna.',
  'Episode one: The Great Jungle Chase! Run through the giant ferns! Swing on a twisty vine! Jump over the muddy river! Luna spins so fast she gets dizzy and falls into a flower! Got the slipper! The end!',
  'Wow. That was GOOD. Please, please, please, just one more episode? Just a tiny one? Say yes. Say it out loud! …Did you say yes? I think you did. I’m almost completely sure you did.',
  'Episode two: The Very Slow Boat. {name} and Luna drift down a wide, quiet river on a little wooden boat. A frog on a lily pad waves, very slowly. A heron stands on one leg. The water goes lap… lap… lap.',
  'Ooh, that one was nice and drifty. Can we have one more? But turn the volume down first. Whisper it: “one more.” I am not sleepy, by the way. Yaaawn. Not even slightly. That was a stretch.',
  'Episode three: Luna Yawns. Luna opens her mouth, very wide. Yaaaaawn. Then she closes it. The end. That was the whole episode. Short, but some of the best acting I have ever seen.',
  'Hmm. That was a short one. I am NOT sleepy, in case you were wondering. Not one bit. Show me your biggest, widest yawn. Go on. …Oh no. Now I’m doing one too. Yaaawn. That’s your fault.',
  'Okay. One more. The very last one, and the very best one. First, dim the lights: rub your eyes slowly, like you’re turning down two little light switches. Slowly. Slower. That’s it.',
  'The final episode: “{name} Goes to Sleep.” {name} snuggles down under the soft, heavy blanket. Luna chases her tail, once, twice, three times, and curls up into a perfect circle at the end of the bed.',
  'And then… nothing happens. That’s the very best part. Just breathing. In… and out. In… and out. Luna’s ears twitch once, and then they stop. The room is warm and still and quiet.',
  'The end. No more episodes. Not even one. Not even a teeny one. Please don’t ask. I’m switching off now… very… very… slowly. Click. Goodnight, {name}. Goodnight, Luna. Goodnight, everybody.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Hello! Tonight I am not a book. Nope. Absolutely not. Tonight I am a TV show, with buttons and a theme tune and a fancy swirly title. To switch me on, tap your nose. Go on. Tap! Bzzzt! It works! I knew it would.',
  'Da-da-DAAA! Welcome to The {name} Show! Starring {name}, and Luna the star pup, who chases her own tail whenever she gets excited. Which is always. She’s doing it right now, actually. Hi, Luna. Please stop.',
  'Episode one: The Great Jungle Chase! Run through the giant ferns! Swing on a twisty vine! Jump over the muddy river! Luna spins so fast she gets dizzy and falls into an enormous pink flower! Got the slipper! Ta-da! The end!',
  'Wow. That was GOOD. Please, please, please, just one more episode? Just a tiny one? I promise it will be short. Say yes. Say it out loud! …Did you say yes? I think you did. I’m almost completely sure you did.',
  'Episode two: The Very Slow Boat. {name} and Luna drift down a wide, quiet river on a little wooden boat. A frog on a lily pad waves, very slowly. A heron stands on one leg and doesn’t move at all. The water goes lap… lap… lap.',
  'Ooh, that one was nice and drifty. Can we have one more? But turn the volume down first. Whisper it, very quietly: “one more.” I am not sleepy, by the way. Yaaawn. Not even slightly. That was just a stretch.',
  'Episode three: Luna Yawns. Luna opens her mouth, very, very wide. Yaaaaawn. Then she closes it. The end. That was the whole episode. Short, yes, but honestly some of the best acting I have ever seen.',
  'Hmm. That was a short one. I am NOT sleepy, in case you were wondering. Not one bit. My pages are wide awake. Show me your biggest, widest yawn. Go on. …Oh no. Now I’m doing one too. Yaaawn. That is definitely your fault.',
  'Okay. One more. The very last one, and the very best one. First, dim the lights: rub your eyes slowly, like you’re turning down two little light switches. Slowly. Slower. Even slower. That’s it. Perfect.',
  'The final episode: “{name} Goes to Sleep.” {name} snuggles down under the soft, heavy blanket, toes tucked in. Luna chases her tail, once, twice, three times, slower each time, and curls up into a perfect circle at the end of the bed.',
  'And then… nothing happens. That’s the very best part, the part everyone waits for. Just breathing. In… and out. In… and out. Luna’s ears twitch once, and then they stop. The room is warm and still and quiet.',
  'The end. No more episodes. Not even one. Not even a teeny one. Please don’t ask, because I might say yes. I’m switching off now… very… very… slowly. Click. Goodnight, {name}. Goodnight, Luna. Goodnight, everybody.',
];

export default {
  id: 'last-episode-before-bed',
  title: 'The Last Episode Before Bed',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'slow-down'],
  blurb:
    'Tonight this book pretends to be a TV show starring {name}, and it keeps begging for just one more episode. But each episode gets shorter and sleepier, and the book swears it isn’t yawning.',
  lesson: 'Winding down a little at a time makes saying goodnight easy.',
  artStyle:
    'Playful mixed-media pages that start bright and end dark: the first spreads look like a chunky retro TV screen with rounded corners, a big swirly title card and bold flat colors (jungle greens, hot pinks, sunny yellow), and each episode the screen gets smaller, softer and dimmer, slipping into dusky watercolor blues and finally a quiet, inky bedroom lit only by a moon-shaped night light. Luna is a small grey wolf pup with a glowing gold star on her head and a star-tipped tail, always spinning after it; the jungle has giant ferns and twisty vines, the slow river has a wooden boat, a lily-pad frog and a one-legged heron. Little remote-control buttons and a volume bar shrink across the pages. Funny at first, then hushed and cozy.',
  scenes: [
    'A chunky retro TV screen frame around the page, with a nose-shaped ON button.',
    'A swirly title card: the child and Luna, Luna spinning after her tail.',
    'The child swinging on a jungle vine; Luna dizzy in a pink flower.',
    'The TV screen leaning close, pleading, with big begging eyes.',
    'A little wooden boat drifting down a quiet river; a waving frog.',
    'A volume bar sliding down; the screen yawning.',
    'Luna in a tiny screen, mid-yawn.',
    'The screen and the child yawning at the same time.',
    'The lights dimming; the screen growing smaller and softer.',
    'The child snuggled under a blanket; Luna curled at the foot of the bed.',
    'A still, moonlit bedroom; slow breathing.',
    'The screen switching off to a tiny dot of light; goodnight.',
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
      ask: 'Who should {name} chase in the jungle: a cheeky parrot, or a speedy monkey?',
      options: [
        {
          icon: '🦜',
          label: 'A cheeky parrot',
          line: 'A cheeky parrot zooms by with {name}’s slipper! After it!',
        },
        {
          icon: '🐒',
          label: 'A speedy monkey',
          line: 'A speedy monkey swings by with {name}’s slipper! After it!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} get cozy for the last episode: a big soft blanket, or a squishy pillow?',
      options: [
        {
          icon: '🛏️',
          label: 'Big soft blanket',
          line: '{name} pulls up a big, soft blanket, right up to the chin.',
        },
        {
          icon: '☁️',
          label: 'Squishy pillow',
          line: '{name} plumps a squishy pillow and sinks right in.',
        },
      ],
    },
  ],
} satisfies StarterStory;
