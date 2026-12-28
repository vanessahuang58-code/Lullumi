import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is Alderic, {name}.',
  'Cabbages! Rain, please!',
  'Pots! Sun, please!',
  'Wobble, wobble. Uh-oh.',
  'Here is Drizzelda. Woof.',
  'Rain? Sun? Rain?',
  'Drip. Shine. Drip.',
  'Goodnight, puzzled moose.',
  '{name} asks, “You?”',
  'One at a time.',
  'I’ll help instead.',
  'Pitter-patter. Pots!',
  'Antler tent. Snug.',
  'Goodnight, rain.',
  'Goodnight, little cloud.',
  'Goodnight, antlers.',
  'Goodnight, {name}. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Old Alderic. He’s a big, kind moose. He never says no to anyone. {name} goes for a walk with him.',
  'This is his daughter Rhubarbara. She has a garden, and it’s too dry. “Papa, please wish for rain!” “All right,” he says.',
  'This is his daughter Clayvinia. She makes pots out of clay. They have to dry. “Papa, please wish for sun!” “All right,” he says.',
  'Oh no! Alderic said yes to both of them! He walks home with a watering can and a sunshade on his antlers. Wobble!',
  'It’s bedtime. This is Drizzelda. She’s a big, fluffy dog who takes care of the clouds. If you make a wish, she can hear it.',
  'Alderic wishes. “Rain, please! No, sun! No, rain!” He can’t pick. All the clouds bump into each other!',
  'Now it rains a little. Then it’s sunny a little. Drip. Shine. Drip. A tiny cloud named Puddle drips on his nose.',
  'That doesn’t help the plants or the pots. Goodnight, dry garden. Goodnight, wet pots. Poor Alderic! What can he do?',
  '“Alderic, what do YOU wish for?” asks {name}. Alderic thinks about it. “I want my girls to be happy,” he says.',
  '“I can’t send rain and sun at the same time,” whispers Drizzelda. “You have to pick one.”',
  '“Then I won’t wish for rain or sun,” says Alderic. “I’ll just wish that I can help them.”',
  'Here comes the rain! That’s good for the garden. But it’s bad for the pots! So Alderic and {name} run to help.',
  'He hangs a big sheet on his antlers. It’s like a tent! The pots stay dry. Both of his girls come in too.',
  'It worked! Goodnight, rain. Goodnight, garden, with lots to drink. Goodnight, pots, all nice and dry.',
  'Goodnight, Drizzelda. Goodnight, little Puddle. You’re the last cloud to go to bed.',
  'Now they’re home. Goodnight, watering can. Goodnight, sunshade. Goodnight, big antlers.',
  'Goodnight, Alderic. Goodnight, {name}. The rain goes pitter, patter. Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Old Alderic Mossmantle, a big, gentle moose with wide antlers. Here is {name}, out walking with Alderic at sunset.',
  'Here is the garden of Rhubarbara, his first daughter. Her cabbages droop. “Papa, wish for rain tonight!” “Quite right, quite right,” says Alderic.',
  'Here is the pottery of Clayvinia, his second daughter. Her clay pots are still soft. “Papa, wish for sun!” “Quite right, quite right!”',
  'Here is Alderic, walking home with a watering can on one antler and a sunshade on the other. Wobble. Uh-oh.',
  'Here is the window, and the sky. Here is Drizzelda, the big woolly sheepdog who herds the clouds. Woof, she says softly.',
  'Alderic makes his wish. “Rain, please. No, sun! No, rain!” The clouds bump into each other. Drizzelda tilts her head.',
  'Drip. Shine. Drip. A tiny cloud called Puddle drips right on Alderic’s nose. It does that whenever he says “quite right.”',
  'Goodnight, thirsty cabbages. Goodnight, soft pots. Goodnight, big moose, who doesn’t know what to wish.',
  '{name} asks a small question. “Alderic, what do YOU wish for?” The moose thinks. “I wish for my girls to be happy.”',
  'Drizzelda leans down, soft as fog. “Old friend, I can only send one weather at a time. Rain or sun. Not both.”',
  'Alderic sighs a long moose sigh. “Then I won’t wish for weather,” he says. “I’ll wish to help, whatever comes.”',
  'Here comes the rain, pitter-patter. Alderic and {name} pull on boots and tiptoe out to Clayvinia’s soft clay pots.',
  'Alderic hangs a big sheet on his wide antlers, like a tent. The pots stay dry. Both daughters come and squeeze under.',
  'Goodnight, rain. Goodnight, cabbages, drinking slowly. Goodnight, clay pots, safe and dry under a moose tent.',
  'Goodnight, Drizzelda, herding the clouds home. Goodnight, little Puddle, the very last cloud, tucked in at last.',
  'Here is home. Goodnight, watering can. Goodnight, sunshade. Goodnight, wide antlers, carrying nothing at all.',
  'Goodnight, Alderic, smiling in his big chair. Goodnight, {name}. The rain taps softly on the roof. Shh. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is Old Alderic Mossmantle, a big, gentle moose with antlers as wide as a gate. Here is {name}, out walking with Alderic up Nodwillow Hill as the sun goes down.',
  'Here is Rhubarbara’s garden. Her giant cabbages are droopy and dry. “Papa, please wish for rain!” “Quite right, quite right,” says Alderic, and he hangs her watering can on one antler.',
  'Here is Clayvinia’s pottery. Her new clay pots are still soft and wet. “Papa, please wish for sun!” “Quite right, quite right,” says Alderic, and he hangs her sunshade on the other antler.',
  'Here is Alderic, walking home, with a watering can on one side and a sunshade on the other. He wobbles left. He wobbles right. “Rain AND sun?” he mumbles. Uh-oh.',
  'Here is the round window, and the purple sky. Here is Drizzelda, the big woolly sheepdog who herds the clouds across the night. Every evening, Alderic tells her his wish.',
  '“Rain, please,” says Alderic. “No, sun! No, rain! No…” The clouds shuffle left, then right, then bump into each other. Drizzelda tilts her fluffy head.',
  'Drip. Shine. Drip. A tiny grey cloud called Puddle wanders over and drips right on Alderic’s nose. It does that every time he says “quite right.” It has been a long day.',
  'Goodnight, thirsty cabbages, waiting for rain. Goodnight, soft clay pots, waiting for sun. Goodnight, big moose, who said yes to everyone and doesn’t know what to wish.',
  '{name} asks a small question. “Alderic, what do YOU wish for?” The big moose thinks for a long time. “I wish,” Alderic says slowly, “for both my girls to be happy.”',
  'Drizzelda leans down, soft as fog. “Old friend,” she whispers, “I can only send one weather at a time. Rain or sun. Never both at once. Not even for you.”',
  'Alderic lets out a long, slow moose sigh. “Then I won’t wish for weather,” he says. “I’ll wish for something I can do. Whatever comes, let me help.”',
  'Here comes the rain, pitter-patter, just what the cabbages need. Alderic and {name} pull on boots and tiptoe out to Clayvinia’s soft clay pots in the dark.',
  'Alderic hangs a big sheet across his wide antlers, like a tent. The pots stay dry. Clayvinia peeps out. “Papa, you can’t make it sunny.” “No,” says Alderic. “But I can stand here.”',
  'Goodnight, rain, tapping on the sheet. Goodnight, cabbages, drinking slowly in the dark. Goodnight, Rhubarbara and Clayvinia, squeezed together under the moose tent. Goodnight, clay pots, safe and dry.',
  'Goodnight, Drizzelda, herding the last clouds home over the hill. Goodnight, little Puddle, the smallest cloud of all, who curls up on Alderic’s antler and stops dripping.',
  'Here is home again. Goodnight, watering can, hung by the door. Goodnight, sunshade, folded up small. Goodnight, wide antlers, carrying nothing at all now.',
  'Goodnight, Alderic, smiling in his big soft chair. Goodnight, {name}, warm and sleepy. The rain taps softly on the roof, slower and slower. Shh. Shh. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is Old Alderic Mossmantle, a big, gentle moose with antlers as wide as a garden gate. Here is {name}, out walking with Alderic up Nodwillow Hill as the sun goes down, pink and gold.',
  'Here is Rhubarbara’s garden, full of giant cabbages, droopy and dry. “Papa, please wish for rain tonight!” “Quite right, quite right,” says Alderic, who can never say no, and he hangs her watering can on one antler.',
  'Here is Clayvinia’s pottery, full of new clay pots, still soft and wet. “Papa, please wish for sun tomorrow!” “Quite right, quite right,” says Alderic, and he hangs her striped sunshade on the other antler.',
  'Here is Alderic, walking home, with a watering can on one side and a sunshade on the other. He wobbles left. He wobbles right. “Rain AND sun?” Alderic mumbles to {name}. “Oh dear. Uh-oh.”',
  'Here is the round window, and the deep purple sky. Here is Drizzelda, the big woolly sheepdog who herds the clouds across the night, like sheep. Every evening, Alderic tells her his one wish.',
  '“Rain, please,” says Alderic. “No, sun! No, rain! No…” The clouds shuffle left, then right, then bump into each other with soft little thumps. Drizzelda tilts her fluffy head, very puzzled.',
  'Drip. Shine. Drip. A tiny grey cloud called Puddle wanders over and drips right on Alderic’s nose. Puddle does that every time Alderic says “quite right.” Today, Puddle has been very busy.',
  'Goodnight, thirsty cabbages, waiting for rain. Goodnight, soft clay pots, waiting for sun. Goodnight, big kind moose, who said yes to everyone and now doesn’t know what to wish.',
  '{name} asks a small, sleepy question. “Alderic, what do YOU wish for?” The big moose thinks for a long, long time. “I wish,” Alderic says slowly, “for both my girls to be happy.”',
  'Drizzelda leans down from the sky, soft as fog. “Old friend,” she whispers, “I can only send one weather at a time. Rain or sun. Never both at once. Not even for you.”',
  'Alderic lets out a long, slow moose sigh that fogs the window. “Then I won’t wish for weather,” he says. “I’ll wish for something I can really do. Whatever comes, let me help.”',
  'And here comes the rain, pitter-patter, just what the cabbages need. Alderic and {name} pull on big boots and tiptoe out into the dark, all the way to Clayvinia’s soft clay pots.',
  'Alderic hangs a big sheet across his wide antlers, like a tent. The pots stay dry. Clayvinia peeps out. “Papa, you can’t make it sunny.” “No,” says Alderic. “But I can stand right here.”',
  'Goodnight, rain, tapping on the sheet. Goodnight, cabbages, drinking slowly in the dark. Goodnight, Rhubarbara and Clayvinia, squeezed together under the moose tent. Goodnight, clay pots, safe and dry till sunny days.',
  'Goodnight, Drizzelda, herding the last clouds home over the hill. Goodnight, little Puddle, the smallest cloud of all, who curls up on Alderic’s antler and, for once, stops dripping.',
  'Here is home again, warm and quiet. Goodnight, watering can, hung by the door. Goodnight, sunshade, folded up small. Goodnight, wide antlers, carrying nothing at all now but a tiny sleeping cloud.',
  'Goodnight, Alderic, smiling in his big soft chair. Goodnight, {name}, warm and sleepy and snug. The rain taps softly on the roof, slower and slower, softer and softer. Shh. Shh. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is Old Alderic Mossmantle, a big, gentle moose with a shaggy brown beard and antlers as wide as a garden gate. Here is {name}, out walking with Alderic up Nodwillow Hill as the sun slips down, pink and gold.',
  'Here is Rhubarbara’s garden, full of giant cabbages, droopy and dry and sad. “Papa, please wish for rain tonight!” “Quite right, quite right,” says Alderic, who has never once said no, and he hangs her watering can on one antler.',
  'Here is Clayvinia’s pottery on Kiln Hill, full of new clay pots and jugs, still soft and wet. “Papa, please wish for sun tomorrow!” “Quite right, quite right,” says Alderic, and he hangs her striped sunshade on the other antler.',
  'Here is Alderic, walking home, with a watering can clanking on one side and a sunshade flapping on the other. He wobbles left. He wobbles right. “Rain AND sun?” Alderic mumbles to {name}. “Oh dear, oh dear. Uh-oh.”',
  'Here is the round window, and the deep purple sky beyond. Here is Drizzelda, the big woolly sheepdog who herds the clouds across the night, just like sheep. Every evening, Alderic leans out and tells her his one wish.',
  '“Rain, please,” says Alderic. “No, sun! No, rain! No, wait…” The clouds shuffle left, then right, then bump into each other with soft, puffy little thumps. Drizzelda tilts her fluffy head, very puzzled indeed.',
  'Drip. Shine. Drip. A tiny grey cloud called Puddle wanders over and drips right on the end of Alderic’s nose. Puddle does that every single time Alderic says “quite right.” Today, Puddle has been extremely busy.',
  'Goodnight, thirsty cabbages, waiting for rain. Goodnight, soft clay pots, waiting for sun. Goodnight, big kind moose, who said yes to everybody all day long and now has no idea at all what to wish.',
  '{name} asks a small, sleepy question. “Alderic, what do YOU wish for?” The big moose thinks for a long, long time, while Puddle drips. “I wish,” Alderic says slowly, “for both my girls to be happy.”',
  'Drizzelda leans down from the sky, soft as fog and smelling of fresh rain. “Old friend,” she whispers, “I can only send one weather at a time. Rain or sun. Never both at once. Not even for you.”',
  'Alderic lets out a long, slow moose sigh that fogs up the whole window. “Then I won’t wish for weather,” he says. “I’ll wish for something I can really do. Whatever comes tonight, let me help.”',
  'And here comes the rain, pitter-patter, pitter-patter, just what the thirsty cabbages need. Alderic and {name} pull on big boots and tiptoe out into the dark, all the way up Kiln Hill to the soft clay pots.',
  'Alderic hangs a big sheet across his wide antlers, like a tent, and stands very still. The pots stay dry. Clayvinia peeps out in her dressing gown. “Papa, you can’t make it sunny.” “No,” says Alderic. “But I can stand right here.”',
  'Goodnight, rain, tapping on the sheet. Goodnight, cabbages, drinking slowly in the dark. Goodnight, Rhubarbara and Clayvinia, squeezed together under the moose tent, sharing one cup of cocoa. Goodnight, clay pots, safe and dry till a sunny day.',
  'Goodnight, Drizzelda, herding the last clouds home over the hill. Goodnight, little Puddle, the smallest cloud of all, who curls up on the tip of Alderic’s antler and, for once, stops dripping.',
  'Here is home again, warm and quiet and dim. Goodnight, watering can, hung by the door. Goodnight, sunshade, folded up small. Goodnight, wide antlers, carrying nothing at all now but one tiny sleeping cloud.',
  'Goodnight, Alderic, smiling in his big soft chair. Goodnight, {name}, warm and sleepy and snug. The rain taps softly on the roof, slower and slower, softer and softer, until everything is still. Shh. Goodnight.',
];

export default {
  id: 'old-alderic-mossmantle-cannot-wish-for-both',
  title: 'Old Alderic Mossmantle Cannot Wish for Both',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'hushed-list',
  touches: ['slow-down', 'big-little-moments', 'objects-with-feelings'],
  source: {
    tale: 'The Father and His Two Daughters',
    origin: 'Aesop’s Fables (Townsend no. 86)',
  },
  blurb:
    'Old Alderic the moose can never say no, so he promises one daughter rain and the other sun, on the very same night. The clouds bump, a tiny cloud called Puddle drips on his nose, and {name} asks the sleepy question that shows him what to wish for instead.',
  lesson:
    'One wish can’t make everyone happy at once, but you can always help the ones you love, whatever the weather.',
  artStyle:
    'Soft chalk pastel on deep blue-grey paper, smudgy and glowing, getting darker and quieter page by page from a pink-and-gold sunset to a still, rainy, deep-blue night lit by small warm windows. Palette of dusky rose, cabbage green, terracotta clay, plum and soft lamplight gold. Nodwillow Hill is a gentle rounded hill with a curling path, Rhubarbara’s garden of enormous blue-green cabbages on one side and Clayvinia’s pottery on Kiln Hill on the other, with rows of terracotta pots and jugs on wooden shelves, and Alderic’s little round-windowed cottage between them. Old Alderic Mossmantle is a big, gentle brown moose with a shaggy beard, droopy kind eyes and very wide flat antlers; on pages 2 to 4 he carries a green watering can on his left antler and a striped yellow-and-white sunshade on his right. Rhubarbara is a sturdy young moose in muddy green dungarees with a trowel; Clayvinia is a slim young moose with a clay-smeared apron and a smudge of clay on her nose. Drizzelda is an enormous, soft white sheepdog made half of cloud, with a long shepherd’s crook, herding puffy clouds across the sky like sheep. Puddle is a tiny round grey cloud with sleepy eyes that drips on Alderic’s nose. Tender and quietly funny.',
  scenes: [
    'Sunset on Nodwillow Hill: big gentle Alderic the moose walking up the curling path beside the child.',
    'Rhubarbara in muddy dungarees among huge droopy cabbages, hanging a green watering can on her father’s antler.',
    'Clayvinia with a clay-smudged nose beside shelves of soft pots, hanging a striped sunshade on his other antler.',
    'Alderic tottering home, watering can on one antler, sunshade on the other, leaning left then right; the child steadying him.',
    'The round cottage window at night; Drizzelda the giant cloud-sheepdog with her crook, herding puffy clouds in the purple sky.',
    'Alderic leaning out of the window; the clouds bumping into each other in a muddle; Drizzelda tilting her head.',
    'A tiny grey cloud with sleepy eyes dripping on the end of Alderic’s nose, a sunbeam and a raindrop side by side.',
    'Quiet view of the cabbages and the soft pots under the night sky, and Alderic in the window with a puzzled face.',
    'The child beside Alderic at the window, asking; Alderic thinking with his eyes closed, Puddle still dripping.',
    'Drizzelda leaning down from the sky, soft as fog, close to the window, whispering.',
    'Alderic sighing a big foggy sigh on the glass; in the fog, a little heart drawn by the child.',
    'Soft rain falling; Alderic and the child in big boots tiptoeing up Kiln Hill with a lantern.',
    'Alderic standing very still with a sheet stretched over his antlers like a tent above the pots; Clayvinia peeping out in her dressing gown.',
    'Under the moose tent: Rhubarbara and Clayvinia sharing a cup of cocoa, the cabbages drinking, rain on the sheet.',
    'Drizzelda guiding the last clouds over the hill; Puddle curled up asleep on the tip of Alderic’s antler.',
    'The cottage door: the watering can on a hook, the sunshade folded, Alderic’s bare antlers with one tiny sleeping cloud.',
    'Alderic asleep in his big soft chair, the child snug nearby, rain on the round window, everything still.',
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
      ask: 'Alderic is wobbling! What should {name} carry for him: the watering can, or the sunshade?',
      options: [
        {
          icon: '🪴',
          label: 'The watering can',
          line: '{name} carries the watering can, and the wobbling stops, a little.',
        },
        {
          icon: '⛱️',
          label: 'The sunshade',
          line: '{name} carries the sunshade, and the wobbling stops, a little.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'The rain is coming. What should {name} bring along: a big sheet, or a little lantern?',
      options: [
        {
          icon: '🛏️',
          label: 'A big sheet',
          line: '{name} pulls a big soft sheet from the cupboard, just in case.',
        },
        {
          icon: '🏮',
          label: 'A little lantern',
          line: '{name} lights a little lantern for the dark, glowing warm.',
        },
      ],
    },
  ],
} satisfies StarterStory;
