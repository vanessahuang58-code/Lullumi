import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'Socks keep disappearing from {name}’s house. A striped one, a spotty one, one with a little duck on it. But only ever one sock from each pair! Where do they go?',
  '{name} finds a trail of fluffy lint on the floor. It leads all the way to the laundry room, right behind the big, rumbly washing machine.',
  'Behind the machine sits a small, soft monster made entirely of mismatched socks. He has button eyes and a sock on his head like a hat. “Oh!” he squeaks. “I’m Fuzzwick.”',
  '“I’m sorry,” Fuzzwick sniffs. “I’ve been making sock friends, but they can’t talk or play. Everyone else has a pair. I just wanted someone to be a pair with.”',
  '{name} has an idea. “Let’s make sock puppets and put on a show!” They glue on buttons and yarn hair, and soon there’s a sock dragon, a sock queen and a very silly sock potato.',
  'They put on the show for the whole family. Even the cat watches. The sock potato tells a joke, and everyone laughs so hard that Grandpa snorts.',
  'After the show, Fuzzwick gives back every single sock, all folded neatly into pairs. “I don’t need them anymore,” he says shyly. “I have a real friend now.”',
  'Now every Saturday is Silly Sock Day. {name} and Fuzzwick wear socks that don’t match at all, on purpose. Their socks are never a pair, but they always are.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'Socks keep vanishing from {name}’s house. A striped one, a spotty one, one with a tiny duck on the ankle. Strangely, it’s only ever one sock from each pair, so the drawer is full of lonely leftovers. Where could they be going?',
  'One morning, {name} spots a trail of fluffy lint across the floor, like a path of tiny clouds. It winds all the way to the laundry room and disappears right behind the big, rumbly washing machine.',
  'Behind the machine sits a small, soft monster made entirely of mismatched socks, with two button eyes and a sock perched on his head like a hat. “Oh!” he squeaks, hiding behind a duck sock. “I’m Fuzzwick. Please don’t tell the dryer.”',
  '“I’m sorry,” Fuzzwick sniffs. “I’ve been stitching sock friends, but they can’t talk or play tag. Everything else comes in pairs: shoes, mittens, even ears. I just wanted someone to be a pair with.”',
  '{name} has an idea. “Let’s make sock puppets and put on a show!” Together they glue on buttons, yarn hair and felt crowns. Soon there’s a sock dragon, a sock queen and a very silly sock potato named Steve.',
  'They put on the show for the whole family, with a blanket for a curtain. Even the cat watches. When Steve the sock potato tells his joke about a soggy carrot, everyone laughs so hard that Grandpa snorts tea.',
  'After the show, Fuzzwick hands back every single sock, folded neatly into pairs. “I don’t need them anymore,” he says shyly, twisting his sock hat. “I have a real friend now, and a real friend is better than a whole drawer of socks.”',
  'So now every Saturday is Silly Sock Day. {name} and Fuzzwick wear socks that don’t match at all, on purpose: one with stars, one with stripes. Their socks are never a pair, but the two of them always are.',
];

export default {
  id: 'sock-monster-who-wanted-a-pair',
  title: 'The Sock Monster Who Wanted a Pair',
  mood: 'daytime',
  blurb:
    'Why does one sock from every pair go missing? A trail of fluff leads behind the washing machine to Fuzzwick, a shy monster made of odd socks who only wants a friend.',
  lesson:
    'Asking for a friend works better than taking things, and friends can come in any pattern.',
  artStyle:
    'Warm, quirky storybook illustration in colored pencil and soft watercolor on cream paper: a cozy, slightly cluttered family home with patterned wallpaper, wooden floors and a big round-windowed washing machine; Fuzzwick is a small, huggable monster stitched from many mismatched socks (stripes, polka dots, argyle, a little duck pattern) with two shiny button eyes and a sock hat; lots of cheerful patterns in muted mustard, teal, coral and plum; gentle, funny expressions, soft edges, nothing scary.',
  scenes: [
    'A child’s bedroom: an open sock drawer full of single, unmatched socks; the child holds up one striped sock and one spotty sock, puzzled; a duck-patterned sock is half-pulled out of sight around the door.',
    'The child follows a trail of fluffy lint puffs across a wooden floor toward a laundry room, where a big round-windowed washing machine sits in soft light.',
    'Behind the washing machine: Fuzzwick, a small soft monster stitched from mismatched socks, button eyes wide, a sock hat on his head, peeking shyly from behind a duck sock; the child kneels, surprised and smiling.',
    'Fuzzwick sits among a group of floppy, homemade sock dolls that can’t move, looking a little sad; the child sits beside him, listening kindly.',
    'The child and Fuzzwick at a kitchen table covered in buttons, yarn, felt and glue, making sock puppets: a green sock dragon, a sock queen with a felt crown and a lumpy brown sock potato with a big grin.',
    'A puppet show behind a blanket stretched over two chairs; the family laughs on the sofa, Grandpa snorting tea, the cat watching closely; the sock potato puppet tells a joke.',
    'Fuzzwick hands the child a neat stack of folded sock pairs, looking shy and happy, twisting his sock hat.',
    'The child and Fuzzwick sitting side by side on the stairs, both wearing wildly mismatched socks, one with stars and one with stripes, grinning at each other.',
  ],
  text: {
    '2-3': {
      simple: [
        'Where are {name}’s socks?',
        'Follow the fluff!',
        'A sock monster! Hello!',
        'He wants a friend.',
        'Let’s make puppets!',
        'A puppet show! Ha ha!',
        'Here are your socks.',
        '{name} and Fuzzwick. Best friends!',
      ],
      harder: [
        '{name}’s socks keep going missing. Only one of each!',
        '{name} follows a trail of fluff to the washer.',
        'A little monster made of socks! He’s called Fuzzwick.',
        '“I wanted a friend,” says Fuzzwick. “A pair!”',
        '{name} and Fuzzwick make silly sock puppets.',
        'They put on a puppet show. Everyone laughs!',
        'Fuzzwick gives back the socks. All in pairs!',
        'Silly sock day! {name} and Fuzzwick are a pair.',
      ],
      challenging: [
        '{name}’s socks keep going missing. A stripy one. A spotty one. Where are they?',
        '{name} follows a trail of fluff all the way to the washing machine.',
        'Behind it is a little monster made of socks! “I’m Fuzzwick,” he squeaks.',
        '“I took the socks to make friends,” he says. “I just want a pair.”',
        '{name} has an idea. They make sock puppets: a dragon, a queen, a potato!',
        'They put on a puppet show. The potato tells a joke. Everyone laughs!',
        'Fuzzwick gives back all the socks, in pairs. “I have a real friend now.”',
        'Every Saturday is Silly Sock Day. {name} and Fuzzwick are the best pair!',
      ],
    },
    '4-5': {
      simple: [
        'Socks keep going missing from {name}’s house. But it’s always just one sock from each pair! Who is taking them?',
        '{name} sees bits of fluff on the floor. They make a trail! {name} follows it to the laundry room, behind the washing machine.',
        'A little monster is sitting there! He is made of old socks, and his eyes are buttons. “I’m Fuzzwick,” he says in a tiny voice.',
        '“I’m sorry I took your socks,” says Fuzzwick. “Socks come in twos. They always have a friend. I’m just one, and I wanted a friend too. But socks can’t play.”',
        '{name} has an idea. “Put a sock on your hand. Now it can talk!” They make sock puppets: a dragon, a queen and a silly potato!',
        'They put on a puppet show for the family. The potato tells a joke, and everyone laughs.',
        'Fuzzwick gives back all the socks. “I don’t need them now,” he says. “I have a real friend. I have you!”',
        'Now every Saturday is Silly Sock Day. {name} and Fuzzwick wear two socks that don’t match. But {name} and Fuzzwick are a perfect pair!',
      ],
      harder: [
        'Socks keep disappearing from {name}’s house: a striped one, a spotty one, one with a duck. But only one from each pair!',
        '{name} finds a trail of fluffy lint. It leads to the laundry room, right behind the big washing machine. Who could be back there?',
        'Behind it sits a small, soft monster made of mismatched socks, with button eyes. “Oh! I’m Fuzzwick,” he squeaks.',
        '“I’m sorry,” Fuzzwick sniffs. “Socks come in twos, so they always have a friend. I’m just one. I wanted someone to be a pair with, but socks can’t play.”',
        '{name} has an idea. “Put a sock on your hand, and it can talk!” They make sock puppets: a sock dragon, a sock queen and a silly sock potato.',
        'They put on a puppet show for the family. Even the cat watches. The potato tells a joke, and everyone giggles.',
        'Fuzzwick gives back every sock, all folded into pairs. “I don’t need them anymore,” he says. “I have a friend now.”',
        'Now every Saturday is Silly Sock Day. {name} and Fuzzwick wear socks that don’t match. But {name} and Fuzzwick are the perfect pair!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: [
        'Socks keep vanishing from {name}’s house. A striped one, a spotty one, one with a tiny duck on the ankle. Strangely, it’s only ever one sock from each pair, so the drawer is full of lonely leftovers that don’t match anything. Where could they possibly be going?',
        'One morning, {name} spots a trail of fluffy lint across the floor, like a path of tiny clouds. It winds past the kitchen, around the cat’s bowl and into the laundry room, where it disappears right behind the big, rumbly washing machine.',
        'Behind the machine sits a small, soft monster made entirely of mismatched socks, with two shiny button eyes and a sock perched on his head like a hat. “Oh!” he squeaks, ducking behind a duck sock. “I’m Fuzzwick. Please, please don’t tell the dryer.”',
        '“I’m sorry,” Fuzzwick sniffs, wiping his nose on an argyle sleeve. “I’ve been stitching sock friends, but they can’t talk or play tag. Everything else comes in pairs: shoes, mittens, even ears. I just wanted someone to be a pair with.”',
        '{name} has an idea. “Let’s make sock puppets and put on a show!” Together they glue on buttons, yarn hair and felt crowns. Soon there’s a sock dragon, a sock queen and a very silly sock potato named Steve, who has a lot to say.',
        'They put on the show for the whole family, with a blanket hung between two chairs for a curtain. Even the cat watches, tail twitching. When Steve the sock potato tells his joke about a soggy carrot, everyone laughs so hard that Grandpa snorts his tea.',
        'After the show, Fuzzwick hands back every single sock, folded neatly into pairs and stacked in a tower. “I don’t need them anymore,” he says shyly, twisting his sock hat. “I have a real friend now, and a real friend is better than a whole drawer of socks.”',
        'So now every Saturday is Silly Sock Day. {name} and Fuzzwick wear socks that don’t match at all, on purpose: one with stars, one with stripes, and sometimes one with a duck. Their socks are never a pair, but the two of them always are.',
      ],
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: [
        'Socks keep vanishing from {name}’s house. A striped one, a spotty one, one with a tiny duck on the ankle. Mysteriously, it’s only ever one sock from each pair, so the drawer is crowded with lonely leftovers. Where could they possibly be going?',
        'One morning, {name} spots a trail of fluffy lint across the floor, like a path of tiny clouds. It winds past the kitchen, around the cat’s bowl and into the laundry room, where it vanishes behind the big, rumbly washing machine.',
        'Behind the machine sits a small, soft monster stitched entirely from mismatched socks, with two shiny button eyes and a sock perched on his head like a hat. “Oh!” he squeaks, ducking behind a duck sock. “I’m Fuzzwick. Please don’t tell the dryer.”',
        '“I’m sorry,” Fuzzwick sniffs, dabbing his nose with an argyle sleeve. “I’ve been stitching sock friends, but they can’t talk or play tag. Everything else comes in pairs: shoes, mittens, even ears. I only wanted someone to be a pair with.”',
        '{name} has an idea. “Let’s make sock puppets and put on a show!” Together they glue on buttons, yarn hair and felt crowns. Before long there’s a sock dragon, a sock queen and a remarkably silly sock potato named Steve.',
        'They perform for the whole family, with a blanket hung between two chairs for a curtain. Even the cat watches, tail twitching. When Steve the sock potato tells his joke about a soggy carrot, everyone laughs so hard that Grandpa snorts his tea.',
        'After the show, Fuzzwick returns every single sock, folded neatly into pairs and stacked in a wobbly tower. “I don’t need them anymore,” he says shyly, twisting his sock hat. “I have a real friend now, and that’s better than a whole drawer of socks.”',
        'So now every Saturday is Silly Sock Day. {name} and Fuzzwick wear socks that don’t match at all, on purpose: one with stars, one with stripes, occasionally one with a duck. Their socks are never a pair, but the two of them always are.',
      ],
      challenging: [
        'Socks keep vanishing from {name}’s house. A striped one, a spotty one, one with a tiny duck on the ankle. Mysteriously, it’s only ever one sock from each pair, so the drawer is crowded with lonely leftovers that match absolutely nothing. Where could they possibly be going, and who would want just one?',
        'One morning, {name} spots a trail of fluffy lint across the floor, like a path of tiny clouds leading somewhere secret. It winds past the kitchen, around the cat’s bowl and into the laundry room, where it vanishes behind the big, rumbly washing machine that hums like a sleepy hippo.',
        'Behind the machine sits a small, soft monster stitched entirely from mismatched socks, with two shiny button eyes and a sock perched on his head like a floppy hat. “Oh!” he squeaks, ducking behind a duck sock as if that might hide him. “I’m Fuzzwick. Please, please don’t tell the dryer.”',
        '“I’m sorry,” Fuzzwick sniffs, dabbing his nose with an argyle sleeve. “I’ve been stitching sock friends, but they can’t talk, or giggle, or play tag. Everything else in the world comes in pairs: shoes, mittens, even ears. I only wanted someone to be a pair with.”',
        '{name} has an idea. “Let’s make sock puppets and put on a show!” Together they raid the craft box and glue on buttons, yarn hair and felt crowns. Before long there’s a sock dragon, a sock queen and a remarkably silly sock potato named Steve, who insists on being the star.',
        'They perform for the whole family, with a blanket hung between two chairs for a curtain and a flashlight for a spotlight. Even the cat watches, tail twitching. When Steve the sock potato tells his joke about a soggy carrot, everyone laughs so hard that Grandpa snorts his tea.',
        'After the show, Fuzzwick returns every single sock, folded neatly into pairs and stacked in a wobbly tower taller than he is. “I don’t need them anymore,” he says shyly, twisting his sock hat. “I have a real friend now, and that’s better than a whole drawer of socks.”',
        'So now every Saturday is Silly Sock Day. {name} and Fuzzwick wear socks that don’t match at all, on purpose: one with stars, one with stripes, occasionally one with a duck, and once, memorably, one with tiny tacos. Their socks are never a pair, but the two of them always are.',
      ],
    },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'How should {name} peek behind the washing machine: tiptoe in quietly, or knock and say hello?',
      options: [
        {
          icon: '🤫',
          label: 'Tiptoe in',
          line: '{name} tiptoes closer, quiet as a sock on a soft carpet.',
        },
        {
          icon: '✊',
          label: 'Knock and say hello',
          line: '{name} knocks on the washing machine. Knock, knock! “Hello? Anybody there?”',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name}’s puppet do for a bow: a wobbly twirl, or a giant flop?',
      options: [
        {
          icon: '🌀',
          label: 'A wobbly twirl',
          line: '{name}’s puppet does a wobbly twirl and takes a very grand bow.',
        },
        {
          icon: '🫠',
          label: 'A giant flop',
          line: '{name}’s puppet flops over like a noodle, and the cat pounces on it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
