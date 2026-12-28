import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Me! A goat!',
  'Wobble! A real cliff!',
  'Nibble, nibble!',
  'Lion: “Come down!”',
  '{name}: Wait, Mum!',
  'A bib? RRROWL!',
  '“Not MY lunch. YOURS!”',
  '“You come up!”',
  'Picnic! Crunch!',
  'Sandwich down!',
  'Bye-bye, grumpy lion!',
  'Back home!',
  'Nice try, Mum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s raining, so they play pretend. The sofa is a mountain. “Who’s a goat?” asks Mum. “Me!” says {name}. “I’m a LION!” says little Alfie.',
  '{name} climbs up. The cushions get bigger and bigger. Now it’s a real mountain! And there’s a real goat next to {name}.',
  '“I’m Agatha,” says the goat. She’s eating Alfie’s sock! “I’m sorry. I’m so hungry. There are only rocks up here.”',
  '“I’m Mr. Pawsley!” calls a lion. He’s down at the bottom. “There’s so much nice clover down here! Come down, goat!”',
  'Goats eat clover. Lions don’t. “Mum, why does a lion want to help a goat find lunch?” asks {name}. “Good question!” says Mum.',
  '“Look, he has a bib on!” says Alfie. You wear a bib when you’re going to eat. And the lion’s tummy goes RRROWL!',
  '“You don’t want to help me get MY lunch,” says Agatha. “You want ME for YOUR lunch!” The lion’s face turns pink.',
  '“Why don’t YOU come up here?” says Agatha. The lion looks up. His knees shake. “I… I don’t like to go up high,” he says.',
  'Now Agatha is hungry, and so is the lion. What can they do? “We can share our picnic!” says {name}. Agatha eats an apple. Crunch!',
  '{name} ties a sandwich to a string, and lets it down to the lion. He sniffs it. He eats it. “Hmph! It’s very good,” he says.',
  'The lion goes home. “If someone tells you to come down,” says Agatha, “ask who it helps. Does it help you, or does it help them?”',
  'The mountain is a sofa again. “What did we learn?” asks Mum. “Lions wear bibs!” says Alfie.',
  'Then Mum puts a towel on, like a bib. “Come down, little goat! It’s nice down here!” “Nice try, Mum!” says {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s raining. Mum points at the sofa. “That’s Crumbly Crag. Who’s a mountain goat?” “Me!” says {name}. “I’m the LION!” says Alfie. “Rarr!”',
  '{name} climbs up the cushions. They grow, and grow, into a real rocky cliff! And beside {name} stands a real goat.',
  '“I’m Agatha Crumbhorn,” says the goat, nibbling Alfie’s sock. “Sorry. I’m SO hungry. There’s nothing up here but rocks.”',
  '“Hellooo!” calls a lion far below. “I’m Fortescue Pawsley. The clover down here is lovely and green. Come down! Trust me!” “Hey!” says Alfie. “I’M the lion!”',
  '“Clover!” says Agatha, starting down. “Wait,” says {name}. “Mum, why would a lion care about a goat’s lunch?” “Ooh,” says Mum. “Good question.”',
  '“He’s wearing a bib!” says Alfie. “Like me!” And the lion’s tummy goes RRROWL. “That’s the wind,” says the lion quickly.',
  'Agatha stops. “Mr. Pawsley, you’re not thinking about MY lunch,” she says. “You’re thinking about YOURS!” The lion goes a bit pink.',
  '“Why don’t YOU come up?” calls Agatha. “The view is lovely!” The lion looks up. His knees wobble. “I… don’t do up,” he says.',
  'Agatha’s tummy rumbles too. “Hungry goats and hungry lions,” says Mum. “What now?” “Share the picnic!” says {name}. Agatha crunches three apples.',
  '{name} ties a cheese sandwich to the shoelace Agatha nibbled and lowers it down. The lion sniffs it. “Hmph. This is actually delicious.”',
  'Off he stomps, napkin flapping. Agatha waves. “When someone says come down,” she says, “always ask who it’s good for.”',
  'The cliff shrinks back into cushions. “So what did we learn, goats?” asks Mum. “Ask who the advice helps,” says {name}. “And lions wear bibs,” says Alfie.',
  'Mum tucks a tea towel under her chin. “Hellooo! The carpet is SO soft down here! Come down!” “Nice try, Mum!” Then her tummy rumbles. Teatime!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a rainy Saturday. Mum points at the back of the sofa. “That’s Crumbly Crag. Who wants to be a mountain goat?” “Me!” says {name}. “I’m the LION!” says little Alfie. “Rarr!”',
  '{name} climbs up the cushions, very carefully. And they grow, and grow, until they are a real rocky cliff, with Mum and Alfie on the ledge too! And beside {name} stands a real goat.',
  '“I’m Agatha Crumbhorn,” says the goat, with daisies plaited in her beard. She nibbles Alfie’s sock. Then Mum’s map. “Sorry. I’m SO hungry. There’s nothing up here but rocks.”',
  '“Hellooo up there!” calls a lion far below, with his mane combed into a neat swoop. “I’m Fortescue Pawsley. The clover down here is so green and soft. Come down! Trust me!” “Hey!” says Alfie. “I’M the lion!”',
  '“Clover!” says Agatha, and she starts to trot down. “Wait,” says {name}. “Mum, why would a lion care about a goat’s lunch?” “Ooh,” says Mum. “Good question. What do you think?”',
  '{name} looks closely. “He’s got a napkin tucked under his chin!” “A bib!” says Alfie. “Like mine!” And the lion’s tummy goes RRROWL. “That’s just the wind,” says the lion quickly.',
  'Agatha stops right where she is. “Mr. Pawsley,” she says, “is that a napkin?” “It’s a summer scarf.” RRROWL. “Hmm. You’re not thinking about MY lunch. You’re thinking about YOURS!”',
  '“Why don’t YOU come up here instead?” calls Agatha. “The view is lovely! Trust me!” The lion looks up. His knees go wibbly-wobbly. “I… don’t really do up,” he says. “He’s scared of heights!” whispers Mum.',
  'Then Agatha’s tummy rumbles too. “Hungry goats AND hungry lions,” says Mum. “What do we do now?” “Share the picnic!” says {name}, opening the backpack. Agatha crunches three apples instead of Alfie’s other sock.',
  '{name} ties a cheese sandwich to the end of the shoelace Agatha nibbled, and lowers it down, down, down. The lion sniffs it. He takes a bite. “Hmph,” he says. “This is actually delicious.”',
  'Off he stomps across the meadow, napkin flapping. Agatha waves her hoof. “Remember,” she says, “when someone tells you to come down, always ask who it’s really good for.”',
  'The cliff shrinks back into squashy cushions. “So what did we learn, mountain goats?” asks Mum. “If somebody’s advice helps THEM, think twice,” says {name}. “And lions wear bibs,” says Alfie.',
  'Mum tucks a tea towel under her chin like a napkin. “Hellooo! The carpet is SO soft down here! Come down, trust me!” “Nice try, Mum!” say {name} and Alfie. Then Mum’s tummy rumbles. Teatime!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a rainy Saturday, and everybody is bored. Mum points at the back of the sofa. “That’s Crumbly Crag. Who wants to be a mountain goat?” “Me!” says {name}. “I’m the LION!” says little Alfie. “Rarr!”',
  '{name} climbs up the cushions, very carefully. And they grow, and grow, and grow, until they are a real rocky cliff, with Mum and Alfie on the ledge too! And beside {name} stands a real goat.',
  '“I’m Agatha Crumbhorn,” says the goat, who has daisies plaited into her beard. She nibbles Alfie’s sock. Then the corner of Mum’s map. “Sorry. I’m SO hungry. There’s nothing up here but rocks and more rocks.”',
  '“Hellooo up there!” calls a lion far below, with his mane combed into a neat, shiny swoop. “I’m Fortescue Pawsley. The clover down here is so green and soft. Come on down! Trust me!” “Hey!” says Alfie. “I’M the lion!”',
  '“Ooh, clover!” says Agatha, and she starts to trot down. “Wait,” says {name}. “Mum, why would a lion care what a goat has for lunch?” “Ooh,” says Mum. “Good question. What do you think?”',
  '{name} looks very closely. “He’s got a napkin tucked under his chin!” “A bib!” says Alfie. “Just like mine!” And the lion’s tummy goes RRROWL. “That’s just the wind,” says the lion, very quickly.',
  'Agatha stops right where she is. “Mr. Pawsley,” she says, “is that a napkin?” “It’s a… summer scarf.” RRROWL. “Hmm,” says Agatha. “You’re not thinking about MY lunch at all. You’re thinking about YOURS!”',
  '“Why don’t YOU come up here instead?” calls Agatha sweetly. “The view is lovely! Trust me!” The lion looks up. His knees go wibbly-wobbly. “I… don’t really do up,” he says. “He’s scared of heights!” whispers Mum.',
  'Then Agatha’s tummy rumbles too. “Hungry goats AND hungry lions,” says Mum. “What do we do now?” “Share the picnic!” says {name}, opening the backpack. Agatha crunches three apples instead of Alfie’s other sock. Alfie is very relieved.',
  '{name} ties a cheese sandwich to the end of the shoelace Agatha nibbled, and lowers it down, down, down. The lion sniffs it suspiciously. He takes one bite. “Hmph,” he says. “This is actually delicious.”',
  'Off he stomps across the meadow, napkin flapping, still grumbling. Agatha waves her hoof. “Remember,” she says, “when somebody tells you to come down, always ask who it’s really good for. You, or them?”',
  'The cliff shrinks back into squashy cushions. “So what did we learn today, mountain goats?” asks Mum. “If somebody’s advice helps THEM, think twice,” says {name}. “And lions wear bibs,” says Alfie, very seriously.',
  'Mum tucks a tea towel under her chin like a napkin. “Hellooo! The carpet is SO soft down here! Come down, trust me!” “Nice try, Mum!” say {name} and Alfie together. Then Mum’s tummy rumbles. Teatime!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a rainy Saturday, and everybody is bored of everything. Mum points at the back of the sofa. “That’s Crumbly Crag. Who wants to be a mountain goat?” “Me!” says {name}. “I’m the LION!” says little Alfie, flapping his bib. “Rarr!”',
  '{name} climbs up the cushions, very carefully, the way real goats do. And the cushions grow, and grow, and grow, until they are a real rocky cliff, with Mum and Alfie on the ledge too! And beside {name} stands a real goat.',
  '“I’m Agatha Crumbhorn,” says the goat, who has daisies plaited into her long beard. She nibbles Alfie’s sock. Then the corner of Mum’s map. “Sorry, sorry. I’m SO hungry. There’s nothing up here but rocks, and more rocks, and one very old moss.”',
  '“Hellooo up there!” calls a lion far below, with his mane combed into a neat, shiny swoop. “I’m Fortescue Pawsley. The clover down here is so green and so soft. Come on down! Trust me!” “Hey!” says Alfie, outraged. “I’M the lion!”',
  '“Ooh, clover!” says Agatha, and she starts to trot down the rocks. “Wait,” says {name}. “Mum, why would a lion care what a goat has for lunch?” “Ooh,” says Mum, raising her eyebrows. “Good question. What do you think?”',
  '{name} looks very closely at the lion. “He’s got a napkin tucked under his chin!” “A bib!” says Alfie. “Just like mine!” And right then, the lion’s tummy goes RRROWL. “That’s just the wind,” says the lion, very quickly.',
  'Agatha stops right where she is, one hoof in the air. “Mr. Pawsley,” she says, “is that a napkin?” “It’s a… summer scarf.” RRROWL. “Hmm,” says Agatha. “You’re not thinking about MY lunch at all. You’re thinking about YOURS!”',
  '“Why don’t YOU come up here instead?” calls Agatha sweetly. “The view is lovely! Trust me!” The lion looks up, and up. His knees go wibbly-wobbly. “I… don’t really do up,” he says. “He’s scared of heights!” whispers Mum.',
  'Then Agatha’s tummy rumbles too. “Hungry goats AND hungry lions,” says Mum. “What do we do now, team?” “Share the picnic!” says {name}, opening the backpack. Agatha crunches three apples instead of Alfie’s other sock. Alfie is very relieved.',
  '{name} ties a cheese sandwich to the end of the shoelace Agatha nibbled, and lowers it down, down, down the cliff. The lion sniffs it suspiciously. He takes one tiny bite. “Hmph,” he says. “This is actually, annoyingly delicious.”',
  'Off he stomps across the meadow, napkin flapping, still grumbling about goats. Agatha waves her hoof. “Remember,” she says, “when somebody tells you to come down, always ask who it’s really good for. You, or them?”',
  'The cliff shrinks back into squashy sofa cushions. “So what did we learn today, mountain goats?” asks Mum. “If somebody’s advice mostly helps THEM, think twice,” says {name}. “And lions wear bibs,” says Alfie, very seriously.',
  'Mum tucks a tea towel under her chin like a napkin. “Hellooo! The carpet is SO soft down here! Come down, trust me!” “Nice try, Mum!” say {name} and Alfie together. Then Mum’s tummy rumbles, very loudly. Everybody laughs. Teatime!',
];

export default {
  id: 'mum-alfie-and-the-lion-in-a-napkin',
  title: 'Mum, Alfie and the Lion in a Napkin',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments', 'grumpy-heart'],
  source: { tale: 'The Lion and the Goat on the Cliff', origin: 'Aesopic tradition' },
  blurb:
    'A rainy-day game of mountain goats turns the sofa into a real cliff, with a goat who nibbles socks and a lion far below who swears the clover is lovely. So why is he wearing a napkin? {name} asks the right question, and little Alfie is furious that somebody else is being the lion.',
  lesson: 'When someone gives you advice, ask who it is really good for: you, or them?',
  artStyle:
    'Bright, cosy crayon and soft pastel with chunky wax texture, switching between a warm living room (striped sofa, rain on the window, a squashy cushion pile) and a sunny cliff that is clearly still made of cushions at the edges, with patterned fabric rocks, a tassel or two, and a green clover meadow far below. The child wears a tea-towel pretend goat-ears headband and a small backpack. Mum has curly hair in a scrunchie, a big cardigan and an eyebrow-raising smile. Little Alfie is about three, in a dribble bib with a lion face on it and one sock (Agatha ate the other). Agatha Crumbhorn is a scruffy cream mountain goat with curly horns, kind yellow eyes, a long beard plaited with daisies, and something half-nibbled in her mouth on most pages. Fortescue Pawsley is a big golden lion with his mane combed into a neat shiny swoop, a white checked napkin tucked under his chin, rumble lines around his tummy, and very wobbly knees whenever he looks up. Palette: sofa stripes of mustard and teal, sunny sky blue, clover green, lion gold, rainy grey outside.',
  scenes: [
    'The living room on a rainy day: Mum pointing at the sofa back, the child in tea-towel goat ears, little Alfie roaring in his lion bib.',
    'The cushions growing into a real cliff with fabric patterns on the rocks; Mum and Alfie on the ledge; a real goat beside the child.',
    'Agatha the goat nibbling Alfie’s sock and the corner of Mum’s map, looking apologetic.',
    'Far below in a green clover meadow: the lion with a combed swoop of mane and a napkin under his chin, waving; Alfie furious at the top.',
    'Agatha trotting down; the child holding up a hand, asking Mum; Mum’s eyebrows raised.',
    'Close-up of the lion: the napkin, the rumble lines around his tummy, a fake innocent smile; Alfie pointing at his own bib.',
    'Agatha frozen mid-step, one hoof up, staring at the napkin; the lion blushing.',
    'Agatha calling down sweetly; the lion looking up with wobbly knees, clutching a daisy.',
    'Picnic on the ledge: the child opening the backpack, Agatha crunching apples, Alfie hugging his last sock.',
    'A cheese sandwich lowered down the cliff on a nibbled shoelace; the lion sniffing it suspiciously.',
    'The lion stomping off across the meadow, napkin flapping, chewing; Agatha waving her hoof.',
    'Back in the living room: cushions squashy again, everyone flopped on the sofa; a daisy left on a cushion.',
    'Mum with a tea towel tucked under her chin, calling the children down; the children laughing on the sofa; Dad’s hand with a teapot at the door.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} give hungry Agatha instead of Alfie’s sock: a carrot, or a cracker?',
      options: [
        {
          icon: '🥕',
          label: 'A carrot',
          line: '{name} gives Agatha a carrot. Crunch! But she’s still hungry.',
        },
        {
          icon: '🍘',
          label: 'A cracker',
          line: '{name} gives Agatha a cracker. Crunch! But she’s still hungry.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} call to the lion: “Bye, Mr. Pawsley!” or “Bring your own picnic!”?',
      options: [
        {
          icon: '👋',
          label: 'Bye, Mr. Pawsley!',
          line: '“Bye, Mr. Pawsley!” calls {name}.',
        },
        {
          icon: '🧺',
          label: 'Bring a picnic!',
          line: '“Bring your own picnic next time!” calls {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
