import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ding-a-ling! Dinga!',
  'Moo! Vanilla, please.',
  'Oink! Oink! Ding!',
  'Putt-putt! Hello!',
  'HONK! Move over!',
  'Ding… sad Dinga.',
  'Oh! Stuck in mud!',
  'Ding-a-ling! Need help?',
  'Moo! Oink! Putt-putt!',
  '{name} has an idea!',
  'Push! POP! Out!',
  'Ding-a-ling! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ding-a-ling! Here comes Dinga, the little ice-cream truck! {name} rides along and rings the bell.',
  'It’s a hot day. “Moo!” says Dorothy the cow. “Vanilla, please.” Ding-a-ling!',
  'Dinga stops for everyone who is hot. “Oink!” say the three piglets. “Pink ice cream, please!” Ding-a-ling!',
  '“Putt-putt!” says Bertha the old tractor. “I’m hot too! One cone, please!”',
  'HONK! A big, shiny truck zooms by. “Move over! You’re too slow!”',
  'The big truck kicks up dust all over them. Dinga is sad. Ding.',
  'Dinga drives on. And there is the big truck, stuck in the mud! It went too fast! Its wheels spin, but it can’t get out.',
  'The big truck was mean. But Dinga stops anyway. “Ding-a-ling! Do you need help?”',
  'The cows push. The pigs push. Old Bertha pulls. But it’s still stuck! The mud is too slippery.',
  '{name} sees the flat boxes that the cones came in. “Put them under the wheels! Then they won’t slip!”',
  'Push! Pull! POP! Out comes the big truck! “Thank you,” it says. “I’m sorry I was mean.”',
  'The big truck has hot chips to sell. So now everyone has ice cream AND chips! Ding-a-ling!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ding-a-ling! Ding-a-ling! Down Buttercup Lane rolls Dinga, the little ice-cream van, with {name} ringing the bell.',
  '“Moo!” says Dorothy the cow, hot and droopy by the gate. “Vanilla, please.” Dorothy always has vanilla. Ding-a-ling!',
  'Dinga stops for every hot animal, even if it makes her late. “Oink! Oink!” say three pink piglets. “Strawberry, please!”',
  '“Putt-putt!” says Old Bertha the tractor, chugging across the hay field. “One cone for me, and one for my radiator!”',
  'HONK! HONK! A big shiny food truck with gold paint zooms past. “Move over, slowpoke! Some of us are busy!”',
  'Dust flies everywhere. Dorothy sneezes. And Dinga’s little bell gives one small, sad ding.',
  'But round the bend, there’s the big shiny truck, stuck deep in a muddy ditch. Its wheels spin. Whirr, splat, whirr!',
  'Dinga stops. Of course she stops. Dinga always stops. “Ding-a-ling! Do you need a hand?” The big truck sniffs. “…Maybe.”',
  'The cows push. The piglets push. Old Bertha pulls with a rope. Heave! But the big truck only sinks deeper.',
  'Then {name} spots the flat cardboard boxes the ice-cream cones came in. “Put them under the wheels! Then they won’t slip!”',
  'Push! Pull! Heave! POP! Out rolls the big shiny truck, muddy to the roof. “Thank you,” it says quietly. “I’m sorry.”',
  'That afternoon, there’s ice cream AND hot chips for everyone on Buttercup Lane. Ding-a-ling! HONK! Moo! Hooray, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ding-a-ling! Ding-a-ling! It’s the hottest day of summer, and down Buttercup Lane rolls Dinga, the little ice-cream van, with {name} riding up front and ringing the bell.',
  '“Moo!” says Dorothy the cow, hot and droopy by the gate. “Vanilla, please.” Dorothy always has vanilla. She tried mint once and didn’t speak for a week. Ding-a-ling!',
  'Dinga stops for every hot animal on the road, even if it makes her late. Every single one. “Oink! Oink! Oink!” say three pink piglets by the pond. “Strawberry, please!”',
  '“Putt-putt-putt!” says Old Bertha the tractor, chugging across the hay field. “One cone for me, please, and one for my radiator. It’s been a long morning.”',
  'HONK! HONK! A big shiny food truck with gold paint and flashing lights roars past. “Move over, slowpoke!” it blares. “Some of us have places to be!”',
  'Dust flies everywhere. Dorothy sneezes. The piglets cough. And Dinga’s little bell gives one small, sad ding. “Slowpoke,” Dinga whispers. “Maybe I am.”',
  'But round the next bend, there’s the big shiny truck, stuck deep in a muddy ditch. Its wheels spin and spin. Whirr, splat! Whirr, splat! Mud all over that gold paint.',
  'Dinga stops. Of course she stops. Dinga always stops. “Ding-a-ling! Do you need a hand?” The big truck sniffs, and its lights blink. “…Maybe. A small one.”',
  'The cows push. The piglets push. Old Bertha pulls with a rope. Heave, ho! But the big truck’s wheels just spin in the slippery mud, and it sinks a little deeper.',
  'Then {name} spots something in the back of Dinga: the flat cardboard boxes the ice-cream cones came in. “Put them under the wheels!” says {name}. “Then the wheels can grip!”',
  'Push! Pull! Heave! The wheels bite the cardboard, and POP! Out rolls the big shiny truck, muddy right up to the roof. “Thank you,” it says quietly. “And I’m sorry.”',
  'That afternoon, there’s ice cream AND hot chips for everyone on Buttercup Lane. (Dorothy has vanilla.) Ding-a-ling! goes Dinga. Beep, goes the big truck, very politely now. Hooray, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ding-a-ling! Ding-a-ling! It’s the hottest day of summer, and down Buttercup Lane rolls Dinga, the little ice-cream van, round and cream-colored, with {name} riding up front and ringing the bell.',
  '“Moo!” says Dorothy the cow, hot and droopy by the gate. “Vanilla, please.” Dorothy always has vanilla. She tried mint once and didn’t speak to anyone for a week. Ding-a-ling!',
  'Dinga stops for every hot animal on the road, even when it makes her late. Every single one. “Oink! Oink! Oink!” say three pink piglets cooling off by the pond. “Strawberry, please!”',
  '“Putt-putt-putt!” says Old Bertha the tractor, chugging slowly across the hay field. “One cone for me, please, and one for my radiator. It’s been a very long morning.”',
  'HONK! HONK! A big shiny food truck with gold paint and flashing lights roars past, too fast. “Move over, slowpoke!” it blares. “Some of us have important places to be!”',
  'Dust flies everywhere. Dorothy sneezes. The piglets cough. And Dinga’s little bell gives one small, sad ding. “Slowpoke,” Dinga whispers. “Maybe I am. I do stop a lot.”',
  'But round the next bend, there’s the big shiny truck, stuck deep in a muddy ditch. Its wheels spin and spin. Whirr, splat! Whirr, splat! There’s mud all over that beautiful gold paint.',
  'Dinga stops. Of course she stops. Dinga always stops. “Ding-a-ling! Do you need a hand?” The big truck sniffs, and its fancy lights blink. “…Maybe,” it says. “A small one.”',
  'The cows push. The piglets push. Old Bertha ties on a rope and pulls. Heave, ho! Heave, ho! But the big truck’s wheels just spin in the slippery mud, and it sinks a little deeper.',
  'Then {name} spots something in the back of Dinga: the flat cardboard boxes the ice-cream cones came in. “Put them under the wheels!” says {name}. “The wheels need something to grip!”',
  'Push! Pull! Heave! The spinning wheels bite into the cardboard, and POP! Out rolls the big shiny truck, muddy right up to the roof. “Thank you,” it says quietly. “And I’m sorry I was rude.”',
  'That afternoon, there’s ice cream AND hot chips for everyone on Buttercup Lane. (Dorothy has vanilla.) Ding-a-ling! goes Dinga. Beep, goes the big truck, very politely now. Moo! Oink! Hooray, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Ding-a-ling! Ding-a-ling! It’s the hottest day of summer, the kind of day when even the butterflies look sleepy, and down Buttercup Lane rolls Dinga, the little ice-cream van, with {name} riding up front and ringing the bell.',
  '“Moo!” says Dorothy the cow, hot and droopy by the gate. “Vanilla, please.” Dorothy always has vanilla. She tried mint once, years ago, and didn’t speak to anyone for a whole week. Ding-a-ling!',
  'Dinga stops for every hot animal on the road, even when it makes her late, which is always. Every single one. “Oink! Oink! Oink!” say three pink piglets cooling off by the pond. “Strawberry, please!”',
  '“Putt-putt-putt!” says Old Bertha the tractor, chugging slowly across the hay field. “One cone for me, please, and one for my radiator. It’s been a very long morning, and I’m not as young as I was.”',
  'HONK! HONK! A big shiny food truck with gold paint and flashing lights roars past, much too fast. “Move over, slowpoke!” it blares. “Some of us have important places to be, and they don’t include cows!”',
  'Dust flies everywhere. Dorothy sneezes. The piglets cough. And Dinga’s little bell gives one small, sad ding. “Slowpoke,” Dinga whispers to {name}. “Maybe I am. I do stop a lot.”',
  'But round the very next bend, there’s the big shiny truck, stuck deep in a muddy ditch. Its wheels spin and spin and spin. Whirr, splat! Whirr, splat! There’s mud all over that beautiful gold paint, and some on its lights.',
  'Dinga stops. Of course she stops. Dinga always stops. “Ding-a-ling! Do you need a hand?” The big truck sniffs, and its fancy lights blink, once, twice. “…Maybe,” it says, very quietly. “A small one.”',
  'The cows push. The piglets push. Old Bertha ties on a rope and pulls with all her horsepower. Heave, ho! Heave, ho! But the big truck’s wheels just spin in the slippery mud, and it sinks a little deeper.',
  'Then {name} spots something in the back of Dinga: a stack of flat cardboard boxes that the ice-cream cones came in. “Put them under the wheels!” says {name}. “The wheels just need something to grip!”',
  'Push! Pull! Heave! The spinning wheels bite into the cardboard, and POP! Out rolls the big shiny truck, muddy right up to the roof. “Thank you,” it says quietly. “And I’m sorry I was rude. You stop for everyone, don’t you?”',
  'That afternoon, there’s ice cream AND hot chips for everyone on Buttercup Lane. (Dorothy has vanilla.) The big truck says the mud looks rather nice, actually. Ding-a-ling! goes Dinga. Beep, goes the big truck, very politely. Hooray, {name}!',
];

export default {
  id: 'kind-little-ice-cream-van',
  title: 'The Kind Little Ice-Cream Van',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'vehicle-friends',
  touches: ['vehicles-with-faces', 'big-little-moments'],
  blurb:
    'Dinga the little ice-cream van stops for every hot animal on Buttercup Lane, which makes her late. When a rude, shiny food truck gets stuck in the mud, stopping turns out to be the best thing about her.',
  lesson: 'Stopping to help is never a waste of time, even for someone who was rude.',
  artStyle:
    'Sun-baked country picture-book art in soft gouache and colored pencil with gentle rounded shapes and a long, winding road across every spread: buttercup meadows, a hay field, a duck pond, wooden gates, a muddy ditch at a bend. Dinga is a small, round, cream-and-mint ice-cream van with a friendly face on her front, a striped awning, a brass bell and a giant cone on her roof; the food truck is big, boxy and shiny with gold trim, flashing lights and a haughty face that softens by the end. Dorothy is a droopy black-and-white cow, three pink piglets, Old Bertha a rusty red tractor with a kind grin. Buttery yellows, mint, sky blue and warm earth; gentle, sunny, nothing scary.',
  scenes: [
    'Dinga the ice-cream van rolling down a buttercup lane, {name} ringing the bell.',
    'Dorothy the droopy cow at a gate, licking a vanilla cone.',
    'Three pink piglets by a pond with strawberry cones and sprinkles.',
    'Old Bertha the red tractor in the hay field with two cones.',
    'A big shiny gold food truck roaring past in a cloud of dust.',
    'Dinga in the dust, her little bell drooping; Dorothy sneezing.',
    'The shiny truck stuck in a muddy ditch, wheels spinning, mud flying.',
    'Dinga pulled up beside the ditch, offering help; the big truck blinking.',
    'Cows and piglets pushing, Old Bertha pulling a rope.',
    '{name} sliding flat cardboard cone boxes under the big truck’s wheels.',
    'The big truck popping out of the ditch, muddy to the roof.',
    'Everyone on Buttercup Lane with ice cream and hot chips; the truck beeping politely.',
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
      ask: 'What should {name} put on the piglets’ ice cream: sprinkles, or a cherry?',
      options: [
        {
          icon: '🌈',
          label: 'Sprinkles',
          line: '{name} shakes on rainbow sprinkles. Ding-a-ling!',
        },
        { icon: '🍒', label: 'A cherry', line: '{name} pops a cherry on top. Ding-a-ling!' },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} call the animals to help: ring the bell, or shout for help?',
      options: [
        {
          icon: '🔔',
          label: 'Ring the bell',
          line: '{name} rings the bell. Ding-a-ling! Here they come!',
        },
        {
          icon: '📣',
          label: 'Shout for help',
          line: '{name} shouts, “Help, everyone!” Here they come!',
        },
      ],
    },
  ],
} satisfies StarterStory;
