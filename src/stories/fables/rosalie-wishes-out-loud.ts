import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“I wish, I wish!”',
  '“Whisk me away!”',
  'Knock! STAMP!',
  '“Er… just the basket?”',
  '“Grow up quick!”',
  'A beard! “Goo.”',
  '“Things, follow me!”',
  'Sock, spoon, cat!',
  'Gate! Bike! Help!',
  '{name} asks: “Back?”',
  'Careful words. STAMP!',
  '“Biscuit, {name}?”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Rosalie is the babysitter. She makes wishes all day! “I wish this sock had a friend!” {name} laughs.',
  'She picks up all the dirty clothes. “Ugh! I wish someone would take me far away from this mess!”',
  'Knock, knock! It’s a heron on roller skates. “I’m from the Wish Post!” he says. When he goes STAMP, a wish comes true!',
  '“Take me away?” says Rosalie. “Oh no! I didn’t mean it! Can you just help me carry this?” So he helps her.',
  'Mabli comes over with Baby Fergal. “I want a wish too!” she says. “I wish Fergal would grow up fast!” STAMP!',
  'Oh no! Fergal is still a baby. But now he has a big beard! “Goo,” he says.',
  '“My turn!” says Rosalie. “I wish everything I touch would follow me! Then I can clean up fast!” STAMP!',
  'She touches a sock. It follows her! Then a spoon, the cat and a cushion! They make a long conga line.',
  'They go outside. She bumps into the gate, and a bike. Now they all follow her too! “Help!”',
  '“Can we undo a wish?” asks {name}. “Yes,” says the bird. “But you have to say just what you mean.”',
  '{name} and Rosalie think hard. They write, “Put everything back where it goes.” STAMP! It all goes back!',
  '“Next time, I’ll think before I wish,” says Rosalie. Fergal’s beard is gone too! “Do you want a cookie, {name}?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s raining. Rosalie the babysitter wishes out loud all day. “I wish this sock had a twin!” {name} laughs. “You always wish!”',
  'Rosalie heaves up the laundry basket. “Ugh! I wish someone would come and whisk me far away from all this mess!”',
  'Knock, knock! A heron in a postal cap, on roller skates with little wings. “Wish Post! Somebody called?” STAMP!',
  'Rosalie gulps. “Whisked away? Me? Er… I only meant, could you help me carry this basket?” “Certainly,” says the heron.',
  'Mabli from next door pops in with baby Fergal. “Wishes? Ooh! I wish Fergal would grow up quick!” STAMP!',
  'Fergal is still a baby, but now he has a huge ginger beard. “Goo,” he says, in a very deep voice.',
  'Rosalie laughs so hard. “My turn! I wish everything I touch would follow me, so tidying is easy!” STAMP!',
  'Rosalie touches a sock. It follows her. Then a spoon. Then the cat. Then a cushion. It’s a conga line!',
  'Out in the garden, she bumps the gate, the bike and the washing line. They all follow too. “Help!”',
  '{name} tugs the heron’s wing. “Can wishes go back?” “Yes,” says the heron, “if you say exactly what you mean.”',
  '{name} and Rosalie write it carefully: “Put everything back where it belongs.” STAMP! Everything zooms home, perfectly tidy!',
  '“Next time, I’ll think before I wish,” says Rosalie. Fergal’s beard puffs away. “Biscuit, {name}?” STAMP goes the tin.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a rainy Saturday, and Rosalie the babysitter is wishing out loud again. “I wish this sock had a twin. I wish the rain would stop!” {name} laughs. “You wish about everything!”',
  'Rosalie heaves up the enormous laundry basket and groans like a pirate. “Ugh! I wish someone would come and whisk me far, far away from all this mess!”',
  'Knock, knock! At the door stands a tall heron in a postal cap, on roller skates with little wings. “Mr Inkpad, Wish Post. Somebody called to be whisked away?” STAMP!',
  'Rosalie gulps. “Whisked away? Me? Er… I only meant, could you help me carry this basket?” “Certainly,” says Mr Inkpad. “And this house gets two wishes. Think carefully.”',
  'Just then, Mabli from next door pops in with baby Fergal. “Two wishes? Ooh! I wish Fergal would grow up quick, so he can help with the shopping!” STAMP!',
  'Fergal is still a baby in a bib, but now he has a huge, bushy ginger beard. “Goo,” he says, in a very deep voice. {name} stares. “That’s not what Mabli meant!”',
  'Rosalie laughs until she snorts. “My turn! I wish everything I touch would follow me around, so tidying is easy!” And before anyone can say “wait”… STAMP!',
  'Rosalie touches a sock. It follows her. She picks up a spoon. It follows too. Then the cat, a cushion, a lamp and the umbrella. It’s a conga line!',
  'Out in the garden, Rosalie bumps the gate, the wheelbarrow, Mabli’s bike and the whole washing line. They all wobble after her, round and round the lawn. “Help!”',
  '{name} tugs Mr Inkpad’s wing. “Can wishes be posted back?” The heron nods. “Yes, but only if you say exactly, carefully, what you mean.”',
  '{name} and Rosalie think hard, then write: “Please put everything back where it belongs, and let Fergal grow up at the right speed.” STAMP! Everything zooms home, perfectly tidy!',
  'Fergal’s beard puffs away like dandelion fluff. “Next time, I’ll think before I wish,” says Rosalie. “Me too,” says Mabli. “Biscuit, {name}?” STAMP goes the tin.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a rainy Saturday, and Rosalie the babysitter is wishing out loud again. “I wish this sock had a twin. I wish the rain would stop. I wish for pancakes!” {name} laughs. “You wish about everything!”',
  'Rosalie heaves up the enormous laundry basket and groans like a pirate in a storm. “Ugh! I wish someone would come and whisk me far, far away from all this mess!”',
  'Knock, knock! At the door stands a tall heron in a postal cap, on roller skates with tiny wings. “Mr Inkpad, Wish Post. Somebody called to be whisked away?” STAMP! He stamps the doormat.',
  'Rosalie gulps. “Whisked away? Me? Er… I only meant, could you help me carry this basket?” “Certainly,” says Mr Inkpad. “And since you called, this house gets two wishes. Think carefully.”',
  'Just then, Mabli from next door pops in with baby Fergal on her hip. “Two wishes? Ooh! I wish Fergal would grow up quick, so he can help me with the shopping!” STAMP!',
  'Fergal is still a baby in a bib, but now he has a huge, bushy ginger beard down to his tummy. “Goo,” he says, in a very deep voice. {name} stares. “That’s not what Mabli meant!”',
  'Rosalie laughs until she snorts. “My turn! I wish everything I touch would follow me around, so tidying is easy!” And before anyone can say “wait, think first”… STAMP!',
  'Rosalie touches a sock. It follows her. She picks up a spoon. It follows too. Then the cat, a cushion, a lamp and the umbrella, bobbing along behind her. It’s a conga line!',
  'Out in the garden, Rosalie bumps the gate, the wheelbarrow, Mabli’s bike and the whole washing line, pegs and all. They all wobble after her, round and round the lawn. “Help!”',
  '{name} tugs Mr Inkpad’s wing. “Excuse me, can wishes be posted back?” The heron nods slowly. “Yes, but only if you say exactly, carefully, what you mean.”',
  '{name} and Rosalie think hard, then write on a postcard: “Please put everything back where it belongs, and let Fergal grow up at the right speed.” STAMP! Everything zooms home, perfectly tidy!',
  'Fergal’s beard puffs away like dandelion fluff, and even the socks are in pairs. “Next time, I’ll think before I wish,” says Rosalie. “Me too,” says Mabli. “Biscuit, {name}?” STAMP goes the tin.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a rainy Saturday, and Rosalie the babysitter is wishing out loud again. “I wish this sock had a twin. I wish the rain would stop. I wish for pancakes with sprinkles!” {name} laughs. “You wish about absolutely everything!”',
  'Rosalie heaves up the enormous laundry basket and groans like a pirate in a storm. “Ugh! Arr! I wish someone would come and whisk me far, far away from all this mess, right now!”',
  'Knock, knock! At the door stands a tall heron in a postal cap, on roller skates with tiny flapping wings. “Mr Inkpad, Wish Post. Somebody called to be whisked away?” STAMP! He stamps the doormat, just because.',
  'Rosalie gulps. “Whisked away? Me? Er… I only meant, could you help me carry this basket?” “Certainly,” says Mr Inkpad, lifting it with one leg. “And since you called, this house gets two wishes. Think very carefully.”',
  'Just then, Mabli from next door pops in with baby Fergal on her hip, dripping from the rain. “Two wishes? Ooh! I wish Fergal would grow up quick, so he can help me carry the shopping!” STAMP!',
  'Fergal is still a baby in a bib, but now he has a huge, bushy ginger beard right down to his tummy. “Goo,” he says, in a very deep voice. {name} stares. “That’s not what Mabli meant at all!”',
  'Rosalie laughs until she snorts. “My turn! I wish everything I touch would follow me around, so tidying is easy-peasy!” And before anyone can say “wait, think first”… STAMP!',
  'Rosalie touches a sock. It follows her. She picks up a spoon. It follows too. Then the cat, a cushion, a lamp and the umbrella, all bobbing along behind her down the hall. It’s a conga line!',
  'Out in the garden, Rosalie bumps the gate, the wheelbarrow, Mabli’s bike and the whole washing line, pegs and pants and all. They all wobble after her, round and round the soggy lawn. “Help!”',
  '{name} tugs Mr Inkpad’s wing. “Excuse me, can wishes be posted back?” The heron nods slowly, like a very wise lamppost. “Yes, but only if you say exactly, carefully, what you mean.”',
  '{name} and Rosalie think hard, then write on a postcard: “Please put everything back where it belongs, and let Fergal grow up at the right speed.” STAMP! Everything zooms home and lands perfectly tidy!',
  'Fergal’s beard puffs away like dandelion fluff, and even the socks are in pairs. “Next time, I’ll think before I wish,” says Rosalie. “Me too,” says Mabli. “Biscuit, {name}?” STAMP goes the tin, and Mr Inkpad skates away.',
];

export default {
  id: 'rosalie-wishes-out-loud',
  title: 'Rosalie Wishes Out Loud',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'pile-up', 'oops-to-wow'],
  source: { tale: 'Mercury and the Two Women', origin: 'Phaedrus' },
  blurb:
    'Rosalie the babysitter wishes out loud about everything, until a heron from the Wish Post skates up to the door. Soon baby Fergal has a beard and the washing line is following her round the garden.',
  lesson: 'Think before you wish, and say exactly what you mean.',
  artStyle:
    'Lively, warm gouache and colored-pencil picture-book art with a rainy-day glow: a cozy terraced house with a yellow front door, a messy living room of toys and laundry, and a soggy back garden with a washing line, a wheelbarrow and a creaky gate, all under a soft grey sky with one faint ringed planet behind the clouds. Palette of tomato red, mustard yellow, teal and rainy blue-grey. Rosalie is a teenage babysitter with a big puff of curly hair tied up in a green scrunchie, purple dungarees and odd socks. Mabli is the next-door neighbour, tall, in a yellow raincoat, carrying baby Fergal, who is round and pink in a bib and, for a few pages, has a huge bushy ginger beard. Mr Inkpad is a tall, elegant grey heron in a red postal cap and satchel, on roller skates with tiny white wings at the heels, carrying a big rubber stamp that leaves little star marks on everything he stamps. Busy, funny and kind.',
  scenes: [
    'A rainy living room full of toys and laundry; Rosalie holding up one odd sock, mid-wish; the child laughing on the sofa.',
    'Rosalie heaving a huge laundry basket and groaning dramatically, one arm flung out like a pirate.',
    'The front door open: a tall heron in a red postal cap on winged roller skates, stamping the doormat with a star.',
    'Rosalie, embarrassed, pointing at the laundry basket; the heron lifting it easily on one leg.',
    'Mabli in a yellow raincoat bursting in with baby Fergal, wishing with eyes shut; the heron raising his stamp.',
    'Baby Fergal in a bib with an enormous bushy ginger beard, saying “Goo”; everyone staring.',
    'Rosalie laughing so hard she snorts, making her wish; the heron mid-STAMP.',
    'A conga line down the hall: a sock, a spoon, the cat, a cushion, a lamp and an umbrella following Rosalie.',
    'The soggy garden: the gate, a wheelbarrow, a bike and the whole washing line of clothes chasing Rosalie round the lawn.',
    'The child tugging the heron’s wing and asking a question; the heron bending down to listen.',
    'The child and Rosalie writing on a postcard; everything flying back into place, the room suddenly spotless.',
    'Everyone at the kitchen table with biscuits; Fergal beardless and beaming, the heron skating away, star stamps on the biscuit tin.',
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
      ask: 'How should {name} say hello to the heron from the Wish Post: with a bow or a high five?',
      options: [
        {
          icon: '🙇',
          label: 'A polite bow',
          line: '{name} bows, and the heron bows back, very low and very grand.',
        },
        {
          icon: '🖐️',
          label: 'A high five',
          line: '{name} gives the heron a high five, and the heron says, “Splendid!”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} do about the conga line: dance along at the back or hold the door open?',
      options: [
        {
          icon: '💃',
          label: 'Dance at the back',
          line: '{name} dances along at the back of the conga line, right out of the back door.',
        },
        {
          icon: '🚪',
          label: 'Hold the door open',
          line: '{name} holds the back door open wide, and out they all go.',
        },
      ],
    },
  ],
} satisfies StarterStory;
