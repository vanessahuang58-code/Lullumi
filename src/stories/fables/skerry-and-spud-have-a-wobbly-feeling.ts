import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pudding first! {name} waves.',
  'Snow! Rumble! Jingle!',
  'Bye, hens. Gobble!',
  'Bye, goats. Gobble!',
  'Bye, oxen! Gasp!',
  'Wibbly-wee…',
  'Tiptoe, tiptoe…',
  '{name} says, “Sing!”',
  '“We’re worried!”',
  'Sniff… one, two, three.',
  'Shovel, shovel!',
  'Hello, everybody!',
  'Wait… now! Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Farmer Gordy never waits for anything. He ate all of his winter food in one week! {name} watches with the farm dogs, Skerry and Spud.',
  'Then it snows and snows. Now Gordy can’t go out to get food. Rumble! Here comes Mrs Kettlewell. She has food on her sled.',
  '“I’ll give you a pie for your hens,” she says. Gordy gives her the hens! Gobble! The dogs feel worried. They sing, “Wibbly-wee! One, two, three.”',
  'The next day, he’s hungry again. So he gives her the goats for a cake. Gobble! The dogs feel more worried. “Wibbly-wee! One, two, three.”',
  'The next day, he gives her the two oxen! They’re his big, strong helpers. All he gets is one dessert. Gobble!',
  '“The oxen helped him so much, and he gave them away,” whispers Skerry. “We’re next!” They sing their song, but not the end.',
  'The dogs are so scared that they pack their little bags. They walk to the door on their toes. Shh! Creak…',
  '{name} sees them. “Wait! Your song has one more part. It says to tell someone kind!”',
  'So the dogs tell him. “Farmer Gordy, you gave away the hens, the goats and the oxen. We’re worried that we’re next.”',
  'Gordy stops eating. He looks at the barn. It’s empty! “Oh no,” he says. “I didn’t stop to think.”',
  'He goes to Mrs Kettlewell. “I’ll clean the snow off your road all winter,” he says. “Can I please have them all back?” “Yes!”',
  'Now they’re all home! The dogs help him dig the snow. The hens, the goats and the oxen are so happy.',
  'Mrs Kettlewell brings them a hot pie. Gordy wants to eat it right now! This time he waits for it to cool. Then everyone gets some.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Farmer Gordy Snapperton never waits. He eats pudding first. He ate the whole winter larder in one week. {name}, Skerry and Spud watch.',
  'Then moon-snow falls for seven sleeps. Gordy is snowed in. RUMBLE goes his tummy. Jingle! Up slides Mrs Kettlewell’s Swap-Sledge.',
  '“A pie for your hens?” Gordy swaps at once. Gobble! Skerry’s ears go flat. “When I’m worried, wibbly-wee, sniff the air: one, two, three.”',
  'Next day, RUMBLE. Gordy swaps the goats for a cake. Gobble! Spud chases his tail. “When I’m worried, wibbly-wee, sniff the air: one, two, three.”',
  'Next day, RUMBLE. Gordy swaps Tump and Tussock, the oxen who pull his plough and his cart! Gobble goes a trifle. The dogs gasp.',
  '“If he swaps the oxen who help him most,” whispers Skerry, “he’ll swap us next.” They sing their song, but skip the last line.',
  'Skerry and Spud pack two tiny bundles. They tiptoe to the door. Creak…',
  '{name} spots them. “Wait! Your song has a last line. Then I say it, loud and clear, to someone kind who’s standing near!”',
  'So the dogs say it. “Farmer Gordy, you swapped the hens, the goats and even the oxen. We’re worried you’ll swap us next.”',
  'Gordy stops chewing. He looks at the empty barn. His ears go red. Then he sniffs the air: one, two, three. “I never wait to think.”',
  'Gordy stomps out to Mrs Kettlewell. “I’ll shovel your lane all winter if I can swap them back.” “Deal!” Home they all come.',
  'The snow stops. Gordy shovels and shovels. The dogs help. The hens cluck, the goats bleat, the oxen moo hooray!',
  'Mrs Kettlewell brings a thank-you pie. Gordy wants to gobble it, but he sniffs: one, two, three… and waits for it to cool. Then everyone shares!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Farmer Gordy Snapperton never waits for anything. He eats pudding before dinner. He opens presents in November. He ate the whole winter larder in one week. {name}, Skerry and Spud watch Gordy lick the last jar.',
  'Then moon-snow falls on Two-Moon Farm for seven sleeps, and Gordy is snowed in. RUMBLE goes his tummy. Jingle-jingle! Up slides Mrs Kettlewell’s Swap-Sledge, piled high with pies.',
  '“A pie for your hens?” asks Mrs Kettlewell. Gordy swaps at once. Gobble! Big grey Skerry’s ears go flat. “When I’m worried, wibbly-wee,” she sings softly, “I sniff the air: one, two, three.”',
  'Next day, RUMBLE. Gordy swaps the goats for a cherry cake. Gobble! Little Spud chases his tail round and round. “When I’m worried, wibbly-wee,” he sings, “I sniff the air: one, two, three.”',
  'Next day, RUMBLE. Gordy swaps Tump and Tussock, the oxen who pull his plough and his cart and work harder than anyone! Gobble goes a wobbly trifle. The dogs gasp.',
  '“If he swaps the oxen, who help him most,” whispers Skerry, “then he’ll swap us next.” They sing, “When I’m worried, wibbly-wee, sniff the air: one, two, three…” but they skip the last line.',
  'That night, Skerry and Spud pack two tiny bundles: one bone, one ball. They tiptoe across the kitchen towards the door. Creeeak…',
  '{name} spots them. “Wait! Your song has a last line! Then I say it, loud and clear, to someone kind who’s standing near.” Skerry and Spud look at each other.',
  'So the dogs take a big breath and say it. “Farmer Gordy, you swapped the hens, the goats and even the oxen who help you most. We’re worried you’ll swap us next.”',
  'Gordy stops chewing. He looks out at the empty barn. His ears go as red as the cherry cake. Then he sniffs the air: one, two, three. “I never wait to think,” he says quietly. “I’m sorry.”',
  'Gordy stomps out into the snow to Mrs Kettlewell. “I’ll shovel your whole lane all winter, if I can swap them back.” “Deal!” she laughs. Home they all come on the sledge.',
  'The snow stops falling. Gordy shovels and shovels, and Skerry and Spud dig beside him. The hens cluck, the goats bleat, and Tump and Tussock moo the loudest hooray on the farm.',
  'Mrs Kettlewell brings a thank-you pie. Gordy’s fingers twitch. But he sniffs: one, two, three… and waits for it to cool. “When I’m hungry, rumbly-ree, I can wait,” he sings. Then everyone shares!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Farmer Gordy Snapperton never waits for anything. He eats pudding before dinner. He opens his birthday presents in November. He even ate the whole winter larder in one week. {name}, Skerry and Spud watch Gordy lick the very last jar.',
  'Then moon-snow falls on Two-Moon Farm for seven whole sleeps, and Gordy is snowed in. RUMBLE goes his empty tummy. Jingle-jingle! Up slides Mrs Kettlewell’s Swap-Sledge, piled high with steaming pies.',
  '“A pie for your hens?” asks Mrs Kettlewell. Gordy swaps at once, without a single think. Gobble! Big grey Skerry’s ears go flat. “When I’m worried, wibbly-wee,” she sings softly, “I sniff the air: one, two, three.”',
  'Next day, RUMBLE. Gordy swaps the goats for a cherry cake. Gobble! Little Spud chases his own tail round and round the kitchen. “When I’m worried, wibbly-wee,” he sings, “I sniff the air: one, two, three.”',
  'Next day, RUMBLE. Gordy swaps Tump and Tussock, the oxen who pull his plough and his cart and work harder than anybody! Gobble goes a wobbly trifle. The dogs gasp so hard they hiccup.',
  '“If he swaps the oxen, who help him most,” whispers Skerry, “then he’ll certainly swap us next.” They sing, “When I’m worried, wibbly-wee, sniff the air: one, two, three…” but they skip the very last line.',
  'That night, Skerry and Spud pack two tiny bundles: one bone and one chewed-up ball. They tiptoe across the dark kitchen, past the snoring farmer, towards the back door. Creeeeak…',
  '{name} spots them. “Wait! Your song has a last line, remember? Then I say it, loud and clear, to someone kind who’s standing near.” Skerry and Spud look at each other. Then at the farmer.',
  'So the dogs wake Gordy, take a big breath and say it. “Farmer Gordy, you swapped the hens, the goats and even the oxen who help you most. We’re worried you’ll swap us next.”',
  'Gordy stops chewing. He looks out at the empty, quiet barn. His ears go as red as the cherry cake. Then he sniffs the air: one, two, three. “I never wait to think,” he says quietly. “I’m so sorry.”',
  'Gordy stomps out into the deep snow to Mrs Kettlewell’s hut. “I’ll shovel your whole lane all winter, if I can swap them back.” “Deal!” she laughs. Home they all come, riding on the sledge.',
  'At last the snow stops falling. Gordy shovels and shovels, and Skerry and Spud dig beside him, snow flying. The hens cluck, the goats bleat, and Tump and Tussock moo the loudest hooray Two-Moon Farm has ever heard.',
  'Mrs Kettlewell brings a thank-you pie. Gordy’s fingers twitch. But he sniffs: one, two, three… and waits for it to cool. “When I’m hungry, rumbly-ree, I can wait,” he sings. Then everyone shares, dogs first!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Farmer Gordy Snapperton never waits for anything. He eats pudding before dinner. He opens his birthday presents in November. He even ate the whole winter larder in one single week, “to save time.” {name}, Skerry and Spud watch Gordy lick the very last jar of plum jam.',
  'Then moon-snow falls on Two-Moon Farm for seven whole sleeps, piling up past the windows, and Gordy is snowed in. RUMBLE goes his empty tummy. Jingle-jingle! Up slides Mrs Kettlewell’s Swap-Sledge, pulled by her own big shaggy hooves and piled high with steaming pies.',
  '“A pie for your hens?” asks Mrs Kettlewell. Gordy swaps at once, without a single think. Gobble! Big grey Skerry’s ears go flat against her head, the way they do when she frets. “When I’m worried, wibbly-wee,” she sings softly, “I sniff the air: one, two, three.”',
  'Next day, RUMBLE. Gordy swaps the goats for a cherry cake. Gobble! Little Spud chases his own scruffy tail round and round the kitchen, which is how Spud frets. “When I’m worried, wibbly-wee,” he sings, a bit dizzy, “I sniff the air: one, two, three.”',
  'Next day, RUMBLE. Gordy swaps Tump and Tussock, the two great oxen who pull his plough and his cart and work harder than anybody on the farm! Gobble goes a wobbly trifle, in four spoonfuls. The dogs gasp so hard they both hiccup.',
  '“If he swaps the oxen, who help him most of all,” whispers Skerry, “then he’ll certainly swap us next.” They sing their song, “When I’m worried, wibbly-wee, sniff the air: one, two, three…” but they skip the very last line, because the last line is the scary one.',
  'That night, Skerry and Spud pack two tiny bundles tied with string: one bone and one chewed-up ball. They tiptoe across the dark kitchen, past the farmer snoring in his armchair with trifle on his chin, towards the back door. Creeeeak…',
  '{name} spots them. “Wait! Your song has a last line, remember? Then I say it, loud and clear, to someone kind who’s standing near.” Skerry and Spud look at each other. Then, slowly, at the farmer, who is grumpy and hasty, but not unkind.',
  'So the dogs wake Gordy, take a big breath and say it, loud and clear. “Farmer Gordy, you swapped the hens, the goats and even the oxen, who help you most. We’re worried that you’ll swap us next.” Spud adds, “And we would miss you.”',
  'Gordy stops chewing. He looks out at the empty, quiet barn, where nobody clucks or bleats or moos. His ears go as red as the cherry cake. Then he sniffs the air: one, two, three. “I never wait to think,” he says quietly. “I’m so sorry.”',
  'Gordy stomps out into the deep snow to Mrs Kettlewell’s hut, with the dogs bounding beside him. “I’ll shovel your whole lane all winter, if I can swap them back.” “Deal!” she laughs. Home they all come, riding on the jingling sledge, hens on the oxen’s backs.',
  'At last the moon-snow stops falling. Gordy shovels and shovels, and Skerry and Spud dig beside him, snow flying out between their legs. The hens cluck, the goats bleat, and Tump and Tussock moo the loudest hooray that Two-Moon Farm has ever heard.',
  'Mrs Kettlewell brings a thank-you pie. Gordy’s fingers twitch towards it. But he sniffs the air: one, two, three… and waits for it to cool. “When I’m hungry, rumbly-ree, I can wait,” he sings, very proudly. Then everyone shares, with the two biggest slices for the dogs.',
];

export default {
  id: 'skerry-and-spud-have-a-wobbly-feeling',
  title: 'Skerry and Spud Have a Wobbly Feeling (Sniff, One, Two, Three)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'grumpy-heart'],
  source: { tale: 'The Farmer and His Dogs', origin: 'Aesopic tradition' },
  blurb:
    'Farmer Gordy never waits, so he ate the winter larder in a week. Now he’s snowed in and swapping the hens for pie, the goats for cake and the oxen for trifle. His dogs have a wobbly feeling about who’s next, and {name} reminds them of the last line of their song.',
  lesson:
    'Watch how someone treats the friends who help them most, and if it worries you, say so to someone kind.',
  artStyle:
    'Chunky gouache with crayon texture, like a cosy winter print, in snow white, berry red, mustard yellow and deep blue, with two pale moons always in the sky. Two-Moon Farm is a round red farmhouse with a steep snowy roof, a big wooden barn and a kitchen with a long table and a crooked stove. Farmer Gordy Snapperton is a round, red-cheeked man with bushy orange eyebrows, a patched green jumper and a spoon always in his hand, usually with crumbs on his chin. Skerry is a big, shaggy grey dog whose ears go flat when she worries. Spud is a tiny scruffy brown-and-white pup who spins after his own tail when he worries. Mrs Kettlewell is a cheerful musk ox with a red bobble on each horn, pulling a jingly sledge of pies. Tump and Tussock are two huge gentle cream oxen. When the dogs sing, little wobbly lines and three sniffs appear around them.',
  scenes: [
    'A warm farm kitchen; Gordy eating pudding first and licking the last jam jar; empty larder shelves; the child and two dogs watching.',
    'Snow piled to the windows under two moons; Gordy holding his rumbling tummy; a jingly sledge of pies pulled by a musk ox arriving.',
    'Gordy handing over the hens for a pie and gobbling it; Skerry’s ears flat; wobbly lines and three sniffs around her.',
    'Goats being led onto the sledge; Gordy eating cherry cake; Spud spinning after his tail, singing.',
    'Two huge oxen sadly climbing onto the sledge; Gordy with a wobbly trifle; both dogs gasping and hiccupping.',
    'Skerry and Spud whispering by the stove; the empty barn through the window.',
    'Night; the dogs tiptoeing past the snoring farmer with tiny bundles on sticks; the back door creaking.',
    'The child stopping the dogs at the door, pointing to a song sheet with the last line glowing.',
    'The dogs standing bravely in front of Gordy in his armchair, speaking up.',
    'Gordy looking out at the empty barn, ears bright red, sniffing the air.',
    'Gordy trudging through deep snow with the dogs; the musk ox laughing; the animals riding home on the sledge.',
    'Gordy and the dogs shovelling, snow flying; hens, goats and oxen cheering in the barn.',
    'Everyone round the kitchen table; Gordy waiting with folded hands as a pie cools; then slices shared, the biggest for the dogs.',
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
      ask: 'What should {name} say to hungry Farmer Gordy: “Wait a bit!” or “Not the hens!”?',
      options: [
        {
          icon: '✋',
          label: 'Wait a bit!',
          line: '“Wait a bit!” says {name}. But Gordy never waits.',
        },
        {
          icon: '🐔',
          label: 'Not the hens!',
          line: '“Not the hens!” says {name}. But Gordy never waits.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help the dogs feel brave: hold their paws, or sing the song with them?',
      options: [
        {
          icon: '🐾',
          label: 'Hold their paws',
          line: '{name} holds their paws tight.',
        },
        {
          icon: '🎵',
          label: 'Sing it together',
          line: '{name} sings the song with them, all the way to the end.',
        },
      ],
    },
  ],
} satisfies StarterStory;
