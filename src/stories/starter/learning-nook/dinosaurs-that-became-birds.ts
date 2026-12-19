import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about how dinosaurs became birds, guided by Merlin the
// eagle, who loves being in charge and is very proud to be a dinosaur: birds
// are living dinosaurs, descended from small feathered meat-eaters; the
// first feathered non-bird dinosaur, Sinosauropteryx, was found in China in
// 1996, with a ginger-and-white striped tail; Velociraptor was about
// turkey-sized and feathered; Archaeopteryx (about 150 million years old,
// found in Germany) had feathers, teeth, claws and a bony tail; Microraptor
// had four wings and shiny black feathers; a Citipati fossil sits on its
// nest like a bird; dinosaurs and birds share wishbones and air-filled bones;
// about 11,000 kinds of birds live today.
//
// Facts checked against: Natural History Museum (London), "Archaeopteryx"
// and "Birds are dinosaurs"; American Museum of Natural History, "Dinosaurs
// Among Us" and "Brooding Citipati"; Smithsonian Magazine on Sinosauropteryx
// colour (2010) and Microraptor iridescence (Li et al., Science, 2012);
// Britannica, "Velociraptor."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Merlin. I’m a dinosaur!',
  'Birds are dinosaurs!',
  'Fluffy dinosaurs!',
  'A feathery raptor!',
  'Teeth and feathers!',
  'Four wings!',
  'Sitting on eggs!',
  'Light bones!',
  'Tweet! Dinos today!',
  'Hello, dino-friend {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle. Guess what? I’m a dinosaur! Really!',
  'Birds are living dinosaurs. They came from small dinosaurs long ago.',
  'Lots of dinosaurs had feathers! One had a stripy, fluffy tail.',
  'Velociraptor was only as big as a turkey, and it had feathers!',
  'Archaeopteryx had feathers, wings, and teeth too!',
  'Microraptor had four wings, shiny and black, like a crow.',
  'Some dinosaurs sat on their eggs to keep them warm, like birds do!',
  'Dinosaurs and birds both have wishbones and light, airy bones.',
  'Today there are about 11,000 kinds of birds. Dinosaurs are everywhere!',
  'So next time you see a bird, say hello to a dinosaur, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. Today I have a VERY important announcement. Ahem. I am a dinosaur! Yes, really. Let me prove it.',
  'Birds are living dinosaurs. Long, long ago, some small dinosaurs that ran on two legs slowly changed, over millions of years, into birds!',
  'Lots of dinosaurs had feathers. In 1996, scientists in China found a little dinosaur with fluffy feathers and a stripy ginger-and-white tail!',
  'Velociraptor wasn’t huge and scaly. It was about as big as a turkey, and it was covered in feathers!',
  'Archaeopteryx lived about 150 million years ago. It had feathers and wings like a bird, but it also had teeth, claws and a long bony tail like a dinosaur!',
  'Microraptor was a little dinosaur with four wings, two on its arms and two on its legs. Its feathers were shiny black, like a crow’s!',
  'Scientists found a fossil of a dinosaur sitting on its nest of eggs, with its arms spread around them, just like a bird keeping its eggs warm.',
  'Dinosaurs and birds share lots of things: wishbones, light bones with air inside, and laying eggs.',
  'Dinosaurs never completely disappeared. Today there are about 11,000 kinds of birds, from tiny hummingbirds to big ostriches. Even a chicken is a cousin of T. rex!',
  'So, as a dinosaur, I am in charge of saying this: next time you see a bird, say hello to a dinosaur, {name}! Tweet!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. Today I have a VERY important announcement. Ahem. Please stand. I am... a dinosaur! Yes, really. Stop giggling. I have proof, and I have written it all down. Let me show you.',
  'Birds are living dinosaurs. Long, long ago, some small, meat-eating dinosaurs that ran on two legs slowly changed, over millions and millions of years, into birds. So birds aren’t just like dinosaurs. They are dinosaurs!',
  'For a long time, people thought all dinosaurs were scaly, like lizards. Then, in 1996, scientists in China found a little dinosaur covered in fluffy, fuzzy feathers. Later they even worked out its colour: a stripy ginger-and-white tail, like a raccoon’s!',
  'Velociraptor wasn’t huge and scaly like in some movies. It was about as big as a turkey, and scientists found bumps on its arm bones where big feathers grew. A fluffy, feathery raptor!',
  'Archaeopteryx lived about 150 million years ago and was found in Germany. It had feathers and wings like a bird, but it also had teeth, claws on its wings and a long bony tail like a dinosaur. Half bird, half dinosaur!',
  'Microraptor was a little dinosaur, about the size of a crow, with four wings: two on its arms and two on its legs. It may have glided from tree to tree. Its feathers were shiny and black, like a crow’s!',
  'In Mongolia, scientists found a fossil of a dinosaur called Citipati sitting on its nest of eggs, with its arms spread around them, just like a bird keeping its eggs warm. A dinosaur parent!',
  'Dinosaurs and birds share lots of things: wishbones, bones with air pockets inside to make them light, three main toes on their feet, and laying eggs in nests.',
  'So dinosaurs never completely disappeared. Today there are about 11,000 kinds of birds, from tiny hummingbirds to giant ostriches and penguins. Even a chicken is a close cousin of T. rex! That’s more kinds of birds than kinds of animals with fur.',
  'So, as a dinosaur, I am in charge of saying this: next time you see a pigeon, a duck or a seagull, say hello to a dinosaur, {name}! And maybe give it a little respect. Tweet!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. Today I have a VERY important announcement. Ahem. Please stand. Please hold your applause. I am... a dinosaur! Yes, really. Stop giggling. I have proof, and I have written it all down, with diagrams. Let me show you.',
  'Birds are living dinosaurs. Long, long ago, some small, meat-eating dinosaurs called theropods, which ran on two legs, slowly changed, over millions and millions of years, into birds. T. rex was a theropod too. So birds aren’t just like dinosaurs. They are dinosaurs, the only ones still around!',
  'For a long time, people thought all dinosaurs were scaly, like lizards. Then, in 1996, scientists in China found a little dinosaur called Sinosauropteryx, covered in fluffy, fuzzy feathers. Later, by studying tiny colour cells under microscopes, they even worked out its colour: a stripy ginger-and-white tail, like a raccoon’s!',
  'Velociraptor wasn’t huge and scaly like in some movies. It was about as big as a turkey, with a long tail, and scientists found little bumps on its arm bones where big wing feathers were attached. A fluffy, feathery, quick little raptor!',
  'Archaeopteryx lived about 150 million years ago and was found in Germany in 1861. It had feathers and wings like a bird, but it also had teeth, claws on its wings and a long bony tail like a dinosaur. It helped show scientists that birds and dinosaurs were family. Half bird, half dinosaur!',
  'Microraptor was a little dinosaur, about the size of a crow, with four wings: two on its arms and two on its legs. It probably glided from tree to tree. Scientists studied its fossil feathers and found they were shiny and black, with a rainbow sheen, like a crow’s!',
  'In Mongolia, scientists found a fossil of a dinosaur called Citipati sitting on its nest of eggs, with its feathered arms spread around them, just like a bird keeping its eggs warm. It had been protecting them when a sandstorm buried the nest. A caring dinosaur parent!',
  'Dinosaurs and birds share lots of things: wishbones, bones with air pockets inside to make them light, three main toes on their feet, the way they breathed with air sacs, and laying eggs in nests. Some dinosaurs even slept tucked up like birds, with their heads under their arms.',
  'So dinosaurs never completely disappeared. Today there are about 11,000 kinds of birds, from tiny hummingbirds to giant ostriches and penguins. Even a chicken is a close cousin of T. rex! That’s nearly twice as many kinds of birds as kinds of animals with fur.',
  'So, as a dinosaur, I am in charge of saying this: next time you see a pigeon, a duck or a seagull stealing chips, say hello to a dinosaur, {name}! And maybe give it a little respect. I’ll write that in my Big Book of Plans. Tweet!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Merlin the eagle, keeper of the Big Book of Plans. Today I have a VERY important announcement. Ahem. Please stand. Please hold your applause until the end. I am... a dinosaur! Yes, really. Stop giggling. That’s not a giggle-worthy fact. I have proof, and I have written it all down, with diagrams and a timeline. Let me show you.',
  'Birds are living dinosaurs. Long, long ago, some small, meat-eating dinosaurs called theropods, which ran on two legs, slowly changed, over millions and millions of years, into birds. T. rex was a theropod too. So birds aren’t just like dinosaurs, or related to dinosaurs. They are dinosaurs, the only branch of the family still around!',
  'For a long time, people thought all dinosaurs were scaly, like lizards. Then, in 1996, scientists in China found a little dinosaur called Sinosauropteryx, covered in fluffy, fuzzy feathers, like a chick. Later, by studying tiny colour cells left in the fossil under powerful microscopes, they even worked out its colour: a stripy ginger-and-white tail, like a raccoon’s!',
  'Velociraptor wasn’t huge and scaly like in some movies. It was about as big as a turkey, with a long stiff tail, and scientists found little bumps on its arm bones, called quill knobs, where big wing feathers were attached, just like on birds today. A fluffy, feathery, quick little raptor!',
  'Archaeopteryx lived about 150 million years ago and was found in Germany in 1861, just after scientists started thinking about how living things change over time. It had feathers and wings like a bird, but it also had teeth, claws on its wings and a long bony tail like a dinosaur. It helped show that birds and dinosaurs were family. Half bird, half dinosaur!',
  'Microraptor was a little dinosaur, about the size of a crow, with four wings: two on its arms and two on its legs. It probably glided from tree to tree like a flying squirrel. Scientists studied its fossil feathers and found they were shiny and black, with a rainbow sheen, like a crow’s or a starling’s!',
  'In Mongolia’s Gobi Desert, scientists found a fossil of a dinosaur called Citipati sitting on its nest of eggs, with its feathered arms spread around them, just like a bird keeping its eggs warm. It had been protecting them when a sandstorm buried the nest, about 75 million years ago. A caring dinosaur parent, frozen in stone!',
  'Dinosaurs and birds share lots of things: wishbones, bones with air pockets inside to make them light, three main toes on their feet, the way they breathed with extra air sacs, and laying eggs in nests. Some dinosaur fossils were even found asleep, tucked up like birds, with their heads under their arms.',
  'So dinosaurs never completely disappeared. Today there are about 11,000 kinds of birds, from tiny bee hummingbirds to giant ostriches, from penguins to parrots. Even a chicken is a close cousin of T. rex! That’s nearly twice as many kinds of birds as kinds of animals with fur. The age of dinosaurs never really ended.',
  'So, as a dinosaur, I am in charge of saying this: next time you see a pigeon, a duck or a seagull stealing chips, say hello to a dinosaur, {name}! And maybe give it a little respect. I’ll write that in my Big Book of Plans, under “Rules,” right next to “Always bow to eagles.” Just kidding. Mostly. Tweet!',
];

export default {
  id: 'dinosaurs-that-became-birds',
  title: 'Dinosaurs That Became Birds',
  mood: 'daytime',
  genre: 'learnDinosaurs',
  blurb:
    'Merlin the eagle has a very important announcement: he is a dinosaur! He proves it to {name} with fluffy feathered dinosaurs, a turkey-sized Velociraptor, toothy Archaeopteryx, four-winged Microraptor and a dinosaur sitting on its nest. Birds are living dinosaurs, and there are 11,000 kinds!',
  lesson:
    'True facts: birds are living dinosaurs that descended from small feathered theropods; Sinosauropteryx (China, 1996) was the first feathered non-bird dinosaur found, with a ginger-and-white striped tail; Velociraptor was turkey-sized with quill knobs for feathers; Archaeopteryx (about 150 million years old, Germany, 1861) had feathers, teeth, wing claws and a bony tail; Microraptor had four wings and iridescent black feathers; a Citipati fossil broods its eggs; dinosaurs and birds share wishbones, air-filled bones and egg-laying; about 11,000 bird species live today.',
  artStyle:
    'Bright, playful science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a feathery palette: fern green, ginger orange, crow-black with rainbow sheen, sky blue and sunny gold, with a little feather-and-footprint border. Merlin is a proud brown eagle with a white head, a starry purple wizard hat and a big leather Big Book of Plans under one wing; he stands on a podium making announcements, pointing importantly. The pages show Merlin next to his dinosaur shadow, a family tree from small dinosaurs to birds, fluffy Sinosauropteryx with a ginger-striped tail, a turkey-sized feathered Velociraptor, Archaeopteryx with teeth and wing claws, four-winged shiny black Microraptor gliding, Citipati sitting on its nest, a wishbone and light bones, many birds of today, and Merlin bowing to a pigeon. Peaceful and funny.',
  scenes: [
    'Merlin the eagle on a little podium making an announcement, his shadow on the wall shaped like a dinosaur; the child giggling.',
    'A family tree drawn in Merlin’s Big Book: a small two-legged dinosaur slowly changing into a bird.',
    'A fluffy little Sinosauropteryx with a ginger-and-white stripy tail, like a raccoon’s.',
    'A turkey-sized, feathery Velociraptor standing next to a real turkey; the child comparing them.',
    'Archaeopteryx with feathered wings, small teeth, wing claws and a long bony tail, in an old forest.',
    'Four-winged, shiny black Microraptor gliding between trees with a rainbow sheen on its feathers.',
    'A feathered Citipati sitting on its nest of eggs with its arms spread around them like a mother bird.',
    'A wishbone and a light, airy bone side by side; Merlin pointing to his own wing.',
    'Lots of birds of today together: a hummingbird, an ostrich, a penguin, a parrot and a chicken; T. rex’s shadow smiling behind them.',
    'Merlin politely bowing to a pigeon in a park; the child bowing too.',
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
      ask: 'If {name} could paint a feathery dinosaur, what feathers should it have: stripes, or spots?',
      options: [
        {
          icon: '🦓',
          label: 'Stripes',
          line: '{name} paints stripy feathers. “Very scientific,” says Merlin, nodding.',
        },
        {
          icon: '🐞',
          label: 'Spots',
          line: '{name} paints spotty feathers. “Very scientific,” says Merlin, nodding.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Which living dinosaurs should {name} go and say hello to: the chickens, or the ducks?',
      options: [
        {
          icon: '🐔',
          label: 'The chickens',
          line: '“Hello, dinosaurs!” {name} says to the chickens. “Bawk,” they reply.',
        },
        {
          icon: '🦆',
          label: 'The ducks',
          line: '“Hello, dinosaurs!” {name} says to the ducks. “Quack,” they reply.',
        },
      ],
    },
  ],
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'ask-why', 'grumpy-heart'],
} satisfies StarterStory;
