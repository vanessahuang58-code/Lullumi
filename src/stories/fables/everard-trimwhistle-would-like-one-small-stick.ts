import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Messy trees. Nice.',
  'Everard. Tidy badger.',
  'Messy! No sleep.',
  '“One stick, please?”',
  '“Yes,” say the trees.',
  'Handle. Thank you.',
  'Snip. A cube.',
  'Snip. A duck.',
  'Oak. Teapot now.',
  '“Oops,” says Oak.',
  'Owls. No beds.',
  '“Owls?” asks {name}.',
  'Snippers away.',
  'One messy twig. Fine.',
  'Goodnight, messy wood.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is in the Muddlewood. The trees here are very messy. A sock is stuck in one! The trees like it that way.',
  'This is Everard. He’s a badger. He’s very, very tidy. He likes everything to be neat.',
  'Everard can’t sleep. When he looks out his window, all he can see is messy trees!',
  'Everard has big scissors to cut the trees. But they have no handle. “May I have one small stick, please?” he asks the trees.',
  '“It’s just one stick,” say the trees. “You can have it.” “What’s it for?” asks {name}. Nobody says.',
  'Everard uses the stick to make a handle. Now his scissors work! “Thank you,” he says.',
  'Snip, snip, snip! He cuts a bush. Now it’s shaped like a box. The bush didn’t want to be a box!',
  'Snip! Now a tree is shaped like a ball. Snip! Now one is shaped like a duck. He’s happy.',
  'Snip! Now the big Old Oak is shaped like a teapot. The Old Oak doesn’t say a word.',
  'Then the Old Oak talks. “Everard cut us with OUR stick,” he says. “We gave it to him. We didn’t ask why.”',
  'Now it’s night. The owls fly home. But their beds are gone! Everard cut off the branches where they sleep.',
  '“Everard,” asks {name}, “where will the owls sleep now?” Everard looks at the owls. He doesn’t know.',
  'Everard feels bad. He puts the scissors away. He gives the stick back to the trees. “Next time, we’ll ask first,” they say.',
  'Everard sees a messy twig. He doesn’t cut it. He sees one more, and he leaves that too. He yawns.',
  'The trees grow messy again. The owls have their beds back. And Everard can sleep now. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is the Muddlewood. The trees are very messy. A sock is stuck in one. The trees like it this way.',
  'This is Everard Trimwhistle. He is a badger. He is very tidy. He straightens things. Snails. Flowers. Other people’s ears.',
  'Everard cannot sleep. The Muddlewood is outside his window. He has counted four thousand messy twigs. He is still counting.',
  'Everard has new snippers. They have no handle. “Excuse me,” he says to the trees. “May I have one small stick?”',
  'The trees talk it over. It is only one stick. “Take mine!” says Little Ash. “What is it for?” asks {name}. Nobody answers.',
  'Everard fits the stick into his snippers. Now they have a handle. “Thank you,” he says. He means it.',
  'Snip. Snip. Snip. The bramble is a cube now. It did not ask to be a cube.',
  'Snip. The willow is a ball now. Snip. The birch is a duck now. Everard is very pleased.',
  'The Old Oak says nothing. The Old Oak is a teapot now.',
  '“We gave him the handle,” says the Old Oak at last. “That was our idea.” The trees are very quiet.',
  'Night comes. The owls fly home. They cannot find their bedrooms. One owl sits on the teapot’s spout. It is not comfy.',
  '{name} notices. “Everard,” says {name}, “where will the owls sleep?” Everard looks. He does not have an answer.',
  'Everard thinks for a long time. He puts the snippers away and gives the stick back. “Next time,” says Little Ash, “we’ll ask what it’s for.”',
  'That night, Everard opens his curtains. The owls hoot a lullaby. He leaves one messy twig alone. Then another.',
  'Slowly, the Muddlewood grows messy again. The owls are home. Everard is asleep. Mostly. Goodnight, Muddlewood.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is the Muddlewood. The trees are very messy. Their twigs point in every direction. There is a sock stuck in one of them. Nobody knows whose. The trees like it this way.',
  'This is Everard Trimwhistle. He is a badger with a perfectly straight stripe and a bow tie. He is very tidy. He straightens things. Snails. Flowers. Other people’s ears.',
  'Everard cannot sleep. The Muddlewood is right outside his window, and it is messy. He has counted four thousand and twelve messy twigs. He is still counting.',
  'So Everard buys new snippers. They are very shiny. They have no handle. “Excuse me,” he says politely to the trees. “May I have one small, straight stick? For a handle.”',
  'The trees talk it over. It is only one stick. “Take mine!” says Little Ash. The trees are very polite. They say yes. “What is the handle for?” asks {name}. Nobody answers.',
  'Everard fits the stick into his snippers. Now his snippers have a handle. “Thank you very much,” says Everard, and he bows. He means it. He means it very much.',
  'Snip. Snip. Snip. The bramble is a cube now. A perfect cube. It did not ask to be a cube. The blackbirds who live in it look at each other.',
  'Snip. The willow is a ball now. Snip, snip. The birch is a duck now. Everard steps back to admire them. He is very pleased. The trees are not.',
  'The Old Oak is the biggest, messiest tree in the Muddlewood. The Old Oak says nothing at all. The Old Oak is a teapot now.',
  '“We gave him the handle,” says the Old Oak at last, in a creaky voice. “It was only one stick, we said. That was our idea.” The trees are very, very quiet.',
  'Night comes. The owls fly home. They cannot find their bedrooms. Their branches are cubes and balls and ducks. One owl sits on the teapot’s spout. It is not comfy.',
  '{name} notices the owls, wandering in the moonlight. “Everard,” says {name}, “where will the owls sleep tonight?” Everard looks at the owls. He straightens his bow tie. He has no answer.',
  'Everard thinks for a long time. Then he puts the snippers away. He gives the stick back to Little Ash. “I think this is yours.” “Next time,” says Little Ash, “we will ask what it’s for.”',
  'That night, Everard does not straighten anything. Well. One thing. He opens his curtains. The owls hoot him a lullaby from the duck. He leaves one messy twig alone. Then another.',
  'Slowly, slowly, the Muddlewood grows messy again. The owls are home. The sock is back. Everard is fast asleep. Mostly. One of his socks is very straight. Goodnight, Muddlewood.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is the Muddlewood. The trees are very messy. Their twigs point in every direction, like hair in the morning. There is a sock stuck in one of them. Nobody knows whose. The trees like it this way.',
  'This is Everard Trimwhistle. He is a badger with a perfectly straight stripe, a spotted bow tie and a waistcoat with exactly three buttons. He is very tidy. He straightens things. Snails. Flowers. Other people’s ears.',
  'Everard cannot sleep. The Muddlewood is right outside his bedroom window, and it is messy. He has counted four thousand and twelve messy twigs. He is still counting. It is going to be a long night.',
  'So Everard buys new snippers. They are very shiny. They have no handle. “Excuse me,” he says politely to the trees. “May I please have one small, straight stick? For a handle. Thank you in advance.”',
  'The trees talk it over, rustling. It is only one stick. “Take mine!” says Little Ash, the youngest. The trees are very polite. They say yes. “What is the handle for?” asks {name}. Nobody answers.',
  'Everard fits the stick into his snippers. Twist. Click. Now his snippers have a handle. “Thank you very much,” says Everard, and he bows low. He means it. He means it very much indeed.',
  'Snip. Snip. Snip. The bramble is a cube now. A perfect cube, with very sharp corners. It did not ask to be a cube. The blackbirds who live inside it look at each other.',
  'Snip. The willow is a ball now. Snip, snip. The birch is a duck now, with a beak. Everard steps back to admire his work. He is very pleased. The trees are not very pleased.',
  'The Old Oak is the biggest, oldest, messiest tree in the whole Muddlewood. Everybody has nested in the Old Oak at some point. The Old Oak says nothing at all. The Old Oak is a teapot now.',
  '“We gave him the handle,” says the Old Oak at last, in a slow, creaky voice. “It was only one stick, we said. That was our own idea.” The trees are very, very quiet.',
  'Night comes. The owls fly home. They cannot find their bedrooms. Their branches are cubes and balls and ducks now. One owl sits on the teapot’s spout. It is not comfy. It is not comfy at all.',
  '{name} notices the owls, wandering about in the moonlight. “Everard,” says {name}, “where will the owls sleep tonight?” Everard looks at the owls. He straightens his bow tie. He does not have an answer.',
  'Everard thinks for a long, long time. Then he puts the snippers away in a drawer. He gives the stick back to Little Ash. “I think this is yours.” “Next time,” says Little Ash, “we will ask what it’s for.”',
  'That night, Everard does not straighten anything. Well. One thing. He opens his curtains. The owls hoot him a lullaby from the top of the duck. He leaves one messy twig alone. Then another. Then he yawns.',
  'Slowly, slowly, the Muddlewood grows messy again. The owls are home. The blackbirds are home. The sock is back. Everard is fast asleep. Mostly. One of his socks is very straight. Goodnight, Muddlewood.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is the Muddlewood. The trees are very messy. Their twigs point in every direction, like your hair in the morning, and their leaves never match. There is a sock stuck in one of them. Nobody knows whose. The trees like it this way. So do the owls.',
  'This is Everard Trimwhistle. He is a badger with a perfectly straight stripe, a spotted bow tie and a waistcoat with exactly three buttons, all done up. He is very tidy. He straightens things. Snails. Flowers. Puddles, if he can. Other people’s ears.',
  'Everard cannot sleep. The Muddlewood is right outside his bedroom window, and it is extremely messy. He has counted four thousand and twelve messy twigs, and one sock. He is still counting. It is going to be a long night.',
  'So Everard buys new snippers from the moon market. They are very shiny. They have no handle. “Excuse me,” he says politely to the trees, with a small bow. “May I please have one small, straight stick? For a handle. Thank you in advance.”',
  'The trees talk it over, rustling and whispering. It is only one stick. What harm can one stick do? “Take mine!” says Little Ash, the youngest. The trees are very polite. They say yes. “What is the handle for?” asks {name}. Nobody answers.',
  'Everard fits the stick into his snippers. Twist. Click. Now his snippers have a lovely handle. “Thank you very much,” says Everard, and he bows low. He means it. He means it very much indeed. He polishes the handle with his hanky.',
  'Snip. Snip. Snip. The bramble is a cube now. A perfect cube, with very sharp corners. It did not ask to be a cube. Nobody asked it anything. The blackbirds who live inside it look at each other through a small square window.',
  'Snip. The willow is a ball now. Snip, snip. The birch is a duck now, with a beak and a curly tail. Everard steps back to admire his work. He is very pleased. He straightens the duck a little. The trees are not very pleased.',
  'The Old Oak is the biggest, oldest, messiest tree in the whole Muddlewood. Everybody has nested in the Old Oak at some point, including a hedgehog who should not have. The Old Oak says nothing at all. The Old Oak is a teapot now.',
  '“We gave him the handle,” says the Old Oak at last, in a slow, creaky voice. “It was only one stick, we said. That was our own idea.” The trees are very, very quiet. A leaf falls off the duck.',
  'Night comes. The owls fly home. They cannot find their bedrooms. Their branches are cubes and balls and ducks now, all very neat and very chilly. One owl sits on the teapot’s spout. It is not comfy. It is not comfy at all.',
  '{name} notices the owls, wandering about in the moonlight in their dressing gowns. “Everard,” says {name}, “where will the owls sleep tonight?” Everard looks at the owls. He straightens his bow tie. He does not have an answer.',
  'Everard thinks for a long, long time. Then he puts the snippers away in a drawer, and closes it. He gives the stick back to Little Ash. “I think this is yours.” “Thank you,” says Little Ash. “Next time, we will ask what it’s for.”',
  'That night, Everard does not straighten anything. Well. One thing. He opens his curtains wide. The owls hoot him a soft lullaby from the top of the duck. He leaves one messy twig alone. Then another. Then he yawns an untidy yawn.',
  'Slowly, slowly, the Muddlewood grows messy again. The owls are home. The blackbirds are home. The sock is back, too. Everard is fast asleep, with his curtains open. Mostly. One of his socks is very straight. Goodnight, Muddlewood.',
];

export default {
  id: 'everard-trimwhistle-would-like-one-small-stick',
  title: 'Everard Trimwhistle Would Like One Small Stick',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'deadpan',
  touches: ['objects-with-feelings', 'slow-down'],
  source: { tale: 'The Trees and the Axe', origin: "Aesop's Fables (Townsend no. 172)" },
  blurb:
    'Everard the badger is very tidy, and the Muddlewood is very messy. He only wants one small stick, for a handle. The trees say yes. The Old Oak is now a teapot. A dry, quiet bedtime book where {name} asks the question nobody else did.',
  lesson: 'Before you say yes, ask what it’s for. Little things can lead to big changes.',
  artStyle:
    'Flat, quiet ink-and-wash picture-book art with dry deadpan humor: soft grey ink lines, muted washes of moss green, bark brown, dusk blue and plum, lots of empty space, and a big pale moon that rises a little higher on every page. Faces are tiny and still, eyes are just dots, and the jokes live in the pictures. The Muddlewood is a gloriously messy wood of tangly trees with twigs every which way and one striped sock stuck high in a branch. Everard Trimwhistle is a neat, upright badger with a ruler-straight white stripe, a red spotted bow tie, a mustard waistcoat with exactly three brass buttons, and small polished shoes; he carries a hanky and, once he has them, long shiny snippers with a pale ash-wood handle. Little Ash is a young, skinny ash sapling with a few eager leaves and a missing twig after page 5. The Old Oak is huge, wrinkly and calm, with a knot like a sleepy eye; after page 9 it is clipped into a perfect teapot shape, with a spout and handle. The bramble becomes a cube with a tiny square window, the willow a ball, the birch a duck with a beak and curly tail. A family of round brown owls in striped dressing gowns, two blackbirds and a startled hedgehog live in the trees. The child is in pyjamas and slippers, carrying a little lantern.',
  scenes: [
    'The Muddlewood at dusk: tangly trees with twigs everywhere and one striped sock stuck high up; owls peeking out; a pale moon low in the sky.',
    'Everard Trimwhistle with his straight stripe, bow tie and three-button waistcoat, straightening a snail’s shell, a flower and a rabbit’s ear.',
    'Everard in bed with his blanket pulled up to his chin, eyes wide open, counting twigs through the window; numbers floating in the dark.',
    'Everard bowing to the trees, holding up shiny snippers with no handle.',
    'The trees leaning together to talk it over; Little Ash holding out a twig; the child holding a lantern, mouth open to ask a question.',
    'Everard fitting the stick into the snippers and bowing deeply; Little Ash with a small gap where the twig was.',
    'The bramble clipped into a perfect cube; two blackbirds staring out of a tiny square window.',
    'A round willow ball and a birch clipped into a duck; Everard stepping back, delighted; the trees glum.',
    'The Old Oak, huge and silent, clipped into a teapot with a spout and handle.',
    'The Old Oak teapot, with its knot-eye, and the other clipped trees standing very quietly; a leaf dropping off the duck.',
    'Moonlit night: owls in striped dressing gowns flying round the neat shapes; one owl perched uncomfortably on the teapot’s spout.',
    'The child pointing at the owls; Everard looking at them and straightening his bow tie.',
    'Everard closing a drawer on the snippers and handing the stick back to Little Ash, who holds it happily.',
    'Everard in bed with the curtains wide open; owls hooting a lullaby from the top of the duck; one messy twig at the window.',
    'Weeks later in moonlight: the Muddlewood messy again, the sock back in its branch, owls asleep; Everard asleep with one perfectly straight sock and one crumpled sock.',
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
      ask: 'Everard wants one small stick. What should {name} do while the trees decide: hold up the lantern, or count the twigs?',
      options: [
        {
          icon: '🏮',
          label: 'Hold the lantern',
          line: '{name} holds up the lantern, and waits.',
        },
        {
          icon: '🔢',
          label: 'Count the twigs',
          line: '{name} counts twigs, and waits.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The littlest owl needs a bed tonight. Where should it go: into a flowerpot, or into {name}’s pocket?',
      options: [
        {
          icon: '🪴',
          label: 'A cosy flowerpot',
          line: 'The littlest owl snuggles into a flowerpot, for now.',
        },
        {
          icon: '👖',
          label: 'A warm pocket',
          line: 'The littlest owl snuggles into {name}’s pocket, for now.',
        },
      ],
    },
  ],
} satisfies StarterStory;
