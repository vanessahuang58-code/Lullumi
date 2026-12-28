import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Hattie! Hi, {name}!',
  'Twirl, Zara!',
  'Ribbit! A frog!',
  'More frogs!',
  'Ribbit, ribbit!',
  'Frog tower!',
  'Wobble… splash!',
  'Say it out loud.',
  'Bubbles! Twirls!',
  'Frog band!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream go to a party at the pond. Hattie the hippo is there.',
  'Zara the flamingo dances on one leg. Everyone claps for her!',
  'Hattie feels jealous. “Nobody claps for me,” she thinks. Plop! A green frog hops onto her head!',
  '“Zara is so pretty,” thinks Hattie. Plop! Each jealous thought brings one more frog!',
  '“Not fair! Not fair!” say the frogs. They’re so loud!',
  'The frogs sit on top of each other. Now there’s a tall tower of frogs on Hattie’s head!',
  'The tower wobbles. It tips over. SPLASH! The frogs all fall into the pond!',
  '“The frogs come when you hide how you feel,” says {name}. “Try to tell Zara.”',
  '“I felt jealous,” says Hattie. “I wish I could dance like you.” Zara smiles. “I wish I could blow bubbles like you!”',
  'So they teach each other! The frogs go away. But one little frog stays to sing.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny visit Hattie the hippo at the lily pond for the Pond Party.',
  'There’s a new friend there: Zara the flamingo. She twirls on one leg, and everyone claps and cheers.',
  'Hattie feels a prickly green feeling. “Nobody claps for me.” Plop! A little green frog hops onto her head.',
  '“Zara is so tall. Zara is so pink.” Plop, plop, plop! With each jealous thought, another frog hops on.',
  '“Ribbit! Not fair! Ribbit! Not fair!” the frogs croak, so loudly that Hattie can’t hear the music.',
  'Soon there’s a wobbly frog tower on Hattie’s head, taller than Zara! The frogs croak louder and louder.',
  'Then the frog tower wobbles, tips and SPLASH! Frogs tumble into the pond, all over the party.',
  '{name} notices the frogs only appear when Hattie keeps her feelings inside. “Maybe tell Zara,” says {name}.',
  '“I felt jealous,” Hattie says. “I wish I could dance.” Zara smiles. “I wish I could blow bubbles like you!”',
  'So Hattie teaches bubbles, and Zara teaches twirls. And the last little frog stays to sing in their band!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go to the Pond Party to see their friend Hattie the hippo. There are lanterns on the lily pads and a tortoise playing the drums.',
  'There’s a new friend at the party: Zara the flamingo. She twirls on one long leg, round and round, and everyone claps and cheers. “Ooh! Ahh! Again!”',
  'Hattie feels a prickly green feeling in her tummy. “Nobody ever claps for me,” she mutters. Plop! A little green frog hops up onto her head and sits there.',
  '“Zara is so tall. Zara is so pink. Zara is so twirly.” Plop, plop, plop! With every jealous thought, another little green frog hops up onto Hattie’s head.',
  '“Ribbit! Not fair! Ribbit! Not fair!” the frogs croak, all together. They’re so loud that Hattie can’t hear the music, or her friends, or anything at all.',
  'Soon there’s a wobbly tower of frogs on Hattie’s head, even taller than Zara! The tower sways from side to side, and the frogs croak louder and louder.',
  'Then the frog tower wobbles, tips and comes crashing down. SPLASH! Frogs tumble into the pond, onto the cake and into the tortoise’s drums. The party stops.',
  '{name} notices something. The frogs only hop on when Hattie keeps her feelings squished up inside. “Hattie,” says {name} gently, “maybe you could tell Zara how you feel.”',
  'Hattie takes a breath. “Zara, I felt jealous. I wish I could dance like you.” Zara blinks. “Really? I wish I could blow giant bubbles underwater like you!” The frogs go very quiet.',
  'So Hattie teaches Zara how to blow bubbles, and Zara teaches Hattie how to twirl. The frogs hop happily away, all except one tiny frog, who stays to sing in their new band.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go to the Pond Party to see their friend Hattie the hippo. There are paper lanterns on the lily pads, a cake shaped like a water lily and a tortoise playing the drums.',
  'There’s a new friend at the party this year: Zara the flamingo. She twirls on one long leg, round and round, as graceful as a ballerina, and everyone claps and cheers. “Ooh! Ahh! Again, again!”',
  'Hattie feels a prickly green feeling creeping into her tummy. “Nobody ever claps for me,” she mutters. Plop! A little green frog hops up onto her head and sits there, blinking.',
  '“Zara is so tall. Zara is so pink. Zara is so twirly.” Plop, plop, plop! With every jealous thought, another little green frog hops up and sits on top of the last one.',
  '“Ribbit! Not fair! Ribbit! Not fair!” the frogs croak, all together. They’re so loud that Hattie can’t hear the music, or her friends, or anything else at all. Just “Not fair!”',
  'Soon there’s a wobbly tower of frogs on Hattie’s head, even taller than Zara! The tower sways from side to side like a tree in the wind, and the frogs croak louder and louder.',
  'Then the frog tower wobbles, tips and comes crashing down. SPLASH! Frogs tumble into the pond, onto the cake and right into the tortoise’s drums. The whole party stops and stares.',
  '{name} notices something important. The frogs only hop on when Hattie keeps her feelings squished up inside. “Hattie,” says {name} gently, “maybe you could tell Zara how you really feel.”',
  'Hattie takes a big breath. “Zara, I felt jealous of you. I wish I could dance like you do.” Zara blinks in surprise. “Really? I wish I could blow giant bubbles underwater like you!” The frogs go very, very quiet.',
  'So Hattie teaches Zara how to blow bubbles, and Zara teaches Hattie how to twirl. The frogs hop happily away into the reeds, all except one tiny frog, who stays to sing in their brand-new band.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny go to the summer Pond Party to see their good friend Hattie the hippo. There are paper lanterns floating on the lily pads, a cake shaped like a water lily and an old tortoise playing the drums.',
  'There’s a new friend at the party this year: Zara the flamingo. She twirls on one long leg, round and round, as graceful as a ballerina, and everyone claps and cheers. “Ooh! Ahh! Again, again!” They don’t seem to want to stop clapping.',
  'Hattie feels a prickly green feeling creeping into her tummy, like nettles. “Nobody ever claps for me,” she mutters into the water. Plop! A little green frog hops up onto her head and sits there, blinking its big gold eyes.',
  '“Zara is so tall. Zara is so pink. Zara is so twirly, and everybody likes her best.” Plop, plop, plop! With every jealous thought, another little green frog hops up and sits on top of the last one.',
  '“Ribbit! Not fair! Ribbit! Not fair!” the frogs croak, all together. They’re so loud that Hattie can’t hear the music, or her friends, or anything else at all. Just “Not fair! Not fair!” over and over.',
  'Soon there’s a wobbly tower of frogs on Hattie’s head, even taller than Zara! The tower sways from side to side like a tree in a storm, and the frogs croak louder and louder until the lanterns rattle.',
  'Then the frog tower wobbles, tips and comes crashing down. SPLASH! Frogs tumble into the pond, onto the lily cake and right into the tortoise’s drums with a BOOM. The whole party stops and stares at Hattie.',
  '{name} notices something important. The frogs only hop on when Hattie keeps her feelings squished up inside, where they can’t get out. “Hattie,” says {name} gently, “maybe you could tell Zara how you really feel.”',
  'Hattie takes a big breath. “Zara, I felt jealous of you. I wish I could dance like you do.” Zara blinks in surprise, then laughs kindly. “Really? I wish I could blow giant bubbles underwater like you! I’ve been watching you all night.” The frogs go very, very quiet.',
  'So Hattie teaches Zara how to blow wobbly bubbles, and Zara teaches Hattie how to twirl, which makes an enormous splash. The frogs hop happily away into the reeds, all except one tiny frog, who stays to sing in their brand-new band.',
];

export default {
  id: 'hippo-and-the-green-frog-feeling',
  title: 'The Hippo and the Green Frog Feeling',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'At the Pond Party, everyone claps for Zara the twirling flamingo. Hattie the hippo feels jealous, and plop! A green frog hops onto her head. Then another, and another!',
  lesson: 'Jealous feelings grow when we hide them, and get smaller when we share them kindly.',
  artStyle:
    'Lush, funny picture-book art in rich watercolor and gouache with exaggerated scale: a summer lily pond at dusk with paper lanterns floating on lily pads, a water-lily-shaped cake, an old tortoise on drums, a big gentle hippo with a teetering tower of little green frogs stacked on her head taller than a pink twirling flamingo, frogs tumbling into the pond with a splash, a hippo blowing giant wobbly bubbles underwater and attempting a twirl with a huge splash, one tiny frog singing in a band. Lily pad greens, flamingo pinks, lantern gold and twilight blue. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Warm, silly and clear.',
  scenes: [
    'A lily pond party at dusk with lanterns; the child, Lumi the orange fox and Dream the white bunny greeting Hattie the hippo.',
    'Zara the pink flamingo twirling on one leg; everyone clapping.',
    'Hattie looking glum as a little green frog hops onto her head.',
    'More frogs hopping on, stacking up.',
    'The frogs croaking loudly; Hattie unable to hear the music.',
    'A tall wobbly frog tower on Hattie’s head, taller than Zara.',
    'The frog tower crashing down with a splash onto the cake and drums.',
    'The child gently talking to Hattie at the water’s edge.',
    'Hattie and Zara talking; Zara admiring Hattie’s underwater bubbles; the frogs quiet.',
    'Hattie twirling with a big splash, Zara blowing bubbles, and one tiny frog singing in their band.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} do about the first little frog: ask it its name, or give it a fly-shaped cookie?',
      options: [
        {
          icon: '🐸',
          label: 'Ask its name',
          line: '“What’s your name?” asks {name}. “Not Fair,” croaks the frog.',
        },
        {
          icon: '🍪',
          label: 'Give a cookie',
          line: '{name} offers a cookie. The frog sniffs it and croaks, “Not fair!”',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} try to steady the frog tower: hold it straight, or sing to keep the frogs still?',
      options: [
        {
          icon: '🖐️',
          label: 'Hold it straight',
          line: '{name} reaches up to hold the tower straight. But it’s just too tall!',
        },
        {
          icon: '🎵',
          label: 'Sing to them',
          line: '{name} sings a calm song. But the frogs croak right over it!',
        },
      ],
    },
  ],
} satisfies StarterStory;
