import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Stir, stir, Moon.',
  'No spoon.',
  'Owl? “No spoon.”',
  'Fox? “No spoon.”',
  'Raccoon? “No spoon.”',
  'Bumpy stars.',
  'Hello, {name}.',
  'Who has hands?',
  'Raccoon. Spoon!',
  'Cold paws. Cocoa.',
  'Stir, stir, stir.',
  'Goodnight, spoon.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The Moon has a long silver spoon. Every night, she stirs the sky with it, like soup. That makes the stars go to their places.',
  'Tonight, the Moon looks for her spoon. It is not there!',
  '“Owl, have you seen my spoon?” asks the Moon. “No. I have not,” says Owl.',
  '“Fox, have you seen my spoon?” “No. I have not,” says Fox. “But I heard it go clink.”',
  '“Raccoon, have you seen my spoon?” “No. I have not,” says Raccoon. But Raccoon is hiding something behind his back. Hmm!',
  'The Moon goes on looking. Nobody has stirred the sky, so the stars are all mixed up. They bump into each other. “Ow!”',
  'The Moon sits down by {name}’s window. She is sad. “Somebody took my spoon,” she says.',
  '{name} thinks. You need hands to hold a spoon. Owl has wings. Fox has paws for running. Who has little hands?',
  '“Raccoon has hands!” says {name}. So they go back to see Raccoon. And there is the spoon!',
  '“I’m sorry I took it,” says Raccoon. “I was cold, and I wanted to stir my hot cocoa. I should have asked you.”',
  'The Moon isn’t mad. They all stir the cocoa together and have some. Then the Moon stirs the sky, round and round.',
  'The stars go back to their places. The Moon puts her spoon away. Goodnight, Moon. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The Moon has a long silver spoon. Every night she stirs the sky with it, slowly, so the stars settle.',
  'Tonight the Moon reaches for her spoon. It is not on its hook. She looks under a cloud. Not there either.',
  '“Owl,” says the Moon, “have you seen my spoon?” Owl turns her head all the way around. “No. I have not.”',
  '“Gray Fox, have you seen my spoon?” Gray Fox twitches one ear. “No. I have not. I heard a clink, though.”',
  '“Raccoon, have you seen my spoon?” Raccoon keeps both paws behind his back. “No,” says Raccoon. “I have not.”',
  'The Moon is too polite to stare, so she says thank you and floats on. The stars get lumpy. One says “ow.”',
  'The Moon sits on the roof by {name}’s window. She sighs a long silver sigh. “Somebody took my spoon.”',
  '{name} thinks hard. Owl has feet with claws. Fox has paws for running. A spoon needs hands that can hold.',
  '“Raccoon has clever hands,” says {name}. So they go back. Raccoon is holding a spoon. “Oh,” says the Moon.',
  '“It is cold tonight,” says Raccoon, very small. “I wanted to stir my cocoa. I should have asked. Sorry.”',
  'So they all stir the cocoa together, round and round. Then the Moon stirs the sky, round and round.',
  'The stars settle, soft and even. The spoon goes back on its hook. Raccoon yawns. Everyone sleeps. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The Moon has a long silver spoon. Every night, when the sky is new and fizzy, she stirs it slowly, round and round, so the stars can settle into their places.',
  'Tonight the Moon reaches for her spoon. It is not on its little hook. She looks under a cloud. She looks behind a planet. The spoon is not there.',
  '“Owl,” says the Moon, “have you seen my spoon?” Owl turns her head almost all the way around, the way owls can. “No,” says Owl. “I have not seen a spoon.”',
  '“Gray Fox,” says the Moon, “have you seen my spoon?” Gray Fox twitches one big ear. Foxes can hear the smallest sounds. “No. I have not seen a spoon. I heard a clink.”',
  '“Raccoon,” says the Moon, “have you seen my spoon?” Raccoon keeps both paws behind his back. Something silver is sticking out. “No,” says Raccoon. “I have not seen a spoon.”',
  'The Moon is far too polite to stare at anybody’s paws. So she says thank you and floats on. Without stirring, the stars bump into each other. One of them says “ow.”',
  'The Moon sits down on the roof beside {name}’s window. She lets out a long, silver sigh. “Somebody took my spoon,” she says. “And nobody has seen it.”',
  '{name} thinks about the clues. Owl has feet with sharp claws for perching. Gray Fox has paws for running. A spoon needs hands with fingers that can wrap around and hold on.',
  '“Raccoon has hands like that,” says {name}. So they float back to the old oak. Raccoon is still standing there, holding a spoon. The Moon looks at it. “Oh,” says the Moon. This time, she looks.',
  '“It is very cold tonight,” says Raccoon in a small voice. “I wanted to stir my cocoa. Your spoon is the best stirring spoon. I should have asked. I am sorry.”',
  'So they all stir the cocoa together, round and round, until it is smooth and warm. Then the Moon takes her spoon and stirs the sky, round and round and round.',
  'The stars settle, soft and even. The spoon goes back on its hook. Raccoon curls up with his warm cup. {name} curls up too. Goodnight, Moon. Goodnight, spoon.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The Moon has a long silver spoon. Every night, when the sky is new and fizzy, she stirs it slowly, round and round, so the stars can settle gently into their places. She is very polite. She never stares.',
  'Tonight the Moon reaches for her spoon. It is not on its little hook. She looks under a cloud. She looks behind a planet. She looks in her pocket, which she does not have. No spoon.',
  '“Owl,” says the Moon, “have you seen my spoon?” Owl turns her head almost all the way around, the way owls can, to look behind her. “No,” says Owl. “I have not seen a spoon.”',
  '“Gray Fox,” says the Moon, “have you seen my spoon?” Gray Fox twitches one big ear. Foxes can hear the tiniest sounds, even under snow. “No. I have not seen a spoon. But I heard a clink.”',
  '“Raccoon,” says the Moon, “have you seen my spoon?” Raccoon keeps both paws behind his back. Something long and silver is sticking out over his head. “No,” says Raccoon. “I have not seen a spoon.”',
  'The Moon is far too polite to stare at anybody’s paws. So she says thank you and floats on. Without stirring, the stars bump into each other like marbles in a bag. One of them says “ow.”',
  'The Moon sits down on the roof beside {name}’s window. She lets out a long, silver sigh. “Somebody took my spoon,” she says. “I asked everyone. And nobody has seen it.”',
  '{name} thinks about the clues. Owl has feet with sharp claws, good for perching. Gray Fox has paws, good for running. A spoon needs hands with fingers, hands that can wrap around and hold on.',
  '“Raccoons have hands like that,” says {name}. So they float back to the old oak. Raccoon is still standing there, holding a spoon. Very still. The Moon looks at the spoon. “Oh,” says the Moon.',
  '“It is very cold tonight,” says Raccoon in a small voice. “I wanted to stir my cocoa. Your spoon is the best stirring spoon in the whole sky. I should have asked first. I am sorry.”',
  'The Moon is not cross. So they all stir the cocoa together, round and round, until it is smooth and warm. Then the Moon takes her spoon and stirs the sky, round and round and round.',
  'The stars settle, soft and even, like sugar in milk. The spoon goes back on its hook. Raccoon curls up with his warm cup. {name} curls up too. Goodnight, Moon. Goodnight, spoon.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The Moon has a long silver spoon. Every night, when the sky is new and fizzy, she stirs it slowly, round and round, so the stars can settle gently into their places. It is her favorite job. She is very good at it, and very polite. The Moon never stares.',
  'Tonight the Moon reaches for her spoon. It is not on its little hook. She looks under a cloud. She looks behind a planet. She looks in her pocket, which she does not have. There is no spoon anywhere.',
  '“Owl,” says the Moon, “have you seen my spoon?” Owl turns her head almost all the way around, the way owls can, to look at the branch behind her. Then back again. “No,” says Owl. “I have not seen a spoon.”',
  '“Gray Fox,” says the Moon, “have you seen my spoon?” Gray Fox twitches one big ear. Foxes can hear the tiniest sounds, even a mouse under the snow. “No. I have not seen a spoon. But I did hear a clink.”',
  '“Raccoon,” says the Moon, “have you seen my spoon?” Raccoon keeps both paws behind his back. Something long and silver is sticking up over his head, shining. “No,” says Raccoon. “I have not seen a spoon.”',
  'The Moon is far too polite to stare at anybody’s paws, so she says thank you and floats on. Without stirring, the stars are lumpy and crowded. They bump into each other all over the sky, like marbles rolling around in a bag. One of them says “ow.”',
  'The Moon sits down on the roof beside {name}’s window. She lets out a long, silver sigh that fogs the glass. “Somebody took my spoon,” she says. “I asked everyone I could find. And nobody has seen it.”',
  '{name} thinks carefully about the clues. Owl has feet with sharp, curved claws, good for perching. Gray Fox has paws, good for running and pouncing. But a spoon needs hands with fingers, hands that can wrap around and hold on.',
  '“Raccoons have hands just like that,” says {name}. So they float back to the old oak together. Raccoon is still standing there, holding a spoon. Very, very still. This time, the Moon really looks. “Oh,” says the Moon.',
  '“It is very cold tonight,” says Raccoon in a small voice. “I wanted to stir my cocoa, and your spoon is the best stirring spoon in the whole sky. I should have asked first. I am sorry I said no. Three times.”',
  'The Moon is not cross. Moons almost never are. So they all stir the cocoa together, round and round, until it is smooth and warm. Then the Moon takes her spoon back and stirs the sky, round and round and round.',
  'The stars settle, soft and even, like sugar sinking into warm milk. The spoon goes back on its hook. Raccoon curls up in the oak with his cup. {name} curls up in bed. Goodnight, Moon. Goodnight, Raccoon. Goodnight, spoon.',
];

export default {
  id: 'somebody-took-the-moons-spoon',
  title: 'Somebody Took the Moon’s Spoon',
  mood: 'bedtime',
  genre: 'mysteries',
  voice: 'deadpan',
  touches: ['animal-detectives'],
  blurb:
    'The Moon’s stirring spoon is missing, and nobody has seen it. Not Owl, not Gray Fox, and certainly not Raccoon, who is holding it. Can {name} help the Moon see what we can all see?',
  lesson: 'Asking first is kinder than taking, and saying sorry makes room for sharing.',
  artStyle:
    'Quiet, dry, deadpan picture-book art in muted gouache with a soft printed grain, lots of flat dark-blue sky and empty space so the jokes sit in plain sight: a round, pale, gentle Moon with a calm face and tiny half-closed eyes, a long thin silver spoon with a curl at the end, a plain wooden hook in the sky, a still brown owl on a bare branch, a small gray fox with one tall ear, and a striped, masked raccoon with both paws behind his back and the spoon very obviously poking up behind his head. Lumpy, crowded stars bunch up until they are stirred smooth. Ink-blue, slate, moss and warm cocoa brown, with one bright silver for the spoon. Characters are drawn small, with little sideways glances and long pauses.',
  scenes: [
    'The Moon stirring the dark blue sky with a long silver spoon; stars swirling into place.',
    'An empty little hook in the sky; the Moon peering under a cloud.',
    'An owl on a bare branch with its head turned all the way around; the Moon asking.',
    'A small gray fox with one ear twitched up, standing in a frosty field; the Moon asking.',
    'A raccoon with paws behind his back, the silver spoon clearly sticking up over his head.',
    'Lumpy, crowded stars bumping into each other; the Moon floating on, sad.',
    'The Moon sitting on a roof beside the child’s lit window, sighing.',
    'The child at the window counting clues: owl claws, fox paws, raccoon hands.',
    'The child and the Moon at the old oak; the raccoon holding the spoon in full view.',
    'The raccoon looking small and sorry beside a little mug of cocoa.',
    'The Moon, the raccoon and the child stirring cocoa together; then the sky swirling smooth.',
    'Even, settled stars; the spoon back on its hook; raccoon and child asleep.',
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
      ask: 'How should {name} wave to the sad Moon: a flashlight blink or a big wave?',
      options: [
        {
          icon: '🔦',
          label: 'Flashlight blink',
          line: '{name} blinks a flashlight at the sky. Blink. Blink. The Moon drifts over.',
        },
        {
          icon: '👋',
          label: 'A big wave',
          line: '{name} waves out of the window, a big slow wave. The Moon drifts over.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} say to Raccoon?',
      options: [
        {
          icon: '🥄',
          label: 'Let’s share it',
          line: '“Let’s share it,” says {name}. Raccoon looks up. The Moon nods.',
        },
        {
          icon: '☕',
          label: 'Can I have cocoa too?',
          line: '“Can I have some cocoa too?” asks {name}. Raccoon looks up. The Moon nods.',
        },
      ],
    },
  ],
} satisfies StarterStory;
