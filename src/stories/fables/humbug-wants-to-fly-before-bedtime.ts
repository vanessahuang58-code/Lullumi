import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Humbug wants to fly!”',
  '“I’m an eagle! KREEE!”',
  'KREEE! A real eagle!',
  '“Who called?” “Me!”',
  '“Teach me to fly!”',
  '“Careful!” says {name}.',
  'Up, up, Humbug!',
  'High! Cold! Wobbly!',
  '“Let go!” Oops!',
  'Tumble, tumble…',
  'Floomp! Soft landing!',
  '“Lovely ground!”',
  '“I want a shell.”',
  '“Like what you’ve got.”',
  'Bye-bye, eagle. Kreee.',
  'A feather!',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and big sister Marisa are camping in the garden. {name} has a toy tortoise. “Humbug wants to fly!” says {name}.',
  '“Tortoises can’t fly,” says Marisa. “But we can pretend. I’ll be an eagle. KREEE!”',
  'KREEE! It’s so good that a real eagle comes! He’s Captain Highwind. He lands on the tent. And Humbug opens his eyes! He’s real now too!',
  '“Who called me?” asks the eagle. “I did,” says Marisa. “Sorry! I was just playing.”',
  '“Please take me up to fly!” says Humbug. “You belong on the ground,” says the eagle. Then he sighs. “Oh, all right. Just once!”',
  '“What if he falls?” asks {name}. “Good thinking,” says Marisa. “We need something soft for him to land on.”',
  'The eagle picks Humbug up. Up they go, over the tent! “Look at me!” says Humbug. “I’m UP!”',
  'They go higher and higher. The wind is cold and loud. Now his tummy feels funny.',
  '“Let go! I want to fly by myself!” says Humbug. He wiggles and wiggles. Oops! He slips out!',
  'He has no wings, so he can’t fly. Down he comes! He spins like a leaf. “Humbug!” shouts {name}.',
  'FLOOMP! He lands in the soft pile that {name} made. He’s okay!',
  '“Ground!” says Humbug. He gives the grass a hug. “I love the ground. I’ll stay right here.”',
  '“I wish I were you,” says the eagle. “You have a cozy shell to sleep in. I don’t.”',
  '“You want wings, and he wants a shell!” says {name}. “I don’t need wings now,” says Humbug. “I like being me.”',
  'The eagle flies away to the moon. “Kreee,” says Marisa, very softly. That means goodbye.',
  'Humbug pulls his head into his shell. Now he’s a toy again. But look! There’s a feather on his back!',
  'Marisa closes the tent. Zzzip. “Goodnight, Humbug,” she says. “Goodnight, {name}.” Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and big sister Marisa are camping in the garden. “Humbug wants to fly,” says {name}. “Tortoises don’t fly.”',
  '“Fine,” says Marisa, who makes a noise for everything. “I’ll be the eagle.” She flaps her sleeping bag. “KREEEE!”',
  'From the dark comes an answer: “KREEEE!” A real eagle lands on the tent, which sags. And Humbug blinks!',
  '“Who called?” asks the eagle. “Um, me,” says Marisa. “Sorry. I’m very good at noises.” “Captain Highwind,” he bows.',
  '“Please teach me to fly!” says Humbug. “Tortoises belong on the ground,” says the eagle. “Humbug!” he huffs.',
  '“What if Humbug falls?” whispers {name}. “Good thinking,” says Marisa. “Tortoises don’t bounce. What should we do?”',
  'Captain Highwind lifts Humbug gently, up over the tent, the shed and the apple tree. “Look! I’m UP!”',
  'Higher and higher, over the rooftops and chimneys. The wind is cold and loud. Humbug’s tummy flips like a pancake.',
  '“Let me go! I want to flap by myself!” Humbug wriggles and wriggles, and slips free. Oops!',
  'Humbug tumbles down through the night, spinning slowly like a leaf. “Hummmbuuug!” {name} holds out both arms.',
  'FLOOMP! Humbug lands right in the soft landing {name} made. Bounce, bounce. “Fwump,” says Marisa, a bit late.',
  'Humbug hugs the grass with all four legs. “Ground. Lovely, lovely ground. I am never leaving you again.”',
  'The eagle lands beside him. “I wish I were you,” he says. “You carry your cozy house everywhere.”',
  '“You wanted wings, and he wants a shell,” says {name}. Humbug nods. “Some wishes are best left as wishes.”',
  'Captain Highwind spreads his wings and glides away towards the moon. Marisa cups her hands and whispers, “Kreee.”',
  'Humbug tucks his head into his snug shell. Now he’s a toy again. But there’s an eagle feather on his back!',
  'Marisa zips the tent very slowly. Zzzip. “Goodnight, Humbug. Goodnight, {name}.” The stars twinkle over the garden. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and big sister Marisa are camping in the back garden. {name} holds Humbug, a knitted toy tortoise. “Humbug wants to fly,” says {name}. “Tortoises don’t fly,” says Marisa.',
  '“Fine,” says Marisa, who makes a sound for everything. “Let’s play. I’ll be the eagle.” She flaps her sleeping bag like wings. “KREEEE!” It is a very good eagle noise.',
  'From the dark comes an answer: “KREEEE!” A real eagle lands on top of the tent, which sags. And Humbug blinks, stretches his knitted legs and says, “Finally.”',
  '“Who called?” asks the eagle. “Um, me,” says Marisa. “Sorry. I’m really good at noises.” The eagle bows. “Captain Highwind, at your service.”',
  '“Please teach me to fly!” says Humbug. “I’ve watched birds all my life.” “Tortoises belong on the ground,” says the eagle. “Humbug!” huffs Humbug. “I want to go UP!”',
  '“What if Humbug falls?” whispers {name}. “Good thinking,” whispers Marisa. “Tortoises don’t bounce. Well, not usually. What should we do to help?”',
  'Captain Highwind lifts Humbug gently, up over the tent, the shed with the wonky roof and the apple tree. “Look at me!” shouts Humbug. “I’m UP!” “Neeeow!” says Marisa.',
  'Higher and higher they go, over the rooftops, until the houses look like toy blocks. The wind is very cold up here. Humbug’s tummy flips like a pancake.',
  '“Let me go!” says Humbug. “I want to flap by myself!” “Tortoises can’t flap,” says the eagle. “Humbug!” Humbug wriggles and wriggles, and slips right free. Oops!',
  'Humbug tumbles down through the night, spinning slowly like a leaf. “Hummmbuuug!” Marisa gasps. {name} runs to the soft landing and holds out both arms.',
  'FLOOMP! Humbug lands right in the middle of the soft landing {name} made. Bounce, bounce, stop. “Fwump,” says Marisa, a bit late. “Sorry. That was the sound.”',
  'Humbug hugs the grass with all four legs. “Ground,” he sighs. “Lovely, lovely ground. I am never leaving you again.” His legs are still a bit wobbly.',
  'Captain Highwind lands beside him. “You know, I wish I were you,” he says. “You carry your cozy house everywhere. I fly home to a cold, windy cliff.”',
  '“That’s funny,” says {name}. “Humbug wanted wings, and you want a shell.” Humbug nods slowly. “Some wishes are best left as wishes. I like being me.”',
  'Captain Highwind spreads his great wings and glides away towards the moon. Marisa cups her hands and whispers the softest eagle call ever made: “Kreee.”',
  'Humbug tucks his head into his snug shell, like a house with the lights off. And now he is a knitted toy again. But look: an eagle feather is stuck to his back!',
  'Marisa zips the tent very slowly. Zzzzzip. “Goodnight, Humbug,” she whispers. “Goodnight, {name}.” The stars twinkle over the garden, and everything is still.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} and big sister Marisa are camping in the back garden. {name} holds Humbug, a knitted toy tortoise with one button eye bigger than the other. “Humbug wants to fly,” says {name}. “Tortoises don’t fly,” says Marisa.',
  '“Fine,” says Marisa, who makes a sound for everything she does. “Let’s play. I’ll be the eagle.” She flaps her sleeping bag like wings. “KREEEE!” It is a very, very good eagle noise.',
  'From the dark comes an answer: “KREEEE!” A real eagle lands on top of the tent, which sags in the middle. And Humbug blinks, stretches his knitted legs and says, “Finally.”',
  '“Who called?” asks the eagle, ruffling his feathers like an old brown coat. “Um, me,” says Marisa. “Sorry. I’m really good at noises.” The eagle bows. “Captain Highwind, at your service.”',
  '“Please teach me to fly!” says Humbug. “I’ve watched birds all my life.” “Tortoises belong on the ground, little friend,” says the eagle. “Humbug!” huffs Humbug. “I want to go UP!”',
  '“What if Humbug falls?” whispers {name}, looking at the hard ground. “Good thinking,” whispers Marisa. “Tortoises don’t bounce. Well, not usually. So what should we do?”',
  'Captain Highwind lifts Humbug gently, up over the tent, the shed with the wonky roof and the apple tree. “Look at me!” shouts Humbug. “I’m UP!” “Neeeow!” says Marisa, helpfully.',
  'Higher and higher they go, over the chimneys, until the houses look like toy blocks on a carpet. The wind is very cold up here. Humbug’s tummy flips like a pancake.',
  '“Let me go!” says Humbug. “I want to flap by myself!” “Tortoises can’t flap,” says the eagle. “Humbug!” Humbug wriggles and wriggles, and slips right out of the eagle’s grip. Oops!',
  'Humbug tumbles down through the night, spinning slowly like a leaf. “Hummmbuuug!” Marisa gasps and grabs her cheeks. {name} runs to the soft landing and holds out both arms, ready to help.',
  'FLOOMP! Humbug lands right in the middle of the soft landing {name} made. Bounce, bounce, stop. He is safe! “Fwump,” says Marisa, a bit late. “Sorry. That was the sound it made.”',
  'Humbug hugs the grass with all four legs. “Ground,” he sighs. “Lovely, lovely ground. I am never, ever leaving you again.” His knitted legs are still a little bit wobbly, like jelly.',
  'Captain Highwind lands beside him. “You know, I wish I were you,” he says. “You carry your cozy house everywhere. I fly home to a cold, windy cliff every single night.”',
  '“That’s funny,” says {name}. “Humbug wanted wings, and you want a shell.” Humbug nods slowly. “Some wishes are best left as wishes,” he says. “I think I like being me.”',
  'Captain Highwind spreads his great wings and glides away towards the moon. Marisa cups her hands and whispers the softest eagle call ever made: “Kreee.” Far away, something whispers back.',
  'Humbug tucks his head into his snug shell, like a little house with the lights turned off. And now he is a knitted toy again. But look: a real eagle feather is stuck to his back!',
  'Marisa tucks the blanket round {name} and zips the tent very, very slowly, so it hardly makes a sound. Zzzzzip. “Goodnight, Humbug,” she whispers. “Goodnight, {name}.” The stars twinkle over the quiet garden, and everything is still.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} and big sister Marisa are camping in the back garden. {name} is holding Humbug, a knitted toy tortoise with one button eye bigger than the other. “Humbug wants to fly,” says {name}. “Tortoises don’t fly,” says Marisa.',
  '“Fine,” says Marisa, who makes a sound effect for everything she does. “Let’s play. I’ll be the eagle.” She flaps her sleeping bag like a pair of wings. “KREEEE!” It is a very, very good eagle noise.',
  'From the dark comes an answer: “KREEEE!” A real golden eagle swoops down out of the stars and lands on top of the tent, which sags in the middle like a hammock. And Humbug blinks, stretches his knitted legs and says, “Finally.”',
  '“Who called?” asks the eagle, ruffling his feathers like an old brown coat. “Um, me,” says Marisa, going pink. “Sorry. I’m really good at noises.” The eagle bows politely. “Captain Highwind, at your service.”',
  '“Please teach me to fly!” says Humbug. “I’ve watched birds from the toy shelf my whole life, and it looks easy.” “Tortoises belong on the ground, little friend,” says the eagle. “Humbug!” huffs Humbug, stamping one foot. “I want to go UP!”',
  '“What if Humbug falls?” whispers {name}, looking at the hard, lumpy ground under the apple tree. “Good thinking,” whispers Marisa. “Tortoises don’t bounce. Well, not usually. I’ve never actually checked. So what should we do?”',
  'Captain Highwind lifts Humbug gently, up over the tent, the shed with the wonky roof and the old apple tree. “Look at me!” shouts Humbug, forgetting to be grumpy. “I’m UP!” “Neeeow!” says Marisa, helpfully, from far below.',
  'Higher and higher they go, over the chimneys, until the houses look like toy blocks scattered on a carpet. The wind is very cold up here, and very loud. Humbug’s tummy flips like a pancake.',
  '“Let me go!” says Humbug. “I want to flap by myself!” “Tortoises can’t flap,” says the eagle. “Humbug!” Humbug wriggles and wriggles, the way he wriggles out of the toy box every morning, and slips right out of the eagle’s careful grip. Oops!',
  'Humbug tumbles down through the night, spinning slowly like a sycamore leaf. “Hummmbuuug!” Marisa gasps and grabs her own cheeks. {name} runs to the soft landing and holds out both arms, ready.',
  'FLOOMP! Humbug lands right in the middle of the soft landing {name} made. Bounce, bounce, stop. He is safe, and not even a stitch has popped! “Fwump,” says Marisa, a bit late. “Sorry. That was the sound it made. I panicked.”',
  'Humbug lies flat and hugs the cool grass with all four legs. “Ground,” he sighs happily. “Lovely, lovely, sensible ground. I am never leaving you again.” His knitted legs are still a little bit wobbly, like jelly.',
  'Captain Highwind lands beside him. “You know, I wish I were you,” he says quietly. “You carry your cozy house everywhere you go. I have to fly home to a cold, windy cliff every single night.”',
  '“That’s funny,” says {name}. “Humbug wanted wings, and you want a shell.” Humbug thinks about it, slowly, the way tortoises do. “Some wishes are best left as wishes,” he says. “I think I like being me.”',
  'Captain Highwind spreads his great wings, dips them once to say goodbye, and glides away towards the moon. Marisa cups her hands and whispers the softest eagle call ever made: “Kreee.” Far away, something very sleepy whispers back.',
  'Humbug yawns a slow tortoise yawn and tucks his head into his snug shell, like a little house with all the lights turned off. And now he is a knitted toy again. But look closely: a real eagle feather is stuck to his back!',
  'Marisa tucks the blanket round {name} and zips the tent very, very slowly, so it hardly makes a sound. Zzzzzip. “Goodnight, Humbug,” she whispers. “Goodnight, {name}.” The stars twinkle over the quiet garden, and everything is still.',
];

export default {
  id: 'humbug-wants-to-fly-before-bedtime',
  title: 'Humbug Wants to Fly Before Bedtime',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'grumpy-heart'],
  source: { tale: 'The Tortoise and the Eagle', origin: "Aesop's Fables (Townsend no. 30)" },
  blurb:
    'Camping in the garden, {name} insists that Humbug the knitted tortoise wants to fly. Big sister Marisa, who makes a noise for everything, does an eagle call so good that a real eagle answers. Up goes Humbug, down comes Humbug, and luckily {name} has thought ahead.',
  lesson: 'Not every wish is good for us; the things that make you you are a gift.',
  artStyle:
    'Soft, grainy risograph-style prints in layered night blue, moss green, warm tent orange, buttery moonlight yellow and a rusty brown for the eagle, with tiny speckles of ink like stars. The back garden at night has a small orange dome tent glowing from inside, a shed with a wonky roof, an old apple tree, a washing line and rooftops and chimneys beyond, under a big round moon. Marisa is a tall big sister of about twelve with two puffy bunches of hair tied with yellow bobbles, a too-long hoodie and stripy socks; her sound effects appear as hand-lettered words floating beside her (KREEEE, Neeeow, Fwump, Zzzzip). Humbug is a knitted toy tortoise in mossy green wool with a darker patchwork shell, a stitched grumpy little mouth and one button eye bigger than the other; when he comes alive he keeps his knitted look but moves and frowns. Captain Highwind is a tall, dignified golden eagle with ruffled brown feathers like an old coat, a pale golden head, kind amber eyes and very gentle talons. The child wears pajamas and a woolly hat. The soft landing the child builds stays in the same spot under the apple tree. Pages grow darker and calmer towards the end.',
  scenes: [
    'A glowing orange tent in the back garden at night; the child holding Humbug the knitted tortoise up to the sky; Marisa shaking her head.',
    'Marisa flapping her sleeping bag like wings, KREEEE lettered big beside her; Humbug watching.',
    'A real golden eagle landing on the tent, the tent sagging like a hammock; Humbug blinking and stretching his knitted legs.',
    'Captain Highwind bowing politely; Marisa looking sheepish; the child peeking out of the tent flap.',
    'Humbug stamping one knitted foot, frowning up at the eagle; the eagle shaking his head kindly.',
    'The child and Marisa whispering together, looking at the hard ground under the apple tree.',
    'The eagle lifting Humbug over the tent, the wonky shed and the apple tree; Neeeow lettered beside Marisa below.',
    'High over moonlit rooftops like toy blocks; Humbug looking green, his tummy doing flips.',
    'Humbug wriggling out of the eagle’s careful grip; the eagle reaching after him.',
    'Humbug spinning down like a sycamore leaf against the moon; Marisa grabbing her cheeks; the child with arms out by the soft landing.',
    'Humbug landing FLOOMP in the middle of the soft landing; little bounce lines; Fwump lettered late and small.',
    'Humbug hugging the grass with all four legs, eyes shut, legs wobbly.',
    'Captain Highwind sitting beside Humbug, looking wistfully at his shell; a thought bubble of a cold windy cliff.',
    'The child, Marisa, Humbug and the eagle sitting together under the apple tree, talking.',
    'The eagle gliding toward the big moon; Marisa cupping her hands, a tiny kreee lettered.',
    'Humbug tucked into his shell, a knitted toy again, a real brown eagle feather stuck to his back.',
    'Inside the dim tent: the child asleep holding Humbug, Marisa zipping the tent; Zzzzzip lettered tiny; stars above the quiet garden.',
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
      ask: 'How should {name} make a soft landing for Humbug: a pile of pillows, or a heap of sleeping bags?',
      options: [
        {
          icon: '🛏️',
          label: 'Pile of pillows',
          line: '{name} piles up every pillow under the apple tree.',
        },
        {
          icon: '🎒',
          label: 'Heap of sleeping bags',
          line: '{name} heaps up the sleeping bags under the apple tree.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'What should Humbug say to the eagle, {name}: “Thank you,” or “Goodnight”?',
      options: [
        {
          icon: '🙏',
          label: 'Thank you',
          line: '“Thank you, Captain,” says Humbug.',
        },
        {
          icon: '🌙',
          label: 'Goodnight',
          line: '“Goodnight, Captain,” says Humbug.',
        },
      ],
    },
  ],
} satisfies StarterStory;
