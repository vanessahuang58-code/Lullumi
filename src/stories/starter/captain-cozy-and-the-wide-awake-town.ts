import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. Bedtime in Snoozeville.',
  'Hic! The Moon has hiccups.',
  'Knock, knock! It’s Dream.',
  'A cozy cape for {name}!',
  'Whisper: “Goodnight, puppies.”',
  'Breathe in. Breathe out.',
  'Hic! Poor Moon.',
  'Slow breaths together.',
  'In… out… no more hic!',
  'La la la. A lullaby.',
  'Yawn. Everyone sleeps.',
  'Goodnight, Captain Cozy.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'In the town of Snoozeville, the Moon hums a song every night. The song helps everyone fall asleep.',
  'But tonight, the Moon has hiccups. Hic! Hic! She can’t hum her song, so nobody can sleep.',
  'Tap, tap. Dream the bunny is at {name}’s window with a soft blanket cape. “Snoozeville needs a hero!”',
  '{name} puts on the cape and becomes Captain Cozy! Captain Cozy has quiet superpowers that help people get sleepy.',
  'First comes Whisper Power! The puppies are barking. “Goodnight, puppies,” whispers {name}, so softly. They stop and curl up.',
  'Next comes Slow-Breath Power! The baker can’t stop thinking. He breathes in slowly, and out slowly. Then he yawns.',
  'Then they float up to see the Moon. “Hic! I can’t stop,” she says. “Hic! I can’t sing.”',
  '“Slow breaths helped the baker,” says Dream. “Let’s all breathe slowly, together.”',
  'In… and out… In… and out… The hiccups stop!',
  'Now the Moon can hum her lullaby again. It’s soft and low. It floats down to the town.',
  'Last comes Big-Yawn Power! Yawns are easy to catch. {name} yawns, then everyone in Snoozeville yawns, and they all fall asleep.',
  'Dream takes Captain Cozy home and tucks {name} into bed. Superheroes need sleep too. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Every night in Snoozeville, the Moon hums a soft lullaby, and everyone drifts off to sleep.',
  'But tonight, the Moon has the hiccups. Hic! Hic! Her lullaby keeps breaking, and nobody in Snoozeville can sleep.',
  'Tap, tap, tap. Dream the bunny is at {name}’s window, holding a soft blanket cape. “Snoozeville needs a hero!”',
  '{name} puts on the cape and fluffy slippers and becomes Captain Cozy, the hero with quiet superpowers.',
  'First, Whisper Power. “Goodnight, little puppies,” whispers Captain Cozy. The puppies stop yapping and curl up.',
  'Next, Slow-Breath Power. The baker can’t stop thinking about muffins. “Breathe in, and out,” says {name}. He yawns.',
  'Then up they float to the Moon. “Hic! I can’t stop hiccuping,” she says. “Hic! And I can’t sing.”',
  'Dream has an idea. “Let’s all breathe slowly together. In like smelling a flower. Out like blowing a feather.”',
  'In… and out… In… and out… The hiccups get slower and slower, until they stop. The Moon sighs happily.',
  'Then the Moon hums her lullaby again, soft and low, and the notes drift down like tiny feathers.',
  'Last, Big-Yawn Power. Captain Cozy does one enormous yawn, and soon all of Snoozeville is fast asleep.',
  'Dream carries Captain Cozy home and tucks {name} in. The cape becomes a blanket. Superheroes need sleep too. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every night in the little town of Snoozeville, the Moon hums a soft, silvery lullaby. The puppies curl up, the babies snuggle down, and everyone drifts off to sleep.',
  'But tonight, something is wrong. The Moon has the hiccups! Hic! Hic! Her lullaby keeps breaking into pieces, and nobody in Snoozeville can fall asleep.',
  'Tap, tap, tap. Dream the bunny is at {name}’s window, holding something soft and folded. “Snoozeville needs a hero tonight,” she whispers. “A very quiet one.”',
  'It’s a blanket cape! {name} puts it on, with fluffy slippers, and becomes Captain Cozy, the hero with three quiet superpowers: Whisper Power, Slow-Breath Power and Big-Yawn Power.',
  'First, Whisper Power. Down below, the puppies are yapping and wriggling. “Goodnight, little puppies,” whispers Captain Cozy, so softly. The puppies stop, sigh and curl up in a heap.',
  'Next, Slow-Breath Power. The baker can’t sleep because he keeps thinking about tomorrow’s muffins. “Breathe in slowly, and out slowly,” says {name}. He does, and he gives a big yawn.',
  'Then up, up they float to the Moon herself. She looks very tired. “Hic! I can’t stop hiccuping,” she says sadly. “Hic! And when I hiccup, I can’t sing.”',
  'Dream has an idea. “Let’s all breathe slowly, together. Breathe in like you’re smelling a flower. Breathe out like you’re blowing a feather.”',
  'In… and out… In… and out… Captain Cozy, Dream and the Moon breathe together. The hiccups get slower and slower and slower, until they stop. The Moon sighs a happy sigh.',
  'Then the Moon hums her lullaby again, soft and low and silvery. The notes drift down over Snoozeville like tiny feathers, landing on every roof.',
  'Last of all, Big-Yawn Power. Captain Cozy does one enormous yawn, and the yawn spreads all over town. Soon every puppy, baby and baker in Snoozeville is fast asleep.',
  'Dream carries Captain Cozy home and tucks {name} into bed. The cape turns back into a blanket, warm and soft. Because even superheroes need their sleep. Goodnight, Captain Cozy.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every night in the little town of Snoozeville, the Moon hums a soft, silvery lullaby. The puppies curl up, the babies snuggle down, the lamps click off, and everyone drifts slowly off to sleep.',
  'But tonight, something is wrong. The Moon has the hiccups! Hic! Hic! Her lullaby keeps breaking into little pieces, and nobody in Snoozeville can fall asleep, not even the sleepy owls.',
  'Tap, tap, tap. Dream the bunny is at {name}’s window, holding something soft and folded. “Snoozeville needs a hero tonight,” she whispers. “A very, very quiet one.”',
  'It’s a blanket cape! {name} puts it on, with fluffy slippers, and becomes Captain Cozy, the hero with three quiet superpowers: Whisper Power, Slow-Breath Power and Big-Yawn Power.',
  'First, Whisper Power. Down below, the puppies are yapping and wriggling in their baskets. “Goodnight, little puppies,” whispers Captain Cozy, so softly. The puppies stop, sigh and curl up in a fuzzy heap.',
  'Next, Slow-Breath Power. The baker can’t sleep because he keeps thinking about tomorrow’s muffins. “Breathe in slowly, and out slowly,” says {name}. He does, three times, and gives a big yawn.',
  'Then up, up they float to the Moon herself. She looks very tired and a little bit grumpy. “Hic! I can’t stop hiccuping,” she says sadly. “Hic! And when I hiccup, I can’t sing my lullaby.”',
  'Dream has an idea. “Let’s all breathe slowly, together. Breathe in like you’re smelling a flower. Breathe out like you’re blowing a feather far, far away.”',
  'In… and out… In… and out… Captain Cozy, Dream and the Moon breathe together, nice and slow. The hiccups get slower and slower and slower, until they stop. The Moon sighs a happy, silvery sigh.',
  'Then the Moon hums her lullaby again, soft and low and silvery. The notes drift down over Snoozeville like tiny feathers, landing on every roof and every pillow.',
  'Last of all, Big-Yawn Power. Captain Cozy does one enormous yawn, and the yawn spreads all over town, from house to house. Soon every puppy, baby and baker in Snoozeville is fast asleep.',
  'Dream carries Captain Cozy home and tucks {name} into bed. The cape turns back into a blanket, warm and soft and smelling of moonlight. Because even superheroes need their sleep. Goodnight, Captain Cozy.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Every night in the little town of Snoozeville, the Moon hums a soft, silvery lullaby. The puppies curl up, the babies snuggle down, the lamps click off one by one, and everyone drifts slowly off to sleep.',
  'But tonight, something is wrong. The Moon has the hiccups! Hic! Hic! Her lullaby keeps breaking into little pieces, and nobody in Snoozeville can fall asleep, not even the sleepy owls in the clock tower.',
  'Tap, tap, tap. Dream the bunny is at {name}’s window, holding something soft and folded in her paws. “Snoozeville needs a hero tonight,” she whispers. “A very, very quiet one.”',
  'It’s a blanket cape! {name} puts it on, with fluffy slippers, and becomes Captain Cozy, the hero with three quiet superpowers: Whisper Power, Slow-Breath Power and the mighty Big-Yawn Power.',
  'First, Whisper Power. Down below, the puppies are yapping and wriggling in their baskets. “Goodnight, little puppies,” whispers Captain Cozy, so softly it sounds like snow. The puppies stop, sigh and curl up in a fuzzy heap.',
  'Next, Slow-Breath Power. The baker can’t sleep because his head is full of tomorrow’s muffins. “Breathe in slowly, and out slowly,” says {name}. He does, three times, and his busy thoughts float away. He gives a big yawn.',
  'Then up, up they float to the Moon herself. She looks very tired and a little bit grumpy. “Hic! I can’t stop hiccuping,” she says sadly. “Hic! And when I hiccup, I can’t sing my lullaby for anyone.”',
  'Dream has an idea. “Let’s all breathe slowly, together. Breathe in like you’re smelling a flower. Breathe out like you’re blowing a feather far, far away across the sky.”',
  'In… and out… In… and out… Captain Cozy, Dream and the Moon breathe together, nice and slow. The hiccups get slower and slower and slower, until, at last, they stop. The Moon sighs a happy, silvery sigh.',
  'Then the Moon hums her lullaby again, soft and low and silvery. The notes drift down over Snoozeville like tiny feathers, landing gently on every roof and every pillow and every sleepy nose.',
  'Last of all, Big-Yawn Power. Captain Cozy does one enormous yawn, and the yawn spreads all over town, from house to house and bed to bed. Soon every puppy, baby and baker in Snoozeville is fast asleep.',
  'Dream carries Captain Cozy home and tucks {name} into bed. The cape turns back into a blanket, warm and soft and smelling faintly of moonlight. Because even superheroes need their sleep. Goodnight, Captain Cozy.',
];

export default {
  id: 'captain-cozy-and-the-wide-awake-town',
  title: 'Captain Cozy and the Wide-Awake Town',
  mood: 'bedtime',
  genre: 'heroes',
  blurb:
    'The Moon has the hiccups and nobody in Snoozeville can sleep, so {name} puts on a blanket cape and becomes Captain Cozy, the hero with quiet superpowers.',
  lesson: 'Slow breaths can calm a busy body, and being gentle and quiet can be a superpower too.',
  artStyle:
    'Soft, dreamy bedtime picture-book art in gentle watercolor with a hint of comic-book fun: a little hilly town of round houses with glowing windows under a deep indigo sky, a big kind Moon with a sleepy face, a blanket cape and fluffy slippers, lullaby notes drifting like feathers, low contrast, warm amber and silver light, calm and cozy. Dream is a white bunny with long ears and a tiny nightcap. The child wears a soft blanket cape.',
  scenes: [
    'The little town of Snoozeville at night under a big kind Moon humming; puppies, babies and lamps settling down.',
    'The Moon hiccuping, her lullaby notes breaking; wide-awake faces in every window.',
    'Dream the bunny tapping at the child’s window, holding a folded blanket cape.',
    'The child in a blanket cape and fluffy slippers as Captain Cozy; three soft glowing power symbols.',
    'Captain Cozy whispering to a basket of wriggly puppies, who curl up.',
    'The baker in his nightcap breathing slowly with the child and yawning.',
    'The tired Moon close up, hiccuping, with Captain Cozy and Dream floating nearby.',
    'Dream showing how to breathe: smelling a flower, blowing a feather.',
    'The Moon, Dream and the child breathing together, eyes closed; the hiccups fading.',
    'The Moon humming again; lullaby notes drifting down like feathers onto the roofs.',
    'Captain Cozy yawning a huge yawn that spreads across town; every window going dark.',
    'Dream tucking the child into bed; the cape now a soft blanket; the Moon smiling through the window.',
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
      ask: 'How should Captain {name} float over Snoozeville: on a soft, fluffy cloud, or on the back of a sleepy owl?',
      options: [
        {
          icon: '☁️',
          label: 'A fluffy cloud',
          line: 'Captain {name} and Dream climb onto a soft, fluffy cloud and drift slowly over the rooftops.',
        },
        {
          icon: '🦉',
          label: 'A sleepy owl',
          line: 'Captain {name} and Dream climb onto a sleepy owl, who flaps slowly and quietly over the rooftops.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} hum along with the Moon’s lullaby: a soft “la la la”, or a sleepy “mmm mmm”?',
      options: [
        {
          icon: '🎶',
          label: '“La la la”',
          line: '{name} sings along very softly, “La la la, la la la.”',
        },
        {
          icon: '😌',
          label: '“Mmm mmm”',
          line: '{name} hums along very softly, “Mmm mmm, mmm mmm.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
