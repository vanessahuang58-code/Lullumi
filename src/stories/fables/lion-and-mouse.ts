import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'No keys! Go away, {name}.',
  'Do NOT turn the page.',
  'BOING! My nose!',
  'Got you, mouse!',
  'Don’t say please, {name}!',
  'Fine. Go. Shoo.',
  'Don’t follow me.',
  'Not stuck. Resting.',
  'Roar, {name}! ROAR!',
  'Boing! Boing! Pinchkin!',
  'Nibble, nibble, nibble.',
  'Free! Jingle… keys?',
  'I was wr… wrong.',
  'Stay for tea, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Oh. It’s you, {name}. Go away! I’m Grumbold. I’m a lion, and I lost my keys. Don’t look at my big hair.',
  'Now I can’t get into my house. So I’ll take a nap right here. Do NOT turn the page!',
  'You turned it! BOING! Something tiny just jumped on my nose! That’s your fault, {name}.',
  'Got you! It’s Pinchkin the mouse. “Please let me go!” she says. “I’ll help YOU one day!”',
  'Ha! You’re so little! How can a mouse help a lion? Don’t you say “please,” {name}. Oh. You said it.',
  'Fine. You can go, mouse. But I don’t need any help. I’m a LION!',
  'Now I’m going to go and look for my keys. Don’t come with me, {name}. Hey, you’re coming with me!',
  'Oh. This is a net. It’s to catch plums, and it’s very sticky. I’m not stuck! I’m just having a rest. Upside down.',
  'All right, I AM stuck. Help me, {name}! We have to roar, so that someone can hear us. One, two, three… ROAR!',
  'Boing! Boing! Who’s that? It’s Pinchkin! “I heard someone roar,” she says. “I’m here to help!”',
  'Pinchkin’s machine didn’t work! So she uses her teeth on the net. Nibble, nibble, nibble.',
  'I’m out! Pinchkin runs up into my hair. Jingle! What’s that? Oh. My keys were in my hair all along.',
  'I said that a mouse can’t help a lion. I was wr… I was wr… I was WRONG. Thank you, Pinchkin.',
  'Now I can get into my house. You can go now, {name}. Or you can stay and have tea with us. I’d like that.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Oh. A reader. This is not a good time, {name}. I am Grumbold the lion, and I have lost my keys. Stop pointing at my mane.',
  'I am locked out of my den, so I will nap right here. Whatever you do, do NOT turn the page.',
  'You turned it. BOING! BOING! Now something tiny with goggles has bounced across my nose. This is your fault, {name}.',
  'Got her! This is Pinchkin. She invents things. Loudly. “Please let me go,” squeaks Pinchkin, “and one day I will help YOU!”',
  'HA! Help ME? She is the size of a crumb. Don’t you dare say “let her go.” …You said it. Well, you didn’t say “please.”',
  'Fine. FINE. Off you go, crumb. I have never needed help in my whole life. I am a LION.',
  'Now I will search the Plum Orchard for my keys. Do not follow me, {name}. …You’re following me. I can hear the pages.',
  'This is the sticky plum-catching net. I am not stuck. I walked in on purpose. I am resting. Upside down.',
  'All right, I am a bit stuck. Roaring is embarrassing. Could you do it, {name}? One… two… three… ROAR! Louder!',
  'Nothing. I live in a net now. Wait. Boing… boing… “Did somebody roar?” It’s Pinchkin! It was {name} who roared, by the way.',
  '“I’ll use my teeth,” says Pinchkin. Nibble, nibble. Could you nibble faster? “Could you be less grumpy?” No. “Then no.”',
  'SNAP! I’m free! Pinchkin climbs through my mane and… jingle. “Are these your keys?” …Those were NOT there before.',
  'I said a tiny mouse could never help a lion. I was wr… wro… WRONG. There. Even the littlest friend can be the biggest help.',
  'So I unlocked my den. You can go now, {name}. …Or stay for tea. I don’t mind. Now, where are my glasses?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh, wonderful. A reader. This is not a good time, {name}. I am Grumbold Thistlemane, I have lost the keys to my den, and I have looked everywhere. Stop pointing at my mane.',
  'I did check my mane. I checked it last spring. Now I am locked out, so I am going to nap right here. Whatever you do, do NOT turn the page.',
  'You turned it. And now look. BOING! BOING! Something tiny with goggles and springs on its shoes has bounced across my nose. My NOSE, {name}. This is your fault.',
  'Got her. This is Pinchkin Whizzlebolt. She is a mouse. She invents things, loudly, near my head. “Sorry!” squeaks Pinchkin. “Please let me go, and one day I promise I will help YOU!”',
  'HA! Help ME? She is the size of a crumb. Now, {name}, I know that look. Don’t you dare say “let her go.” …You said it. Well, you didn’t say “please.”',
  'Fine. FINE. Paw up. Off you go, crumb. “A promise is a promise!” calls Pinchkin. Yes, yes. I have never needed help in my whole life. I am a LION.',
  'Right. Keys. I shall search the Plum Orchard. Do not follow me, {name}. I work alone. …You’re following me. I can hear the pages. And stop telling me to look in my mane.',
  'Ah. This is the orchard’s plum-catching net. It is sticky with jam. I am not stuck. I walked into it on purpose, and now I am resting. Upside down.',
  'All right. I am a tiny bit stuck. I would roar for help, but it’s embarrassing. Could you do it, {name}? Big breath. One… two… three… ROAR! …Louder.',
  'Nothing. Nobody is coming and I live in a net now. Wait. Boing… boing… BOING! “Did somebody roar?” It’s Pinchkin! It was {name} who roared, by the way. I just looked brave.',
  'So much for gadgets. “I’ll use my teeth!” says Pinchkin. Nibble, nibble, nibble. Could you nibble faster? “Could you be less grumpy?” No. “Then no.” She is very small and very bossy.',
  'SNAP. The last string goes, and I’m free! Pinchkin climbs through my mane to pull off the jammy bits, and… jingle. “Grumbold, are these your keys?” …Those were NOT there before.',
  'I’m only saying this once. I said a mouse the size of a crumb could never help a lion. I was wr… wro… WRONG. There. Even the littlest friend can be the biggest help.',
  'So I unlocked my den, and Pinchkin made herself a tiny door next to mine. You can go now, {name}. …Or stay for tea. I don’t mind. Has anybody seen my glasses?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh, wonderful. A reader. Listen, {name}, this is not a good time. I am Grumbold Thistlemane, I have lost the keys to my den, and I have looked everywhere. Under the rock. In the teapot. Stop pointing at my mane.',
  'I did check my mane, thank you. I checked it last spring. So now I am locked out, and I am going to nap right here in the grass. Whatever you do, do NOT turn the page.',
  'You turned it. And now look what’s happened. BOING! BOING! Something tiny with goggles and springs on its shoes has just bounced across my nose. My NOSE, {name}. This is your fault.',
  'Got her. Under my paw. This is Pinchkin Whizzlebolt. She is a mouse. She invents things, loudly, usually near my head. “Sorry about your nose!” squeaks Pinchkin. “Please let me go, and one day I promise I will help YOU!”',
  'HA! Did you hear that? Help ME? She is the size of a crumb. Now, {name}, I know that look. Don’t you dare say “let her go.” …You said it. Well, you didn’t say “please.”',
  'Fine. FINE. Paw up. Off you go, crumb. “Thank you! A promise is a promise!” calls Pinchkin, boinging away. Yes, yes. I have never needed help in my whole life. Not once. I am a LION.',
  'Right. Keys. I shall search the Plum Orchard, because I was there on Monday. Do not follow me, {name}. I work alone. …You’re following me. I can hear the pages. And stop telling me to look in my mane.',
  'Ah. Now. This is the orchard’s plum-catching net. It is extremely sticky with jam. I am not stuck. I walked into it on purpose, and now I am resting in it. Upside down. Lions do this.',
  'All right. I am a tiny bit stuck. Don’t stare. I would roar for help myself, but it’s embarrassing. Could you do it, {name}? Big breath. On three. One… two… three… ROAR! …Louder.',
  'Nothing. Lovely. Nobody is coming and I live in a net now. Wait. Boing… boing… BOING! “Did somebody roar?” It’s the crumb! It’s Pinchkin! It was {name} who roared, by the way. I just lay here looking brave.',
  'So much for gadgets. “No problem,” says Pinchkin. “I’ll use my teeth!” Nibble, nibble, nibble. Could you nibble faster? “Could you be less grumpy?” No. “Then no.” She is very small and very bossy. I am starting to like her.',
  'SNAP. The last string goes, and I’m free! Pinchkin climbs through my mane to pull off the jammy bits, and… jingle. “Grumbold, are these your keys?” …Those were NOT there before. Don’t look at me like that, {name}.',
  'I have something to say, and I’m only saying it once. I said a mouse the size of a crumb could never help a lion. I was wr… I was wro… WRONG. There. Even the littlest friend can be the biggest help.',
  'So I unlocked my den, and Pinchkin made herself a tiny door next to the big one. You can go now, {name}. Book’s over. …Or stay for tea. I don’t mind either way. Now, has anybody seen my glasses?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Oh, wonderful. A reader. Listen, {name}, this is not a good time. I am Grumbold Thistlemane, I have lost the keys to my den, and I am in a MOOD. I have looked everywhere. Under the rock. In the teapot. Everywhere. Stop pointing at my mane.',
  'I did check my mane, thank you. I checked it last spring. So now I am locked out, and I am going to nap right here in the grass until those keys feel sorry and come back. Whatever you do, do NOT turn the page.',
  'You turned it. And now look what’s happened. BOING! BOING! BOING! Something tiny with goggles and springs on its shoes has just bounced across my nose. My NOSE, {name}. This is your fault, and I want that written down.',
  'Got her. Under my paw. This is Pinchkin Whizzlebolt. She is a mouse. She invents things, loudly, usually near my head. “Sorry about your nose!” squeaks Pinchkin. “I was testing my Boing Boots. Please let me go, and one day I promise I will help YOU!”',
  'HA! Did you hear that? Help ME? She is the size of a crumb. I have dropped bigger crumbs. Now, {name}, I know that look. Don’t you dare say “let her go.” …You said it. Well, you didn’t say “please.”',
  'Fine. FINE. Paw up. Off you go, crumb. “Thank you! A promise is a promise!” calls Pinchkin, boinging away. Yes, yes. I have never needed help in my whole life. Not once. I am a LION. Lions help themselves. Mostly to seconds.',
  'Right. Keys. I shall search the Plum Orchard, because I was there on Monday, eating. I mean thinking. Do not follow me, {name}. I work alone. …You’re following me. I can hear the pages. And stop telling me to look in my mane. It’s all twigs in there.',
  'Ah. Now. This is the orchard’s plum-catching net. It is extremely sticky with jam. I want to be clear: I am not stuck. I walked into it on purpose, and now I am resting in it. Upside down. With a plum on my ear. Lions do this. Look it up.',
  'All right. I am a tiny bit stuck. Don’t stare. I would roar for help myself, but it’s embarrassing, and also there is a plum in the way. Could you do it, {name}? Big breath. On three. One… two… three… ROAR! …Louder. I have a reputation.',
  'Nothing. Lovely. Nobody is coming and I live in a net now. Wait. Boing… boing… BOING! “Did somebody roar?” It’s the crumb! It’s Pinchkin! “I brought ALL my inventions!” It was {name} who roared, by the way. I just lay here looking brave.',
  'So much for gadgets. “No problem,” says Pinchkin. “I’ll use the oldest invention of all. Teeth!” Nibble, nibble, nibble. Could you nibble faster? “Could you be less grumpy?” No. “Then no.” She is very small and very bossy, and I am starting to like her. Don’t tell her.',
  'SNAP. The last string goes, and I’m free! Pinchkin climbs through my mane to pull off the jammy bits, and… jingle. “Grumbold, are these your keys?” …Those were NOT there before. Don’t look at me like that, {name}. Fine. You said. You said on page one.',
  'I have something to say, and I’m only saying it once. I said a mouse the size of a crumb could never help a lion. I was wr… I was wro… Shake the book, {name}, it’s stuck. WRONG. There. Even the littlest friend can be the biggest help. Thank you, Pinchkin.',
  'So I unlocked my den, and Pinchkin made herself a tiny door next to the big one, with a doorbell that goes boing. You can go now, {name}. Book’s over. …Or stay for tea. I don’t mind either way. (Stay.) Now, has anybody seen my glasses?',
];

export default {
  id: 'lion-and-mouse',
  title: 'Grumbold Thistlemane Has NOT Lost His Keys',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'grumpy-heart', 'small-outsmarts-big'],
  source: { tale: 'The Lion And The Mouse', origin: "Aesop's Fables (Townsend no. 1)" },
  blurb:
    'A very grumpy lion with a mane full of twigs tells {name} to go away, stop turning pages, and stop pointing at his mane. Then a tiny inventor mouse bounces across his nose, and he ends up needing both of them.',
  lesson: 'Be kind to everyone, because even the littlest friend can be the biggest help.',
  artStyle:
    'Bold ink line and loose watercolor wash on cream paper, with big expressive faces and plenty of empty space, like a picture book where the character looks straight out at the reader. Grumbold Thistlemane is a large, rumpled, sandy-gold lion with heavy frowning eyebrows and a huge messy mane stuffed with twigs, leaves, a feather, a teaspoon and a sock; from page 1 a ring of three brass keys hangs clearly in the back of his mane where he cannot see it, and on the last page his round reading glasses sit on top of his head. He always looks at the reader, usually crossly. Pinchkin Whizzlebolt is a tiny grey mouse with oversized round brass goggles, a yellow tool belt, a patched backpack of gadgets and Boing Boots (little red boots with springs). The setting is dry golden grassland on a planet with two small suns, a round green door in a hill for the den, and the Plum Orchard, where a wide purple-stained net hangs under the trees to catch falling plums. Palette: sandy gold, plum purple, grass green, a pop of red for the boots. The pictures always contradict what Grumbold says.',
  scenes: [
    'Grumbold the lion glaring out at the reader beside his locked round green door; a ring of keys plainly dangling in the back of his twiggy mane.',
    'Grumbold lying down in the grass with one eye open, a paw pointing sternly at the page corner; the keys glinting in his mane.',
    'A tiny mouse in goggles and spring boots bouncing across Grumbold’s nose, his eyes crossed in outrage.',
    'Pinchkin the mouse held gently under one enormous paw, waving politely; her gadgets spilled on the grass.',
    'Grumbold pointing a claw at the reader with a suspicious squint; Pinchkin looking hopefully out at the reader with paws together.',
    'Grumbold lifting his paw with his nose in the air; Pinchkin boinging away and waving.',
    'Grumbold stomping toward the Plum Orchard, looking back over his shoulder at the reader; new twigs catching in his mane, keys still there.',
    'Grumbold upside down in the sticky purple plum net, tangled all over, a plum on his ear, trying to look relaxed.',
    'Grumbold in the net with a plum in his mouth, counting on his claws to three and looking hopefully at the reader.',
    'Pinchkin bouncing into the orchard with a backpack overflowing with odd gadgets; Grumbold in the net pretending to look brave.',
    'A broken gadget in springs and cogs on the ground; Pinchkin nibbling a net string with her teeth while Grumbold scowls.',
    'Grumbold free, strings on the ground; Pinchkin standing in his mane holding up the ring of keys; Grumbold avoiding the reader’s eye.',
    'Grumbold struggling to say a word, cheeks puffed, the whole page tilted as if shaken; Pinchkin patting his paw.',
    'The round green door open, a tiny mouse door with a spring doorbell beside it, a teapot and three cups set out; Grumbold’s glasses on top of his head.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Grumbold is waiting. How should {name} say “please”: in a big booming voice, or in a tiny whisper?',
      options: [
        {
          icon: '📣',
          label: 'Big booming voice',
          line: 'What a big, booming “PLEASE,” {name}. My whiskers blew back.',
        },
        {
          icon: '🤫',
          label: 'Tiny whisper',
          line: 'What a tiny, whispery “please,” {name}. I had to lean in.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Pinchkin has two inventions in her backpack. Which one should {name} tell Pinchkin to try first: the Snip-O-Matic or the Untangle-Tron?',
      options: [
        {
          icon: '✂️',
          label: 'The Snip-O-Matic',
          line: 'Pinchkin switches on the Snip-O-Matic. Sproing! Clunk. It falls to bits.',
        },
        {
          icon: '🤖',
          label: 'The Untangle-Tron',
          line: 'Pinchkin switches on the Untangle-Tron. Sproing! Clunk. It falls to bits.',
        },
      ],
    },
  ],
} satisfies StarterStory;
