import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A sheep. Baa?',
  'No! BEEP!',
  'One boot! BEEP!',
  'Wobble, wobble! BEEP!',
  'Pot hat! BEEP!',
  'Achoo! Plop! BEEP!',
  'Socks! BEEP!',
  'Paint, paint… pig!',
  'Say it, {name}!',
  'Topple! BEEP!',
  'Gwen laughs!',
  'BEEP, BEEP, BEEP!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} meets a sheep on a farm. Sheep say baa. So {name} says, “Baa?”',
  '“BEEP!” says the sheep. What? She doesn’t say baa. She says beep! She’s a squeaky-beep sheep!',
  'She found one boot, and she wears it every day. Now she’s a one-boot, squeaky-beep sheep! BEEP!',
  'The sheep loves her boot so much that she dances! She wobbles just like jelly! BEEP!',
  'Bonk! She bumps into a flowerpot. It lands on her head! Now she has a flowerpot hat! BEEP!',
  'The flower in the pot tickles her nose. Achoo! She sneezes so hard that she falls into a puddle. Plop! BEEP!',
  'Her three bare feet get cold. So she knits some socks! BEEP!',
  'Farmer Gwen paints the sheep’s name on the gate. But now her name is so long! There’s no more room! So she paints the rest on the pig.',
  '{name} tries to say the whole long name. “The sock… puddle… wobble… beep…” It’s too funny! {name} giggles.',
  '{name} giggles so hard that {name} falls into the hay. The sheep falls in too! BEEP!',
  'Off comes the pot! Off comes the boot! Farmer Gwen never laughs. But now she laughs so hard that she says, “BEEP!”',
  'Now the sheep doesn’t need a long name. She’s just {name}’s friend. BEEP, BEEP!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Bramblebottom Farm, {name} met a sheep. Just a sheep, woolly and white. “Baa?” said {name}, to be friendly.',
  'The sheep opened her mouth and said, “BEEP!” She had a squeaky beep. She was a squeaky-beep sheep! BEEP!',
  'She had found one boot in the hay, and she wore it every day. A one-boot, squeaky-beep sheep! BEEP!',
  'The boot went squelch. She loved it so much, she danced like a jelly. A jelly-wobble, one-boot, squeaky-beep sheep!',
  'She wobbled into a flowerpot, which landed on her head. A flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'The flower tickled her nose. Achoo! She sneezed into a puddle. A puddle-plopping, flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep!',
  'Her three bare feet got cold, so she knitted socks. A sock-knitting, puddle-plopping, flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep!',
  'Farmer Gwen, who never laughs, painted the name on the gate. She ran out of gate. She painted the barn. Then the pig.',
  '{name} took a big breath to say it all. “The sock-knitting, puddle-plopping, flowerpot… wobble… beep…” And {name} giggled.',
  '{name} giggled so hard, {name} toppled into the hay. The sheep laughed so hard, she toppled too. BEEP!',
  'Off flew the flowerpot. Off flew the boot. The knitting came undone. And Farmer Gwen, who never laughs, snorted. “BEEP!”',
  'Now the pig has a very long name painted on his side. He doesn’t mind. And the sheep? She’s {name}’s friend. BEEP!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Bramblebottom Farm, where the hens wear little collars and the pig has opinions, {name} met a sheep. Just a sheep, woolly and white. “Baa?” said {name}, to be friendly.',
  'The sheep opened her mouth, took a breath and said, “BEEP!” Not baa. Beep. She had a squeaky beep, like a bicycle horn. She was a squeaky-beep sheep! BEEP!',
  'She had found one boot in the hay, just one, and she wore it every single day on her front left foot. She was a one-boot, squeaky-beep sheep! BEEP!',
  'Squelch went the boot. She loved that squelch so much, she danced like a jelly on a plate. She was a jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'She wobbled right into the flowerpots, and one landed on her head, daisy and all. She was a flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'The daisy tickled her nose. Achoo! She sneezed herself into a puddle. Plop! She was a puddle-plopping, flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'Now her three bare feet were wet and cold, so she knitted socks. She was a sock-knitting, puddle-plopping, flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'Farmer Gwen, who never laughs, painted the name on the gate. She ran out of gate. She painted the rest on the barn door. She ran out of door. Then she painted the pig.',
  '{name} took a great big breath to say it all at once. “The sock-knitting, puddle-plopping, flowerpot-hat, jelly… wobble… one… beep…” And {name} started to giggle.',
  '{name} giggled so hard, {name} toppled right over into the hay. The sheep laughed so hard, she toppled over too, with all four feet in the air. BEEP!',
  'Off flew the flowerpot. Off flew the boot. The knitting came undone in a long, loopy string. And Farmer Gwen, who never ever laughs, snorted. Then she said, “BEEP!”',
  'Now the pig has a very long name painted down his side, and he doesn’t mind one bit. And the sheep? She has a much shorter name now: {name}’s friend. BEEP!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Bramblebottom Farm, where the hens wear little collars and the pig has strong opinions about mud, {name} met a sheep. Just a sheep, woolly and white and round as a cloud. “Baa?” said {name}, to be friendly.',
  'The sheep opened her mouth, took a deep breath and said, “BEEP!” Not baa. Beep. She had a squeaky beep, exactly like a bicycle horn. She was a squeaky-beep sheep! Say it with her: BEEP!',
  'She had found one boot in the hay, just one, and she wore it every single day on her front left foot. Nobody knew where the other one was. She was a one-boot, squeaky-beep sheep! BEEP!',
  'Squelch went the boot. She loved that squelch so much, she danced like a jelly on a plate. Wibble, wobble, squelch. She was a jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'She wobbled right into Farmer Gwen’s flowerpots, and one landed on her head, daisy and all. It fit perfectly. She was a flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'The daisy tickled her nose. Achoo! She sneezed herself right into a puddle. Plop! She was a puddle-plopping, flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'Now her three bare feet were wet and cold, so she knitted socks, very fast, with her own wool. She was a sock-knitting, puddle-plopping, flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'Farmer Gwen, who never laughs, painted the name on the gate. She ran out of gate. She painted the rest on the barn door. She ran out of door. So, with a sigh, she painted the pig.',
  '{name} took a great big breath to say it all at once, very fast. “The sock-knitting, puddle-plopping, flowerpot-hat, jelly… wobble… one… boot… beep…” And {name} started to giggle.',
  '{name} giggled so hard, {name} toppled right over into the hay. The sheep laughed so hard, she toppled over too, with all four feet waving in the air. BEEP! BEEP! BEEP!',
  'Off flew the flowerpot. Off flew the boot. The knitting came undone in a long, loopy string across the yard. And Farmer Gwen, who never ever laughs, snorted. Then she said, “BEEP!”',
  'Now the pig has a very long name painted down his side, and he doesn’t mind one bit. He thinks it suits him. And the sheep? She has a much shorter name now: {name}’s friend. BEEP!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Bramblebottom Farm, where the hens wear little collars and the pig has very strong opinions about mud, {name} met a sheep. Just a sheep, woolly and white and round as a cloud on legs. “Baa?” said {name}, politely, to be friendly.',
  'The sheep opened her mouth, took a deep breath and said, “BEEP!” Not baa. Beep. She had a squeaky beep, exactly like a bicycle horn, and nobody knew why. She was a squeaky-beep sheep! Say it with her: BEEP!',
  'She had found one boot in the hay, just one, and she wore it every single day on her front left foot. Nobody knew where the other boot was. Nobody asked. She was a one-boot, squeaky-beep sheep! BEEP!',
  'Squelch went the boot with every step. She loved that squelch so much, she danced like a jelly on a plate. Wibble, wobble, squelch. She was a jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'She wobbled right into Farmer Gwen’s row of flowerpots, and one landed upside down on her head, daisy and all. It fit perfectly. She was a flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'The daisy dangled down and tickled her nose. Achoo! She sneezed herself right into the biggest puddle on the farm. Plop! She was a puddle-plopping, flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'Now her three bare feet were wet and cold, so she knitted socks, very fast, using her very own wool. She was a sock-knitting, puddle-plopping, flowerpot-hat, jelly-wobble, one-boot, squeaky-beep sheep! BEEP!',
  'Farmer Gwen, who never laughs, painted the whole name on the gate. She ran out of gate. She painted the rest on the barn door. She ran out of door. So, with a long, tired sigh, she painted the pig.',
  '{name} took a great big breath to say it all at once, as fast as possible. “The sock-knitting, puddle-plopping, flowerpot-hat, jelly… wobble… one… boot… squeaky… beep…” And {name} started to giggle, and could not stop.',
  '{name} giggled so hard, {name} toppled right over backward into the hay. The sheep laughed so hard, she toppled over too, with all four feet waving in the air, three in socks and one in a boot. BEEP! BEEP! BEEP!',
  'Off flew the flowerpot. Off flew the boot. The knitting came undone in a long, loopy string across the whole yard. And Farmer Gwen, who never, ever laughs, snorted. Then she wiped her eyes and said, “BEEP!”',
  'Now the pig has a very long name painted down his side, and he doesn’t mind one bit. He thinks it suits him, and he shows it to visitors. And the sheep? She has a much shorter name now: {name}’s friend. BEEP!',
];

export default {
  id: 'sheep-with-a-squeaky-beep',
  title: 'The Sheep With a Squeaky Beep',
  mood: 'daytime',
  genre: 'funny',
  voice: 'cumulative',
  touches: ['pile-up', 'shout-along'],
  blurb:
    'There was a sheep who said BEEP. Then she found one boot, and things got wobbly. Her name grows on every page, until {name} has to try to say it all in one breath.',
  lesson: 'Laughing together is a quick way to make a friend, even a very serious one.',
  artStyle:
    'Bright, bouncy cartoon art in thick wobbly ink lines and bold flat color, with a bit of crayon scribble for wool and mud. Bramblebottom Farm has a red barn, a long wooden gate, a row of terracotta flowerpots, the biggest puddle in the county, and hens in little collars. The sheep is round and fluffy with a tiny black face, wide happy eyes, one yellow rain boot, a flowerpot hat with a dangling daisy, and later three mismatched knitted socks. Farmer Gwen is tall and stern in overalls with a paintbrush and a flat cap; the pig is pink, proud and covered in painted letters by the end. Each page has the growing name written along the bottom like a banner. Palette of barn red, grass green, sunshine yellow and mud brown.',
  scenes: [
    '{name} saying hello to a fluffy sheep at the farm gate.',
    'The sheep shouting BEEP like a bicycle horn; hens jumping.',
    'The sheep proudly wearing one yellow rain boot.',
    'The sheep dancing like a jelly, the boot squelching.',
    'A flowerpot landing on the sheep’s head, daisy and all.',
    'The sheep sneezing into a big muddy puddle. Plop!',
    'The sheep knitting socks very fast with her own wool.',
    'Farmer Gwen painting the long name on the gate, the barn door, then the pig.',
    '{name} taking a huge breath to say the whole name.',
    '{name} and the sheep toppling into the hay, legs in the air.',
    'Pot, boot and knitting flying; stern Farmer Gwen snorting with laughter.',
    'The proud pig with a long painted name; {name} hugging the sheep.',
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
      ask: 'What does the sheep’s one boot look like, {name}: yellow with a frog, or purple with dots?',
      options: [
        {
          icon: '🐸',
          label: 'Yellow with a frog',
          line: '{name} looks closer. The boot is bright yellow, with a frog on the toe.',
        },
        {
          icon: '🟣',
          label: 'Purple with dots',
          line: '{name} looks closer. The boot is purple, with white polka dots.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Should {name} jump in the puddle too: a big splash, or a tiny tiptoe?',
      options: [
        {
          icon: '💦',
          label: 'A big splash',
          line: '{name} jumps in too. SPLASH! Now everybody is muddy.',
        },
        {
          icon: '🦶',
          label: 'A tiny tiptoe',
          line: '{name} tiptoes in. Plip. Just a teeny, tiny splash.',
        },
      ],
    },
  ],
} satisfies StarterStory;
