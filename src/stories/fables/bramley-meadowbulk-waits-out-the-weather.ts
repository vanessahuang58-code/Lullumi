import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clouds, {name}!',
  'RUMBLE! Breathe in… out.',
  'CRACK! A cave!',
  '“OUT!” says Goat.',
  'Poke, poke. Breathe…',
  'Bonk! Bramley waits.',
  'Storm first.',
  'BOOM! Sweep-sweep!',
  'Scared, Goat?',
  'BOOM! Hop!',
  'Breathe in… out.',
  'Rainbow! Now…',
  'Sorry, Bramley.',
  'Bulls welcome!',
  'Still me. Still us.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bramley is a big, kind bull. {name} and Bramley lie on a hill and look up at the clouds.',
  'RUMBLE! A storm is coming! Bramley shakes. He says a rhyme to feel calm. “Big feeling! Breathe in. Breathe out.”',
  'CRACK! Now it’s raining! They run into a cave. There’s a sign that says NO BULLS. Uh-oh!',
  'A goat lives in this cave, and it’s very clean. “OUT!” he says. “You’re a bull, and you’re all muddy!”',
  'The goat pokes Bramley with his broom. Poke, poke! Bramley gets mad. But he breathes in, and he breathes out.',
  'Bonk! Now the goat bumps Bramley’s knee. Bramley is much bigger! He could push the goat away. But he doesn’t.',
  '“The storm is a big problem,” says Bramley. “The goat is just a little problem. It can wait.”',
  'BOOM! The goat sweeps faster and faster. Sweep, sweep, sweep! But the floor is already clean.',
  '{name} sees that the goat’s broom is shaking. “Are you scared of the storm too?” asks {name}. “NO,” says the goat.',
  'BOOM! The goat jumps right into Bramley’s lap! He WAS scared!',
  'Bramley says his rhyme. “Big feeling! Breathe in. Breathe out.” The goat says it too. Now he stops shaking.',
  'The storm goes away. Look, a rainbow! “Now,” says Bramley. “Why did you poke me?”',
  '“I’m sorry,” says the goat. “When I’m scared, I poke.” Bramley isn’t mad. He gets scared too.',
  'The goat makes a new sign for his cave. It says BULLS CAN COME IN WHEN IT STORMS!',
  'The goat sweeps up the puddles. {name} and Bramley say the rhyme. The big feeling is gone, and they’re all friends.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and Bramley the big bull lie on Mossy Knuckle Hill, naming clouds. “That one’s Bunwallop. That one’s Lady Wobblechin.”',
  '“Who’s THAT one?” A huge purple cloud. RUMBLE! Bramley shakes. “Big feeling, big and loud, breathe it in, a fluffy cloud…”',
  'CRACK! Down comes the rain. They run into a cave. A sign says: “PRIVATE. NO MUD. NO BULLS. THIS MEANS YOU.”',
  'Inside, everything is tidy. A goat with a broom glares at them. “OUT! You’re muddy! And you’re a bull!”',
  'Poke, poke goes the broom on Bramley’s hooves. Bramley feels cross. “Breathe it out, one, two, three… still here, still me.”',
  'Bonk! The goat butts Bramley’s knee. Bramley could shoo him out with one nudge. He doesn’t. “Why not?” asks {name}.',
  '“The storm is a big trouble,” says Bramley. “The goat is a small trouble. Small troubles can wait till later.”',
  'BOOM! The goat sweeps faster and faster, the same spot, over and over. Sweep-sweep-sweep! He dusts a pebble.',
  '{name} sees the broom shaking. “Are you scared of the thunder too?” “Goats are NOT scared. I’m… tidying.”',
  'BOOM! The goat leaps straight into Bramley’s lap and hides his face in Bramley’s daisy chain.',
  'Bramley murmurs: “Big feeling, big and loud, breathe it in, a fluffy cloud…” The goat says it too. The broom stops.',
  'The storm rolls away. A rainbow! Bramley stands up. “Now,” he rumbles. “About those pokes.” The goat gulps.',
  '“You made a hard time harder,” says Bramley. “Sorry,” says Fitch the goat. “I poke when I’m scared.”',
  'Fitch paints a new sign: “PRIVATE. NO MUD. BULLS WELCOME IN STORMS. Please wipe your feet.”',
  'Outside, Fitch sweeps the puddles. Bramley names a new cloud “Fitch.” {name} cheers: “Still here, still me!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and Bramley Meadowbulk lie on Mossy Knuckle Hill, naming the clouds. Bramley is the biggest bull for miles, with a tiny daisy chain round his horns. “That one’s Bunwallop. That one’s Lady Wobblechin.”',
  '“Who’s THAT one?” A huge purple cloud is rolling in. RUMBLE! Bramley’s knees shake. He whispers his little rhyme: “Big feeling, big and loud, breathe it in, a fluffy cloud. Breathe it out, one, two, three. I’m still here, and I’m still me.”',
  'CRACK! Down comes the rain, splish, splosh. They gallop to a cave in the rocks. A sign by the door says: “PRIVATE. NO MUD. NO BULLS. THIS MEANS YOU.”',
  'Inside, everything is very tidy. There are jars labelled “Pebbles: Round” and “Pebbles: Rounder.” A small goat with a broom glares at them. “OUT! You’re muddy! And you’re a BULL!”',
  'The goat sweeps Bramley’s muddy hooves. Poke, poke, poke goes the broom. Bramley feels cross, hot and prickly. He mutters: “Big feeling, big and loud, breathe it in, a fluffy cloud…”',
  'Bonk! The goat butts Bramley on the knee. Bramley is so big he could shoo the goat out with one nudge of his nose. But he doesn’t. “Why not?” whispers {name}.',
  '“The storm is a big trouble,” Bramley whispers back. “The goat is a small trouble. When there’s a big trouble outside, small troubles can wait.” He breathes out slowly.',
  'BOOM! The goat sweeps faster and faster. Sweep-sweep-sweep! He sweeps the same spot ten times. He dusts a pebble. He dusts it again. He labels a jar “Jar.”',
  '{name} looks closely. The broom is shaking. “Are you scared of the thunder too?” “Goats are NOT scared,” snaps the goat. “I am simply… tidying. Very, very fast.”',
  'BOOM! The goat leaps straight into Bramley’s lap and hides his face in the daisy chain. Bramley blinks. The goat blinks. Nobody says anything about it.',
  'Bramley murmurs: “Big feeling, big and loud, breathe it in, a fluffy cloud. Breathe it out, one, two, three…” The goat mumbles along. The broom stops shaking.',
  'At last the storm rolls away. A rainbow arches over the hill. Bramley stands up and shakes off the dust. “Now,” he rumbles. “About those pokes.” The goat gulps.',
  '“I didn’t like them,” says Bramley. “I was having a hard time, and you made it harder.” The goat’s beard droops. “Sorry. I’m Fitch. I poke when I’m scared.”',
  'Fitch paints a brand-new sign: “PRIVATE. NO MUD. BULLS WELCOME IN STORMS. Please wipe your feet.” Then he gives Bramley his very own doormat.',
  'Outside, Fitch sweeps the puddles, which doesn’t work at all. Bramley names a new little cloud “Fitch.” And {name} cheers: “I’m still here, and I’m still me!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} and Bramley Meadowbulk lie on Mossy Knuckle Hill, naming the clouds as they drift by. Bramley is the biggest bull for miles, with a tiny daisy chain round his horns. “That one’s Bunwallop. That one’s Lady Wobblechin.”',
  '“Who’s THAT one?” A huge purple cloud is rolling in, and it isn’t friendly. RUMBLE! Bramley’s knees shake. He whispers his little rhyme: “Big feeling, big and loud, breathe it in, a fluffy cloud. Breathe it out, one, two, three. I’m still here, and I’m still me.”',
  'CRACK! Down comes the rain, splish, splash, splosh. They gallop to a cave in the rocks as fast as they can. A sign by the door says: “PRIVATE. NO MUD. NO BULLS. THIS MEANS YOU.”',
  'Inside, everything is very, very tidy. There are jars labelled “Pebbles: Round” and “Pebbles: Rounder.” A small goat with a broom and a long white beard glares at them. “OUT! You’re muddy! And you’re a BULL!”',
  'The goat sweeps Bramley’s muddy hooves. Poke, poke, poke goes the broom, right on his toes. Bramley feels cross, hot and prickly inside. He mutters: “Big feeling, big and loud, breathe it in, a fluffy cloud…”',
  'Bonk! The goat butts Bramley right on the knee. Bramley is so big he could shoo the goat out with one nudge of his nose. But he doesn’t. He just stands there, dripping. “Why not?” whispers {name}.',
  '“The storm is a big trouble,” Bramley whispers back. “The goat is a small trouble. When there’s a big trouble outside, small troubles can wait till later.” He breathes out, slow and steady.',
  'BOOM! The goat sweeps faster and faster. Sweep-sweep-sweep! He sweeps the same spot ten times. He dusts a pebble. He dusts it again. He labels a jar “Jar.” Then he labels the label.',
  '{name} looks closely. The broom is shaking, and so are the goat’s knees. “Are you scared of the thunder too?” “Goats are NOT scared,” snaps the goat. “I am simply… tidying. Very, very fast.”',
  'BOOM! The goat leaps straight into Bramley’s lap and hides his face in the daisy chain. Bramley blinks. The goat blinks. Outside, the rain pours. Nobody says anything about it at all.',
  'Bramley murmurs, just for the goat: “Big feeling, big and loud, breathe it in, a fluffy cloud. Breathe it out, one, two, three…” The goat mumbles along. Slowly, the broom stops shaking.',
  'At last the storm grumbles away over the hills. A rainbow arches over Mossy Knuckle. Bramley stands up and shakes off the dust. “Now,” he rumbles. “About those pokes.” The goat gulps.',
  '“I didn’t like them,” says Bramley. “I was having a hard time, and you made it even harder.” The goat’s beard droops. “Sorry. I’m Fitch Tidywhisker. I poke when I’m scared.”',
  'Fitch paints a brand-new sign in his neatest letters: “PRIVATE. NO MUD. BULLS WELCOME IN STORMS. Please wipe your feet.” Then he gives Bramley his very own doormat, with a bow.',
  'Outside, Fitch sweeps the puddles, which doesn’t work at all, but he looks happy. Bramley names a new little cloud “Fitch.” And {name} cheers: “I’m still here, and I’m still me!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} and Bramley Meadowbulk lie on their backs on Mossy Knuckle Hill, naming the clouds as they drift by. Bramley is the biggest bull for miles, with a tiny daisy chain round his horns. “That one’s Bunwallop. That one’s Lady Wobblechin. That one’s Toast.”',
  '“Who’s THAT one?” A huge purple cloud is rolling in, and it doesn’t look friendly at all. RUMBLE! Bramley’s enormous knees shake. He whispers his little rhyme: “Big feeling, big and loud, breathe it in, a fluffy cloud. Breathe it out, one, two, three. I’m still here, and I’m still me.”',
  'CRACK! Down comes the rain, splish, splash, splosh, in great grey sheets. They gallop to a cave in the rocks as fast as they can. A sign by the door says: “PRIVATE. NO MUD. NO BULLS. THIS MEANS YOU.”',
  'Inside, everything is very, very tidy. There are jars labelled “Pebbles: Round” and “Pebbles: Rounder,” and a rug with not one crumb on it. A small goat with a broom and a long white beard glares at them. “OUT! You’re muddy! And you’re a BULL!”',
  'The goat sweeps Bramley’s muddy hooves, tutting. Poke, poke, poke goes the broom, right on his toes. Bramley feels cross, hot and prickly all over. He mutters under his breath: “Big feeling, big and loud, breathe it in, a fluffy cloud…”',
  'Bonk! The goat butts Bramley right on the knee. Bramley is so big that he could shoo the goat out with one nudge of his nose. But he doesn’t. He just stands there, dripping, and breathes. “Why not?” whispers {name}.',
  '“The storm is a big trouble,” Bramley whispers back. “The goat is only a small trouble. When there’s a big trouble outside, small troubles can wait till later. I’ll talk to him when it’s over.” He breathes out, slow and steady.',
  'BOOM! The goat sweeps faster and faster. Sweep-sweep-sweep! He sweeps the same spot ten times. He dusts a pebble. He dusts it again. He labels a jar “Jar.” Then, just to be safe, he labels the label.',
  '{name} looks closely and notices something. The broom is shaking, and so are the goat’s knobbly knees. “Are you scared of the thunder too?” “Goats are NOT scared,” snaps the goat. “I am simply… tidying. Very, very fast.”',
  'BOOM! The goat leaps straight into Bramley’s lap and hides his face in the daisy chain. Bramley blinks. The goat blinks. Outside, the rain pours and pours. Nobody says anything about it at all, which is the polite thing to do.',
  'Bramley murmurs, just for the goat: “Big feeling, big and loud, breathe it in, a fluffy cloud. Breathe it out, one, two, three. I’m still here, and I’m still me.” The goat mumbles along. Slowly, slowly, the broom stops shaking.',
  'At last the storm grumbles away over the far hills. A rainbow arches over Mossy Knuckle, and every raindrop glitters. Bramley stands up and shakes off the dust. “Now,” he rumbles, quite calmly. “About those pokes.” The goat gulps.',
  '“I didn’t like them,” says Bramley. “I was having a hard time, and you made it even harder. I only waited because the storm was bigger.” The goat’s beard droops. “Sorry. I’m Fitch Tidywhisker. I poke when I’m scared.”',
  'Fitch paints a brand-new sign in his very neatest letters: “PRIVATE. NO MUD. BULLS WELCOME IN STORMS. Please wipe your feet.” Then, with a little bow, he gives Bramley his very own doormat, labelled “Bramley.”',
  'Outside in the sunshine, Fitch sweeps the puddles, which doesn’t work at all, but he looks very happy. Bramley names a new little cloud “Fitch.” And {name} says the rhyme for everyone: “I’m still here, and I’m still me!”',
];

export default {
  id: 'bramley-meadowbulk-waits-out-the-weather',
  title: 'Bramley Meadowbulk Waits Out the Weather (Poke, Poke, Breathe)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'grumpy-heart'],
  source: { tale: 'The Bull and the Goat', origin: 'Aesop’s Fables (Townsend no. 160)' },
  blurb:
    'A huge bull who is scared of thunder shelters in the tidiest cave on the hill, and its goat would like him OUT, please, poke, poke. Bramley has a little rhyme for big feelings. It turns out somebody else needs it too.',
  lesson:
    'Don’t make a hard time harder for someone. And when you’re having one, a slow breath helps you wait.',
  artStyle:
    'Soft, chalky pastel on toned grey-green paper, with smudgy storm skies and bright pops of colour for the daisy chain and the rainbow; the feelings song appears each time as a little curling ribbon of hand-lettered words with a puff of cloud. Palette: meadow green, storm purple, rain grey, buttercup yellow and warm cave brown, ending in a full rainbow. Mossy Knuckle Hill is a lumpy green hill with a rocky cave at the top. Bramley Meadowbulk is an enormous, gentle black-and-white bull with soft round eyes, curly forelock and a tiny daisy chain looped round his horns. Fitch Tidywhisker is a small, wiry, cream-coloured goat with a long combed white beard, a stiff little broom always in his hoof and a feather duster tucked behind him; his cave has neat shelves of labelled jars (“Pebbles: Round”, “Pebbles: Rounder”, “Jar”), a spotless rug and a stern wooden sign at the door. The child wears a yellow raincoat.',
  scenes: [
    'Mossy Knuckle Hill: the child and huge Bramley lying on their backs, pointing up at clouds shaped like a face and a slice of toast.',
    'A big purple storm cloud rolling in; Bramley’s knees shaking; his song curling out in a ribbon with a little cloud.',
    'Rain in sheets; the child and Bramley galloping to a cave with a stern sign: NO MUD, NO BULLS.',
    'A super-tidy cave with labelled jars; a small bearded goat with a broom glaring at a dripping bull who fills the doorway.',
    'Fitch poking Bramley’s muddy hooves with the broom; Bramley red-faced but breathing slowly.',
    'Fitch butting Bramley’s knee; Bramley standing still and patient; the child whispering “Why not?”',
    'Bramley whispering to the child, eyes calm, rain still pouring outside the cave mouth.',
    'Thunder flash; Fitch sweeping one spot in a blur, dusting a pebble, labelling a jar “Jar”.',
    'Close-up of the shaking broom and knobbly goat knees; the child looking closely; Fitch with his nose in the air.',
    'Fitch curled in Bramley’s enormous lap with his face hidden in the daisy chain; both blinking.',
    'Bramley, Fitch and the child singing together softly; the song ribbon drifting round them; the broom lying still.',
    'A rainbow arching over the hill; Bramley standing up in the cave mouth; Fitch gulping.',
    'Bramley talking calmly; Fitch with drooping beard saying sorry.',
    'Fitch painting a new welcoming sign; Bramley holding a tiny doormat labelled with his name.',
    'Sunshine: Fitch sweeping a puddle; Bramley pointing at a small cloud; the child singing with arms wide.',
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
      ask: 'The goat wants them OUT. What should {name} say?',
      options: [
        {
          icon: '🙏',
          label: 'Please let us stay',
          line: '“Please let us stay till the storm stops,” says {name}. “Hmph,” says the goat.',
        },
        {
          icon: '👣',
          label: 'We’ll wipe our feet',
          line: '“We’ll wipe our feet!” says {name}. “Hmph,” says the goat.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'The goat is scared. How can {name} help?',
      options: [
        {
          icon: '🎵',
          label: 'Say the rhyme',
          line: '“Say your rhyme, Bramley,” says {name}.',
        },
        {
          icon: '🤝',
          label: 'Hold a hoof',
          line: '{name} holds one small hoof, and Bramley begins to say his rhyme.',
        },
      ],
    },
  ],
} satisfies StarterStory;
