import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Nobody sees me, {name}.',
  'A boring lump.',
  'A LION suit!',
  'Roar? Shh!',
  'Sheep run! Wow!',
  'Big bun! Tail…',
  'Ha, lump!',
  'Roar, please!',
  'HEE-HAW! Dimsby?!',
  'My sleep-suit!',
  'Here, Leopold.',
  'A moth! Wings!',
  'Soft hee-haw…',
  'Shh. Sleepy.',
  'Goodnight, donkey.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on a farm at night with Dimsby the donkey. “Nobody ever looks at me,” says Dimsby. “I do,” says Olwen the owl.',
  'There’s a little brown lump on the gate. “What a boring lump,” says Dimsby. “Wait and see,” says Olwen. “There’s something inside.”',
  'There’s a lion suit on the washing line! “If I put it on, I’ll be a LION!” says Dimsby. “Everyone will look at me!”',
  'Dimsby puts on the suit. “ROAR?” he says. “Shh,” says Olwen. “You sound like a donkey. Don’t talk!”',
  'The sheep think he’s a real lion! They all move back. They give him the best seat.',
  'The geese give him the biggest bun. “I love being a lion!” says Dimsby. “I can see the ribbon on your donkey tail,” says Olwen.',
  'Dimsby walks past the gate. “You’re still just a lump,” he says to the lump. “But I’m a LION!” “Hmm,” says Olwen.',
  '“Mister Lion!” say the little pigs. “Please ROAR for us! Then we’ll light all the lanterns!” “Oh no,” says Dimsby. He can’t roar.',
  'Dimsby takes a big breath. “HEE-HAW!” Everybody stares at him. “DIMSBY? Is that YOU?”',
  'Dimsby wants to hide. Then a tiny lion comes. He’s sad. “That’s my suit,” he says. “I need it to go to sleep.”',
  'Dimsby takes off the suit and gives it back. {name} sees a name in it. It says LEOPOLD. That’s the little lion!',
  'Crack! The lump on the gate opens up. Out comes a pretty moth! “It has wings!” says Dimsby. “It grew them all by itself,” says Olwen.',
  '“Can someone sing to me?” asks Leopold. “I can only say hee-haw,” says Dimsby. “Then say it very softly,” says {name}.',
  '“Hee… haw… hush.” Leopold falls asleep. The sheep fall asleep too. They like Dimsby’s real voice!',
  '“Goodnight, Olwen.” “Goodnight, Dimsby. You’re the best donkey on the farm.” “…Hee-haw.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} holds a lantern. “Nobody ever notices a donkey,” sighs Dimsby. “I do,” says Olwen the owl. “You’re on my tail.”',
  '“Look, Olwen. A boring brown lump on the gate.” “It’s a chrysalis. Something is growing inside it. Wait and see.” “Lumps don’t DO anything.”',
  'On the washing line hangs a lion sleep-suit with a woolly mane. “Olwen! I can be a LION!” “That’s somebody’s pyjamas.”',
  'Dimsby wriggles into the lion suit. “ROAR?” “Hm. Here is a tip,” says Olwen. “Don’t talk. At all.” “Mm-hm!”',
  'The sheep see a lion and shuffle back politely. They give him the best seat. “Did you SEE that?” “I saw.”',
  'The geese bring him the biggest moonberry bun. “Being a lion is the best!” “Your ribbon tail is showing.”',
  'Dimsby struts past the gate. “Ha! Still a lump, lump? Look at me, I’m a LION!” Olwen says, “Hm.”',
  'The piglets squeal, “Mister Lion, please ROAR, and then we’ll light the lanterns!” Dimsby gulps. Donkeys can’t roar. “Olwen, I’m nervous.” “Oh dear.”',
  'Dimsby takes a huge breath. “HEE-HAW!” Everyone stares. “DIMSBY?” Olwen nods. “I’d have believed it, until the hee-haw.”',
  'Dimsby hides behind the mane. Then a small voice sniffs, “Excuse me. That’s my sleep-suit. I can’t sleep without it.” It’s a tiny lion cub!',
  'Dimsby wriggles out and hands it back. {name} reads the label: “This suit belongs to Leopold.” The cub hugs it tight.',
  'Crack! The lump on the gate opens. Out comes a moon moth with glowing wings. “It didn’t borrow wings!” “No. It grew them.”',
  'Leopold yawns. “Can someone sing?” “I can only hee-haw,” says Dimsby. “Then do a soft one,” says {name}.',
  '“Hee… haw… hush…” The lanterns glow low. Leopold falls asleep. So do the sheep. “They’re listening to ME.” “Hm. Imagine that.”',
  '“Goodnight, Olwen.” “Goodnight, donkey.” “Just donkey?” “The best donkey on the farm.” Then a tiny, sleepy “…hee-haw.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Lantern Night at Puddlecote Farm, and {name} holds a lantern on the fence. “Nobody ever notices a donkey,” sighs Dimsby Haybottle. “I do,” says Olwen the owl. “You’re standing on my tail.”',
  '“Look, Olwen. A boring brown lump on the gatepost.” “It’s a chrysalis,” says Olwen. “Wait and see.” Dimsby snorts. “Lumps don’t DO anything. Lumps just… lump.”',
  'On the washing line hangs a lion sleep-suit with a big woolly mane hood. “Olwen! If I wear that, I’ll be a LION!” “That’s somebody’s pyjamas, Dimsby.” “Lion pyjamas!”',
  'Dimsby wriggles in. The mane flops over his floppy ear. “ROAR?” Olwen blinks slowly. “Here is a tip. Don’t talk. At all. Not one word.” “Mm-hm!” says Dimsby.',
  'The sheep see a lion and shuffle back very politely. “After you, sir.” They give him the best seat by the lantern pond. “Olwen! Did you SEE that?” “I saw.”',
  'The geese bring him the biggest moonberry bun on the plate. “Being a lion is the best!” Olwen tilts her head. “Your tail is showing. With a ribbon.” “Lions have ribbons. Sometimes.”',
  'Dimsby struts past the gatepost with crumbs on his mane. “Ha! Still a lump, lump? Look at me. I’m a LION now. What are YOU?” Olwen only says, “Hm.”',
  'The piglets squeal, “Mister Lion! Please ROAR to light the lanterns!” Everyone turns to look. Dimsby gulps. “Olwen… I’m nervous. You know what happens when I’m nervous.” “Oh dear.”',
  'Dimsby takes an enormous breath. “HEE-HAW!” The whole farm stares. “…DIMSBY?” Olwen nods. “I’d have believed you were a lion, Dimsby. Right up until the hee-haw.”',
  'Dimsby pulls the mane over his eyes. “I just wanted to be noticed.” “Everyone noticed,” says Olwen. Then a small voice sniffs, “Excuse me. That’s my sleep-suit.” It’s a tiny lion cub!',
  'Dimsby wriggles out, red-eared, and hands it back. {name} reads the label sewn inside: “This suit belongs to Leopold.” Leopold hugs it. “I can’t sleep without it.”',
  'Crack! The lump on the gatepost splits open. Out climbs a moon moth with wings that glow like lanterns. “Olwen! It didn’t borrow those wings!” “No,” says Olwen. “It grew its own.”',
  'Leopold yawns a tiny yawn. “Can someone sing me to sleep?” “I can only hee-haw,” mumbles Dimsby. “Then try a very soft one,” says {name}. “Like a whisper.”',
  '“Hee… haw… hush…” The lanterns glow low. Leopold curls up in his suit. The sheep nod. The geese tuck in. “Olwen,” whispers Dimsby, “they’re listening to ME.” “Hm. Imagine that.”',
  '“Goodnight, Olwen.” “Goodnight, donkey.” “Just donkey?” Olwen smiles. “The best donkey on Puddlecote Farm.” And one tiny, sleepy “…hee-haw” floats into the dark.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Lantern Night at Puddlecote Farm, and {name} holds a lantern on the fence. “Nobody ever notices a donkey,” sighs Dimsby Haybottle, chewing a dandelion stalk. “I do,” says Olwen the owl, the farm’s lamplighter. “You’re standing on my tail.”',
  '“Look, Olwen. A boring brown lump on the gatepost.” “It’s a chrysalis,” says Olwen. “Wait and see.” Dimsby snorts. “Lumps don’t DO anything. Lumps just sit there… lumping.”',
  'On the washing line hangs a lion sleep-suit, with a big woolly mane hood and little paw-print feet. “Olwen! If I wear that, I’ll be a LION!” “That’s somebody’s pyjamas, Dimsby.” “LION pyjamas!”',
  'Dimsby wriggles in. The mane flops over his one floppy ear. “ROAR?” Olwen blinks slowly. “Here is a tip. Don’t talk. At all. Not one single word.” “Mm-hm!” says Dimsby, through his enormous teeth.',
  'The sheep see a lion and shuffle back very, very politely. “After you, sir. Mind the puddle, sir.” They give him the best seat by the lantern pond. “Olwen! Did you SEE that?” “I saw.”',
  'The geese bring him the biggest moonberry bun on the plate. “Being a lion is the best thing ever!” Olwen tilts her head. “Your tail is showing. With a red ribbon on it.” “Lions have ribbons. Sometimes.”',
  'Dimsby struts past the gatepost with crumbs all over his mane. “Ha! Still a lump, lump? Look at me. I’m a LION now. What are YOU going to be?” Olwen only says, “Hm.”',
  'The piglets squeal, “Mister Lion! Please give a big ROAR to light the lanterns!” Every face turns to look. Dimsby gulps. “Olwen… I’m nervous. You know what pops out when I’m nervous.” “Oh dear.”',
  'Dimsby takes an enormous, wobbly breath. “HEE-HAW!” The whole farm stares. A goose drops her bun. “…DIMSBY?” Olwen nods. “I’d have believed you were a lion, Dimsby. Right up until the hee-haw.”',
  'Dimsby pulls the mane down over his eyes. “I just wanted to be noticed.” “Everyone noticed,” says Olwen. Then a small voice sniffs, “Excuse me. That’s my sleep-suit.” It’s a tiny lion cub, shivering in a vest!',
  'Dimsby wriggles out, red to the tips of his ears, and hands it back. {name} reads the label sewn inside: “This suit belongs to Leopold.” Leopold hugs it tight. “I can’t sleep without it.”',
  'Crack! The lump on the gatepost splits open. Out climbs a moon moth with wings that glow like little lanterns. “Olwen! The lump! It didn’t borrow those wings from anyone!” “No,” says Olwen. “It grew its own.”',
  'Leopold yawns a very tiny yawn. “Can someone sing me to sleep?” “I can only hee-haw,” mumbles Dimsby, looking at his hooves. “Then try a very soft one,” says {name}. “Like a whisper with ears.”',
  '“Hee… haw… hush…” The lanterns glow low and gold. Leopold curls up in his suit. The sheep nod. The geese tuck their heads in. “Olwen,” whispers Dimsby, “they’re listening to ME. The real me.” “Hm. Imagine that.”',
  '“Goodnight, Olwen.” “Goodnight, donkey.” “Just donkey?” Olwen smiles. “The best donkey on Puddlecote Farm.” The moon moth flutters past the lanterns, and one tiny, sleepy “…hee-haw” floats off into the dark.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Lantern Night at Puddlecote Farm, and {name} holds a paper lantern on the fence. “Nobody ever notices a donkey,” sighs Dimsby Haybottle, chewing a dandelion stalk. “I do,” says Olwen the owl, the farm’s lamplighter, without looking up. “You’re standing on my tail.”',
  '“Look, Olwen. A boring brown lump on the gatepost.” “It’s a chrysalis,” says Olwen. “Wait and see.” Dimsby snorts. “Lumps don’t DO anything. Lumps just sit there… lumping. Nobody notices a lump either.”',
  'On the washing line hangs a lion sleep-suit, with a big woolly mane hood and little paw-print feet. “Olwen! If I wear that, I’ll be a LION! Lions get noticed!” “That’s somebody’s pyjamas, Dimsby.” “LION pyjamas!”',
  'Dimsby wriggles in, back legs first. The mane flops over his one floppy ear. “ROAR?” Olwen blinks very slowly. “Here is a tip. Don’t talk. At all. Not one single word.” “Mm-hm!” says Dimsby, through his enormous front teeth.',
  'The sheep see a lion and shuffle back very, very politely. “After you, sir. Mind the puddle, sir. Lovely mane, sir.” They give him the best seat by the lantern pond. “Olwen! Did you SEE that?” “I saw.”',
  'The geese bring him the biggest moonberry bun on the plate, still warm. “Being a lion is the best thing that has ever happened!” Olwen tilts her head. “Your tail is showing. With a red ribbon on it.” “Lions have ribbons. Sometimes.”',
  'Dimsby struts past the gatepost with crumbs all over his mane. “Ha! Still a lump, lump? Look at me. I’m a LION now. What are YOU ever going to be?” The lump says nothing. Olwen only says, “Hm.”',
  'The piglets squeal, “Mister Lion! Please give a big ROAR to light the lanterns!” Every face on the farm turns to look. Dimsby gulps. “Olwen… I’m nervous. You know what pops out when I’m nervous.” “Oh dear. Oh dear, dear.”',
  'Dimsby takes an enormous, wobbly breath. “HEE-HAW!” The whole farm stares. A goose drops her bun. A piglet drops his jaw. “…DIMSBY?” Olwen nods. “I’d have believed you were a lion, Dimsby. Right up until the hee-haw.”',
  'Dimsby pulls the mane down over his eyes. “I just wanted to be noticed.” “Everyone noticed,” says Olwen kindly. Then a small voice sniffs from the hedge, “Excuse me. That’s my sleep-suit.” It’s a tiny lion cub, shivering in a vest!',
  'Dimsby wriggles out, red to the tips of both ears, and hands it back. {name} reads the label sewn inside the collar: “This suit belongs to Leopold.” Leopold hugs it tight. “I can’t sleep without it. I looked everywhere.”',
  'Crack! The lump on the gatepost splits open. Out climbs a moon moth with soft wings that glow like little lanterns. “Olwen! The lump! It didn’t borrow those wings from anyone!” “No,” says Olwen. “It grew its own. From the inside.”',
  'Leopold yawns a very tiny yawn, the kind with a squeak at the end. “Can someone sing me to sleep?” “I can only hee-haw,” mumbles Dimsby, looking at his hooves. “Then try a very soft one,” says {name}. “Like a whisper with ears.”',
  '“Hee… haw… hush…” The lanterns glow low and gold. Leopold curls up in his suit. The sheep nod. The geese tuck their heads under their wings. “Olwen,” whispers Dimsby, “they’re listening to ME. The real me.” “Hm. Imagine that.”',
  '“Goodnight, Olwen.” “Goodnight, donkey.” “Just donkey?” Olwen smiles, which owls almost never do. “The best donkey on Puddlecote Farm.” The moon moth flutters past the lanterns, and one tiny, sleepy “…hee-haw” floats off into the dark.',
];

export default {
  id: 'dimsby-haybottle-is-a-lion-now',
  title: 'Dimsby Haybottle Is a Lion Now (Hee-Haw)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'oops-to-wow'],
  source: { tale: "The Ass in the Lion's Skin", origin: "Aesop's Fables (Townsend no. 252)" },
  blurb:
    'Dimsby the donkey borrows a lion sleep-suit off the washing line and finally gets noticed: best seat, biggest bun, very polite sheep. Then the piglets ask for a roar, and something else pops out. A sleepy Lantern Night story with {name}, a deadpan owl and a lump that turns out to be wonderful.',
  lesson: 'A costume can’t make you someone else, and the real you is worth hearing anyway.',
  artStyle:
    'Soft night-time watercolor with colored-pencil edges, deep indigo skies, warm gold lantern glow and a big pale moon over Puddlecote Farm: a wooden fence, a gatepost, a washing line, a lantern pond, haystacks and a sleepy barn. Dimsby Haybottle is a grey-brown donkey with one ear that stands up and one that flops, enormous front teeth, a dandelion stalk usually in his mouth, and a braided tail tied with a red ribbon. The lion sleep-suit is mustard yellow with a huge woolly orange mane hood and paw-print feet; on Dimsby it is far too short, so his hooves, teeth and ribbon tail always poke out. Olwen is a small, neat barn owl with one feather sticking up like a question mark, carrying a long brass lamplighter’s pole, unimpressed eyes half-closed. Leopold is a tiny, round lion cub with a tuft on his head, first in a white vest, then in his own sleep-suit. The chrysalis is a plain brown lump on the gatepost in every scene until it opens into a pale green moon moth with softly glowing wings. Sheep, geese and piglets are round and polite. Colors dim and soften page by page toward the end.',
  scenes: [
    'Lantern Night at Puddlecote Farm: the child holding a paper lantern on the fence, Dimsby sighing with a dandelion in his mouth, standing on Olwen the owl’s tail.',
    'Dimsby peering at a plain brown chrysalis on the gatepost; Olwen beside him, unimpressed.',
    'A washing line with a lion sleep-suit with a woolly mane hood; Dimsby’s eyes huge with delight.',
    'Dimsby squeezed into the too-short lion suit, teeth and hooves poking out, trying a roar; Olwen blinking slowly.',
    'Round sheep shuffling back politely and offering the best seat by the lantern pond to the “lion”.',
    'Geese presenting the biggest moonberry bun; a red-ribboned donkey tail swishing out of the back of the suit.',
    'Dimsby strutting past the chrysalis with crumbs in his mane, nose in the air.',
    'Piglets squealing and pointing at the unlit lanterns; every animal turning to stare; Dimsby gulping.',
    'Dimsby’s enormous HEE-HAW drawn in big wobbly letters; a goose dropping her bun; the whole farm staring.',
    'Dimsby hiding under the mane; a tiny lion cub in a white vest peeking out of the hedge.',
    'Dimsby handing the suit to Leopold; the child pointing at the name label inside the collar.',
    'The chrysalis splitting open and a pale green moon moth unfolding glowing wings; Dimsby and Olwen staring.',
    'Leopold yawning in his suit; Dimsby looking at his hooves; the child miming a whisper.',
    'Dimsby humming softly, lanterns glowing low; Leopold, sheep and geese drifting off to sleep.',
    'The farm asleep under the moon; Olwen with a rare small smile; the moon moth fluttering past; a tiny “hee-haw” drifting from Dimsby.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Dimsby’s ribbon tail is poking out of the lion suit! What should {name} whisper: “Tuck it in!” or “Lions don’t wear ribbons!”?',
      options: [
        {
          icon: '🎀',
          label: 'Tuck it in!',
          line: '“Tuck it in!” whispers {name}. Dimsby swishes the ribbon out of sight. Mostly.',
        },
        {
          icon: '🦁',
          label: 'No ribbons on lions!',
          line: '“Lions don’t wear ribbons!” whispers {name}. Dimsby pretends not to hear.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Leopold is getting sleepy. Should {name} make a soft hay pillow, or hang a little night-light lantern?',
      options: [
        {
          icon: '🌾',
          label: 'A hay pillow',
          line: '{name} plumps up a soft pillow of hay for Leopold.',
        },
        {
          icon: '🏮',
          label: 'A night-light lantern',
          line: '{name} hangs a little lantern by the hay, low and glowing.',
        },
      ],
    },
  ],
} satisfies StarterStory;
