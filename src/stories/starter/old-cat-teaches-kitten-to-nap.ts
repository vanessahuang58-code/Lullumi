import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mags naps. Mags is good at naps.',
  'Quimby does not nap.',
  '“I will teach you.”',
  'Step one: sun spot.',
  'Step two: turn around.',
  'Step three: tuck paws.',
  'Step four: close eyes.',
  'Step five: slow breaths.',
  'Mags is asleep.',
  '{name} lies down. Shh.',
  'Quimby curls up. Purr.',
  'Goodnight, Quimby. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mags is an old cat. She’s very, very good at taking naps.',
  'Quimby is a kitten. He runs around all day. He has never taken a nap. Not once!',
  '“I will teach you how to nap,” says Mags. “We will go slowly.” {name} wants to watch.',
  '“Step one,” says Mags. “Find a warm spot in the sun.” Mags sits in the sun. Quimby runs around the room!',
  '“Step two. Turn around three times.” Mags turns three times. Quimby turns fifty times! He gets dizzy and falls over.',
  '“Step three. Tuck in your paws.” Mags puts her paws under her. Quimby puts his paws in a slipper!',
  '“Step four. Close your eyes.” Mags closes her eyes. Quimby closes one eye. Pop! It opens again!',
  '“Step five. Breathe slowly.” Mags breathes in and out. Quimby breathes fast, like a little train!',
  'Quimby waits for step six. But Mags doesn’t say anything. She fell asleep!',
  'So {name} helps. “Step six,” whispers {name}. “Do what Mags does.” {name} lies down in the sun and breathes slowly.',
  'Quimby looks at them. Then he curls up next to Mags. He breathes slowly now. Purr, purr.',
  'Quimby is asleep. Mags is asleep. And {name} is almost asleep. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mags is an old cat. Mags has a grey chin and one bent whisker. Mags is very, very good at naps.',
  'Quimby is a kitten. Quimby chases the tip of his own tail all day long. Quimby has never had a nap. Not once.',
  '“I will teach you,” says Mags. “There are steps. We will go slowly.” {name} wants to watch this.',
  '“Step one: find the sun spot.” Mags walks to the sun spot. It takes a while. Quimby zooms around the room four times.',
  '“Step two: turn around three times.” Mags turns three times. Quimby sees his tail, and turns fifty times. Quimby falls over.',
  '“Step three: tuck in your paws.” Mags tucks in her paws. Quimby tucks his paws into {name}’s slipper. That is not correct.',
  '“Step four: close your eyes.” Mags closes her eyes. Quimby closes one eye. Then the other eye. Then both eyes pop open.',
  '“Step five: breathe slowly.” Mags breathes slowly, in and out. Quimby breathes very fast, like a small train going up a hill.',
  'Quimby waits for step six. Mags says nothing. Mags is snoring softly, like a little kettle. Mags is asleep.',
  '{name} has an idea. {name} whispers, “Step six: copy Mags.” {name} lies down in the sun spot and breathes slowly. In. Out.',
  'Quimby watches. Then Quimby curls up next to Mags, nose to tail. Quimby’s breaths get slower. And slower. Purr. Purr.',
  'Quimby is asleep. Mags is asleep. {name} is almost asleep. Mags opens one eye. Mags closes it again. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mags is an old cat. Mags has a grey chin, one bent whisker and a favorite cushion she does not share. Mags is very, very good at naps. Mags has had thousands.',
  'Quimby is a kitten. Quimby is new. Quimby chases the tip of his own tail all day long, and he has never caught it. Quimby has never had a nap. Not once. Not even a short one.',
  '“I will teach you,” says Mags. “There are steps. We will go slowly. Very slowly.” {name} comes to watch, because this seems important.',
  '“Step one: find the sun spot.” Mags walks to the sun spot on the floor. It takes quite a while. Meanwhile, Quimby zooms around the room four times and lands in the laundry basket.',
  '“Step two: turn around three times.” Mags turns around three times. Quimby starts to turn, sees his tail, and turns around fifty times. Then Quimby falls over. The room keeps spinning.',
  '“Step three: tuck in your paws.” Mags tucks in her paws, neatly, like folded socks. Quimby tucks his paws into {name}’s slipper. Mags looks at the slipper. That is not correct.',
  '“Step four: close your eyes.” Mags closes her eyes. Quimby closes one eye. Then the other eye. Then both eyes pop open, very wide, because a speck of dust is floating by.',
  '“Step five: breathe slowly.” Mags breathes slowly, in and out, in and out. Quimby breathes very fast, puff-puff-puff, like a small train going up a big hill.',
  'Quimby waits for step six. Quimby waits some more. Mags says nothing. Mags is snoring softly, like a little kettle on a low stove. Mags is asleep. There is no step six.',
  '{name} has an idea. {name} whispers, “Step six: copy Mags.” Then {name} lies down in the sun spot, right next to Mags, and breathes slowly. In. Out. In. Out.',
  'Quimby watches {name}. Quimby watches Mags. Then Quimby curls up between them, nose to tail. His tail is right there. Quimby does not chase it. Quimby’s breaths get slower. Purr. Purr.',
  'Quimby is asleep. Mags is asleep. {name} is almost asleep. The sun spot moves a little. Nobody follows it. Mags opens one eye. Mags closes it again. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mags is an old cat. Mags has a grey chin, one bent whisker and a favorite cushion she does not share with anybody. Mags is very, very good at naps. Mags has had thousands of them.',
  'Quimby is a kitten. Quimby is new to the house. Quimby chases the tip of his own tail all day long, and he has never once caught it. Quimby has never had a nap. Not once. Not even a short one.',
  '“I will teach you,” says Mags, without getting up. “There are steps. We will go slowly. Very slowly.” {name} comes to watch, because this seems important.',
  '“Step one: find the sun spot.” Mags walks to the warm sun spot on the floor. It takes quite a while. Meanwhile, Quimby zooms around the room four times, up the curtain and into the laundry basket.',
  '“Step two: turn around three times.” Mags turns around three times, exactly. Quimby starts to turn, sees his tail, and turns around fifty times. Then Quimby falls over. The room keeps spinning without him.',
  '“Step three: tuck in your paws.” Mags tucks in her paws, neatly, like folded socks in a drawer. Quimby tucks his paws into {name}’s slipper. Mags looks at the slipper for a long time. That is not correct.',
  '“Step four: close your eyes.” Mags closes her eyes. Quimby closes one eye. Then the other eye. Then both eyes pop open, very wide, because a speck of dust is floating by in the sunlight.',
  '“Step five: breathe slowly.” Mags breathes slowly, in and out, in and out, like the sea. Quimby breathes very fast, puff-puff-puff-puff, like a small train going up a very big hill.',
  'Quimby waits for step six. Quimby waits some more. Mags says nothing. Mags is snoring softly, like a little kettle on a low stove. Mags is asleep. It seems there is no step six.',
  '{name} has an idea. {name} whispers, very quietly, “Step six: copy Mags.” Then {name} lies down in the sun spot, right next to Mags, and breathes slowly. In. Out. In. Out.',
  'Quimby watches {name}. Quimby watches Mags. Then Quimby curls up between them, nose to tail. His tail is right there, twitching. Quimby does not chase it. Quimby’s breaths get slower, and slower. Purr. Purr.',
  'Quimby is asleep. Mags is asleep. {name} is almost asleep. The sun spot slides a little across the floor. Nobody follows it. Mags opens one eye. Mags closes it again. Goodnight.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Mags is an old cat. Mags has a grey chin, one bent whisker and a favorite cushion she does not share with anybody, ever. Mags is very, very good at naps. Mags has had thousands of them, and plans to have thousands more.',
  'Quimby is a kitten. Quimby is new to the house. Quimby chases the tip of his own tail all day long, and he has never once caught it, though he is sure he will. Quimby has never had a nap. Not once. Not even a short one.',
  '“I will teach you,” says Mags, without getting up. “There are steps. We will go slowly. Very, very slowly.” {name} comes over to watch, very quietly, because this seems like an important lesson.',
  '“Step one: find the sun spot.” Mags walks to the warm square of sunshine on the floor. It takes quite a while. Meanwhile, Quimby zooms around the room four times, up the curtain, across the bookshelf and into the laundry basket.',
  '“Step two: turn around three times.” Mags turns around three times, exactly, no more and no less. Quimby starts to turn, sees his tail, and turns around fifty times. Then Quimby falls over. The room keeps spinning without him.',
  '“Step three: tuck in your paws.” Mags tucks in her paws, neatly, like folded socks in a drawer. Quimby tucks his paws into {name}’s slipper, then wears it like a boat. Mags looks at the slipper for a long time. That is not correct.',
  '“Step four: close your eyes.” Mags closes her eyes. Quimby closes one eye. Then the other eye. Then both eyes pop open, very wide, because a speck of dust is floating by in the sunlight, and it might be important.',
  '“Step five: breathe slowly.” Mags breathes slowly, in and out, in and out, like small waves on a beach. Quimby breathes very fast, puff-puff-puff-puff, like a little train going up an extremely big hill.',
  'Quimby waits for step six. Quimby waits some more. Quimby waits for nearly a whole minute, which is a very long time for a kitten. Mags says nothing. Mags is snoring softly, like a little kettle on a low stove. It seems there is no step six.',
  '{name} has an idea. {name} whispers, very quietly, so as not to wake the teacher, “Step six: copy Mags.” Then {name} lies down in the sun spot, right next to Mags, and breathes slowly. In. Out. In. Out.',
  'Quimby watches {name}. Quimby watches Mags. Then Quimby curls up between them, nose to tail. His tail is right there, twitching, easy to catch. Quimby does not chase it. Not this time. Quimby’s breaths get slower, and slower. Purr. Purr.',
  'Quimby is asleep. Mags is asleep. {name} is almost asleep. The sun spot slides slowly across the floor and up the wall. Nobody follows it. Mags opens one eye, checks the lesson is finished, and closes it again. Goodnight.',
];

export default {
  id: 'old-cat-teaches-kitten-to-nap',
  title: 'Old Cat Teaches Kitten to Nap',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'deadpan',
  touches: ['slow-down', 'opposite-pals'],
  blurb:
    'Quimby the kitten has never napped. Mags the old cat explains how, one very slow step at a time. Quimby gets every step wrong, until {name} adds the step that works.',
  lesson: 'Slowing down is something we can learn by watching, breathing and resting together.',
  artStyle:
    'Quiet, minimal picture-book art in soft graphite pencil and muted watercolor on warm paper, with wide empty spaces and very little in each picture: a plain wooden floor, one square of afternoon sunlight, a rug, a laundry basket, a slipper. Mags is a large, round, smoky-grey old cat with a white chin, sleepy half-closed eyes and one bent whisker. Quimby is a tiny ginger kitten with enormous eyes and a tail he is always looking at. Speed lines for Quimby, none for Mags. The sun spot shifts a little on every page, and the light grows warmer and lower as the book goes on. Honey gold, dove grey and soft ginger; calm, dry and funny, slowing to stillness.',
  scenes: [
    'Mags asleep on her cushion, one bent whisker.',
    'Quimby chasing his own tail in a blur.',
    'Mags lying very still, explaining; {name} tiptoeing over to watch.',
    'Mags slowly walking to the sun spot; Quimby zooming into the laundry basket.',
    'Mags turning three times; Quimby spinning in circles and falling over.',
    'Mags with neatly tucked paws; Quimby with paws in a slipper.',
    'Mags with eyes closed; Quimby with eyes wide, watching a dust speck.',
    'Mags breathing slowly; Quimby puffing like a little train.',
    'Mags snoring; Quimby waiting for step six.',
    '{name} lying down in the sun spot next to Mags.',
    'Quimby curled up between {name} and Mags, nose to tail.',
    'All three asleep in a golden sun spot; Mags peeking with one eye.',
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
      ask: 'Where should {name} sit to watch the nap lesson?',
      options: [
        {
          icon: '🧶',
          label: 'On the soft rug',
          line: '{name} sits on the soft rug, very quiet.',
        },
        {
          icon: '🛋️',
          label: 'On a big cushion',
          line: '{name} sits on a big cushion, very quiet.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Quimby is still wide awake. What should {name} do?',
      options: [
        {
          icon: '🎶',
          label: 'Hum softly',
          line: '{name} hums a soft, low hum.',
        },
        {
          icon: '🤲',
          label: 'Stroke Quimby gently',
          line: '{name} strokes Quimby, very, very slowly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
