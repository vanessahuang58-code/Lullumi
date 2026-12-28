import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'HROOSH-CHOO!',
  'Get well, King!',
  'Ding-a-ling! TELL!',
  'Fox? Not here!',
  'Ding-a-ling! TELL!',
  'Find Fizzgig, {name}!',
  'Spoonfuls of hurry!',
  'Ding-a-ling! LATE!',
  'Shiver, shiver.',
  'Fluffy wolf!',
  'Ding-a-ling! Honey!',
  'Oops, says Rennick.',
  'Sorry. Tea, {name}?',
  'Ding-a-ling! LUNCH!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The King is a lion. He’s sick with the flu. He’s sneezing so loudly. HROOSH-CHOO! Oh, achoo!',
  'They all come to see him, and bring him good cheer. {name} brings a card. It says, “Get well, King dear!”',
  'But Rennick the wolf rings his very loud bell. He tells on them all! “Ding-a-ling! I’m going to TELL!”',
  '“Where’s Fizzgig the fox? She’s not here! She doesn’t care!” “WHAT?” sniffs the King, and sneezes. Tissues fly through the air!',
  '“Those leaves are too loud! That song is as well!” He tells on it all! “Ding-a-ling! I’m going to TELL!”',
  '“I’ll go find the fox!” says {name}, and runs. Past all the hippos asleep in the sun.',
  'There’s Fizzgig the fox! She’s got plants in a pot. “They’ll help him feel better! Let’s run, quick as a shot!”',
  'They run to the King. “Ding-a-ling!” goes the bell. “The fox is so LATE! I’m going to TELL!”',
  '“I went to find something to help you!” says she. But look at the King! He’s as cold as can be.',
  '“Warm fur’s what he needs!” says the fox. “That is true!” They all look at Rennick. “The fluffiest is YOU!”',
  'So he hugs the King, to warm him all day. The King rings the bell. “Bring me honey, I say!”',
  '“I told on the fox,” Rennick says with a sigh. “Now I’m the one stuck here! I shouldn’t have. My, my!”',
  'The King’s feeling better. No sneezes today! “I’m sorry,” says Rennick. The fox says, “Okay!”',
  'Now he rings his bell when the news is all swell. “Ding-a-ling! LUNCHTIME! Now THAT I will tell!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Sunspot Rock, King Cassius sneezes. HROOSH-CHOO! His tissue-stuffed mane flaps about in the breezes.',
  'Up come the animals, bringing good cheer, and {name} brings a card: “Get well soon, King dear!”',
  'But Rennick the wolf, with his notebook and bell, counts every visitor. “Ding-a-ling-a-ling! I’m going to TELL!” He tells on them all, and he thinks he does well!',
  '“That fox didn’t come! Fizzgig doesn’t care!” “NOT COME?” sniffs the King. HROOSH-CHOO! Tissues fly through the air.',
  '“The leaves are too crunchy! The song is too loud! Ding-a-ling-a-ling! I’m going to TELL!” he rings at the crowd. He tells on the leaves and the song as well!',
  '“I’ll find her!” says {name}, and runs through the grass, past snoozy old hippos who wave as they pass.',
  'There’s Fizzgig the fox with her basket of herbs. “Three spoonfuls of hurry, {name}! Come on, no more words!”',
  'They race up the rock. “Ding-a-ling-a-ling! She’s LATE! I’m going to TELL!” “Where have you BEEN?” sniffs the King. “I’m unwell!”',
  '“Searching for a cure,” Fizzgig says with a bow. Then {name} spots the King’s paws. They’re shivering now!',
  '“Warm fur! Yes!” says Fizzgig. “{name}, that’s true! The cure is the fluffiest fur. Rennick… that’s YOU!”',
  'So Rennick wraps round the King like a scarf. The King grabs the bell. “Ding-a-ling! Honey! Ding-a-ling! Make me laugh!”',
  'Rennick sighs, “I told tales to make Fizzgig look small, but the trouble came back to me after all.”',
  'By sunset the sneezes have all blown away. “Sorry,” says Rennick. “Tea?” Fizzgig asks. “Okay!” And {name} pours the cups.',
  'Now Rennick rings only for things that are swell: “Ding-a-ling-a-ling! LUNCHTIME! Now THAT I will tell!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Sunspot Rock, King Cassius sneezes. HROOSH-CHOO! His tissue-stuffed mane flaps about in the breezes. His nose is as red as a plum. “I’m poorly,” he groans, “and NOBODY’S come!”',
  'But up come the animals, bringing good cheer: soft leaves from the giraffe, a meerkat song, “Here, here!” The elephant gives the King a cool, gentle spray, and {name} brings a card: “Please get better today!”',
  'Then Rennick Tattersnoot, with his notebook and bell, counts every visitor. Counts them twice. Then, oh well… he grins a thin grin. “Ding-a-ling-a-ling! I’m going to TELL!”',
  '“That fox didn’t come! Fizzgig doesn’t care! She’s off having fun!” And the King starts to glare. “NOT COME?” he sniffs. HROOSH-CHOO! Tissues fly through the air.',
  '“The leaves are too crunchy! The song is too loud!” Ding-a-ling! Ding-a-ling! Rennick rings at the crowd. “Ding-a-ling-a-ling! I’m going to TELL!” Now everyone’s grumpy as well.',
  '“I’ll find her!” says {name}, and runs through the grass, past snoozy old hippos who wave as they pass, past termite towers as tall as a tree, to where a late fox might be.',
  'And there’s Fizzgig Spoonwhisk with her basket of herbs, muttering measuring words: “Two spoonfuls of ginger, one spoonful of mint, three spoonfuls of hurry! Come on, {name}, sprint!”',
  'They race up the rock. “Ding-a-ling-a-ling! She’s LATE! I’m going to TELL!” The King folds his paws with a sniffly frown. “Where have you BEEN, fox? I’m poorly and down!”',
  '“Out searching for a cure!” says Fizzgig, with a bow. Then {name} spots the King’s paws, shaking right now. He shivers and quivers from whiskers to tail. Brrr! His teeth chatter like hail.',
  '“Warm fur! Yes!” says Fizzgig. “{name}, that’s true! The very best cure is the fluffiest fur. Rennick… that’s YOU!” Rennick gulps. “Me?” he says, not very loud.',
  'So Rennick wraps round the King like a scarf, and the King grabs the bell. “Ding-a-ling! Make me laugh! Ding-a-ling! Honey! Ding-a-ling! Fluff! Ding-a-ling, Rennick! Not warm enough!”',
  'Ding-a-ling! goes the bell for more hums and more hugs. Rennick sighs, “I told tales to make Fizzgig look small, but the trouble came back to me after all.”',
  'By sunset the sneezes have all blown away. “I’m sorry,” says Rennick to Fizzgig. “Okay,” Fizzgig smiles. “Let’s share a spoonful of tea!” And {name} pours three cups: one, two and three.',
  'Rennick crosses out “Things That Are Not Fair” and writes “Nice Things I Saw”. Now the bell rings for something that’s swell: “Ding-a-ling-a-ling! LUNCHTIME! Now THAT I will tell!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Sunspot Rock, King Cassius Sniffleby sneezes. HROOSH-CHOO! His tissue-stuffed mane flaps about in the breezes. His nose is as red as a squashy ripe plum. “I’m poorly,” he groans, “and NOBODY’S come!”',
  'But up come the animals, bringing good cheer: soft leaves from the giraffe, a meerkat song, “Here, here!” The elephant gives the King a cool, gentle spray, and {name} brings a card: “Please get better today!”',
  'Then Rennick Tattersnoot, with his notebook and bell, counts every visitor. Counts them twice. Then, oh well… he grins a thin grin and he licks his thin lips. “Ding-a-ling-a-ling! I’m going to TELL!”',
  '“That fox didn’t come! Fizzgig Spoonwhisk doesn’t care! She’s off having fun!” And the King starts to glare. “NOT COME?” he sniffs. HROOSH-CHOO! His tissues go flying through the air.',
  '“And the leaves are too crunchy! The song is too loud!” Ding-a-ling! Ding-a-ling! Rennick rings at the crowd. “Ding-a-ling-a-ling! I’m going to TELL!” Now the King is grumpier, and everyone else is as well.',
  '“I’ll find her!” says {name}, and runs off through the grass, past snoozy old hippos who wave as they pass, past termite towers as tall as a tree, to wherever a late little fox might be.',
  'And there’s Fizzgig Spoonwhisk with her basket of herbs, in her stripy apron, muttering measuring words: “Two spoonfuls of ginger, one spoonful of mint, and three spoonfuls of hurry! Come on, {name}, sprint!”',
  'They race up the rock. “Ding-a-ling-a-ling! She’s LATE! I’m going to TELL!” The King folds his big paws with a sniffly frown. “Where have you BEEN, fox, while I’m poorly and down?”',
  '“Out searching for a cure!” says Fizzgig, with a bow. Then {name} spots the King’s paws, shaking right now. The King shivers and quivers from whiskers to tail. Brrr! His teeth chatter like hail.',
  '“Warm fur! Yes!” says Fizzgig. “{name}, that’s true! The very best cure is the fluffiest fur. Rennick… that’s YOU!” Rennick gulps. His thick, cloudy ruff stands on end. “Me?” he squeaks. “Hug the King? Like a friend?”',
  'So Rennick wraps round the King like a scarf, and the King grabs the bell: “Ding-a-ling! Make me laugh! Ding-a-ling! Honey! Ding-a-ling! Fluff! Ding-a-ling, Rennick! That’s still not warm enough!”',
  'Ding-a-ling! goes the bell, for more hums and more hugs. Ding-a-ling! for a back-scratch. Rennick sighs, “I told tales to make Fizzgig look small, but the trouble came back to me after all.”',
  'By sunset, the sneezes have all blown away. “I’m sorry,” says Rennick to Fizzgig. “Okay,” Fizzgig smiles. “Sorry I didn’t say where I’d be. Let’s share a spoonful of ginger tea!” And {name} pours three cups.',
  'Rennick crosses out “Things That Are Not Fair” and writes “Nice Things I Saw” instead. Now the bell rings for something that’s swell: “Ding-a-ling-a-ling! LUNCHTIME! Now THAT I will tell!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High on Sunspot Rock, under a pale daytime moon, King Cassius Sniffleby sneezes. HROOSH-CHOO! His tissue-stuffed mane flaps about in the breezes. His nose is as red as a squashy ripe plum. “I’m poorly,” he groans, “and NOBODY’S come!”',
  'But up come the animals, bringing good cheer: soft leaves from the giraffe, a meerkat song, “Here, here!” The elephant gives the King a cool, gentle spray, and {name} brings a card that says, “Please get better today!” The King sniffs. “Hmph. Fine.”',
  'Then Rennick Tattersnoot, as thin as a rake, with his notebook called “Things That Are Not Fair” and his little brass bell, counts every visitor. Counts them twice. Then, oh well… he grins a thin grin. “Ding-a-ling-a-ling! I’m going to TELL!”',
  '“That fox didn’t come! Fizzgig Spoonwhisk doesn’t care! She’s off having fun somewhere!” And the King starts to glare. “NOT COME?” he sniffs, and his whiskers go stiff. HROOSH-CHOO! His tissues go flying through the air.',
  '“And the leaves are too crunchy! The meerkat song is too loud! The spray is too splashy!” Ding-a-ling! He rings at the crowd. “Ding-a-ling-a-ling! I’m going to TELL!” Now the King is much grumpier, and everyone else is as well.',
  '“I’ll find her!” says {name}, and runs off through the tall golden grass, past snoozy old hippos who wave as they pass, past termite towers as tall as a tree, to wherever a late little fox might possibly be.',
  'And there’s Fizzgig Spoonwhisk, with her basket of herbs, in her stripy apron, muttering measuring words: “Two spoonfuls of ginger, one spoonful of mint, a spoonful of honey… and three spoonfuls of hurry! Come on, {name}, sprint!”',
  'They race up the rock, puffing, and what do they hear? “Ding-a-ling-a-ling! She’s LATE! I’m going to TELL! She’s here!” The King folds his big paws with a sniffly frown. “Where have you BEEN, fox, while I’m poorly and down?”',
  '“Out searching for a cure, Your Majesty!” says Fizzgig, with a bow. “I asked the oldest tortoise in the land.” Then {name} spots the King’s paws, shaking right now. The King shivers and quivers from whiskers to tail. Brrr! His teeth chatter like hail.',
  '“Warm fur! Yes!” says Fizzgig. “{name}, that’s true! The very best cure in the world is the fluffiest fur. And the fluffiest fur… Rennick, that’s YOU!” Rennick gulps. His thick, cloudy ruff stands on end. “Me?” he squeaks. “Hug the King? Like a friend?”',
  'So Rennick wraps round the King’s neck like a scarf, a grumbly grey scarf, and the King grabs the bell: “Ding-a-ling! Make me laugh! Ding-a-ling! Honey! Ding-a-ling! Fluff! Ding-a-ling, Rennick! That’s still not warm enough!”',
  'Ding-a-ling! goes the bell, for more hums and more hugs. Ding-a-ling! for a back-scratch. Ding-a-ling! for a song. Rennick sighs into the mane, “I told tales to make Fizzgig look small, but the trouble came back to me after all.”',
  'By sunset, the sneezes have all blown away. The King purrs, “I feel better. Thank you both.” “I’m sorry,” says Rennick to Fizzgig. “Okay,” Fizzgig smiles. “Sorry I didn’t say where I’d be. Let’s share a spoonful of ginger tea!” And {name} pours three cups.',
  'Rennick crosses out “Things That Are Not Fair” and writes “Nice Things I Saw” instead, in his very best writing. Now his little brass bell only rings for what’s swell: “Ding-a-ling-a-ling! LUNCHTIME! Now THAT I will tell!”',
];

export default {
  id: 'rennick-tattersnoot-is-going-to-tell',
  title: 'Rennick Tattersnoot Is Going to TELL (Ding-a-Ling!)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart'],
  source: { tale: 'The Lion, the Wolf, and the Fox', origin: "Aesop's Fables (Townsend no. 241)" },
  blurb:
    'King Cassius has a stinker of a cold, and Rennick the wolf has a little brass bell for telling on everybody. Ding-a-ling! The fox is late! Then the cure turns out to be the fluffiest fur in the land… Help {name} shout “Ding-a-ling-a-ling! I’m going to TELL!”',
  lesson: 'If you tell tales to get someone in trouble, the trouble can come back to you.',
  artStyle:
    'Warm, bouncy picture-book art in thick gouache with crayon scribble texture, on a golden savanna under a pale daytime moon: Sunspot Rock is a big flat orange rock with a shady den, acacia trees, termite towers as tall as trees and a muddy hippo pool. Palette of sunflower yellow, terracotta, sage green and sky blue. King Cassius Sniffleby is a big, sulky lion with a huge tangled honey-coloured mane stuffed with crumpled white tissues like blossoms, a bright plum-red nose and droopy eyelids; he wears a tartan dressing gown. Rennick Tattersnoot is a very thin grey wolf with skinny legs and an enormous fluffy cloud-white ruff around his neck, a little brass hand bell and a small black notebook titled “Things That Are Not Fair” (later crossed out to “Nice Things I Saw”). Fizzgig Spoonwhisk is a slim russet fox with a white-tipped tail, a red-and-cream stripy apron with a wooden spoon tucked in its tie, and a wicker basket of herbs, ginger roots and a honey pot. Side characters: a polite giraffe with leaves, a row of singing meerkats, a kindly elephant, snoozing hippos. Tissues flying through the air whenever the King sneezes is a running gag on every page with a HROOSH-CHOO.',
  scenes: [
    'Sunspot Rock under a pale daytime moon; King Cassius in his tartan dressing gown sneezing, tissues bursting out of his mane like blossoms.',
    'Animals arriving with get-well presents: a giraffe with leaves, meerkats singing, an elephant spraying a gentle shower; the child holding up a get-well card with a lion on it.',
    'Rennick the thin wolf with his huge fluffy ruff counting visitors in his notebook, ringing his little brass bell with a thin grin.',
    'Rennick pointing at an empty spot; the King glaring, mid-sneeze, tissues flying everywhere.',
    'Rennick ringing his bell at the giraffe, the meerkats and the elephant; everyone frowning, the King grumpier than ever.',
    'The child running through tall golden grass past waving, snoozy hippos and termite towers.',
    'Fizzgig in her stripy apron kneeling among herbs, measuring with a wooden spoon; the child and Fizzgig starting to sprint.',
    'The child and Fizzgig puffing up Sunspot Rock; Rennick ringing his bell triumphantly; the King folding his paws.',
    'Fizzgig bowing with her basket of ginger and honey; the child pointing at the King’s shivering paws and chattering teeth.',
    'Every head turning to look at Rennick and his enormous fluffy ruff; Rennick gulping, notebook slipping from his paw.',
    'Rennick wrapped around the King’s neck like a grumpy grey scarf while the King happily rings the brass bell; honey pot, a feather for tickling.',
    'Late afternoon: Rennick humming and hugging, looking wrung out, while the King rings for a back-scratch; Fizzgig and the child sipping tea nearby.',
    'Sunset: the King smiling, no more tissues; Rennick and Fizzgig shaking paws; the child pouring three cups of ginger tea.',
    'Everyone at a picnic on Sunspot Rock; Rennick ringing the bell for lunch, his notebook open to “Nice Things I Saw” with the old title crossed out.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What should {name} say to Rennick: ask him to stop ringing, or say “Let’s just wait for Fizzgig”?',
      options: [
        {
          icon: '🔕',
          label: 'Please stop ringing',
          line: '“Please stop ringing, Rennick,” says {name}. But Rennick rings on.',
        },
        {
          icon: '⏳',
          label: 'Wait for Fizzgig',
          line: '“Let’s just wait for Fizzgig,” says {name}. But Rennick rings on.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What does the shivering King need, {name}: a big furry hug, or the warmest fur coat?',
      options: [
        {
          icon: '🤗',
          label: 'A big furry hug',
          line: '“The King needs a big, warm, furry hug!” says {name}.',
        },
        {
          icon: '🧥',
          label: 'The warmest fur coat',
          line: '“The King needs the warmest fur coat!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
