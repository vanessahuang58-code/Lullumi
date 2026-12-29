import type { PageTexts, StarterStory } from '../types';

// Breathless, numbered ideas that tumble over each other, until Pebble asks
// his friends what they like and the tenth idea is the slowest one.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pebble has ideas! “Ooh!”',
  'Sandcastle Day with {name}!',
  'Plip, plop. Rain!',
  'Idea one: a leaf! Whoosh!',
  'Idea two: a cave! Bonk!',
  'Idea three: “Stop, clouds!” No.',
  'Idea four: Ripple’s back! Sploosh!',
  'Five! Six! Seven! Pip is tired.',
  '{name} says, “Breathe. Ask.”',
  '“I like sliding!” says Pip.',
  'Whoosh! Into the waves!',
  'Giggly and sandy!',
  'Idea ten: float.',
  'Hold hands, {name}!',
  'A rainbow! Ooh!',
  'See you tomorrow, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Pebble the otter. He has lots and lots of ideas! When he gets one, he says, “Ooh!”',
  'Today is Sandcastle Day at the beach. {name} is there with Pip the penguin and Ripple the dolphin. They want to make a very big sandcastle!',
  'Plip, plop! Oh no, it’s raining! Rain will wash the sandcastle away. “Ooh!” says Pebble. “I know what to do! I have ten ideas!”',
  '“Idea One! Let’s use a big leaf for an umbrella!” Whoosh! The wind blows the leaf away.',
  '“Idea Two! Let’s make it in the cave!” But it’s too dark in there. Pip walks into the wall. Bonk!',
  '“Idea Three! Let’s ask the clouds to stop!” They ask nicely. But it just rains more!',
  '“Idea Four! Let’s make it on Ripple’s back!” Pebble puts sand on Ripple. It tickles! Ripple sneezes, and the sand falls off.',
  '“Idea Five! Six! Seven!” Pebble talks so fast that nobody can keep up. Pip is tired. She sits down in the rain.',
  '“Pebble, stop and take a breath,” says {name}. “Let’s ask our friends what they like to do.” Pebble didn’t think of that!',
  '“I like to splash,” says Ripple. “I like to slide on my tummy,” says Pip. “Ooh!” says Pebble. “Idea Eight! Let’s make a big slide out of sand!”',
  'It’s a great idea! And here’s Idea Nine. The rain makes the sand wet, so it’s very slippery! Now they slide so fast! Splash, into the sea!',
  'They slide again and again. They laugh so much! Now everyone is sandy, and everyone is tired. Even Pebble!',
  '“Idea Ten,” says Pebble. He says it slowly this time. “Let’s float on our backs and rest.”',
  '“Otters hold hands when they sleep,” says Pebble. “Then the water can’t pull them apart.” So they all hold hands.',
  'The rain stops. A rainbow comes out! “Ooh!” says Pebble. Is it a new idea? “No,” he says. “It’s just pretty.”',
  'They never did make a sandcastle. But it was the best Sandcastle Day ever! See you tomorrow, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Pebble the otter. Pebble has ideas. Lots of ideas. Usually all at once. “Ooh!” he says. That means another one is coming.',
  'Today is Sandcastle Day at Coral Cove. Pip the penguin, Ripple the dolphin and {name} are building the biggest sandcastle ever.',
  'Then: plip. Plop. PLOP. Rain! “Ooh!” says Pebble. “Don’t worry, everyone. I have ideas! Ten of them!”',
  '“Idea One: a giant leaf umbrella!” Pebble holds it up. Whoosh! The wind blows it away. It lands on a crab. “Sorry, crab!”',
  '“Idea Two! No, wait, Three! No, TWO: build it in the cave!” But the cave is very dark. Pip bumps into the wall. Bonk. “Ow-ish,” says Pip.',
  '“Ooh! Idea Three: ask the clouds nicely!” “Please, clouds, stop raining?” The clouds rumble and rain even harder. “That’s a no,” says Ripple.',
  '“Ooh! OOH! Idea Four: build the castle on Ripple’s back!” “I’m not sure—” says Ripple, but Pebble is already piling on sand. Ripple sneezes. Sploosh.',
  '“Idea Five, Six, Seven!” Pebble talks so fast his whiskers wiggle. Shell drums! Seaweed hats! Rain soup! Nobody can keep up. Pip sits down in a puddle. She looks tired.',
  '{name} puts a hand on Pebble’s shoulder. “Pebble. Take a big breath. What if we ask everyone what they like?” Pebble opens his mouth. Then he closes it. Asking. That’s a new idea.',
  '“I like splashing,” says Ripple. “I like sliding on my tummy,” says Pip. “Penguins slide on ice. But wet sand works too.” Pebble’s eyes go wide. “Ooh. Idea Eight: a sand slide!”',
  'Then everyone slides. Idea Nine: the rain makes the sand extra slippery! Whoosh, down the hill and into the waves! The rain turns out to be the best part.',
  'They slide and slide until they are giggly and sandy and tired. Even Pebble is tired, which has never happened before. Not once.',
  '“Idea Ten,” says Pebble. He says it slowly, for the very first time. “Let’s float.” So everyone floats on their backs in the warm, rainy sea.',
  'Pebble takes Pip’s flipper and {name}’s hand. “Otters hold hands when they sleep,” he says, “so they don’t drift apart.” So everyone holds on. Ripple joins in with a fin.',
  'The rain stops. A rainbow comes out over the cove. “Ooh!” says Pebble. Everyone waits for another idea. “…No. Just ooh. It’s pretty.”',
  'The sandcastle never got built. But it was the best Sandcastle Day ever. Tomorrow Pebble will have ten new ideas. Maybe eleven. See you tomorrow, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Pebble the otter. Pebble has ideas. Lots and lots of ideas. Usually all at the same time. “Ooh!” he says. That means another one is on its way.',
  'Today is Sandcastle Day at Coral Cove. Pip the penguin, Ripple the dolphin and {name} are building the biggest, tallest sandcastle the beach has ever seen.',
  'Then: plip. Plop. PLOP. Rain! Big, fat drops of it. “Ooh!” says Pebble. “Don’t worry, everyone. I have ideas! Ten of them! At least!”',
  '“Idea One: a giant leaf umbrella!” Pebble holds it up high. Whoosh! The wind grabs it and blows it away. It lands right on top of a crab. “Sorry, crab!”',
  '“Idea Two! No, wait, Three! No, TWO: build it inside the cave!” But the cave is very, very dark. Pip bumps right into the wall. Bonk. “Ow-ish,” says Pip.',
  '“Ooh! Idea Three: ask the clouds nicely!” “Please, clouds, could you stop raining?” The clouds rumble and rain even harder. “I think that’s a no,” says Ripple.',
  '“Ooh! OOH! Idea Four: build the castle on Ripple’s back!” “I’m not sure that’s—” says Ripple, but Pebble is already piling on sand. It tickles. Ripple sneezes. Sploosh.',
  '“Idea Five, Six, Seven!” Pebble talks so fast his whiskers wiggle. Shell drums! Seaweed hats! Rain soup! Nobody can keep up. Pip sits down in a puddle. She looks very tired.',
  '{name} puts a hand on Pebble’s shoulder. “Pebble. Take a big breath. What if we ask everyone what they like?” Pebble opens his mouth. Then he closes it again. Asking. That is a brand-new idea.',
  '“I like splashing,” says Ripple. “I like sliding on my tummy,” says Pip. “Penguins slide on the ice back home. But wet sand works too.” Pebble’s eyes go wide. “Ooh. Idea Eight: a sand slide!”',
  'Then everyone slides. And Idea Nine: the rain makes the sand extra, extra slippery! Whoosh, all the way down the hill and into the waves! The rain turns out to be the best part.',
  'They slide and slide until they are giggly and sandy and completely worn out. Even Pebble is tired, which has never, ever happened before. Not once in his whole life.',
  '“Idea Ten,” says Pebble. He says it slowly, for the very first time. “Let’s float.” So everyone floats on their backs in the warm, rainy sea, looking up at the sky.',
  'Pebble takes Pip’s flipper and {name}’s hand. “Otters hold hands when they sleep,” he says, “so they don’t drift apart.” So everyone holds on tight. Ripple joins in with a fin.',
  'The rain stops. A rainbow comes out, right over the cove. “Ooh!” says Pebble. Everyone waits for the next idea. “…No. Just ooh. It’s pretty.”',
  'The sandcastle never got built. But it was the best Sandcastle Day ever. Tomorrow, Pebble will have ten new ideas. Maybe eleven. See you tomorrow, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Pebble the otter. Pebble has ideas. Lots and lots of ideas. Usually all at the same time, tumbling out on top of each other. “Ooh!” he says. That means another one is on its way.',
  'Today is Sandcastle Day at Coral Cove, where the river meets the sea. Pip the penguin, Ripple the dolphin and {name} are building the biggest, tallest sandcastle the beach has ever seen.',
  'Then: plip. Plop. PLOP. Rain! Big, fat, splashy drops of it. “Ooh!” says Pebble, bouncing. “Don’t worry, everyone. I have ideas! Ten of them! At least ten!”',
  '“Idea One: a giant leaf umbrella!” Pebble holds it up as high as he can. Whoosh! The wind grabs it and blows it away down the beach. It lands right on top of a crab. “Sorry, crab!”',
  '“Idea Two! No, wait, Three! No, TWO: build it inside the cave!” But the cave is very, very dark, and nobody can see a thing. Pip bumps right into the wall. Bonk. “Ow-ish,” says Pip.',
  '“Ooh! Idea Three: ask the clouds nicely!” “Please, clouds, could you stop raining for a bit?” The clouds rumble and grumble and rain even harder. “I think that’s a no,” says Ripple.',
  '“Ooh! OOH! Idea Four: build the castle on Ripple’s back!” “I’m not sure that’s a good—” says Ripple, but Pebble is already piling on sand. It tickles. Ripple sneezes. SPLOOSH.',
  '“Idea Five, Six, Seven!” Pebble talks so fast his whiskers wiggle. Shell drums! Seaweed hats! Rain soup! Nobody can keep up, not even the seagulls. Pip sits down in a puddle. She looks very, very tired.',
  '{name} puts a gentle hand on Pebble’s shoulder. “Pebble. Take a big breath. What if we ask everyone what they like?” Pebble opens his mouth. Then he closes it again. Asking. That is a completely brand-new idea.',
  '“I like splashing,” says Ripple. “I like sliding on my tummy,” says Pip. “Penguins slide on the ice back home in Frost Bay. But wet sand works too.” Pebble’s eyes go very wide. “Ooh. Idea Eight: a sand slide!”',
  'Then everyone slides. And here is Idea Nine: the rain makes the sand extra, extra slippery! Whoosh, all the way down the hill and into the waves! The rain turns out to be the very best part.',
  'They slide and slide until they are giggly and sandy and completely worn out. Even Pebble is tired, which has never, ever happened before. Not once in his whole, entire, zooming life.',
  '“Idea Ten,” says Pebble. He says it slowly, for the very first time, one word at a time. “Let’s. Float.” So everyone floats on their backs in the warm, rainy sea, looking up at the soft grey sky.',
  'Pebble takes Pip’s flipper and {name}’s hand. “Otters hold hands when they sleep,” he says, “so they don’t drift apart.” So everyone holds on tight, in a floating circle. Ripple joins in with a fin.',
  'The rain stops. A rainbow comes out, right over the cove. “Ooh!” says Pebble. Everyone waits for the next idea. And waits. “…No,” says Pebble. “Just ooh. It’s pretty.”',
  'The sandcastle never got built. But it was the best Sandcastle Day there has ever been. Tomorrow, Pebble will have ten new ideas. Maybe eleven. Maybe twelve. See you tomorrow, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Pebble the otter. Pebble has ideas. Lots and lots and lots of ideas. Usually all at the same time, tumbling out on top of each other like puppies. “Ooh!” he says. That means another one is on its way, and it’s coming fast.',
  'Today is Sandcastle Day at Coral Cove, where the river meets the sea. Pip the penguin, Ripple the dolphin and {name} are building the biggest, tallest, most magnificent sandcastle the beach has ever seen.',
  'Then: plip. Plop. PLOP. Rain! Big, fat, splashy drops of it, pattering on the castle walls. “Ooh!” says Pebble, bouncing. “Don’t worry, everyone. I have ideas! Ten of them! At least ten!”',
  '“Idea One: a giant leaf umbrella!” Pebble holds it up as high as he possibly can. Whoosh! The wind grabs it and blows it away down the beach. It lands right on top of a very surprised crab. “Sorry, crab!”',
  '“Idea Two! No, wait, Three! No, TWO: build it inside the cave!” But the cave is very, very dark, and nobody can see a single thing. Pip bumps right into the wall. Bonk. “Ow-ish,” says Pip, politely.',
  '“Ooh! Idea Three: ask the clouds nicely!” “Please, clouds, could you possibly stop raining for a bit?” The clouds rumble and grumble and rain even harder than before. “I think that’s a no,” says Ripple.',
  '“Ooh! OOH! Idea Four: build the castle on Ripple’s back!” “I’m not sure that’s a very good—” says Ripple, but Pebble is already piling on sand. It tickles terribly. Ripple sneezes. SPLOOSH.',
  '“Idea Five, Six, Seven!” Pebble talks so fast his whiskers wiggle. Shell drums! Seaweed hats! Rain soup! Nobody can keep up, not even the seagulls, who are very good at keeping up. Pip sits down in a puddle. She looks very, very tired.',
  '{name} puts a gentle hand on Pebble’s shoulder. “Pebble. Take a big breath. What if we ask everyone what they like?” Pebble opens his mouth. Then he closes it again. Asking. That is a completely brand-new idea, and he has never had it before.',
  '“I like splashing,” says Ripple. “I like sliding on my tummy,” says Pip. “Penguins slide on the ice back home in Frost Bay. But wet sand works too.” Pebble’s eyes go very, very wide. “Ooh. Idea Eight: a sand slide!”',
  'Then everyone slides. And here is Idea Nine: the rain makes the sand extra, extra, extra slippery! Whoosh, all the way down the hill and into the waves! The rain they were worried about turns out to be the very best part.',
  'They slide and slide until they are giggly and sandy and completely worn out. Even Pebble is tired, which has never, ever happened before. Not once in his whole, entire, zooming, somersaulting life.',
  '“Idea Ten,” says Pebble. He says it slowly, for the very first time, one word at a time. “Let’s. Float.” So everyone floats on their backs in the warm, rainy sea, bobbing gently, looking up at the soft grey sky.',
  'Pebble takes Pip’s flipper and {name}’s hand. “Otters hold hands when they sleep,” he says, “so they don’t drift apart.” So everyone holds on tight, in a floating circle on the waves. Ripple joins in with a fin.',
  'The rain stops. A rainbow comes out, right over the cove, bright and enormous. “Ooh!” says Pebble. Everyone waits for the next idea. And waits. And waits. “…No,” says Pebble. “Just ooh. It’s pretty.”',
  'The sandcastle never got built. Not even a little bit. But it was the best Sandcastle Day there has ever been. Tomorrow, Pebble will have ten new ideas. Maybe eleven. Maybe twelve. See you tomorrow, {name}!',
];

export default {
  id: 'pebble-has-ten-ideas',
  title: 'Pebble Has Ten Ideas',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Rain on Sandcastle Day! Pebble the otter has ten ideas to fix it, all at once, and every one goes splashily wrong. Then {name} suggests something new: asking everyone what they like.',
  lesson: 'Slowing down and asking others can lead to the best idea of all.',
  artStyle:
    'Splashy, sunny-then-rainy seaside picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), full of motion and comic timing. Pebble is a sleek brown otter with wiggly whiskers, always mid-bounce; each of his ideas appears as a numbered, hand-lettered bubble (Idea One, Idea Two…) that crowds the page as he talks faster. Pip is a small, polite penguin; Ripple is a friendly grey-blue dolphin. Coral Cove: a sandy beach, a half-built sandcastle, a dark sea cave, a crab under a leaf, wet sand slide, big rain drops, and a rainbow over the sea at the end.',
  scenes: [
    'Pebble bouncing, “Ooh!” bubbles popping around his head.',
    'Pip, Ripple and the child building a huge sandcastle.',
    'Rain starting; Pebble holding up ten fingers.',
    'A giant leaf blowing away onto a surprised crab.',
    'Pip bumping into the wall of a very dark cave.',
    'Pebble asking the clouds; the clouds raining harder.',
    'A sandcastle on Ripple’s back; Ripple sneezing.',
    'Idea bubbles crowding the page; Pip sitting tired in a puddle.',
    'The child’s hand on Pebble’s shoulder; Pebble’s mouth closed for once.',
    'Pip showing a belly slide; Pebble’s eyes wide.',
    'Everyone sliding down wet sand into the waves.',
    'Giggly, sandy, tired friends lying in a heap.',
    'Everyone floating on their backs in the rain.',
    'A floating circle holding paws, flippers and a fin.',
    'A rainbow over Coral Cove; Pebble saying “Ooh.”',
    'The washed-away sandcastle and happy friends waving.',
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
      ask: 'What should {name} add to the sandcastle: a tall tower, or a moat full of water?',
      options: [
        {
          icon: '🏰',
          label: 'A tall tower',
          line: '{name} builds a tower so tall it wobbles.',
        },
        {
          icon: '🌊',
          label: 'A moat',
          line: '{name} digs a moat all the way around and fills it with seawater.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Who should go down the sand slide first: {name}, or Pip?',
      options: [
        {
          icon: '🙋',
          label: 'Me first',
          line: '{name} goes first. Whoosh! Splash!',
        },
        {
          icon: '🐧',
          label: 'Pip first',
          line: 'Pip goes first, flippers out. Whoosh! Splash!',
        },
      ],
    },
  ],
} satisfies StarterStory;
