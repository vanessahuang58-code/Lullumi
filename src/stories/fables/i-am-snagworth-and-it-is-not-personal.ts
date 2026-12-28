import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Snagworth. Snag!',
  'Esmé the bat.',
  'Pelham the gull. Hwonk!',
  'And my coats.',
  'One boat? Pfft.',
  'Wobble… GLUG!',
  'All gone.',
  'Esmé hides.',
  'Pelham looks.',
  'I grab. Snag!',
  'Snag, {name}! Berries?',
  'Not cross!',
  'Three baskets.',
  'Thank you!',
  'Snag! Hello, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Snagworth. I’m a bush with thorns. I grab socks. Snag! I grab coats too. Do you want to know why?',
  'It starts with my friend Esmé. She’s a bat. She writes everything upside down!',
  'This is my friend Pelham. He’s a seagull. He loves shiny things. Hwonk!',
  'We all wanted to go and sell things. Esmé had lots of pennies. Pelham had his shiny things. And I knitted fifteen coats!',
  'We put it all in one little boat. “Just one boat?” asked {name} from the jetty. We didn’t listen.',
  'Wobble, wobble… GLUG! It was too heavy. The boat tipped over! We all got out. We were safe, but so wet.',
  'But the pennies went down in the sea. The shiny things did too. And so did my coats. They’re all gone!',
  'Esmé borrowed the pennies from a squirrel. Now she can’t pay them back! So she hides all day.',
  'Pelham looks at the sea all day long. He’s looking for his shiny things.',
  'And I grab every coat that goes by. Snag! Is it mine? No. I just want to find my coats.',
  'Snag! Now I got {name}’s sock. “You lost your coats,” says {name}. “But look what you have now!” I have berries!',
  '{name} goes to see the squirrel. She isn’t mad at Esmé at all! She loves berries. “You can pay me with those!” she says.',
  'So we have a new plan. We put my berries in three baskets. Never all in one boat again!',
  'Esmé picks the berries at night. Pelham flies the baskets to the squirrel. Now we’ve paid her back!',
  'I still grab things. Snag! I got your sock, {name}! That’s because I like you. It means hello!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am a bramble. My name is Snagworth. I grab things: socks, sleeves, scarves. Snag! It’s not personal.',
  'Why do I grab? Long story. It starts with Esmé, a fruit bat. She writes all her lists upside down.',
  'And Pelham, a seagull. He polishes brass and hums like a foghorn. Hwonk! He always wants one more shiny thing.',
  'Esmé borrowed a jar of pennies. Pelham brought his brass. I brought fifteen coats I knitted with my thorns!',
  'We packed it all in one little boat. Esmé’s list said HEAVY THINGS ON TOP. “One boat?” asked {name}. Pfft.',
  'Wobble, wobble, wobble… GLUG! The boat tipped over. Pelham carried me to shore in my pot. Everyone was safe, and soggy.',
  'But the pennies sank. The brass sank. My fifteen coats sank. All gone, under Gullstone Bay.',
  'Now Esmé hides in a cave all day, so the squirrel can’t ask for her pennies. That’s why bats come out at night.',
  'Pelham stares at the waves all day, looking for his brass. That’s why seagulls stare at the sea.',
  'And me? I grab every coat that goes past. Snag! Is it mine? No. Snag! Mine? No. It’s not personal.',
  'Then I snagged {name}’s sock. “What are you looking for?” asked {name}. “And what have you got now?” Me? Thorns. And… berries.',
  '{name} found Mrs. Hazelpenny the squirrel. She wasn’t cross at all! “I just want blackberries,” she said. “Lots.”',
  'So we made a new plan. Three baskets. Three paths. Never everything in one boat again.',
  'Esmé picks berries at dusk. Pelham flies the baskets. I grow them. Mrs. Hazelpenny is paid back in jam.',
  'I still snag things. I’m a bramble. Snag! I caught {name}’s sock. That one was on purpose. It means hello.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am a bramble. My name is Snagworth, and I live on Gullstone Point. I grab things: socks, sleeves, scarves, the odd picnic blanket. Snag! It’s not personal.',
  'Why do I grab? It’s a long story. It starts with my friend Esmé, a fruit bat. She hangs upside down all day, so she writes all her lists upside down too.',
  'Then there’s Pelham, a seagull. He polishes brass and hums like a foghorn. Hwonk! He always wants one more shiny thing: a bell, a doorknob, a kettle.',
  'We started a shop together. Esmé borrowed a jar of pennies from Mrs. Hazelpenny the squirrel. Pelham brought his brass. I brought every coat I ever knitted. Thorns make excellent needles. Fifteen coats!',
  'We packed it all into one little boat. Esmé’s list said HEAVY THINGS ON TOP. Pelham added one more bell. “Is that all in ONE boat?” asked {name}. We said, “Pfft.”',
  'Wobble, wobble, wobble… GLUG! The boat tipped right over. Pelham flew me to shore in my flowerpot, and Esmé flapped. Everyone was safe. Everyone was very, very soggy.',
  'But the pennies sank. The brass sank. My fifteen coats sank, and my one odd sock. All of it gone, down to the bottom of Gullstone Bay. Glug.',
  'Now Esmé hides in a dark cave all day, so Mrs. Hazelpenny can’t find her and ask for her pennies. That is why bats only come out at night. Probably.',
  'Pelham stands on a rock all day, staring at the waves, looking for his brass. Sometimes he dives. That is why seagulls stare at the sea.',
  'And me? I grab every coat that goes past, to see if it’s one of mine. Snag! Is it mine? No. Snag! Mine? No. It’s not personal. It’s just sad.',
  'Then I snagged {name}’s sock. “What are you looking for?” asked {name}. I told the whole story. Then {name} asked, “But what have you got now?” Me? Thorns. And… blackberries.',
  '{name} went to find Mrs. Hazelpenny. Guess what? She wasn’t cross at all! “I’ve been looking for Esmé for weeks,” she said. “Just pay me back in blackberries. I love them.”',
  'So we made a new plan, and {name} helped. Three baskets, three paths, three friends. We would never put everything in one boat again.',
  'Esmé picks the berries at dusk, with a list the right way up. Pelham flies the baskets to market. I grow the berries. Mrs. Hazelpenny is paid back in blackberry jam.',
  'I still snag things. I’m a bramble. Snag! I caught {name}’s sock again. “That one,” I said, “was on purpose. It means hello.” It’s a little bit personal.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am a bramble. My name is Snagworth, and I live on windy Gullstone Point. I grab things: socks, sleeves, scarves, the odd picnic blanket. Snag! Don’t take it personally. It’s not personal.',
  'Why do I grab? It’s a long story. It starts with my friend Esmé, a fruit bat. She hangs upside down all day, so she writes all her lists upside down too. She says they make sense.',
  'Then there’s Pelham, a seagull with a very shiny beak. He polishes brass and hums like a foghorn. Hwonk! He always wants just one more shiny thing: a bell, a doorknob, a kettle.',
  'We started a shop together. Esmé borrowed a jar of moon-pennies from Mrs. Hazelpenny the squirrel. Pelham brought his brass. I brought every coat I ever knitted. Thorns make excellent needles. Fifteen coats, and a cardigan!',
  'We packed it all into one little boat. Esmé’s list said HEAVY THINGS ON TOP. Pelham added one more bell, then one more kettle. “Is that all in ONE boat?” asked {name}. We said, “Pfft.”',
  'Wobble, wobble, wobble… GLUG! The top-heavy boat tipped right over. Pelham flew me to shore in my flowerpot, and Esmé flapped behind. Everyone was safe. Everyone was extremely soggy.',
  'But the pennies sank. The brass sank. My fifteen coats and the cardigan sank, and my one odd sock. All of it gone, down to the bottom of Gullstone Bay. Glug, glug, glug.',
  'Now Esmé hides in a dark cave all day, so Mrs. Hazelpenny can’t find her and ask for her pennies. That is why bats only come out at night. Probably. I’m a bramble, not a scientist.',
  'Pelham stands on a rock all day, staring at the waves, looking for his brass. Sometimes he dives in, just in case. That is why seagulls stare at the sea. Hwonk.',
  'And me? I grab every coat that goes past, to see if it’s one of mine. Snag! Is it mine? No. Snag! Is it mine? No. It’s not personal. It’s just a bit sad.',
  'Then I snagged {name}’s sock. “What are you looking for?” asked {name}, and I told the whole story. Then {name} asked, “But what have you got now?” Me? Thorns. And… oh. Blackberries. I’d never noticed.',
  '{name} went to find Mrs. Hazelpenny. And guess what? She wasn’t cross at all! “I’ve been looking for Esmé for weeks,” she said. “Just pay me back in blackberries. I love them.”',
  'So we made a new plan, and {name} helped. Three baskets, three paths, three friends. If one basket spills, there are two more. We would never put everything in one boat again.',
  'Esmé picks the berries at dusk, with a list the right way up. Pelham flies the baskets to market. I grow the berries, fat and shiny. Mrs. Hazelpenny is paid back in blackberry jam.',
  'I still snag things. I’m a bramble. Snag! I caught {name}’s sock again. “That one,” I said, “was on purpose. It means hello.” All right. It’s a little bit personal.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am a bramble. My name is Snagworth, and I live on windy Gullstone Point, by the path to the sea. I grab things: socks, sleeves, scarves, the odd picnic blanket. Snag! Don’t take it personally. It’s not personal.',
  'Why do I grab? It’s a long story. It starts with my friend Esmé, a fruit bat. She hangs upside down all day, so she writes all her lists upside down too. She insists they make perfect sense.',
  'Then there’s Pelham, a seagull with a very shiny beak. He polishes brass until he can see his own eyebrows, and he hums like a foghorn. Hwonk! He always wants just one more shiny thing: a bell, a doorknob, a kettle.',
  'We started a shop together. Esmé borrowed a jar of moon-pennies from Mrs. Hazelpenny the squirrel. Pelham brought his brass. I brought every coat I ever knitted, because thorns make excellent needles. Fifteen coats, a cardigan, and one odd sock.',
  'We packed it all into one little boat. Esmé’s upside-down list said HEAVY THINGS ON TOP. Pelham added one more bell, then one more kettle. “Is that all in ONE boat?” asked {name}, from the jetty. We all said, “Pfft.”',
  'Wobble, wobble, wobble… GLUG! The top-heavy boat tipped right over in the middle of the bay. Pelham flew me to shore in my flowerpot, and Esmé flapped behind. Everyone was safe. Everyone was extremely, dripping soggy.',
  'But the pennies sank. The brass sank. My fifteen coats and the cardigan sank, and even my one odd sock. All of it gone, down to the bottom of Gullstone Bay, where the crabs are probably wearing it. Glug, glug, glug.',
  'Now Esmé hides in a dark cave all day, so Mrs. Hazelpenny can’t find her and ask for her pennies back. That is why bats only come out at night. Probably. I’m a bramble, not a scientist.',
  'Pelham stands on a rock all day, staring at the waves, looking for his brass. Sometimes he dives in, just in case, and comes up with seaweed. That is why seagulls stare at the sea. Hwonk.',
  'And me? I grab every coat that goes past, to see if it’s one of mine. Snag! Is it mine? No. Snag! Is it mine? No. Snag! Definitely not, that’s a goat. It’s not personal. It’s just a bit sad.',
  'Then I snagged {name}’s sock. “What are you looking for?” asked {name}, and I told the whole story. Then {name} asked, “But what have you got now?” Me? Thorns, mostly. And… oh. Blackberries. Hundreds. I’d never even noticed.',
  '{name} went off to find Mrs. Hazelpenny. And guess what? She wasn’t cross at all! “I’ve been looking for Esmé for weeks, to tell her not to worry,” she said. “Just pay me back in blackberries. I adore them.”',
  'So we made a new plan, and {name} helped. Three baskets, three paths, three friends. If one basket spills, there are still two more. We would never, ever put everything we had in one boat again.',
  'Esmé picks the berries at dusk, with her list the right way up for once. Pelham flies the baskets to market and polishes the biggest berry until it shines. I grow them, fat and juicy. Mrs. Hazelpenny is paid back in jam.',
  'I still snag things. I’m a bramble, after all. Snag! I caught {name}’s sock again. “That one,” I said, “was on purpose. It means hello, and thank you.” All right. It’s a little bit personal.',
];

export default {
  id: 'i-am-snagworth-and-it-is-not-personal',
  title: 'I Am Snagworth, and It’s Not Personal (Snag!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'grumpy-heart', 'oops-to-wow'],
  source: { tale: 'The Bat, the Bramble and the Seagull', origin: 'Aesopic tradition' },
  blurb:
    'Ever wondered why brambles grab your socks? Snagworth will tell you, grumpily. It involves a bat who writes her lists upside down, a seagull who always wants one more kettle, and one very small, very full boat. {name} asks the question that turns the whole bush around.',
  lesson:
    'Don’t put everything you have in one boat, and don’t spend forever looking for what’s lost. Look at what you have now.',
  artStyle:
    'Breezy seaside picture-book art in risograph-style prints with chunky grain and slightly offset colors: a windy headland called Gullstone Point with a winding sandy path, a little wooden jetty, a blue bay with a big pale moon rising over the Moon Market on the far shore. Palette of sea teal, blackberry purple, rope tan and coral, with lots of white sky. Snagworth is a scruffy, sprawling bramble bush who knits with his own thorns, with a grumpy face made of knots in his main stem, two curling thorny branches he uses like arms, a scrap of red wool always caught on one thorn, and (from page 11) clusters of fat, shiny blackberries; when he travels he sits in a chipped terracotta flowerpot. Esmé is a small, round, chestnut-brown fruit bat with big dark eyes, a notebook and a stubby pencil, usually upside down, her lists written upside down. Pelham Scuttlebeak is a big white-and-grey seagull with a gleaming yellow beak, a polishing cloth tucked under one wing and a small brass bell on a ribbon round his neck. Mrs. Hazelpenny is a plump red squirrel in a green shawl with a jar of moon-pennies. The child wears bright striped socks that keep getting snagged.',
  scenes: [
    'Snagworth the grumpy bramble on Gullstone Point, a striped sock caught on one thorn, a red scrap of wool on another; the sea behind.',
    'Esmé the fruit bat hanging upside down from a branch, writing a list upside down in her notebook.',
    'Pelham the seagull on a post, polishing a brass doorknob, a kettle and a bell piled around him, a foghorn “HWONK” above his beak.',
    'The three friends with their goods: a jar of moon-pennies, a heap of brass, and fifteen coats and a cardigan in a heap; a hand-painted shop sign.',
    'The little boat piled ridiculously high with brass on top, coats below; Snagworth in his flowerpot at the front; the child on the jetty pointing.',
    'Mid-bay: the top-heavy boat tipping over; Pelham flying Snagworth’s flowerpot to shore; Esmé flapping; everyone dripping.',
    'Underwater: pennies, kettles and coats drifting down; a puzzled crab trying on the cardigan.',
    'Esmé peeking out of a dark cave in the daytime, hiding; Mrs. Hazelpenny the squirrel walking past with her jar.',
    'Pelham on a rock staring at the waves, then popping up from a dive with seaweed on his head.',
    'Snagworth grabbing at everything that passes: a coat, a scarf, a surprised goat.',
    'The child’s striped sock snagged; the child kneeling and pointing at fat blackberries Snagworth has never noticed.',
    'The child finding Mrs. Hazelpenny, who is smiling and holding out an empty bowl.',
    'Three baskets on three different paths; the child drawing the plan in the sand.',
    'Dusk: Esmé picking berries right side up, Pelham flying baskets over the bay, Mrs. Hazelpenny with a jar of blackberry jam.',
    'Snagworth snagging the child’s sock once more, with a sheepish little smile; everyone laughing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'What should {name} shout from the jetty: “Take more boats!” or “Heavy things at the bottom!”?',
      options: [
        {
          icon: '⛵',
          label: 'Take more boats!',
          line: '“Take more boats!” shouted {name}. We didn’t listen.',
        },
        {
          icon: '⚓',
          label: 'Heavy things down!',
          line: '“Heavy things at the bottom!” shouted {name}. We didn’t listen.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} do with Snagworth’s blackberries: taste one, or count them?',
      options: [
        {
          icon: '🫐',
          label: 'Taste one',
          line: '{name} tasted one. “Delicious!”',
        },
        {
          icon: '🔢',
          label: 'Count them',
          line: '{name} counted them. “Three hundred and one!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
