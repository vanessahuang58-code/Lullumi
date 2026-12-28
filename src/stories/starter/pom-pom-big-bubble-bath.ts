import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bath time, {name}! Squeeze?',
  'Squeeze! SQUEEEEZE! Glug!',
  'Bubbles in the tub!',
  'On the floor! Out the door!',
  'Down the stairs!',
  'Everywhere! Uh-oh.',
  'Wheee! Slide!',
  'Up, up, bubble ride!',
  'Pop! Pop! Pop!',
  'Pop… pop… pop.',
  'Last one. Pop.',
  'Squeeze. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bath time! {name} turns on the water. Pom-Pom, the little fuzzy ball, finds a bottle of bubble bath. What does it do?',
  'Pom-Pom loves to squeeze things. So Pom-Pom squeezes the bottle. Squeeze! Squeeze! SQUEEEEZE! Oh no! It all went in the tub!',
  'Now there are bubbles in the tub. There are bubbles on the rubber duck. There are so many bubbles!',
  'There are bubbles in the tub and bubbles on the floor. Then they go out the door! More and more and more!',
  'There are bubbles down the hall. There are bubbles down the stairs. There are bubbles on the chairs!',
  'There are bubbles in the kitchen and bubbles on the cat! The whole house looks like a big white cloud!',
  'The floor is so slippery! Wheee! {name} and Pom-Pom slide all the way down the hall.',
  'Here comes a bubble as big as a beach ball! Boing! Pom-Pom hops on it and rides up, up, up!',
  'Pop! Pom-Pom’s fuzzy fur pops the bubble! That gives {name} an idea. Pom-Pom can pop them ALL! Pop, pop, pop!',
  'Pop, pop… pop. Soon there are just a few bubbles left. And Pom-Pom is getting sleepy.',
  'There’s one last bubble, right on Pom-Pom’s head. Pop. Now the house is quiet. Everyone is clean.',
  '{name} and Pom-Pom get warm and dry. They get in bed. Pom-Pom gives {name}’s hand one more little squeeze. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bath time! {name} turns on the warm water. Pom-Pom bounces up and finds a bottle on the edge of the tub. Squeeze?',
  'Pom-Pom loves to squeeze things. Squeeze! Squeeze! SQUEEEEZE! Glug, glug, glug. The whole bottle, every drop.',
  'Bubbles in the tub. Bubbles up to the tap. Bubbles on the rubber duck, who looks a little worried.',
  'Bubbles in the tub, bubbles on the floor. Bubbles on the mat and bubbles out the door. More and more and MORE!',
  'Bubbles in the tub, bubbles on the floor, bubbles out the door, down the hall and bumpity down the stairs!',
  'Bubbles in the kitchen, bubbles on the cat, bubbles in the hat on the hook. The whole house is one big cloud.',
  'Wheee! {name} and Pom-Pom slide down the bubbly hall, past the bubbly clock, all the way to the front door.',
  'Then a bubble as big as a beach ball floats by. Boing! Pom-Pom hops on and rides it up, up, up.',
  'Bump! Pom-Pom’s fuzzy fur pops it. Pop! {name} smiles. Fuzz pops bubbles! So Pom-Pom rolls through the house. Pop, pop, pop!',
  'Pop, pop… pop. Slower now. Softer now. The bubbles are getting fewer. Pom-Pom is getting sleepier.',
  'One last bubble sits on Pom-Pom’s tuft. Pop. The house is quiet. {name} is clean. Pom-Pom is very, very clean.',
  'A warm towel. Warm pajamas. A warm bed. Pom-Pom gives {name}’s hand one small, sleepy squeeze. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bath time! {name} turns on the warm water, splish, splash. Pom-Pom bounces onto the edge of the tub and finds a round, shiny bottle. It looks very squeezable. Squeeze?',
  'Pom-Pom loves to squeeze things: sponges, ketchup, toothpaste, cheeks. Squeeze! Squeeze! SQUEEEEZE! Glug, glug, glug. Out comes the whole bottle, every last drop.',
  'Bubbles in the tub. Bubbles up to the tap and over the soap. Bubbles on the rubber duck, who looks, if a duck can, a little bit worried.',
  'Bubbles in the tub, bubbles on the floor. Bubbles on the bathmat and bubbles out the door. The bubbles keep on coming. More and more and MORE!',
  'Bubbles in the tub, bubbles on the floor, bubbles out the door and down the hall, then bumpity, bumpity, down the stairs, one step at a time!',
  'Bubbles in the kitchen, bubbles on the cat, bubbles in the hat on the hook by the door. The whole house is one big, soft, foamy cloud. Uh-oh.',
  'Wheee! {name} and Pom-Pom slide down the bubbly hall, past the bubbly clock and the bubbly umbrella stand, all the way to the front door. Bump.',
  'Then a bubble as big as a beach ball floats by, wobbling and shining. Boing! Pom-Pom hops on top and rides it up, up, up, nearly to the ceiling.',
  'Bump! Pom-Pom’s fuzzy fur touches it, and… pop! {name} has an idea. Fuzz pops bubbles! So Pom-Pom rolls through the whole house. Pop, pop, pop, pop!',
  'Pop, pop… pop. Slower now. Softer now. The bubbles are getting fewer and fewer. And Pom-Pom is rolling slower and slower, getting sleepier and sleepier.',
  'One last bubble sits on top of Pom-Pom’s tuft, like a little hat. Pop. The house is quiet. {name} is clean. Pom-Pom is very, very, very clean.',
  'A warm towel. Warm pajamas. A warm, soft bed. Pom-Pom snuggles in and gives {name}’s hand one small, sleepy squeeze. The last squeeze of the day. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bath time! {name} turns on the warm water, splish, splash, and steam curls up. Pom-Pom bounces onto the edge of the tub and finds a round, shiny bottle. It looks very, very squeezable. Squeeze?',
  'Pom-Pom loves to squeeze things: sponges, ketchup bottles, toothpaste tubes and cheeks. Squeeze! Squeeze! SQUEEEEZE! Glug, glug, glug. Out comes the whole bottle, every last drop.',
  'Bubbles in the tub. Bubbles up to the tap and over the soap dish. Bubbles on the rubber duck, who looks, if a rubber duck can look anything, a little bit worried.',
  'Bubbles in the tub, bubbles on the floor. Bubbles on the bathmat and bubbles out the door. The bubbles keep on coming and coming. More and more and MORE!',
  'Bubbles in the tub, bubbles on the floor, bubbles out the door and down the hall, then bumpity, bumpity, down the stairs, one step at a time, like a fluffy white waterfall!',
  'Bubbles in the kitchen, bubbles on the cat, bubbles in the hat on the hook by the door. The whole house is one big, soft, foamy cloud. Only the clock is still showing. Uh-oh.',
  'Wheee! {name} and Pom-Pom slide down the bubbly hall, past the bubbly clock and the bubbly umbrella stand, all the way to the front door. Bump. And then they go back and do it again.',
  'Then a bubble as big as a beach ball floats by, wobbling and shining with rainbow swirls. Boing! Pom-Pom hops on top and rides it up, up, up, very nearly all the way to the ceiling.',
  'Bump! Pom-Pom’s fuzzy fur touches it, and… pop! {name} has an idea. Fuzz pops bubbles! So Pom-Pom rolls through the whole house like a little fuzzy ball. Pop, pop, pop, pop, pop!',
  'Pop, pop… pop. Slower now. Softer now. The bubbles are getting fewer and fewer. And Pom-Pom is rolling slower and slower, and yawning, and getting sleepier and sleepier.',
  'One last bubble sits on top of Pom-Pom’s tuft, like a little round hat. Pop. Now the house is quiet. {name} is clean. Pom-Pom is very, very, very clean. Even the duck is clean.',
  'A warm towel. Warm pajamas. A warm, soft bed with the covers pulled up. Pom-Pom snuggles in and gives {name}’s hand one small, sleepy squeeze. The very last squeeze of the day. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Bath time! {name} turns on the warm water, splish, splash, and soft steam curls up to the mirror. Pom-Pom bounces onto the edge of the tub and finds a round, shiny bottle. It looks very, very, extremely squeezable. Squeeze?',
  'Pom-Pom loves to squeeze things: sponges, ketchup bottles, toothpaste tubes, squeaky toys and cheeks. Squeeze! Squeeze! SQUEEEEZE! Glug, glug, glug. Out comes the whole bottle, every single last drop.',
  'Bubbles in the tub. Bubbles up to the tap and over the soap dish. Bubbles on the rubber duck, who looks, if a rubber duck can look anything at all, a little bit worried about where this is going.',
  'Bubbles in the tub, bubbles on the floor. Bubbles on the bathmat and bubbles out the door. The bubbles keep on coming and coming and coming. More and more and MORE! Nobody can even see the tub now.',
  'Bubbles in the tub, bubbles on the floor, bubbles out the door and down the hall, then bumpity, bumpity, down the stairs, one step at a time, like a fluffy white waterfall that smells of soap.',
  'Bubbles in the kitchen, bubbles on the cat, bubbles in the hat on the hook by the door. The whole house is one big, soft, foamy cloud. Only the top of the clock is still showing. Tick, tock. Uh-oh.',
  'Wheee! {name} and Pom-Pom slide down the bubbly hall, past the bubbly clock and the bubbly umbrella stand, all the way to the front door. Bump. And then, of course, they go back and do it again. Twice.',
  'Then a bubble as big as a beach ball floats by, wobbling and shining with rainbow swirls. Boing! Pom-Pom hops on top and rides it up, up, up, very nearly all the way to the ceiling, waving one tiny foot.',
  'Bump! Pom-Pom’s fuzzy fur touches the bubble, and… pop! {name} notices something. Fuzz pops bubbles! So Pom-Pom rolls through the whole house like a little fuzzy ball, room by room. Pop, pop, pop, pop, pop!',
  'Pop, pop… pop. Slower now. Softer now. The bubbles are getting fewer and fewer, smaller and smaller. And Pom-Pom is rolling slower and slower, and yawning, and getting sleepier and sleepier and sleepier.',
  'One last bubble sits on top of Pom-Pom’s tuft, like a little round hat. Pop. Now the house is quiet. {name} is clean. Pom-Pom is very, very, very clean. Even the worried duck is clean, and looks relieved.',
  'A warm towel. Warm pajamas. A warm, soft bed with the covers pulled right up. Pom-Pom snuggles in close and gives {name}’s hand one small, sleepy squeeze. The very last squeeze of the day. Goodnight, Pom-Pom. Goodnight.',
];

export default {
  id: 'pom-pom-big-bubble-bath',
  title: 'Pom-Pom and the Very Big Bubble Bath',
  mood: 'bedtime',
  genre: 'funny',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'pile-up'],
  blurb:
    'Pom-Pom loves to squeeze things, and tonight it’s the whole bottle of bubble bath! Bubbles fill the tub, the hall, the stairs… until {name} and Pom-Pom pop them all, and drift off clean and sleepy.',
  lesson: 'Even the biggest mess can end in a calm, cozy goodnight.',
  artStyle:
    'Soft, dreamy bedtime picture-book art in watercolor and white gouache on blue-gray paper, with round bubbles painted as translucent circles catching tiny rainbow swirls: a cozy two-story house with a clawfoot tub, a yellow rubber duck with a slightly worried face, a long hallway with a grandfather clock and an umbrella stand, a staircase turned into a foamy waterfall, a kitchen and a hat on a hook buried in suds, a sleepy tabby cat. Pom-Pom is a round, fuzzy, lime-and-lemon ball with big shiny eyes, tiny feet and a tuft on top. The colors go from bright, bouncy bathroom light to deep, soft lamplit blues by the last pages. Playful, then calm, cozy and quiet, nothing scary.',
  scenes: [
    'Pom-Pom on the edge of the tub eyeing a shiny bubble bath bottle.',
    'Pom-Pom squeezing the bottle with all its might; glug, glug.',
    'Bubbles towering out of the tub; the worried rubber duck on top.',
    'Bubbles spilling over the bathmat and out the bathroom door.',
    'A foamy white waterfall of bubbles bumping down the stairs.',
    'The whole house a cloud of bubbles; only the top of the clock showing; a bubbly cat.',
    'The child and Pom-Pom sliding down the bubbly hallway.',
    'Pom-Pom riding a beach-ball-sized bubble up near the ceiling.',
    'Pom-Pom rolling through the house, popping bubbles: pop, pop, pop.',
    'A few last bubbles in dim lamplight; Pom-Pom rolling slowly, yawning.',
    'One last bubble on Pom-Pom’s tuft, popping; a quiet clean house.',
    'The child in bed; Pom-Pom snuggled close, giving one sleepy squeeze.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What does the bubble bath smell like, {name}: lavender, or strawberries?',
      options: [
        {
          icon: '💜',
          label: 'Lavender',
          line: 'The bottle is purple and smells like lavender.',
        },
        {
          icon: '🍓',
          label: 'Strawberries',
          line: 'The bottle is pink and smells like strawberries.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} and Pom-Pom slide through the bubbles: on tummies, or on bottoms?',
      options: [
        {
          icon: '🐧',
          label: 'On tummies',
          line: 'Down they go on their tummies, like penguins!',
        },
        {
          icon: '🛝',
          label: 'On bottoms',
          line: 'Down they go on their bottoms, like a slide!',
        },
      ],
    },
  ],
} satisfies StarterStory;
