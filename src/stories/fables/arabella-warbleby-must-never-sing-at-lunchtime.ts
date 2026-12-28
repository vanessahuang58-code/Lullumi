import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Nightingales sing, {name}!',
  'Up goes her song!',
  'Never by day. NEVER!',
  'Hello, Dashel bat!',
  'Oops! Petals fly.',
  'A song at NOON? Uh-oh!',
  'Swish! Caught!',
  'Now? NEVER by day.',
  '“Bit late,” says Dashel.',
  'Oh. Bother.',
  '{name} spots one cup.',
  'Sing by day? Yes!',
  'Rattle! Fluff!',
  'A goose tear. Plop.',
  'Click! Door open.',
  'Out! And back.',
  'Be careful first!',
  'Noon song, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, do you know what a nightingale is? It’s a little bird that sings very pretty songs. There are some rules about nightingales!',
  'Rule one. Nightingales love to sing! This is Arabella. She sings every night. Her song goes up and up, like a little kite!',
  'Rule two. This is the biggest rule! A nightingale must NEVER sing in the daytime. Never!',
  'Here comes Dashel the bat. He brings the mail at night. Arabella is in a cage, and he hangs on it. “Why can’t you sing in the daytime?” he asks. Oops! His letters fall out!',
  '“I’ll tell you,” says Arabella. “I write my rules on flower petals, so I won’t forget. One day, the wind blew them all away. So I did forget!”',
  '“I sang in the daytime! The Duchess was having a party. She’s a fancy, grumpy goose. She heard my song.”',
  '“She wanted to keep me and my song. Swish! She caught me in a net. Then she put me in this gold cage.”',
  '“So now I never, ever sing in the daytime,” says Arabella. “If I do, someone could catch me!”',
  '“But she caught you already!” says Dashel. “It’s too late now. You have to be careful BEFORE you get caught.”',
  'Arabella looks at her cage. It’s true! She’s already in it. “Oh,” she says. “Oh, bother.” Then a bell rings in the Duchess’s big hall. It’s lunchtime!',
  '{name} looks in the window of the hall. The Duchess is eating her lunch. She’s all alone. There’s just one cup on the table.',
  '“I think she’s lonely,” says {name}. “Maybe that’s why she wanted your song.” So Arabella breaks the rule. She sings in the daytime!',
  'It’s a big, loud, happy song! The cups shake. The cake wobbles. The Duchess stops eating, and she listens.',
  'The Duchess starts to cry. “It’s so pretty,” she says. “Nobody ever sings to me.”',
  '{name} has an idea. “You don’t need a cage. Arabella could come and visit you every day!” The Duchess thinks about it. Click! She opens the cage door.',
  'Arabella flies out into the sun. She’s free! Then she comes back. She sits right on the Duchess’s head!',
  'Arabella writes a new rule on a petal. “Be careful BEFORE!” “That’s a better rule,” says Dashel.',
  'Now Arabella comes every day at lunch. She sings for the Duchess, and {name} sings too. Nobody is lonely now!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about nightingales. {name} should listen closely, because there will be rules.',
  'Rule one: nightingales love to sing. Arabella Warbleby warms up every evening. Her song goes up and up, like a silver kite. The moths clap their tiny wings.',
  'Rule two, the biggest rule: a nightingale must NEVER sing in the daytime. Never, ever. Not even a hum.',
  'Here comes Dashel Dangleworth, the bat who brings the post at night. He hangs upside down on Arabella’s golden cage. “Why only at night?” he asks, and his letters tumble out.',
  'Arabella sighs. “I write my rules on rose petals, so I won’t forget them. One windy noon, they all blew away. Even the NEVER one.”',
  '“So I sang at noon, right over Duchess Grumbleberry’s garden party. Every teacup rattled. Every guest went ‘Ooh!’”',
  '“The Duchess is a grumpy goose in pearls. She wanted my song all to herself. Swish! went her butterfly net, and I ended up in this golden cage.”',
  '“So now,” says Arabella, “I NEVER sing in the daytime. Not one note. Just in case.”',
  'Dashel blinks upside down. “But you’re already in a cage! You should have been careful BEFORE you got caught. It’s a bit late after.”',
  'Arabella looks at the bars. She looks at her petals. “Oh,” she says. “Oh, bother.” Ding-dong! The lunch bell rings in the Duchess’s great hall.',
  '{name} peeks through the window. The Duchess is eating lunch alone in a huge hall, with just one teacup.',
  '“Why does the Duchess want a song so much?” asks {name}. Arabella looks at that one lonely teacup. Then she breaks the rule. She sings!',
  'In the daytime! The teacups rattle. The cake wobbles. The Duchess’s feathers fluff up like a pillow.',
  'The Duchess cries one big goose tear. “Nobody has ever sung to me at lunchtime,” she sniffs. “I always eat all by myself.”',
  '“You don’t need a cage,” says {name}. “Arabella could just visit you, every day at noon.” The Duchess thinks. Then, click! The cage door opens.',
  'Arabella flies out into the sunshine, free at last. Then she turns around, flies back and lands right on the Duchess’s head.',
  'She writes a brand-new petal: “Be careful BEFORE.” Dashel nods upside down. “Better,” he says.',
  'So now you know everything about nightingales. They sing at night. And at noon, for a goose who isn’t lonely anymore. {name} sings too.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about nightingales. {name} should listen very closely, because there are rules, and nightingales take their rules very, very seriously.',
  'Rule one: nightingales love to sing. Arabella Warbleby, a small brown bird with a pink ribbon at her throat, warms up every evening. Her song goes up and up, like a silver kite. The moths clap their dusty wings.',
  'Rule two, the biggest rule of all: a nightingale must NEVER sing in the daytime. Never, ever. Not a tweet, not a hum, not even a little whistle in the bath.',
  'Here comes Dashel Dangleworth, the night postbat, with a satchel full of moth mail. He hangs upside down on Arabella’s golden cage, and three letters fall out. “Why do you only sing at night?”',
  'Arabella sighs. She writes all her rules on rose petals and keeps them on a string. One windy noon, the whole string blew away. Even the NEVER petal.',
  'So, without her rule, she sang at noon, right over Duchess Grumbleberry’s garden party at Quincewood Hall. Every teacup rattled. Every guest went “Ooooh!”',
  'The Duchess is a grumpy old goose in pearls who never smiles. She grabbed her butterfly net. Swish! And Arabella ended up in a golden cage on the windowsill.',
  '“So now,” says Arabella, fluffing her ribbon, “I NEVER sing in the daytime. Not one single note. Just in case somebody catches me.”',
  'Dashel blinks, upside down. “Hmm. Bit late for that, isn’t it? You’re already caught. You should have been careful BEFORE it happened, not after.”',
  'Arabella looks at the golden bars. She looks at her petals. “Oh,” she says in a very small voice. “Oh, bother. You’re right.”',
  '{name} peeks in through the window. The Duchess is eating lunch all alone at a table for twenty, with one teacup and one sad little sandwich.',
  '“Why does the Duchess want a song so much?” asks {name}. Arabella looks at the lonely goose. Then she takes a breath and breaks the biggest rule. She sings!',
  'In the daytime! The teacups rattle. The jelly wobbles. The Duchess’s feathers fluff up like a pillow, and the corner of her beak goes… up?',
  'The Duchess cries one big, round goose tear. It plops into her tea. “Nobody has ever sung to me at lunchtime,” she sniffs. “Nobody visits at all.”',
  '“Could Arabella visit you instead, every day at noon?” asks {name}. The Duchess thinks for a long, grumpy moment. Then, click! She opens the cage door.',
  'Arabella flies out into the sunshine, round the chimneys and over the roses. Then she flies back and lands right on top of the Duchess’s head.',
  'She writes a brand-new petal and ties it on extra tight: “Be careful BEFORE.” Dashel nods, upside down, and two more letters fall out. “Better,” he says.',
  'So now you know everything about nightingales. They sing at night. And at noon, at Quincewood Hall, for a goose who hums along badly. And for {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about nightingales. {name} should listen very closely, because there are rules, and nightingales take their rules very, very seriously. More seriously than bedtimes. More seriously than pudding.',
  'Rule one: nightingales love to sing. Arabella Warbleby, a small brown bird with a pink ribbon tied at her throat, warms up every single evening. Her song goes up and up, like a silver kite. The moths clap their dusty little wings.',
  'Rule two, the biggest rule of all: a nightingale must NEVER sing in the daytime. Never, ever, ever. Not a tweet, not a hum, not even a tiny little whistle in the bath with the door shut.',
  'Here comes Dashel Dangleworth, the night postbat, with a satchel full of moth mail. He hangs upside down on Arabella’s golden cage, and three letters fall out of his satchel. “So why do you only sing at night?”',
  'Arabella sighs. She writes all her rules on rose petals and keeps them on a string, like bunting. But one windy noon, the whole string blew away over the hedge. Even the NEVER petal.',
  'So, without her rule, she forgot, and sang at noon, right over Duchess Grumbleberry’s garden party at Quincewood Hall. Every teacup rattled. Every guest went “Ooooh!” and dropped a scone.',
  'The Duchess is a grumpy old goose in pearls who has never smiled, not even once. She grabbed her butterfly net. Swish! And Arabella ended up in a golden cage on the windowsill.',
  '“So now,” says Arabella, fluffing her ribbon, “I NEVER sing in the daytime. Not one single note. I am being extremely careful, just in case somebody catches me.”',
  'Dashel blinks, upside down. “Hmm. Bit late for that, isn’t it? You’re already caught. The time to be careful was BEFORE it happened. Being careful now is like shutting the gate after the cows have gone.”',
  'Arabella looks at the golden bars. She looks at her petals. Then she looks at the bars again. “Oh,” she says in a very small voice. “Oh, bother. You’re completely right.”',
  '{name} peeks in through the tall window. The Duchess is eating lunch all alone at a long table for twenty, with one teacup, one sad little sandwich, and nobody to pass the salt.',
  '“Why does the Duchess want a song so much?” asks {name}. Arabella looks at the lonely goose for a long time. Then she takes a deep breath and breaks the biggest rule of all. She sings!',
  'In the daytime! The teacups rattle. The jelly wobbles. The Duchess’s feathers fluff up like a pillow, and the corner of her grumpy orange beak goes… up? Is that a smile? It is a small one.',
  'The Duchess cries one big, round goose tear. It plops into her tea. “Nobody has ever sung to me at lunchtime,” she sniffs. “Nobody ever visits Quincewood Hall at all.”',
  '“Could Arabella just visit you instead, every day at noon?” asks {name}. The Duchess thinks for a long, grumpy moment, tapping her pearls. Then, click! She opens the little golden door.',
  'Arabella flies out into the sunshine, round the chimneys, over the roses and twice round the pond. Then she flies back and lands right on top of the Duchess’s head, like a small brown hat.',
  'She writes a brand-new petal and ties it on extra, extra tight: “Be careful BEFORE.” Dashel nods, upside down, and two more letters fall out of his satchel. “Better,” he says. “Much better.”',
  'So now you know everything about nightingales. They sing at night. And at noon, at Quincewood Hall, for a goose who hums along very badly and smiles a lot more. And for {name}, of course.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is everything you need to know about nightingales. {name} should listen very closely, because there are rules, and nightingales take their rules very, very seriously. More seriously than bedtimes. More seriously than pudding. Possibly more seriously than anybody.',
  'Rule one: nightingales love to sing. Arabella Warbleby, a small brown bird with a pink ribbon tied at her throat, warms up every single evening on the garden wall. Her song goes up and up, like a silver kite. The moths gather round and clap their dusty little wings.',
  'Rule two, the biggest rule of all: a nightingale must NEVER sing in the daytime. Never, ever, ever. Not a tweet, not a hum, not even a tiny little whistle in the bath with the door shut tight.',
  'Here comes Dashel Dangleworth, the night postbat, with a satchel full of moth mail. He hangs upside down on Arabella’s golden cage, as he always does, and three letters fall out of his satchel, as they always do. “So why do you only sing at night?”',
  'Arabella sighs a long, musical sigh. She writes all her rules on rose petals and keeps them strung together like bunting. But one blustery noon, the whole string blew away over the hedge and into the next county. Even the NEVER petal.',
  'So, without her rule to remind her, she forgot, and sang at noon, right over Duchess Grumbleberry’s garden party at Quincewood Hall. Every teacup rattled. Every guest went “Ooooh!” and dropped a scone into the lemonade.',
  'The Duchess is a grumpy old goose in three strings of pearls, and nobody has ever seen her smile, not even once. She grabbed her butterfly net. Swish! And Arabella ended up in a golden cage on the windowsill.',
  '“So now,” says Arabella, fluffing her ribbon importantly, “I NEVER sing in the daytime. Not one single note. I am being extremely careful, all day long, just in case somebody comes along and catches me.”',
  'Dashel blinks, upside down. “Hmm. Bit late for that, isn’t it? You’re already caught. The time to be careful was BEFORE it happened. Being careful now is like shutting the gate after the cows have all wandered off to the seaside.”',
  'Arabella looks at the golden bars. She looks at her petals. Then she looks at the bars again, just to be sure. “Oh,” she says in a very small voice. “Oh, bother. You’re completely, annoyingly right.”',
  '{name} peeks in through the tall window. The Duchess is eating lunch all alone at a long table set for twenty, with one teacup, one sad little cucumber sandwich, and nobody at all to pass the salt.',
  '“Why does the Duchess want a song so much?” asks {name}. Arabella looks at the lonely goose for a long, long time. Then she takes a deep breath, puffs out her little chest, and breaks the biggest rule of all. She sings!',
  'In the daytime! The teacups rattle. The jelly wobbles. The chandelier tinkles along. The Duchess’s feathers fluff up like a pillow, and the corner of her grumpy orange beak goes… up? Is that a smile? It is. A small one, but a real one.',
  'The Duchess cries one big, round goose tear. It plops straight into her tea. “Nobody has ever sung to me at lunchtime,” she sniffs. “Nobody ever visits Quincewood Hall at all. I thought if I kept a song, I would not be lonely.”',
  '“Could Arabella just visit you instead, every day at noon?” asks {name}. The Duchess thinks for a long, grumpy moment, tapping her pearls with one wing. Then, click! She opens the little golden door herself.',
  'Arabella flies out into the sunshine, round the chimneys, over the roses and twice round the duck pond for good measure. Then she flies straight back and lands right on top of the Duchess’s head, like a small, cheerful brown hat.',
  'She writes a brand-new petal and ties it onto her string extra, extra tight: “Be careful BEFORE.” Dashel nods approvingly, upside down, and two more letters fall out of his satchel. “Better,” he says. “Much better.”',
  'So now you know everything about nightingales. They sing at night. And at noon, at Quincewood Hall, for a goose who hums along very badly and smiles a great deal more than she used to. And for {name}, of course.',
];

export default {
  id: 'arabella-warbleby-must-never-sing-at-lunchtime',
  title: 'Arabella Warbleby Must Never Sing at Lunchtime',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'silly-rules',
  touches: ['grumpy-heart', 'kind-heroes'],
  source: {
    tale: 'The Nightingale and the Bat',
    origin: 'Aesopic tradition',
  },
  blurb:
    'Rule number one: nightingales love to sing. Rule number two: they must NEVER sing in the daytime. Guess what happens? A blunt postbat, a lonely goose in pearls and {name} bend the rules at lunchtime.',
  lesson: 'Be careful before trouble comes, because being careful afterwards is too late.',
  artStyle:
    'Elegant ink-and-wash with soft gouache, like a gently comic book of rules: each rule appears in curly hand-lettering on a rose petal floating across the page. Palette of rose pink, cream, moss green and a deep twilight blue for night pages, with bright buttery sunlight for noon. Arabella Warbleby is a small, round brown nightingale with a pale chest and a pink satin ribbon tied in a bow at her throat; her rules are written on rose petals strung like bunting. Dashel Dangleworth is a small fruit bat with ginger fur, big round ears and a scuffed blue postbag that always spills letters when he hangs upside down. Duchess Grumbleberry is a large, stately white goose with an orange beak, three strings of pearls and a long-handled butterfly net, living at Quincewood Hall, a pink-brick manor with tall windows and a rose garden. The golden birdcage is roomy, with a swing and a dish of raisins, never frightening.',
  scenes: [
    'A title-page feel: rose petals with curly writing drifting over a garden wall at dusk; the child listening, ready to learn the rules.',
    'RULE ONE petal: Arabella warming up on a garden wall, beak wide open; a crowd of moths clapping.',
    'RULE TWO petal in big red letters: “NEVER in the daytime”; a grumpy sun peeping over the hill and Arabella clamping her beak shut.',
    'Night at Quincewood Hall: Dashel the postbat hanging upside down from the golden cage on the windowsill, letters fluttering out of his bag.',
    'Flashback: a gust of wind carrying Arabella’s string of rose-petal rules over the hedge, the NEVER petal last of all.',
    'Flashback: Arabella singing at noon above a garden party; teacups rattling, guests gasping, a scone splashing into lemonade.',
    'Flashback: the grumpy goose Duchess in pearls swishing a butterfly net; Arabella landing in the roomy golden cage.',
    'Arabella in the cage in daylight, beak firmly shut, holding up a petal that says “Just in case”.',
    'Dashel upside down, deadpan, pointing a wing at the cage bars; in a little thought bubble, a gate being shut after the cows have left.',
    'Arabella looking from the bars to her petals and back again, with a tiny “Oh.”',
    'The child peeking through the tall window at the Duchess eating alone at a table for twenty, one teacup and one small sandwich.',
    'The child asking; Arabella puffing out her chest and singing in bright noon sunshine.',
    'Teacups rattling, jelly wobbling, chandelier tinkling; the Duchess’s feathers fluffed and a small smile on her beak.',
    'One big goose tear plopping into the teacup; the Duchess sniffing into a lace hanky.',
    'The Duchess opening the little golden door; the child beside her.',
    'Arabella flying over chimneys, roses and the duck pond, then perched on top of the Duchess’s head like a little hat.',
    'Arabella tying a new petal onto her string: “Be careful BEFORE”; Dashel nodding upside down, two letters falling out.',
    'Noon at Quincewood Hall: Arabella singing, the Duchess humming badly with a big smile, Dashel asleep upside down, the child joining in.',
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
      ask: 'Dashel’s letters are falling out! Should {name} pick them up, or hold the bag shut?',
      options: [
        {
          icon: '✉️',
          label: 'Pick them up',
          line: '{name} picks up the letters, one, two, three.',
        },
        {
          icon: '👜',
          label: 'Hold the bag shut',
          line: '{name} holds the bag shut. No more letters fall.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} get a look inside the hall: tiptoe round the side, or climb onto a flowerpot?',
      options: [
        {
          icon: '🤫',
          label: 'Tiptoe round the side',
          line: '{name} tiptoes round the side of the hall.',
        },
        {
          icon: '🪴',
          label: 'Climb onto a flowerpot',
          line: '{name} climbs onto a big flowerpot to see.',
        },
      ],
    },
  ],
} satisfies StarterStory;
