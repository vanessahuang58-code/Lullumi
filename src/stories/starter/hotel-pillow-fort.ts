import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hotel Fluffington. Open!',
  'Bring-bring! A guest!',
  '“Room One, sir!” says {name}.',
  'Bring-bring! Too fluffy!',
  'Just right. Hmm.',
  'Bring-bring! A pool?',
  'Splish. Toes in!',
  'Bring-bring! Breakfast?',
  'Toast on a tray!',
  'Bring-bring! Music?',
  'Five stars!',
  'Shh. Grandpa snores.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} makes a fort with sheets and pillows. “It’s a fancy hotel!” says {name}. “It’s called Hotel Fluffington.”',
  'Here comes Grandpa! He wants to stay at the hotel. There’s a bike bell on the desk, so he rings it. Bring-bring! “One room, please.”',
  '“Yes, sir!” says {name}. “Here is the key to your room.” The key is just a clothespin!',
  'Grandpa lies down in his room. Bring-bring! “Excuse me! This pillow is TOO fluffy! My head is sinking!”',
  '“Now it’s just right,” says Grandpa. “But where is the pool?”',
  '“Every fancy hotel has a pool,” says Grandpa. Bring-bring! “I want to swim!” Hmm. Where can {name} find a pool?',
  'The bathtub! {name} fills it with warm water. Grandpa puts his feet in. Ahhh. Then he gives a tiny yawn.',
  'Grandpa goes back to his room. Bring-bring! “May I have breakfast in bed? I know it’s the afternoon!”',
  '{name} brings him toast with honey. Grandpa eats it all up. Then he yawns a bigger yawn.',
  'Bring-bring! “It’s too quiet here,” says Grandpa. “Fancy hotels have music!” So {name} gets the stuffed animals to be the band.',
  'The band plays a soft song. Grandpa draws five stars on a paper. “This is the best hotel ever!”',
  'Then Grandpa falls asleep. He’s snoring! {name} puts a blanket on him. Shh. Good hotels let people sleep.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} builds a pillow fort with sheets, chairs and every cushion. A sign says: HOTEL FLUFFINGTON. VERY FANCY.',
  'Grandpa shuffles up with his slippers in a shopping bag. He rings the bike bell on the desk. Bring-bring!',
  '“Welcome to Hotel Fluffington, sir!” says {name}. “Here is your key.” The key is a clothes peg that says ROOM ONE.',
  'Bring-bring! “Excuse me,” says Grandpa, sinking into the cushions. “This pillow is TOO fluffy. I’m disappearing!”',
  '“Right away, sir!” Now Grandpa’s head rests nicely. “Hmm,” says Grandpa. “Very nice. But where is the pool?”',
  '“Every fancy hotel has a pool,” says Grandpa. “I would like a swim. Well, a paddle.” Bring-bring! Bring-bring!',
  '{name} leads Grandpa to the bathroom and fills the bathtub with warm water. Grandpa rolls up his trousers. Ahhh. A foot pool! He yawns, just a little.',
  'Back in his room, Grandpa rings again. Bring-bring! “Excuse me. Is there breakfast in bed? Even in the afternoon?”',
  '{name} and Mum make toast, cut into triangles with honey. {name} carries it in on a tray, with a daisy in an egg cup.',
  'Grandpa munches. Grandpa yawns a medium yawn. Then, bring-bring! “It’s very quiet in here. Fancy hotels always have music.”',
  'The stuffy band plays a lullaby on a saucepan drum. Grandpa draws a review with five wobbly stars: BEST HOTEL EVER.',
  'Then the guest falls fast asleep in the beanbag lobby, snoring. {name} hangs up a new sign: SHH. GUEST SLEEPING.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} builds a pillow fort with two sheets, four chairs and every cushion in the house. A sign on the front says: HOTEL FLUFFINGTON. VERY FANCY. NO MUDDY FEET.',
  'Grandpa shuffles up with his slippers in a shopping bag, like a suitcase. He looks at the desk, which is a shoebox with a bike bell on top. Bring-bring!',
  '“Good afternoon, sir, and welcome to Hotel Fluffington!” says {name}. “Here is your key.” The key is a clothes peg that says ROOM ONE in green crayon.',
  'Grandpa crawls into his room and lies down. Then: bring-bring! “Excuse me,” he says, sinking deeper and deeper. “This pillow is TOO fluffy. I’m disappearing!”',
  '“Right away, sir!” says {name}. Now Grandpa’s head rests nicely. “Hmm,” he says, wriggling. “Very nice. Very comfy. But one question. Where is the pool?”',
  '“Every fancy hotel has a pool,” says Grandpa, folding his arms. “I would like a swim. Well, a paddle. Well, a little dip of the toes.” Bring-bring! Bring-bring!',
  '{name} leads Grandpa to the bathroom and fills the bathtub with warm water and three rubber ducks. Grandpa rolls up his trousers and sits on the edge. Ahhh. A foot pool! His toes go pink, and he yawns, just a little.',
  'Back in Room One, Grandpa rings the bell again. Bring-bring! “Excuse me,” he says, very politely. “Is there breakfast in bed? Even if it’s the afternoon?”',
  '{name} and Mum make toast, cut into triangles with runny honey. {name} carries it in very carefully on a tray, with a daisy standing up in an egg cup.',
  'Grandpa munches. Grandpa crunches. Grandpa yawns a medium-sized yawn and brushes off crumbs. Then, bring-bring! “It’s very quiet in here, isn’t it? Fancy hotels always have music.”',
  'So the stuffy band plays a lullaby on a saucepan drum and a rattly box of buttons. Grandpa writes a review with five wobbly stars: BEST HOTEL EVER. TOAST EXCELLENT.',
  'Then the very fussy guest falls fast asleep in the beanbag lobby, snoring like a tuba. {name} tucks a blanket around him and hangs up a new sign: SHH. GUEST SLEEPING.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} builds a pillow fort with two sheets, four chairs, a clothes horse and every cushion in the house. A sign on the front says: HOTEL FLUFFINGTON. VERY FANCY. NO MUDDY FEET.',
  'Grandpa shuffles up with his slippers in a shopping bag, swinging it like a suitcase. He looks at the front desk, which is a shoebox with a bike bell taped on top. Bring-bring!',
  '“Good afternoon, sir, and welcome to Hotel Fluffington!” says {name} in a very fancy voice. “Here is your key.” The key is a clothes peg that says ROOM ONE in green crayon.',
  'Grandpa crawls into his room and lies down with a happy groan. Then: bring-bring! “Excuse me,” he says, sinking deeper and deeper. “This pillow is TOO fluffy. I’m disappearing!”',
  '“Right away, sir!” says {name}, and fixes it at once. Now Grandpa’s head rests nicely. “Hmm,” he says, wriggling. “Very nice. Very comfy. But one small question. Where is the pool?”',
  '“Every fancy hotel has a pool,” says Grandpa, folding his arms and raising one bushy eyebrow. “I would like a swim. Well, a paddle. Well, a little dip of the toes.” Bring-bring! Bring-bring!',
  '{name} leads Grandpa to the bathroom and fills the bathtub with warm water and three rubber ducks. Grandpa rolls up his trousers and sits on the edge. Ahhh. The world’s first foot pool! His toes go pink, and he yawns, just a little.',
  'Back in Room One, Grandpa rings the bell again. Bring-bring! “Excuse me,” he says, very politely. “I was wondering. Is there breakfast in bed? Even if it’s three o’clock in the afternoon?”',
  '{name} and Mum make toast, cut into triangles and dripping with runny honey. {name} carries it in very carefully on a tray, with a daisy from the garden standing up in an egg cup.',
  'Grandpa munches. Grandpa crunches. Grandpa yawns a medium-sized yawn and brushes the crumbs off his cardigan. Then, bring-bring! “It’s very quiet in here, isn’t it? Fancy hotels always have music, you know.”',
  'So the stuffy band plays a lullaby on a saucepan drum and a rattly box of buttons. Grandpa writes a review on a sticky note with five wobbly stars: BEST HOTEL EVER. TOAST EXCELLENT.',
  'Then the very fussy guest falls fast asleep in the beanbag lobby, snoring like a tuba. {name} tucks a blanket around him, turns the bike bell upside down, and hangs up a new sign: SHH. GUEST SLEEPING.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  '{name} builds a pillow fort with two sheets, four chairs, a clothes horse and every single cushion in the house, even the scratchy one from the porch. A sign on the front says: HOTEL FLUFFINGTON. VERY FANCY. NO MUDDY FEET.',
  'Grandpa shuffles up the hallway with his slippers in a shopping bag, swinging it like a posh suitcase. He looks at the front desk, which is a shoebox with a bike bell taped on top, and gives it a ring. Bring-bring!',
  '“Good afternoon, sir, and welcome to Hotel Fluffington!” says {name} in a very fancy voice. “Your room is ready. Here is your key.” The key is a clothes peg that says ROOM ONE in green crayon.',
  'Grandpa crawls into his room on his hands and knees and lies down with a happy groan. Then: bring-bring! “Excuse me,” he says, sinking deeper and deeper into the cushions. “This pillow is TOO fluffy. I’m disappearing!”',
  '“Right away, sir!” says {name}, and fixes it at once. Now Grandpa’s head rests nicely, not too high and not too low. “Hmm,” he says, wriggling. “Very nice. Very comfy. But one small question. Where is the pool?”',
  '“Every fancy hotel has a pool,” says Grandpa, folding his arms and raising one bushy eyebrow. “I was hoping for a swim. Well, a paddle. Well, all right, a little dip of the toes.” Bring-bring! Bring-bring!',
  '{name} leads Grandpa down the hall to the bathroom and fills the bathtub with warm water and three rubber ducks. Grandpa rolls up his trousers and sits on the edge with his feet in. Ahhh. The world’s first foot pool!',
  'Back in Room One, with his toes all pink and toasty, Grandpa rings the bell again. Bring-bring! “Excuse me,” he says, very politely. “I was wondering. Is there breakfast in bed? Even if it’s three o’clock in the afternoon?”',
  '{name} and Mum make toast, cut into triangles and dripping with runny honey. {name} carries it in very carefully on a tray, one slow step at a time, with a daisy from the garden standing up in an egg cup.',
  'Grandpa munches. Grandpa crunches. Grandpa yawns a medium-sized yawn and brushes the crumbs off his cardigan and onto the hotel floor. Then, bring-bring! “It’s very quiet in here, isn’t it? The fanciest hotels always have music, you know.”',
  'So the stuffy band plays a gentle lullaby on a saucepan drum and a rattly box of buttons. Grandpa takes a sticky note and writes a review with five wobbly stars: BEST HOTEL EVER. STAFF VERY KIND. TOAST EXCELLENT.',
  'Then the very fussy guest falls fast asleep in the beanbag lobby, snoring like a tuba. {name} tucks a blanket up to his chin, turns the bike bell upside down so nobody rings it, and hangs up a brand-new sign: SHH. GUEST SLEEPING.',
];

export default {
  id: 'hotel-pillow-fort',
  title: 'Hotel Pillow Fort',
  mood: 'daytime',
  genre: 'funny',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments'],
  blurb:
    'Welcome to Hotel Fluffington, where {name} runs the front desk and Grandpa is the fussiest guest in the world. Too fluffy! No pool! Breakfast at three o’clock! Bring-bring!',
  lesson: 'Looking after someone with patience and kindness is the fanciest thing you can do.',
  artStyle:
    'Cosy, funny ink-and-watercolor picture-book art with loose, scratchy pen lines and soft washes of peach, mint and buttery yellow: a living-room pillow fort made of two flowery sheets over four chairs and a clothes horse, a hand-lettered cardboard sign reading HOTEL FLUFFINGTON, a shoebox front desk with a shiny bike bell taped on top, a clothes-peg room key with green crayon writing. Grandpa is round and bald with bushy white eyebrows, a brown cardigan with leather elbow patches and tartan slippers; his face does a lot of slow, deadpan raising of one eyebrow. A stuffy band of a lumpy grey toy hippo, a floppy yellow duck and a knitted giraffe. A bathtub with three rubber ducks, a tray of honey toast triangles and a daisy in an egg cup. Warm afternoon light, lots of small funny details to find.',
  scenes: [
    'The child finishing a big pillow fort with a hand-lettered HOTEL FLUFFINGTON sign.',
    'Grandpa arriving with slippers in a shopping bag, ringing the bike bell on the shoebox desk.',
    'The child handing Grandpa a clothes-peg key marked ROOM ONE.',
    'Grandpa sinking into a mountain of fluffy cushions, only his eyebrows showing.',
    'Grandpa resting comfortably, one eyebrow raised, asking about the pool.',
    'Grandpa with folded arms, ringing the bell twice.',
    'Grandpa on the edge of the bathtub with his trousers rolled up, feet in among rubber ducks.',
    'Grandpa back in the fort, ringing again, pointing at an imaginary breakfast menu.',
    'The child carrying a tray of honey toast and a daisy in an egg cup.',
    'Grandpa munching toast, crumbs on his cardigan, asking for music.',
    'The stuffy band playing on a saucepan drum; Grandpa writing a five-star sticky note.',
    'Grandpa snoring in the beanbag lobby under a blanket; a SHH. GUEST SLEEPING sign.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} fix the too-fluffy pillow: swap it for a folded jumper, or a flat little cushion shaped like a cat?',
      options: [
        {
          icon: '🧶',
          label: 'A folded jumper',
          line: '{name} swaps the pillow for a soft, folded jumper.',
        },
        {
          icon: '🐱',
          label: 'A cat cushion',
          line: '{name} swaps the pillow for a flat little cat cushion.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Who should {name} pick to lead the band: Hubert the hippo on drums, or Duck on the button shaker?',
      options: [
        {
          icon: '🦛',
          label: 'Hubert on drums',
          line: 'Hubert the hippo leads the band, bonk, bonk, on the saucepan.',
        },
        {
          icon: '🦆',
          label: 'Duck on shaker',
          line: 'Duck leads the band, shake, shake, with the button box, while Hubert keeps the beat.',
        },
      ],
    },
  ],
} satisfies StarterStory;
