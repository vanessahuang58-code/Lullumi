import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Beep! Beep! Help!',
  'Roll call, {name}!',
  'A lyre! CLONK.',
  'Not broken. Hooves!',
  'Mittens! TWANG!',
  'Tock, tock. Plinnng!',
  'Barn: WOW!',
  'Meadow: clonk. Oh.',
  'Echo! No note too small!',
  'Whose lyre? Look!',
  'Lessons? Yes, please!',
  'Plink. Plunk. Plink.',
  'A real tune!',
  'Mission done, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Beep, beep! “Someone in Whistlewind Meadow needs help with music!” It’s a job for the music squad. {name} is the captain!',
  'Who’s on the squad? Tappity the woodpecker taps the beat. Squibble the bat has big ears to listen. Mabsy the beaver fixes things. “No note too small!” they shout.',
  'Gordon the donkey found a gold harp in the grass. He wants to play it. He hits it with his foot. CLONK!',
  '“Is it broken?” asks Gordon. “No,” says Squibble the bat. “But it’s hard to play with big donkey feet.”',
  'Mabsy makes him mittens with little hooks, to pull the strings. TWANG! A string hits him on the nose!',
  'Tappity taps a slow beat to help him. Tock, tock, tock. Gordon tries again. Plinnng! That’s one good note!',
  '“I’m a star!” says Gordon. He goes home and plays in his barn all night. It sounds so good in there!',
  'The next day, he plays outside for everyone. CLONK! It doesn’t sound good at all. The rabbits cover their ears. Gordon is sad.',
  '“I know why,” says Squibble. “In your barn, the sound hits the walls and comes back. That’s an echo! It makes you sound better.”',
  '{name} sees a tiny name on the harp. It says Professor Chirrington! Who’s that?',
  'It’s a little cricket! “That’s my harp!” he says. Gordon gives it back. “Do you want me to teach you?” asks the cricket.',
  'Now Gordon plays outside every morning. Plink, plunk, plink. He gets a little bit better every day.',
  'A week goes by. Gordon plays a real song! Nobody covers their ears. They all clap for him!',
  'The squad did it! “No note too small!” they shout. Good job, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Beep, beep, beep! The alarm rings at Hollow-Log Base. A voice crackles: “Help! Something in Whistlewind Meadow needs rescuing!”',
  'Roll call! Captain {name} with the Listening Shell. Tappity the woodpecker, beat keeper. Squibble the bat, big ears. Mabsy the beaver, fixer. “No note too small!”',
  'In the meadow, Gordon the donkey has found a golden lyre in the grass. He plucks it with his hoof. CLONK. “It’s broken!”',
  'Mabsy checks the strings. Squibble listens hard. “It isn’t broken,” says Squibble. “It just needs someone who knows how to play.”',
  'Mabsy builds hoof mittens with tiny pickers on the ends. Gordon tries again. TWANG! BOING! A string springs back and boops his nose.',
  'Tappity taps the beat on a fence post. Tock, tock, tock. Gordon gets nervous and munches a thistle. Then… plinnng. One lovely note!',
  '“I’m a superstar!” Gordon practises all night in his old barn. Every note bounces off the walls. It sounds amazing!',
  'The next day, Gordon plays for the whole meadow. Out in the open, it sounds… clonky. The rabbits cover their ears. Gordon droops.',
  'Squibble explains. “Barn walls bounce sound back. That’s an echo, and it makes music sound bigger. Out here, we hear the real you.” “No note too small!” says the team.',
  '{name} notices tiny letters on the lyre: Professor Chirrington. Over by the fence, a little cricket is searching the grass. “My lyre!”',
  'Gordon gives it back. Professor Chirrington smiles. “A lyre can’t make music by itself. It needs practice. Shall I teach you?”',
  'Every morning, out in the open, Gordon practises. Plink, plunk, plink. Tappity taps, Mabsy fixes, Squibble listens. Slowly it gets better.',
  'One week later, Gordon plays a small, true tune. Professor Chirrington chirps along. The whole meadow claps, and nobody covers their ears.',
  'Back at base, the team cheers. “Mission done! No note too small!” And far away in the meadow, a donkey is still practising.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Beep, beep, beep! The alarm rings at Hollow-Log Base, under the ringed planet. A voice crackles: “Help! Something in Whistlewind Meadow needs rescuing! Please hurry!”',
  'Roll call! Captain {name}, with the Listening Shell. Tappity the woodpecker, beat keeper. Squibble the bat, big ears. Mabsy the beaver, fixer, with her tool belt. “No note too small!”',
  'In the meadow, Gordon Thistlebray, a long-faced donkey with a paintbrush tuft of hair, has found a golden lyre in the grass. He plucks it with his hoof. CLONK. “It’s broken!”',
  'Mabsy checks the strings. Squibble listens hard. “It isn’t broken,” says Squibble. Gordon sighs. “What a shame. If only somebody who could play had found it, instead of me.”',
  'Mabsy builds hoof mittens with tiny pickers on the ends. Gordon tries again, carefully. TWANG! BOING! A string springs back and boops him on the nose. “Ow. Hee-haw.”',
  'Tappity taps the beat on a fence post. Tock, tock, tock. Gordon gets nervous and munches a thistle, as he always does. Then he tries again… plinnng. One lovely note!',
  '“I’m a superstar!” Gordon practises all night in his old barn. Every note bounces off the walls and comes back bigger. It sounds AMAZING. He invites the whole meadow to a concert.',
  'The next day, Gordon plays for everybody. Out in the open, it sounds… plinky. Clonky. The rabbits cover their ears. Gordon’s ears droop. “It was perfect in the barn!”',
  'Squibble explains. “Barn walls bounce sound back. That’s an echo, and it makes music sound bigger. Out here, we hear the real you.” The team huddles. “No note too small!”',
  '{name} spots tiny letters on the lyre: Professor Chirrington. By the fence, a little old cricket is searching the grass with a magnifying glass. “Has anyone seen my lyre?”',
  'Gordon gives it back, though he wishes he didn’t have to. Professor Chirrington smiles. “A lyre can’t make music by itself. It needs a player who practises. Shall I teach you?”',
  'Every morning, out in the open, Gordon practises. Plink, plunk, plink. Tappity taps the beat, Mabsy fixes his mittens, Squibble listens. Slowly, slowly, it gets better.',
  'One week later, Gordon plays a small, true tune, just three notes, all of them right. Professor Chirrington chirps along. The whole meadow claps, and nobody covers their ears.',
  'Back at base, the team cheers. “Mission accomplished! No note too small!” And far away in the meadow, a donkey is still practising, plink, plunk, plink.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Beep, beep, beep! The alarm rings at Hollow-Log Base, under the ringed planet. A voice crackles through the speaker: “Help! Something in Whistlewind Meadow needs rescuing! Please hurry!”',
  'Roll call! Captain {name}, with the Listening Shell. Tappity the woodpecker, beat keeper, with her tick-tock backpack. Squibble the bat, big ears. Mabsy the beaver, fixer, with her tool belt. “No note too small!”',
  'In the meadow, Gordon Thistlebray, a long-faced donkey with a tuft of hair like a paintbrush, has found a golden lyre in the grass. He plucks it with his hoof. CLONK. “It’s broken!”',
  'Mabsy checks every string. Squibble listens with both enormous ears. “It isn’t broken,” says Squibble. Gordon sighs. “What a shame. If only somebody who could play had found it, instead of me.”',
  'Mabsy builds hoof mittens with tiny pickers on the ends. Gordon tries again, very carefully. TWANG! BOING! A string springs back and boops him right on the nose. “Ow. Hee-haw.”',
  'Tappity taps the beat on a fence post. Tock, tock, tock. Gordon gets nervous and munches a thistle, which is what he always does. Then he tries one more time… plinnng. One lovely note!',
  '“I’m a superstar!” says Gordon, and he practises all night in his old wooden barn. Every note bounces off the walls and comes back bigger. It sounds AMAZING. He invites the whole meadow to a concert.',
  'The next day, Gordon plays for everybody. But out in the open, it sounds… plinky. Clonky. Wonky. The rabbits cover their ears. The crickets stop chirping. Gordon’s ears droop. “It was perfect in the barn!”',
  'Squibble explains. “Barn walls bounce sound back. That’s called an echo, and it makes music sound bigger than it is. Out here, we hear the real you.” The team huddles. “No note too small!”',
  '{name} notices something nobody else spotted: tiny letters on the lyre that say Professor Chirrington. Over by the fence, a little old cricket is searching the grass with a magnifying glass. “Has anyone seen my lyre?”',
  'Gordon gives it back, even though he wishes he didn’t have to. Professor Chirrington smiles. “A lyre can’t make music all by itself. It needs a player who practises. Shall I teach you?”',
  'Every morning, out in the open where the truth is, Gordon practises. Plink, plunk, plink. Tappity taps the beat, Mabsy fixes his mittens, Squibble listens. Slowly, slowly, it gets better.',
  'One week later, Gordon plays a small, true tune, just three notes, all of them right. Professor Chirrington chirps along. The whole meadow claps, and this time nobody covers their ears.',
  'Back at Hollow-Log Base, the team cheers. “Mission accomplished! No note too small!” And far away in Whistlewind Meadow, a donkey is still practising, plink, plunk, plink, out in the open air.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Beep, beep, beep! The alarm rings at Hollow-Log Base, under the big ringed planet. A wobbly voice crackles through the speaker: “Help! Something in Whistlewind Meadow needs rescuing, and it’s very shiny! Please hurry!”',
  'Roll call! Captain {name}, with the Listening Shell. Tappity the woodpecker, beat keeper, with her tick-tock backpack. Squibble the bat, the best ears in town. Mabsy the beaver, fixer, with her jangly tool belt. “No note too small!”',
  'In the meadow, Gordon Thistlebray, a long-faced donkey with a tuft of hair like a paintbrush, has found a golden lyre lying in the grass. He plucks it with his hoof. CLONK. “It’s broken! Rescue it!”',
  'Mabsy checks every string. Squibble listens with both enormous ears. “It isn’t broken,” says Squibble. Gordon sighs a long sigh. “What a shame. If only somebody who could actually play had found it, instead of a donkey.”',
  'Mabsy builds hoof mittens with tiny pickers on the ends. Gordon tries again, very, very carefully. TWANG! BOING! A string springs back and boops him right on the nose. “Ow. Hee-haw. Ow.”',
  'Tappity taps the beat on a fence post. Tock, tock, tock. Gordon gets nervous and munches a thistle, which is what he always does when he’s nervous. Then he tries one more time… plinnng. One lovely note!',
  '“I’m a superstar!” says Gordon, and he practises all night in his old wooden barn. Every note bounces off the walls and comes back bigger and rounder. It sounds AMAZING. He invites the whole meadow to a grand concert.',
  'The next day, Gordon plays for everybody. But out in the open meadow, it sounds… plinky. Clonky. Wonky. The rabbits cover their ears. The crickets stop chirping. Gordon’s ears droop. “But it was perfect in the barn!”',
  'Squibble explains. “Barn walls bounce sound back to you. That’s called an echo, and it makes music sound bigger than it really is. Out here, we hear the real you.” The team huddles up. “No note too small!”',
  '{name} notices something nobody else has spotted: tiny letters on the lyre that say Professor Chirrington. Over by the fence, a little old cricket is searching the grass with a magnifying glass. “Has anyone seen my lyre?”',
  'Gordon gives it back, even though he really wishes he didn’t have to. Professor Chirrington smiles. “A lyre can’t make music all by itself, you know. It needs a player who practises. Shall I teach you?”',
  'Every morning, out in the open where the truth is, Gordon practises. Plink, plunk, plink. Tappity taps the beat, Mabsy fixes his mittens, and Squibble listens for wrong notes. Slowly, slowly, it gets better.',
  'One week later, Gordon plays a small, true tune, just three notes, and every one of them is right. Professor Chirrington chirps along. The whole meadow claps, and this time nobody covers their ears at all.',
  'Back at Hollow-Log Base, the team cheers. “Mission accomplished! No note too small!” And far away in Whistlewind Meadow, a donkey is still practising, plink, plunk, plink, out in the honest open air.',
];

export default {
  id: 'gordon-thistlebray-is-a-superstar-in-the-barn',
  title: 'Gordon Thistlebray Is a Superstar (in the Barn)',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'ask-why', 'kind-heroes'],
  source: { tale: 'The Ass and the Lyre', origin: 'Phaedrus' },
  blurb:
    'Gordon Thistlebray has found a golden lyre, and it goes CLONK. Captain {name} and the No-Note-Too-Small Squad race to the rescue, with hoof mittens, a tick-tock backpack and the best ears in the galaxy. Then Gordon discovers he sounds amazing… in his barn.',
  lesson:
    'A wonderful thing can’t do the work for you. It takes learning and practice, out where you can hear the truth.',
  artStyle:
    'Bold, cheerful cut-paper collage with crisp shapes, sticker-like outlines and halftone dot textures, in clover green, sky blue, sunshine yellow and a bright lyre gold, with big lettered sound words (CLONK, TWANG, plinnng) and a ringed lilac planet always hanging in the sky. Hollow-Log Base is a big hollow log with a round porthole door, a flashing red alarm light and a crackly speaker. Whistlewind Meadow has clover, a wooden fence and an old red barn with wavy sound lines that bounce off its walls. The No-Note-Too-Small Squad wear matching teal neckerchiefs with a little music-note badge. Tappity is a red-crested woodpecker with a small brass tick-tock box strapped on her back; Squibble is a round grey bat with enormous pink ears; Mabsy is a stocky brown beaver with a jangly tool belt of tiny wrenches and pegs; the child carries a big pearly Listening Shell. Gordon Thistlebray is a tall, long-faced grey donkey with a tuft of hair on his head that sticks up like a paintbrush, droopy ears that go up when he’s proud, and a purple thistle often hanging from his mouth; later he wears blue hoof mittens with tiny pickers. Professor Chirrington is a tiny old green cricket with a long white moustache-like pair of feelers and a magnifying glass.',
  scenes: [
    'Hollow-Log Base under a ringed planet: the red alarm flashing, the speaker crackling, the team leaping up.',
    'Roll call line-up: the child with the Listening Shell, Tappity with her tick-tock backpack, Squibble with huge ears, Mabsy with her tool belt.',
    'Gordon the donkey in the clover, pressing a golden lyre with his hoof; a big CLONK.',
    'Mabsy checking strings with a tiny wrench, Squibble listening with ears spread wide, Gordon sighing.',
    'Gordon in blue hoof mittens, a string springing back and booping his nose; TWANG! BOING!',
    'Tappity tapping a fence post; Gordon chewing a thistle nervously, then a single shimmering note floating up.',
    'Night in the red barn: Gordon playing proudly, huge sound waves bouncing off the walls.',
    'The open-air concert: rabbits covering their ears, a hedgehog asleep, Gordon’s ears drooping.',
    'Squibble drawing a picture of sound bouncing off barn walls; the team in a huddle, paws in.',
    'The child pointing at tiny letters on the lyre; a little cricket with a magnifying glass by the fence.',
    'Gordon handing back the lyre; Professor Chirrington beaming and holding out a feeler to shake hooves.',
    'Morning practice by the fence: Gordon plinking, Tappity tapping, Mabsy adjusting mittens, Squibble listening.',
    'Gordon playing three true notes, Professor Chirrington chirping along, the meadow clapping.',
    'The team cheering at Hollow-Log Base; far off in the meadow, a tiny donkey still practising.',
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
      ask: 'How should Captain {name} get the Squad to Whistlewind Meadow: the bouncy Log Hopper or the floaty Dandelion Glider?',
      options: [
        {
          icon: '🪵',
          label: 'Log Hopper',
          line: 'Into the Log Hopper! Boing, boing, boing, all the way to the meadow.',
        },
        {
          icon: '🌼',
          label: 'Dandelion Glider',
          line: 'Up in the Dandelion Glider! Float, float, float, all the way to the meadow.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Where should {name} help Gordon practise: by the babbling brook or under the big oak tree?',
      options: [
        {
          icon: '💧',
          label: 'By the brook',
          line: 'By the babbling brook, where the water hums along.',
        },
        {
          icon: '🌳',
          label: 'Under the oak',
          line: 'Under the big oak tree, where the birds hum along.',
        },
      ],
    },
  ],
} satisfies StarterStory;
