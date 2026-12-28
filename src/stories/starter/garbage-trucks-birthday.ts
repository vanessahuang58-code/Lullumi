import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Beep! Hmph.',
  'Lift, tip, crunch!',
  '{name} has a plan.',
  'A card! For me?',
  'A balloon! And Pudding.',
  'A drawing! Hmph?',
  'Misty lights.',
  'Lift, tip, crunch, beep.',
  'Gates shut. Honk?',
  'SURPRISE!',
  'Happy birthday, Huxley!',
  'Beep beep hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Huxley is a garbage truck. Today is his birthday! But nobody said happy birthday to him.',
  'He goes to work. Lift, tip, crunch, beep! He empties the bins, and he puts them back in a neat row.',
  'But {name} knows it’s his birthday. And {name} has a secret plan!',
  'Huxley opens the first bin. There’s a note in the lid. It says, “HAPPY BIRTHDAY, HUXLEY!” “Is this for me?” he asks.',
  'At the next house, there’s a red balloon on the bin. Pudding the cat is there too.',
  'At the next house, there’s a picture in the lid. It’s Huxley, and he’s wearing a crown!',
  'Huxley’s eyes get a little wet. “It’s just dust,” he says.',
  'Lift, tip, crunch, beep! Every bin on the street has something for him!',
  'Then he drives back to the garage where he sleeps. The big gates are shut. That’s funny. They are always open. Honk?',
  'The gates open. “SURPRISE!” {name} and all the neighbors are there! And there’s a cake!',
  '“I thought nobody knew,” says Huxley. “We all knew,” says {name}. “You help us every day.”',
  'Huxley puts his presents in a neat row. This is the best birthday ever! Beep beep hooray!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Monday morning, six o’clock. Huxley the garbage truck rumbles out of the depot. It’s his birthday. Nobody has said a word.',
  'Lift, tip, crunch, beep! Huxley likes things tidy. He straightens every wonky bin on Larkspur Street. “Hmph. Wonky.”',
  'But {name} saw the birthday on the calendar at the depot. And yesterday, {name} whispered a plan to every house on the street.',
  'At number one, Huxley lifts a lid to straighten it. Something is taped inside: “HAPPY BIRTHDAY, HUXLEY!” “Hmph,” he says. “A mistake.”',
  'At number seven, Pudding the cat is asleep on the bin, like every Monday. Tied to the handle is a red balloon.',
  'At number twelve, inside the lid, there’s a drawing: Huxley, wearing a gold crown, with a big smile. Huxley doesn’t smile. Not yet.',
  'But his headlights go a little misty. “Hmph,” says Huxley to nobody. “Just dust. It’s a very dusty street.”',
  'Lift, tip, crunch, beep! Every bin on Larkspur Street has something in the lid. A card. A sticker. A paper flower.',
  'When Huxley gets back to the depot, the big gates are shut. They are never shut. “Honk?” says Huxley.',
  'Then the gates swing open. “SURPRISE!” shout {name}, the neighbors, the street sweeper and the recycling truck. There’s a cake!',
  '“I thought nobody knew,” says Huxley, very quietly. “We always know,” says {name}. “You keep our street tidy.”',
  'Huxley lines up all his presents in a very neat row. Pudding falls asleep on his bumper. Beep beep hooray!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Monday morning, six o’clock. Huxley the garbage truck rumbles out of the depot, the same as always. It’s his birthday. Nobody has said a word. Not one. “Hmph,” says Huxley.',
  'Lift, tip, crunch, beep! Huxley likes things tidy. Very tidy. He straightens every wonky bin on Larkspur Street until it stands in a perfect line. “Hmph. Wonky,” he grumbles.',
  'But {name} saw the birthday on the big calendar at the depot. And yesterday, {name} knocked on every door on Larkspur Street and whispered the very same plan.',
  'At number one, Huxley lifts a lid to straighten it, the way he always does. Something is taped inside: “HAPPY BIRTHDAY, HUXLEY!” “Hmph,” he says. “Must be a mistake.”',
  'At number seven, Pudding the cat is asleep on top of the bin, like every Monday. Huxley pretends not to like Pudding. Tied to the handle is a big red balloon.',
  'At number twelve, inside the lid, there’s a crayon drawing: Huxley, wearing a gold crown, with a big smile and lots of hearts. Huxley does not smile. Not yet.',
  'But his headlights go a little bit misty. “Hmph,” says Huxley to nobody at all. “Just dust. It is a very dusty street. Somebody should do something about it.”',
  'Lift, tip, crunch, beep! Every bin on Larkspur Street has a surprise in the lid. A card. A sticker. A paper flower. A cookie in a bag, labelled “NOT RUBBISH.”',
  'When Huxley rumbles back to the depot, the big gates are shut. They are never shut. Never, ever, in twelve whole years. “Honk?” says Huxley, very carefully.',
  'Then the gates swing open. “SURPRISE!” shout {name}, all the neighbors, the street sweeper and the recycling truck. There’s bunting, and a cake shaped like a garbage truck!',
  '“I thought nobody knew,” says Huxley, very quietly. “We always know,” says {name}. “You keep our whole street tidy. Every Monday. Even in the rain.”',
  'Huxley lines up all his presents in a very neat row, biggest to smallest. Pudding the cat falls asleep on his bumper, and Huxley lets her. Beep beep hooray, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Monday morning, six o’clock. Huxley the garbage truck rumbles out of the depot, the same as always. Today is his birthday. Nobody has said a word about it. Not one. “Hmph,” says Huxley.',
  'Lift, tip, crunch, beep! Huxley likes things tidy. Very, very tidy. He straightens every wonky bin on Larkspur Street until they all stand in a perfect line. “Hmph. Wonky,” he grumbles. “Wonky, wonky, wonky.”',
  'But {name} saw the birthday circled on the big calendar at the depot. And yesterday, {name} knocked on every single door on Larkspur Street and whispered the very same plan.',
  'At number one, Huxley lifts a lid to straighten it, the way he always does. Something is taped inside: “HAPPY BIRTHDAY, HUXLEY!” “Hmph,” he says. “That must be a mistake.”',
  'At number seven, Pudding the cat is asleep on top of the bin, like every Monday. Huxley pretends not to like Pudding. He is not very good at pretending. Tied to the handle is a big red balloon.',
  'At number twelve, inside the lid, there’s a crayon drawing: Huxley, wearing a gold crown, with a big smile and lots of hearts around him. Huxley does not smile. Not yet. But he looks for a long time.',
  'His headlights go a little bit misty. “Hmph,” says Huxley to nobody at all. “Just dust. It is a very dusty street. Somebody really should do something about it.”',
  'Lift, tip, crunch, beep! Every bin on Larkspur Street has a surprise in the lid. A card. A sticker. A paper flower. A cookie in a bag, labelled in big letters: “NOT RUBBISH.”',
  'When Huxley rumbles back to the depot, the big gates are shut. They are never shut. Never, ever, not in twelve whole years. “Honk?” says Huxley, very carefully. “Hello?”',
  'Then the gates swing open. “SURPRISE!” shout {name}, all the neighbors, the street sweeper and the recycling truck. There’s bunting, a band, and a cake shaped exactly like a garbage truck!',
  '“I thought nobody knew,” says Huxley, very quietly. “We always know,” says {name}. “You keep our whole street tidy. Every Monday. Even in the rain. Even when Pudding is on the bin.”',
  'Huxley lines up all his presents in a very neat row, biggest to smallest. Pudding the cat falls asleep on his front bumper, and Huxley lets her stay. Beep beep hooray, {name}! Beep beep hooray!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Monday morning, six o’clock, still dark and a little chilly. Huxley the garbage truck rumbles out of the depot, the same as always. Today is his birthday. Nobody has said a single word about it. Not one. “Hmph,” says Huxley.',
  'Lift, tip, crunch, beep! Huxley likes things tidy. Very, very tidy. He straightens every wonky bin on Larkspur Street until they all stand in a perfectly straight line. “Hmph. Wonky,” he grumbles at each one. “Wonky, wonky, wonky.”',
  'But {name} saw the birthday circled in red on the big calendar at the depot. And yesterday, {name} knocked on every single door on Larkspur Street and whispered the very same secret plan, sixteen times.',
  'At number one, Huxley lifts a lid to straighten it, the way he always does, because a lid should sit just so. Something is taped inside: “HAPPY BIRTHDAY, HUXLEY!” “Hmph,” he says. “That must be a mistake.”',
  'At number seven, Pudding the cat is asleep on top of the bin, like every Monday. Huxley pretends not to like Pudding. He is not very good at pretending. Tied to the bin handle, bobbing gently, is a big red balloon.',
  'At number twelve, inside the lid, there’s a crayon drawing: Huxley, wearing a gold crown, with a big smile and lots of wobbly hearts around him. Huxley does not smile. Not yet. But he looks at it for a very long time.',
  'His headlights go a little bit misty. “Hmph,” says Huxley to nobody at all. “Just dust. It is a very dusty street. Somebody really should do something about all this dust.” Somebody, of course, is him.',
  'Lift, tip, crunch, beep! Every bin on Larkspur Street has a surprise in the lid. A card. A sticker. A paper flower. A cookie in a bag, labelled in big, careful letters: “NOT RUBBISH. FOR HUXLEY.”',
  'When Huxley rumbles back to the depot at noon, the big gates are shut. They are never shut. Never, ever, not once in twelve whole years. “Honk?” says Huxley, very carefully. “Hello? Is anybody there?”',
  'Then the gates swing open. “SURPRISE!” shout {name}, all the neighbors, the street sweeper and the recycling truck. There’s bunting, a band with a tuba, and a cake shaped exactly like a garbage truck, with a tiny Pudding on top!',
  '“I thought nobody knew,” says Huxley, very quietly. “We always know,” says {name}. “You keep our whole street tidy. Every Monday. Even in the rain. Even when Pudding is asleep on the bin and you have to wait.”',
  'Huxley lines up all his presents in a very neat row, biggest to smallest, and straightens the wonky ones. Pudding the cat falls asleep on his front bumper, and Huxley lets her stay. Beep beep hooray, {name}! Beep beep hooray!',
];

export default {
  id: 'garbage-trucks-birthday',
  title: 'The Garbage Truck’s Birthday',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'vehicle-friends',
  touches: ['vehicles-with-faces', 'big-little-moments', 'grumpy-heart'],
  blurb:
    'Huxley the garbage truck thinks nobody remembers his birthday. But he can’t help straightening every wonky bin lid, and {name} has hidden a surprise under each one.',
  lesson: 'The people who quietly look after us deserve to be celebrated.',
  artStyle:
    'Crisp, warm risograph-style picture-book art in layered spot colors (teal, tomato red, mustard and soft pink) with a slightly grainy, overprinted texture: an early-morning town street of narrow brick houses with numbered doors, neat rows of green wheelie bins, a depot with tall blue gates. Huxley is a sturdy teal garbage truck with a lifting arm, a grumpy-kind face, bushy bumper “eyebrows” and headlights that go misty; Pudding is a fat ginger cat always asleep on bin number seven. Cards, a red balloon, crayon drawings and paper flowers tucked inside bin lids. Bunting, a tuba, and a cake shaped like a garbage truck at the end. Cozy, funny, tender.',
  scenes: [
    'Huxley rumbling out of the depot at dawn, looking a bit glum.',
    'Huxley lifting and tipping a bin, straightening a wonky row.',
    '{name} knocking on a door and whispering a plan to a neighbor.',
    'Huxley lifting a lid to find a birthday card taped inside.',
    'Pudding the ginger cat asleep on bin seven, a red balloon tied to the handle.',
    'A crayon drawing of Huxley in a gold crown inside a lid.',
    'Huxley’s misty headlights; a little cloud of dust.',
    'The whole street of bins, each with a surprise in the lid; a cookie labelled NOT RUBBISH.',
    'Huxley facing the depot gates, shut for once.',
    'The gates open: neighbors, the street sweeper, the recycling truck and a truck-shaped cake.',
    '{name} beside Huxley, telling him everyone always knew.',
    'Huxley’s presents in a neat row; Pudding asleep on his bumper.',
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
      ask: 'What should {name} hide in Huxley’s very first bin lid?',
      options: [
        {
          icon: '💌',
          label: 'A birthday card',
          line: '{name} slips a birthday card into the first bin lid.',
        },
        {
          icon: '🪧',
          label: 'A little sign',
          line: '{name} tapes a little birthday sign inside the first bin lid.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} sing happy birthday to Huxley: really loud, or with honks?',
      options: [
        {
          icon: '🎤',
          label: 'Really loud',
          line: '{name} sings happy birthday, really, REALLY loud.',
        },
        {
          icon: '📯',
          label: 'With honks',
          line: '{name} sings happy birthday, and every truck honks along.',
        },
      ],
    },
  ],
} satisfies StarterStory;
