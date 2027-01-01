import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Scoop the digger! Dig, dig!',
  'To the other side? Go!',
  'Down! A worm wedding!',
  'Shh! A sleepy mole.',
  'Clunk! A pipe! Splash!',
  'A dinosaur bone! Wow!',
  'Hot, hot! Like an oven!',
  'Up? So far! Puff, puff.',
  '“Water!” says {name}.',
  'Whoosh! Float up, up!',
  'Pop! A splash pond!',
  'A letter! A new friend!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Scoop is a little yellow digger. He loves to dig in the sandbox with {name} and Luna the wolf pup. Dig, dig, dig!',
  '“The world is round like a ball,” says Luna. “If we dig all the way down, we’ll come out on the other side!” “Let’s go!” says Scoop.',
  'Down they go, under the ground. Oops! They dig right into a party. Two worms are getting married! “Sorry! Have a nice day!”',
  'Then they wake up a mole in his pajamas. “Shh! I’m taking a nap!” he says. So Scoop digs very quietly.',
  'CLUNK! Scoop hits a water pipe. Water sprays all over them! Luna turns a little wheel on the pipe, and the water stops.',
  'They dig down some more. They find a giant dinosaur bone! Then they find a cave full of shiny purple stones. Wow!',
  'Now it gets warm. Then it gets hot! “The middle of the world is as hot as an oven,” says Luna. “We can’t go that way!”',
  'So they have to go back up. But they’re so far down! “I’m too tired to climb all that way,” says Scoop.',
  '{name} thinks about the water pipe. “Water can lift us up! Luna, turn the wheel so the water comes out!”',
  'WHOOSH! Water fills up the tunnel. They sit in Scoop’s big bucket. It floats on the water like a boat. Up, up, up!',
  'POP! They come out at the top, back in the sandbox. Now it’s full of water, and all the kids jump in. Splash!',
  'That night, {name} sends a letter to the other side of the world. A letter comes back! “I tried to dig to you, too!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Scoop the little yellow digger loves digging in the park sandbox. Today {name} and Luna the wolf pup are digging with him. Dig, dig, dig!',
  '“If you dig far enough,” says Luna, “you come out on the other side of the world!” Scoop’s headlights light up. “Let’s find out!”',
  'Down they go, past tree roots and right through the middle of a worm wedding. “Oops! Excuse us! Congratulations!”',
  'Then they wake up a sleepy mole in striped pajamas. “Shh! It’s nap time!” So Scoop digs very, very quietly.',
  'CLUNK! Scoop bumps into an old water pipe. PSSSHH! Water sprays everywhere. Luna turns the little wheel on the pipe, and the water stops.',
  'Deeper still, they find a giant dinosaur bone, and then a cave full of glowing purple crystals. “Wow,” everyone whispers.',
  'Then it gets warm. Then hot. The rocks glow orange. “The middle of the world is as hot as an oven!” says Luna. “We can’t dig through that!”',
  'They have to go back up. But the tunnel is so long and so steep! Scoop’s engine puffs. “I’m too tired to climb all that way.”',
  '{name} remembers the water pipe and the little wheel. “Luna! Turn that wheel all the way on!”',
  'WHOOSH! Water rushes into the tunnel. Everyone climbs into Scoop’s big bucket, and it floats like a boat, up, up, up!',
  'POP! They shoot out of the sandbox on a fountain of water. Now the sandbox is a splash pond, and all the kids in the park cheer!',
  'That night, {name} mails a letter to the other side of the world. A week later, a letter comes back: “I tried to dig to you too! Too hot! Let’s be pen pals!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Scoop the little yellow digger loves digging in the park sandbox more than anything. Today {name} and Luna the wolf pup are digging with him, building the biggest sandcastle ever. Dig, dig, dig!',
  '“You know,” says Luna, “if you dig far enough, you come out on the other side of the world!” Scoop’s headlights light up like two little suns. “Then let’s find out! Everybody in!”',
  'Down they go, past tree roots and old acorns, and right through the middle of a worm wedding. The worm bride gasps. “Oops! Excuse us!” says Scoop. “And congratulations!”',
  'Then they wake up a sleepy mole in striped pajamas and a nightcap. “Shh! It’s nap time down here!” So Scoop tiptoes on his tracks and digs very, very quietly.',
  'CLUNK! Scoop bumps into an old water pipe. PSSSHH! Water sprays everywhere, all over everyone. Luna finds a little round wheel on the pipe and turns it, and the water stops.',
  'Deeper still, they find a giant dinosaur bone, bigger than Scoop. And then they dig into a secret cave full of glowing purple crystals. “Wow,” everyone whispers.',
  'Then it gets warm. Then hot. Then very hot. The rocks start to glow orange. “The middle of the world is hotter than an oven!” says Luna. “We can’t dig through that!”',
  'They have to go back up. But the tunnel is so long and so steep that they can’t even see the top! Scoop’s engine puffs and wheezes. “I’m too tired to climb all that way.”',
  '{name} thinks hard. Then {name} remembers the water pipe and its little round wheel. “Luna! Turn that wheel all the way on, as far as it goes!”',
  'WHOOSH! Water rushes into the tunnel. Everyone climbs into Scoop’s big bucket, and as the tunnel fills up, the bucket floats like a boat, up, up, up!',
  'POP! They shoot out of the sandbox on a fountain of water, like a whale’s spout. Now the sandbox is a splash pond, and all the kids in the park cheer and jump in!',
  'That night, {name} writes a letter and mails it to a kid on the other side of the world. A week later, a letter comes back: “I tried to dig to you too! Too hot! Let’s be pen pals!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Scoop the little yellow digger loves digging in the park sandbox more than anything. Today {name} and Luna the wolf pup are digging with him, building the biggest sandcastle the park has ever seen. Dig, dig, dig!',
  '“You know,” says Luna, “if you dig far enough, you come out on the other side of the world!” Scoop’s headlights light up like two little suns. “Then let’s find out! Everybody in the bucket!”',
  'Down they go, past tree roots and old acorns, and right through the middle of a worm wedding. The worm bride gasps. “Oops! So sorry! Excuse us!” says Scoop. “And congratulations!”',
  'Then they wake up a sleepy mole in striped pajamas and a nightcap. “Shh! It’s nap time down here!” So Scoop tiptoes on his tracks and digs very, very quietly, one tiny scoop at a time.',
  'CLUNK! Scoop bumps into an old water pipe. PSSSHH! Water sprays everywhere, all over everyone. Luna finds a little round wheel on the side of the pipe and turns it, and the water stops.',
  'Deeper still, they find a giant dinosaur bone, even bigger than Scoop. And then they dig into a secret cave full of glowing purple crystals that hum softly. “Wow,” everyone whispers.',
  'Then it gets warm. Then hot. Then very, very hot. The rocks start to glow orange. “The middle of the world is hotter than an oven!” says Luna. “Nobody can dig through that!”',
  'They have to go back up. But the tunnel is so long and so steep that they can’t even see the top! Scoop’s engine puffs and wheezes. “I’m sorry, everyone. I’m too tired to climb all that way.”',
  '{name} thinks very hard. Then {name} remembers the old water pipe and its little round wheel. “Luna! Turn that wheel all the way on, as far as it will go!”',
  'WHOOSH! Water rushes into the tunnel. Everyone climbs into Scoop’s big bucket, and as the tunnel fills up, the bucket floats like a boat, up, up, up, carrying Scoop along beneath it!',
  'POP! They shoot out of the sandbox on a fountain of water, like a whale’s spout. Now the sandbox is a splash pond, and all the kids in the park cheer and jump right in!',
  'That night, {name} writes a letter and mails it to a kid on the other side of the world. A week later, a letter comes back: “I tried to dig to you too! It got too hot! Let’s be pen pals instead!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Scoop the little yellow digger loves digging in the park sandbox more than anything in the world. Today {name} and Luna the wolf pup are digging with him, building the biggest sandcastle the park has ever seen, with towers and a moat. Dig, dig, dig!',
  '“You know,” says Luna, leaning on her shovel, “if you dig far enough, you come out on the other side of the world!” Scoop’s headlights light up like two little suns. “Then let’s find out! Everybody in the bucket!”',
  'Down they go, past tree roots and old acorns and a lost marble, and right through the middle of a worm wedding. The worm bride gasps. “Oops! So sorry! Excuse us!” says Scoop. “And congratulations!”',
  'Then they wake up a sleepy mole in striped pajamas and a nightcap. “Shh! It’s nap time down here!” So Scoop tiptoes on his tracks and digs very, very quietly, one tiny scoop at a time, until the mole is snoring again.',
  'CLUNK! Scoop bumps into an old water pipe. PSSSHH! Water sprays everywhere, all over everyone. Luna finds a little round wheel on the side of the pipe and turns it, and the water stops with a gurgle.',
  'Deeper still, they find a giant dinosaur bone, even bigger than Scoop. And then they dig into a secret cave full of glowing purple crystals that hum softly, like someone singing far away. “Wow,” everyone whispers.',
  'Then it gets warm. Then hot. Then very, very hot. The rocks start to glow orange, and Scoop’s paint feels toasty. “The middle of the world is hotter than an oven!” says Luna. “Nobody can dig through that!”',
  'They have to go back up. But the tunnel is so long and so steep that they can’t even see the top! Scoop’s engine puffs and wheezes. “I’m sorry, everyone. I’m much too tired to climb all that way.”',
  '{name} thinks very hard, going back over everything that happened on the way down. Then {name} remembers the old water pipe and its little round wheel. “Luna! Turn that wheel all the way on, as far as it will go!”',
  'WHOOSH! Water rushes into the tunnel. Everyone climbs into Scoop’s big bucket, and as the tunnel fills up, the bucket floats like a boat, up, up, up, carrying Scoop along beneath it like a happy yellow submarine!',
  'POP! They shoot out of the sandbox on a fountain of water, like a whale’s spout. Now the sandbox is a splash pond, and all the kids in the park cheer and jump right in, shoes and all!',
  'That night, {name} writes a letter and mails it to a kid on the other side of the world. A week later, a letter comes back with a funny stamp: “I tried to dig to you too! It got too hot! Let’s be pen pals instead!”',
];

export default {
  id: 'digger-who-dug-to-the-other-side',
  title: 'The Digger Who Dug to the Other Side of the World',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Scoop the little digger, {name} and Luna try to dig all the way to the other side of the world. Worm weddings, a sleepy mole, a dinosaur bone… and then it gets HOT!',
  lesson:
    'Pay attention along the way; the little things you notice can help you later. (And the middle of the Earth is very, very hot!)',
  artStyle:
    'Bright, playful picture-book art in glowing gouache: a little round yellow digger with big headlight eyes and a scoop bucket, a sunny park sandbox with a sandcastle, a cutaway view of underground layers with tree roots, a tiny worm wedding, a sleepy mole in striped pajamas, an old pipe with a round wheel, a huge dinosaur bone, a cave of glowing purple crystals, glowing orange hot rocks deep down, a fountain of water bursting out of the sandbox, funny and warm. Luna is a small grey wolf pup with a glowing gold star on her head and kind eyes.',
  scenes: [
    'Scoop the yellow digger in the park sandbox with the child and Luna by a big sandcastle.',
    'Luna explaining; Scoop’s headlights lighting up with excitement.',
    'A cutaway of Scoop digging through roots and a tiny worm wedding.',
    'A sleepy mole in striped pajamas and a nightcap going “Shh!”',
    'An old water pipe spraying everyone; Luna turning its round wheel.',
    'A giant dinosaur bone and a cave of glowing purple crystals.',
    'Orange glowing hot rocks deep down; everyone fanning themselves.',
    'A very long, steep tunnel up; Scoop puffing, tired.',
    'The child remembering the pipe, pointing up.',
    'Everyone floating up the flooded tunnel in Scoop’s bucket like a boat.',
    'A fountain bursting from the sandbox; kids splashing in the new pond.',
    'The child reading a letter from the other side of the world, with a funny stamp.',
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
      ask: 'What should {name} bring on the big dig: a flashlight, or a bag of snacks?',
      options: [
        {
          icon: '🔦',
          label: 'Flashlight',
          line: '{name} grabs a flashlight and hops into Scoop’s bucket with Luna. Hold on tight!',
        },
        {
          icon: '🥨',
          label: 'Snacks',
          line: '{name} grabs a bag of snacks and hops into Scoop’s bucket with Luna. Hold on tight!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} do about the dinosaur bone: draw a map so the museum can find it, or say hello to it?',
      options: [
        {
          icon: '🗺️',
          label: 'Draw a map',
          line: '{name} draws a map for the museum. Then Scoop digs on, deeper and deeper.',
        },
        {
          icon: '🦕',
          label: 'Say hello',
          line: '“Hello, old dinosaur!” says {name}. Then Scoop digs on, deeper and deeper.',
        },
      ],
    },
  ],
} satisfies StarterStory;
