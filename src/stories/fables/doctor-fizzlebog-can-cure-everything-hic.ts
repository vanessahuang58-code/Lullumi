import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hic! Everything!',
  '“Quack,” says Duck.',
  'Dormouse: “Can’t sleep!”',
  'Count spiders? Quack.',
  'Hedgehog: “Itchy!”',
  'Upside down? Quack.',
  'Owl: “Too loud!”',
  'BOOM! Quack.',
  'Hic… can’t cure me.',
  '{name} listens. Hic!',
  'The truth. Hic…',
  'Slow sip. Shhh.',
  'Hmmm, hummm.',
  'Yawn… quack.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} sees a frog in a bow tie. “I’m a doctor!” he says. “I can fix everything! Hic!” Oh! He has the hiccups.',
  'A duck looks at the frog. “Quack,” says the duck. {name} thinks the duck doesn’t believe him.',
  'Here comes a little mouse. Mouse, Mouse, why are you awake? “I can’t sleep!” “Hic! Count some spiders!” says the frog.',
  'The mouse counts the spiders’ legs. But there are too many! Now she’s even more awake. “Quack,” says the duck.',
  'Here comes a hedgehog. Hedgehog, Hedgehog, why are you awake? “My back is itchy!” “Hic! Sleep upside down!” says the frog.',
  'The hedgehog lies upside down. But he rocks and rocks and rocks! He can’t sleep like that. “Quack,” says the duck.',
  'Here comes an owl. Owl, Owl, why are you awake? “My hoots are too loud!” “Hic! Hoot into a jar!” says the frog.',
  'HOOOOT! The jar makes it even louder! Now everybody is awake. “Quack,” says the duck.',
  'Here comes an old tortoise. “Doctor,” he says, “can you fix your own hiccups?” The frog looks down. “Hic… no.”',
  '{name} sees something! When the frog says he can fix everything, his hiccups get bigger. “What can you REALLY do?” asks {name}.',
  '“I can’t fix everything,” says the frog. “I can’t even fix my hiccups.” And now his hiccups get smaller!',
  '“I know a trick,” says {name}. “Take a slow sip of water, and count to ten.” One, two, three… ten. The hiccups are gone!',
  '“There’s one thing I can really do,” says the frog. “I can hum.” Hmmm, hmmm. It’s so soft.',
  'The mouse yawns. The hedgehog curls up. The owl shuts his eyes. “Quack,” says the duck, very softly.',
  'Goodnight, frog. You’re not a doctor, but you’re very good at humming. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Murmur Marsh, a frog in a bow tie hops onto a lily pad. Doctor Fizzlebog, what can you cure? “Hic! EVERYTHING!”',
  'A duck on the old fence post looks at the frog. “Quack,” says the duck. {name} wonders what the duck means.',
  'Dormouse, Dormouse, why are you awake? “I can’t get to sleep!” Doctor Fizzlebog, what’s your cure? “Hic! Count spiders!”',
  'Dormouse counts spiders. But spiders have so many legs! Now Dormouse is wider awake than ever. “Quack,” says the duck.',
  'Hedgehog, Hedgehog, why are you awake? “My prickles are itchy!” Doctor, what’s your cure? “Hic! Sleep upside down!”',
  'Hedgehog tries it, and rocks like a rocking chair. Creak, creak. Nobody can sleep through that. “Quack,” says the duck.',
  'Owl, Owl, why are you awake? “My hoots are too loud!” Doctor, what’s your cure? “Hic! Hoot into a jam jar!”',
  'BOOM! The jar makes the hoot even louder. Now the whole marsh is awake. “Quack,” says the duck.',
  'Old Hesketh the tortoise blinks slowly. “Doctor, Doctor, can you cure your own hiccups?” The frog goes quiet. “Hic… no.”',
  '{name} has been listening. Every time the frog says “everything”, the hic gets bigger. “What can you really do?” asks {name}.',
  'The frog looks at his feet. “I can’t cure everything. I can’t even cure me.” Funny thing: the hics get smaller.',
  '{name} knows a trick. “Take a slow sip, and count to ten.” One, two… ten. No hic. The marsh is very still.',
  '“There is one thing I can do,” whispers the frog. “I can hum.” Hmmm, hummm, goes the soft bog song.',
  'Dormouse yawns. Hedgehog curls up the right way. Owl tucks in its head. “quack,” says the duck, very softly.',
  'Goodnight, Murmur Marsh. Goodnight, Doctor Fizzlebog, who isn’t a doctor, but hums like one. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Murmur Marsh, a frog in a polka-dot bow tie paddles up on a raft full of jars. Doctor Fizzlebog, Doctor Fizzlebog, what can you cure? “Hic! EVERYTHING!”',
  'A duck sits on the old fence post, chewing a reed. It looks at the frog for a long time. “Quack,” says the duck. {name} wonders what the duck means by that.',
  'Dormouse, Dormouse, why are you awake? “I’ve tried and tried, but I can’t get to sleep!” Doctor Fizzlebog, what’s your cure? “Hic! Easy! Count spiders!”',
  'So Dormouse counts spiders. But each spider has eight legs, and Dormouse counts every single one. Now Dormouse is wider awake than ever. “Quack,” says the duck.',
  'Hedgehog, Hedgehog, why are you awake? “My prickles are itchy, and the moss is lumpy!” Doctor Fizzlebog, what’s your cure? “Hic! Simple! Sleep upside down!”',
  'Hedgehog tries it. A round, prickly hedgehog upside down rocks like a rocking chair. Creak, creak, creak. Nobody can sleep through that. “Quack,” says the duck.',
  'Owl, Owl, why are you awake? “My hoots are too loud. I keep waking myself up!” Doctor Fizzlebog, what’s your cure? “Hic! Hoot into a jam jar!”',
  'Owl hoots into the jar. BOOM! The jar makes the hoot three times louder. Frogs pop up, fish pop up, and the whole marsh is awake. “Quack,” says the duck.',
  'Old Hesketh the tortoise blinks slowly from under a fern. “Doctor, Doctor, if you can cure everything, can you cure your own hiccups?” The frog gulps. “Hic… no.”',
  '{name} has been listening carefully. Every time the frog says “everything”, the hic gets bigger. A small fib, a big hic. “What can you really do?” asks {name} kindly.',
  'The frog looks down at his wet feet. “I can’t cure everything. I can’t even cure me. I just wanted to help.” And, funny thing, the hics get smaller.',
  '{name} knows a hiccup trick. “Take a slow sip of water, and count to ten.” One, two, three… ten. No hic. The whole marsh waits. Still no hic.',
  '“There is one thing I really can do,” whispers the frog. “I can hum.” And he hums a low, slow bog song. Hmmm, hummm, like warm water lapping.',
  'Dormouse yawns a tiny yawn. Hedgehog curls up the right way round. Owl tucks its head under a wing. And the duck says, very softly, “quack.”',
  'Goodnight, Murmur Marsh. Goodnight, Old Hesketh. Goodnight, Doctor Fizzlebog, who isn’t a doctor at all, but hums like the best one ever. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Murmur Marsh, a frog in a polka-dot bow tie paddles up on a raft of jam jars. His sign says CURES EVERYTHING. Doctor Fizzlebog, Doctor Fizzlebog, what can you cure? “Hic! EVERYTHING!”',
  'A duck on the old fence post stares at the frog for a long time. “Quack,” says the duck. Did you know? A quack is also someone who only pretends to be a doctor. {name} raises an eyebrow.',
  'Dormouse, Dormouse, why are you awake? “I’ve tried and tried, but I simply can’t get to sleep!” Doctor Fizzlebog, what’s your cure? “Hic! Easy-peasy! Count spiders!”',
  'So Dormouse counts spiders. But every spider has eight legs, and Dormouse is a very careful counter. Eight, sixteen, twenty-four… Now Dormouse is wider awake than ever. “Quack,” says the duck.',
  'Hedgehog, Hedgehog, why are you awake? “My prickles are itchy, and this moss is lumpy!” Doctor Fizzlebog, what’s your cure? “Hic! Simple! Sleep upside down!” His hiccup is getting bigger.',
  'Hedgehog tries it. A round, prickly hedgehog upside down rocks exactly like a rocking chair. Creak, creak, creak. Nobody in the whole marsh can sleep through that. “Quack,” says the duck.',
  'Owl, Owl, why are you awake? “My hoots are far too loud. I keep waking myself up!” Doctor Fizzlebog, what’s your cure? “Hic! Brilliant idea! Hoot into a jam jar!”',
  'Owl hoots into the jar. BOOM! The jar makes the hoot three times louder, like a foghorn. Frogs pop up, fish pop up, and even the moon seems to wobble. “Quack,” says the duck.',
  'Old Hesketh the tortoise blinks slowly from under a fern. “Doctor, Doctor, if you can cure everything, can you cure your own hiccups?” The frog opens his mouth to boast. “Hic… no. Not really.”',
  '{name} has been listening very carefully. Every time the frog says “everything”, the hic gets bigger. A small fib makes a big hic! “What can you really, truly do?” asks {name} kindly.',
  'The frog stares down at his wet feet. “I can’t cure everything. I can’t even cure me. I just wanted everyone to need me.” And, funny thing, the hics get smaller and smaller.',
  '{name} knows a real hiccup trick. “Take a slow sip of water, then count to ten.” One, two, three… all the way to ten. No hic. The whole marsh waits. Still no hic!',
  '“There is one thing I really can do,” whispers the frog. “I can hum.” And he hums a low, slow bog song, hmmm, hummm, like warm water lapping at the reeds.',
  'Dormouse yawns a tiny yawn. Hedgehog curls up the right way round. Owl tucks its head gently under a wing. And the duck says, very softly, “quack,” which this time means “well done.”',
  'Goodnight, Murmur Marsh. Goodnight, Old Hesketh. Goodnight, Doctor Fizzlebog, who isn’t a doctor at all, but hums like the very best one. Goodnight, {name}. Sleep tight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Murmur Marsh, a frog in a polka-dot bow tie paddles up on a raft of jam jars. A bendy straw hangs round his neck, for listening to tummies. His sign says CURES EVERYTHING. Doctor Fizzlebog, what can you cure? “Hic! EVERYTHING!”',
  'A duck on the old fence post stops chewing a reed and stares at the frog for a long, long time. “Quack,” says the duck. Did you know a quack is also someone who only pretends to be a doctor? {name} raises one eyebrow.',
  'Dormouse, Dormouse, why are you awake? “I’ve tried counting stars, and I’ve tried fluffing my pillow, but I simply can’t get to sleep!” Doctor Fizzlebog, what’s your cure? “Hic! Easy-peasy! Count spiders!”',
  'So Dormouse counts spiders. But every spider has eight legs, and Dormouse is a very thorough counter. Eight, sixteen, twenty-four, thirty-two… Now Dormouse is wider awake than ever, with eyes like saucers. “Quack,” says the duck.',
  'Hedgehog, Hedgehog, why are you awake? “My prickles are itchy, and this moss is terribly lumpy!” Doctor Fizzlebog, what’s your cure? “Hic! Simple! Sleep upside down!” Have you noticed? His hiccup is getting bigger.',
  'Hedgehog tries it. But a round, prickly hedgehog upside down rocks exactly like a rocking chair. Creak, creak, creak, on and on. Nobody in the whole marsh can sleep through that racket. “Quack,” says the duck.',
  'Owl, Owl, why are you awake? “My hoots are far too loud. I keep waking myself up, and then I hoot about it!” Doctor Fizzlebog, what’s your cure? “Hic! Brilliant idea! Hoot into a jam jar!”',
  'Owl hoots into the jar. BOOM! The jar makes the hoot three times louder, like a foghorn on a ship. Frogs pop up, fish pop up, and even the moon in the puddles seems to wobble. “Quack,” says the duck.',
  'Old Hesketh the tortoise, who has lived in the marsh for ninety summers, blinks slowly from under a fern. “Doctor, Doctor, if you can cure everything, can you cure your own hiccups?” The frog opens his mouth to boast. “Hic… no.”',
  '{name} has been listening very carefully, and has spotted a pattern. Every time the frog says “everything”, the hic gets bigger. A small fib makes a big hic! “What can you really, truly do?” asks {name}, kindly.',
  'The frog stares down at his wet green feet. “I can’t cure everything. I can’t even cure me. I just wanted everyone to need me.” And, funny thing, now that he’s telling the truth, the hics get smaller and smaller.',
  '{name} knows a real hiccup trick. “Take a slow sip of water, then count to ten, nice and calm.” One, two, three… all the way to ten. No hic. The whole marsh holds its breath. Still no hic!',
  '“There is one thing I really can do,” whispers the frog, a little shy. “I can hum.” And he hums a low, slow bog song, hmmm, hummm, like warm water lapping at the reeds on a summer night.',
  'Dormouse yawns a tiny yawn. Hedgehog curls up the right way round. Owl tucks its head gently under one soft wing. And the duck says, very quietly, “quack,” which this time means “well done, frog.”',
  'Goodnight, Murmur Marsh. Goodnight, Old Hesketh. Goodnight, Doctor Fizzlebog, who isn’t a doctor at all, but hums like the very best one. Goodnight, {name}. Sleep tight, and no hiccups.',
];

export default {
  id: 'doctor-fizzlebog-can-cure-everything-hic',
  title: 'Doctor Fizzlebog Can Cure Everything (Hic!)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'repeat-predict',
  touches: ['shout-along', 'slow-down'],
  source: { tale: 'The Quack Frog', origin: 'Aesop’s Fables (Townsend no. 240)' },
  blurb:
    'A frog in a polka-dot bow tie claims he can cure everything, but he can’t even cure his own hiccups, and the duck on the fence post has one word to say about it: “Quack.”',
  lesson: 'Don’t boast that you can fix everything; be honest about what you can really do.',
  artStyle:
    'Soft, moonlit watercolor and colored-pencil picture-book art with gentle grain: a misty marsh of reeds, lily pads, ferns and a leaning wooden fence post, with the moon reflected in every puddle. Palette of deep teal, mossy green, plum night sky and warm lantern yellow, getting darker and softer page by page. Doctor Fizzlebog is a small, round, lime-green frog with a red polka-dot bow tie and a bendy pink drinking straw hung round his neck like a listening tube; each hiccup is drawn as a little star-shaped burst above his head that grows bigger with every boast and shrinks once he tells the truth. His raft is stacked with jam jars of colored pond potions and a hand-painted sign, CURES EVERYTHING. The duck is a plump white duck with an orange beak who always sits on the same fence post with a reed in its beak and a flat, unimpressed look. Dormouse is tiny and golden in a striped nightshirt; Hedgehog is round and brown with a leaf stuck on one prickle; Owl is fluffy grey with huge yellow eyes; Old Hesketh is a slow, wrinkly tortoise with moss growing on his shell. Calm, cozy and funny.',
  scenes: [
    'A moonlit marsh: a lime-green frog in a polka-dot bow tie paddles a raft of jam jars up to a lily pad, under a CURES EVERYTHING sign; a big hiccup burst above his head.',
    'A plump white duck on a fence post stares flatly at the frog, reed in beak; the child watches from the bank, puzzled.',
    'A tiny golden dormouse in a striped nightshirt, wide awake in a nest; the frog points a finger in the air, hiccup burst growing.',
    'The dormouse counting the legs of a row of cheerful spiders, eyes enormous; the duck on its post, unimpressed.',
    'A round brown hedgehog scratching its prickles on lumpy moss; the frog’s hiccup burst bigger again.',
    'The hedgehog upside down rocking like a rocking chair, creak lines around it; the marsh animals peeking out, awake.',
    'A fluffy grey owl hooting so loud its own feathers puff up; the frog hands over an empty jam jar.',
    'BOOM: the owl hooting into the jar, sound rings rippling the puddles, fish and frogs popping up; the moon reflection wobbling.',
    'Old Hesketh the mossy tortoise blinking slowly under a fern; the frog with his mouth open mid-boast and a huge hiccup burst.',
    'The child crouching on the bank, looking closely at the frog and his hiccup bursts, asking a gentle question.',
    'The frog looking down at his wet feet, bow tie drooping, the hiccup bursts shrinking to tiny dots.',
    'The child showing the frog how to sip water from a lily-cup and count on fingers; the whole marsh holding its breath.',
    'The frog humming on his lily pad, soft wavy lines of song drifting over the reeds; everyone settling down.',
    'The dormouse yawning, the hedgehog curled the right way round, the owl tucked under a wing, the duck closing its eyes on its post.',
    'The whole marsh asleep under the moon; the frog dozing on his raft, the CURES EVERYTHING sign now turned around to read HUMS.',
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
      ask: 'What should {name} bring to the doctor’s lily pad: a little lantern or a soft cushion?',
      options: [
        {
          icon: '🏮',
          label: 'A little lantern',
          line: '{name} holds up a little lantern, and out of the dark shuffles a tiny dormouse.',
        },
        {
          icon: '🛋️',
          label: 'A soft cushion',
          line: '{name} plumps up a soft cushion, and out of the dark shuffles a tiny dormouse.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Where should {name} settle down to listen: in the soft moss or on a wide lily pad?',
      options: [
        {
          icon: '🌿',
          label: 'In the soft moss',
          line: '{name} snuggles down in the soft moss, ready to listen.',
        },
        {
          icon: '🪷',
          label: 'On a lily pad',
          line: '{name} floats on a wide, gently bobbing lily pad, ready to listen.',
        },
      ],
    },
  ],
} satisfies StarterStory;
