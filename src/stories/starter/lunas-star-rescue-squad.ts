import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Barnacle naps. Purr.',
  'Splash! Stuck! Mrrow!',
  'Ping! Ping! Luna!',
  '{name}! Maple! Nova!',
  'Shine, team, shine!',
  'Bob, bob, bubble-boat.',
  'Barnacle backs away.',
  'The nap basket!',
  'Sniff, sniff. Home!',
  'Slow pull. Safe!',
  'Shine, team, shine!',
  'Fish fry! Purr.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Barnacle is a cat. He lives in a lighthouse by the sea. He sleeps in an old fish basket all day long.',
  'One day, Barnacle plays on the rocks. Splash! The water comes up all around him. Now he’s stuck on a rock! “Meow!”',
  'Odalys takes care of the lighthouse. She pushes a big button with a star on it. Ping! Ping! That tells Luna and her team to come and help!',
  'Luna the star pup calls her team. {name} has the round bubble-boat. Maple the red panda has the rope. Nova the cat has the light. They’re ready!',
  'They put on their life jackets, so they’ll be safe in the water. “Shine, team, shine!” they shout. They run down to the sea.',
  'They all get in the boat. {name} drives it over the waves. Nova holds up the light so they can see. Bob, bob, bob!',
  'They get to the rock. But Barnacle doesn’t like boats, and he doesn’t like water. He’s too scared to get in!',
  '{name} thinks. What does Barnacle like? “I know! He loves his fish basket! He’ll get in that!”',
  'Maple ties the rope to the basket and swings it over to the rock. Sniff, sniff. It smells like home! Barnacle gets in.',
  'Maple pulls the rope very slowly. The basket comes down into the boat. Barnacle is safe!',
  'They take Barnacle back to the lighthouse. Odalys gives him a big hug. “Shine, team, shine!” everyone shouts.',
  'Then Odalys cooks fish for everyone on the beach. Barnacle eats some, too. Then he gets in his basket and takes a nap.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At Puffin Point there’s a red-striped lighthouse. Barnacle the lighthouse cat naps all day in an old fish basket.',
  'At low tide, Barnacle chases crabs on the rocks. Then splash! The tide rushes in. Barnacle is stuck on Pointy Rock! “Mrrow!” The water is too deep to walk back.',
  'Keeper Odalys presses the big star button. Ping! Ping! Far away, Luna’s ears light up. “Star Rescue Squad, to Puffin Point!”',
  'Roll call! “{name}, bubble-boat?” “Ready!” “Maple, rope?” “Ready!” (Maple the red panda has tied it in nine knots, just in case.) “Nova, lantern?” “Ready!” Every paw and hand goes in the middle.',
  'Life jackets on, buckles clicked. “Shine, team, shine!” The Star Rescue Squad races down the sandy path to the shore.',
  'Bob, bob, bob! {name} steers the round bubble-boat around the rocks. Nova’s lantern lights the way through the sea mist.',
  'But Barnacle doesn’t like boats, or splashes, or the sea. Barnacle backs up to the very top of Pointy Rock. It’s too scary to get in, even with Luna calling.',
  '{name} thinks about Barnacle napping all day. “I know! Barnacle loves that fish basket. It smells like home!”',
  'Maple ties the rope to the basket with three just-in-case knots and swings it gently onto the rock. Sniff, sniff. Barnacle steps inside and curls up.',
  'Slow and steady, Maple pulls the rope. Luna counts, “One, two, three!” The basket lands in the bubble-boat. Safe!',
  'Back on the shore, Keeper Odalys hugs Barnacle tight. Everyone shouts together, “Shine, team, shine!”',
  'Then Keeper Odalys throws a fish fry on the sand. Barnacle gets the first crispy bit, then naps in that basket.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At Puffin Point there’s a tall red-striped lighthouse. Keeper Odalys lives at the top and says good morning to the lamp, and Barnacle the lighthouse cat naps all day in an old fish basket by the door.',
  'At low tide, Barnacle likes to chase little crabs across the rocks. Then splash! The tide rushes back in, quick as anything. Barnacle is stuck on Pointy Rock! “Mrrow!”',
  'Keeper Odalys presses the big star button by the window. Ping! Ping! Far across the bay, Luna’s ears light up. “Star Rescue Squad, to Puffin Point!”',
  'Roll call! “{name}, bubble-boat?” “Ready!” “Maple, rope?” “Ready!” (Maple the red panda has tied it in nine knots, just in case.) “Nova, lantern?” “Ready!” Every paw and every hand goes into the middle of the circle.',
  'Life jackets on, buckles clicked, straps checked twice. “No job too wet! Shine, team, shine!” The Star Rescue Squad races down the sandy path to the shore.',
  'Bob, bob, bob! {name} steers the round bubble-boat carefully around the rocks. Nova holds the lantern high, and its warm light cuts through the sea mist.',
  'But Barnacle doesn’t like boats. Or splashes. Or the sea. Or anything wet at all. Barnacle backs up to the very top of Pointy Rock and won’t come down.',
  '{name} thinks hard about Barnacle, the cat who naps all day. “I know! Barnacle loves that old fish basket. It smells like home. Let’s bring home to Barnacle!”',
  'Maple ties the rope to the basket with three just-in-case knots and swings it gently up onto the rock. Barnacle sniffs it. Sniff, sniff. Then Barnacle steps right inside and curls up tight.',
  'Slow and steady, paw over paw, Maple pulls the rope. Luna counts, “One, two, three!” The knots hold. The basket lands softly in the bubble-boat. Barnacle is safe!',
  'Back on the shore, Keeper Odalys scoops up Barnacle and hugs that cat tight. Then everyone puts a paw or a hand in the middle. “Shine, team, shine!”',
  'That night, Keeper Odalys throws a fish fry on the sand for the whole squad. Barnacle gets the very first crispy bit, then falls asleep, of course, in that basket.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At Puffin Point there’s a tall red-striped lighthouse. Keeper Odalys lives at the very top, polishing the big lamp and wishing it good morning, and Barnacle the lighthouse cat naps all day in an old fish basket by the door.',
  'At low tide, Barnacle likes to chase little green crabs across the rocks. Then splash! The tide rushes back in, quick as anything. Barnacle is stuck on Pointy Rock, with water all around! “Mrrow!”',
  'Keeper Odalys presses the big star button by the window. Ping! Ping! Far across the bay, Luna’s ears light up like two tiny stars. “Star Rescue Squad, to Puffin Point! This is a job for all of us!”',
  'Roll call! “{name}, bubble-boat?” “Ready!” “Maple, rope?” “Ready!” (Maple the red panda has tied it in nine knots, just in case.) “Nova, lantern?” “Ready!” Every paw and every hand goes into the middle of the circle, one on top of another.',
  'Life jackets on, buckles clicked, straps checked twice, because that’s the rule. “No job too wet! Shine, team, shine!” The Star Rescue Squad races down the sandy path to the shore.',
  'Bob, bob, bob! {name} steers the round bubble-boat carefully around the rocks. Nova holds the lantern high, and its warm light cuts through the sea mist like a golden road.',
  'But Barnacle doesn’t like boats. Or splashes. Or the sea. Or anything wet at all, thank you very much. Barnacle backs up to the very top of Pointy Rock, ears flat, and won’t come down.',
  '{name} thinks hard about Barnacle, the cat who naps all day long. “I know! Barnacle loves that old fish basket more than anything. It smells like home. Let’s bring home to Barnacle!”',
  'Maple ties the rope to the basket’s handle with three just-in-case knots and swings it gently up onto the rock. Barnacle sniffs it. Sniff, sniff, sniff. Then Barnacle steps right inside, turns around three times and curls up tight.',
  'Slow and steady, paw over paw, Maple pulls the rope. Luna counts, “One, two, three!” Every knot holds. The basket glides over the water and lands softly in the bubble-boat. Barnacle is safe and dry!',
  'Back on the shore, Keeper Odalys scoops up Barnacle and hugs that cat tight. Then everyone puts a paw or a hand in the middle, one on top of another. “Shine, team, shine!”',
  'That evening, Keeper Odalys throws a fish fry on the sand for the whole squad, with lemon and crunchy chips. Barnacle gets the very first crispy bit, then falls asleep, of course, in that basket.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At Puffin Point there’s a tall red-striped lighthouse. Keeper Odalys lives at the very top, wishing the big lamp good morning as she polishes it, and Barnacle the lighthouse cat naps all day in an old fish basket by the door.',
  'At low tide, Barnacle likes to chase little green crabs across the slippery rocks. Then splash! The tide rushes back in, quick as anything. Barnacle is stuck on Pointy Rock, with cold gray water swirling all around! “Mrrow!”',
  'Keeper Odalys presses the big star button by the window. Ping! Ping! Far across the bay, Luna’s ears light up like two tiny stars. “Star Rescue Squad, to Puffin Point! This is a job for all of us, and it can’t wait!”',
  'Roll call! “{name}, bubble-boat?” “Ready!” “Maple, rope?” “Ready!” (Maple the red panda has tied it in nine knots, just in case.) “Nova, lantern?” “Ready!” Every paw and every hand goes into the middle of the circle, one on top of another, until the pile wobbles.',
  'Life jackets on, buckles clicked, straps checked twice, because that’s the rule, even for heroes. “No job too wet! Shine, team, shine!” The Star Rescue Squad races down the sandy path to the shore.',
  'Bob, bob, bob! {name} steers the round bubble-boat carefully around the barnacled rocks. Nova holds the lantern high, and its warm light cuts through the sea mist like a golden road laid out on the water.',
  'But Barnacle doesn’t like boats. Or splashes. Or the sea. Or anything wet at all, thank you very much. Barnacle backs up to the very top of Pointy Rock, ears flat and tail puffed, and absolutely won’t come down.',
  '{name} thinks hard about Barnacle, the cat who naps all day long and never anywhere else. “I know! Barnacle loves that old fish basket more than anything. It smells like home. If Barnacle can’t come home, let’s bring home to Barnacle!”',
  'Maple ties the rope to the basket’s handle with five just-in-case knots and swings it gently up onto the rock. Barnacle sniffs it. Sniff, sniff, sniff. Then Barnacle steps right inside, turns around three times and curls up tight.',
  'Slow and steady, paw over paw, Maple pulls the rope while Luna counts, “One, two, three!” Every single knot holds. The basket glides over the water like a tiny boat and lands softly in the bubble-boat. Barnacle is safe and completely dry!',
  'Back on the shore, Keeper Odalys scoops up Barnacle and hugs that cat so tight Barnacle squeaks. Then everyone puts a paw or a hand in the middle, one on top of another, and shouts loud enough to reach the stars. “Shine, team, shine!”',
  'That evening, Keeper Odalys throws a fish fry on the sand for the whole squad, with lemon, crunchy chips and the lighthouse beam sweeping overhead. Barnacle gets the very first crispy bit, Maple ties a bow on every napkin, and Barnacle falls fast asleep, of course, in that basket.',
];

export default {
  id: 'lunas-star-rescue-squad',
  title: 'Luna’s Star Rescue Squad',
  mood: 'daytime',
  genre: 'heroes',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes', 'shout-along'],
  blurb:
    'Barnacle the lighthouse cat is stuck on a rock as the tide comes in! Luna calls the Star Rescue Squad, and {name} drives the bubble-boat to the rescue.',
  lesson: 'When someone is scared, bring them something that feels like home.',
  artStyle:
    'Bold, bright, punchy gouache with clean ink outlines, like a lively Saturday-morning picture book: a tall red-and-white striped lighthouse on a green headland, gray-blue rocks with white barnacles, curling teal waves and drifting sea mist, a round see-through bubble-boat with a yellow rim. Luna is a small grey wolf pup with a glowing gold star on her head; Maple is a red panda carrying a coil of very knotty red rope; Nova is a lilac cat holding a brass lantern; everyone wears orange life jackets. Barnacle is a fluffy ginger-and-white cat who looks grumpy in water and blissful in a woven fish basket. Keeper Odalys has a navy sweater and a silver braid. Action lines and speed stripes, but always friendly and safe.',
  scenes: [
    'A red-striped lighthouse; Barnacle the cat asleep in a fish basket by the door.',
    'Barnacle on Pointy Rock with waves swirling all around.',
    'Keeper Odalys pressing a star button; far away, Luna’s ears light up.',
    'Roll call circle: {name}, Maple, Nova and Luna with paws and hands stacked in the middle.',
    'The squad in orange life jackets racing down a sandy path.',
    'The bubble-boat bobbing between rocks; Nova’s lantern lighting the mist.',
    'Barnacle backing up to the top of the rock, ears flat.',
    '{name} pointing at the old fish basket, a big idea on that face.',
    'Maple swinging the basket on a rope onto the rock; Barnacle sniffing it.',
    'The basket gliding into the bubble-boat with Barnacle curled inside.',
    'Keeper Odalys hugging Barnacle on the shore while the squad cheers.',
    'A fish fry on the sand at sunset; Barnacle asleep in the basket.',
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
      ask: 'What should {name} pack in the bubble-boat: a fluffy towel, or a tin of cat treats?',
      options: [
        {
          icon: '🧺',
          label: 'A fluffy towel',
          line: '{name} packs a fluffy towel, just in case.',
        },
        {
          icon: '🐟',
          label: 'Cat treats',
          line: '{name} packs a tin of cat treats, just in case.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} call to Barnacle: a soft whistle, or a gentle “here, kitty”?',
      options: [
        {
          icon: '🎶',
          label: 'A soft whistle',
          line: '{name} whistles softly. Barnacle’s ears turn.',
        },
        {
          icon: '🐱',
          label: '“Here, kitty”',
          line: '“Here, kitty,” {name} calls gently. Barnacle’s ears turn.',
        },
      ],
    },
  ],
} satisfies StarterStory;
