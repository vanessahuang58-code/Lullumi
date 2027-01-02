import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Pettibone. Bow!',
  'Polish, polish. Shiny!',
  'Uh-oh. Pebbles.',
  'Plip, plip, plop!',
  '“Ribbit!” “He’s cheering!”',
  'Plunk! My pad!',
  'My sign. “A score?”',
  'Bonk! Everyone hides.',
  'Here comes {name}.',
  '{name} looks. Really looks.',
  '“What are you saying?”',
  '“Game to you. Home to us.”',
  '“Sorry, Mr Frog.”',
  'Fix, fix. Shiny!',
  'Sad boys. Hmm.',
  'Hop! Hop! Seven hops!',
  'Pebble steps!',
  'Muddy. I don’t mind.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Pettibone. I’m the most important frog in this pond! (Nobody else says so. Just me.)',
  'I live on a lily pad. That’s a big leaf that floats. I clean it every morning, until it shines.',
  'Then two boys come. They’re Jonty and Sefton. They have a bucket of little flat stones.',
  'Plip, plip, plop! They throw them so they jump across the water. The baby frogs hide!',
  '“Please stop! We live here!” I say. But they can’t talk frog. They just hear “Ribbit.”',
  'Plunk! A stone lands on my shiny lily pad. Mud goes everywhere! “Ribbit!” I say. “He likes it!” they say.',
  'So I write STOP on a leaf, and I hold it up. They can’t read it. They think I’m giving them points!',
  'Bonk! A stone hits my sign. Now everyone in the pond is hiding. I’m a little scared too.',
  'Then {name} comes. {name} doesn’t throw a stone. {name} just stops, and looks.',
  '{name} sees that my lily pad is broken. {name} sees the baby frogs hiding. “Wait!” {name} tells the boys.',
  '“What do you want to tell us, frog?” asks {name}. Nobody ever asked me that before!',
  'I always talk too long. So this time, I say it short. “It’s a game to you. It’s home to us.”',
  'They understand me! They stop, and they look at the pond. “We didn’t know,” they say. “We’re sorry.”',
  'They put the lily pads back. {name} cleans mine for me. It’s even more shiny than before!',
  'But now the boys look sad. They have no game to play. Hmm. I have an idea!',
  '“Watch me!” I hop from one lily pad to the next. Hop, hop, hop! Seven hops! Now they can count MY jumps!',
  'Then they make steps out of the stones. Now the baby frogs can climb out of the water. That’s so kind!',
  'Tonight, baby frogs are all over my lily pad. It’s muddy again. But I don’t mind! (Well, just a little.)',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Pettibone Lilyworth, the most important frog in Glimmerreed Pond. You may bow. Nobody ever bows.',
  'Every morning I polish my lily pad with a dock leaf until it shines like a dinner plate. Lovely.',
  'Then two boys, Jonty and Sefton, stomp down to the water with a bucket of flat pebbles. “Skimming contest!”',
  'Plip, plip, plop! A pebble bounces right across my pond. My tadpole nephews dive for the reeds.',
  'I make a grand speech: “I must object to this outrageous…” It comes out “Ribbit.” “Listen! The frog’s cheering!”',
  'Plunk! A pebble lands on my shiny pad. Muddy water everywhere. I make a longer speech. “Ribbit!” “He loves it!”',
  'I hold up a leaf sign that says STOP AT ONCE. Sefton squints. “Six? Is he giving us a score?”',
  'Bonk! Down goes my sign. Now the whole pond is hiding. Not me. I am too important to hide. Mostly.',
  'Then {name} comes down the path. {name} doesn’t pick up a pebble. {name} just stops and looks.',
  '{name} sees the cracked lily pad, the tadpoles peeping from the reeds, and me, with my arms folded. “Wait!”',
  '{name} kneels right down. “Frog, what are you trying to say?” Nobody has ever asked me that before.',
  'Long speeches haven’t worked. So I say it short. “To you, it’s a game. To us, it’s home.”',
  'The boys look at the cracked pads and the hiding tadpoles. “We didn’t know,” says Jonty. “Sorry, Mr Frog.”',
  'They float the pads back into place, and {name} wipes mine with a napkin. It shines brighter than ever.',
  'But the boys stare at their bucket. No more skimming. I feel a strange feeling. I think it’s an idea.',
  '“Watch this,” I say. Hop, hop, hop, hop, hop, hop, hop, across seven lily pads! “Seven bounces!” they cheer.',
  'Then they use the pebbles to build stepping stones in the shallows, so the little froglets can climb out.',
  'Tonight my lily pad is muddy again, and full of froglets. I don’t even mind. Much. I’ll polish it tomorrow.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Pettibone Lilyworth, the most important frog in Glimmerreed Pond, where the water shows two moons at night. You may bow. Nobody ever bows. I have noticed.',
  'Every morning I polish my lily pad with a dock leaf until it shines like a dinner plate. A frog of my importance needs a shiny pad. It is simply expected.',
  'Then two boys stomp down to the water with a bucket of flat pebbles. Jonty has muddy knees. Sefton has a whistle. “Skimming contest!” they shout. “Most bounces wins!”',
  'Plip, plip, plop! The first pebble skips right across my pond and lands with a slap on Mrs Newt’s washing. My tadpole nephews dive into the reeds.',
  'I stand tall and begin a grand speech. “Young sirs, I must formally object to this most outrageous…” But it comes out “Ribbit.” “Listen!” says Jonty. “The frog’s cheering!”',
  'Plunk! A pebble lands on my shiny pad. Muddy water everywhere. So I make an even longer speech. It comes out “Ribbit, ribbit!” “He loves it!” says Sefton. “Again!”',
  'I hold up a leaf sign that says STOP AT ONCE in my best handwriting. Sefton squints at it. “Is that a six? Is he giving us a score?”',
  'Bonk! Down goes my sign. Now the whole pond is hiding: newts under stones, the snail in its shell. Not me. I am far too important to hide. Mostly.',
  'Then {name} comes down the path, the boys’ friend from next door. {name} doesn’t pick up a pebble. {name} just stops at the edge of the water and looks. Really looks.',
  '{name} sees the cracked lily pad, the tadpoles peeping out of the reeds, and me, behind a reed, with my arms folded. “Jonty! Sefton! Wait a minute!”',
  '{name} kneels right down, nose to nose with me. “Frog,” asks {name}, “what are you trying to say?” Nobody has ever asked me that before. Not once.',
  'I take a breath for my longest speech ever. Then I stop. Long speeches haven’t worked. So I say it short. “To you, it’s a game. To us, it’s home.”',
  'The boys look at the cracked pads and the hiding tadpoles. Jonty’s ears go pink. “We didn’t know anyone lived there,” he says. “Sorry, Mr Frog,” says Sefton.',
  'They float the lily pads back into place, gently, gently. {name} wipes my pad with a sandwich napkin. It shines brighter than it has ever shone. I nod. It will do.',
  'But then the boys stare sadly at their bucket of pebbles. No more skimming. I feel a strange, wriggly feeling in my tummy. I think it might be an idea.',
  '“Watch this,” I say. Hop, hop, hop, hop, hop, hop, hop, across seven lily pads in a row! “Seven bounces!” cheers {name}. “That’s the pond record!”',
  'Then the boys use their pebbles to build stepping stones in the shallows, so the little froglets can climb out and sunbathe. Sefton blows his whistle for every one.',
  'Tonight my lily pad is muddy again, and full of froglets. I do not even mind. Much. I am still the most important frog in the pond. I just say it shorter now.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Pettibone Lilyworth, the most important frog in Glimmerreed Pond, where the water shows two moons at night. You may bow. Nobody ever bows. I have noticed, and I am noting it down.',
  'Every morning I polish my lily pad with a dock leaf until it gleams like a dinner plate. A frog of my importance requires a shiny pad. It is simply expected.',
  'Then two boys stomp down to the water with a bucket of flat pebbles. Jonty has muddy knees. Sefton has a whistle on a string. “Skimming contest!” they shout. “Most bounces wins!”',
  'Plip, plip, plop! The first pebble skips right across my pond and lands with a slap on Mrs Newt’s washing line. My tadpole nephews scatter into the reeds like spilled raisins.',
  'I stand tall and begin a grand speech. “Young sirs, I must formally object to this most outrageous behaviour…” But all that comes out is “Ribbit.” “Listen!” says Jonty. “The frog’s cheering!”',
  'Plunk! A pebble lands on my gleaming pad. Muddy water everywhere. So I make an even longer, grander speech. It comes out “Ribbit, ribbit!” “He loves it!” says Sefton. “Again!”',
  'I hold up a leaf sign that says STOP AT ONCE in my very best handwriting. Sefton squints at it. “Is that a six? Is the frog giving us a score?”',
  'Bonk! Down goes my sign. Now the whole pond is hiding: newts under stones, the snail inside its shell, the water boatmen upside down. Not me. I am far too important to hide. Mostly.',
  'Then {name} comes down the path, the boys’ friend from next door, with a sandwich. {name} doesn’t pick up a single pebble. {name} just stops at the edge of the water and looks. Really looks.',
  '{name} notices the cracked lily pad, the tadpoles peeping out of the reeds, and me, behind a reed, with my arms folded very crossly. “Jonty! Sefton! Wait a minute!”',
  '{name} kneels right down, nose to nose with me. “Frog,” asks {name}, “what are you trying to say?” Nobody has ever asked me that before. Not once, in my whole important life.',
  'I take a breath for my longest speech ever. Then I stop. Long speeches haven’t worked all morning. So I say it short and plain. “To you, it’s a game. To us, it’s home.”',
  'The boys look at the cracked pads and the hiding tadpoles. Jonty’s ears go pink. “We didn’t know anyone lived there,” he says quietly. “Sorry, Mr Frog,” says Sefton. “Really sorry.”',
  'They float the lily pads back into place, gently, gently. {name} wipes my pad with a sandwich napkin. It gleams brighter than it has ever gleamed. I nod graciously. It will do.',
  'But then the boys stare sadly at their bucket of pebbles. No more skimming. I feel a strange, wriggly feeling in my tummy. I believe it might be an idea.',
  '“Observe,” I say. Hop, hop, hop, hop, hop, hop, hop, across seven lily pads in a row, without a single splash! “Seven bounces!” cheers {name}. “That’s the pond record!”',
  'Then the boys use their pebbles to build stepping stones in the shallows, so the little froglets can climb out and sunbathe. Sefton blows his whistle for every new stone.',
  'Tonight my lily pad is muddy again, and covered in sleepy froglets. I do not even mind. Much. I am still the most important frog in the pond. I just say it shorter now.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Pettibone Lilyworth, the most important frog in Glimmerreed Pond, where the water shows two moons at night and the dragonflies hum. You may bow. Nobody ever bows. I have noticed this, and I am noting it down.',
  'Every morning I polish my lily pad with a dock leaf until it gleams like a dinner plate. A frog of my importance requires a shiny pad. It is simply expected. The dragonflies use it as a mirror.',
  'Then two boys stomp down to the water with a bucket of flat pebbles. Jonty has muddy knees and a gap in his teeth. Sefton has a whistle on a string. “Skimming contest!” they shout. “Most bounces wins!”',
  'Plip, plip, plop! The first pebble skips right across my pond and lands with a slap on Mrs Newt’s washing line. Her socks go flying. My tadpole nephews scatter into the reeds like spilled raisins.',
  'I stand tall and begin a grand speech. “Young sirs, I must formally object to this most outrageous and thoughtless behaviour…” But all that comes out is “Ribbit.” “Listen!” says Jonty. “The frog’s cheering for us!”',
  'Plunk! A pebble lands right on my gleaming pad. Muddy water everywhere, even up my nose. So I make an even longer, grander speech. It comes out “Ribbit, ribbit!” “He loves it!” says Sefton. “Again!”',
  'I hold up a leaf sign that says STOP AT ONCE in my very best curly handwriting. Sefton squints at it. “Is that a six? Jonty, I think the frog is giving us a score!”',
  'Bonk! Down goes my sign. Now the whole pond is hiding: newts under stones, the snail inside its shell, the water boatmen paddling upside down in a panic. Not me. I am far too important to hide. Mostly.',
  'Then {name} comes down the path, the boys’ friend from next door, holding a cheese sandwich. {name} doesn’t pick up a single pebble. {name} just stops at the edge of the water and looks. Really, properly looks.',
  '{name} notices the cracked lily pad, the tadpoles peeping out of the reeds, Mrs Newt’s socks on a bulrush, and me, behind a reed, with my arms folded very crossly indeed. “Jonty! Sefton! Wait a minute!”',
  '{name} kneels right down in the mud, nose to nose with me. “Frog,” asks {name}, “what are you trying to say?” Nobody has ever asked me that before. Not once, in my whole long, important life.',
  'I take a deep breath for my longest speech ever. Then I stop. Long speeches haven’t worked all morning. Not one bit. So I say it short and plain. “To you, it’s a game. To us, it’s home.”',
  'The boys look at the cracked pads, the dangling socks and the hiding tadpoles. Jonty’s ears go pink. “We didn’t know anyone lived there,” he says quietly. “Sorry, Mr Frog,” says Sefton. “Really, truly sorry.”',
  'They float the lily pads back into place, gently, gently, and hang the socks back on the line. {name} wipes my pad with a sandwich napkin. It gleams brighter than it has ever gleamed. I nod graciously. It will do.',
  'But then the boys stare sadly into their bucket of pebbles. No more skimming, ever. I feel a strange, wriggly feeling in my tummy. It is not hunger. I believe it might be an idea.',
  '“Observe,” I announce. Hop, hop, hop, hop, hop, hop, hop, across seven lily pads in a row, without a single splash! “Seven bounces!” cheers {name}. “That’s the pond record!” Naturally. I am Pettibone Lilyworth.',
  'Then the boys use their pebbles to build stepping stones in the shallows, one by one, so the little froglets can climb out and sunbathe. Sefton blows his whistle for every new stone, and the froglets cheer.',
  'Tonight my lily pad is muddy again, and covered in sleepy froglets. I do not even mind. Much. I am still the most important frog in Glimmerreed Pond, of course. I simply say so in fewer words now.',
];

export default {
  id: 'pettibone-lilyworth-says-it-short',
  title: 'Pettibone Lilyworth Says It Short',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'talks-to-reader'],
  source: { tale: 'The Boys and the Frogs', origin: "Aesop's Fables (Townsend no. 56)" },
  blurb:
    'Pettibone Lilyworth, the most important frog in the pond, makes long grand speeches at two pebble-skimming boys. They all come out as “Ribbit.” It takes {name} kneeling in the mud to hear what he means.',
  lesson: 'What is a game to you might be someone else’s home, so look closely before you play.',
  artStyle:
    'Bright, wet watercolor with crisp black ink lines and splatter for every splash, on creamy textured paper. Palette of lily-pad green, pond teal, sunny yellow, reed brown and a pop of coral for Mrs Newt’s socks. Glimmerreed Pond is a round pond with tall bulrushes, flat lily pads, a pebbly shallow end and a tiny washing line strung between two reeds; two pale moons show faintly in the daytime sky. Pettibone Lilyworth is a small, round, lime-green frog with a cream tummy, a very upright posture and a dock leaf he carries like a polishing cloth; his own lily pad is the shiniest one, with drawn sparkle marks, and he makes his speeches with one finger raised. Jonty is a freckled boy with muddy knees and a gap in his teeth; Sefton is a tall boy in a striped T-shirt with a red whistle on a string. The tadpole nephews are black commas with big eyes; the froglets are tiny green versions of Pettibone. Mrs Newt is an orange-bellied newt. The child carries a cheese sandwich wrapped in a napkin. The pictures always show what Pettibone pretends not to feel.',
  scenes: [
    'Pettibone the frog standing very upright on his lily pad, one finger raised; a dragonfly yawning and nobody bowing.',
    'Pettibone polishing his lily pad with a dock leaf until it sparkles; a dragonfly checking its reflection.',
    'Jonty and Sefton stomping down to the pond with a bucket of flat pebbles.',
    'A pebble skipping across the pond and knocking Mrs Newt’s socks off her washing line; tadpoles scattering.',
    'Pettibone giving a grand speech; a speech bubble that only says “Ribbit”; the boys thinking he is cheering.',
    'A muddy splash on Pettibone’s shiny pad, mud up his nose; Sefton grinning “Again!”.',
    'Pettibone holding up a leaf sign reading STOP AT ONCE; Sefton squinting at it like a score card.',
    'The whole pond hiding: newts under stones, snail in its shell, water boatmen upside down; Pettibone “not hiding” behind a thin reed.',
    'The child arriving down the path with a sandwich, stopping at the water’s edge to look.',
    'Close view of what the child sees: the cracked pad, peeping tadpoles, socks on a bulrush, Pettibone with folded arms.',
    'The child kneeling nose to nose with Pettibone at the water’s edge.',
    'Pettibone speaking plainly, one small speech bubble: “To you, it’s a game. To us, it’s home.”',
    'Jonty with pink ears and Sefton looking at the pond, both saying sorry.',
    'The boys floating lily pads back and re-hanging socks; the child wiping Pettibone’s pad with a napkin.',
    'The boys staring sadly into their pebble bucket; Pettibone with a small light-bulb glow of an idea.',
    'Pettibone hopping across seven lily pads in a row, motion lines and numbers 1 to 7 over each hop; the children cheering.',
    'The boys building pebble stepping stones in the shallows; froglets climbing out to sunbathe; Sefton blowing his whistle.',
    'Evening: Pettibone on his muddy lily pad covered in sleepy froglets, looking secretly pleased, two moons rising.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 9,
      ask: 'What should {name} do at the edge of the pond: look closely, or listen closely?',
      options: [
        {
          icon: '👀',
          label: 'Look closely',
          line: '{name} crouches low to look closely at the water.',
        },
        {
          icon: '👂',
          label: 'Listen closely',
          line: '{name} crouches low to listen closely by the water.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'How many hops can Pettibone do across the lily pads? What does {name} guess?',
      options: [
        {
          icon: '✋',
          label: 'Five hops',
          line: '“Five?” guesses {name}. I, Pettibone, intend to do better.',
        },
        {
          icon: '🔟',
          label: 'Ten hops',
          line: '“Ten?” guesses {name}. I, Pettibone, intend to try my best.',
        },
      ],
    },
  ],
} satisfies StarterStory;
