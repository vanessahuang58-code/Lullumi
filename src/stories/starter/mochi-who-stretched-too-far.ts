import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'THUMP! “Yoisho!”',
  'Puni pops up!',
  'WOOF! Sproing!',
  'Stretchy-wetchy!',
  'Zibble, zabble, BONG!',
  'Stretched everywhere!',
  '“Oh, floomp.”',
  '{name} sees wet hands.',
  'Unstick, unstick!',
  'Roll, roll, round!',
  'An orange hat!',
  '“…yoisho.” Shh!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is in Japan. It’s New Year’s Day! Grandpa Tetsu hits warm rice with a big hammer. THUMP! That makes it soft and stretchy. It’s called mochi. “Yoisho!” he shouts. That means “Heave ho!”',
  'Up pops a little mochi! Her name is Puni. She wants to see everything! “What’s over THERE?” she says. Stre-e-etch!',
  '“Yoisho!” shouts Grandpa. WOOF! says Kuro the dog. Puni jumps, and she sticks to the roof. She’s very sticky! And she stretches some more!',
  'She stretches over the gate. She stretches across the street. She sticks to a window! Stretchy-wetchy!',
  'She goes past a big bell. BONG! She goes over a little red bridge. She gets longer and longer and longer!',
  'Now Puni goes across the whole village, like a long white string! She’s stuck to the roof, the gate, the bell and the bridge.',
  '“Oh no,” says Puni. She’s very thin now. “I stretched too far. I’m stuck, and I can’t get back!”',
  '{name} looks at Auntie Hana. She makes mochi all day, and it never sticks to her. Why? Because her hands are wet! Mochi doesn’t stick to wet hands!',
  '{name}’s hands are wet now. {name} walks along the street and picks Puni up, bit by bit. Puni doesn’t stick!',
  'Then {name} rolls her up into a ball. Roll, roll, roll! Puni is small and round again. She’s so happy!',
  'Grandpa makes a New Year’s treat with two big mochi. Puni sits on the top. She has a little orange for a hat!',
  'Now Grandpa whispers it. “…yoisho.” So Kuro can sleep. “What’s over there?” says Puni. But this time, she just looks. She doesn’t stretch!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In a snowy village in Japan, it’s New Year’s morning. THUMP! Grandpa Tetsu pounds hot rice with a big wooden mallet until it’s stretchy mochi. “YOISHO!” he shouts, much too loudly, every single time.',
  'Auntie Hana turns the dough with wet hands. Up pops a soft, white mochi named Puni. “Ooh! What’s over THERE?” Stre-e-e-etch!',
  '“YOISHO!” WOOF! Kuro the dog wakes up. Sproing! Puni jumps and stretches up to the persimmons hanging under the roof.',
  'Stretchy-wetchy, slippy-sloppy, over the gate with the pine and the bamboo, across the lane, stuck to the neighbor’s window!',
  '“YOISHO!” WOOF! Zibble, zabble, past the shrine and its big bell, BONG! Over the little red bridge goes Puni, stre-e-etching!',
  'Now Puni is stretched across the whole village, roof to gate to bridge to tree, like a long white washing line. Kids slide under her!',
  '“Oh, floomp,” says Puni, very thin. “I stretched to see too much. Now I can’t get back. I’m all stretchy and no Puni!”',
  'Then {name} notices Auntie Hana, flicking water off her hands at everybody. Of course! Mochi never sticks to wet hands!',
  'With dripping hands, {name} walks along the stretch, gently unsticking Puni from the tree, the bridge, the bell and the gate.',
  'Then {name} rolls her between two wet palms. Roll, roll, roll! Soon Puni is round and soft and happy again. Boing!',
  'Grandpa Tetsu sets out the New Year mochi: two round cakes stacked up, with a little orange on top. Puni goes on top, the orange as her hat.',
  'Now Grandpa whispers his “…yoisho.” Kuro snores. And Puni says, “What’s over there?” But this time, she only peeks. She doesn’t stretch at all.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In a snowy village, it’s New Year’s morning, and everyone is making mochi. THUMP goes the big wooden mallet into the bowl! “YOISHO!” shouts Grandpa Tetsu, much too loudly, every single time.',
  'Between thumps, Auntie Hana turns the sticky rice dough with quick, wet hands. Up pops a soft, white, squishy mochi named Puni. “Ooh! What’s over THERE?” she squeaks. Stre-e-e-etch!',
  '“YOISHO!” WOOF! Kuro the dog wakes up with a jump. Sproing! Puni jumps too, and stretches all the way up to the orange persimmons drying under the roof. Puni-on-a-persimmon!',
  'Stretchy-wetchy, slippy-sloppy, flippy-floppy, sticky-wicky! Over the gate with the New Year pine and bamboo, across the snowy lane, and plop, stuck to the neighbor’s window!',
  '“YOISHO!” WOOF! Zibble, zabble, zoop! Past the shrine and its big rope bell, BONG! Over the little red bridge goes Puni, stre-e-etching thinner and thinner and thinner.',
  'Now Puni is stretched across the whole village: roof, gate, window, bell, bridge and tree, like a long white washing line. The kids slide under her on their sleds. Wheee!',
  '“Oh, floomp,” says Puni, as thin as a noodle. “I wanted to see everything, so I stretched to everything. Now I can’t get back. I’m all stretchy and no Puni!”',
  'Then {name} notices Auntie Hana, flicking water off her hands at everybody, the way she always does. Splish! Of course! Mochi never sticks to wet hands. That’s Auntie Hana’s secret!',
  'With dripping hands, {name} walks along the stretch, gently unsticking Puni: from the tree, from the bridge, from the bell, from the window, from the gate, from the roof.',
  'Then {name} rolls her between two wet palms. Roll, roll, roll, round and round! Soon Puni is plump and soft and happy again, as round as the moon. Boing, boing!',
  'Grandpa Tetsu sets out the New Year mochi, two round rice cakes stacked up like a snowman, with a little orange on top. Puni goes on the very top, wearing the orange as her hat.',
  'Now Grandpa whispers his “…yoisho.” Kuro snores in the snow. And Puni says, “What’s over there?” But this time, she only peeks, with just a tiny, teeny stre-tch.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In a snowy village, it’s New Year’s morning, and everyone is making mochi together in the yard. THUMP goes the big wooden mallet into the stone bowl! “YOISHO!” shouts Grandpa Tetsu, much too loudly, every single time.',
  'Between thumps, Auntie Hana turns the sticky rice dough with quick, wet hands, quick as a hiccup. Up pops a soft, white, squishy mochi named Puni. “Ooh! What’s over THERE?” she squeaks. Stre-e-e-etch!',
  '“YOISHO!” WOOF! Kuro the dog wakes up with a jump. Sproing! Puni jumps too, and stretches all the way up to the orange persimmons drying on strings under the roof. Puni-on-a-persimmon, wibble-wobble-woo!',
  'Stretchy-wetchy, slippy-sloppy, flippy-floppy, sticky-wicky! Over the gate with the New Year pine and bamboo, across the snowy lane, and plop, stuck to the neighbor’s window. The neighbor waves.',
  '“YOISHO!” WOOF! Zibble, zabble, zoop! Past the shrine and its big rope bell, BONG! Over the little red bridge goes Puni, stre-e-etching thinner and thinner and thinner and thinner.',
  'Now Puni is stretched across the whole village: roof, gate, window, bell, bridge and tree, like a long white washing line. The kids slide under her on their sleds. Wheee! A crow sits on her. Hmph.',
  '“Oh, floomp,” says Puni, as thin as a noodle and as sad as a sock. “I wanted to see everything, so I stretched to everything. Now I can’t get back. I’m all stretchy and no Puni!”',
  'Then {name} notices Auntie Hana, flicking water off her hands at everybody, the way she always does. Splish! Splash! Of course! Mochi never sticks to wet hands. That’s Auntie Hana’s secret, and everybody’s damp sleeve!',
  'With dripping hands, {name} walks along the stretch, gently unsticking Puni: from the tree, from the bridge, from the bell, from the window, from the gate, from the roof. Unstick, unstick, unstick!',
  'Then {name} rolls her between two wet palms. Roll, roll, roll, round and round and round! Soon Puni is plump and soft and happy again, as round as the moon and twice as bouncy. Boing, boing, boing!',
  'Grandpa Tetsu sets out the New Year mochi, two round rice cakes stacked up like a little snowman, with a small orange on top, the way families do for New Year. Puni goes on the very top, wearing the orange as her hat.',
  'Now Grandpa whispers his “…yoisho,” very politely. Kuro snores in the snow. And Puni says, “What’s over there?” But this time, she only peeks, with just a tiny, teeny, itty-bitty stre-tch.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In a snowy village in Japan, it’s New Year’s morning, and everyone is making mochi together in the yard, the old way. THUMP goes the big wooden mallet into the stone bowl! “YOISHO!” shouts Grandpa Tetsu, much too loudly, every single time, so loudly that the icicles wobble.',
  'Between thumps, Auntie Hana turns the steaming, sticky rice dough with quick, wet hands, quick as a hiccup, so the mallet never catches her. Up pops a soft, white, squishy mochi named Puni. “Ooh! What’s over THERE?” she squeaks. Stre-e-e-etch!',
  '“YOISHO!” WOOF! Kuro the dog wakes up with a jump. Sproing! Puni jumps too, and stretches all the way up to the orange persimmons drying on strings under the roof. Puni-on-a-persimmon, wibble-wobble-woo! “What’s over THERE?”',
  'Stretchy-wetchy, slippy-sloppy, flippy-floppy, sticky-wicky! Over the gate with the New Year pine and bamboo, across the snowy lane, past a boy with a kite, and plop, stuck to the neighbor’s window. The neighbor waves. Puni waves back with her middle.',
  '“YOISHO!” WOOF! Zibble, zabble, zoop! Past the shrine, where people ring the big rope bell for a happy new year, BONG! Over the little red bridge goes Puni, stre-e-etching thinner and thinner and thinner and thinner and thinner.',
  'Now Puni is stretched across the whole village: roof, gate, window, bell, bridge and tree, like a long white washing line with nothing on it. The kids slide under her on their sleds. Wheee! A crow sits on her and refuses to move. Hmph.',
  '“Oh, floomp,” says Puni, as thin as a noodle and as sad as a sock with no partner. “I wanted to see everything, so I stretched to everything. Now I can’t get back. I’m all stretchy and no Puni! What’s over there? ME, that’s what!”',
  'Then {name} notices Auntie Hana, flicking water off her hands at everybody, the way she always does, whether they like it or not. Splish! Splash! Of course! Mochi never sticks to wet hands. That’s Auntie Hana’s secret, and the reason for everybody’s damp sleeve!',
  'With dripping hands, {name} walks along the stretch, gently unsticking Puni: from the tree, from the bridge, from the bell, from the window, from the gate, from the persimmons, from the roof. Unstick, unstick, unstick! The crow finally flaps off.',
  'Then {name} rolls her between two wet palms. Roll, roll, roll, round and round and round! Soon Puni is plump and soft and happy again, as round as the moon and twice as bouncy. Boing, boing, boing! “Floomp-tastic,” sighs Puni.',
  'Grandpa Tetsu sets out the New Year mochi, two round rice cakes stacked up like a little snowman, with a small orange on top, the way families in Japan do to welcome the new year. Puni goes on the very top, wearing the orange as her hat.',
  'Now Grandpa whispers his “…yoisho,” very, very politely. Kuro snores in the snow. And Puni says, “What’s over there?” But this time, she only peeks, with just a tiny, teeny, itty-bitty, hardly-a-smidge stre-tch.',
];

export default {
  id: 'mochi-who-stretched-too-far',
  title: 'The Mochi Who Stretched Too Far',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'nonsense-bounce',
  touches: ['silly-food', 'pile-up'],
  blurb:
    'At a New Year mochi-pounding in a snowy Japanese village, Puni the mochi wants to see what’s over THERE, and every “Yoisho!” makes her stretch farther, until she’s stuck across the whole village. {name} remembers a wet-hands secret to bring her back round.',
  lesson: 'You don’t have to stretch to everything at once; sometimes peeking is plenty.',
  artStyle:
    'Bouncy, rubbery cartoon line art over soft printed textures, like a playful woodblock print, in snow white, persimmon orange, pine green, shrine red and ink blue: a snowy village of dark-wood houses with persimmons drying on strings under the eaves, a yard with a big stone bowl and a wooden mallet, a gate with New Year pine and bamboo, a small shrine with a rope bell, a little red bridge over a frozen stream. Puni is a soft round white mochi with pink cheeks and a stretchy, noodly body that loops across the pictures. Grandpa Tetsu is wiry in a quilted jacket and headband; Auntie Hana always has drops flying off her hands; Kuro is a sleepy black dog. Silly, springy and warm, nothing scary.',
  scenes: [
    'A snowy yard; Grandpa Tetsu swinging the mallet, Auntie Hana turning the dough.',
    'Puni popping up from the bowl, stretching to look.',
    'Kuro barking; Puni stretched up to the persimmons under the roof.',
    'Puni stretched over the pine-and-bamboo gate and stuck to a window.',
    'Puni stretching past the shrine bell and over the red bridge.',
    'Puni strung across the whole village; kids sledding underneath, a crow on top.',
    'Puni thin as a noodle, looking sad.',
    '{name} watching Auntie Hana flick water off her hands.',
    '{name} with wet hands unsticking Puni from the bridge.',
    '{name} rolling Puni round between wet palms.',
    'Puni on top of the stacked New Year rice cakes with an orange hat.',
    'Grandpa whispering, Kuro snoring, Puni peeking with a tiny stretch.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'How should {name} cheer for Grandpa Tetsu?',
      options: [
        {
          icon: '👏',
          label: 'Clap along',
          line: '{name} claps along with every THUMP!',
        },
        {
          icon: '📣',
          label: 'Shout “Yoisho!”',
          line: '“Yoisho!” shouts {name}, almost as loudly as Grandpa.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} get wet hands?',
      options: [
        {
          icon: '🪣',
          label: 'Dip in the bucket',
          line: '{name} dips both hands in the cold water bucket. Brrr!',
        },
        {
          icon: '💦',
          label: 'Ask for a splash',
          line: 'Auntie Hana happily splashes {name}’s hands. Splish!',
        },
      ],
    },
  ],
} satisfies StarterStory;
