import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Flip-flop, {name}. Hum-dee-dum!',
  'Eleven piglets!',
  'Tadpoles! Chicks!',
  'Ants! Hum-dee-dum.',
  'How many?',
  'One. A lion!',
  'Splash! Hum-dee-dum.',
  'Wind! Help!',
  'The bathtub!',
  'Kiki: ROAR!',
  'Stop! Safe!',
  'What a lion!',
  'Yours too.',
  'All say: hum-dee-dum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Marisol is a lion. Kiki is her cub. They go to a big picnic with {name}. Marisol walks slowly and says, “Hum-dee-dum!”',
  'Lots of moms are there with their babies. Mrs. Hogwallop the pig has eleven piglets in striped socks!',
  'Madame Ribbitson the frog has three hundred babies! They’re in a bathtub with wheels. And the hen has twenty-two chicks.',
  'There’s only one spot left. It’s next to some ants. They take Marisol’s sandwich! She’s not mad. “Hum-dee-dum!”',
  '“I have eleven babies!” says the pig. “I have three hundred!” says the frog. “Marisol, how many do you have?”',
  '“One,” says Marisol. They all laugh. “Only ONE?” “Yes, only one,” says Marisol. “But she’s a lion.”',
  'The piglets spill her drink. The frogs splash her. The chicks pull her tail! Marisol just hums. “Hum-dee-dum.”',
  'Then a big wind blows! Socks fly away. Chicks run all over. The moms shout. But Kiki stays calm, like her mom.',
  '“Look!” says {name}. The bathtub is rolling down the hill! The baby frogs are in it, and it’s going to the river!',
  'Kiki takes a big breath. “ROAR!” It’s so loud that they all stop running around. Now they can hear {name}!',
  'Marisol walks down the hill. She puts out one paw, and she stops the bathtub. Phew! The baby frogs are safe.',
  'Kiki helps get all the little ones back. “You have only one,” says the pig. “But what a lion!”',
  '“We’re sorry that we laughed,” says the frog. “All our babies are great,” says Marisol. “One or lots!”',
  'The ants even give the sandwich back! Then Kiki shows everyone her mom’s saying. “Hum-dee-dum, it’s all sunny!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Under two suns, Marisol the lioness flip-flops to the Big Family Picnic. Kiki the cub and {name} come too. Hum-dee-dum!',
  'Marisol stops to sniff every flower, so they’re last. Mrs. Hogwallop is already there, with eleven piglets in eleven striped socks.',
  'Madame Ribbitson has three hundred tadpoles in a bathtub on wheels. Mrs. Peckabee has twenty-two chicks… and one ladybird.',
  'The only spot left is by the anthill. The ants carry off Marisol’s sandwich. She just says, “Hum-dee-dum, it’s all sunny.”',
  '“I have eleven!” “I have three hundred!” “I have twenty-two!” Then they all look at Marisol. “How many have YOU got?”',
  '“One,” says Marisol. The others laugh. “Only ONE?” Marisol sips her smoothie. “Only one. But she’s a lion.”',
  'Piglets knock her smoothie over. Tadpoles splash her fur frizzy. Chicks skip with her tail. “Hum-dee-dum, it’s all sunny.”',
  'Then a big wind blows across the picnic! Socks fly, chicks scatter, piglets run in circles, and all the mothers shout.',
  'Kiki stays calm, just like her mum. {name} spots the tadpole bathtub rolling down the hill toward Muddle River!',
  'Kiki takes a deep breath and lets out her very first ROAR. Everyone stops. The chicks stop. The piglets stop.',
  'Marisol strolls down the hill, flip-flop, flip-flop, and stops the bathtub with one paw, right at the water’s edge.',
  'Kiki counts the chicks back. {name} gathers piglets and socks. “Only one,” says Mrs. Hogwallop. “But what a lion.”',
  '“We were silly to boast,” says Madame Ribbitson. “Yours are wonderful too,” says Marisol. “It was never about how many.”',
  'Then the ants bring back the sandwich, and Kiki teaches everyone the saying. “Hum-dee-dum, it’s all sunny!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under two suns, Marisol the lioness flip-flops slowly to the Big Family Picnic. Kiki the cub and {name} come too. Marisol sips a mango smoothie and says, “Hum-dee-dum, it’s all sunny.”',
  'Marisol stops to sniff every flower, so they arrive last. Mrs. Hogwallop the warthog is already there, with eleven piglets in eleven striped socks, all talking at once.',
  'Madame Ribbitson the frog has three hundred tadpoles in a bathtub on wheels. Mrs. Peckabee the guinea hen has twenty-two chicks who count off. “…twenty-two, twenty-three?” It’s a ladybird.',
  'The only spot left is right next to the anthill. Marching ants carry off Marisol’s sandwich, one crumb at a time. Marisol just leans back. “Hum-dee-dum, it’s all sunny.”',
  '“I have eleven!” says Mrs. Hogwallop. “I have three hundred!” says Madame Ribbitson. “I have twenty-two!” says Mrs. Peckabee. Then they all look at Marisol. “And how many have YOU got?”',
  '“One,” says Marisol. The others hoot with laughter. “Only ONE?” Marisol sips her smoothie, slow and cool. “Only one. But she’s a lion.” Kiki sits up very tall.',
  'The piglets knock her smoothie into her lap. The tadpoles splash her fur all frizzy. The chicks use her tail as a skipping rope. Marisol just smiles. “Hum-dee-dum, it’s all sunny.”',
  'Then a big, gusty wind blows across the picnic! Socks fly off like kites. Chicks scatter into the long grass. Piglets run in circles. All the mothers shout at once.',
  'But Kiki stays calm and still, just like her mum. And {name} spots something nobody else has seen: the tadpole bathtub, rolling down the hill toward Muddle River!',
  'Kiki takes a deep, slow breath, and lets out her very first ROAR. It’s small, but it’s mighty. Everyone stops. The piglets stop. The chicks stop. Even the mothers stop.',
  'Marisol strolls down the hill, flip-flop, flip-flop, not hurrying one bit, and stops the bathtub with one paw, right at the water’s edge. Three hundred tadpoles cheer. “Blub!”',
  'Kiki counts the chicks back, calm and slow. {name} gathers piglets and socks. Mrs. Hogwallop blinks. “Only one,” she says softly. “But my word, what a lion.”',
  '“We were silly to boast,” says Madame Ribbitson. Marisol shakes her head. “Yours are all wonderful too. It was never about how many. It’s about how they shine.”',
  'Then the ants march back with Marisol’s sandwich, and Kiki teaches every little one the saying. Eleven piglets, three hundred tadpoles and twenty-two chicks say, “Hum-dee-dum, it’s all sunny!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Under two suns on the Twin-Sun Savannah, Marisol the lioness flip-flops slowly to the Big Family Picnic. Kiki the cub and {name} come too. Marisol wears a flower behind one ear, sips a mango smoothie, and says, “Hum-dee-dum, it’s all sunny.”',
  'Marisol stops to sniff every single flower on the way, so they arrive last. Mrs. Hogwallop the warthog is already there, with eleven piglets in eleven striped socks, all talking at once and none of them listening.',
  'Madame Ribbitson the frog has three hundred tadpoles in a bathtub on wheels. Mrs. Peckabee the guinea hen has twenty-two chicks who count off in a line. “…twenty-one, twenty-two, twenty-three?” It’s a ladybird. Again.',
  'The only spot left is right next to the anthill. A line of marching ants carries off Marisol’s sandwich, one crumb at a time. Marisol just leans back on her towel. “Hum-dee-dum, it’s all sunny.”',
  '“I have eleven!” says Mrs. Hogwallop. “I have three hundred!” says Madame Ribbitson. “I have twenty-two!” says Mrs. Peckabee, fluffing up. Then they all turn to Marisol. “And how many have YOU got, dear?”',
  '“One,” says Marisol. The others hoot and honk with laughter. “Only ONE?” Marisol sips her smoothie, slow and cool. “Only one. But she’s a lion.” Kiki sits up very, very tall.',
  'The piglets knock her smoothie into her lap. The tadpoles splash her fur until it’s all frizzy. The chicks use her tail as a skipping rope. Marisol just smiles a slow smile. “Hum-dee-dum, it’s all sunny.”',
  'Then a big, gusty wind blows across the picnic! Striped socks fly off like kites. Chicks scatter into the long grass. Piglets run in circles, bumping noses. And all the mothers shout at once.',
  'But Kiki stays calm and still, just like her mum. And {name} spots something that nobody else has noticed: the tadpole bathtub, rolling faster and faster down the hill toward Muddle River!',
  'Kiki takes a deep, slow breath, all the way down to her paws, and lets out her very first ROAR. It’s small, but it’s mighty. Everyone stops. The piglets stop. The chicks stop. Even the mothers stop.',
  'Marisol strolls down the hill, flip-flop, flip-flop, not hurrying one little bit, and stops the bathtub with one paw, right at the water’s edge. Three hundred tadpoles cheer at once. “Blub-blub-hooray!”',
  'Kiki counts the chicks back into line, calm and slow, ladybird included. {name} gathers up piglets and socks. Mrs. Hogwallop blinks. “Only one,” she says softly. “But my word, what a lion.”',
  '“We were silly to boast,” says Madame Ribbitson, looking at her toes. Marisol shakes her head. “Yours are all wonderful too. It was never about how many. It’s about how each one shines.”',
  'Then the ants march back with Marisol’s sandwich, one crumb at a time, and Kiki teaches every little one the saying. Eleven piglets, three hundred tadpoles, twenty-two chicks and a ladybird say, “Hum-dee-dum, it’s all sunny!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Under two warm suns on the Twin-Sun Savannah, Marisol the lioness flip-flops slowly to the Big Family Picnic. Kiki the cub and {name} come too. Marisol wears a pink flower behind one ear, sips a mango smoothie through a bendy straw, and says, “Hum-dee-dum, it’s all sunny.”',
  'Marisol stops to sniff every single flower on the way, even the prickly ones, so they arrive last. Mrs. Hogwallop the warthog is already there, with eleven piglets in eleven striped socks, all talking at once and none of them listening.',
  'Madame Ribbitson the frog has three hundred tadpoles in a bathtub on wheels. Mrs. Peckabee the guinea hen has twenty-two chicks who count off in a perfect line. “…twenty-one, twenty-two, twenty-three?” It’s a ladybird. Again. It always is.',
  'The only spot left is right next to the anthill. A long line of marching ants carries off Marisol’s sandwich, one crumb at a time, like a tiny parade. Marisol just leans back on her stripy towel. “Hum-dee-dum, it’s all sunny.”',
  '“I have eleven!” says Mrs. Hogwallop proudly. “I have three hundred!” croaks Madame Ribbitson. “I have twenty-two!” clucks Mrs. Peckabee, fluffing up her feathers. Then they all turn to Marisol. “And how many have YOU got, dear?”',
  '“One,” says Marisol. The others hoot and honk and croak with laughter. “Only ONE? Just one?” Marisol sips her smoothie, slow and cool as a shady pool. “Only one. But she’s a lion.” Kiki sits up very, very tall.',
  'The piglets knock her smoothie right into her lap. The tadpoles splash her fur until it’s all frizzy. The chicks use her tail as a skipping rope, counting every jump. Marisol just smiles a long, slow smile. “Hum-dee-dum, it’s all sunny.”',
  'Then a big, gusty wind blows across the picnic! Striped socks fly off like kites. Chicks scatter into the long grass. Piglets run in circles, bumping noses. Plates spin. And all the mothers flap and shout at once, which helps nobody.',
  'But Kiki stays calm and still, just like her mum. And {name} spots something that nobody else has noticed in all the fuss: the tadpole bathtub, rolling faster and faster and faster down the hill toward Muddle River!',
  'Kiki takes a deep, slow breath, all the way down to her paws, and lets out her very first ROAR. It’s small, but it’s mighty. Everyone stops. The piglets stop. The chicks stop. Even the flapping, shouting mothers stop.',
  'Marisol strolls down the hill, flip-flop, flip-flop, not hurrying one little bit, and stops the bathtub with one paw, right at the water’s edge, without spilling a drop. Three hundred tadpoles cheer at once. “Blub-blub-hooray!”',
  'Kiki counts the chicks back into line, calm and slow, ladybird included. {name} gathers up piglets and socks, matching every pair. Mrs. Hogwallop blinks. “Only one,” she says softly. “But my word, what a lion.”',
  '“We were silly to boast,” says Madame Ribbitson, looking down at her webbed toes. Marisol shakes her head kindly. “Yours are all wonderful too. It was never about how many. It’s about how each one shines.”',
  'Then the ants march back with Marisol’s sandwich, one crumb at a time, to say sorry, and Kiki teaches every little one the saying. Eleven piglets, three hundred tadpoles, twenty-two chicks and a ladybird say, “Hum-dee-dum, it’s all sunny!”',
];

export default {
  id: 'marisol-has-only-one',
  title: 'Marisol Has Only One (and She’s a Lion)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'cool-and-calm',
  touches: ['shout-along', 'counting-along'],
  source: { tale: 'The Lioness', origin: "Aesop's Fables (Townsend no. 23)" },
  blurb:
    'Eleven piglets, three hundred tadpoles, twenty-two chicks… and Marisol the lioness has just one cub. Everyone laughs. Marisol sips her smoothie. Then the wind blows, a bathtub rolls, and {name} learns what one small, calm lion can do.',
  lesson:
    'There’s no need to boast about having more: one really good thing can be worth a whole crowd.',
  artStyle:
    'Sun-warmed gouache with loose, cheerful brushwork and a few cut-paper shapes, in apricot, mango orange, savanna gold, leaf green and sky turquoise; the Twin-Sun Savannah with two suns in the sky, flat-topped trees, a grassy hill sloping down to the slow brown Muddle River, picnic blankets, and a busy anthill. Marisol is a big, golden, unhurried lioness with heavy-lidded happy eyes, a pink flower behind one ear, yellow flip-flops on her back paws, a stripy towel over her shoulder and a mango smoothie with a bendy straw. Kiki is a small round cub with a tuft of fur on her head and a tiny stripy towel just like her mum’s. Mrs. Hogwallop is a stout warthog in a polka-dot apron with eleven piglets in red-and-white striped socks (some socks always flying off). Madame Ribbitson is a plump green frog in a pearl necklace pushing a clawfoot bathtub on wheels full of three hundred wiggly tadpoles. Mrs. Peckabee is a speckled guinea hen with twenty-two fluffy chicks in a line and, at the end of every line, one red ladybird. The song line appears each time in curly hand-lettering floating near Marisol.',
  scenes: [
    'Two suns over the savanna: Marisol flip-flopping along with a smoothie, Kiki copying her walk, the child beside them; music notes drifting from Marisol.',
    'Marisol sniffing a flower while the picnic is already in full swing; Mrs. Hogwallop and eleven piglets in striped socks, all chattering.',
    'Madame Ribbitson’s bathtub on wheels full of tadpoles; Mrs. Peckabee’s chicks in a line with a ladybird at the end.',
    'Marisol lounging next to the anthill while a parade of ants carries off her sandwich crumb by crumb.',
    'The three mothers proudly showing off their crowds of little ones and turning to Marisol.',
    'The mothers laughing; Marisol calmly sipping; Kiki sitting up very tall beside her.',
    'Mishaps: smoothie in Marisol’s lap, frizzy wet fur, chicks skipping over her tail; Marisol smiling.',
    'A huge gust: socks flying like kites, chicks tumbling into grass, piglets bumping noses, mothers flapping.',
    'Kiki calm in the middle of the chaos; the child pointing at the bathtub rolling down the hill to the river.',
    'Kiki’s first roar drawn as a small round burst of sound; everyone frozen mid-step.',
    'Marisol strolling, flip-flops flapping, stopping the bathtub with one paw at the river’s edge; tadpoles cheering.',
    'Kiki leading the chicks back in a line; the child carrying piglets and an armful of striped socks; Mrs. Hogwallop amazed.',
    'Madame Ribbitson looking at her toes; Marisol shaking her head kindly, everyone sharing the picnic.',
    'The ants returning the sandwich; Kiki conducting a huge choir of piglets, tadpoles, chicks and a ladybird; Marisol finally lying back in the sun.',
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
      ask: 'Everyone laughed at “only one.” What should {name} give Kiki: a high-five, or a big hug?',
      options: [
        {
          icon: '✋',
          label: 'A high-five',
          line: '{name} gives Kiki a high-five. Smack! But the picnic is about to get messy.',
        },
        {
          icon: '🤗',
          label: 'A big hug',
          line: '{name} gives Kiki a big squeezy hug. But the picnic is about to get messy.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'The bathtub is rolling toward the river! What should {name} shout: “Kiki, ROAR!” or “Marisol, quick!”?',
      options: [
        {
          icon: '🦁',
          label: 'Kiki, ROAR!',
          line: '“Kiki, ROAR!” shouts {name}.',
        },
        {
          icon: '🏃',
          label: 'Marisol, quick!',
          line: '“Marisol, quick!” shouts {name}. But Kiki is closer.',
        },
      ],
    },
  ],
} satisfies StarterStory;
