import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bright boats. Green water.',
  'Lottie smiles. Why?',
  'Joke, joke! Ha!',
  'Bump! Hiding log gone.',
  'Frilly gills. Curled up.',
  '“How do you feel, really?”',
  'Grow a leg? Yes!',
  '“Smiling AND sad.”',
  'Beto stops. “Sorry.”',
  'Gulp! Air at the top.',
  'A new hiding spot!',
  'One more why, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on a painted boat in Mexico. The boat goes down a canal. That’s a little river that people made. {name} looks down into the green water.',
  'There’s Lottie! She’s an axolotl. That’s an animal that lives in the water. Her mouth curves up, so she always looks like she’s smiling.',
  'Lottie has two friends. Beto the frog tells jokes all day. Florence the snail is always late.',
  'Bump! A boat pushes Lottie’s log away. She loves to hide in that log! But Lottie still looks like she’s smiling.',
  'So nobody knows that she’s sad. Beto tells a joke, and then her friends swim away.',
  '“Lottie, how do you really feel?” asks {name}. “I’m sad,” says Lottie. “My log is gone. But my face always smiles, so nobody asks me.”',
  'An axolotl can do something amazing. If it loses a leg, it can grow a new one! “But I can’t grow a new log,” says Lottie.',
  '“Your face can keep smiling,” says {name}. “Just use words too. You can say, ‘I’m smiling AND I’m sad.’”',
  'So Lottie tells her friends how she feels. Beto starts to tell a joke, but then he stops. “Oh, Lottie. I’m sorry. We’ll help you!”',
  'First, Lottie swims up to get some air. Gulp! An axolotl can breathe in the water and out of the water!',
  'Then they all look for a new place to hide. They find one under a garden that floats on the water. It’s cozy!',
  '“Now I’m smiling AND I’m happy!” says Lottie. Then Florence the snail gets there. She’s late, as always! “What did I miss?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Xochimilco, near Mexico City, bright painted boats float on green canals. {name} leans over the side and peeks into the water.',
  'Down below, Lottie the axolotl is smiling. “Why is she always smiling?” asks {name}. An axolotl’s mouth curves up, so it always looks like a smile!',
  'Lottie’s friends are Beto the frog, who tells jokes all day, and Florence the water snail, who is always, always late.',
  'Bump! A boat pole pushes Lottie’s favorite hiding log far away down the canal. Lottie watches it go. And Lottie smiles.',
  'Beto gets nervous and tells a joke. Everyone laughs, and they swim off. Nobody notices Lottie’s frilly gills, curled up tight.',
  '“Lottie, how do you feel, really?” asks {name} gently. “My face always smiles,” says Lottie, “so nobody asks. I’m sad. My log is gone.”',
  'Axolotls can grow back a leg, a tail, even part of a heart! “But I can’t grow back a hiding log,” says Lottie.',
  '{name} has an idea. “Your smile can stay. Just add true words. Say, I’m smiling AND I’m sad.” Lottie tries it. It feels good to say.',
  'Lottie tells her friends how she really feels. Beto starts a joke, then stops. “Oh, Lottie. I’m sorry we didn’t notice. Let’s help you find a new log.”',
  'First, Lottie swims up to the top and gulps some air. Those frilly gills take in air from the water, but axolotls have lungs too!',
  'Together they search the canal. In the roots under a floating garden, they find a new hiding spot. It’s dark and cozy, just like the old log.',
  '“I’m smiling AND I’m happy,” says Lottie. Just then, Florence the snail finally arrives, late as always. “What did I miss?” she asks.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Xochimilco, near Mexico City, bright painted boats float along green canals, each with its name spelled out in flowers. {name} leans over the side of a boat called Lupita and peeks into the water.',
  'Down below, Lottie the axolotl is smiling. “Why is she always smiling?” asks {name}. Here’s why: an axolotl’s mouth naturally curves up at the ends, so it always looks like a smile!',
  'Lottie’s best friends are Beto the frog, who tells jokes whenever he feels nervous, which is a lot, and Florence the water snail, who is always, always late.',
  'Bump! A boat pole pushes Lottie’s favorite hiding log out from the reeds and far away down the canal. Lottie watches it drift off. And Lottie smiles.',
  'Beto gets nervous and tells a joke about a duck. Everyone laughs, and they swim off to play. Nobody notices Lottie’s frilly gills, curled up tight.',
  '“Why are her gills on the outside?” {name} wonders. Those feathery frills take in oxygen from the water so Lottie can breathe. And today, they look curled and sad.',
  '{name} asks gently, “Lottie, how do you feel, really?” Lottie is quiet. “My face always smiles,” she says, “so nobody ever asks. I’m sad. My hiding log is gone.”',
  'Axolotls are amazing at fixing themselves. They can grow back a leg, a tail, even part of a heart! “But I can’t grow back a hiding log,” says Lottie.',
  '{name} has an idea. “Your smile can stay. It’s a nice smile. Just add some true words. Say: I’m smiling AND I’m sad.” Lottie tries it. It feels better already.',
  'Lottie tells her friends. Beto opens his mouth for a joke, then stops. “Oh, Lottie. I’m sorry. Let’s help.” Lottie swims up and gulps a bubble of air. Axolotls have lungs too!',
  'Together they find a new hiding spot in the tangled roots under a floating garden full of flowers. “I’m smiling AND happy,” says Lottie. Then Florence arrives. “What did I miss?”',
  'A marigold petal drifts down from the Lupita and lands on the roots like a tiny roof. Then {name} has one more why. “Why does Lottie look like a baby forever?” “Ask me tomorrow,” says Lottie.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Xochimilco, near Mexico City, bright painted boats float along green canals, each with its name spelled out in flowers, and music drifts across the water. {name} leans over the side of a boat called Lupita and peeks below.',
  'Down below, Lottie the axolotl is smiling. “Why is she always smiling?” asks {name}. Here’s why: an axolotl’s mouth naturally curves up at the ends, so it always looks like a smile, even when it isn’t one.',
  'Lottie’s best friends are Beto the frog, who tells jokes whenever he feels nervous, which is a lot, and Florence the water snail, who is always, always late, no matter how early she leaves.',
  'Bump! A boat pole pushes Lottie’s favorite hiding log out from the reeds and far away down the canal. That log was the perfect size, with a mossy roof. Lottie watches it drift off. And Lottie smiles.',
  'Beto gets nervous and tells a joke about a duck who wanted a haircut. Everyone laughs, and they swim off to play. Nobody notices Lottie’s frilly gills, curled up tight.',
  '“Why are her gills on the outside?” {name} wonders. Those feathery frills take in oxygen from the water so Lottie can breathe. They are beautiful. But today, they look curled and sad.',
  '{name} asks gently, “Lottie, how do you feel, really?” Lottie is quiet for a long time. “My face always smiles,” she says, “so nobody ever asks. I’m sad. My hiding log is gone.”',
  'Axolotls are amazing at fixing themselves. They can grow back a lost leg, a tail, even part of a heart! “I can grow back a whole leg,” says Lottie. “But I can’t grow back a hiding log.”',
  '{name} has an idea. “Your smile can stay. It’s a lovely smile. Just add some true words to it. Say: I’m smiling AND I’m sad.” Lottie tries it, quietly. It feels better already.',
  'Lottie tells her friends. Beto opens his mouth for a joke, then closes it. “Oh, Lottie. I’m sorry. Let’s help.” On the way, Lottie swims up and gulps a bubble of air. Axolotls have lungs too!',
  'Together they find a new hiding spot in the tangled roots under a floating garden full of flowers and lettuces. “I’m smiling AND happy,” says Lottie. Then Florence finally arrives. “What did I miss?”',
  'A marigold petal drifts down from the Lupita and lands on the roots like a tiny orange roof. Then {name} has one more why. “Why does Lottie look like a baby forever?” “Ask me tomorrow,” says Lottie, smiling for real.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Xochimilco, near Mexico City, bright painted boats float along green canals, each with its name spelled out in flowers, and music drifts across the water from boat to boat. {name} leans over the side of a boat called Lupita and peeks into the water below.',
  'Down below, Lottie the axolotl is smiling. “Why is she always smiling?” asks {name}. Here’s the real reason: an axolotl’s mouth naturally curves up at the ends, so it always looks like a smile, even on days when it isn’t one.',
  'Lottie’s best friends are Beto the frog, who tells jokes whenever he feels nervous, which is quite a lot, and Florence the water snail, who is always, always late, no matter how early she sets off.',
  'Bump! A long boat pole pushes Lottie’s favorite hiding log out from the reeds and far away down the canal. That log was the perfect size, with a mossy roof and a back door. Lottie watches it drift off. And Lottie smiles.',
  'Beto gets nervous and tells a joke about a duck who wanted a haircut but only had a bill. Everyone laughs, and they swim off to play. Nobody notices Lottie’s frilly gills, curled up tight.',
  '“Why are her gills on the outside?” {name} wonders. Those feathery frills take in oxygen from the water so Lottie can breathe, a bit like how our lungs take it from the air. They are beautiful. But today, they look curled and sad.',
  '{name} asks gently, “Lottie, how do you feel, really?” Lottie is quiet for a long time. “My face always smiles,” she says at last, “so nobody ever thinks to ask. I’m sad. My hiding log is gone.”',
  'Axolotls are amazing at fixing themselves. They can grow back a lost leg, a tail, even part of a heart, which scientists find remarkable! “I can grow back a whole leg,” says Lottie. “But I can’t grow back a hiding log.”',
  '{name} has an idea. “Your smile can stay. It’s a lovely smile. You just need to add some true words to it. Try saying: I’m smiling AND I’m sad.” Lottie tries it, quietly. Somehow it feels better already.',
  'Lottie tells her friends. Beto opens his mouth for a joke, then closes it again. “Oh, Lottie. I’m sorry. Let’s help.” On the way, Lottie swims up and gulps a bubble of air at the surface. Axolotls have lungs too!',
  'Together they find a new hiding spot in the tangled roots under a floating garden full of flowers and lettuces. “I’m smiling AND happy,” says Lottie, and Beto finally tells his best joke. Then Florence arrives. “What did I miss?”',
  'A marigold petal drifts down from the Lupita and lands on the roots like a tiny orange roof. Then {name} has one more why. “Why does Lottie look like a baby forever?” (Axolotls keep their frilly gills all their lives.) “Ask me tomorrow,” says Lottie, smiling for real.',
];

export default {
  id: 'axolotl-who-kept-smiling',
  title: 'The Axolotl Who Kept Smiling',
  mood: 'daytime',
  genre: 'learn',
  voice: 'curious-why',
  touches: ['ask-why', 'feelings-strategy'],
  blurb:
    'Lottie the axolotl always looks like she is smiling, so nobody knows when she is sad. {name} learns real axolotl facts and helps Lottie find words for how she feels.',
  lesson: 'You can keep your smile and still say how you really feel.',
  artStyle:
    'Rich, glowing underwater picture-book art in layered watercolor and colored pencil, with dappled light from above: the green canals of Xochimilco, with brightly painted wooden boats overhead whose names are spelled in flowers, one called Lupita, and floating gardens of marigolds and lettuces whose tangled roots hang into the water. Lottie is a wild axolotl, dark olive-brown with gold freckles, with a curved, smiling mouth, tiny dot eyes and six feathery rosy-red gill frills that curl up when she is sad. Beto is a round speckled green frog with a big grin; Florence is a tiny striped water snail who appears a little further along on every page. Jade greens, marigold orange and soft coral; warm, curious and gentle.',
  scenes: [
    'Bright painted boats on a green canal; {name} peeking over the side of the Lupita.',
    'Lottie the axolotl smiling up from the water.',
    'Beto the frog telling a joke; Florence the snail far behind.',
    'A boat pole bumping Lottie’s hiding log away down the canal.',
    'Everyone laughing and swimming off; Lottie’s gills curled tight.',
    'A close-up of Lottie’s feathery gill frills.',
    '{name} asking Lottie gently how she really feels.',
    'Lottie looking at her own little leg, thinking.',
    'Lottie practicing her true words, smiling AND sad.',
    'Beto stopping mid-joke; Lottie gulping air at the surface.',
    'A new hiding spot in the roots under a floating garden.',
    'A marigold petal landing like a roof; Florence finally arriving.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'How should {name} look for animals in the canal?',
      options: [
        {
          icon: '🛶',
          label: 'Lean over the boat',
          line: '{name} leans over the side of the painted boat.',
        },
        {
          icon: '🌿',
          label: 'Peek through reeds',
          line: '{name} peeks between the reeds at the water’s edge.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Who should Lottie tell first: Beto or Florence? What does {name} think?',
      options: [
        {
          icon: '🐸',
          label: 'Beto the frog',
          line: 'Lottie swims to Beto the frog first.',
        },
        {
          icon: '🐌',
          label: 'Florence the snail',
          line: 'Lottie tells Florence first. Florence says, “Go on. I’ll catch up.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
