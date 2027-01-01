import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mudbuster! So shiny!',
  'A mud race? Gulp!',
  'Rain boots on! Umbrella up!',
  'Tip, tip, tip. No mud!',
  'Boing! Into the hay!',
  'Oops! The snack tent!',
  'Big mud! A little lamb!',
  'Mudbuster shakes.',
  '“A bath after!” says {name}.',
  'SPLOOSH! Got you, lamb!',
  'Muddy! And fun!',
  'Bubbles! Splish, splash!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mudbuster is a monster truck. He’s the biggest truck in town, and he’s very shiny. {name} and Luna the wolf pup help him stay clean.',
  'One day, they see a sign. It says: THE GREAT MUDDY RACE! Mudbuster is scared. “I don’t like mud! What if it’s sticky?”',
  'On the day of the race, Mudbuster has a plan to stay clean. He puts boots on all four wheels. He has an umbrella, too!',
  'Ready, set, go! The other trucks drive right through the mud. Splash! But Mudbuster goes around it, very slowly.',
  'He sees a big puddle. He tries to jump over it. BOING! He lands in a pile of hay! Now there’s hay all over him.',
  'Next, he sees more puddles. He tries to drive around them backward. But he can’t see where he’s going! Oops! He drives into the snack tent!',
  'Now he’s almost at the end of the race. But there’s a very big mud puddle, and a little lamb is stuck in it! “Baa! Help!”',
  'Mudbuster looks at the mud. His wheels shake. He’s so scared! But the little lamb is scared, too.',
  '{name} sees a sign. It says: BUBBLE BATH FOR EVERY TRUCK! “Look, Mudbuster! If you get muddy, you can wash it off!”',
  'So Mudbuster drives right into the mud. SPLOOSH! Now there’s mud all over him. The lamb climbs up on him. She’s safe!',
  'They get to the end of the race. They’re so muddy! “Hey!” says Mudbuster. “Mud isn’t scary. Mud is FUN!”',
  'Then he has his bubble bath, and he’s clean again. But now he loves mud! He splashes in every puddle he sees.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mudbuster is the biggest monster truck in town, with giant wheels and shiny blue paint. {name} and Luna the wolf pup help polish him every day.',
  'One day, a poster goes up: THE GREAT MUDDY RACE, THIS SATURDAY! Mudbuster gulps. “Mud? But I have never touched mud! What if it’s sticky?”',
  'On race day, Mudbuster has a plan. He wears rain boots on all four giant wheels, and he holds an umbrella with his antenna.',
  'Ready, set, GO! The other trucks splash right through the mud. But Mudbuster tiptoes around every single puddle. Tip, tip, tip.',
  'He tries to hop over a big puddle. BOING! He flies through the air and lands in a haystack. Hay is everywhere!',
  'Then he drives backward around the puddles, goes the wrong way, and ends up at the snack tent. Everyone laughs, and so does Mudbuster.',
  'Near the finish line is the biggest, gloopiest mud puddle of all. And right in the middle is a little lamb, stuck! “Baa! Help!”',
  'Mudbuster’s wheels start to shake. The mud is so deep and so gloopy. But the little lamb is so small, and so scared.',
  '{name} points to the sign by the finish line: FREE BUBBLE BATH FOR EVERY TRUCK! “Look, Mudbuster! The mud washes right off!”',
  'Mudbuster takes a deep breath. SPLOOSH! He drives right into the mud. It splatters his doors and his windows. The lamb hops onto his bumper.',
  'They cross the finish line, muddy from top to bottom. Mudbuster wiggles his wheels. “Hey, everyone,” he says. “Mud is actually FUN!”',
  'Then comes the bubble bath, splish, splash. Now Mudbuster splashes in every puddle he can find, and the little lamb always rides along.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mudbuster is the biggest monster truck in town, with giant bouncy wheels and shiny blue paint. {name} and Luna the wolf pup are his pit crew, and they help polish him three times a day.',
  'One morning, a poster goes up: THE GREAT MUDDY RACE, THIS SATURDAY! ALL MONSTER TRUCKS WELCOME! Mudbuster gulps. “Mud? But I have never touched mud! What if it’s sticky? What if it’s icky?”',
  'On race day, Mudbuster has a plan. He wears bright yellow rain boots on all four giant wheels, and he holds a polka-dot umbrella with his antenna. “Now the mud can’t get me!”',
  'Ready, set, GO! The other trucks splash right through the mud, vroom, splat! But Mudbuster tiptoes carefully around every single puddle. Tip, tip, tip, tip.',
  'He tries to jump over a really big puddle. BOING! He flies high through the air and lands right in a haystack. Hay is in his windows, his wheels and his umbrella!',
  'Then he drives backward around the puddles, gets mixed up, goes the wrong way, and ends up inside the snack tent. Everyone laughs, and Mudbuster laughs too, with a pretzel on his antenna.',
  'Near the finish line is the biggest, deepest, gloopiest mud puddle of all. And right in the middle is a little lamb, stuck up to her knees! “Baa! Help, please!”',
  'Mudbuster’s big wheels start to shake. The mud is so deep and so very gloopy. But the little lamb is so small, and she looks so scared.',
  '{name} points to the sign by the finish line: FREE BUBBLE BATH FOR EVERY TRUCK! “Look, Mudbuster! Mud doesn’t stay forever. It washes right off!”',
  'Mudbuster takes a deep breath. Then SPLOOSH! He drives right into the mud. It splatters his doors, his windows and his shiny blue nose. The lamb hops safely onto his bumper.',
  'They cross the finish line, muddy from top to bottom. Gravel Gus wins the Golden Wrench and bumps Mudbuster’s bumper. “Brave driving!” Mudbuster wiggles his wheels. “Hey! Mud is actually FUN!”',
  'Then comes the bubble bath, splish, splash, scrub. Now Mudbuster splashes in every puddle he can find, and he only polishes himself on Sundays. The little lamb always rides along.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mudbuster is the biggest monster truck in town, with giant bouncy wheels and shiny blue paint that sparkles in the sun. {name} and Luna the wolf pup are his pit crew, and they help polish him three times a day.',
  'One morning, a poster goes up: THE GREAT MUDDY RACE, THIS SATURDAY! ALL MONSTER TRUCKS WELCOME! Mudbuster gulps. “Mud? But I have never touched mud! What if it’s sticky? What if it’s icky? What if it’s both?”',
  'On race day, Mudbuster has a plan. He wears bright yellow rain boots on all four giant wheels, and he holds a polka-dot umbrella with his antenna. “There! Now the mud can’t possibly get me!”',
  'Ready, set, GO! The other trucks splash right through the mud, vroom, splat, splat! But Mudbuster tiptoes carefully around every single puddle. Tip, tip, tip, tip. He is very, very slow.',
  'He tries to jump over a really big puddle. BOING! He flies high through the air and lands right in a haystack. Hay is in his windows, in his wheels and stuck all over his umbrella!',
  'Then he drives backward around the puddles, gets all mixed up, goes the wrong way, and ends up inside the snack tent. Everyone laughs, and Mudbuster laughs too, with a pretzel hanging from his antenna.',
  'Near the finish line is the biggest, deepest, gloopiest mud puddle of all. And right in the middle of it is a little lamb, stuck up to her knees! “Baa! Help, please! I can’t get out!”',
  'Mudbuster’s big wheels start to shake. The mud is so deep and so very, very gloopy. But the little lamb is so small, and she looks so scared, all alone in the middle.',
  '{name} points to the sign by the finish line: FREE BUBBLE BATH FOR EVERY TRUCK! “Look, Mudbuster! Mud doesn’t stay forever. It washes right off! And that lamb needs you!”',
  'Mudbuster takes a big, deep breath. Then SPLOOSH! He drives right into the mud. It splatters his doors, his windows and his shiny blue nose. The lamb hops safely onto his bumper.',
  'They cross the finish line, muddy from top to bottom. Gravel Gus wins the Golden Wrench, and he rolls over and bumps Mudbuster’s bumper. “That was brave driving!” Mudbuster wiggles his wheels. “Hey! Mud is actually FUN!”',
  'Then comes the bubble bath, splish, splash, scrub, scrub. Now Mudbuster splashes in every puddle he can find, and he only polishes himself on Sundays. The little lamb always rides along on his bumper.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Mudbuster is the biggest monster truck in town, with giant bouncy wheels and shiny blue paint that sparkles in the sun. {name} and Luna the wolf pup are his pit crew, and they help polish him three times a day, until they can see their faces in his doors.',
  'One morning, a poster goes up on the town board: THE GREAT MUDDY RACE, THIS SATURDAY! ALL MONSTER TRUCKS WELCOME! Mudbuster gulps. “Mud? But I have never touched mud! What if it’s sticky? What if it’s icky? What if it’s both?”',
  'On race day, Mudbuster has a plan. He wears bright yellow rain boots on all four giant wheels, and he holds a polka-dot umbrella with his antenna. “There! Now the mud can’t possibly get me! I am completely mud-proof!”',
  'Ready, set, GO! The other trucks splash right through the mud, vroom, splat, splat! But Mudbuster tiptoes carefully around every single puddle. Tip, tip, tip, tip. He is very, very, very slow.',
  'He tries to jump over a really big puddle. BOING! He flies high through the air, past a surprised bird, and lands right in a haystack. Hay is in his windows, in his wheels and stuck all over his umbrella!',
  'Then he drives backward around the puddles, gets all mixed up, goes completely the wrong way, and ends up inside the snack tent. Everyone laughs, and Mudbuster laughs too, with a pretzel hanging from his antenna.',
  'Near the finish line is the biggest, deepest, gloopiest mud puddle of all, called Lake Gloop. And right in the middle of it is a little lamb, stuck up to her knees! “Baa! Help, please! I can’t get out!”',
  'Mudbuster’s big wheels start to shake. The mud is so deep and so very, very gloopy, and it makes squelchy noises. But the little lamb is so small, and she looks so scared, all alone in the middle.',
  '{name} points to the sign by the finish line: FREE BUBBLE BATH FOR EVERY TRUCK! “Look, Mudbuster! Mud doesn’t stay forever. It washes right off! And that little lamb really needs you!”',
  'Mudbuster takes a big, deep breath and kicks off his rain boots. Then SPLOOSH! He drives right into the mud. It splatters his doors, his windows and his shiny blue nose. The lamb hops safely onto his bumper.',
  'They cross the finish line, muddy from top to bottom. Gravel Gus wins the Golden Wrench, and he rolls over and bumps Mudbuster’s bumper. “That was the bravest driving I’ve ever seen!” Mudbuster wiggles his wheels. “Hey! Mud is actually FUN!”',
  'Then comes the bubble bath, splish, splash, scrub, scrub. Now Mudbuster splashes in every puddle he can find, and he only polishes himself on Sundays. And the little lamb always rides along on his bumper, going “Baa!” all the way.',
];

export default {
  id: 'monster-truck-afraid-of-mud',
  title: 'The Monster Truck Who Was Afraid of Mud',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Mudbuster is the biggest, shiniest monster truck in town, and he has never touched mud. Rain boots, an umbrella, a haystack… then a little lamb gets stuck, and {name} has a plan.',
  lesson:
    'Being brave means doing the scary thing when someone needs you, and sometimes the scary thing turns out to be fun.',
  artStyle:
    'Bright, playful picture-book art in glowing gouache: a huge friendly blue monster truck with giant bouncy wheels and a smiling grille, yellow rain boots on his wheels and a polka-dot umbrella, a muddy country racetrack with puddles, haystacks, a striped snack tent and a finish-line arch, splats of glossy brown mud, a fluffy little lamb, a bubble car wash, funny and warm under a soft sky with a faint daytime moon. Luna is a small grey wolf pup with a glowing gold star on her head and kind eyes.',
  scenes: [
    'The child and Luna polishing Mudbuster, the huge shiny blue monster truck.',
    'A poster for THE GREAT MUDDY RACE; Mudbuster gulping.',
    'Mudbuster wearing yellow rain boots on his wheels, holding a polka-dot umbrella.',
    'Other trucks splashing; Mudbuster tiptoeing around puddles.',
    'Mudbuster landing in a haystack, hay everywhere.',
    'Mudbuster backing into the snack tent with a pretzel on his antenna; everyone laughing.',
    'A little lamb stuck in a giant gloopy mud puddle near the finish line.',
    'Mudbuster’s wheels shaking at the edge of the mud.',
    'The child pointing to a FREE BUBBLE BATH sign.',
    'SPLOOSH! Mudbuster in the mud; the lamb hopping onto his bumper.',
    'Mudbuster crossing the finish line covered in mud; Gravel Gus with the Golden Wrench.',
    'Mudbuster in a bubbly car wash; the lamb riding on his bumper.',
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
      ask: 'How should {name} help Mudbuster get ready: practice in a tiny puddle, or give him a pep talk?',
      options: [
        {
          icon: '💧',
          label: 'Tiny puddle',
          line: '{name} finds a teeny puddle. Mudbuster touches it with one wheel… and zooms away. “Maybe on race day!”',
        },
        {
          icon: '📣',
          label: 'Pep talk',
          line: '“You can do it!” says {name}. Mudbuster nods a very wobbly nod. “Maybe on race day!”',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} call out to the little lamb: “Hold on!”, or a happy song to keep her calm?',
      options: [
        {
          icon: '📢',
          label: 'Hold on!',
          line: '“Hold on, little lamb!” calls {name}. “We’re coming!”',
        },
        {
          icon: '🎵',
          label: 'Happy song',
          line: '{name} sings a happy song. The lamb stops crying and listens.',
        },
      ],
    },
  ],
} satisfies StarterStory;
