import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Horace. Porridge. Nap. Puzzle.',
  'KNOCK KNOCK! HELLO!',
  'Boing! Boing! Haaah.',
  'Slurp! Slurp! Haaah.',
  'A cake bear! Haaaah.',
  'Ah… ah… ACHOO!',
  'CLANG! GET WELL!',
  '{name} helps. Shh?',
  'The missing piece!',
  'Quiet. Too quiet.',
  'Knock… knock. Hello?',
  'Boing! Slurp! Happy haaah.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Horace is a big bear. He likes a quiet house. Every day he eats his porridge, takes a nap and does his puzzle.',
  'KNOCK KNOCK KNOCK! “HELLO, HAMISH!” It’s Figgy the mouse. She’s very small and very loud. And she always gets his name wrong!',
  'Boing, boing! Figgy jumps on Horace’s bed. Now it’s a mess. Horace just sighs. Haaah.',
  'Slurp, slurp! Figgy eats Horace’s porridge. Now it’s all gone. Horace just sighs. Haaah.',
  'Horace looks in the mirror. He looks like a birthday cake! He sighs a very, very big sigh. Haaaaaah.',
  'The next day, Figgy comes back. But Horace is in bed. Ah… ah… ACHOO! He has a cold.',
  'Figgy wants to take care of him. But she does it so LOUDLY! CLANG go the pots! She shouts, “GET WELL, GET WELL!” {name} lives next door, and {name} comes to help too.',
  '“Shh, Figgy!” says {name}. But look! Horace is smiling. His ears are stuffed up, so he likes it loud!',
  'But Horace is sad about his puzzle. One piece is gone. {name} looks in Figgy’s pocket. There it is! Figgy gives it back.',
  'Soon Horace feels better, so Figgy goes home. Now the house is quiet. Tick. Tock. It’s too quiet! Horace misses Figgy.',
  'So Horace goes to Figgy’s little door. Knock… knock. “Will you come back tomorrow?” he asks.',
  'Boing! Slurp! Swish! Figgy is back, and the house is a mess. Horace sighs. Haaah. But this time, it’s a happy sigh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Under the Wobbly Pine lives Horace, a big bear who likes things quiet and just so. Porridge at eight. Nap at one. Puzzle at three.',
  'KNOCK KNOCK KNOCK! “HELLO, HAMISH!” It’s Figgy, the smallest mouse in the woods, with the loudest voice. She never gets his name right.',
  'Boing, boing, BOING! Figgy bounces on his neat, flat bed. Horace closes his eyes and sighs. Haaaah.',
  'Slurp, slurp, SLURP! Figgy dives into his porridge, spoon and all. Horace counts to ten and sighs. Haaaah.',
  'Horace looks in the mirror. He looks like a birthday cake. He sighs the longest sigh in the whole forest. Haaaaaaah.',
  'The next day, Figgy knocks. No answer. Then: ah… ah… ah… ACHOO! The door blows open. Horace has a cold.',
  'Figgy takes care of him, very LOUDLY. CLANG go the soup pots! FLUMP go nine blankets! “GET WELL, GET WELL!”',
  '{name} comes from next door to help. “Shh, Figgy!” But look. Horace is smiling. His ears are so stuffy, loud sounds just right.',
  'Then Horace sniffs. “My lighthouse puzzle has a hole.” {name} spots something in Figgy’s pocket: the missing piece! Figgy gives it back.',
  'Soon Horace is well, and Figgy goes home. The cabin is tidy and still. Tick. Tock. It’s much too quiet.',
  'Knock… knock. Horace is at Figgy’s tiny door, holding his spoon. “Will you come for porridge tomorrow?”',
  'Boing! Slurp! Swish! The cabin is a mess again. Horace lies back and sighs. But this time, it’s a happy sigh. Haaaah.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under the Wobbly Pine lives Horace, a big brown bear who likes things just so. Porridge at eight. Nap at one. Puzzle at three. His spoons are lined up by size.',
  'KNOCK KNOCK KNOCK! “HELLO, HAMISH!” It’s Figgy, the smallest mouse in the woods, with the very loudest voice. She does not know how to whisper. She comes every day.',
  'Boing, boing, BOING! Figgy bounces on his neat, flat bed until the pillows fly. Horace closes his eyes, breathes in slowly, and sighs. Haaaah.',
  'Slurp, slurp, SLURP! Figgy dives into his porridge, spoon and all, and comes out wearing it. Horace counts to ten, slowly, and sighs. Haaaah.',
  'Horace looks in the mirror. He looks like a birthday cake. And one piece of his lighthouse puzzle is gone. He sighs the longest sigh in the whole forest. Haaaaaaah.',
  'The next day, Figgy knocks. No answer. Then: ah… ah… ah… ACHOO! The door blows open, and so does Figgy’s hat. Horace is in bed with a big red nose. A cold!',
  'Figgy takes care of him, very LOUDLY. CLANG go the soup pots! FLUMP go nine blankets, all on top of him! “GET WELL, GET WELL, HAMISH!” The windows rattle.',
  '{name} hurries over from next door. “Shh, Figgy!” But then {name} notices Horace smiling under the blankets. His ears are so stuffy that loud sounds just right.',
  'Then Horace sniffles. “I can’t finish my lighthouse puzzle. There’s a hole.” {name} spots a little cardboard corner poking out of Figgy’s pocket. Figgy goes pink. She gives it back.',
  'Soon Horace is well, and Figgy goes home. The cabin is tidy. The spoons are in a row. Tick. Tock. Tick. Tock. It’s quiet. It’s much, much too quiet.',
  'Knock… knock. Horace is standing at Figgy’s tiny door, holding his biggest spoon. He clears his throat. “Will you… come for porridge tomorrow? At eight?”',
  'Boing! Slurp! Swish! The cabin is a mess again, and the spoons are everywhere. Horace lies back on his lumpy bed and sighs. But this time, it’s a happy sigh. Haaaah.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Under the Wobbly Pine lives Horace, a big brown bear who likes things just so. Porridge at eight. Nap at one. Puzzle at three. His spoons are lined up by size, smallest to biggest.',
  'KNOCK KNOCK KNOCK! “HELLO, HAMISH!” It’s Figgy, the smallest mouse in the woods, with the very loudest voice. Figgy does not know how to whisper. And she comes every single day.',
  'Boing, boing, BOING! Figgy bounces on his neat, flat bed until the pillows fly and the quilt lands on the lamp. Horace closes his eyes, breathes in slowly, and sighs. Haaaah.',
  'Slurp, slurp, SLURP! Figgy dives into his porridge, spoon and all, and comes out wearing it like a hat. Horace counts to ten, very slowly, and sighs. Haaaah.',
  'Horace looks in the mirror. He looks like a birthday cake. And one piece of his thousand-piece lighthouse puzzle is gone, right from the top. He sighs the longest sigh in the whole forest. Haaaaaaah.',
  'The next day, Figgy knocks. No answer. Then: ah… ah… ah… ACHOO! The door blows open, and so does Figgy’s hat. Horace is in bed with a big red nose and a teeny voice. A cold!',
  'Figgy takes care of him, very LOUDLY. CLANG go the soup pots! FLUMP go nine blankets, all on top of him! “GET WELL, GET WELL, HAMISH!” The windows rattle and a woodpecker leaves.',
  '{name} hurries over from next door. “Shh, Figgy, shh!” But then {name} notices something. Horace is smiling under the blankets. His ears are so stuffy, Figgy’s loud voice sounds just right.',
  'Then Horace sniffles. “I can’t even finish my lighthouse puzzle. There’s a hole at the top.” {name} spots a little cardboard corner poking out of Figgy’s pocket. Figgy goes pink to the ears. She gives it back.',
  'Soon Horace is well, and Figgy goes home. The cabin is tidy. The spoons are back in a row. Tick. Tock. Tick. Tock. It’s quiet. It’s much, much, MUCH too quiet. Horace can’t nap.',
  'Knock… knock. Horace is standing at Figgy’s tiny door, holding his biggest spoon. He clears his throat. Twice. “Will you… come for porridge tomorrow? At eight? Or nine. Whenever.”',
  'Boing! Slurp! Swish! The cabin is a mess again, and the spoons are everywhere. Horace lies back on his lumpy, bumpy bed and sighs. But this time, it’s a happy sigh. Haaaah.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Under the Wobbly Pine lives Horace, a big brown bear who likes things just so. Porridge at eight o’clock. Nap at one o’clock. Puzzle at three o’clock. His spoons are lined up by size, smallest to biggest, every one polished.',
  'KNOCK KNOCK KNOCK! “HELLO, HAMISH!” It’s Figgy, the smallest mouse in the woods, with the very loudest voice. Figgy does not know how to whisper. She has tried. And she comes to visit every single day.',
  'Boing, boing, BOING! Figgy bounces on his neat, flat bed until the pillows fly, the quilt lands on the lamp and a sock ends up in the teapot. Horace closes his eyes, breathes in slowly, and sighs. Haaaah.',
  'Slurp, slurp, SLURP! Figgy dives into his porridge, spoon and all, and comes out wearing it like a hat. “NEEDS HONEY!” she announces. Horace counts to ten, very slowly, and sighs. Haaaah.',
  'Horace looks in the mirror. He looks like a birthday cake. And one piece of his thousand-piece lighthouse puzzle is gone, right from the very top. Horace sighs the longest sigh ever heard in the whole forest. Haaaaaaah.',
  'The next day, Figgy knocks. No answer. Then: ah… ah… ah… ACHOO! The door blows open, and so does Figgy’s hat. Horace is tucked in bed with a big red nose and a tiny, croaky voice. A cold!',
  'Figgy takes care of him, very LOUDLY. CLANG go the soup pots! FLUMP go nine blankets, all on top of him! “GET WELL, GET WELL SOON, HAMISH!” The windows rattle. A woodpecker packs a bag and leaves.',
  '{name} hurries over from next door. “Shh, Figgy, shh!” But then {name} notices something. Horace is smiling under the blankets. His ears are so stuffy from the cold that Figgy’s loud voice sounds just right. Cozy, even.',
  'Then Horace sniffles. “I can’t even finish my lighthouse puzzle. There’s a hole right at the top.” {name} spots a little cardboard corner poking out of Figgy’s pocket. Figgy goes pink to the tips of her ears. She gives it back.',
  'Soon Horace is well again, and Figgy goes home. The cabin is tidy. The spoons are back in their row. Tick. Tock. Tick. Tock. It’s quiet. It’s much, much, MUCH too quiet. For the first time ever, Horace can’t nap.',
  'Knock… knock. Horace is standing at Figgy’s tiny front door, holding his biggest spoon. He clears his throat. Twice. Three times. “Will you… come for porridge tomorrow? At eight? Or nine. Or whenever you like, really.”',
  'Boing! Slurp! Swish! The cabin is a mess again, and the spoons are everywhere, even in the plant pot. Horace lies back on his lumpy, bumpy bed and sighs. But this time, it’s a happy sigh. The happiest one yet. Haaaah.',
];

export default {
  id: 'cheeky-mouse-and-patient-bear',
  title: 'The Cheeky Mouse and the Patient Bear',
  mood: 'daytime',
  genre: 'funny',
  voice: 'mischief',
  touches: ['cheeky-and-patient'],
  blurb:
    'Figgy the mouse is small, loud and visits every day. Horace the bear likes things just so. When Horace catches a cold, {name} helps Figgy take care of him, very LOUDLY.',
  lesson: 'The friends who make a mess of our day can also make it full.',
  artStyle:
    'Warm, bouncy picture-book art in thick gouache with loose, lively brushwork and a bright folk palette (pine green, berry red, butter yellow, cornflower blue): a snug log cabin under a tall leaning pine, a neat kitchen with spoons hung in a row by size, a patchwork quilt, a big bowl of porridge, a half-finished lighthouse jigsaw on the table. Horace is a huge, round, soft brown bear with small spectacles, a knitted cardigan and very expressive sighing eyebrows; Figgy is a tiny gray mouse in a red bobble hat with a paintbrush tail-flick and a huge open-mouthed shout. Sound words are painted big and wobbly across the pages. Slapstick, warm and gentle, nothing mean.',
  scenes: [
    'A tidy log cabin under a leaning pine; Horace lining up spoons by size.',
    'Tiny Figgy shouting HELLO at the cabin door, knock marks flying.',
    'Figgy bouncing on the bed; pillows flying; Horace sighing.',
    'Figgy diving into the porridge bowl, wearing it like a hat.',
    'Horace in the mirror painted like a birthday cake; a hole in his lighthouse puzzle.',
    'The cabin door blown open by an enormous ACHOO.',
    'Figgy banging pots and piling nine blankets on Horace.',
    'The child arriving from next door; Horace smiling under the blankets.',
    'The child spotting a puzzle piece in Figgy’s pocket; Figgy pink-eared.',
    'Horace alone in a too-tidy, too-quiet cabin, a clock ticking.',
    'Horace at Figgy’s tiny door, holding a big spoon.',
    'A messy, happy cabin; Horace lying back with a contented sigh.',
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
      ask: 'Figgy grabs a paintbrush. What should she paint on Horace, {name}: stripes, or polka dots?',
      options: [
        {
          icon: '🦓',
          label: 'Stripes',
          line: 'Swish, swish! Figgy paints pink stripes all over Horace.',
        },
        {
          icon: '🔴',
          label: 'Polka dots',
          line: 'Dab, dab! Figgy paints pink polka dots all over Horace.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} bring for Horace’s cold: honey tea, or a giant hanky?',
      options: [
        {
          icon: '🍯',
          label: 'Honey tea',
          line: '{name} carries over honey tea in the biggest mug there is.',
        },
        {
          icon: '🤧',
          label: 'A giant hanky',
          line: '{name} carries over a hanky as big as a tablecloth.',
        },
      ],
    },
  ],
} satisfies StarterStory;
