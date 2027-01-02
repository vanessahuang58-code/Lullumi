import type { PageTexts, StarterStory } from '../types';

// Told by Merlin himself, a storybook eagle in a starry wizard hat who reads
// his plans aloud like spells: cheerful and very bossy, until he finds out
// that the best leaders ask first.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I’m Merlin! I’m in charge!',
  'I see far, far away!',
  'Kite Day! I read my Big Book of Plans.',
  'Mimi runs. Homer sits. Gumdrop looks.',
  'Mimi is slow. Very slow.',
  'Homer flips! Tangle!',
  'Gumdrop sleeps. Bonk! Tree!',
  'Squawk! This is NOT right!',
  '{name} says, “Ask them.”',
  'Shh, Merlin. Listen.',
  'Fast! Strong! Climb!',
  'Oh! New jobs!',
  'Up goes the kite!',
  'I see it! So high!',
  'Listen first. I write it in my book.',
  'What next, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi! I’m Merlin the eagle. I have a wizard hat and a Big Book of Plans. And I’m in charge. Nobody said so. I just am.',
  'From my nest of old books on Eagle Cliff, I can see everything. Eagles see much farther than people!',
  'Today is Kite Day. I wrote the jobs in my book. {name} gets to help me be in charge.',
  'I read the jobs in my spell voice. Mimi runs. Homer sits still. Gumdrop is the lookout.',
  'Mimi the turtle runs. Well, he walks. Very, very slowly.',
  'Homer the otter sits still for one second. Then he flips. Tangle!',
  'Gumdrop the koala falls asleep. Nobody looks out. Bonk! The kite hits a tree.',
  'I flap and squawk. “Why can’t anyone do it right?” Everyone goes quiet.',
  '{name} says, “Merlin, did you ask what they’re good at?” Ask? I always tell.',
  'So I try it. I stop talking. That is very hard for me.',
  'Homer is good at running. Mimi holds on tight. Gumdrop climbs.',
  'Oh! Homer runs. Mimi holds the string. Gumdrop gets the kite.',
  'Gumdrop climbs. Homer zooms. Mimi holds tight. Up goes the kite!',
  'It flies so high, only I can see it. Watching is the perfect job for me!',
  'Being in charge means listening first. Then talking. A little. I write that on page one of my book.',
  'I’m still in charge. Of listening. Mostly. What should we do next, {name}?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi! I’m Merlin. I’m an eagle, a storybook eagle, with a starry wizard hat. And I’m in charge. Nobody actually said I was in charge. I just am. You can tell by the way I stand.',
  'I live way up on Eagle Cliff, in a nest made of old storybooks. From up here, I can see everything. Eagles can see four times farther than people. I can spot a ladybug from the top of a tree!',
  'Today is Kite Day in Lantern Meadow. Attention, everyone! I have a plan. I wrote all the jobs in my Big Book of Plans. {name} gets the most important job of all: helping me be in charge.',
  'I read the jobs out in my best spell voice. Mimi the turtle: run with the kite. Homer the otter: sit very still and hold the string. Gumdrop the koala: be the lookout. Perfect. Go!',
  'Mimi runs. Well, Mimi walks. Very slowly. The kite drags along the grass behind him. “Faster, Mimi!” I say. “This… is… fast,” says Mimi.',
  'Homer sits still for one second. Then two. Then he does a somersault, and a flip, and a spin, and the string tangles around everybody’s legs.',
  'Gumdrop, the lookout, is asleep. Nobody looks out. The kite blows straight into a tree. Bonk. It stays there, stuck in the branches.',
  'Attention, everyone! This is NOT going to plan! I flap and I squawk. And then I say something I’m not proud of: “Why can’t anyone do anything right?”',
  'Everyone goes quiet. Mimi pulls his head into his shell. Then {name} says, “Merlin, did you ask anyone what they’re good at?” Ask? I don’t usually ask. I usually tell.',
  'So I try it. It is very hard. I have to stop talking. (I am good at lots of things, but stopping talking is not one of them.) “What are you good at?” I ask.',
  '“Running! Zooming! Never stopping!” says Homer. “Holding on… very tight… for a long time,” says Mimi. “Sleeping,” says Gumdrop. “And climbing trees.”',
  'Oh. OH. I think about it. Then I turn to a fresh page and write new jobs. Homer: run with the kite. Mimi: hold the string. Gumdrop: climb the tree and get the kite down.',
  'Gumdrop climbs up and unhooks the kite. Homer zooms across the meadow. Mimi holds the string tight and does not let go. And up goes the kite!',
  'Higher and higher it goes, until nobody can see it anymore. Except me. “It’s above the third cloud!” I tell everyone. Watching from far away is the perfect job for me.',
  'So here’s what I learned, and I wrote it on page one of my book. Being in charge isn’t about telling. It’s about listening first. Then telling. Just a little.',
  'I’m still in charge, by the way. Of listening. Mostly. Attention, everyone! … What do you think we should do next, {name}?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi! I’m Merlin. I’m an eagle, a storybook eagle, with a starry wizard hat. And I’m in charge. Nobody actually said I was in charge. I just am. You can tell by the way I stand, with my chest puffed out and my feathers very neat.',
  'I live way up high on Eagle Cliff, in a nest made of old storybooks. From up here, I can see everything. Eagles can see four times farther than people. I can spot a ladybug from the top of a tree. So I always notice when things go wrong.',
  'Today is Kite Day in Lantern Meadow. Attention, everyone! I have a plan. I wrote all the jobs myself, in my Big Book of Plans. {name} gets the most important job of all: helping me be in charge.',
  'I read the jobs out in my best spell voice. Mimi the turtle: run with the kite. Homer the otter: sit very still and hold the string. Gumdrop the koala: be the lookout. Perfect. Ready, set, go!',
  'Mimi runs. Well, Mimi walks. Very, very slowly. The kite drags along the grass behind him like a sleepy dog. “Faster, Mimi!” I call. “This… is… fast,” says Mimi.',
  'Homer sits still for one second. Then two. Then he does a somersault, and a flip, and a spin, because otters don’t really do sitting still, and the string tangles around everybody’s legs.',
  'Gumdrop, the lookout, is fast asleep. Nobody looks out. The kite blows straight into the big oak tree. Bonk. It stays there, stuck in the branches, flapping sadly.',
  'Attention, everyone! This is NOT going to plan! I flap and I squawk and I stomp. And then I say something I’m not proud of: “Why can’t anyone do anything right?”',
  'Everyone goes very quiet. Mimi pulls his head into his shell. Then {name} says, gently, “Merlin, did you ask anyone what they’re good at?” Ask? I don’t usually ask. I usually tell.',
  'So I try it. It is very, very hard. I have to stop talking. (I am good at lots of things, but stopping talking is not one of them.) “What are you each good at?” I ask.',
  '“Running! Zooming! Never stopping!” says Homer. “Holding on… very tight… for a very long time,” says Mimi. “Sleeping,” says Gumdrop with a yawn. “Oh, and climbing trees.”',
  'Oh. OH. I think about it for a while. Then I turn to a fresh page and write brand-new jobs. Homer: run with the kite. Mimi: hold the string. Gumdrop: climb the tree and get the kite down.',
  'Gumdrop climbs up the oak and unhooks the kite. Homer zooms across the meadow at top speed. Mimi holds the string tight and does not let go, not even a little. And up goes the kite!',
  'Higher and higher it goes, until nobody can see it anymore. Except me. “It’s above the third cloud!” I tell everyone. “Now it’s waving at a goose!” Watching from far away turns out to be the perfect job for me.',
  'So here’s what I learned, and I wrote it on page one of my book. Being in charge isn’t about telling everyone what to do. It’s about listening first. Then telling. Just a little bit.',
  'I’m still in charge, by the way. Of listening. Mostly. Attention, everyone! I have an announcement! … What do you think we should do next, {name}?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi! I’m Merlin. I’m an eagle, a storybook eagle, with a starry wizard hat. And I’m in charge. Nobody actually said I was in charge. I just am. You can tell by the way I stand, with my chest puffed out, my feathers very neat, and one wing pointing at whatever needs doing.',
  'I live way up high on Eagle Cliff, in a nest made of old storybooks. From up here, I can see everything for miles. Eagles can see four times farther than people. I can spot a ladybug from the top of a tree. So I always, always notice when things go wrong. Which is often.',
  'Today is Kite Day in Lantern Meadow, and I have a plan. Attention, everyone! I wrote all the jobs myself, last night, by moonlight, in my Big Book of Plans. {name} gets the most important job of all: helping me be in charge.',
  'I read the jobs out in my best spell voice. Mimi the turtle: run with the kite. Homer the otter: sit very still and hold the string. Gumdrop the koala: be the lookout and watch for trees. Perfect. Ready, set, go!',
  'Mimi runs. Well, Mimi walks. Very, very, very slowly. The kite drags along the grass behind him like a sleepy dog on a leash. “Faster, Mimi!” I call. “This… is… fast,” says Mimi, and he means it.',
  'Homer sits still for one second. Then two. Then he does a somersault, and a flip, and a spin, because otters don’t really do sitting still, and the kite string tangles around everybody’s legs like spaghetti.',
  'Gumdrop, the lookout, is fast asleep against a rock. Nobody looks out. The kite blows straight into the big oak tree. Bonk. It stays there, stuck high up in the branches, flapping sadly in the wind.',
  'Attention, everyone! This is NOT going to plan! I flap and I squawk and I stomp my talons. And then I say something I’m not proud of, very loudly: “Why can’t anyone do anything right?”',
  'Everyone goes very quiet. Mimi pulls his head all the way into his shell. Then {name} says, gently, “Merlin, did you ask anyone what they’re good at?” Ask? I don’t usually ask. I usually tell. Telling is faster.',
  'So I try it. It is very, very hard. I have to stop talking and close my beak. (I am good at lots of things, but stopping talking is not one of them.) “What are you each good at?” I ask. And then I wait.',
  '“Running! Zooming! Never stopping!” says Homer, bouncing. “Holding on… very tight… for a very long time,” says Mimi, peeking out. “Sleeping,” says Gumdrop with a yawn. “Oh, and climbing trees. I’m great at trees.”',
  'Oh. OH. I think about it for a long while, which is new for me. Then I turn to a fresh page and write brand-new jobs. Homer: run with the kite. Mimi: hold the string. Gumdrop: climb the oak tree and get the kite down.',
  'Gumdrop climbs up the oak in no time and unhooks the kite. Homer zooms across the meadow at top speed, whooping. Mimi holds the string tight and does not let go, not even a little bit. And up goes the kite!',
  'Higher and higher it goes, until nobody can see it anymore. Except me. “It’s above the third cloud!” I tell everyone. “Now it’s waving at a goose!” Watching from far, far away turns out to be the perfect job for me.',
  'So here’s what I learned today, and I wrote it on page one of my Big Book of Plans. Being in charge isn’t about telling everyone what to do. It’s about listening first. Then telling. Just a little bit. And saying sorry, which I did, to Mimi, and he came out of his shell.',
  'I’m still in charge, by the way. Of listening. Mostly. Attention, everyone! I have a very important announcement! … What do you think we should do next, {name}?',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Hi! I’m Merlin. I’m an eagle, a storybook eagle, with a starry wizard hat. And I’m in charge. Nobody actually said I was in charge. I just am. You can tell by the way I stand, with my chest puffed out, my golden neck feathers very neat, my wizard hat on straight, and one wing pointing at whatever needs doing next.',
  'I live way up high on Eagle Cliff, in a nest made of old storybooks, where the wind turns the pages. From up here, I can see everything for miles. Eagles can see four times farther than people. I can spot a ladybug from the top of a tree. So I always, always notice when things go wrong. Which is very often.',
  'Today is Kite Day in Lantern Meadow, and I have a plan. Attention, everyone! I wrote all the jobs myself, last night, by moonlight, in my Big Book of Plans. {name} gets the most important job of all: helping me be in charge.',
  'I read the jobs out in my best spell voice. Mimi the turtle: run with the kite. Homer the otter: sit very still and hold the string. Gumdrop the koala: be the lookout and watch out for trees. Perfect. Ready, set, go!',
  'Mimi runs. Well, Mimi walks. Very, very, very slowly. The kite drags along the grass behind him like a sleepy dog on a leash. “Faster, Mimi!” I call. “This… is… fast,” says Mimi, and the thing is, he really means it.',
  'Homer sits still for one second. Then two. Then he does a somersault, and a flip, and a spin, and another flip, because otters don’t really do sitting still, and the kite string tangles around everybody’s legs like spaghetti.',
  'Gumdrop, the lookout, is fast asleep against a warm rock, snoring gently. Nobody looks out. The kite blows straight into the big oak tree. Bonk. It stays there, stuck high up in the branches, flapping sadly in the wind.',
  'Attention, everyone! This is NOT going to plan! I flap and I squawk and I stomp my talons on the grass. And then I say something I’m not proud of, very loudly: “Why can’t anyone do anything right?”',
  'Everyone goes very, very quiet. Mimi pulls his head all the way into his shell. Then {name} says, gently, “Merlin, did you ask anyone what they’re good at?” Ask? I don’t usually ask. I usually tell. Telling is faster. Or I thought it was.',
  'So I try it. It is very, very hard. I have to stop talking and close my beak and keep it closed. (I am good at lots of things, but stopping talking is not one of them.) “What are you each good at?” I ask. And then I wait. And wait.',
  '“Running! Zooming! Never, ever stopping!” says Homer, bouncing on the spot. “Holding on… very tight… for a very long time,” says Mimi, peeking out. “Sleeping,” says Gumdrop with an enormous yawn. “Oh, and climbing trees. I’m great at trees.”',
  'Oh. OH. I think about it for a long while, which is new for me, and a bit itchy. Then I turn to a fresh page and write brand-new jobs. Homer: run with the kite. Mimi: hold the string. Gumdrop: climb the oak tree and get the kite down.',
  'Gumdrop climbs up the oak in no time at all and unhooks the kite. Homer zooms across the meadow at top speed, whooping. Mimi holds the string tight and does not let go, not even a tiny bit. And up goes the kite!',
  'Higher and higher it goes, until nobody can see it anymore. Except me. “It’s above the third cloud!” I tell everyone. “Now it’s waving at a goose! The goose looks surprised!” Watching from far, far away turns out to be the perfect job for me.',
  'So here’s what I learned today, and I wrote it on page one of my Big Book of Plans. Being in charge isn’t about telling everyone what to do. It’s about listening first. Then telling. Just a little bit. And saying sorry, which I did, to Mimi, and after a while he came all the way out of his shell.',
  'I’m still in charge, by the way. Of listening. Mostly. Attention, everyone! I have a very important announcement to make! Ahem. … What do you think we should do next, {name}?',
];

export default {
  id: 'merlin-is-in-charge',
  title: 'Merlin Is in Charge',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Merlin the eagle has a wizard hat, a Big Book of Plans and a plan for Kite Day. Nobody said he was in charge; he just is. But his jobs all go wrong, until {name} asks a question he has never tried: what is everyone good at?',
  lesson: 'Good leaders listen first, and everyone is good at something.',
  artStyle:
    'Breezy, sunny meadow picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with comic timing. Merlin is a proud young golden eagle with warm brown feathers, a golden neck, a bright yellow beak and very neat feathers, wearing a small purple wizard hat with a gold star and carrying a fat Big Book of Plans, always posing with one wing pointing; speech in bold announcement lettering (“Attention, everyone!”). Mimi is an old green turtle with moss on his shell, Homer a sleek brown otter always mid-flip with a gray stone under his arm, Gumdrop a small sleepy grey koala. A bright red-and-gold kite with a long tail, Lantern Meadow with a big oak tree, Eagle Cliff in the distance with Merlin’s nest of old storybooks on top, puffy clouds.',
  scenes: [
    'Merlin in his wizard hat posing proudly on a rock, one wing pointing.',
    'Merlin’s nest of storybooks on Eagle Cliff; Merlin spotting a tiny ladybug far away.',
    'Merlin announcing Kite Day to the friends; the child at his side.',
    'Merlin reading the jobs from his Big Book of Plans; Mimi, Homer and Gumdrop looking unsure.',
    'Mimi walking very slowly, dragging the kite on the grass.',
    'Homer flipping; the string tangled around everyone’s legs.',
    'Gumdrop asleep against a rock; the kite stuck in the oak tree.',
    'Merlin flapping and squawking, hat askew; everyone shrinking back.',
    'Mimi hiding in his shell; the child talking gently to Merlin.',
    'Merlin holding his beak shut with a wing, listening.',
    'Homer, Mimi and Gumdrop each telling what they’re good at.',
    'Merlin writing new jobs on a fresh page of his book.',
    'Gumdrop in the tree, Homer running, Mimi holding the string; the kite rising.',
    'The kite tiny in the sky near a surprised goose; Merlin pointing.',
    'Merlin saying sorry to Mimi as Mimi comes out of his shell.',
    'Merlin turning to the child with a question.',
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
      ask: 'Merlin gives {name} something important for being in charge. Which one will {name} take: a magic wand, or a whistle?',
      options: [
        {
          icon: '🪄',
          label: 'A magic wand',
          line: '{name} takes the wand and gives it a little swish. “Excellent choice,” says Merlin.',
        },
        {
          icon: '📣',
          label: 'A whistle',
          line: '{name} takes the whistle and gives it a little toot. “Excellent,” says Merlin.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'The kite is flying! What should {name} shout: “Hooray!” or “Up, up, up!”?',
      options: [
        {
          icon: '🎉',
          label: '“Hooray!”',
          line: '“Hooray!” shouts {name}, and everybody cheers.',
        },
        {
          icon: '🪁',
          label: '“Up, up, up!”',
          line: '“Up, up, up!” shouts {name}, and everybody joins in.',
        },
      ],
    },
  ],
} satisfies StarterStory;
