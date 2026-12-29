import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sheep. Forty-two?',
  'Murdo counts. Hmm.',
  'Sorrel. {name}. Watch.',
  'Wolves. Cake.',
  '“Cousins!” “No.”',
  'Nice tail! Spin, spin.',
  '“Party!” “No.”',
  'Big bags.',
  '{name} looks. Yawn.',
  '“We can’t sleep.”',
  'Sorrel stays.',
  'Sniff. Sigh.',
  'Wool pillows.',
  'Zzz. Zzz. Zzz.',
  'Forty-seven. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is a hill. These are the sheep who live here. There are forty-two of them. It’s night.',
  'This is Old Murdo. He takes care of the sheep. He counts them. Forty-one. Forty-three. Hmm.',
  'This is Sorrel, a young dog. She keeps the sheep safe with {name}. She loves it when people say nice things to her.',
  'Here come three wolves. They’re so polite. They have a cake with them. It says FRIENDS.',
  '“We’re just like you,” they say. “We have the same ears!” “No,” says Murdo. He doesn’t trust them.',
  '“What a pretty tail you have, Sorrel!” they say. She’s so happy! Her tail spins and spins.',
  '“Come to our party!” they say. “Just leave the gate open.” Then they could get the sheep! “No,” says Murdo.',
  'Sorrel wants to go to the party. The wolves smile. They have three big bags with them.',
  '{name} looks at the bags. Why do they need bags for a party? They’re pillowcases! And one of the wolves yawns.',
  '“What are those for?” asks {name}. “We can’t sleep,” says a wolf. “Sheep are so soft. We want them for pillows.”',
  'Now Sorrel’s tail stops. “You just said nice things to trick me! My friends are here. I’m staying.”',
  'The wolves sit down on the grass. They’re so, so tired. Murdo looks at them. “Fine,” he says.',
  'He goes to the barn for some old wool. He puts it in their pillowcases. Soft pillows!',
  'They lie down on them, and they’re asleep right away. They didn’t even say thank you! The gate stays shut.',
  'Murdo counts everyone. Forty-two sheep, three wolves, Sorrel and {name}. He gets it right! Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is the hill. These are the sheep. There are forty-two sheep. Probably. The moon is out.',
  'This is Old Murdo. His beard is tucked into his collar. He counts the sheep. Forty-one. Forty-three. Hmm.',
  'This is Sorrel, a young sheepdog with one floppy ear. This is {name}. They are keeping watch. Sorrel likes compliments.',
  'Here come three wolves in velvet waistcoats. They are very polite. They have brought a cake. It says FRIENDS.',
  '“We are your cousins,” say the wolves. “Same ears. Same nose. Same tail.” Murdo looks at them. “No.”',
  '“Sorrel, what a beautiful tail,” says Lettice. Sorrel’s tail spins. It spins very fast. Sorrel lifts off the ground.',
  '“Come to our party,” say the wolves. “Sheep are boring. Just leave the gate open.” “No,” says Murdo.',
  'Sorrel thinks about the party. The wolves smile. The wolves have three very large bags.',
  '{name} looks at the bags. They are pillowcases. Very big ones. The wolves have dark rings under their eyes. Lorcan yawns.',
  '“Why do you need pillowcases?” asks {name}. “We can’t sleep,” says Lucius. “And sheep are so soft.”',
  'Sorrel’s tail stops. “You just wanted the gate open. Nice words aren’t a friend. My friends are here. I’m staying.”',
  'The wolves sit down on the grass. They are very, very tired. Lettice sniffs. Murdo sighs a long sigh. “Fine.”',
  'Murdo goes to the barn. He fills the pillowcases with old wool from last spring. “Don’t tell anyone,” he says.',
  'The wolves hug their pillows. They are asleep before they say thank you. The gate stays shut.',
  'Murdo counts. Forty-two sheep. Three wolves. One Sorrel. One {name}. “Forty-seven,” he says. He is right. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is the hill. These are the sheep. There are forty-two sheep. Probably. The moon is out, and the hill is quiet, and the gate is shut.',
  'This is Old Murdo, the sheepdog. His beard is so long he tucks it into his collar. He counts the sheep. Forty-one. Forty-three. Forty-two. He is not sure.',
  'This is Sorrel, a young sheepdog with one ear up and one ear down. This is {name}. They are keeping watch. Sorrel likes being told she is good. Very much.',
  'Here come three wolves in velvet waistcoats. They are very polite. They wipe their feet on nothing. They have brought a cake. The cake says FRIENDS.',
  '“We are your cousins,” say the wolves. “Same ears. Same nose. Same tail. Practically family.” Murdo looks at them for a long time. “No,” he says.',
  '“Sorrel, what a beautiful tail,” says Lettice. “The finest tail on the hill.” Sorrel’s tail spins. It spins very fast. Sorrel lifts a little way off the ground.',
  '“Come to our moonlight party in the woods,” say the wolves. “Sheep are boring. Just leave the gate open on your way out.” “No,” says Murdo.',
  'Sorrel thinks about the party. There might be games. The wolves smile very wide. The wolves are holding three very large bags. The sheep look at the bags.',
  '{name} looks closely. The bags are pillowcases. Very big, sheep-sized pillowcases. The wolves have dark rings under their eyes. Lorcan yawns. Then Lucius yawns.',
  '“Why do you need pillowcases?” asks {name}. The wolves look at each other. “We can’t sleep,” says Lucius. “Not for weeks. And sheep are so very soft.”',
  'Sorrel’s tail stops spinning. “You didn’t want me at your party. You wanted the gate open. Nice words aren’t the same as a friend. My friends are here. I’m staying.”',
  'The wolves sit down on the grass. They are very, very tired. Lettice sniffs into her waistcoat. Old Murdo sighs the longest sigh on the hill. “Fine,” he says.',
  'Murdo goes to the barn. He comes back with old wool from last spring’s haircut. He stuffs the three pillowcases full. “Don’t tell anyone,” he says. “I am not soft.”',
  'The wolves hug their woolly pillows. They are asleep before they can say thank you. Lorcan snores. The gate stays shut. The sheep move a little closer, anyway.',
  'Murdo counts. Forty-two sheep. Three wolves. One Sorrel. One {name}. “Forty-seven,” he says. He is right this time. Then he is asleep too. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is the hill. These are the sheep. There are forty-two sheep. Probably. The moon is out, and the hill is quiet, and the gate is shut. That is how it should be.',
  'This is Old Murdo, the sheepdog. His beard is so long he tucks it into his collar. He counts the sheep. Forty-one. Forty-three. Forty-two. One sheep in a stripy scarf keeps moving.',
  'This is Sorrel, a young sheepdog with one ear up and one ear down. This is {name}. They are keeping watch together. Sorrel likes being told she is a good dog. Very, very much.',
  'Here come three wolves in velvet waistcoats. They are very polite. They wipe their feet, although there is no mat. They have brought a cake. The cake says FRIENDS. It is a large cake.',
  '“We are your cousins,” say the wolves. “Same ears. Same nose. Same tail. We are practically family.” Old Murdo looks at them for a long time. “No,” he says. He eats some cake.',
  '“Sorrel, what a beautiful tail,” says Lettice. “The finest tail on the whole hill.” Sorrel’s tail spins. It spins very fast, like a windmill. Sorrel lifts a little way off the ground.',
  '“Come to our moonlight party in the woods,” say the wolves. “Sheep are so boring. Just leave the gate open on your way out. No reason.” “No,” says Murdo, with his mouth full.',
  'Sorrel thinks about the party. There might be games. There might be balloons. The wolves smile very wide. They are holding three very large bags. The sheep look at the bags. The bags look empty.',
  '{name} looks closely. The bags are pillowcases. Very big, sheep-sized pillowcases with frilly edges. The wolves have dark rings under their eyes. Lorcan yawns. Then Lucius yawns. Then Lettice yawns.',
  '“Why do you need pillowcases?” asks {name}. The wolves look at each other. “We can’t sleep,” says Lucius. “Not for weeks. Our beds are lumpy. And sheep are so very, very soft.”',
  'Sorrel’s tail stops spinning. Sorrel lands. “You didn’t want me at your party. You wanted the gate open. Nice words aren’t the same as a friend. My friends are here. I’m staying.”',
  'The three wolves sit down on the grass. They are very, very tired. Lettice sniffs into her waistcoat. Old Murdo sighs the longest sigh ever heard on the hill. “Oh, fine,” he says.',
  'Murdo goes to the barn. He comes back with a sack of old wool from last spring’s haircut. He stuffs the three pillowcases full and plump. “Don’t tell anyone,” he says. “I am not soft.”',
  'The wolves hug their woolly pillows. They are asleep before they can say thank you. Lorcan snores like a kettle. The gate stays shut. The sheep move a little closer to Murdo, anyway.',
  'Murdo counts. Forty-two sheep. Three wolves. One Sorrel. One {name}. “Forty-seven,” he says. He is right this time. Then he is asleep too, beard and all. Goodnight, hill.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is the hill. These are the sheep. There are forty-two sheep. Probably. The moon is out, the stars are out, the hill is quiet, and the gate is shut. That is exactly how it should be. Nothing is going to happen.',
  'This is Old Murdo, the oldest sheepdog on the hill. His beard is so long he tucks it into his collar. He counts the sheep. Forty-one. Forty-three. Forty-two. One small sheep in a stripy scarf keeps moving.',
  'This is Sorrel, a young sheepdog with one ear up and one ear down. This is {name}. They are keeping watch together tonight. Sorrel likes being told she is a good dog. Very, very, very much.',
  'Here come three wolves in matching velvet waistcoats. They are very polite. They wipe their feet carefully, although there is no mat. They have brought a cake. The cake says FRIENDS. It is a surprisingly large cake.',
  '“We are your cousins,” say the wolves. “Look. Same ears. Same nose. Same tail. We are practically family.” Old Murdo looks at them for a long, long time. “No,” he says. Then he has a slice of cake.',
  '“Sorrel, what a beautiful tail,” says Lettice, the smoothest wolf. “The finest tail on the whole hill.” Sorrel’s tail begins to spin. It spins very fast, like a windmill in a gale. Sorrel lifts a little way off the ground.',
  '“Come to our moonlight party in the woods,” say the wolves. “Sheep are so boring. And just leave the gate open on your way out. For no reason. No reason at all.” “No,” says Murdo, with his mouth full of cake.',
  'Sorrel thinks about the party. There might be games. There might be balloons. The wolves smile very wide. They are holding three very large bags. The sheep look at the bags. The bags look back. They are empty.',
  '{name} looks closely. The bags are pillowcases. Very big, sheep-sized pillowcases with frilly edges. The wolves have dark rings under their eyes, as if they have not slept for weeks. Lorcan yawns. Then Lucius yawns. Then Lettice yawns.',
  '“Why do you need pillowcases?” asks {name}. The three wolves look at each other. “We can’t sleep,” says Lucius at last. “Not for weeks and weeks. Our beds are so lumpy. And sheep are so very, very soft.”',
  'Sorrel’s tail stops spinning. Sorrel lands with a bump. “You didn’t want me at your party. You just wanted the gate open. Nice words aren’t the same as a friend. My friends are here, on this hill. I’m staying.”',
  'The three wolves sit down on the cold grass. They are very, very tired. Lettice sniffs quietly into her velvet waistcoat. Old Murdo sighs the longest sigh ever heard on the hill, from his nose to his tail. “Oh, fine,” he says.',
  'Murdo plods off to the barn. He comes back with a sack of old wool from last spring’s haircut. He stuffs the three pillowcases full and plump. “Don’t tell anyone about this,” he says. “I am not soft. Not at all.”',
  'The wolves hug their woolly pillows. They are asleep before they can even say thank you. Lorcan snores like a little kettle. The gate stays shut. The sheep move a little closer to Old Murdo, anyway. Just in case.',
  'Murdo counts one last time. Forty-two sheep. Three wolves. One Sorrel. One {name}. “Forty-seven,” he says. He is right, this time. Then he is asleep too, beard and all, with cake on his nose. Goodnight, hill.',
];

export default {
  id: 'old-murdo-is-not-going-to-the-party',
  title: 'Old Murdo Is Not Going to the Party',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'counting-along'],
  source: { tale: 'The Wolves and the Sheepdogs', origin: 'Aesop’s Fables (Townsend no. 173)' },
  blurb:
    'Three very polite wolves in velvet waistcoats have brought a cake that says FRIENDS, and they would love the sheepdogs to come to their party. Just leave the gate open. Old Murdo says no. Sorrel’s tail says yes. {name} says: why are you carrying three enormous pillowcases?',
  lesson: 'Sweet words don’t make someone a friend, so stay with the friends who count on you.',
  artStyle:
    'Quiet, deadpan picture-book art in muted gouache with dry pencil outlines and lots of empty space, on a round moonlit hill with a wooden gate, a stone barn and a dark wood at the edge. Mostly flat, calm compositions where the joke sits in a small detail. Old Murdo is a very old, shaggy black-and-white sheepdog with heavy-lidded eyes and a long grey beard tucked into his red collar. Sorrel is a young, slim brown-and-white sheepdog with one ear straight up and one ear flopped down; when complimented, her tail spins like a propeller and she lifts slightly off the ground. The three wolves (Lucius, Lorcan and Lettice) are tall, neatly combed grey wolves in matching plum velvet waistcoats, with very wide polite smiles and dark tired rings under their eyes; they carry a large cake iced FRIENDS and three huge frilly pillowcases. Forty-two round white sheep, one small sheep in a stripy scarf who is in a different place on every page. The child wears pyjamas and wellies and holds a small torch. Palette of night blues, moss greens, wool whites and one plum accent; calm, dry and funny, never scary: the wolves look sleepy and awkward, not fierce.',
  scenes: [
    'A wide moonlit hill with a shut gate and forty-two round sheep; one small sheep in a stripy scarf.',
    'Old Murdo with his beard tucked into his collar, counting sheep with a paw raised; the scarf sheep has moved.',
    'Sorrel with one ear up, one ear down, sitting proudly beside the child with a torch.',
    'Three wolves in plum velvet waistcoats wiping their feet where there is no mat, holding a big cake iced FRIENDS.',
    'The wolves pointing at their ears and tails; Old Murdo staring flatly back.',
    'Lettice complimenting Sorrel; Sorrel’s tail spinning like a propeller, her paws just off the grass.',
    'The wolves gesturing toward the dark wood and the gate; Murdo saying no with cake in his mouth.',
    'Sorrel daydreaming of balloons; the wolves smiling wide, holding three huge empty bags; the sheep staring at the bags.',
    'Close-up: the bags are huge frilly pillowcases; three wolves with dark tired rings under their eyes, yawning in a row.',
    'The child asking a question; the three wolves looking at each other sheepishly.',
    'Sorrel landing with a bump, tail still, standing between the wolves and the gate beside Murdo and the child.',
    'Three tired wolves sitting slumped on the grass; Lettice sniffling into her waistcoat; Murdo sighing.',
    'Murdo coming out of the barn with a sack of old wool, stuffing the pillowcases plump.',
    'The three wolves fast asleep hugging woolly pillows; the gate shut; the sheep huddled close to Murdo.',
    'Everyone asleep on the hill under the moon; Murdo with cake on his nose; the scarf sheep finally counted.',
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
      ask: 'What should {name} give Sorrel for keeping such a good watch: a pat, or a biscuit?',
      options: [
        {
          icon: '🤚',
          label: 'A pat',
          line: '{name} gives Sorrel a pat. Sorrel’s tail spins a little.',
        },
        {
          icon: '🍪',
          label: 'A biscuit',
          line: '{name} gives Sorrel a biscuit. Sorrel’s tail spins a little.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} look at more closely: the wolves’ big smiles, or their big bags?',
      options: [
        {
          icon: '😁',
          label: 'The big smiles',
          line: '{name} looks at the smiles. They are very wide. Then at the bags.',
        },
        {
          icon: '🛍️',
          label: 'The big bags',
          line: '{name} looks at the bags. They are very large. And very empty.',
        },
      ],
    },
  ],
} satisfies StarterStory;
