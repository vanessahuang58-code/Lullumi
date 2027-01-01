import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Come close, {name}.',
  'A silver ribbon!',
  'Scrub, scrub, fluff.',
  'One spot, two spots…',
  'Baby Bim! Hic-eep!',
  'Kiss, kiss, kiss.',
  'Late again. Kiss.',
  '“This one? Oh dear.”',
  'Here comes Bim!',
  '“Those ears!” Ha, ha.',
  '{name} asks softly.',
  '“Loveliest to me.”',
  'Hic-eep! Giggle, giggle.',
  '“Mine. Loveliest to me.”',
  'Snip, snip, snip.',
  'Ribbon for everyone.',
  'Shh. Hic… eep.',
  'Goodnight, lovely {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Come close, {name}. It’s night in the Mango Wood. A silver ribbon hangs down from the moon.',
  'Old Oolabelle the tapir put it there. She takes care of the moon. “It’s for the loveliest baby in the wood,” she says.',
  'All the mamas and papas want their baby to win! They wash them and scrub them. The peacock papa fluffs his baby’s feathers.',
  'The leopard mama counts all of her baby’s spots. One, two, three… The baby wiggles, so she has to start again!',
  'Up in a mango tree lives a baby monkey. His name is Bim. He has very big ears, and a tiny nose. Hic-eep!',
  'His mama is Tamarind. She’s always late. That’s because she stops to kiss his ears and his toes!',
  'So they’re late tonight too. She stops to kiss him here. Then she stops to kiss him there!',
  'All the other babies sit in a row. Oolabelle looks at them. “This one? No, this one?” She can’t pick! They’re all so lovely.',
  'Then Tamarind runs in with Bim. Her hat is on sideways, and his hair sticks up. Hic-eep!',
  '“Look at those big ears!” says the peacock. Some of them laugh at Bim. That’s not so nice.',
  '{name}, you ask her very softly, “Tamarind, do you think Bim can win?”',
  '“I don’t know,” says Tamarind. “But he’s the loveliest baby to me.”',
  'Hic-eep! Bim gives her a big smile. Now all the babies start to giggle!',
  'The mamas and papas look at their own babies. They all think the same thing. “This one is the loveliest to me.”',
  '“That ribbon is so long,” you say, {name}. “Can everyone have some?” Yes, they can! Snip, snip!',
  'So every baby gets a piece of the ribbon. Every baby is the loveliest to somebody!',
  'Now all the babies are so sleepy. They go home, one by one. Hic… eep, says Bim.',
  'And you, {name}? You’re the loveliest to somebody too. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Come close, {name}, and listen. Tonight in the Mango Wood, a silver ribbon hangs from the corner of the moon.',
  'Old Oolabelle Hum, the Moon Polisher, hung it there. “This ribbon,” she yawns, “is for the loveliest baby in the wood.”',
  'Oh, how the news flies! Every mama and papa starts scrubbing. The peacock papa fluffs his chick’s three tail feathers.',
  'The leopard mama counts every spot on her cub. Forty-one, forty-two… the cub wriggles, and she starts again from one.',
  'High in the crookedest mango tree lives baby Bim. Bim has ears like jug handles and a nose like a button. Hic-eep!',
  'His mama, Tamarind, is always late. She cannot pass her baby without a kiss. One for each ear. One for each toe.',
  'So when Tamarind and Bim set out, the moon is already high. Still they stop. A kiss by the fern. A kiss on the bridge.',
  'In the clearing, the babies wait in a row. Oolabelle cannot choose. “This one. No, this one. Oh dear.” The babies grow tired.',
  'Then, last of all, in comes Tamarind with Bim. Her hat is on sideways. His hair sticks up. Hic-eep! says Bim.',
  'The clearing goes quiet. Then somebody chuckles. “Goodness, those ears,” says the peacock. “That little nose!”',
  'You see Tamarind’s face, {name}, and you ask softly, “Tamarind, do you think Bim can win the ribbon?”',
  '“The ribbon may go where it likes,” says Tamarind. “I only know who is loveliest to me. And here he is.”',
  'Hic-eep! goes Bim, with a gummy smile. The leopard cub giggles. Then the chick. Soon every tired baby is giggling.',
  'The mamas and papas look down at their own little ones. Each thinks the very same thing. Loveliest to me.',
  '“The ribbon is very long,” you say, {name}. “Is there enough for everyone?” There is. Snip, snip, snip.',
  'So every baby gets a piece of silver ribbon, because every baby is the loveliest of all to somebody.',
  'One by one, the babies fall asleep and are carried home. Hic… eep, says Bim, very small, in his sleep.',
  'And you, {name}? Somebody looks at you in just that way. You are the loveliest of all to them. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Come close, {name}, and listen. Tonight in the Mango Wood, a silver ribbon is hanging from the lowest corner of the moon, and everyone is whispering about it.',
  'Old Oolabelle Hum hung it there. She is the Moon Polisher, a great soft tapir in one blue slipper and one green. “This ribbon,” she yawns, “is for the loveliest baby in the wood.”',
  'Oh, how the news flies! Under every leaf, a mama or a papa starts scrubbing. The peacock papa fluffs all three of his chick’s tail feathers, one at a time.',
  'The leopard mama counts every spot on her cub. Forty-one, forty-two… then the cub wriggles, and she starts again from one. The otter papa combs his pup’s whiskers.',
  'High in the crookedest mango tree lives Tamarind Tumblewick with her baby, Bim. Bim has ears like jug handles, a nose like a squashed button, and hair like a dandelion. Hic-eep!',
  'Tamarind is always, always late, and here is why. She cannot pass her baby without stopping for a kiss. One for this ear. One for that ear. One for each toe.',
  'So by the time Tamarind and Bim set out, the moon is high. Still they stop. A kiss by the fern. A kiss on the wobbly bridge. A long look for her hat.',
  'In Moonpuddle Clearing, the babies wait in a shining row. Oolabelle pads along it. “This one. No, this one. Oh dear.” She cannot choose. The babies grow tired and grizzly.',
  'Then, last of all, rumpled and out of breath, in comes Tamarind with Bim on her hip. Her hat is on sideways. His hair is every-which-way. Hic-eep! says Bim.',
  'The clearing goes quiet. Then somebody chuckles. “Goodness, those ears,” says the peacock papa. “That little nose,” says the otter. The chuckle ripples all around the puddle.',
  'You see Tamarind’s face, {name}, and you ask the thing nobody else thinks to ask. “Tamarind, do you mind? Do you think Bim can win the ribbon?”',
  'Tamarind smooths Bim’s dandelion hair. It springs back up. “The ribbon may go wherever it likes,” she says. “I only know who is loveliest to me. And here he is.”',
  'Hic-eep! goes Bim, and he smiles his gummy smile. The leopard cub giggles. Then the chick. Then the otter pup. Soon every tired, grizzly baby is giggling.',
  'The mamas and papas look down. The peacock sees three small feathers. The leopard sees spots she has never finished counting. Each thinks the same thing. Loveliest to me.',
  '“I should have asked the hearts,” says Oolabelle. “The ribbon is very long,” you say, {name}. “Is there enough for everyone?” There is. Snip, snip, snip.',
  'So every baby gets a piece of silver ribbon, because every baby is the loveliest of all to somebody. Tamarind kisses Bim’s bow, which makes them late going home.',
  'One by one, the babies fall asleep and are carried off under the leaves. Oolabelle gives the moon one last slow polish. Hic… eep, says Bim, very small.',
  'And you, {name}? Somebody looks at you in just that way. Not for any prize. Only because you are you. Blow Bim a kiss. Goodnight, Mango Wood. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Come close, {name}, and listen. Tonight in the Mango Wood, a silver ribbon is hanging from the lowest corner of the moon, and the whole wood is whispering about who it might be for.',
  'Old Oolabelle Hum hung it there. She is the Moon Polisher, a great soft tapir in one blue slipper and one green, because she can never choose. “This ribbon,” she yawns, “is for the loveliest baby in the wood.”',
  'Oh, how the news flies! Under every leaf, a mama or a papa starts scrubbing. The peacock papa fluffs all three of his chick’s tail feathers. There are only three so far, but he fluffs them twice.',
  'The leopard mama counts every spot on her cub to be sure none is missing. Forty-one, forty-two… then the cub wriggles, and she starts again from one. The otter papa combs his pup’s whiskers.',
  'And high in the crookedest mango tree lives Tamarind Tumblewick with her baby, Bim. Bim has ears like jug handles, a nose like a squashed button, and hair that stands up like a dandelion. Hic-eep!',
  'Tamarind is always, always late, and here is why. She cannot pass her baby without stopping for a kiss. One for this ear. One for that ear. One for each toe. Her leaf hat slides over one eye.',
  'So by the time Tamarind and Bim set out, the moon is high and the fireflies have lit the path. Still they stop. A kiss by the fern. A kiss on the wobbly bridge. A long look for her hat.',
  'In Moonpuddle Clearing, the babies wait in a shining row. Oolabelle pads along it. “This one. No, this one. Oh dear, this one.” She cannot choose. The babies grow tired and grizzly. You are there too, {name}.',
  'Then, last of all, rumpled and out of breath, in comes Tamarind with Bim on her hip. Her hat is on sideways. His hair is every-which-way. “Are we late?” asks Tamarind. Hic-eep! says Bim.',
  'The clearing goes quiet. Then somebody chuckles. “Goodness, those ears,” says the peacock papa. “That little nose,” says the otter. It is not a cruel laugh, but it ripples all around the puddle.',
  'You see Tamarind’s face, {name}, and you ask the thing nobody else thinks to ask. “Tamarind, do you mind? Do you think Bim can win the ribbon?” All the wood leans in to hear.',
  'Tamarind smooths Bim’s dandelion hair. It springs straight back up. “The ribbon may go wherever it likes,” she says softly. “I only know who is loveliest to me. And here he is.”',
  'Hic-eep! goes Bim, and he smiles his gummy smile. The leopard cub giggles. Then the chick. Then the otter pup. Soon every tired, grizzly baby in the row is giggling at the happiest hiccup in the wood.',
  'The mamas and papas look down. The peacock sees three small feathers, slightly crooked. The leopard sees spots she has never finished counting. And each of them thinks the very same thing. Loveliest to me.',
  '“I have been choosing with my eyes,” says Oolabelle. “I should have asked the hearts.” “The ribbon is very long,” you say, {name}. “Is there enough for everyone?” There is. Snip, snip, snip.',
  'So every baby gets a piece of silver ribbon, because every baby is the loveliest of all to somebody. Tamarind kisses Bim’s bow, and then kisses it again, which makes them late going home.',
  'One by one, the babies fall asleep and are carried off under the leaves. Oolabelle gives the moon one last slow polish. The fireflies turn down their lights. Hic… eep, says Bim, very small.',
  'And you, {name}? Somebody looks at you in just that way. Not for scrubbed ears, and not for any prize. Only because you are you. Blow Bim a kiss. Goodnight, Mango Wood. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Come close, {name}, and listen. Tonight in the Mango Wood, a silver ribbon is hanging from the lowest corner of the moon. Old Oolabelle Hum has hung it there, and the whole wood is whispering about who it might be for.',
  'Oolabelle is the Moon Polisher, a great soft tapir with a cloth in her pocket and one blue slipper and one green, because she can never, ever choose. “This ribbon,” she says, yawning her enormous yawn, “is for the loveliest baby in the wood.”',
  'Oh, how the news flies! Under every leaf, a mama or a papa starts scrubbing. The peacock papa fluffs all three of his chick’s tail feathers. There are only three so far, but he fluffs them one at a time, twice.',
  'The leopard mama counts every spot on her cub to be sure none is missing. Forty-one, forty-two… then the cub wriggles, and she starts again from one. The otter papa combs his pup’s whiskers until they shine like fishing lines.',
  'And high in the crookedest mango tree lives Tamarind Tumblewick with her baby, Bim. Bim has ears like jug handles, a nose like a squashed button, and hair that stands straight up like a dandelion. When Bim is happy, he hiccups. Hic-eep!',
  'Tamarind is always, always late, and here is why. She cannot pass her baby without stopping for a kiss. One for this ear. One for that ear. One for each toe. Her leaf hat slides over one eye, and she kisses him again anyway.',
  'So by the time Tamarind and Bim set out, the moon is high and the fireflies have lit the path. Still they stop. A kiss by the fern. A kiss on the wobbly bridge. A long look for the hat, which was on her head.',
  'In Moonpuddle Clearing, the babies wait in a shining row. Oolabelle pads along it. “This one. No, this one. Oh dear, this one.” She cannot choose. The babies grow tired and grizzly, and the grown-ups mutter, “Mine, surely.” You are there too, {name}, sitting by the puddle.',
  'Then, last of all, rumpled and out of breath, in comes Tamarind with Bim on her hip. Her hat is on sideways. His hair is every-which-way. Nobody has scrubbed anybody. “Are we late?” asks Tamarind. Hic-eep! says Bim.',
  'The clearing goes quiet. Then somebody chuckles. “Goodness, those ears,” says the peacock papa. “That little nose,” says the otter. “That hair!” It is not a cruel laugh, but it is a laugh, and it ripples all around the puddle.',
  'You see Tamarind’s face, {name}, and you ask the thing nobody else thinks to ask. “Tamarind, do you mind? Do you think Bim can win the ribbon?” And all the wood leans in to hear what a mama will say.',
  'Tamarind smooths Bim’s dandelion hair. It springs straight back up. “The ribbon may go wherever it likes,” she says softly. “I cannot say who is loveliest in the whole wood. I only know who is loveliest to me. And here he is.”',
  'Hic-eep! goes Bim, and he smiles his gummy smile. The leopard cub giggles. Then the chick. Then the otter pup. Soon every tired, grizzly baby in the row is giggling at the happiest hiccup in the whole Mango Wood.',
  'The mamas and papas look down. The peacock sees three small feathers, slightly crooked. The leopard sees spots she has never once finished counting. And each of them thinks the very same thing. Loveliest to me. Nobody chuckles now.',
  '“Well,” says Oolabelle, wiping her eyes with the moon cloth. “I have been trying to choose with my eyes. I should have asked the hearts.” “The ribbon is very long,” you say, {name}. “Is there enough for everyone?” There is. Snip, snip, snip.',
  'So every baby gets a piece of silver ribbon, because every baby is the loveliest of all to somebody. The chick wears one on a tail feather. The cub wears one on a paw. Tamarind kisses Bim’s bow, and then kisses it again, which makes them late going home.',
  'One by one, the babies fall asleep and are carried off under the leaves. Oolabelle gives the moon one last slow polish, in one blue slipper and one green. The fireflies turn down their lights. Hic… eep, says Bim, very small, fast asleep.',
  'And you, {name}? Somebody looks at you in just that way. Not for scrubbed ears, and not for any prize. Only because you are you, and you are the loveliest of all to them. Blow Bim a kiss. Goodnight, Mango Wood. Goodnight, {name}.',
];

export default {
  id: 'the-loveliest-baby-in-the-mango-wood',
  title: 'The Loveliest Baby in the Mango Wood',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'tender-lyrical',
  touches: ['slow-down', 'talks-to-reader'],
  source: { tale: 'Jupiter and the Monkey', origin: "Aesop's Fables (Townsend no. 79)" },
  blurb:
    'The Moon Polisher has a silver ribbon for the loveliest baby in the wood, and every parent is scrubbing. Then in comes Tamarind the monkey, late as always, with jug-eared, hiccuping baby Bim. {name} asks the question that hushes the whole clearing.',
  lesson:
    'You do not need to win a prize to be loved: to the ones who love you, you are the loveliest of all.',
  artStyle:
    'Soft, glowing bedtime art in layered pastel and watercolor with gentle grain, rounded shapes and warm pools of light from the moon and from fireflies. Palette of deep mango-leaf green, plum and midnight blue, lit with silver, peach and firefly gold, growing dimmer and cozier on the last pages. Old Oolabelle Hum the Moon Polisher is a huge, gentle, grey-and-white tapir with sleepy eyes, a yellow polishing cloth in her apron pocket and always one blue slipper and one green. Tamarind Tumblewick is a rumpled brown monkey with a big leaf hat that keeps slipping over one eye and a soft, crinkly smile. Baby Bim is a tiny monkey with ears like jug handles, a squashed button nose, pale hair standing straight up like a dandelion clock and a wide gummy grin; each hiccup is drawn as a tiny floating star. Also a proud peacock papa with a chick who has exactly three stubby tail feathers, a leopard mama and a wriggly spotted cub, an otter papa and pup with shiny whiskers. A long silver ribbon hangs from the corner of a big low moon above Moonpuddle Clearing, where a round puddle reflects it. The child sits by the puddle in pajamas. Tender, funny in small details, very calm.',
  scenes: [
    'A deep green wood at night under a huge low moon; a long silver ribbon dangling from the moon’s lowest corner; small animal eyes peeping from leaves; the child looking up.',
    'A great soft tapir in one blue slipper and one green, yawning enormously beside the ribbon, polishing cloth in her apron pocket.',
    'Parents scrubbing babies under leaves; a peacock papa carefully fluffing his chick’s three stubby tail feathers with a tiny brush.',
    'A leopard mama counting spots on a wriggling cub with one paw raised; an otter papa combing his pup’s whiskers till they gleam.',
    'A crooked mango tree; a rumpled monkey mama holding a tiny baby with jug-handle ears, button nose and dandelion hair; a little star floats up from his hiccup.',
    'The monkey mama kissing one of the baby’s big ears, her leaf hat slipped over one eye; a row of tiny kiss-marks drawn like petals around his toes.',
    'A firefly-lit path with a wobbly vine bridge; the mama stopping for another kiss while patting around for the hat that is on her head.',
    'A moonlit clearing with a round puddle; scrubbed babies in a shining row, yawning and grizzling; the tapir dithering along the row; the child sitting by the puddle.',
    'The rumpled mama arriving last, hat sideways, baby on her hip with hair every-which-way and a hiccup star above him.',
    'The other parents chuckling behind wings and paws; the baby beaming, not noticing; the mama standing very still.',
    'The child beside the monkey mama, looking up and asking softly; every animal in the clearing leaning in.',
    'The mama smoothing the baby’s hair as it springs back up, her face full of love; moonlight falling just on the two of them.',
    'A big hiccup star; the leopard cub, chick and otter pup all giggling, the whole row of babies laughing.',
    'Each parent gazing down at their own baby: the peacock at three crooked feathers, the leopard at her cub’s spots; all the faces gone soft.',
    'The tapir dabbing her eyes with the polishing cloth; the child holding up the long ribbon, which loops all the way round the clearing; little scissors going snip.',
    'Every baby wearing a small silver bow; the monkey mama kissing her baby’s bow while the other families start for home.',
    'Sleeping babies being carried off under leaves; the tapir giving the moon a last slow polish on tiptoe in her odd slippers; fireflies dimming.',
    'The child tucked up and sleepy, blowing a kiss; far off in the crooked mango tree, the baby asleep in his mama’s arms, one tiny star floating up.',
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
      ask: 'Which should Tamarind kiss first tonight, {name}: Bim’s two big ears, or Bim’s ten little toes?',
      options: [
        {
          icon: '👂',
          label: 'Two big ears',
          line: 'Tamarind kisses two big ears first. And then, of course, all ten toes.',
        },
        {
          icon: '🦶',
          label: 'Ten little toes',
          line: 'Tamarind kisses ten little toes first. And then, of course, both ears.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'Where should {name} help tie Bim’s piece of ribbon: round one big ear, or round one little wrist?',
      options: [
        {
          icon: '🎀',
          label: 'Round a big ear',
          line: '{name} helps tie a silver bow round one jug-handle ear. Bim holds very still. Almost.',
        },
        {
          icon: '🤲',
          label: 'Round a little wrist',
          line: '{name} helps tie a silver bow round one little wrist. Bim holds very still. Almost.',
        },
      ],
    },
  ],
} satisfies StarterStory;
