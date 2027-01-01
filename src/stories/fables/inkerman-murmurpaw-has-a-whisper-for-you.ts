import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, tree, {name}!',
  'One! Two! Eagle!',
  'Oom-pah! Dig, dig!',
  'Nothing happens. Hmph.',
  'Psst! Psst!',
  'Psst! Psst! Uh-oh.',
  'TREE IN TERROR!',
  'Rumble! No ink!',
  'Shh. So quiet.',
  '{name} asks, “Who?”',
  'No! No!',
  'Inkerman! Oops.',
  'Sorry. Picnic!',
  'One, two… eight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} comes to see a very tall tree. Three animals live in it, and they’re all friends.',
  'Hildegard lives at the top. She’s an eagle. She counts her babies. “One! Two!”',
  'Bramblina lives at the bottom. She’s a sow, a mama pig. She digs in the dirt, and hums a song.',
  'Inkerman lives in the middle. He’s a cat, and he makes a newspaper. But he has no news. “Nothing ever happens here!”',
  'So he makes something up! Psst, psst! He tells the eagle, “That pig is digging so much, the tree will fall down!”',
  'Psst, psst! He tells the pig, “That eagle wants to take your babies!” It’s not true at all!',
  'Now Inkerman has some news! He puts it in his newspaper. EVERYONE IS SCARED! He waits for them to come and read it.',
  'But nobody comes out. The eagle won’t go and get the mail. The pig won’t dig. They’re both too scared!',
  'It’s so quiet in the tree. Nobody hums, and nobody sings. Now even Inkerman is sad.',
  '{name} goes to see the eagle and the pig. “Why are you scared?” They tell {name}. “Who told you that?” “Inkerman did!”',
  'So they all meet in the middle. “Are you digging our tree down?” “No! Are you taking my babies?” “No!”',
  'They all look at Inkerman. “Psst,” he says, very quietly. “I made it all up. I just wanted some news.”',
  '“I’m sorry,” he says. Then he makes a new newspaper. It says, I MADE IT UP. I’M SORRY. COME TO A PICNIC!',
  'They all come. The eight babies play together. Nobody whispers now. They just talk and laugh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} visits the Crumpleberry Tree. Crumpleberry Tree, Crumpleberry Tree, who lives up in you? Three neighbours!',
  'Up top lives Hildegard Swoopworth, an eagle with a whistle, who counts her two eaglets all day. “One! Two!”',
  'Down at the roots lives Big Bramblina Truffleworth, a sow in a spotty scarf, who digs and hums. Oom-pah-pah!',
  'In the middle lives Inkerman Murmurpaw, a cat with one inky paw, who prints a newspaper. “Nothing ever happens here!”',
  'Psst, psst! Who’s that whispering? It’s Inkerman! He tells Hildegard, “That pig is digging our tree down!”',
  'Psst, psst! Who’s that whispering? Inkerman again! He tells Bramblina, “That eagle wants to carry off your piglets!”',
  'Back home, Inkerman prints the biggest news ever: TREE IN TERROR! He waits for everyone to come and read it.',
  'But nobody comes out. Hildegard won’t fly, so no post and no fish. Bramblina won’t dig, so no inkberries for ink.',
  'Crumpleberry Tree, Crumpleberry Tree, what do you hear? No humming. No whistling. Nothing at all. Even Inkerman feels sad.',
  '{name} visits both neighbours. They both say, “I’m watching HER, because she’s watching ME!” {name} asks, “Who told you that?” “Inkerman!”',
  'They come to the middle branch. “Are you digging our tree down?” “No! Are you taking my piglets?” “No!”',
  'Everyone turns to Inkerman. Psst, psst! Who’s that whispering? “Me,” says Inkerman, very small. “I made it all up. I wanted news.”',
  'Inkerman says sorry. Bramblina digs him inkberries, and he prints: I MADE IT UP. SORRY. PICNIC AT NOON! Hildegard delivers it.',
  'At the picnic, Hildegard counts, “One, two… eight!” Who’s whispering in the Crumpleberry Tree now? Nobody. Everybody’s talking, and laughing too.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On top of Crumpleberry Knoll stands a tree with three front doors. {name} has come to visit. Crumpleberry Tree, Crumpleberry Tree, who lives up in you?',
  'Up at the very top lives Hildegard Swoopworth, a big brown eagle with a lifeguard whistle. She delivers the tree’s post and counts her eaglets every minute. “One! Two! Good.”',
  'Down at the roots lives Big Bramblina Truffleworth, a bristly sow in a spotty neckerchief. She digs all day, humming oom-pah-pah, and her six piglets dig right behind her.',
  'In the middle lives Inkerman Murmurpaw, a skinny cat with one inky paw and a squeaky printing press. His newspaper says LEAF FELL. Nobody reads it. “Nothing EVER happens here!”',
  'Then Inkerman gets an idea. Psst, psst! Who’s that whispering? It’s Inkerman! He tiptoes up and whispers to Hildegard, “That pig is digging our tree down. Don’t leave your nest!”',
  'Psst, psst! Who’s that whispering? Inkerman again! He tiptoes down and whispers to Bramblina, “That eagle wants to carry your piglets up to her nest. Don’t leave your burrow!”',
  'Back on his branch, Inkerman prints the biggest news the tree has ever had: TREE IN TERROR! He fluffs his whiskers and waits for everyone to come and buy one.',
  'But nobody comes out. Hildegard won’t fly, so there’s no post and no fish, and the eaglets’ tummies rumble. Bramblina won’t dig, so there are no inkberries, and Inkerman’s ink runs dry.',
  'Crumpleberry Tree, Crumpleberry Tree, what do you hear? No humming. No whistling. No squeaky press. Just a pile of newspapers that nobody reads. Inkerman doesn’t feel clever anymore.',
  '{name} visits both neighbours. Both of them say the same thing: “I’m watching HER, because she’s watching ME!” So {name} asks one small question: “Who told you that?” “Inkerman did!”',
  'Hildegard flaps down. Bramblina climbs up, puffing. They meet on the middle branch. “Are you digging our tree down?” “No, I dig truffles! Are you taking my piglets?” “No, I count MY babies!”',
  'Slowly, everyone turns to look at Inkerman. Psst, psst! Who’s that whispering? “Me,” says Inkerman, in a tiny voice. “I made it all up. Nothing ever happens, and I wanted news.”',
  'Inkerman says sorry to both of them. Bramblina digs up fresh inkberries, and he prints: I MADE IT UP. SORRY. PICNIC AT NOON! Hildegard delivers every single copy.',
  'At the picnic, Hildegard counts, “One, two… eight!” because she counts the piglets too. Who’s whispering in the Crumpleberry Tree now? Nobody. Everybody’s talking, and Bramblina is humming again.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On top of Crumpleberry Knoll, under a pale afternoon moon, stands a tree with three round front doors. {name} has come to visit. Crumpleberry Tree, Crumpleberry Tree, who lives up in you?',
  'Up at the very top lives Hildegard Swoopworth, a big brown eagle with a lifeguard whistle round her neck. She delivers the tree’s post, and she counts her two eaglets every single minute. “One! Two! Good.”',
  'Down at the roots lives Big Bramblina Truffleworth, a bristly sow in a spotty neckerchief with a very muddy snout. She digs all day, humming oom-pah-pah, and her six piglets dig in a wiggly line behind her.',
  'In the middle lives Inkerman Murmurpaw, a skinny grey cat with one inky paw and a squeaky printing press. His newspaper says LEAF FELL. AGAIN. Nobody ever reads it. “Nothing EVER happens in this tree!”',
  'So Inkerman decides to make something happen. Psst, psst! Who’s that whispering? It’s Inkerman! He tiptoes up and whispers to Hildegard, “That pig is digging our tree down. Whatever you do, don’t leave your nest!”',
  'Psst, psst! Who’s that whispering? Inkerman again! He tiptoes down and whispers to Bramblina, “That eagle wants to carry your piglets up to her nest. Whatever you do, don’t leave your burrow!”',
  'Back on his branch, Inkerman prints the biggest news the Crumpleberry Tree has ever had: TREE IN TERROR! He fluffs his whiskers, stacks the papers up high, and waits for everyone to come and buy one.',
  'But nobody comes out. Hildegard won’t fly, so there’s no post and no fish, and the eaglets’ tummies rumble. Bramblina won’t dig, so there are no inkberries, and Inkerman’s ink pot runs completely dry.',
  'Crumpleberry Tree, Crumpleberry Tree, what do you hear? No humming. No whistling. Not even a squeak from the press. Just a tall pile of newspapers that nobody will read. Inkerman doesn’t feel clever anymore.',
  '{name} visits both neighbours, one after the other. Both of them say exactly the same thing: “I’m watching HER, because she’s watching ME!” So {name} asks one small question: “Who told you that?” “Inkerman did!”',
  'Hildegard flaps down. Bramblina climbs up, puffing and pink. They meet nose to beak on the middle branch. “Are you digging our tree down?” “No, I dig truffles! Are you taking my piglets?” “No, I count MY babies!”',
  'Slowly, everyone turns to look at Inkerman. Psst, psst! Who’s that whispering? “Me,” says Inkerman, in a teeny tiny voice. “I made it all up. Nothing ever happens here, and I really wanted some news.”',
  'Inkerman says a proper sorry to both of them. Bramblina digs up fresh inkberries, and he prints a brand-new front page: I MADE IT UP. SORRY. PICNIC AT NOON! Hildegard delivers every single copy.',
  'At the picnic, Hildegard counts, “One, two… eight!” because now she counts the piglets too. Who’s whispering in the Crumpleberry Tree now? Nobody at all. Everybody’s talking, Bramblina is humming, and the press is squeaking again.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On top of Crumpleberry Knoll, under a pale afternoon moon, stands a crooked old tree with three round front doors: top, middle and bottom. {name} has come to visit. Crumpleberry Tree, Crumpleberry Tree, who lives up in you?',
  'Up at the very top lives Hildegard Swoopworth, a big brown eagle with a lifeguard whistle round her neck. She delivers the whole tree’s post, and she counts her two fluffy eaglets every single minute, just in case. “One! Two! Good.”',
  'Down at the roots lives Big Bramblina Truffleworth, a bristly sow in a spotty neckerchief with a magnificently muddy snout. She digs for truffles all day, humming oom-pah-pah, and her six piglets dig in a wiggly line behind her.',
  'In the middle lives Inkerman Murmurpaw, a skinny grey cat with one inky paw and a squeaky printing press. His newspaper, The Crumpleberry Gazette, says LEAF FELL. AGAIN. Nobody ever reads it. “Nothing EVER happens in this tree!” he grumbles.',
  'So Inkerman decides to make something happen. Psst, psst! Who’s that whispering? It’s Inkerman! He tiptoes up the trunk and whispers to Hildegard, “That pig is digging our tree down, root by root. Whatever you do, don’t leave your nest!”',
  'Psst, psst! Who’s that whispering? Inkerman again! He tiptoes down the trunk and whispers to Bramblina, “That eagle wants to scoop your piglets up to her nest, one by one. Whatever you do, don’t leave your burrow!”',
  'Back on his branch, Inkerman prints the most exciting news the Crumpleberry Tree has ever had: TREE IN TERROR! He fluffs his whiskers, stacks the papers as high as his ears, and waits for everyone to rush over and buy one.',
  'But nobody rushes anywhere. Hildegard won’t fly, so there’s no post and no fish, and the eaglets’ tummies rumble. Bramblina won’t dig, so there are no purple inkberries, and Inkerman’s ink pot runs completely, embarrassingly dry.',
  'Crumpleberry Tree, Crumpleberry Tree, what do you hear? No humming. No whistling. Not one squeak from the press. Just a wobbly pile of newspapers that nobody can deliver and nobody will read. Inkerman doesn’t feel very clever anymore.',
  '{name} visits both neighbours, one after the other. Both of them say exactly the same thing, with exactly the same frown: “I’m watching HER, because she’s watching ME!” So {name} asks one small question: “Who told you that?” “Inkerman did!”',
  'Hildegard flaps down. Bramblina climbs up, puffing and pink. They meet nose to beak on the middle branch. “Are you digging our tree down?” “No, I dig truffles! Are you taking my piglets?” “No, I only count MY babies!”',
  'Slowly, everyone turns to look at Inkerman, whose ears have gone very flat. Psst, psst! Who’s that whispering? “Me,” says Inkerman, in a teeny tiny voice. “I made it all up. Nothing ever happens here, and I wanted some news.”',
  'Inkerman says a proper, whiskers-down sorry to both of them. Bramblina digs up fresh inkberries anyway, and he prints a brand-new front page: I MADE IT UP. SORRY. PICNIC AT NOON! Hildegard delivers every single copy, and they all sell out.',
  'At the picnic, Hildegard counts, “One, two… eight!” because now she counts the piglets too. Who’s whispering in the Crumpleberry Tree now? Nobody at all. Everybody is talking, Bramblina is humming, and Inkerman is writing tomorrow’s headline: {name} CAME TO VISIT.',
];

export default {
  id: 'inkerman-murmurpaw-has-a-whisper-for-you',
  title: 'Inkerman Murmurpaw Has a Whisper for You',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'repeat-predict',
  touches: ['shout-along', 'grumpy-heart', 'counting-along'],
  source: {
    tale: 'The Eagle, the Cat, and the Wild Sow',
    origin: 'Aesop’s Fables (Townsend no. 186)',
  },
  blurb:
    'Nothing ever happens in the Crumpleberry Tree, so Inkerman Murmurpaw, a news-starved cat with one inky paw, whispers some news of his own. Psst, psst! Soon the eagle won’t fly, the sow won’t dig, and his ink runs dry, until {name} asks the one question nobody thought of.',
  lesson:
    'If a whisper makes you scared of a friend, don’t just believe it: go and ask your friend yourself.',
  artStyle:
    'Chunky risograph-style print look with grainy overlapping inks and a little misregistration, like a homemade newspaper come to life: a crooked old tree on a round green knoll, cut away like a dollhouse to show three homes stacked up, a twiggy nest at the top, a cosy hollow with a printing press in the middle, and a muddy burrow among the roots, under a pale daytime moon. Palette of teal, tomato red, mustard yellow and inkberry purple on cream. Hildegard Swoopworth is a big brown eagle with a white head, a red-and-white lifeguard whistle on a cord, and two fluffy grey eaglets she is always counting on her talons. Big Bramblina Truffleworth is a round, bristly pink-brown sow with a yellow polka-dot neckerchief, a very muddy snout and six small piglets who follow her in a wiggly line. Inkerman Murmurpaw is a skinny grey cat with long whiskers, one front paw stained deep purple with ink, a green printer’s eyeshade visor and a squeaky wooden printing press; when he whispers, his paw curls round his mouth and little “psst” letters float out. Newspaper headlines are printed big so children can read them. Dry, funny, warm.',
  scenes: [
    'The crooked Crumpleberry Tree on its knoll, cut away to show three round front doors; the child arriving with a wave.',
    'Hildegard the eagle in her top nest with a lifeguard whistle, counting two fluffy eaglets on her talons, a post bag beside her.',
    'Big Bramblina the sow in her polka-dot neckerchief digging at the roots, music notes floating up, six piglets digging in a row.',
    'Inkerman the grey cat at his squeaky press holding up a newspaper that says LEAF FELL. AGAIN.; a single leaf drifting past.',
    'Inkerman tiptoeing up the trunk, paw curled round his mouth, “psst” letters floating toward a startled Hildegard.',
    'Inkerman tiptoeing down, whispering to Bramblina; the piglets diving under her tummy, her humming notes stopping mid-air.',
    'Inkerman proudly holding up a front page that says TREE IN TERROR!, papers stacked as high as his ears.',
    'Split picture: Hildegard hugging her nest with grumbling eaglets, Bramblina blocking her burrow, Inkerman tipping an empty ink pot.',
    'The whole tree silent and still, a dusty pile of unread papers, Inkerman sitting alone with his chin in his paws.',
    'The child talking to Hildegard at the top and Bramblina at the bottom, both pointing the same way with the same frown.',
    'Hildegard and Bramblina nose to beak on the middle branch, both saying “No!” with big surprised eyes.',
    'Everyone turning to look at Inkerman, ears flat, purple paw raised, a tiny “psst… me” floating out.',
    'Bramblina handing Inkerman purple inkberries; the press squeaking out I MADE IT UP. SORRY. PICNIC AT NOON!; Hildegard flying off with a full post bag.',
    'A picnic on the middle branch: Hildegard counting eaglets and piglets, Bramblina humming, Inkerman writing a headline about the child.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 9,
      ask: 'The tree is much too quiet. Where should {name} go first: up to the eagle, or down to the sow?',
      options: [
        {
          icon: '🦅',
          label: 'Up to the eagle',
          line: '{name} climbs up to Hildegard first, then down to Bramblina.',
        },
        {
          icon: '🐷',
          label: 'Down to the sow',
          line: '{name} climbs down to Bramblina first, then up to Hildegard.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} bring the two neighbours together: spread a picnic blanket, or toot a whistle?',
      options: [
        {
          icon: '🧺',
          label: 'Spread a picnic blanket',
          line: '{name} spreads a picnic blanket on the middle branch and calls, “Come and talk!”',
        },
        {
          icon: '📣',
          label: 'Toot a whistle',
          line: '{name} toots a borrowed whistle. Peep! “Meeting on the middle branch!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
