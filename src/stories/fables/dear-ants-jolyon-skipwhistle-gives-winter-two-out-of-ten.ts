import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear Ants: Swim! 10/10!',
  'Dear Jolyon: BUSY.',
  'Winter? 2/10!',
  'Seeds? Too heavy!',
  'Brrr. 6/10.',
  'Snow. A crumb, please?',
  'NO. Dance!',
  '{name} hears crying.',
  'Songs for seeds?',
  'Sorry. FINE!',
  'Shh. Lullaby.',
  'Ants: 11/10. Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} brings the mail! Jolyon is a grasshopper. He writes a note to the ants. “Dear Ants, I’m floating on a puddle! So fun! 10 out of 10!”',
  'The ants write back. “Dear Jolyon, We’re BUSY. Winter is coming. We need to save seeds to eat. From Edna.”',
  '“Dear Ants, Winter? Boring! 2 out of 10! Today I made up a new hop. You hop, and then you don’t!”',
  '“Dear Ants, I tried to carry one seed. It’s too heavy! 1 out of 10! I’m going back to my puddle.”',
  '“Dear Ants, Now it’s fall. Leaves keep landing on my head. It’s a little cold. 6 out of 10.”',
  '“Dear Ants, It’s snowing. 1 out of 10. I’m so cold and hungry! I don’t have any food. Can I please have a crumb?”',
  'Edna writes back. “Dear Jolyon, We worked all summer. You just played. So NO.” Oh dear!',
  '{name} takes the mail to the ants’ house. WAAH! The baby ants are crying. They can’t sleep! So nobody can sleep!',
  '{name} has an idea and writes a letter. “Dear Edna, Jolyon knows lots of sleepy songs. He can sing for you, and you can give him seeds!”',
  '“FINE,” writes Edna. “Thank you!” writes Jolyon. “I’m sorry I just played. Next summer, I’ll help you carry seeds.”',
  'Now there’s a sign on the babies’ door. “Shh! Jolyon is singing!” All the baby ants are asleep. Even Edna is!',
  '“Dear {name}, It’s warm here! 10 out of 10! And the ants are 11 out of 10! Goodnight! Love, Jolyon.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A postcard, brought by {name} and a slow snail called Hurricane: “Dear Ants, Floating on the Big Puddle! Sun: 10/10! Come swim! Jolyon.”',
  'A note back: “Dear Mr. Skipwhistle, We are BUSY. Winter is coming. Forewoman Edna Crumbtally, 4,811 seeds. P.S. VERY coming.”',
  'A postcard: “Dear Ants, Winter? Pfft. 2/10, sounds dull. Today I invented the Lazy Hop. You hop… then you don’t. 10/10!”',
  'Another, which {name} reads on the way: “Dear Ants, I tried carrying ONE seed. 1/10. Too heavy. Back to floating! J.”',
  'Autumn. A postcard: “Dear Ants, My float has a hole. Leaves keep landing on my head. A bit chilly. 6/10. J.”',
  'Winter. A wobbly, shivery letter: “Dear Ants, Snow: 1/10. My cupboard has a lolly stick and a button. May I please have a crumb?”',
  'The reply: “Dear Mr. Skipwhistle, You floated all summer. Now you can DANCE all winter. No. Edna. 9,206 seeds. P.S. Hmph.”',
  'At the anthill door, {name} hears tiny sobs. A sign says: “NURSERY. NOBODY SLEEPING. NOT EVEN THE GROWN-UPS.”',
  'So {name} writes a note: “Dear Forewoman, Your babies can’t sleep. Jolyon knows every lullaby. Seeds for songs? From the Post.”',
  'Edna writes, “FINE. One song per seed.” Jolyon writes, “Thank you. I’m sorry. I played and never planned. Next summer I’ll carry seeds too.”',
  'A new sign on the nursery door: “QUIET PLEASE. LULLABY IN PROGRESS.” One by one the baby ants snore. Even Edna nods off.',
  'A last postcard: “Dear {name}, Warm: 10/10. Seeds: 10/10. Ants: 11/10. Goodnight! J.” And below: “P.S. He stays till spring. Edna.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A postcard, delivered by {name} and a very slow post-snail called Hurricane: “Dear Ants, Greetings from the Big Puddle! Sun: 10/10. Floating: 10/10. Why carry seeds? Come swim! Love, Jolyon (Grasshopper).”',
  'A note back, underlined three times: “Dear Mr. Skipwhistle, We are BUSY. Winter is coming. Yours, Forewoman Edna Crumbtally, 4,811 seeds. P.S. Winter is VERY coming. P.P.S. Pack seeds.”',
  'A postcard: “Dear Ants, Winter? Pfft. 2/10, sounds dull. Today I invented the Lazy Hop. You hop… and then you don’t. 10/10! Also, sunset: 9/10. Bit orange. J.”',
  'Another, which {name} can’t help reading on the slow, slow way: “Dear Ants, I tried carrying ONE seed. 1/10. Much too heavy. My knees said no. Back to floating! J.”',
  'Autumn. A postcard: “Dear Ants, My leaf-float has a hole in it. Leaves keep landing on my head. It is a bit chilly for a swimsuit. 6/10. J.”',
  'Winter. A wobbly, shivery letter: “Dear Ants, Snow: 1/10. My cupboard has one lolly stick and a button. I tried the button: 0/10. May I please have a crumb? J.”',
  'The reply comes back fast: “Dear Mr. Skipwhistle, You floated and sang all summer. So now you can DANCE all winter. No. Edna, 9,206 seeds. P.S. Hmph. P.P.S. Hmph again.”',
  'At the anthill door, {name} hears tiny sobs. A sign is pinned up: “NURSERY. NOBODY SLEEPING. NOT THE BABIES. NOT THE GROWN-UPS. NOT ME. Edna.” Winter nights are long underground.',
  'So {name} writes a note on the back of a stamp: “Dear Forewoman, Your babies can’t sleep. Jolyon knows every lullaby there is. Seeds for songs? From the Post.”',
  'Edna writes, “FINE. One song per seed. Wipe your feet.” Jolyon writes, “Thank you. And I’m sorry. I played all summer and planned nothing. Next summer, I’ll carry seeds too.”',
  'Now a new sign hangs on the nursery door: “QUIET PLEASE. LULLABY IN PROGRESS.” Jolyon sings softly. One by one, the baby ants snore. Even Edna nods off, pencil in hand.',
  'A last postcard: “Dear {name}, Greetings from inside the anthill! Warm: 10/10. Seeds: 10/10. Ants: 11/10. Goodnight! J.” And at the bottom: “P.S. He stays till spring. Goodnight. Edna.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A postcard arrives, delivered by {name} and a very slow post-snail called Hurricane: “Dear Ants, Greetings from the Big Puddle! Sun: 10/10. Floating: 10/10. Why are you carrying all those seeds? Come swim! Love, Jolyon Skipwhistle (Grasshopper).”',
  'A note comes back, every word underlined three times: “Dear Mr. Skipwhistle, We are BUSY. Winter is coming. Yours, Forewoman Edna Crumbtally, 4,811 seeds. P.S. Winter is VERY coming. P.P.S. Pack seeds. P.P.P.S. Now.”',
  'Another postcard: “Dear Ants, Winter? Pfft. 2/10, sounds dull. Today I invented the Lazy Hop. You hop… and then you don’t. 10/10! Also, tonight’s sunset: 9/10. A bit too orange. J.”',
  'Then another, which {name} can’t help reading on the slow, slow way: “Dear Ants, I tried carrying ONE seed today. 1/10. Much too heavy. My knees said no. My elbows agreed. Back to floating! J.”',
  'Autumn. A postcard with a muddy corner: “Dear Ants, My leaf-float has a hole in it. Leaves keep landing on my head. It is a bit chilly for a stripy swimsuit. 6/10. Maybe 5. J.”',
  'Winter. A wobbly, shivery letter in tiny writing: “Dear Ants, Snow: 1/10. My cupboard has one lolly stick and a button. I tried eating the button: 0/10. May I please, please have a crumb? J.”',
  'The reply comes back very fast: “Dear Mr. Skipwhistle, You floated and sang all summer long. So now you can DANCE all winter. No. Edna Crumbtally, 9,206 seeds. P.S. Hmph. P.P.S. Hmph again.”',
  'At the anthill door, {name} hears tiny sobs. A sign is pinned up: “NURSERY. NOBODY SLEEPING. NOT THE BABIES. NOT THE GROWN-UPS. NOT ME. Edna.” Winter nights are very long and very dark underground.',
  'So {name} writes a note on the back of a stamp and pushes it under the door: “Dear Forewoman, Your babies can’t sleep. Jolyon knows every lullaby there is. Seeds for songs? From the Post.”',
  'Edna writes, “FINE. One song per seed. Wipe your feet.” Jolyon writes, “Thank you. And I’m sorry. I played all summer and planned for nothing. Next summer, I’ll carry seeds too, and sing while I do it.”',
  'Now a new sign hangs on the nursery door: “QUIET PLEASE. LULLABY IN PROGRESS.” Jolyon sings low and soft. One by one, the baby ants snore. Even Edna nods off, pencil still in hand.',
  'One last postcard: “Dear {name}, Greetings from inside the anthill! Warm: 10/10. Seeds: 10/10. Ants: 11/10. Hurricane: still on the way. Goodnight! J.” And at the bottom: “P.S. He stays till spring. Goodnight. Edna.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A postcard arrives, delivered by {name} and a very, very slow post-snail called Hurricane: “Dear Ants, Greetings from the Big Puddle! Sun: 10/10. Floating on my leaf: 10/10. Why are you carrying all those heavy seeds about? Come and swim! Love, Jolyon Skipwhistle (Grasshopper).”',
  'A note comes back, every single word underlined three times: “Dear Mr. Skipwhistle, We are BUSY. Winter is coming. Yours sincerely, Forewoman Edna Crumbtally, Hillhold Storeroom, 4,811 seeds. P.S. Winter is VERY coming. P.P.S. Pack seeds. P.P.P.S. Now.”',
  'Another postcard: “Dear Ants, Winter? Pfft. 2/10, sounds dull. Today I invented a brand-new dance called the Lazy Hop. You hop… and then you don’t. 10/10! Also, tonight’s sunset: 9/10. A little too orange for my taste. J.”',
  'Then another, which {name} can’t help reading on the slow, slow, slow way over: “Dear Ants, I tried carrying ONE seed today, just to see. 1/10. Much too heavy. My knees said no. My elbows agreed. Back to floating! J.”',
  'Autumn. A postcard with a muddy corner and a crumpled stamp: “Dear Ants, My leaf-float has a hole in it. Leaves keep landing on my head. It is getting a bit chilly for a stripy swimsuit. 6/10. Maybe 5. J.”',
  'Winter. A wobbly, shivery letter in tiny, tiny writing: “Dear Ants, Snow: 1/10. My cupboard has one lolly stick and a button. I tried eating the button: 0/10, do not recommend. May I please, please have a crumb? J.”',
  'The reply comes back very fast indeed: “Dear Mr. Skipwhistle, You floated and sang all summer long. So now you can DANCE all winter. No. Edna Crumbtally, 9,206 seeds. P.S. Hmph. P.P.S. Hmph again. P.P.P.S. I mean it.”',
  'At the anthill door, {name} hears tiny sobs and a lot of grumbling. A sign is pinned up: “NURSERY. NOBODY SLEEPING. NOT THE BABIES. NOT THE GROWN-UPS. NOT ME. Edna.” Winter nights are very long and very dark underground.',
  'So {name} writes a note on the back of a spare stamp and slides it under the anthill door: “Dear Forewoman, Your babies can’t sleep. Jolyon knows every lullaby there ever was. Seeds for songs? Yours hopefully, the Post.”',
  'Edna writes back, “FINE. One song per seed. Wipe your feet.” Jolyon writes, “Thank you. And I’m sorry. I played all summer and planned for nothing at all. Next summer I’ll carry seeds too, and sing while I do it. Lazy Hop: 0/10.”',
  'Now a new sign hangs on the nursery door: “QUIET PLEASE. LULLABY IN PROGRESS.” Jolyon sings low and soft, a song about warm puddles and long summer days. One by one, the baby ants snore. Even Edna nods off, pencil still in hand.',
  'One last postcard: “Dear {name}, Greetings from inside the anthill! Warm: 10/10. Seeds: 10/10. Ants: 11/10. Hurricane the snail: still on the way. Goodnight! J.” And at the very bottom, underlined three times: “P.S. He stays till spring. Goodnight. Edna.”',
];

export default {
  id: 'dear-ants-jolyon-skipwhistle-gives-winter-two-out-of-ten',
  title: 'Dear Ants, Jolyon Skipwhistle Gives Winter Two Out of Ten',
  mood: 'bedtime',
  genre: 'fablesEffort',
  voice: 'letters',
  touches: ['grumpy-heart', 'kind-heroes'],
  source: { tale: 'The Ants and the Grasshopper', origin: "Aesop's Fables (Townsend no. 11)" },
  blurb:
    'All summer, Jolyon the grasshopper sends the ants postcards rating his lazy days out of ten, and Forewoman Edna underlines her replies three times. When winter comes, {name}, the slowest snail in the post and a nursery full of babies who will not sleep change everybody’s scores.',
  lesson: 'Play is wonderful, but work a little while the sun shines so you are ready for winter.',
  artStyle:
    'Warm watercolor and colored-pencil scrapbook pages: every spread shows the actual postcard, note or sign, with stamps, wobbly handwriting, doodled ratings and underlines, laid over a small painted scene that moves from golden summer to rusty autumn to blue snowy night. The setting is a meadow with a big shining puddle and a tall anthill with round doors and windows, under a sky with two little moons. Jolyon Skipwhistle is a lanky lime-green grasshopper in a red-and-white stripy old-fashioned swimsuit, floating on a dandelion-leaf float with a tiny patch; he always holds a pencil for scoring things, and by winter he is wrapped in a knitted sock. Forewoman Edna Crumbtally is a small, stern, dark-red ant with a clipboard, a stubby pencil behind each of her six hands at once, and reading spectacles on a chain; she softens only at the very end, asleep. Hurricane is a large, extremely slow post-snail with a mailbag on his shell. The child wears a postal cap badge and satchel. Palette: buttercup yellow, poppy red, leaf green, then dusky blue and lamplight gold.',
  scenes: [
    'Summer: Jolyon floating on a leaf in the Big Puddle, writing a postcard; the child and Hurricane the snail setting off with the mail; the ants hauling seeds in a line.',
    'Edna at her storeroom desk, underlining a note three times, a sign reading 4,811 seeds behind her.',
    'Jolyon demonstrating the Lazy Hop (mid-hop, then flopped flat), scoring the orange sunset.',
    'The child reading a postcard on the slow snail ride; inset of Jolyon squashed under a single seed.',
    'Autumn: leaves landing on Jolyon’s head, his leaf-float drooping with a hole.',
    'Winter: Jolyon shivering in a tiny bare cupboard with one lolly stick and a button, writing by candlelight.',
    'Edna stamping her reply hard, nine thousand seeds piled behind her, very cross.',
    'The anthill door at night with the long NURSERY sign; the child listening, tiny sobs drawn as little teardrop notes.',
    'The child writing on the back of a stamp and sliding it under the anthill door.',
    'Two letters side by side: Edna’s short FINE and Jolyon’s sorry, with a doodle of him carrying a seed next summer.',
    'Inside the warm nursery: Jolyon singing softly, rows of baby ants asleep in seed-husk cradles, Edna asleep at her desk.',
    'A last postcard on the anthill doorstep under the two moons; Hurricane still only halfway down the path; everyone asleep inside.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'What should {name} bring chilly Jolyon with the mail: a warm sock to snuggle in, or a cup of cocoa?',
      options: [
        {
          icon: '🧦',
          label: 'A warm sock',
          line: '{name} brings a warm sock to snuggle in. But winter keeps on coming.',
        },
        {
          icon: '☕',
          label: 'A cup of cocoa',
          line: '{name} brings a cup of cocoa. But winter keeps on coming.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} write the note with: a pencil stub, or a feather pen?',
      options: [
        {
          icon: '✏️',
          label: 'A pencil stub',
          line: '{name} grabs a pencil stub. Scribble, scribble!',
        },
        {
          icon: '🪶',
          label: 'A feather pen',
          line: '{name} grabs a feather pen. Scratch, scratch!',
        },
      ],
    },
  ],
} satisfies StarterStory;
