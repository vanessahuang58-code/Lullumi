import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mice. And a cat.',
  'Sit. Squish. Long.',
  'A meeting, {name}.',
  'A plan. A long plan.',
  'A bell on the cat!',
  'Nobody is scared.',
  '“Who?” asks {name}.',
  'Ceiling. Hm.',
  'Jingle. Jingle.',
  'Tie. Tie. Tie.',
  'She likes it.',
  '“Who takes it off?”',
  'Shh. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Forty mice live in an old house. They live under the stairs. A big cat lives there too.',
  'The cat likes to sit on warm things. She sits on mice! It doesn’t hurt. But they’re stuck there all night.',
  'The mice never hear her coming. So Mayor Thimbleby calls a meeting. {name} comes too.',
  '“I have a very good plan!” says the Mayor. It’s on a very long paper.',
  'Here’s the plan. Put a bell on the cat! Then the mice will hear her and run. Hooray!',
  'All the mice clap. “I’m so strong!” says a mouse named Brickle. (But some mice are hiding in the teapot.)',
  '“It’s a good plan,” says {name}. “But who will put the bell on the cat?” It gets very quiet.',
  'The mice all look up at the ceiling. Nobody says, “I will!” They’re all too scared.',
  'The Mayor looks at the bell. It was his plan. So he goes, and {name} goes too. Jingle, jingle.',
  'Shh! The cat is asleep. The Mayor ties the bell on her tail. It’s hard to do! But he does it.',
  'The cat wakes up. Jingle! She likes the bell! Jingle, jingle, all night long! Now the mice can’t sleep.',
  '“It’s easy to say it,” says the Mayor. “It’s hard to do it. Now who will take it OFF?” They all look up again.',
  'But the cat gets sleepy. The bell stops. So now the mice sit on HER! She’s so warm. Goodnight, cat. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is the old house on Thimble Lane. Forty mice live under the stairs. And this is Mrs. Plumptious, the cat.',
  'Mrs. Plumptious likes to sit on warm things. Socks. Toast. Mice. It does not hurt. It just takes all night.',
  'So Mayor Thimbleby calls a meeting. Midnight. Under the stairs. {name} is invited, to take the notes.',
  'The Mayor has a plan. It is a very good plan. It is on a very long scroll. It has forty-seven steps.',
  'Steps one to forty-six are snacks. Step forty-seven says: Put a bell on the cat. Everybody claps.',
  'Everybody agrees. Everybody is very brave. “I am so strong!” says a mouse named Brickle. But the teapot in the corner is very full tonight. Some mice are hiding in it.',
  '{name} has a small question. “Who is going to put the bell on the cat?” It goes very quiet.',
  'Everybody looks at the ceiling. The ceiling does not volunteer. There is no step that says who.',
  'The Mayor looks at the bell for a long time. Then he goes himself. {name} goes too. Jingle. Jingle.',
  'Mrs. Plumptious is asleep. The Mayor ties the bell to her tail. It takes eleven tries.',
  'Mrs. Plumptious opens one eye. She looks at the bell. Long pause. She likes it. Jingle. All night.',
  '“Saying is easy. Doing is hard,” says the Mayor. New plan: Take the bell off the cat. Everybody looks at the ceiling.',
  'But Mrs. Plumptious is sleepy now. Jingle… jin… Still. So the mice sit on HER. Goodnight, cat. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is the old house on Thimble Lane. Under the stairs live forty mice. And this is Mrs. Plumptious. She is a cat. She is very large. One ear is inside out.',
  'Mrs. Plumptious likes to sit on warm things. Warm socks. Warm toast. Warm mice. It does not hurt. It just takes a long time. Ask Uncle Crumb.',
  'So Mayor Thimbleby calls a meeting. Midnight. Under the stairs. Bring a snack. The Mayor wears a thimble for a hat. {name} is invited, to take the notes.',
  'The Mayor has a plan. It is a very good plan. It is on a very long scroll. It rolls out of the door and down the hall. It has forty-seven steps.',
  'Steps one to forty-six are snacks. Step forty-seven says: Put a bell on the cat. “Then we will hear her coming,” says the Mayor. Everybody claps.',
  'Everybody agrees. Brickle, the strongest mouse, is very brave. Everybody is very brave. Nobody is scared. The teapot in the corner is very full tonight.',
  '{name} has a small question. “Who is going to put the bell on the cat?” It goes very quiet under the stairs. Even the snacks are quiet.',
  'Everybody looks at the ceiling. The ceiling does not volunteer. Brickle remembers he has to wash his tutu. There is no step on the scroll that says who.',
  'The Mayor looks at the bell for a long time. Then he goes himself. {name} goes too. They are very quiet. The bell is not. Jingle. Jingle.',
  'Mrs. Plumptious is asleep on the warm cupboard. Her inside-out ear twitches. The Mayor ties the bell to her tail. It takes eleven tries. {name} holds the candle.',
  'Mrs. Plumptious opens one eye. She looks at the bell. She looks at the Mayor. Long pause. She swishes her tail. Jingle. She likes it. All night.',
  '“I have learned something,” says the Mayor. “Saying is easy. Doing is hard. Also, bells are loud.” New plan: Take the bell off the cat. Everybody looks at the ceiling.',
  'But Mrs. Plumptious is tired from swishing. Jingle… jin… She is very still and very warm. So tonight, the mice sit on HER. Goodnight, cat. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is the old house on Thimble Lane. Under the stairs live forty mice. And this is Mrs. Plumptious. She is a cat. She is very large. One of her ears is inside out.',
  'Mrs. Plumptious likes to sit on warm things. Warm socks. Warm toast. Warm mice. It does not hurt. It just takes a long time. Last week she sat on Uncle Crumb until Thursday.',
  'So Mayor Thimbleby calls a meeting. Midnight. Under the stairs. Bring a snack. The Mayor wears a thimble for a hat. {name} is invited, to take the notes.',
  'The Mayor has a plan. It is a very good plan. It is on a very long scroll. The scroll rolls out of the door and down the hall. It has forty-seven steps.',
  'Steps one to forty-six are snacks. Step forty-seven says: Put a bell on the cat. “Then we will hear her coming,” says the Mayor. Everybody claps.',
  'Everybody agrees. It is a very good plan. Brickle, the strongest mouse, is very brave. Everybody is very brave. Nobody is scared. The teapot in the corner is very full tonight.',
  '{name} has a question. It is a small question. “Who is going to put the bell on the cat?” It goes very quiet under the stairs. Even the snacks are quiet.',
  'Everybody looks at the ceiling. The ceiling does not volunteer. Brickle remembers he has to wash his tutu. The Mayor checks his scroll. There is no step that says who.',
  'The Mayor looks at the bell for a long time. Then he picks it up. He will go himself. {name} goes too. They are very quiet. The bell is not. Jingle. Jingle.',
  'Mrs. Plumptious is asleep on the warm cupboard. Her inside-out ear twitches. The Mayor ties the bell to her tail. It takes eleven tries. {name} holds the candle.',
  'Mrs. Plumptious opens one eye. She looks at the bell. She looks at the Mayor. Long pause. Then she swishes her tail. Jingle. She likes it. She swishes all night.',
  'Next night, another meeting. “I have learned something,” says the Mayor. “Saying is easy. Doing is hard. Also, bells are loud.” New plan: Take the bell off the cat. Everybody looks at the ceiling.',
  'But Mrs. Plumptious is tired from swishing. Jingle… jin… She is very still. She is very warm. So tonight, the mice sit on HER. Goodnight, Mayor. Goodnight, cat. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is the old house on Thimble Lane. Under the stairs live forty mice. And this is Mrs. Plumptious. She is a cat. She is very large. She is very orange. One of her ears is inside out.',
  'Mrs. Plumptious likes to sit on warm things. Warm socks. Warm toast. Warm mice. When she sits on a mouse, it does not hurt. It just takes a long time. Last week she sat on Uncle Crumb until Thursday.',
  'So Mayor Thimbleby calls a meeting. Midnight. Under the stairs. Bring a snack. The Mayor wears a thimble for a hat, and he loves meetings. {name} is invited, to take the notes.',
  'The Mayor has a plan. It is a very good plan. It is written on a very long scroll. The scroll rolls out of the door, down the hall and into the kitchen. It has forty-seven steps.',
  'Steps one to forty-six are snacks. Step forty-seven says: Put a bell on the cat. “Then,” says the Mayor, “we will hear her coming. Jingle, jingle. And we will run.” Everybody claps.',
  'Everybody agrees. It is a very good plan. Brickle, the strongest mouse, is very brave. Everybody is very brave. Nobody is scared of Mrs. Plumptious at all. The teapot in the corner is very full tonight.',
  '{name} has a question. It is a small question. {name} asks it anyway. “Who is going to put the bell on the cat?” It goes very quiet under the stairs. Even the snacks are quiet.',
  'Everybody looks at the ceiling. The ceiling does not volunteer. Brickle remembers he has to wash his tutu. The Mayor checks his scroll, twice. There is no step that says who.',
  'The Mayor looks at the bell for a long time. Then he picks it up. He will go himself. {name} goes too, holding the ribbon. They are very quiet. The bell is not quiet. Jingle. Jingle. Jingle.',
  'Mrs. Plumptious is asleep on the warm boiler cupboard. She is snoring. Her inside-out ear twitches. The Mayor ties the bell to her tail. It takes eleven tries. {name} holds the candle.',
  'Mrs. Plumptious opens one eye. She looks at the bell. She looks at the Mayor. She looks at the bell again. Long pause. Then she swishes her tail. Jingle. She likes it. She swishes all night.',
  'Next night, another meeting. “I have learned something,” says the Mayor. “Saying is easy. Doing is hard. Also, bells are loud.” Step one of his new plan: Take the bell off the cat. Everybody looks at the ceiling.',
  'But Mrs. Plumptious is tired from all that swishing. Jingle… jingle… jin… She curls up. She is very still. She is very warm. So tonight, the mice sit on HER. Goodnight, Mayor. Goodnight, cat. Goodnight, {name}.',
];

export default {
  id: 'mayor-thimbleby-has-a-very-good-plan',
  title: 'Mayor Thimbleby Has a Very Good Plan',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'small-outsmarts-big'],
  source: { tale: 'The Mice in Council', origin: 'Aesop’s Fables (Townsend no. 107)' },
  blurb:
    'Mrs. Plumptious the enormous orange cat likes to sit on warm mice, for days. Mayor Thimbleby has a forty-seven-step plan to stop her, and forty-six of the steps are snacks. {name} takes the notes and asks the one small question nobody planned for.',
  lesson: 'Saying what should be done is easy. Doing it is the hard part.',
  artStyle:
    'Quiet, flat-color picture book in muted gouache with crisp shapes and lots of empty space, like a deadpan book where the joke is in the picture: night-time browns, dusty plum, candle yellow and one big block of orange for the cat. The old house on Thimble Lane has a staircase with a mouse-sized door underneath, a long hall with a rug, a kitchen, a warm boiler cupboard and a window with a round moon. The mice are small and grey-brown with pink ears and tiny eyes that glance sideways; they all look alike except the Mayor and Brickle. Mayor Thimbleby is a plump, serious mouse with a silver thimble worn as a hat, a red sash, round spectacles and a scroll that never ends. Brickle is a very muscly mouse in a small pink tutu. Uncle Crumb is an elderly mouse with a long white moustache. Mrs. Plumptious is an enormous, round, fluffy orange cat with half-closed eyes, one ear turned inside out (pink side showing) and a long swishy tail; she always looks calm and pleased. The bell is a tiny silver bell shaped like a star, on a blue ribbon. The child is in pyjamas with a notepad and pencil. Visual gags: the pictures contradict the narrator (forty mice crammed into a teapot when “nobody is scared”, everybody staring at the ceiling, Brickle suddenly washing a tutu).',
  scenes: [
    'The old house on Thimble Lane at night with the moon at the window; a tiny door under the stairs; a vast orange cat asleep on the rug.',
    'Mrs. Plumptious sitting contentedly on a warm pile of socks, toast and one patient elderly mouse with a white moustache; a calendar shows Tuesday to Thursday.',
    'Midnight meeting under the stairs: mice on cotton-reel stools with snacks; Mayor Thimbleby in his thimble hat at a matchbox desk; the child with a notepad that says “Meeting”.',
    'The Mayor unrolling an enormous scroll that runs out of the door, down the hall, under the rug and into the kitchen.',
    'Close-up of the scroll: forty-six little drawings of snacks, then a star-shaped bell; the mice clapping.',
    'The narrator says nobody is scared, but forty mice are squashed inside one teapot in the corner, tails sticking out; Brickle flexing in his tutu, eyes wide.',
    'The child raising a hand and asking the question; every mouse frozen, crumbs halfway to their mouths.',
    'Every mouse staring up at the ceiling; Brickle washing a tiny tutu in a thimble; the Mayor reading the scroll in the kitchen.',
    'The Mayor and the child tiptoeing down the dark hall by candlelight with the star-shaped bell jingling loudly.',
    'Mrs. Plumptious snoring on the warm boiler cupboard; the Mayor, knees knocking, tying the bell to her tail; the child holding the candle.',
    'Mrs. Plumptious with one eye open looking at the bell, then swishing her tail happily all night; mice under the stairs with pillows over their ears.',
    'A second meeting: the Mayor looking tired with a short new scroll; everyone staring at the ceiling again.',
    'Mrs. Plumptious curled up fast asleep, still; all forty mice snuggled on her warm orange tummy; the child in pyjamas waving goodnight.',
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
      ask: 'What snack should {name} bring to the midnight meeting: cheese cubes or a crumpet?',
      options: [
        {
          icon: '🧀',
          label: 'Cheese cubes',
          line: '{name} brings cheese cubes. The Mayor eats three.',
        },
        { icon: '🥞', label: 'A crumpet', line: '{name} brings a crumpet. The Mayor eats half.' },
      ],
    },
    {
      afterPage: 7,
      ask: 'Who should {name} look at first: the Mayor, or Brickle, the strongest mouse?',
      options: [
        {
          icon: '🎩',
          label: 'The Mayor',
          line: '{name} looks at the Mayor. The Mayor looks away.',
        },
        { icon: '💪', label: 'Brickle', line: '{name} looks at Brickle. Brickle looks away.' },
      ],
    },
  ],
} satisfies StarterStory;
