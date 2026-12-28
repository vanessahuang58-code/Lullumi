import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wren’s puddle!',
  'Gone! Why?',
  'A thirsty dog?',
  'Test it, {name}!',
  'Is it done yet?',
  'Sunny lid is empty!',
  'The sun warms it.',
  'Up, up… clouds!',
  'A tiny cloud!',
  'Drip… drop… rain!',
  'New puddle! Splish!',
  'Why, why, why? Next time!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Wren is a little bird. It rained yesterday, and it made a puddle by the blue gate. Wren loves to take a bath in it!',
  'But today, the puddle is gone! “Why?” asks Wren. “Why, why, why?”',
  '“Maybe a dog drank it,” says {name}. They look for paw prints. There are none. So it wasn’t a dog.',
  '“Let’s find out,” says {name}. {name} puts water in two little lids. One goes in the sun. One goes in the shade.',
  'Now they have to wait. Wren doesn’t like to wait! “Is it done yet?” she says.',
  'After lunch, they look. The lid in the shade still has water in it. But the lid in the sun is almost empty!',
  '“The sun did it!” says {name}. The sun makes water warm. Then it floats up into the air, in bits too tiny to see.',
  '“Where does it go?” asks Wren. Up, up, up! High in the sky, it turns into clouds!',
  '{name}’s warm breath makes a little fog. “Look! It’s like a tiny cloud!” says {name}.',
  'A cloud is made of tiny drops of water. They bump and stick together. Then they get too heavy to float. So they fall down. That’s rain!',
  'That night, it rains. And now there’s a new puddle! Splish, splash, Wren!',
  '“But where does all the rain go?” asks Wren. Let’s find that out next time!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'After yesterday’s rain, Wren the wren had the best bath puddle ever, right on the flat stone step by the blue gate.',
  'But this morning, Wren hops to the step, and… the puddle is gone. Just dry stone. “Why?” she chirps. “Why, why, why?”',
  '“Maybe a thirsty dog drank it,” says {name}. But there are no paw prints. “Maybe it sank into the ground?” But water can’t sink through stone.',
  '“Let’s find out,” says {name}. “Scientists don’t just guess. They test!” {name} fills two jam-jar lids with water, exactly the same.',
  'Now they wait. But Wren can’t wait. “Is it done yet?” she shouts, so loud {name} covers both ears. Fact: wrens are tiny, but LOUD!',
  'After lunch, and lots of “Is it done yet?”, they check. The shady lid is still full. But the sunny lid? Nearly empty!',
  '{name} knows! “The sun warms the water. Warm water turns into tiny bits, too small to see, that float up into the air.”',
  '“But where does it float to?” asks Wren. Up, up, up! High in the sky, it cools and turns into tiny drops. Clouds!',
  'A misty patch appears! “My warm breath has water in it,” says {name}. “The cold turns it into tiny drops. A tiny cloud!”',
  'In a cloud, the tiny drops bump together and join up, bigger and bigger. When they get too heavy to float, down they fall as rain!',
  'That evening, grey clouds roll in. Plip, plop! By morning, there’s a brand-new puddle on the stone step. Splish, splash, Wren!',
  'Wren and {name} watch the rain run down the path and into the drain. “But where does all the rain go?” Hmm… next time!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Wren, a tiny brown wren. After yesterday’s rain, she had the best bath puddle ever, right on the flat stone step by the blue gate. Splish, splash, fluff!',
  'But this morning, when Wren hops down to the step, the puddle is gone. Not a drop. Just warm, dry stone. “Why?” she chirps to {name}. “Why, why, WHY?”',
  '“Maybe a thirsty dog drank it all,” says {name}. But there are no muddy paw prints. “Maybe it sank into the ground?” But this step is solid stone. Water can’t sink through stone. Hmm.',
  '“Let’s find out,” says {name}. “Scientists don’t just guess. They test!” So {name} fetches two jam-jar lids and fills them with water, exactly the same. One for the sun. One for the shade.',
  'Now they wait. But Wren is not good at waiting. “Is it done yet?” she trills, so big and bubbly that {name} covers both ears. True fact: wrens are tiny birds with amazingly loud songs!',
  'Forty-two “Is it done yet?”s later, they check. The shady lid still has plenty of water. But the sunny lid? It’s nearly empty, just a wet ring left. “WHY?” asks Wren.',
  '“I know!” says {name}. “The sun warms the water. Warm water turns into tiny, tiny bits, too small to see, called water vapor. They float up into the air. It’s called evaporation!”',
  '“But where does it float to?” asks Wren. Up, up, up, high where the air is cold. There, the water vapor cools and turns back into tiny drops. Millions of them together make a cloud!',
  'A misty white patch appears! “My warm breath has water vapor in it too,” says {name}. “When it touches something cold, it turns back into tiny drops. That’s how clouds are made!”',
  'And inside a cloud, the tiny drops bump into each other and join up, bigger and bigger and BIGGER. When they get too heavy to float, down they fall. Plip! Plop! That’s rain!',
  'That evening, fat grey clouds roll over the garden. Plip, plop, pitter-patter! By morning, there’s a brand-new puddle. Wren doesn’t even wait for the rain to stop. Splish, splash, fluff!',
  'Wren and {name} watch the rain trickle down the path, under the gate and into the drain. “But where does ALL the rain go?” asks {name}. Wren tilts her head. “Ooh. Let’s find out… next time!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Wren, a tiny brown wren with a tail that sticks straight up. After yesterday’s rain, she had the best bath puddle ever, right on the flat stone step by the blue gate. Splish, splash, fluff!',
  'But this morning, when Wren hops down to the step for her bath, the puddle is gone. Not one drop. Just warm, dry stone. “Why?” she chirps at {name}. “Where did it go? Why, why, WHY?”',
  '“Maybe a thirsty dog lapped it all up,” says {name}. But there are no muddy paw prints anywhere. “Maybe it soaked into the ground?” But this step is solid stone. Water can’t sink through stone.',
  '“Let’s find out,” says {name}. “Scientists don’t just guess. They test!” So {name} fetches two jam-jar lids and fills them with water, exactly the same amount in each. One goes in the sun. One goes in the shade.',
  'Now they wait. But Wren is not good at waiting. She peeks. She hops. “Is it done yet? Is it done YET?” she trills, so big and bubbly that {name} covers both ears. True fact: wrens are tiny birds with amazingly loud songs!',
  'Forty-two “Is it done yet?”s later, they check. The shady lid still has plenty of water. But the sunny lid has shrunk to a damp ring. “I saw it going down, bit by bit!” says Wren, who peeked every time. “WHY?”',
  '“I know!” says {name}. “The sun warms the water up. Warm water turns into tiny, tiny bits, too small to see, called water vapor. They float away into the air. That’s called evaporation. The sun dried up your puddle!”',
  '“But where does it float to?” asks Wren. Up, up, up, high in the sky where the air is cold. There, the water vapor cools down and turns back into tiny drops of water. Millions of them together make a cloud!',
  'A soft, misty white patch appears! “My warm breath has water vapor in it too,” says {name}. “When it touches something cold, it turns back into tiny drops. That’s just how clouds are made, only smaller!”',
  'And inside a cloud, the tiny drops bump into each other and join up, bigger and bigger and BIGGER. When they get too heavy to float, down they fall, all the way to the ground. Plip! Plop! That’s rain!',
  'That evening, fat grey clouds roll over the garden. Plip, plop, pitter-patter! By morning, there’s a brand-new puddle on the stone step. Wren, of course, doesn’t wait for the rain to stop. Splish, splash, fluff! “Thank you, cloud!”',
  'Wren and {name} watch the extra rain trickle down the path, under the blue gate and into the drain by the road. “But where does ALL the rain go?” asks {name}. Wren tilts her little head. “Ooh. Let’s find out… next time!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Wren, a tiny brown wren with a tail that sticks straight up like a little flag. After yesterday’s rain, she had the best bath puddle ever, right on the flat stone step by the blue garden gate. Splish, splash, fluff, shake!',
  'But this morning, when Wren hops down to the step for her bath, the puddle is gone. Not one single drop. Just warm, dry, speckled stone. “Why?” she chirps, flying up to {name}’s shoulder. “Where did it go? Why, why, WHY?”',
  '“Maybe a thirsty dog lapped it all up,” says {name}. But there are no muddy paw prints anywhere. “Maybe it soaked into the ground, the way water soaks into the flower beds?” But this step is solid stone, and water can’t sink through stone. Hmm.',
  '“Let’s find out,” says {name}. “Scientists don’t just guess. They test!” So {name} fetches two jam-jar lids from the kitchen and fills them up with water, exactly the same amount in each. One lid goes on the sunny wall. One goes under the shady bench.',
  'Now they wait. But Wren is not very good at waiting. She peeks. She hops. She peeks again. “Is it done yet? Is it done YET?” she trills, so big and bubbly that {name} covers both ears. True fact: wrens are some of the tiniest birds around, but their songs are amazingly loud!',
  'Forty-two “Is it done yet?”s later, they check. The shady lid under the bench still has plenty of water. But the sunny lid on the wall has shrunk to a damp ring. “I saw it going down, bit by bit!” says Wren, who peeked every single time. “But WHY?”',
  '“I know!” says {name}. “The sun warms the water up. Warm water turns into tiny, tiny bits, much too small to see, called water vapor, and they float away into the air. That’s called evaporation. The sunshine dried up your puddle, Wren!”',
  '“But where does it float to?” asks Wren, staring at the sky. Up, up, up, high where the air is cold. Up there, the water vapor cools down and turns back into teeny drops of water. Millions and millions of them, floating together, make a cloud!',
  'A soft, misty white patch appears, and Wren gasps. “My warm breath has water vapor in it too,” says {name}. “When it touches something cold, it turns back into tiny drops of water. That’s exactly how clouds are made, only much, much smaller!”',
  'And inside a cloud, the tiny drops bump into each other and join together, bigger and bigger and BIGGER. When they finally get too heavy to float, down they fall, all the way to the ground. Plip! Plop! Pitter-patter! And that’s rain!',
  'That evening, fat grey clouds roll slowly over the garden. Plip, plop, pitter-patter, all night long! By morning, there’s a brand-new puddle on the stone step. Wren, of course, doesn’t wait for the rain to stop. Splish, splash, fluff, shake! Birds bathe to keep their feathers clean.',
  'Wren and {name} watch the extra rain trickle down the path, under the blue gate and gurgle into the drain by the road. “But where does ALL the rain go after that?” asks {name}. Wren tilts her little head and fluffs her feathers. “Ooh. Why, why, why? Let’s find out… next time!”',
];

export default {
  id: 'why-why-wren',
  title: 'Why, Why, Why, Wren?',
  mood: 'daytime',
  genre: 'learn',
  voice: 'curious-why',
  touches: ['ask-why'],
  blurb:
    'Wren the wren’s bath puddle has vanished! {name} and a very impatient little bird test two lids of water, one in the sun and one in the shade, and discover where puddles go and how clouds are made.',
  lesson: 'When you wonder why, try a test and look closely: that’s how scientists find out.',
  artStyle:
    'Bright, clean mixed-media picture-book art: crisp colored-pencil lines over flat poster colors, with little hand-lettered “FACT!” labels, dotted arrows and tiny diagram bubbles, like a nature notebook come to life. A sunny back garden with a flat speckled stone step, a robin’s-egg-blue gate, a wooden bench throwing cool shade, two jam-jar lids on a brick wall and under the bench, fat white and grey clouds with dotted water-vapor trails rising into them. Wren is a tiny round chestnut-brown bird with a cream eyebrow stripe and a tail cocked straight up, forever mid-hop. A small tally of forty-two peeks scratched in chalk on the wall. Fresh greens, sky blues and warm brick reds; cheerful and curious.',
  scenes: [
    'Wren splashing in a puddle on a flat stone step by a blue gate.',
    'Wren staring at the dry step, a big question mark above her head.',
    '{name} and Wren looking for paw prints; a little thought bubble of a thirsty dog.',
    '{name} filling two jam-jar lids with water, one in sun and one in shade.',
    'Wren peeking at the lids and singing hugely loud; {name} covering both ears.',
    'The two lids side by side: shady one full, sunny one nearly empty; a chalk tally of peeks.',
    'Dotted arrows of water vapor rising from the sunny lid.',
    'Vapor rising high into the sky and gathering into a fluffy cloud.',
    '{name} breathing a misty patch onto something cold; Wren amazed.',
    'Inside a cloud: tiny drops joining into big drops and falling as rain.',
    'A new puddle in the rain; Wren already bathing, feathers fluffed.',
    '{name} and Wren watching rain trickle under the gate to a drain, wondering.',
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
      ask: 'What should {name} name the two lids of water?',
      options: [
        {
          icon: '☀️',
          label: 'Sunny and Shady',
          line: '{name} names the two lids Sunny and Shady.',
        },
        { icon: '🌡️', label: 'Hot Lid, Cool Lid', line: '{name} names them Hot Lid and Cool Lid.' },
      ],
    },
    {
      afterPage: 8,
      ask: 'Can {name} make a tiny cloud? Breathe on a cold window, or on a cold spoon?',
      options: [
        { icon: '🪟', label: 'A cold window', line: '{name} breathes on the cold window. Haaa!' },
        {
          icon: '🥄',
          label: 'A cold spoon',
          line: '{name} breathes on a spoon from the fridge. Haaa!',
        },
      ],
    },
  ],
} satisfies StarterStory;
