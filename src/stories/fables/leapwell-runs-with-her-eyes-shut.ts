import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Blanket cave, {name}!',
  'A deer! Eyes shut!',
  'HONK! HONK!',
  'Run! Eyes shut!',
  'BONK! Ouch.',
  'A lion! Oh no!',
  'Grumble, grumble. Hmph.',
  'Shh, {name}.',
  'Peek! Geese!',
  'Soft honk, please.',
  'Honk… honk… shh.',
  'Look first, Leapwell!',
  'Yawn. Snore. Shh.',
  'Eyes open, {name}.',
  'Eyes shut. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Marguerite, the babysitter, make a cave out of blankets. “Let’s play pretend!” says Marguerite. “Then it’s bedtime.”',
  'They pretend it’s a wood. A deer hops by with her eyes shut! “I run faster like this!” says Leapwell.',
  'HONK! HONK! What’s that? Some geese are singing. It’s so loud that Leapwell jumps!',
  'She runs away from them with her eyes shut. “Look where you’re going!” calls Marguerite.',
  'BONK! Leapwell runs into a dark cave. She hits something big and soft. “OUCH!” it says. “My nose!”',
  'It’s a lion! “Oh no!” says Leapwell. “I ran away from some geese, and I ran into a LION!”',
  '“I don’t like those geese,” says the lion. “They’re too loud. I came in here so I could sleep.”',
  '“Is the lion mad?” asks {name}. “No, just sleepy,” says Marguerite. “Shh,” says {name}. “Let’s be very still.”',
  '{name} looks out with eyes open. The geese aren’t scary. They just want to sing!',
  '“Can you please sing softly?” asks {name}. “Someone wants to sleep.” “Yes,” say the geese.',
  'Honk… honk… shh. Now they sing a soft bedtime song. It’s so nice!',
  '“Next time, I’ll open my eyes when I run,” says Leapwell. “Good,” says the lion.',
  'The lion lies down. Leapwell lies down too. Soon they’re both asleep.',
  'Now they’re done pretending. The cave is just blankets. Marguerite puts {name} to bed.',
  '“Eyes open to run,” says {name}. “Eyes shut to sleep.” Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Marguerite from next door is babysitting. “Ten minutes of pretend, then bed,” she says. {name} drags every blanket into a big cave.',
  '“I spy a deer,” says Marguerite. Through the trees hops Leapwell, a doe with her eyes squeezed shut. “I’m faster like this!”',
  'HONK! HONK! HOOONK! The Goose Choir is practising in the clearing. Leapwell jumps. “Too loud! I’m off!”',
  'Leapwell runs away with her eyes shut tight. “Look where you’re going!” calls Marguerite. Too late.',
  'BONK! Leapwell runs into a dark cave and bumps into something big and fuzzy. “OUCH! My nose!”',
  'It’s a lion with a fish-shaped hot-water bottle. “Oh no,” gulps Leapwell. “I ran away from geese, right into a LION!”',
  '“Hmph,” grumbles Grumbelow the lion. “I came in here to hide from those geese too. Now deer are bonking my nose.”',
  '“Is the lion cross?” whispers {name}. “Only sleepy-cross,” whispers Marguerite. {name} says, “Shh, everyone. Let’s keep very still.”',
  '{name} looks, eyes wide open. The geese aren’t scary. They just want somewhere to sing.',
  '“Excuse me,” says {name}. “Could you sing a bit softer, please? Somebody’s trying to sleep.” The geese whisper together, then nod.',
  'Honk… honk… shh. The Goose Choir sings a soft goose lullaby. The whole wood goes calm.',
  '“Next time, I’ll keep my eyes open when I run,” says Leapwell. “Good,” yawns Grumbelow. “And look before you leap into caves.”',
  'Grumbelow shares his hot-water bottle. Leapwell curls up by the door. Soon the lion is snoring, very softly.',
  'The moss turns back into the rug. “Bedtime, little deer,” says Marguerite. {name} says, “I’m a deer who looks first.”',
  'Marguerite hums the goose lullaby. “Eyes open for running,” whispers {name}. “Eyes shut for sleeping.” Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Marguerite from next door is babysitting tonight. “Ten minutes of pretend, then bed,” she says. “Deal?” {name} drags every single blanket into a big cave over the sofa. “It’s a wood. At night.”',
  '“Okay,” says Marguerite, switching on a torch. “I spy… a deer.” Through the trees hops Leapwell, a spotty doe with her eyes squeezed shut. “I run faster like this!”',
  'HONK! HONK! HOOONK! In the clearing, the Goose Choir is practising very, very loudly. Leapwell jumps right off the ground. “Too loud! I’m off!”',
  'Leapwell runs away with her eyes still squeezed shut. “Leapwell, look where you’re going!” calls Marguerite. But it’s too late. “Why are her eyes shut?” asks {name}. “Good question,” says Marguerite.',
  'BONK! Leapwell runs straight into a dark cave and bumps into something big, warm and fuzzy. “OUCH!” says the something. “My NOSE!”',
  'It’s a lion, holding a fish-shaped hot-water bottle. “Oh no,” gulps Leapwell. “I ran away from some geese, right into a LION! That’s much worse!”',
  '“Hmph,” grumbles Grumbelow the lion, rubbing his nose. “I came in here to hide from those geese too. And now deer are bonking me. Is nowhere quiet?”',
  '“Is the lion cross?” whispers {name}. “Only sleepy-cross,” Marguerite whispers back. {name} says, “Shh, everybody. Let’s keep very, very still and think.”',
  'With both eyes wide open, {name} looks out at the clearing. Really looks. The geese aren’t scary at all. They just want somewhere to practise their song.',
  '“Excuse me,” says {name}. “Could you sing a little bit softer, please? Somebody in that cave is trying to sleep.” The geese whisper together. Then they nod.',
  'Honk… honk… shh. The Goose Choir sings a soft, slow goose lullaby. The trees stop rustling. The whole wood goes calm and sleepy.',
  '“Next time, I’ll keep my eyes open when I run,” says Leapwell. “Good,” yawns Grumbelow. “Then you can look before you leap into anybody’s cave. Running from one trouble is no good if you land in another.”',
  'Grumbelow shares his warm hot-water bottle. Leapwell curls up by the cave door. Soon the big lion is snoring like a purring kettle, very softly, in time with the geese.',
  'Then the moss turns back into the rug, and the moon is just the lamp again. “Bedtime, little deer,” says Marguerite. {name} grins. “I’m a deer who looks first.”',
  'Marguerite tucks the blankets in and hums the goose lullaby. “Eyes open for running,” whispers {name}. “And eyes shut for sleeping.” Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Marguerite from next door is babysitting tonight. “Ten minutes of pretend, then bed,” she says. “Deal?” “Deal,” says {name}. {name} drags every single blanket and cushion into a big cave over the sofa. “It’s a wood. At night.”',
  '“Okay,” says Marguerite, switching on a torch. “I spy… a deer.” Through the trees hops Leapwell, a spotty doe with her eyes squeezed tightly shut. “I run much faster like this!”',
  'HONK! HONK! HOOONK! In the moonlit clearing, the Goose Choir is practising very, very loudly. Leapwell jumps right off the ground. “Far too loud! I’m off!”',
  'Leapwell runs away with her eyes still squeezed shut, ears flat. “Leapwell, look where you’re going!” calls Marguerite. But it’s much too late. “Why are her eyes shut?” asks {name}. “Very good question,” says Marguerite. “Ask her later.”',
  'BONK! Leapwell runs straight into a dark cave and bumps into something big, warm and fuzzy. “OUCH!” says the something in a deep voice. “My NOSE!”',
  'It’s a lion, holding a fish-shaped hot-water bottle. “Oh no,” gulps Leapwell. “I ran away from some noisy geese, right into a LION! That’s much, much worse!”',
  '“Hmph,” grumbles Grumbelow the lion, rubbing his nose. “I came in here to hide from those geese too. And now deer are bonking me in the dark. Is nowhere quiet?”',
  '“Is the lion cross?” whispers {name}. “Only sleepy-cross,” Marguerite whispers back. {name} says, “Shh, everybody. Let’s keep very, very still and have a think.”',
  'With both eyes wide open, {name} looks out at the clearing. Really looks. The geese aren’t scary at all. They just want somewhere to practise their song for tomorrow’s concert.',
  '“Excuse me,” says {name}. “Could you sing a little bit softer, please? Somebody in that cave is trying very hard to sleep.” The geese whisper together. Then they nod, all at once.',
  'Honk… honk… shh. The Goose Choir sings a soft, slow goose lullaby. The trees stop rustling. The owls stop hooting. The whole wood goes calm and sleepy.',
  '“Next time, I’ll keep my eyes open when I run,” says Leapwell. “Good,” yawns Grumbelow. “Then you can look before you leap into anybody else’s cave. Running from one trouble is no good if you land in another.”',
  'Grumbelow shares his warm hot-water bottle. Leapwell curls up by the cave door. Soon the big grumpy lion is snoring like a purring kettle, very softly, in time with the geese.',
  'Then the moss turns back into the rug, and the moon is just the lamp again. “That was more than ten minutes,” says Marguerite. “Bedtime, little deer.” {name} grins. “I’m a deer who looks first.”',
  'Marguerite tucks the blankets in and hums the goose lullaby, very low. “Eyes open for running,” whispers {name}. “And eyes shut for sleeping.” Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Marguerite from next door is babysitting tonight. “Ten minutes of pretend, then bed,” she says. “Deal?” “Deal,” says {name}, crossing fingers behind the cushions. {name} drags every single blanket and cushion into a big cave over the sofa. “It’s a wood. At night. With owls.”',
  '“Okay,” says Marguerite, switching on a torch and hooting like an owl. “I spy… a deer.” Through the silvery trees hops Leapwell, a spotty doe with her eyes squeezed tightly shut. “I run much faster like this!”',
  'HONK! HONK! HOOONK! In the moonlit clearing, the Goose Choir is practising very, very loudly, all in different keys. Leapwell jumps right off the ground. “Far too loud! I’m off!”',
  'Leapwell runs away with her eyes still squeezed shut and her ears flat. “Leapwell, look where you’re going!” calls Marguerite. But it’s much too late. Leapwell is already galloping. “Why are her eyes shut?” asks {name}. “Very good question,” says Marguerite. “Ask her later.”',
  'BONK! Leapwell runs straight into a dark cave and bumps into something big, warm and fuzzy. “OUCH!” says the something in a deep, rumbly voice. “My NOSE!”',
  'It’s a lion, a big shaggy one, holding a fish-shaped hot-water bottle in a knitted cover. “Oh no,” gulps Leapwell, opening one eye. “I ran away from some noisy geese, right into a LION! That’s much, much worse!”',
  '“Hmph,” grumbles Grumbelow the lion, rubbing his nose with a big paw. “I came in here to hide from those geese too. And now deer are bonking me in the dark. Is nowhere in this wood quiet?”',
  '“Is the lion cross?” whispers {name}. “Only sleepy-cross,” Marguerite whispers back. “Like you before breakfast.” {name} says, “Shh, everybody. Let’s keep very, very still and have a think.”',
  'With both eyes wide open, {name} looks out at the clearing. Really looks. The geese aren’t scary at all. They just want somewhere to practise their song for tomorrow’s big concert by the lake.',
  '“Excuse me,” says {name}. “Could you sing a little bit softer, please? Somebody in that cave is trying very hard to sleep.” The geese huddle and whisper together. Then they nod, all at once.',
  'Honk… honk… shh. The Goose Choir sings a soft, slow goose lullaby, perfectly in tune at last. The trees stop rustling. The owls stop hooting. The whole wood goes calm and sleepy, and even Marguerite yawns.',
  '“Next time, I’ll keep my eyes open when I run,” says Leapwell. “Good,” yawns Grumbelow. “Then you can look before you leap into anybody else’s cave. Running from one trouble is no good if you land in another.”',
  'Grumbelow shares his warm hot-water bottle. Leapwell curls up by the cave door, both eyes gently closed now. Soon the big grumpy lion is snoring like a purring kettle, very softly, in time with the geese.',
  'Then the moss turns back into the rug, and the moon is just the lamp again. “That was a lot more than ten minutes,” says Marguerite. “Bedtime, little deer.” {name} grins. “I’m a deer who looks first. Even at bedtime.”',
  'Marguerite tucks the blankets in and hums the goose lullaby, very low and slow. “Eyes open for running,” whispers {name}. “And eyes shut for sleeping.” Goodnight, {name}.',
];

export default {
  id: 'leapwell-runs-with-her-eyes-shut',
  title: 'Leapwell Runs With Her Eyes Shut (BONK!)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'grumpy-heart'],
  source: {
    tale: 'The Doe and the Lion',
    origin: "Aesop's Fables (Townsend no. 137)",
  },
  blurb:
    'Babysitter Marguerite says ten minutes of pretend, then bed. But the blanket cave becomes a moonlit wood, where a doe who runs with her eyes shut flees a honking goose choir and bonks straight into a sleepy lion’s nose. {name} is the only one who thinks to open both eyes and look.',
  lesson:
    'When you run away from one trouble, look where you’re going so you don’t land in another.',
  artStyle:
    'Soft bedtime pastel and coloured pencil on warm grey paper, the living-room scenes in cosy amber lamplight that melt into a moonlit wood of silvery birches, indigo shadows and moss-green floors, with the patterns of the blankets still faintly visible in the trees and rocks. Marguerite is a young woman from next door with a short black bob, round cheeks, a mustard cardigan with the sleeves pushed up and striped socks, always holding a torch. Leapwell is a slender fawn-coloured doe with white spots, long eyelashes and her eyes squeezed shut in tight little curves whenever she runs. Grumbelow is a large, shaggy, sleepy lion with a messy golden mane, droopy eyelids and a fish-shaped hot-water bottle in a knitted cover. The Goose Choir is a row of white geese in tiny bow ties holding song sheets. The child wears moon-print pyjamas. Calm, cosy and gently funny.',
  scenes: [
    'Lamplit living room: the child dragging blankets and cushions over the sofa to make a cave; Marguerite with a torch and a smile.',
    'The blanket cave turning into a moonlit wood; Leapwell the doe hopping by with her eyes squeezed shut.',
    'A clearing where the Goose Choir in bow ties honks loudly from song sheets; Leapwell leaping in fright.',
    'Leapwell galloping away with eyes shut and ears flat; Marguerite calling after her, torch beam swinging.',
    'A dark cave mouth; Leapwell bonking into something big and fuzzy; stars of impact.',
    'Grumbelow the lion revealed, rubbing his nose, clutching a fish-shaped hot-water bottle; Leapwell opening one horrified eye.',
    'Grumbelow grumbling, pointing out toward the honking; the child and Marguerite peeking in at the cave mouth.',
    'Everyone holding very still in the cave: the child with a finger to lips, Marguerite whispering, lion and doe frozen.',
    'The child peeking out with wide-open eyes at the geese, who look anxious about their concert, not scary.',
    'The child politely asking the geese; the geese huddling and nodding together.',
    'The Goose Choir singing softly, notes drawn as tiny feathers drifting; owls closing their eyes.',
    'Leapwell promising with both eyes open; Grumbelow mid-yawn, wagging a paw.',
    'Inside the cave: Leapwell curled by the door, Grumbelow snoring softly with his hot-water bottle.',
    'The wood fading back into the living room, moss becoming rug, moon becoming lamp; Marguerite saying bedtime.',
    'The child tucked into bed under the blankets, eyes closing; Marguerite humming in the doorway; a goose-shaped shadow on the wall.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} bring into the blanket cave: a torch, or a teddy?',
      options: [
        {
          icon: '🔦',
          label: 'A torch',
          line: '{name} brings a torch into the cave.',
        },
        {
          icon: '🧸',
          label: 'A teddy',
          line: '{name} brings a teddy into the cave.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Everyone is still. How should {name} peek out: from the top of the cave, or round the side?',
      options: [
        {
          icon: '👀',
          label: 'Peek over the top',
          line: '{name} peeks over the top of a rock.',
        },
        {
          icon: '🪨',
          label: 'Peek round the side',
          line: '{name} peeks round the side of the cave.',
        },
      ],
    },
  ],
} satisfies StarterStory;
