import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Carrot time!',
  'A giant carrot!',
  'Pull, {name}!',
  'Pull, Lumi!',
  'Rumble!',
  'Everyone pull!',
  'Heave!',
  'One more pull!',
  'Wait! A window!',
  'Moles live here!',
  'A new home!',
  'Cake, cake, cake!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dream wants to make carrot cake. She goes to her garden to get carrots.',
  'One carrot has leaves as tall as a tree! It must be a giant carrot!',
  'Dream pulls. {name} pulls too. The carrot is stuck!',
  'Lumi helps them pull. Heave, ho! It’s still stuck!',
  'The ground shakes. Worms pop up. “What’s all that noise?” they ask.',
  'Grandpa comes to help. The cow and the ducks help too!',
  'They all pull on a rope. Heave! The garden shed falls over!',
  'Everyone gets ready for one more BIG pull.',
  'Wait! {name} sees something in the dirt. The carrot has a tiny window!',
  'A mole looks out. “Please stop! We live in this carrot!” It’s a house!',
  'So the friends dig a new home for the moles.',
  'Now they can eat the giant carrot. They make a giant carrot cake! Yum!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dream is making carrot cake. She goes to pull carrots from her garden.',
  'But one carrot has leaves as tall as a tree! “That’s a big one,” says Dream.',
  'Dream pulls. {name} pulls Dream. Heave! The carrot doesn’t move at all.',
  'Lumi pulls {name}, who pulls Dream. Heave, ho! Still stuck!',
  'The ground rumbles. Worms pop up, grumbling, “Who’s making all that noise?”',
  'Grandpa comes, then the cow, the goat, the ducks and the whole school class!',
  'They tie on a rope. HEAVE! The garden shed tips over. The carrot wiggles!',
  'Everyone gets ready for the biggest pull ever. The ground starts to crack!',
  'Then {name} sees a tiny round window in the dirt, with a curtain!',
  'A mole peeks out. “Please stop! This carrot is our house!”',
  'So everyone digs the moles a cozy new home, lined with carrot leaves.',
  'Then they share the biggest carrot cake ever. Dream eats it for a whole month!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dream is making carrot cake for the village picnic. She hops into her vegetable garden with {name} and Lumi the fox to pull up some carrots.',
  'But one carrot top is enormous. Its feathery leaves are as tall as a tree, and they wave in the breeze. “Ooh,” says Dream. “That’s a big one!”',
  'Dream grabs the leaves and pulls. Nothing. {name} grabs Dream and pulls. Heave! The carrot doesn’t move even a tiny bit.',
  'Lumi grabs {name}, who grabs Dream, who grabs the carrot. Heave, ho! Heave, ho! Their feet slide in the dirt. Still stuck!',
  'The ground starts to rumble. Worms pop up out of the soil, looking very grumpy. “Who is making all that noise?” they grumble.',
  'They call for help. Grandpa comes. Then the cow, the goat, three ducks, the baker, and a whole school class on a field trip!',
  'They tie a long rope to the carrot and line up. “One, two, three, HEAVE!” The garden shed tips over. The carrot wiggles. Everyone cheers.',
  '“One more!” shouts Grandpa. Everyone takes a deep breath for the biggest pull in the history of pulling. The ground begins to crack.',
  'Then {name} spots something at the bottom of the carrot. A tiny round window in the dirt, with a little checked curtain. The curtain twitches.',
  'A small mole in tiny glasses peeks out. “Please stop pulling!” she squeaks. “My whole family lives inside this carrot. It’s our house!”',
  'So everyone puts down the rope and picks up spades. Together they dig the mole family a cozy new burrow, lined with soft carrot leaves, with a front door and everything.',
  'Then they pull the carrot out gently, and make the biggest carrot cake the village has ever seen. The moles get the first slice. Dream is still eating it a month later.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dream is making carrot cake for the village picnic, her famous recipe. She hops into her vegetable garden with {name} and Lumi the fox, carrying a basket, to pull up some carrots.',
  'But one carrot top is enormous. Its feathery green leaves are as tall as a tree, and they wave gently in the breeze. “Ooh,” says Dream, her eyes shining. “That’s a big one. That’s enough for ten cakes!”',
  'Dream grabs the leaves and pulls with all her might. Nothing. {name} grabs Dream around the middle and pulls too. Heave! The carrot doesn’t move even a tiny bit.',
  'Lumi grabs {name}, who grabs Dream, who grabs the carrot. Heave, ho! Heave, ho! Their feet slide and skid in the dirt. Still stuck, as if the carrot is holding on.',
  'The ground starts to rumble and shake. Worms pop up out of the soil, looking very grumpy, with their hands on their hips. “Who is making all that noise?” they grumble.',
  'They call for help. Grandpa comes. Then the cow, the goat, three ducks, the baker with flour on his nose, and a whole school class who happen to be on a field trip!',
  'They tie a long rope to the carrot and line up in a row. “One, two, three, HEAVE!” The garden shed tips over with a crash. The carrot wiggles. Everyone cheers.',
  '“One more time!” shouts Grandpa. Everyone takes a deep breath for the biggest pull in the whole history of pulling. The ground begins to crack like a cookie.',
  'Then {name} spots something at the bottom of the carrot, just peeking out of the soil. A tiny round window, with a little red-and-white checked curtain. The curtain twitches.',
  'A small mole in tiny round glasses peeks out. “Please stop pulling!” she squeaks. “My whole family lives inside this carrot. It’s our house, and the teacups are falling off the shelves!”',
  'So everyone puts down the rope and picks up spades and trowels. Together they dig the mole family a cozy new burrow, lined with soft carrot leaves, with a round front door and a little garden of its own.',
  'Then they pull the carrot out gently, and make the biggest carrot cake the village has ever seen. The moles get the very first slice. And Dream is still eating carrot cake a whole month later.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dream is making carrot cake for the village picnic, her famous recipe with cinnamon and cream-cheese frosting. She hops into her vegetable garden with {name} and Lumi the fox, carrying a wicker basket, to pull up some nice crunchy carrots.',
  'But one carrot top is enormous. Its feathery green leaves are as tall as a tree, and they wave gently in the breeze like giant ferns. “Ooh,” says Dream, her eyes shining. “That’s a big one. That’s enough for ten cakes, maybe twenty!”',
  'Dream grabs the leaves and pulls with all her might, ears straining. Nothing. {name} grabs Dream around the middle and pulls too. Heave! The carrot doesn’t move even the tiniest bit.',
  'Lumi grabs {name}, who grabs Dream, who grabs the carrot. Heave, ho! Heave, ho! Their feet slide and skid in the soft brown dirt. Still stuck, almost as if the carrot is holding on from underneath.',
  'The ground starts to rumble and shake. Worms pop up out of the soil, looking extremely grumpy, with their hands on their hips, if worms had hips. “Who is making all that racket?” they grumble.',
  'They call for help. Grandpa comes, rolling up his sleeves. Then the cow, the goat, three ducks in a row, the baker with flour on his nose, and a whole school class who happen to be passing by on a field trip!',
  'They tie a long, thick rope to the carrot and line up in a row that stretches right out of the garden gate. “One, two, three, HEAVE!” The garden shed tips over with a crash. The carrot wiggles. Everyone cheers.',
  '“One more time!” shouts Grandpa, wiping his forehead. Everyone takes a deep breath for the biggest pull in the whole history of pulling. The ground begins to crack like a cookie, and the worms dive for cover.',
  'Then {name} spots something at the bottom of the carrot, just peeking out of the soil, that nobody else has noticed. A tiny round window, with a little red-and-white checked curtain. And the curtain twitches.',
  'A small mole in tiny round glasses peeks out, looking very flustered. “Please stop pulling!” she squeaks. “My whole family lives inside this carrot. It’s our house, and all the teacups are falling off the shelves!”',
  'So everyone puts down the rope and picks up spades and trowels instead. Together they dig the mole family a cozy new burrow, lined with soft carrot leaves, with a round front door, a tiny doormat and a little garden of its own.',
  'Then they pull the carrot out gently, and make the biggest carrot cake the village has ever seen, as big as a trampoline. The moles get the very first slice. And Dream is still happily eating carrot cake a whole month later.',
];

export default {
  id: 'giant-carrot-tug-of-war',
  title: 'The Giant Carrot Tug-of-War',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Dream wants carrots for her famous carrot cake, but one carrot won’t come out of the ground. You pull, Lumi pulls, then Grandpa, a cow, three ducks and a whole school class pull too!',
  lesson:
    'Before you pull harder, stop and look: someone else might have a very good reason for holding on.',
  artStyle:
    'Earthy, fever-dream comic picture-book art with exaggerated scale and dramatic cross-section views: a vegetable garden with one impossibly tall feathery carrot top like a tree, a long chain of pullers (the child, Lumi, Dream, Grandpa, a cow, a goat, three ducks, a floury baker and a school class) on a rope, grumpy worms popping out of the soil, a toppling garden shed, cracking ground, a tiny round window with a checked curtain at the bottom of the carrot and a mole in round glasses, a cutaway cozy mole home inside the carrot, a giant carrot cake as big as a trampoline. Rich soil browns, carrot oranges and leafy greens. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny, warm and clear.',
  scenes: [
    'Dream’s vegetable garden: Dream with a basket, the child and Lumi the orange fox.',
    'An enormous feathery carrot top as tall as a tree; Dream’s eyes shining.',
    'Dream pulling the carrot and the child pulling Dream; nothing moving.',
    'Lumi, the child and Dream in a chain, feet skidding in the dirt.',
    'The ground rumbling; grumpy worms popping out of the soil.',
    'Grandpa, a cow, a goat, three ducks, the baker and a school class arriving to help.',
    'A long line pulling a rope; the garden shed tipping over; the carrot wiggling.',
    'Everyone taking a deep breath for one last pull; the ground cracking.',
    'The child spotting a tiny round window with a checked curtain at the carrot’s base.',
    'A mole in tiny round glasses peeking out; a cutaway of her family’s home inside the carrot.',
    'Everyone digging the mole family a cozy new burrow with a round front door.',
    'A giant carrot cake party; the moles getting the first slice; Dream with a big plate.',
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
      ask: 'Who should {name} line up behind first: Grandpa, or the big brown cow?',
      options: [
        {
          icon: '👴',
          label: 'Grandpa',
          line: 'Grandpa rolls up his sleeves and says, “Leave it to me!”',
        },
        {
          icon: '🐄',
          label: 'The big brown cow',
          line: 'The cow moos, “Moo-ve over!” and gets in line.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} make for the moles’ new home: a welcome sign, or a tiny doormat?',
      options: [
        {
          icon: '🪧',
          label: 'A welcome sign',
          line: '{name} paints a sign that says WELCOME HOME. The moles hang it over their door.',
        },
        {
          icon: '🧶',
          label: 'A tiny doormat',
          line: '{name} weaves a tiny doormat from grass. The smallest mole wipes its feet on it ten times.',
        },
      ],
    },
  ],
} satisfies StarterStory;
