import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is {name}.',
  'Here is Mr. Longstep.',
  'Here is Sun. Wind.',
  '“I can blow!”',
  'Hoooo! One, two.',
  'HOOOO! Hold tight!',
  'HOOOOO! Twelve buttons!',
  '“Your turn, Sun.”',
  'Warm, warm sun.',
  'Twelve, eleven, ten…',
  'Coat off! Gently.',
  'Rope stuck! Hmm.',
  'Soft breeze. Shhh.',
  'Dong… dong… dong…',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here is a little road that goes up a hill. There’s a bell at the top. Here is {name} with a lantern.',
  'Here is Mr. Longstep the tapir. He’s going up to ring the bell, so everyone goes to sleep. His coat has twelve buttons.',
  'Here is the Sun. She’s sleepy. Here is the Wind. He likes to puff and blow.',
  '“I can blow that coat right off him!” says the Wind. “Go on, then. Try,” says the Sun.',
  'The Wind blows. Hoooo! Mr. Longstep is cold. So he does up his buttons. “One, two, three.”',
  'The Wind blows more. HOOOO! Now he’s colder. “Seven, eight, nine.” He holds his coat tight.',
  'The Wind blows as hard as he can. HOOOOO! “TWELVE!” The coat stays on. But the rope for the bell gets stuck in a tree!',
  '“When he’s cold, he holds his coat tight,” says {name}. “Now it’s your turn, Sun. Be nice to him.”',
  'The Sun shines on him. It’s as warm as a bath. “This is nice,” says Mr. Longstep.',
  'Now he’s too warm for his coat. So he opens a button. “Twelve, eleven, ten…” One by one, they all open.',
  'He takes off his coat! The Sun did it. “It’s better to be gentle than rough,” she says.',
  'But he can’t ring the bell. The rope is still stuck in the tree! {name} has an idea. Gusterly the Wind can help.',
  'The Wind blows very, very softly. The rope comes down from the tree! “I’m sorry I was so rough,” he says.',
  'Now Mr. Longstep can ring the bell. Dong… dong… dong… It’s time for everyone to sleep.',
  'Goodnight, Sun. Goodnight, Wind. Goodnight, Mr. Longstep. Goodnight, {name}. Shhh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Wickwillow Lane, winding up the hill. Here is the bell at the top. Here is {name} with a lantern.',
  'Here is Mr. Longstep the tapir. His patchwork coat has twelve buttons. Every evening, he rings the sleepy bell.',
  'Here is Dame Honeyglow, the Sun, nearly ready for bed. Here is Old Gusterly, the North Wind, puffing his cheeks.',
  '“I can blow that coat right off!” whistles Gusterly. Dame Honeyglow yawns a warm yawn. “Go on, then.”',
  'Here is the first puff. Hoooo! Mr. Longstep shivers. “One, two, three,” he counts, doing up his buttons.',
  'Here is a bigger puff. HOOOO! The lantern flickers. “Seven, eight, nine,” counts Mr. Longstep, holding his coat tight.',
  'Here is the biggest puff. HOOOOO! The bell rope tangles in a tree. “TWELVE!” Every button is done. The coat stays on.',
  'Gusterly is out of puff. {name} whispers, “Every puff makes the buttons tighter. Dame Honeyglow, it’s your turn.”',
  'Here is Dame Honeyglow, shining softly, warm as a bath. She does not push. Mr. Longstep stops shivering. “How lovely.”',
  'Here is one button, undone. Then another. “Twelve, eleven, ten…” counts Mr. Longstep, slower and slower, humming.',
  'Here is the coat, off at last, on the gate. “Gentle and warm goes further than rough and loud,” says the Sun.',
  'But the bell rope is stuck high in the tree. Gusterly puffs his cheeks for a big blast. {name} has an idea.',
  'Here is the smallest breeze, soft as a sigh. Down drops the rope. “Sorry for all the puffing,” mumbles Gusterly.',
  'Here is the sleepy bell. Dong… dong… dong… Here are the windows down the lane, going dark one by one.',
  'Goodnight, Sun. Goodnight, Gusterly. Goodnight, Mr. Longstep, and goodnight, coat on the gate. Goodnight, {name}. Shhh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is Wickwillow Lane, winding up the hill in the evening. Here is the old bell at the top. And here is {name}, carrying a little lantern.',
  'Here is Mr. Longstep, the tapir, the Bedtime Bell-Ringer, in his patchwork coat with twelve wooden buttons. Every evening he walks up the lane to ring the sleepy bell.',
  'Here, low in the sky, is Dame Honeyglow, the Sun, nearly ready for bed. And here is Old Gusterly, the North Wind, puffing out his silver cheeks.',
  '“I am stronger than you,” whistles Gusterly. “I can blow that coat off the tapir before you set.” Dame Honeyglow yawns a slow, warm yawn. “Go on, then.”',
  'Here is the first puff. Hoooo! Mr. Longstep shivers. When he is worried, he does up his buttons. “One, two, three,” he mutters, “four, five, six.”',
  'Here is a bigger puff. HOOOO! The lantern flickers. Mr. Longstep pulls his collar up to his nose. “Seven, eight, nine,” he counts, holding his coat tight.',
  'Here is the biggest puff of all. HOOOOO! The bell rope tangles in a willow. “Ten, eleven, TWELVE,” counts Mr. Longstep. Every button is done. The coat stays on.',
  'Here is Gusterly, all out of puff. Here is the hush. {name} has noticed something: every puff made the buttons tighter. “Dame Honeyglow,” whispers {name}, “your turn.”',
  'Here is Dame Honeyglow, shining softly, warm as a bath. She does not push or puff. She just glows. Mr. Longstep stops shivering. “Oh,” he says. “How lovely.”',
  'Here is one button, undone. Then another. Mr. Longstep counts backwards, slower and slower. “Twelve, eleven, ten…” By “one,” he is humming, and his coat hangs open.',
  'Here is the coat, off at last, folded over the gate. “How?” whispers Gusterly. “Gently, dear,” says Dame Honeyglow. “Warm and gentle goes further than rough and loud.”',
  'But here is the bell rope, still tangled high in the willow. Mr. Longstep cannot reach it. Gusterly puffs out his cheeks for another big blast. {name} has an idea.',
  'Here is the smallest breeze in the world, soft as a sigh. It nudges the rope loose, and down it drops. “Sorry for all the puffing,” mumbles Gusterly.',
  'Here is the sleepy bell. Mr. Longstep pulls the rope. Dong… dong… dong… soft and low across the valley. Here are the windows down the lane, going dark one by one.',
  'Goodnight, Dame Honeyglow. Goodnight, Gusterly, humming in tune at last. Goodnight, Mr. Longstep, and goodnight, coat on the gate. Goodnight, little lantern. Goodnight, {name}. Shhh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is Wickwillow Lane, winding up the hill in the honey-coloured evening. Here is the old bell at the very top. And here is {name}, carrying a little lantern, step by step.',
  'Here is Mr. Nodwell Longstep, the tapir, the Bedtime Bell-Ringer, in his long patchwork coat with twelve wooden buttons. Every evening he walks up the lane to ring the sleepy bell.',
  'Here, low in the sky, is Dame Honeyglow, the Sun, in her cloud dressing gown, nearly ready for bed. And here is Old Gusterly, the North Wind, puffing out his silver cheeks.',
  '“I am stronger than you,” whistles Gusterly, out of tune. “I can blow that coat off the tapir before you set.” Dame Honeyglow yawns a slow, warm yawn. “Go on, then, dear.”',
  'Here is the first puff. Hoooo! The willows shiver. Mr. Longstep shivers too. When he is worried, he does up his buttons. “One, two, three,” he mutters, “four, five, six.”',
  'Here is a bigger puff. HOOOO! The lantern flickers. Mr. Longstep pulls his collar up to his long nose. “Seven, eight, nine,” he counts, holding his coat tight with both hooves.',
  'Here is the biggest puff of all. HOOOOO! The bell rope flies up and tangles in a willow. “Ten, eleven, TWELVE,” counts Mr. Longstep. Every button is done. The coat stays on.',
  'Here is Gusterly, all out of puff. Here is the hush after the wind. And here is {name}, who has noticed something: every puff made the buttons tighter. “Dame Honeyglow,” whispers {name}, “your turn.”',
  'Here is Dame Honeyglow, shining softly, warm as a bath. She does not push or puff. She just glows. Mr. Longstep stops shivering. His long nose turns pink. “Oh,” he says. “How lovely.”',
  'Here is one button, undone. Then another. Mr. Longstep counts backwards, slower and slower. “Twelve, eleven, ten…” By “one,” he is humming, and his coat hangs open like a cosy door.',
  'Here is the patchwork coat, off at last, folded over the gate. “How did you do that?” whispers Gusterly. “Gently, dear,” says Dame Honeyglow. “Warm and gentle goes further than rough and loud.”',
  'But here is the bell rope, still tangled high in the willow. Mr. Longstep stretches his long nose, but he cannot reach. Gusterly puffs out his cheeks for another big blast. {name} has an idea.',
  'Here is the smallest breeze in the world, soft as a sigh. It slides through the willow and nudges the rope loose. Down it drops. “Sorry for all the puffing,” mumbles Gusterly.',
  'Here is the sleepy bell. Mr. Longstep pulls the rope. Dong… dong… dong… soft and low across the valley. Here are the windows down the lane, going dark, one by one by one.',
  'Goodnight, Dame Honeyglow, slipping behind the hill. Goodnight, Gusterly, humming in tune at last. Goodnight, Mr. Longstep, and goodnight, coat on the gate. Goodnight, willows. Goodnight, {name}. Shhh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is Wickwillow Lane, winding up the hill in the honey-coloured evening. Here are the willow trees, swishing. Here is the old bell at the very top. And here is {name}, carrying a little lantern, step by step.',
  'Here is Mr. Nodwell Longstep, the tapir, the Bedtime Bell-Ringer. He wears a long patchwork coat with twelve wooden buttons. Every evening, he walks up the lane to ring the sleepy bell, so the whole valley knows it is bedtime.',
  'Here, low in the sky, is Dame Honeyglow, the Sun, in her fluffy cloud dressing gown, nearly ready for bed. And here, high above, is Old Gusterly, the North Wind, puffing out his silver cheeks and whistling a little out of tune.',
  '“I am stronger than you,” whistles Gusterly. “I bet I can blow that coat right off the tapir before you set.” Dame Honeyglow yawns a slow, warm yawn. “Go on, then, dear,” she says. “Let’s see.”',
  'Here is the first puff. Hoooo! The willow leaves shiver. Mr. Longstep shivers too. When he is worried, he counts his buttons and does them up. “One, two, three,” he mutters, buttoning, “four, five, six.”',
  'Here is a bigger puff. HOOOO! The lantern flickers. The willows bend low. Mr. Longstep pulls his collar right up to his long nose. “Seven, eight, nine,” he counts, holding his coat tight with both hooves.',
  'Here is the biggest puff of all. HOOOOO! The bell rope flies up and tangles in a willow branch. “Ten, eleven, TWELVE,” counts Mr. Longstep. Every button is done up. That coat is not going anywhere.',
  'Here is Gusterly, all out of puff, wheezing a small wheeze. Here is the hush after the wind. And here is {name}, who has noticed something: every big puff made the buttons tighter. “Dame Honeyglow,” whispers {name}, “your turn.”',
  'Here is Dame Honeyglow, shining softly, slow and warm as a bath. She does not push. She does not puff. She just glows. Mr. Longstep stops shivering. His long nose turns pink. “Oh,” he says. “How lovely.”',
  'Here is one button, undone. Then another. Mr. Longstep counts them backwards, slower and slower. “Twelve, eleven, ten…” By the time he gets to “one,” he is humming, and his coat hangs open like a cosy door.',
  'Here is the patchwork coat, off at last, folded over the gate post. Here is Gusterly, amazed. “How did you do that?” he whispers. “Gently, dear,” says Dame Honeyglow. “Warm and gentle goes further than rough and loud.”',
  'But here is the bell rope, still tangled high in the willow, where the big puffs blew it. Mr. Longstep stretches his long nose, but he cannot reach. Gusterly puffs out his cheeks for another big blast. {name} has an idea.',
  'Here is the smallest breeze in the world, soft as a sigh. It slides through the willow leaves and nudges the rope loose. Down it drops, into Mr. Longstep’s hooves. “Sorry for all the puffing,” Gusterly mumbles.',
  'Here is the sleepy bell. Mr. Longstep pulls the rope. Dong… dong… dong… soft and low across the valley. Here are the windows down the lane, going dark one by one. Here is the hush of bedtime.',
  'Goodnight, Dame Honeyglow, slipping down behind the hill. Goodnight, Gusterly, humming in tune at last. Goodnight, Mr. Longstep, and goodnight, coat on the gate. Goodnight, willows, swishing slow. Goodnight, little lantern. And goodnight, {name}. Shhh.',
];

export default {
  id: 'here-is-the-coat-with-twelve-buttons',
  title: 'Here Is the Coat With Twelve Buttons',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'hushed-list',
  touches: ['slow-down', 'counting-along'],
  source: { tale: 'The North Wind and the Sun', origin: 'Aesop’s Fables (Townsend no. 243)' },
  blurb:
    'The North Wind bets the sleepy Sun he can blow the coat off Mr. Longstep, the tapir who rings the bedtime bell. But every puff just makes him count and button up tighter. A hushed goodnight walk up Wickwillow Lane, where {name} finds the gentlest way to ring a bell.',
  lesson: 'Gentle and warm can do what rough and pushy cannot.',
  artStyle:
    'Quiet ink-and-watercolour picture-book art on warm cream paper, with fine, wobbly pen lines and soft washes that bleed at the edges. The palette moves page by page from honey gold, apricot and willow green into dusky lilac and, by the end, deep indigo with tiny lit windows. Wickwillow Lane is a narrow cobbled lane winding up a round hill between swishing willow trees to an old bronze bell hung in a little wooden frame at the top, with a gate and gate post beside it; the valley below has crooked cottages. Mr. Nodwell Longstep is a tall, gentle black-and-white tapir with a long, bendy nose and small kind eyes, in a long patchwork coat of faded squares with twelve round wooden buttons he counts. Dame Honeyglow, the Sun, is a big, soft apricot sun with drowsy eyelids, wrapped in a fluffy white cloud dressing gown. Old Gusterly, the North Wind, is a long silvery swirl of air with round puffed cheeks, wispy frosted eyebrows and little music notes that wobble out of tune when he whistles. The child carries a small round paper lantern.',
  scenes: [
    'Evening on Wickwillow Lane: the winding lane, swishing willows, the old bell at the top of the hill, the child with a little paper lantern.',
    'Mr. Longstep the tapir in his long patchwork coat with twelve wooden buttons, walking up the lane beside the child.',
    'Dame Honeyglow low in the sky in her cloud dressing gown; Old Gusterly high above, puffing silver cheeks, wobbly music notes.',
    'Gusterly boasting with his chest puffed out; Dame Honeyglow mid-yawn, waving him on.',
    'The first puff: willow leaves shivering, Mr. Longstep doing up buttons one, two, three, little numbers floating.',
    'A bigger puff: the lantern flickering, collar up to the tapir’s long nose, the child holding steady.',
    'The biggest puff: the bell rope flying up into a willow branch; all twelve buttons done; the tapir leaning into the wind.',
    'Gusterly limp and wheezing; a hush; the child whispering up to the Sun.',
    'Dame Honeyglow glowing warm and golden; Mr. Longstep’s nose turning pink, eyes closing happily.',
    'Buttons coming undone, numbers floating backwards from twelve; the coat hanging open.',
    'The patchwork coat folded over the gate post; Gusterly amazed; Dame Honeyglow smiling.',
    'The bell rope tangled high in the willow; the tapir stretching his nose; Gusterly puffing for another blast; the child with an idea.',
    'The tiniest breeze curling through the willow leaves; the rope dropping into the tapir’s hooves; Gusterly looking sorry.',
    'Mr. Longstep ringing the bell; soft rings floating over the valley; windows going dark one by one.',
    'Deep indigo night: the Sun gone behind the hill, Gusterly a faint silver curl, the coat on the gate, the child yawning by the lantern.',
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
      ask: 'The wind is so strong! How should {name} help: hold the lantern steady, or hold Mr. Longstep’s hoof?',
      options: [
        {
          icon: '🏮',
          label: 'Hold the lantern',
          line: '{name} holds the little lantern up, steady and still.',
        },
        {
          icon: '🤝',
          label: 'Hold his hoof',
          line: '{name} holds Mr. Longstep’s hoof, steady and still.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} tell Gusterly to blow: with a whisper, or with one tiny puff to show how?',
      options: [
        {
          icon: '🤫',
          label: 'With a whisper',
          line: '“Softly, Gusterly, like a whisper,” says {name}.',
        },
        {
          icon: '🌬️',
          label: 'One tiny puff',
          line: '{name} blows one tiny puff, just to show how.',
        },
      ],
    },
  ],
} satisfies StarterStory;
