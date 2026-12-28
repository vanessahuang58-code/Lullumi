import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Puff! {name} shrinks!',
  'Hello, Captain Pella!',
  'Ding-a-ling! Call one!',
  'Grab on. Roll! Done!',
  'Call two! Stuck drop!',
  'Tip, tip. Plop! Done!',
  'Call three! Flat wheel!',
  'A pea wheel! Done!',
  'Big call! A pebble!',
  'Push! Push! No.',
  'Seesaw! Up it goes!',
  'No job too tiny!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is in the backyard. {name} blows on a fluffy dandelion. Puff! It’s magic! Now {name} is as tiny as an ant!',
  'An ant comes up to say hello. She’s Captain Pella. “You’re just the right size!” she says. “We help tiny animals. Join my Tiny Rescue Team!”',
  'Ding-a-ling! A flower rings like a phone. Somebody needs help! “Ruby the ladybug is stuck!” says Captain Pella.',
  'Ruby fell on her back, and she can’t get up. {name} holds out a piece of grass. Ruby grabs it. One, two, three, roll! She’s up!',
  'Ding-a-ling! Somebody else needs help! A big drop of water is stuck in a flower. Now the bee can’t get in.',
  'The team tips the flower very slowly. The water rolls out. Plop! Now the bee can go in.',
  'Ding-a-ling! Quill the snail needs help! He has a little wagon. One wheel got squished, and it won’t roll.',
  '{name} finds a round green pea. It rolls just like a wheel! They put it on the wagon. All fixed!',
  'Ding-a-ling! This is a big job! A big pebble rolled in front of the beetles’ door. They can’t get out!',
  'Everyone pushes the pebble. Push, push! But it won’t move. It’s much too heavy.',
  '{name} puts something long and strong over a stone, like a seesaw. They push down on one end. The other end goes up and lifts the pebble!',
  'The pebble rolls away, and the beetles come out! “No job is too tiny!” shouts the team.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the backyard, {name} blows on a dandelion. Puff! The fluff flies, and suddenly {name} is as tiny as an ant!',
  'Up pops Captain Pella the ant, with an acorn-cap helmet, counting clover leaves. “Two hundred and six! You’re just the right size! Join my Tiny Rescue Team!”',
  'Ding-a-ling! The bluebell phone rings. “Tiny Rescue Team, Call one! A ladybug is stuck by the watering can!”',
  'Ruby the ladybug is on her back, legs waving. {name} holds out a grass blade. Captain Pella counts, “One, two, three!” Ruby grabs it, and roll! “Call one, done!”',
  'Ding-a-ling! Call two! A fat dewdrop is stuck in a morning glory, and Tansy the bee can’t get inside.',
  'The team tips the flower, slow and gentle. The dewdrop wobbles, rolls and plops out. Everyone gets a sip. “Call two, done!”',
  'Ding-a-ling! Call three! Quill the snail’s leaf wagon has a squished berry wheel. Flat as a pancake!',
  'The team rolls a round green pea from the garden and pops it on. Quill says thank you eleven times (Captain Pella counts), then zooms off, very slowly. “Call three, done!”',
  'Ding-a-ling! A big call! A pebble has rolled in front of the beetle family’s door. To an ant, it’s a mountain!',
  'Everyone pushes. Captain Pella pushes hardest. “Ants can carry things much heavier than we are,” she puffs, “but not this!”',
  '{name} remembers the playground seesaw. {name} lays the long stick over a little stone, and on Captain Pella’s “One, two, three!” everyone pushes down on one end. Up goes the pebble!',
  'It rolls away, and the beetles tumble out. Captain Pella salutes. “Remember, Tiny Rescue Team: no job too tiny!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the backyard, {name} lies in the grass and blows on a dandelion. Puff! The fluff flies away, and suddenly {name} is as tiny as an ant, standing under a giant clover leaf!',
  'Up pops Captain Pella the ant, wearing an acorn-cap helmet, counting clover leaves. “Two hundred and six! Perfect! You’re just the right size! The Tiny Rescue Team needs one more helper. Are you ready?”',
  'Ding-a-ling! The bluebell phone rings. Captain Pella answers it. “Tiny Rescue Team here. Call one! A ladybug is stuck by the watering can. We’re on our way!”',
  'Ruby the ladybug is lying on her back, six legs waving in the air. {name} holds out a long grass blade. Captain Pella counts, “One, two, three!” Ruby grabs it, and roll! She’s up. “Call one, done!”',
  'Ding-a-ling! Call two! A big, fat dewdrop is stuck inside a purple morning glory, and Tansy the bee can’t get in to find her breakfast.',
  'The team tips the flower, slow and gentle, slow and gentle. The dewdrop wobbles, rolls and plops out onto a leaf. Everyone gets a cool sip. “Call two, done!”',
  'Ding-a-ling! Call three! Quill the snail pulls a little leaf wagon, but one of its wheels is a squished berry. Flat as a pancake!',
  'The team rolls a round green pea out of the vegetable patch and pops it on for a new wheel. Quill says thank you eleven times (Captain Pella counts), then zooms off, very, very slowly. “Call three, done!”',
  'Ding-a-ling! Now a big call! A pebble has rolled in front of the beetle family’s front door, and they’re stuck inside. To an ant, a pebble is a mountain!',
  'Everyone pushes. Captain Pella pushes hardest of all. “Ants can carry things much heavier than we are,” she puffs, “but this is too big, even for us!”',
  '{name} remembers the playground seesaw. {name} lays the long stick over a little stone, slides one end under the pebble, and on Captain Pella’s “One, two, three!” everyone pushes down on the other end. Up goes the pebble!',
  'It rolls away, and out tumble the beetles, cheering. Then {name} blows one more dandelion and grows back to full size. Down in the grass, Captain Pella salutes. “No job too tiny!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the backyard, {name} lies in the warm grass and blows on a dandelion. Puff! The fluff flies away, and suddenly {name} is as tiny as an ant, standing under a clover leaf as big as an umbrella!',
  'Up pops Captain Pella the ant, wearing an acorn-cap helmet and a very serious face, counting clover leaves. “Two hundred and six. Perfect! You’re just the right size! The Tiny Rescue Team needs one more helper. Are you ready for duty?”',
  'Ding-a-ling! The bluebell phone rings. Captain Pella answers it. “Tiny Rescue Team here. Call one! A ladybug is stuck near the watering can. Hold on, we’re on our way!”',
  'Ruby the ladybug is lying on her back, all six legs waving in the air. {name} holds out a long grass blade. Captain Pella counts, “One, two, three!” Ruby grabs it, and roll! She’s right side up again. “Call one, done!”',
  'Ding-a-ling! Call two! A big, fat, shiny dewdrop is stuck inside a purple morning glory, and Tansy the bee can’t get in to find her breakfast. She buzzes in circles.',
  'The team tips the flower, slow and gentle, slow and gentle. The dewdrop wobbles, rolls and plops out onto a leaf like a glass marble. Everyone gets a cool sip. “Call two, done!”',
  'Ding-a-ling! Call three! Quill the snail pulls a little leaf wagon to market, but one of its wheels is a squished berry. Flat as a pancake, and sticky too!',
  'The team rolls a round green pea out of the vegetable patch and pops it on for a brand-new wheel. Quill says thank you eleven times (Captain Pella counts), then zooms off, which, for a snail, is very, very slowly. “Call three, done!”',
  'Ding-a-ling! Now a big call! A pebble has rolled in front of the beetle family’s front door, and they’re stuck inside. To a human it’s a pebble. To an ant, it’s a mountain!',
  'Everyone pushes. Captain Pella pushes hardest of all, her legs slipping in the dirt. “Ants can carry things much heavier than we are,” she puffs, “but this is too big, even for us!”',
  'Then {name} remembers the seesaw at the playground. {name} lays the long stick over a little stone, slides one end under the pebble, and on Captain Pella’s “One, two, three!” everyone pushes down on the other end together. Up goes the pebble!',
  'It rolls away, and out tumble the beetles, cheering and hugging. Then {name} blows one more dandelion and grows back to full size. Down in the grass, a tiny captain salutes. “No job too tiny!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In the backyard, {name} lies in the warm grass and blows on a dandelion. Puff! The fluff flies away, and suddenly {name} is as tiny as an ant, standing under a clover leaf as big as an umbrella, next to a ladybug-sized pebble.',
  'Up pops Captain Pella the ant, wearing an acorn-cap helmet and a very serious face, counting clover leaves. “Two hundred and six. Perfect! You’re exactly the right size! The Tiny Rescue Team needs one more helper, and the garden is busy today. Are you ready for duty?”',
  'Ding-a-ling! The bluebell phone rings, and Captain Pella answers it. “Tiny Rescue Team here. Call one! A ladybug is stuck near the watering can. Hold on tight, we’re on our way!” Off they march through the grass forest.',
  'Ruby the ladybug is lying on her back, all six legs waving helplessly in the air. {name} holds out a long grass blade. Captain Pella counts, “One, two, three!” Ruby grabs it, and roll! She’s right side up again, spots shining. “Call one, done!”',
  'Ding-a-ling! Call two! A big, fat, shiny dewdrop is stuck inside a purple morning glory, and Tansy the bee can’t squeeze in to find her breakfast. She buzzes round and round in worried circles.',
  'The team tips the flower, slow and gentle, slow and gentle, like pouring tea. The dewdrop wobbles, rolls and plops out onto a leaf like a glass marble. Everyone gets a cool, sweet sip. “Call two, done!”',
  'Ding-a-ling! Call three! Quill the snail pulls a little leaf wagon full of seeds to the garden market, but one of its wheels is a squished berry. Flat as a pancake, and very sticky too!',
  'The team rolls a round green pea out of the vegetable patch and pops it on for a brand-new wheel. Quill says thank you eleven times (Captain Pella counts), then zooms off, which, for a snail, means very, very, very slowly. “Call three, done!”',
  'Ding-a-ling! Now a big call, the biggest of the day! A pebble has rolled in front of the beetle family’s front door, and all seven beetles are stuck inside. To a person it’s a pebble. To an ant, it’s a mountain!',
  'Everyone pushes. Ruby pushes, Tansy pushes, and Captain Pella pushes hardest of all, her legs slipping in the dirt. “Ants can carry things much heavier than our own bodies,” she puffs, “but this is too big, even for us!”',
  'Then {name} remembers the seesaw at the playground, how a small kid can lift a big kid. {name} lays the long stick over a little stone, slides one end under the pebble, and on Captain Pella’s “One, two, three!” everyone pushes down on the other end together. Up goes the pebble!',
  'It rolls away, and out tumble the beetles, cheering and hugging everyone. Then {name} blows one more dandelion and grows back to full size. Down in the grass, a tiny captain in an acorn helmet salutes. “No job too tiny!”',
];

export default {
  id: 'no-job-too-tiny',
  title: 'No Job Too Tiny',
  mood: 'daytime',
  genre: 'heroes',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'small-outsmarts-big'],
  blurb:
    'A dandelion puff shrinks {name} to ant-size, just in time to join Captain Pella’s Tiny Rescue Team for a busy day of very small, very important jobs.',
  lesson: 'Even the smallest helper can solve a big problem with a clever idea.',
  artStyle:
    'Close-up, bug’s-eye picture-book art in loose watercolor and fine colored-pencil detail, with dewy morning light: grass blades tall as trees, clover leaves like umbrellas, purple morning glories, a dented green watering can like a castle, a vegetable patch of giant peas. Captain Pella is a small red-brown ant in an acorn-cap helmet with a bluebell for a phone; Ruby is a round red ladybug; Tansy is a fuzzy striped bee; Quill is a slow, cheerful snail with a leaf wagon; the beetles are a family of shiny blue-green beetles with a round door under a root. {name} is ant-sized, wearing an acorn helmet too. Gentle, curious, full of tiny details to find.',
  scenes: [
    '{name} blowing a dandelion and shrinking under a huge clover leaf.',
    'Captain Pella the ant in an acorn-cap helmet, saluting.',
    'A bluebell flower ringing like a phone.',
    'Ruby the ladybug grabbing a grass blade to roll over.',
    'A big dewdrop stuck in a morning glory; a bee buzzing outside.',
    'The team tipping the flower; the dewdrop plopping out like a marble.',
    'Quill the snail’s leaf wagon with a squished berry wheel.',
    'A round green pea rolled on as a new wheel.',
    'A pebble like a mountain in front of the beetles’ round door.',
    'Everyone pushing the pebble, legs slipping.',
    'A seesaw over a small stone lifting the pebble.',
    'The beetles free; full-size {name} waving down at a tiny saluting ant.',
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
      ask: 'How should {name} ride to rescue calls: on a leaf skateboard, or on a seed-pod scooter?',
      options: [
        {
          icon: '🍃',
          label: 'Leaf skateboard',
          line: '{name} hops on a leaf skateboard. Ready for duty!',
        },
        {
          icon: '🛴',
          label: 'Seed-pod scooter',
          line: '{name} hops on a seed-pod scooter. Ready for duty!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} bring for the big pebble: a long twig, or a strong flower stalk?',
      options: [
        {
          icon: '🪵',
          label: 'A long twig',
          line: '{name} drags over a long, strong twig.',
        },
        {
          icon: '🌾',
          label: 'A flower stalk',
          line: '{name} drags over a stalk, stiff and strong.',
        },
      ],
    },
  ],
} satisfies StarterStory;
