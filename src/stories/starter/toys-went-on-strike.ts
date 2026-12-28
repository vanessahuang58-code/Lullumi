import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'ON STRIKE!',
  'No more tea, please.',
  'ROCKET, NOT WALL!',
  'No drool! Boing!',
  'No more circles!',
  'On strike! On strike!',
  '{name}’s Play Plan!',
  'Captain Teddy! Blast off!',
  'Choo! Out the door!',
  'Ball rests. Shh.',
  'Thank you, {name}!',
  'Tea set is lonely?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} wakes up. The toy box is shut! A sign says: ON STRIKE! That means the toys won’t play until something changes.',
  'Teddy has a sign. TOO MANY TEA PARTIES! NO MORE TEA, PLEASE. Teddy always says please.',
  'The blocks have a sign. WE’RE ALWAYS A WALL. WE WANT TO BE A ROCKET!',
  'Ball has a sign. THE DOG CHEWS ON ME. I’M ALL WET! NO MORE DOG!',
  'Train has a sign. I GO ROUND AND ROUND ALL DAY. I WANT TO GO SOMEWHERE NEW!',
  'The toys march around the rug. “On strike! On strike!” Rafferty the dog marches too.',
  '{name} reads all the signs. Now {name} knows what the toys want. So {name} writes a new plan!',
  'First, the blocks get to be a rocket! Teddy gets to fly it, so now he’s Captain Teddy. There’s no tea in space!',
  'Next, {name} makes a long, long track. Now Train can go out the door and all the way to the kitchen!',
  'Next, Ball gets to rest on a soft pillow. Rafferty gets a chew toy to chew instead.',
  'The toys are happy now! They write {name} a note. “THANK YOU!”',
  'The next day, there’s one tiny sign. TEA SET IS LONELY. “Oh, okay,” says Teddy. “Just one tea party.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} wakes up and the toy box is shut tight. Taped to the lid are signs in wobbly crayon: ON STRIKE! ON STRIKE!',
  'TEDDY IS ON STRIKE. TOO MANY TEA PARTIES. 412 CUPS OF PRETEND TEA. NO MORE, PLEASE. THANK YOU. Teddy is very polite, even on strike.',
  'BLOCKS WANT TO BE A ROCKET, NOT A WALL! Signed by all twenty blocks, one at a time. It took them all night.',
  'BALL IS TIRED OF THE DOG. TOO MUCH DROOL! The ball is so nervous it bounces, boing, and Rafferty the dog’s ears pop up.',
  'TRAIN IS TIRED OF GOING IN CIRCLES. SORRY THIS SIGN IS LATE. The train is always a little bit late.',
  'The toys march around the rug: “On strike! On strike!” Rafferty marches too, chasing the bouncing ball. What a muddle!',
  '{name} reads every sign carefully. Then {name} writes a big NEW PLAY PLAN: one, a rocket. Two, new tracks. Three, a day off.',
  'The blocks build a tall rocket, and Teddy is the captain. Captains don’t drink tea. Captains drink space juice!',
  'The train track leaves its circle at last. It goes out the door, down the hall, under the table, all the way to the kitchen!',
  'Ball gets a day off on a soft cushion. Calm ball, no bounce. No bounce, no dog! Rafferty chews a squeaky rubber carrot instead.',
  'That night, a thank-you note: “THANK YOU, {name}!” Signed with a paw print, twenty block prints, a wheel line and a round smudge.',
  'And next morning, a tiny new sign on the toy kitchen: TEA SET IS LONELY. ONE PARTY? JUST ONE? Teddy sighs. “Oh, all right.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'One Saturday, {name} wakes up and the toy box is shut tight. Taped to the lid are signs in wobbly crayon. The biggest one says: ON STRIKE! Somebody has underlined it four times.',
  'TEDDY IS ON STRIKE. TOO MANY TEA PARTIES. I HAVE HAD 412 CUPS OF PRETEND TEA. NO MORE, PLEASE. THANK YOU. Teddy is very polite, even on strike. Especially on strike.',
  'BLOCKS WANT TO BE A ROCKET, NOT A WALL! WALLS ARE BORING! Signed by all twenty blocks, one at a time, in alphabet order. It took them all night.',
  'BALL IS TIRED OF THE DOG. TOO MUCH DROOL! The ball is so nervous it starts to bounce, boing, boing, and across the room, Rafferty the dog’s ears pop straight up.',
  'TRAIN IS TIRED OF GOING IN CIRCLES. ROUND AND ROUND, EVERY DAY. P.S. SORRY THIS SIGN IS LATE. The train is always a little bit late. It can’t help it.',
  'Then the toys march around the rug: “On strike! On strike!” Rafferty marches too, wagging, chasing the bouncing ball, which bounces even more. What a muddle!',
  '{name} reads every single sign, carefully. Then {name} sits down and writes a NEW PLAY PLAN in big letters. One: a rocket. Two: new tracks. Three: a day off for anybody who needs it.',
  'The twenty blocks build a tall, proud rocket, and Teddy is the captain. Captains, as everyone knows, do not drink tea. Captains drink space juice. Teddy salutes.',
  'Next, the train track leaves its circle at last. {name} lays it out the door, down the hall, under the kitchen table and around a very surprised cat. Toot!',
  'Ball gets a whole day off on a soft cushion. {name} notices something: a calm ball doesn’t bounce. No bounce, no dog! Rafferty happily chews a squeaky rubber carrot instead.',
  'That night, there’s a thank-you note on the toy box: “THANK YOU, {name}!” It’s signed with a paw print, twenty block prints, a wiggly wheel line and one round smudge.',
  'And the next morning? A tiny new sign on the toy kitchen: TEA SET IS LONELY. ONE PARTY? JUST ONE? Teddy looks at it for a long time. Then he sighs. “Oh, all right. One.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'One Saturday, {name} wakes up and the toy box is shut tight. Taped to the lid are signs in wobbly crayon, and one in glitter glue. The biggest one says: ON STRIKE! Somebody has underlined it four times.',
  'TEDDY IS ON STRIKE. TOO MANY TEA PARTIES. I HAVE HAD 412 CUPS OF PRETEND TEA AND 37 PRETEND CAKES. NO MORE, PLEASE. THANK YOU. Teddy is very polite, even on strike. Especially on strike.',
  'BLOCKS WANT TO BE A ROCKET, NOT A WALL! WALLS ARE BORING! WE WANT TO GO UP! Signed by all twenty blocks, one at a time, in alphabet order. It took them all night, and Q was very slow.',
  'BALL IS TIRED OF THE DOG. TOO MUCH DROOL! The ball is so nervous while {name} reads it that it starts to bounce, boing, boing, and across the room, Rafferty the dog’s ears pop straight up.',
  'TRAIN IS TIRED OF GOING IN CIRCLES. ROUND AND ROUND AND ROUND, EVERY SINGLE DAY. P.S. SORRY THIS SIGN IS LATE. The train is always a little bit late. It can’t help it. It’s a train.',
  'Then the toys march around the rug in a line: “On strike! On strike!” Rafferty marches too, wagging, chasing the bouncing ball, which bounces even more, which makes Rafferty chase harder. What a muddle!',
  '{name} reads every single sign, carefully, the way grown-ups read important letters. Then {name} sits down and writes a NEW PLAY PLAN. One: a rocket. Two: new tracks. Three: a day off for anybody who needs it.',
  'The twenty blocks build a tall, proud rocket with a pointy top, and Teddy is the captain. Captains, as everyone knows, do not drink tea. Captains drink space juice. Teddy salutes and says, “Thank you.”',
  'Next, the train track leaves its circle at last. {name} lays it out the bedroom door, down the long hall, under the kitchen table and around a very surprised cat. Toot, toot! The train is not even late.',
  'Ball gets a whole day off on a soft cushion. And {name} notices something: a calm ball doesn’t bounce. No bounce, no chase! Rafferty sniffs, yawns and happily chews a squeaky rubber carrot instead.',
  'That night, there’s a thank-you note taped to the toy box: “THANK YOU, {name}! BEST DAY EVER!” It’s signed with a paw print, twenty block prints, a wiggly wheel line and one round, slightly bouncy smudge.',
  'And the next morning? A tiny new sign on the toy kitchen shelf: TEA SET IS LONELY. ONE PARTY? JUST ONE? Teddy looks at it for a long, long time. Then he sighs. “Oh, all right,” he says. “One. Please.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'One Saturday, {name} wakes up and something is wrong: the toy box is shut tight. Taped to the lid are signs in wobbly crayon, and one in glitter glue. The biggest one says: ON STRIKE! Somebody has underlined it four times, and once more for luck.',
  'TEDDY IS ON STRIKE. TOO MANY TEA PARTIES. I HAVE HAD 412 CUPS OF PRETEND TEA AND 37 PRETEND CAKES, AND I DO NOT EVEN LIKE PRETEND CAKE. NO MORE, PLEASE. THANK YOU. Teddy is very polite, even on strike. Especially on strike.',
  'BLOCKS WANT TO BE A ROCKET, NOT A WALL! WALLS ARE BORING! WE WANT TO GO UP, UP, UP! Signed by all twenty blocks, one at a time, in alphabet order. It took them all night, and Q was very, very slow about it.',
  'BALL IS TIRED OF THE DOG. TOO MUCH DROOL! The ball is so nervous while {name} reads the sign that it starts to bounce on its own, boing, boing, boing, and across the room, Rafferty the dog’s ears pop straight up like toast.',
  'TRAIN IS TIRED OF GOING IN CIRCLES. ROUND AND ROUND AND ROUND, EVERY SINGLE DAY. IT IS MAKING ME DIZZY. P.S. SORRY THIS SIGN IS LATE. The train is always a little bit late. It can’t help it. It’s a train.',
  'Then the toys march around the rug in a line: “On strike! On strike!” Rafferty marches too, wagging, chasing the bouncing ball, which bounces even more because it’s nervous, which makes Rafferty chase even harder. What a muddle!',
  '{name} reads every single sign, carefully, the way grown-ups read very important letters. Then {name} sits down and writes a NEW PLAY PLAN in big, careful letters. One: a rocket. Two: new tracks. Three: a day off for anybody who needs one.',
  'The twenty blocks build a tall, proud rocket with a pointy top, and Teddy is the captain. Captains, as everyone knows, do not drink tea. Captains drink space juice, out of a captain’s mug. Teddy salutes and says, “Thank you very much.”',
  'Next, the train track leaves its circle at last. {name} lays it out the bedroom door, down the long hall, under the kitchen table and around a very surprised cat. Toot, toot! For once in its life, the train is not even late.',
  'Ball gets a whole day off on a soft, squashy cushion. And {name} notices something important: a calm ball doesn’t bounce. No bounce, no chase! Rafferty sniffs, yawns a huge doggy yawn and happily chews a squeaky rubber carrot instead.',
  'That night, there’s a thank-you note taped to the toy box: “THANK YOU, {name}! BEST PLAY DAY EVER!” It’s signed with a paw print, twenty block prints, a wiggly wheel line and one round, slightly bouncy smudge.',
  'And the next morning? A tiny new sign on the toy kitchen shelf, in very small writing: TEA SET IS LONELY. ONE PARTY? JUST ONE? Teddy looks at it for a long, long time. Then he sighs a big teddy sigh. “Oh, all right,” he says. “One. Please.”',
];

export default {
  id: 'toys-went-on-strike',
  title: 'The Toys Went on Strike',
  mood: 'daytime',
  genre: 'funny',
  voice: 'letters',
  touches: ['objects-with-feelings', 'big-little-moments'],
  blurb:
    '{name} wakes up to signs on the toy box: the toys are ON STRIKE! Teddy is tired of tea parties, the blocks want to be a rocket, the ball is tired of the dog, and the train is tired of circles. Time for a new play plan.',
  lesson: 'When we listen to what others need, everyone has more fun together.',
  artStyle:
    'Bright, bold crayon and marker drawings on textured paper, with the toys’ signs shown as real hand-made placards in wobbly capital letters, taped and crooked: a sunny kids’ bedroom with a blue painted toy box, a round striped rug, a long hallway and a kitchen with a checked floor. Teddy is a plump honey-brown bear with a bow tie and very good manners; the blocks are twenty chunky alphabet blocks in primary colors; the ball is a red-and-yellow ball with nervous eyebrows; the train is a little green wooden train with a red caboose. Rafferty is a big shaggy gray dog with a long pink tongue. A small toy tea set peeks out in the background of every page. Funny, busy and warm.',
  scenes: [
    'The child waking to a shut toy box covered in crayon ON STRIKE signs.',
    'Teddy holding a polite strike sign beside a teetering pile of tiny teacups.',
    'Twenty blocks lined up with a sign reading ROCKET NOT WALL.',
    'The nervous ball bouncing; Rafferty the dog’s ears popping up.',
    'The little green train with a late, apologetic sign.',
    'The toys marching around the rug, Rafferty chasing the bouncing ball.',
    'The child writing a big NEW PLAY PLAN.',
    'A tall block rocket with Captain Teddy saluting.',
    'Train tracks running out the door, down the hall and around a surprised cat.',
    'The ball resting on a cushion; Rafferty chewing a squeaky rubber carrot.',
    'A thank-you note signed with a paw print, block prints and a wheel line.',
    'A tiny sign on the toy tea set: TEA SET IS LONELY; Teddy sighing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'What should {name} write the new play plan with: a fat red crayon, or a glitter pen?',
      options: [
        {
          icon: '🖍️',
          label: 'A fat red crayon',
          line: '{name} grabs a fat red crayon and a big sheet of paper.',
        },
        {
          icon: '✨',
          label: 'A glitter pen',
          line: '{name} grabs a glitter pen and a big sheet of paper.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should Captain Teddy’s rocket fly for {name}: to the moon, or to the top of the bookshelf?',
      options: [
        {
          icon: '🌙',
          label: 'To the moon',
          line: 'The rocket zooms to the moon (the round lamp) and lands safely. Now, the train!',
        },
        {
          icon: '📚',
          label: 'To the bookshelf',
          line: 'The rocket zooms to the top of the bookshelf and lands safely. Now, the train!',
        },
      ],
    },
  ],
} satisfies StarterStory;
