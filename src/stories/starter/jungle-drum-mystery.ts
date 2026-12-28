import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'Deep in the green jungle, every afternoon, a sound rolls through the trees. BOOM… BOOM-BOOM! Nobody knows what makes it. “Can you solve the mystery?” asks a parrot. “Yes!” says {name}. So {name}, Lumi the fox and Dream the bunny set off.',
  'Clue number one: big round footprints by the river. “An elephant!” says Lumi. They find Elephant, but she has been splashing in the river all day. “Not me,” she says, spraying water. “I only go SPLOOSH.”',
  'Clue number two: coconut shells everywhere. “Monkeys!” says Dream. But the monkeys are busy juggling coconuts and swinging on vines. “Not us,” they say. “That sound scares us too!”',
  'BOOM-BOOM! It’s louder now. The friends follow the sound deeper into the jungle, under leaves as big as umbrellas, over a wobbly log bridge, and past a sloth who is fast asleep.',
  'They find a gorilla thumping his chest. “Was that you?” asks {name}. The gorilla shakes his head. “I go thump-thump when I’m happy. That sound is much bigger than me!”',
  'At last they find it. The sound is coming from inside a giant hollow log. BOOM! The leaves shake. “Something enormous must live in there,” whispers Dream, hiding behind Lumi.',
  'But {name} listens very carefully. Just before each BOOM, there is a tiny, tiny sound. “Ribbit.” {name} smiles. “I don’t think it’s enormous at all.”',
  '{name} peeks inside. There sits a tiny green frog named Tiko. Every time Tiko croaks, the hollow log makes it huge. “I love music,” says Tiko. “But I’m so small, nobody ever hears me.”',
  '“Then let’s make a band!” says {name}. Tiko drums on the log. The monkeys shake coconuts. Elephant trumpets, the gorilla thumps, and the parrots sing. The whole jungle dances!',
  'At sunset, it’s time to go home. Tiko gives {name} a little seed-pod shaker to say thank you. And now, whenever {name} shakes it, far away in the jungle, a tiny BOOM answers.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'Deep in the green jungle, every single afternoon, a sound rolls through the trees. BOOM… BOOM-BOOM! Nobody knows what makes it. “Can you solve the mystery?” asks a red parrot. “Yes!” says {name}. So {name}, Lumi the fox and Dream the bunny set off to investigate.',
  'Clue number one: big round footprints in the mud by the river. “An elephant!” says Lumi. They find Elephant, but she has been splashing in the river all day long. “Not me,” she says, spraying water. “I only go SPLOOSH.”',
  'Clue number two: cracked coconut shells everywhere. “Monkeys!” says Dream. But the monkeys are busy juggling coconuts and swinging from vine to vine. “Not us,” they chatter. “That sound scares us too!”',
  'BOOM-BOOM! It’s louder now. The friends follow the sound deeper into the jungle, under leaves as big as umbrellas, across a wobbly log bridge, and past a sloth who is fast asleep upside down.',
  'In a clearing, they find a gorilla thumping his chest. “Was that you?” asks {name}. The gorilla shakes his big head. “I go thump-thump when I’m happy. That sound is much, much bigger than me!”',
  'At last they find it. The sound is coming from inside a giant hollow log, covered in moss. BOOM! The leaves shake. “Something enormous must live in there,” whispers Dream, hiding behind Lumi’s tail.',
  'But {name} listens very, very carefully. Just before each BOOM, there is a tiny, tiny sound. “Ribbit.” {name} smiles. “I don’t think it’s something enormous at all.”',
  '{name} peeks inside. There sits a tiny green frog named Tiko. Every time Tiko croaks, the hollow log makes the sound huge. “I love music,” says Tiko sadly. “But I’m so small that nobody ever hears me.”',
  '“Then let’s make a jungle band!” says {name}. Tiko drums on the log. The monkeys shake coconuts. Elephant trumpets, the gorilla thumps, and the parrots sing. The whole jungle dances and sways!',
  'At sunset, it’s time to go home. Tiko gives {name} a little seed-pod shaker to say thank you. And now, whenever {name} gives it a shake, far away in the jungle, a tiny BOOM answers back.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'Deep in the green jungle, every single afternoon, a strange sound rolls through the trees. BOOM… BOOM-BOOM! Nobody knows what makes it, and everyone is a little bit worried. “Can you solve the mystery?” asks a red parrot. “Yes!” says {name}. So {name}, Lumi the fox and Dream the bunny set off to investigate.',
  'Clue number one: big round footprints in the squishy mud by the river. “An elephant!” says Lumi. They find Elephant, but she has been splashing in the river all day long. “Not me,” she says, spraying them with water. “I only go SPLOOSH.”',
  'Clue number two: cracked coconut shells scattered everywhere. “Monkeys!” says Dream. But the monkeys are busy juggling coconuts and swinging from vine to vine. “Not us,” they chatter, shaking their heads. “That sound scares us too!”',
  'BOOM-BOOM! It’s louder now. The friends follow the sound deeper and deeper into the jungle, under leaves as big as umbrellas, across a wobbly log bridge over a stream, and past a sloth who is fast asleep upside down, snoring gently.',
  'In a sunny clearing, they find a gorilla thumping his chest. “Excuse me, was that you?” asks {name}. The gorilla shakes his big head. “I go thump-thump when I’m happy,” he says. “That sound is much, much bigger than me!”',
  'At last they find it. The sound is coming from inside a giant hollow log, covered in soft green moss. BOOM! The leaves shake and a beetle falls off a branch. “Something enormous must live in there,” whispers Dream, hiding behind Lumi’s tail.',
  'But {name} doesn’t run away. {name} listens very, very carefully. And just before each BOOM, there is a tiny, tiny sound. “Ribbit.” {name} smiles. “Wait. I don’t think it’s something enormous at all.”',
  '{name} peeks inside the log. There sits a tiny green frog named Tiko, no bigger than a button. Every time Tiko croaks, the hollow log makes the sound huge. “I love music,” says Tiko sadly. “But I’m so small that nobody ever hears me.”',
  '“Then let’s make a jungle band, and you can be the drummer!” says {name}. Tiko drums on the log. The monkeys shake coconuts like maracas. Elephant trumpets, the gorilla thumps, and the parrots sing. The whole jungle dances and sways!',
  'At sunset, it’s time to go home. Tiko gives {name} a little seed-pod shaker to say thank you. And now, whenever {name} gives it a shake, far, far away in the green jungle, a tiny BOOM answers back.',
];

export default {
  id: 'jungle-drum-mystery',
  title: 'The Jungle Drum Mystery',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'Every afternoon a giant BOOM rolls through the jungle, and nobody knows what makes it. You, Lumi and Dream follow the clues past elephants, monkeys and a gorilla to solve the mystery.',
  lesson:
    'Listen closely: sometimes the biggest sounds come from the smallest friends, who just want to be heard.',
  artStyle:
    'Lush, layered jungle adventure picture-book art with rich leaf and moss textures and exaggerated scale: towering trees and umbrella-sized leaves, a red parrot, a splashing elephant in a river, juggling monkeys on vines, a sloth asleep upside down, a gentle gorilla in a sunny clearing, a giant mossy hollow log with sound rings rippling out of it, a tiny green frog no bigger than a button, a joyful jungle band with coconut maracas. Deep greens, warm golds and bright tropical reds and blues. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Curious, lively and warm.',
  scenes: [
    'A lush green jungle with sound rings rolling through the trees; a red parrot asking the child, Lumi the orange fox and Dream the white bunny for help.',
    'Big round footprints by the river; an elephant splashing and spraying water.',
    'Monkeys juggling coconuts and swinging on vines, cracked coconut shells everywhere.',
    'The friends crossing a wobbly log bridge under giant leaves, past a sloth asleep upside down.',
    'A gentle gorilla thumping his chest in a sunny clearing, shaking his head.',
    'A giant mossy hollow log with a BOOM shaking the leaves; Dream hiding behind Lumi.',
    'The child listening very carefully beside the log, a tiny “ribbit” in the air.',
    'The child peeking into the log at a tiny green frog named Tiko.',
    'A jungle band: Tiko drumming on the log, monkeys with coconut maracas, elephant trumpeting, gorilla thumping, parrots singing.',
    'Sunset: Tiko giving the child a seed-pod shaker; the friends waving goodbye.',
  ],
  text: {
    '2-3': {
      simple: [
        'BOOM! What’s that?',
        'Elephant? No!',
        'Monkeys? No!',
        'BOOM-BOOM! Go!',
        'Gorilla? No!',
        'A big log. BOOM!',
        'Shh… ribbit!',
        'A tiny frog!',
        'Band time! Dance!',
        'Shake, shake, {name}!',
      ],
      harder: [
        'BOOM! A sound in the jungle!',
        'Is it the elephant? No!',
        'Is it the monkeys? No!',
        'They follow the BOOM.',
        'Is it the gorilla? No!',
        'BOOM! It’s in a big log!',
        '{name} hears a tiny ribbit.',
        'It’s a tiny frog named Tiko!',
        'They make a jungle band!',
        'Tiko gives {name} a shaker.',
      ],
      challenging: [
        'BOOM-BOOM! What makes that big jungle sound?',
        'Is it Elephant? No, she just goes SPLOOSH!',
        'Is it the monkeys? No, they are juggling!',
        'The friends follow the sound over a log bridge.',
        'Is it the gorilla? No, he goes thump-thump!',
        'BOOM! It’s coming from inside a big log!',
        '{name} listens and hears a tiny “ribbit.”',
        'It’s Tiko, a tiny frog who loves music!',
        'They make a jungle band. Everyone dances!',
        'Tiko gives {name} a shaker. Shake, shake!',
      ],
    },
    '4-5': {
      simple: [
        'BOOM-BOOM! Every day there is a very loud sound in the jungle. Nobody knows what it is. Can {name} find out?',
        '{name}, Lumi and Dream look for clues. They find big footprints! Is it Elephant? “Not me,” says Elephant. “I go SPLOOSH!”',
        'Next they find coconut shells. Is it the monkeys? “Not us,” they say. “That sound scares us too!”',
        'BOOM-BOOM! There it is again! The friends walk to where the sound is coming from.',
        'They meet a gorilla. He hits his chest. “It’s not me,” he says. “I go thump-thump. That sound is much louder!”',
        'The sound is coming from a giant log. It’s empty inside, like a tunnel. BOOM! Something big must live in there!',
        '{name} listens closely. Before each BOOM, there is a tiny “ribbit.” Who says ribbit?',
        'It’s a tiny frog named Tiko! When he croaks in the empty log, it sounds HUGE. “I just want someone to hear me,” says Tiko.',
        '“We hear you! Let’s make a band!” says {name}. Tiko goes BOOM, the monkeys shake coconuts, and everyone dances!',
        'Tiko gives {name} a shaker. Shake, shake! And far away, Tiko answers. Boom!',
      ],
      harder: [
        'Every afternoon, a big BOOM rolls through the jungle. “Can you solve the mystery?” a parrot asks {name}.',
        'Clue one: big footprints by the river. But Elephant has been splashing all day. “Not me! I go SPLOOSH!”',
        'Clue two: coconut shells. But the monkeys are only juggling them. “It’s not us! That sound scares us too!” Boom! There it goes again!',
        'BOOM-BOOM! The friends follow the sound over a log bridge and past a sleeping sloth.',
        'A gorilla thumps his chest. “Not me,” he says. “I go thump-thump. That sound is bigger than me!”',
        'The BOOM is coming from inside a giant hollow log, empty like a tunnel. “Something huge lives in there!” whispers Dream.',
        'But {name} listens closely. Just before each BOOM, there’s a tiny “ribbit.” It isn’t huge at all!',
        'Inside is a tiny frog named Tiko. When he croaks, the hollow log makes it sound huge. “Nobody ever hears me without it,” says Tiko.',
        '“Let’s make a band!” says {name}. Tiko drums, the monkeys shake coconuts, and the whole jungle dances! Everyone hears Tiko now!',
        'Tiko gives {name} a seed-pod shaker. Now when {name} shakes it, a tiny BOOM answers from far away.',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'Deep in the green jungle, every single afternoon, a strange sound rolls through the trees like distant thunder. BOOM… BOOM-BOOM! Nobody knows what makes it, and everyone is a little bit worried. “Can you solve the mystery?” asks a red parrot. “Absolutely!” says {name}. So {name}, Lumi the fox and Dream the bunny set off to investigate.',
        'Clue number one: big round footprints pressed into the squishy mud by the river. “An elephant!” says Lumi, feeling very detective-ish. They find Elephant, but she has been splashing in the river all day long. “Not me,” she says, spraying them with water. “I only go SPLOOSH.”',
        'Clue number two: cracked coconut shells scattered all over the ground. “Monkeys!” says Dream. But the monkeys are far too busy juggling coconuts and swinging from vine to vine. “Not us,” they chatter, shaking their heads. “That sound scares us too!”',
        'BOOM-BOOM! It’s louder now, and closer. The friends follow the sound deeper and deeper into the jungle, under leaves as big as umbrellas, across a wobbly log bridge over a bubbling stream, and past a sloth who is fast asleep upside down, snoring gently.',
        'In a sunny clearing, they find a gorilla thumping his chest. “Excuse me, was that you?” asks {name} politely. The gorilla shakes his big, shaggy head. “I go thump-thump when I’m happy,” he says. “That sound is much, much bigger than me!”',
        'At last they find it. The sound is coming from inside a giant hollow log, covered in soft green moss. BOOM! The leaves tremble, and a surprised beetle falls off a branch. “Something truly enormous must live in there,” whispers Dream, hiding behind Lumi’s tail.',
        'But {name} doesn’t run away. Instead, {name} kneels down and listens very, very carefully. And just before each BOOM, there is a tiny, tiny sound. “Ribbit.” {name} smiles. “Wait a moment. I don’t think it’s something enormous at all.”',
        '{name} peeks inside the log. There sits a tiny green frog named Tiko, no bigger than a button. Every time Tiko croaks, the hollow log makes the sound huge and booming. “I love music more than anything,” says Tiko sadly. “But I’m so small that nobody ever hears me.”',
        '“Then let’s make a jungle band, and you can be the drummer!” says {name}. Tiko drums on the log. The monkeys shake coconuts like maracas. Elephant trumpets, the gorilla thumps, and the parrots sing in harmony. The whole jungle dances and sways until the treetops wiggle!',
        'At sunset, it’s time to go home. Tiko gives {name} a little seed-pod shaker to say thank you for listening. And now, whenever {name} gives it a shake, far, far away in the green jungle, a tiny BOOM answers back.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} use to look for clues: a magnifying glass, or a rolled-up leaf telescope?',
      options: [
        {
          icon: '🔍',
          label: 'A magnifying glass',
          line: '{name} peers through the magnifying glass and spots a tiny muddy footprint. A clue!',
        },
        {
          icon: '🍃',
          label: 'A leaf telescope',
          line: '{name} rolls up a leaf and peeks through it, looking far, far into the jungle.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Tiko loves music! What could {name} play to join in: coconut maracas, or a big leaf trumpet?',
      options: [
        {
          icon: '🥥',
          label: 'Coconut maracas',
          line: '{name} shakes two coconuts, shaka-shaka, right in time with Tiko’s drum.',
        },
        {
          icon: '🍃',
          label: 'A leaf trumpet',
          line: '{name} rolls up a big leaf and toots it. Toot-toot! Elephant toots right back.',
        },
      ],
    },
  ],
} satisfies StarterStory;
