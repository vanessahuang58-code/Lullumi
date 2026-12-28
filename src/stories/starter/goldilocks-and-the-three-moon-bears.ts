import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A walk on the moon!',
  'A little house. Knock, knock!',
  'Too hot! Too cold! Yum!',
  'Too hard! Too soft! CRACK!',
  'Just right. Zzz.',
  'The bears are home!',
  '“My porridge! My chair!”',
  '“Don’t run,” says {name}.',
  '“I am sorry.”',
  'Fix the chair! Stir, stir!',
  'Porridge for all!',
  'Knock, knock. Hello, friend!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Goldilocks go for a walk on the moon, picking star-berries.',
  'They find a little house. Knock, knock! Nobody is home. Goldilocks opens the door. “Let’s peek!”',
  'There are three bowls of porridge. The first is too hot. The next is too cold. The little one is just right. She eats it all up!',
  'There are three chairs. The first is too hard. The next is too soft. The little one is just right. Then CRACK! It breaks!',
  'There are three beds. The first is too lumpy. The next is too squishy. The little one is just right. Goldilocks falls asleep.',
  'The door opens. Home come three moon bears: Papa Bear, Mama Bear and Baby Bear.',
  '“Someone ate my porridge!” cries Baby Bear. “And broke my chair!” Then they hear a snore upstairs.',
  'They go upstairs and find Goldilocks. She wakes up and wants to run away. “Wait,” says {name}. “Let’s say sorry.”',
  'Goldilocks takes a deep breath. “I am sorry I came in without asking. I ate your porridge and broke your chair.”',
  'Saying sorry is good, and fixing things is good too. Everyone helps to glue the chair. Goldilocks makes new star-berry porridge.',
  'They all eat porridge together. It is just right! Baby Bear and Goldilocks are friends now.',
  'Now when Goldilocks visits, she knocks and waits. Baby Bear always opens the door!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a little moon covered in blue pine trees, {name}, Lumi and a girl named Goldilocks go for a walk to pick sweet star-berries.',
  'They find a cottage with a round door. Knock, knock! Nobody answers. Goldilocks pushes the door open. “Let’s peek inside!” “We should ask first,” says {name}.',
  'On the table are three bowls of porridge. The big one is too hot. The middle one is too cold. The little one is just right, and Goldilocks eats it all up!',
  'Next are three chairs. The big one is too hard. The middle one is too soft. The little one is just right. Then, CRACK! It breaks into pieces.',
  'Upstairs are three beds. The big one is too lumpy. The middle one is too squishy. The little one is just right, and Goldilocks falls fast asleep.',
  'Then the round door opens. Home come the three moon bears: Papa Bear, Mama Bear and little Baby Bear, carrying baskets of star-berries.',
  '“Someone ate my porridge, all of it!” cries Baby Bear. “And someone broke my chair!” Then they hear a little snore from upstairs.',
  'Goldilocks wakes up, sees three bears and jumps toward the window to run away. “Wait,” says {name}, gently. “Running away won’t fix it. Let’s say sorry.”',
  'Goldilocks walks up to the bears. “I’m sorry I came in without asking,” she says. “I ate your porridge, and I broke your chair.”',
  'Then everyone helps fix things. {name}, Lumi and Goldilocks glue the little chair together, and Papa Bear holds it steady. Goldilocks stirs a new pot of star-berry porridge.',
  'They all sit down and eat porridge together. Not too hot, not too cold. Just right! By the last spoonful, Baby Bear and Goldilocks are friends.',
  'Now, whenever Goldilocks visits, she knocks and waits. And Baby Bear’s chair has a little sign on it: FIXED WITH LOVE.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a little moon covered in blue pine trees, {name}, Lumi and a curious girl named Goldilocks go for a walk to pick sweet star-berries. Goldilocks always wants to see what is around the next corner.',
  'Deep in the woods they find a cottage with a round door and a chimney shaped like a crescent moon. Knock, knock! Nobody answers. Goldilocks pushes the door open. “Let’s peek inside!” “We should ask first,” says {name}.',
  'On the table are three bowls of porridge. The big one is much too hot. The middle one is much too cold. The little one is just right, and Goldilocks eats every single spoonful!',
  'Next are three chairs by the fire. The big one is too hard. The middle one is too soft. The little one is just right. She wiggles. She jiggles. Then, CRACK! It breaks into pieces.',
  'Upstairs are three beds under a round window full of stars. The big one is too lumpy. The middle one is too squishy. The little one is just right, and Goldilocks falls fast asleep.',
  'Then the round door creaks open. Home come the three moon bears: big Papa Bear, middle-sized Mama Bear and little Baby Bear, carrying baskets full of star-berries.',
  '“Someone has been eating my porridge,” cries Baby Bear, “and they ate it all up! And someone broke my chair!” Then they hear a little snore from upstairs.',
  'Goldilocks wakes up, sees three bears looking at her, and jumps toward the window to run away. “Wait,” says {name}, gently. “Running away won’t fix it. Let’s say sorry together.”',
  'Goldilocks walks up to the bears, her cheeks very pink. “I’m sorry I came into your house without asking,” she says. “I ate your porridge, and I broke your chair.”',
  'Then everyone helps fix things. {name}, Lumi and Goldilocks glue the little chair back together, and Papa Bear holds it steady while it dries. Goldilocks stirs a new pot of star-berry porridge.',
  'They all sit down and eat the porridge together. Not too hot, not too cold. Just right! By the very last spoonful, Baby Bear and Goldilocks are giggling like old friends.',
  'Now, whenever Goldilocks visits, she knocks and waits for someone to open the door. And Baby Bear’s chair has a little painted sign on it: FIXED WITH LOVE.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a little moon covered in blue pine trees, {name}, Lumi and a curious girl named Goldilocks go for a walk to pick sweet star-berries. Goldilocks always wants to see what is around the very next corner.',
  'Deep in the woods they find a cottage with a round door and a chimney shaped like a crescent moon. Knock, knock! Nobody answers. Goldilocks pushes the door open. “Let’s peek inside!” “We really should ask first,” says {name}.',
  'On the table are three bowls of porridge. The big one is much too hot. The middle one is much too cold. The little one is just right, and Goldilocks eats every single spoonful, scrape, scrape!',
  'Next are three chairs by the fire. The big one is too hard. The middle one is too soft. The little one is just right. She wiggles. She jiggles. She bounces. Then, CRACK! It breaks into pieces.',
  'Upstairs are three beds under a round window full of stars. The big one is too lumpy. The middle one is too squishy. The little one is just right, and Goldilocks falls fast asleep.',
  'Then the round door creaks open. Home come the three moon bears: big Papa Bear, middle-sized Mama Bear and little Baby Bear, carrying baskets full of star-berries from the forest.',
  '“Someone has been eating my porridge,” cries Baby Bear, “and they ate it all up! And someone has been sitting in my chair, and they broke it!” Then they hear a little snore from upstairs.',
  'Goldilocks wakes up, sees three bears looking at her, and jumps toward the window to run away. “Wait,” says {name}, gently. “Running away won’t fix anything. Let’s say sorry together.”',
  'Goldilocks walks up to the bears, her cheeks very pink. “I’m sorry I came into your house without asking,” she says. “I ate your porridge, and I broke your chair. I’d like to make it right.”',
  'Then everyone helps fix things. {name}, Lumi and Goldilocks glue the little chair back together, and Papa Bear holds it steady while it dries. Goldilocks stirs a brand-new pot of star-berry porridge.',
  'They all sit down and eat the porridge together. Not too hot, not too cold. Just right! By the very last spoonful, Baby Bear and Goldilocks are giggling together like old friends.',
  'Now, whenever Goldilocks visits, she knocks and waits for someone to open the door. And Baby Bear’s chair has a little painted sign on it: FIXED WITH LOVE BY OUR FRIENDS.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a little moon covered in blue pine trees, {name}, Lumi and a curious girl named Goldilocks go for a walk to pick sweet star-berries. Goldilocks always wants to see what is around the very next corner, and the corner after that.',
  'Deep in the woods they find a cottage with a round door and a chimney shaped like a crescent moon. Knock, knock! Nobody answers. Goldilocks pushes the door open. “Let’s just peek inside!” “We really should ask first,” says {name}.',
  'On the table are three bowls of porridge. The big one is much too hot. The middle one is much too cold. The little one is just right, and before anyone can stop her, Goldilocks eats every single spoonful, scrape, scrape!',
  'Next are three chairs by the fire. The big one is too hard. The middle one is too soft. The little one is just right. She wiggles. She jiggles. She bounces up and down. Then, CRACK! It breaks into pieces.',
  'Upstairs are three beds under a round window full of stars. The big one is too lumpy. The middle one is too squishy. The little one is just right, and Goldilocks falls fast asleep while {name} and Lumi look at each other, worried.',
  'Then the round door creaks open. Home come the three moon bears: big Papa Bear, middle-sized Mama Bear and little Baby Bear, carrying baskets full of star-berries from the forest.',
  '“Someone has been eating my porridge,” cries Baby Bear, “and they ate it all up! And someone has been sitting in my chair, and they broke it into pieces!” Then they hear a little snore from upstairs.',
  'Goldilocks wakes up, sees three bears looking at her, and jumps toward the window to run away. “Wait,” says {name}, gently. “Running away won’t fix anything. Let’s go and say sorry together.”',
  'Goldilocks walks up to the bears, her cheeks very pink. “I’m sorry I came into your house without asking,” she says. “I ate your porridge, and I broke your chair. I’d really like to make it right.”',
  'Then everyone helps fix things. {name}, Lumi and Goldilocks glue the little chair back together, and Papa Bear holds it steady while it dries. Goldilocks stirs a brand-new pot of star-berry porridge, and Mama Bear shows her the secret ingredient: a spoonful of honey.',
  'They all sit down and eat the porridge together. Not too hot, not too cold. Just right! By the very last spoonful, Baby Bear and Goldilocks are giggling together like friends who have known each other forever.',
  'Now, whenever Goldilocks visits, she knocks and waits patiently for someone to open the door. And Baby Bear’s chair has a little painted sign on it: FIXED WITH LOVE BY OUR FRIENDS.',
];

export default {
  id: 'goldilocks-and-the-three-moon-bears',
  title: 'Goldilocks and the Three Moon Bears',
  mood: 'daytime',
  genre: 'fairytales',
  source: {
    tale: 'The Story of the Three Bears',
    origin: 'English folk tale, first printed by Robert Southey, 1837',
  },
  blurb:
    'Too hot, too cold, just right! Goldilocks peeks into the moon bears’ cottage, and {name} helps her do the bravest thing of all when the bears come home.',
  lesson:
    'Ask before you use other people’s things, and when you make a mistake, say sorry and help fix it instead of running away.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: a small moon covered in blue pine trees under a starry sky, a cozy cottage with a round door and a crescent-moon chimney, three bowls of porridge, three chairs by a fire, three beds under a round starry window, three gentle fluffy moon bears in silvery-blue fur, a curious girl with golden curls, baskets of glowing star-berries, warm and friendly. Lumi is a small orange fox with a softly glowing tail.',
  scenes: [
    'The child, Lumi and Goldilocks picking star-berries in a blue pine forest on a little moon.',
    'A cottage with a round door; Goldilocks pushing it open; the child hesitating.',
    'Three bowls of porridge; Goldilocks happily eating from the little one.',
    'Three chairs by the fire; the little one cracking apart.',
    'Three beds under a starry window; Goldilocks asleep; the child and Lumi worried.',
    'The three moon bears coming home with baskets of star-berries.',
    'Baby Bear crying over the empty bowl and broken chair.',
    'Goldilocks at the window about to run; the child gently stopping her.',
    'Goldilocks saying sorry to the three bears, cheeks pink.',
    'Everyone gluing the chair; Papa Bear holding it; Goldilocks stirring porridge.',
    'Everyone eating porridge together at the table, laughing.',
    'Goldilocks knocking at the round door; the chair with a FIXED WITH LOVE sign.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} do while nobody is home: write a friendly note, or wait on the porch?',
      options: [
        {
          icon: '📝',
          label: 'Write a note',
          line: '{name} starts writing a friendly note. But Goldilocks has already gone inside!',
        },
        {
          icon: '🪑',
          label: 'Wait on the porch',
          line: '{name} sits on the porch to wait. But Goldilocks has already gone inside!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help Goldilocks be brave: hold her hand, or take a deep breath together?',
      options: [
        {
          icon: '🤝',
          label: 'Hold her hand',
          line: '{name} holds Goldilocks’s hand tight, and together they walk down the stairs.',
        },
        {
          icon: '🌬️',
          label: 'Deep breath',
          line: '{name} and Goldilocks take a big, deep breath together, and walk down the stairs.',
        },
      ],
    },
  ],
} satisfies StarterStory;
