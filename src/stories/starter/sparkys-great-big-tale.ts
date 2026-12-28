import type { PageTexts, StarterStory } from './types';

// Voice: a cheeky read-aloud comedy in the present tense. A narrator talks
// straight to the reader, Sparky tells tall tales in big bursts, and the
// friends keep interrupting him with questions.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Kites! The sky sparkles!',
  'PLOMP! It’s Sparky the dragon!',
  '“Where were you?” asks {name}.',
  '“A princess! A mermaid! A knight!”',
  '“And a goat, and THEN…”',
  '“STOP! What happened?”',
  '“Why was she stuck?” asks Dream. The stairs became a slide!',
  'Sparky’s tail is a staircase.',
  'Whoosh! A wave for the mermaid.',
  'Tickle, tickle! BOING!',
  'Sparky got lost in the fog.',
  'A tiny glow! Bigger, bigger!',
  '“Your light led me home!”',
  'HIC! Golden stars!',
  'A wish-star for {name}!',
  '“The goat?” “TOMORROW!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is flying kites with Lumi, Dream and Nova. Then the sky gets very sparkly. What’s going on?',
  'WHOOSH! A little green dragon falls out of the sky! PLOMP! “OH MY GOSH! IT’S SPARKY!” they all shout. He’s their friend!',
  '“Sparky, where have you been?” asks {name}. Sparky was gone for a long time. He has a LOT to tell them!',
  '“I went to a glass tower!” says Sparky. “I met a princess! And a mermaid! And a knight! And a very big snail!”',
  '“And the wizard went ACHOO! And the wave went WHOOSH! And the goat… and then… and THEN…” Sparky talks so fast!',
  '“STOP!” they all shout. “We don’t understand!” “Oh,” says Sparky. “You don’t?” “NO!” So they will ask him one thing at a time.',
  'Dream asks first. “What happened to the princess?” “She was stuck in a tall tower,” says Sparky. “A wizard sneezed magic all over the stairs, and they turned into a SLIDE. So she couldn’t walk down!”',
  '“How did you help her?” asks Lumi. “I put my long tail around the tower,” says Sparky. “She used it for stairs! Step, step, step!”',
  '“What about the mermaid?” asks Nova. “She was stuck in a little pool,” says Sparky. “So I flapped my wings and made a big wave. It took her back to the sea!”',
  '“What about the knight?” asks {name}. “His helmet was stuck on his head,” says Sparky. “So I tickled his toes. He laughed so hard that it popped right off! BOING!”',
  '“Were you ever scared?” asks {name}. Sparky gets quiet. “One time,” he says. “I was lost in the fog. I couldn’t see anything.”',
  '“Then I saw a little light, far away. I flew to it. It got bigger and bigger. And then I was here!”',
  'Sparky points at the lantern in the tree. “It was YOUR light! Your lantern showed me the way home.”',
  '“You helped everyone, and then we helped you!” says Dream. Sparky laughs so hard that he hiccups. HIC! Gold stars pop out!',
  'Sparky has presents for them! There’s a shell that sings. There’s a soft feather. And there’s a star to wish on, for {name}!',
  'Sparky gives them all a big hug. “I’m so happy to be home,” he says. “Did I tell you about the goat?” “TOMORROW!” they all say.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Lantern Meadow. This is {name}. And these are Lumi, Dream and Nova, flying kites. Nothing exciting is happening. Nothing at all. Except… why is the sky going sparkly?',
  'WHOOSH! Rainbow smoke! Golden glitter! A little green dragon tumbles down and lands, PLOMP, on his bottom. “OH MY GOSH!” everyone screams. “IT’S SPARKY THE DRAGON!”',
  '“Sparky, my pal! Where have you BEEN?” asks {name}. Uh-oh. Never ask Sparky where he has been. Not unless you have all afternoon. “Gather round,” says Sparky.',
  '“Picture it,” says Sparky. “A tower made of GLASS. A princess at the top. Who saves the day? Me! Then a mermaid! A knight! A very large snail. With opinions.”',
  '“…and the wizard says ‘Ah-CHOO!’ and the wave goes WHOOSH and the cupcake goes SPLAT and the goat, well, I’ll get to the goat, and THEN, and THEN—”',
  '“STOP!” shout Lumi, Dream and Nova. “Huh? WHAT happened?” Dream’s ears are in a knot. Nova falls over. Sparky blinks. “Wasn’t I clear?” “NO!” says everyone.',
  'Dream goes first. “Why was the princess stuck?” “A sleepy wizard sneezed,” says Sparky, “and every stair in the Glass Tower turned into… a SLIDE.” “Whoa,” says everyone.',
  '“So how did you get her down?” asks Lumi. “I wrapped my tail round the tower like a curly staircase,” says Sparky. “Step. Step. Step. I was magnificent.”',
  '“And the mermaid?” asks Nova. “Coral was stuck in a teeny rock pool,” says Sparky. “So I flapped and FLAPPED. Whoosh! A big wave carried her home.”',
  '“And the knight?” asks {name}. Sparky snorts a puff of smoke. “Sir Wobble’s helmet was stuck! I tickled his toes until he laughed it right off. BOING!”',
  '“Sparky, were you ever scared?” asks {name}. Sparky is quiet. “Once. In the Fog Hills, I couldn’t see my own tail. I was lost. And I missed you.”',
  '“Then, far away, I saw a tiny glow. Not big. Not bright. But it stayed. I flew to it, and it got bigger and bigger, until here I was.”',
  'Sparky points at the little lantern in the oak tree, and at Lumi’s glowing tail beside it. “That was YOUR light,” he says. “That’s how I found my way home.”',
  'Dream whispers, “We rescued the rescuer.” Sparky laughs so hard that he hiccups. HIC! Golden stars! HIC! Pink stars! Nova tries to catch one. Everyone giggles.',
  'Sparky opens his backpack: a shell that sings, a fluffy feather and a glowing wish-star. He gives the wish-star to {name}. “For a special wish. No sneezing on it.”',
  'At sunset, Sparky curls round his friends like a big, warm hug. “Coming home is the best part,” he yawns. “Did I tell you about the goat?” “TOMORROW!” says everyone.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Lantern Meadow. This is {name}. And these are Lumi, Dream and Nova, flying kites on a perfectly ordinary afternoon. Nothing exciting is happening. Nothing at all. Except… why is the sky going all sparkly?',
  'WHOOSH! Rainbow smoke! Golden glitter! A little green dragon tumbles out of the sky and lands, PLOMP, right on his bottom. “OH MY GOSH!” everyone screams. “IT’S SPARKY THE DRAGON!” Sparky bows. He is used to this.',
  '“Sparky, my pal! Where have you BEEN?” asks {name}. Now, here is something you should know about Sparky. Never ask him where he has been. Not unless you have all afternoon. Sparky clears his throat. “Gather round, friends.”',
  '“Picture it,” says Sparky. “A tower. Made of GLASS. A princess at the very top. And who swoops in to save the day? Me! Then a mermaid! Then a knight! Then a snail. A very large snail. With opinions.”',
  '“…so the snail says ‘Never!’ and the wizard says ‘Ah-CHOO!’ and the wave goes WHOOSH and the cupcake goes SPLAT and the goat, well, I’ll get to the goat, and THEN, and then, and THEN—”',
  '“STOP!” shout Lumi, Dream and Nova. “Huh? WHAT happened?” Dream’s ears are in a knot. Nova has fallen over. Lumi’s tail is going round like a pinwheel. Sparky blinks. “Wasn’t I clear?” “NO!” says everyone.',
  'Dream goes first. “Why was the princess stuck?” “Ah,” says Sparky. “Princess Marigold climbed the Glass Tower to wish on the first star. But a sleepy wizard sneezed. And every single stair turned into… a SLIDE.” “Whoa,” says everyone.',
  '“So how did you get her down?” asks Lumi. Sparky wiggles his eyebrows. “I wrapped my tail round and round that tower like a curly staircase. Down she walked. Step. Step. Step. Very elegant. And I was magnificent.”',
  '“And the mermaid?” asks Nova. “Coral! Stuck in a teeny rock pool when the sea ran away,” says Sparky. “So I flapped. And flapped. And FLAPPED. Whoosh! One big wave, and home she swam. She waved her tail. I waved mine.”',
  '“And the knight?” asks {name}. Sparky snorts a little puff of smoke. “Sir Wobble. Helmet stuck. Couldn’t see a thing. Kept saying sorry to trees. So I tickled his toes with a feather until he laughed it right off. BOING!”',
  'Then {name} asks, “Sparky, were you ever scared?” And for the first time all afternoon, Sparky is quiet. “Once,” he says. “In the Fog Hills. The fog was so thick I couldn’t see my own tail. I was lost. And I missed you.”',
  '“I flew and flew. Then, far, far away, I saw something. A tiny glow. Not big. Not bright. But it stayed. So I flew to it, and it got bigger, and bigger, until the fog was gone, and here I was.”',
  'Sparky points his claw at the old oak tree. At the little lantern the friends light every night. At Lumi’s tail, glowing beside it. “That was YOUR light,” he says. “You kept it on. That’s how I found my way home.”',
  'Nobody says anything. Then Dream whispers, “We rescued the rescuer.” Sparky laughs so hard that he hiccups. HIC! Golden stars! HIC! Pink stars! Nova tries to catch one. It tickles. Now everyone is giggling.',
  'Then Sparky opens his backpack. A shell from Coral that sings. A feather from Sir Wobble. And a glowing wish-star from Princess Marigold. He gives the wish-star to {name}. “For a very special wish,” he says. “No sneezing on it.”',
  'When the sun goes down, Sparky curls round his friends like a big, warm, scaly hug. “Adventures are wonderful,” he yawns. “But coming home is the best part.” Then he opens one eye. “Did I tell you about the goat?” “TOMORROW!” says everyone.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Lantern Meadow. This is {name}. And these are Lumi, Dream and Nova, flying moon kites and fish kites on a perfectly ordinary afternoon. Nothing exciting is happening. Nothing at all. Not one single thing. Except… hold on. Why is the sky going all sparkly?',
  'WHOOSH! Rainbow smoke! Golden glitter! A little green dragon with shiny wings and a bulging backpack tumbles out of the sky and lands, PLOMP, right on his bottom. “OH MY GOSH!” everyone screams. “IT’S SPARKY THE DRAGON!” Sparky stands up and bows. He is used to this.',
  'Everyone piles on for a hug. “Sparky, my pal! Where have you BEEN?” asks {name}. Now, here is something you should know about Sparky. Never ask him where he has been. Not unless you have all afternoon, and a snack. Sparky clears his throat. “Gather round, friends.”',
  '“Picture it,” says Sparky, spreading his wings wide. “A tower. Made of GLASS. A princess at the very top. And who swoops in to save the day? Me! Then a mermaid! Then a knight! Then a snail. A very large snail. With opinions. And a cupcake. Don’t ask about the cupcake.”',
  '“…so the snail says ‘Never!’ and the wizard says ‘Ah-CHOO!’ and the wave goes WHOOSH and the cupcake goes SPLAT and the goat, well, I’ll get to the goat, and the princess says ‘Hold on tight!’ and THEN, and then, and THEN—”',
  '“STOP!” shout Lumi, Dream and Nova, all together. “Huh? WHAT happened?” Dream’s ears are tied in a knot. Nova has fallen over sideways. Lumi’s tail is going round and round like a pinwheel. Sparky blinks. “Wasn’t I clear?” “NO!” says everyone.',
  'Dream goes first. “Why was the princess stuck?” “Ah,” says Sparky, settling in. “Princess Marigold climbed the Glass Tower to wish on the very first star of the night. But a sleepy wizard at the bottom sneezed. And every single stair turned into… a SLIDE.” “Whoa,” says everyone.',
  '“So how did you get her down?” asks Lumi. Sparky wiggles his eyebrows. “I wrapped my tail round and round that tower like a curly staircase. She held my spikes like a railing. Down she walked. Step. Step. Step. Very elegant. And I was, if I may say so, magnificent.”',
  '“And the mermaid?” asks Nova. “Coral! Stuck in a teeny rock pool when the sea ran away without her,” says Sparky. “So I flapped. And flapped. And FLAPPED. Whoosh! One big wave rolled in, and home she swam. She waved her tail at me. I waved my tail at her.”',
  '“And the knight?” asks {name}. Sparky snorts a little puff of smoke. “Sir Wobble. Helmet stuck. Couldn’t see a thing. Kept bumping into trees and saying sorry to them. So I tickled his toes with a feather until he laughed so hard it popped right off. BOING!”',
  'Then {name} asks, “Sparky, were you ever scared?” And for the first time all afternoon, Sparky is quiet. Very quiet. “Once,” he says. “In the Fog Hills. The fog was so thick and grey that I couldn’t see my own tail. I was lost. And I missed you all.”',
  '“I flew, and I flew, and I flew. Then, far, far away, I saw something. A tiny glow. Not big. Not bright. But it stayed right where it was. So I flew to it, and it got bigger, and bigger, and bigger, until the fog was gone, and here I was.”',
  'Sparky points his claw at the old oak tree. At the little lantern the friends light every single night. At Lumi’s tail, glowing right beside it. “That was YOUR light,” he says softly. “You kept it on, even when you didn’t know where I was. That’s how I found my way home.”',
  'For a moment, nobody says anything. Then Dream whispers, “We rescued the rescuer.” Sparky laughs so hard that he hiccups. HIC! Golden stars! HIC! Pink stars! HIC! Purple ones! Nova tries to catch one. It tickles her nose. Now everyone is giggling.',
  'Then Sparky opens his bulging backpack. A shell from Coral that sings like the sea. A fluffy feather from Sir Wobble. And a glowing wish-star from Princess Marigold. He gives the wish-star to {name}. “For a very special wish,” he says. “And whatever you do, no sneezing on it.”',
  'When the sun goes down, Sparky curls round his friends like a big, warm, scaly hug, and the lantern in the oak tree begins to glow. “Adventures are wonderful,” he yawns. “But coming home is the very best part.” Then he opens one eye. “Did I tell you about the goat?” “TOMORROW!” says everyone.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Lantern Meadow. This is {name}. And these are Lumi, Dream and Nova, flying moon kites and fish kites on a perfectly ordinary afternoon. The kites bob. The grass sways. A bee buzzes past, very slowly. Nothing exciting is happening. Nothing at all. Not one single thing. Except… hold on. Why is the sky going all sparkly?',
  'WHOOSH! Rainbow smoke! Golden glitter! A little green dragon with shiny wings and a bulging backpack tumbles out of the sky, does one and a half somersaults, and lands, PLOMP, right on his bottom. “OH MY GOSH!” everyone screams. “IT’S SPARKY THE DRAGON!” Sparky stands up, dusts off his tail and bows. He is used to this.',
  'Everyone piles on for a hug. “Sparky, my pal! Where have you BEEN?” asks {name}. Now, here is something you should know about Sparky. Never, ever ask him where he has been. Not unless you have all afternoon, a comfy cushion and a very large snack. Too late. Sparky clears his throat. “Gather round, friends.”',
  '“Picture it,” says Sparky, spreading his wings wide. “A tower. Made of GLASS. Taller than ten trees. A princess at the very top. And who swoops in to save the day? Me! Then a mermaid! Then a knight! Then a snail. A very large snail. With opinions. And a cupcake. Please don’t ask about the cupcake.”',
  '“…so the snail says ‘Never!’ and the wizard says ‘Ah-CHOO!’ and the wave goes WHOOSH and the cupcake goes SPLAT and the goat, well, I’ll get to the goat, or possibly it was a very woolly cloud, and the princess says ‘Hold on tight!’ and THEN, and then, and THEN—”',
  '“STOP!” shout Lumi, Dream and Nova, all together. “Huh? WHAT happened?” Dream’s long ears are tied in a knot from trying to keep up. Nova has fallen over sideways. Lumi’s tail is going round and round like a pinwheel. Sparky blinks. “Wasn’t I clear?” “NO!” says absolutely everyone.',
  'Dream goes first. “Why was the princess stuck?” “Ah,” says Sparky, settling in. “Princess Marigold climbed the Glass Tower to make a wish on the very first star of the night. But a sleepy wizard at the bottom sneezed a magic sneeze. And every single stair turned into… a SLIDE.” “Whoa,” says everyone. Even Nova sits up.',
  '“So how did you get her down?” asks Lumi. Sparky wiggles his eyebrows. “I wrapped my tail round and round that tower like a curly staircase. She held my spikes like a railing. Down she walked. Step. Step. Step. Very elegant. She didn’t even wobble. And I was, if I may say so, magnificent.”',
  '“And the mermaid?” asks Nova. “Coral! Stuck in a teeny rock pool when the sea ran away without her,” says Sparky. “The water was getting lower and lower. So I flapped. And flapped. And FLAPPED. Whoosh! One big wave rolled in, and home she swam. She waved her tail at me. I waved my tail at her.”',
  '“And the knight?” asks {name}. Sparky snorts a little puff of smoke. “Sir Wobble. Helmet stuck. Couldn’t see a thing. Kept bumping into trees and saying sorry to them. Very polite. Very bumpy. So I tickled his toes with a long feather until he laughed so hard that his helmet popped right off. BOING!”',
  'Then {name} asks, “Sparky, were you ever scared?” And for the first time all afternoon, Sparky is quiet. Very quiet. Even his sparkles go dim. “Once,” he says. “In the Fog Hills. The fog was so thick and grey that I couldn’t see my own tail. I was lost. I felt very small. And I missed you all.”',
  '“I flew, and I flew, and I flew. Then, far, far away, I saw something. A tiny glow. Not big. Not bright. But it stayed right where it was, like it was waiting for me. So I flew to it, and it got bigger, and bigger, and bigger, until the fog was gone, and here I was.”',
  'Sparky points his claw at the old oak tree. At the little lantern the friends light every single night. At Lumi’s tail, glowing right beside it. “That was YOUR light,” he says softly. “You kept it on, night after night, even when you didn’t know where I was. That’s how I found my way home.”',
  'For a moment, nobody says anything at all. Then Dream whispers, “We rescued the rescuer.” Sparky laughs so hard that he hiccups. HIC! Golden stars! HIC! Pink stars! HIC! Purple ones, with sprinkles! Nova tries to catch one. It tickles her nose. Now everyone is giggling, and nobody can stop.',
  'Then Sparky opens his bulging backpack. A shell from Coral that sings like the sea when you hold it to your ear. A fluffy feather from Sir Wobble. And a glowing wish-star from Princess Marigold. He gives the wish-star to {name}. “For a very special wish,” he says. “And whatever you do, no sneezing on it.”',
  'When the sun goes down, Sparky curls round his friends like a big, warm, scaly hug, and the lantern in the oak tree begins to glow. “Towers are wonderful. Waves are wonderful,” he yawns. “But coming home is the very best part.” Then he opens one eye. “Did I tell you about the goat?” “TOMORROW!” says everyone.',
];

export default {
  id: 'sparkys-great-big-tale',
  title: 'Sparky’s Great Big Tale',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'Sparky the dragon swoops back into Lantern Meadow in a swirl of rainbow smoke, bursting with stories of princesses, mermaids and knights he rescued. His tales get so tangled that everyone has to stop him and ask, “Huh? What happened?”',
  lesson:
    'Taking turns to listen and ask questions helps friends understand each other, and a light kept on for a friend can guide them home.',
  artStyle:
    'Storybook Galaxy picture-book art in glowing watercolor and ink: a sunny Lantern Meadow with soft hills, an old oak tree with a little paper lantern, golden sparkles drifting from a shimmering sky, a swirl of rainbow smoke, a small round green dragon with shiny iridescent wings, a crooked friendly smile and a little backpack. His tale pages look like a dreamy storybook-within-a-story: a glass tower with a swirly slide, a cloud sea with a mermaid, a knight with a stuck helmet, grey Fog Hills with one tiny glow far away. Warm, funny and magical, never scary. Lumi is a small orange fox with a softly glowing tail; Dream a white bunny with long ears; Nova a fluffy grey cat with green eyes.',
  scenes: [
    'Sunny Lantern Meadow: the child, Lumi, Dream and Nova flying moon and fish kites; the sky shimmering, golden sparkles drifting down.',
    'A swirl of rainbow smoke; Sparky the little green dragon popping out with a grin; everyone gasping with joy.',
    'A big group hug around Sparky; Dream half under a wing; Sparky puffing out his chest.',
    'Sparky telling his tale with big arm swoops; dreamy bubbles above him show a glass tower, a mermaid, a knight, a snail, a cupcake.',
    'The tale getting tangled: a jumble of a snail in a hat, a sneezing wizard, a wave and a goat swirling above Sparky’s head.',
    'Everyone crying “WAIT!”: Dream’s ears in a knot, Nova dizzy on the grass, Lumi’s tail spinning like a pinwheel.',
    'Storybook memory: Princess Marigold at the top of a glass tower, the stairs turned into a giant swirly slide, a sleepy wizard sneezing below.',
    'Storybook memory: Sparky’s long tail curled round the tower like a staircase, the princess walking down holding his spikes.',
    'Storybook memory: Coral the mermaid in a little rock pool; Sparky flapping a big wave in to carry her home.',
    'Storybook memory: Sir Wobble the knight with his helmet stuck, giggling as Sparky tickles his toes with a feather.',
    'Storybook memory: Sparky lost in thick grey fog, unable to see his own tail; quiet and small but gentle, not scary.',
    'Storybook memory: a tiny warm glow far away through the fog, growing brighter as Sparky flies toward it.',
    'Back in the meadow: Sparky pointing at the little lantern in the oak tree, with Lumi’s glowing tail beside it.',
    'Sparky hiccuping a shower of tiny golden stars; Nova reaching up to catch one; everyone laughing.',
    'Sparky’s open backpack: a singing shell, a fluffy feather and a glowing wish-star he hands to the child.',
    'Sunset: Sparky curled around all the friends like a warm hug; the oak-tree lantern glowing.',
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
      ask: 'How should {name} help everyone take turns asking Sparky questions: pass a talking stick, or raise a paw?',
      options: [
        {
          icon: '🪄',
          label: 'Talking stick',
          line: '{name} hands out a talking stick. “Only the one holding it gets to ask!” Dream grabs it.',
        },
        {
          icon: '✋',
          label: 'Raise a paw',
          line: '“Raise a paw to ask a question!” says {name}. Up shoots Dream’s paw.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What does {name} think the tiny glow in the fog was: a star, or a firefly?',
      options: [
        {
          icon: '⭐',
          label: 'A star',
          line: '“Was it a star?” asks {name}. “Close!” says Sparky, smiling. “But it was something even better.”',
        },
        {
          icon: '✨',
          label: 'A firefly',
          line: '“Was it a firefly?” asks {name}. “Close!” says Sparky, smiling. “But it was something even better.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
