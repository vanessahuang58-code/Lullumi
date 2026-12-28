import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Moo? One missing!',
  'Clip-Clop Crew, go!',
  'Pie for the finder!',
  'Sniff, sniff! ACHOO!',
  'I wish I could see!',
  'GRRRUMBLE! A bear!',
  'I wish I couldn’t!',
  '{name}: “Shh! Sleeping!”',
  'Calf-sitter! Phew!',
  'Pie… and turnips?',
  'Promise kept! Yum!',
  'Think first! Clip-clop!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Farmer Odo is a hippo. He counts his baby cows. One, two… Oh no! Moonpie is gone!',
  'The Clip-Clop Crew will find her! Wendle the dog can sniff. Ingrid the owl can see far. {name} has the map.',
  'Odo thinks someone took Moonpie. “If you find out who did it,” he shouts, “I’ll give you my best pie!”',
  'Wendle sniffs the ground. He finds little cow prints. He finds BIG paw prints too! They go up Rumble Hill, to a cave.',
  'It’s a long way up. Odo puffs and puffs. “I just want to see who took her!” he says. “I’d give anything!”',
  'They look in the cave. GRRRUMBLE! There’s a GIANT bear in there! And Moonpie is with her!',
  'Now Odo is scared. “I want to go home!” he shouts. “I’ll give all my turnips to get home!” “SHHH!” says the bear.',
  '{name} looks closely. The bear is hugging Moonpie. “Shh!” says {name}. “Moonpie is asleep!”',
  'The bear’s name is Big Ma. She didn’t take Moonpie! Moonpie got lost in the fog, and Big Ma kept her warm.',
  '“I found her,” says Big Ma. “So I want the pie. And you said you’d give away your turnips too!” Gulp!',
  'Odo did say it. So he gives her the pie and the turnips. Big Ma shares the pie with everybody!',
  'Now Odo has a new rule. “Think first, and then promise!” Clip-clop, don’t stop! No calf is too small!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Up on Cloudtop Pastures, Farmer Odo Mudgeberry, a hippo in muddy dungarees, counts his calves. One, two, three… Moonpie the spotty calf is missing!',
  '“Clip-Clop Crew, roll call!” Wendle the beagle, Sniffer! Ingrid the owl, Lookout! {name}, Map Reader! “Clip-clop, don’t stop, no calf too small!”',
  'Odo gets excited and shouts through his turnip megaphone, “I’ll give my famous rhubarb pie to whoever finds the calf-napper!”',
  'Wendle sniffs. ACHOO! Little hoofprints… and some very big paw prints. Ingrid spots a cave at the top of Rumble Hill.',
  'Odo huffs and puffs up the hill. “I wish I could just SEE who took Moonpie! I’d give anything!”',
  'They peek into the cave. GRRRUMBLE! There sits the biggest bear in the world, Big Ma Hufflebrow. And Moonpie is with her!',
  'Odo shakes. “I wish I HADN’T seen! I’ll give my whole cart of turnips just to get home!” “SHHH!” says the bear.',
  '{name} notices something. The bear’s paw is curled gently round Moonpie. “Shh, everyone. Moonpie is asleep!”',
  'Big Ma nods. She found Moonpie lost and crying in the fog, and kept her warm all night. “Very noisy calf. Snores.”',
  'Then Big Ma looks at Odo. “I found the calf. So… the pie. And you promised turnips too.” Odo gulps. Two promises!',
  'Odo keeps both promises. Big Ma loves turnips! She shares the pie with the whole crew. Moonpie wakes and hugs her.',
  'Now Odo’s megaphone says THINK FIRST, PROMISE SECOND. And every Tuesday, Moonpie visits Big Ma. Clip-clop, don’t stop!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High on Cloudtop Pastures, where the clouds hang low enough to nibble, Farmer Odo Mudgeberry counts his calves. Odo is a hippo in muddy dungarees. One, two, three… Moonpie the spotty calf is missing!',
  '“Clip-Clop Crew, roll call!” Wendle the beagle, Sniffer, with his funnel sniff-scope! Ingrid the owl, Lookout, with her periscope! {name}, Map Reader, with a tea-towel map! “Clip-clop, don’t stop, no calf too small!”',
  'Odo has one funny habit. When he gets excited, he makes enormous promises. “I’ll give my famous rhubarb pie to whoever finds the calf-napper!” he booms through his turnip-shaped megaphone.',
  'Wendle sniffs the grass. Sniff, sniff… ACHOO! “Little hoofprints! And… very big paw prints!” Ingrid peers through her periscope. “There’s a cave at the top of Rumble Hill!”',
  'Odo huffs and puffs up the hill, getting more and more excited. “I wish I could just SEE who took Moonpie! I’d give anything to see them!”',
  'They peek into the cave. GRRRUMBLE! There sits the biggest bear in the world, Big Ma Hufflebrow, with eyebrows like two hedges. And curled up against her tummy is Moonpie!',
  'Odo’s knees knock. “I wish I HADN’T seen! I’ll give my whole cart of turnips just to get home safe!” The bear frowns her hedgy frown. “SHHHHH!”',
  '{name} notices something small. The bear’s huge paw is curled gently round Moonpie, like a blanket. “Shh, everyone. That’s not a grumpy face. Moonpie is asleep!”',
  'Big Ma nods. She found Moonpie lost and crying in the fog, and kept her warm all night. “Very noisy calf,” she grumbles. “Snores like a tuba.” Phew! No calf-napper, just a calf-sitter!',
  'Then Big Ma looks at Odo. “I found your calf. So… the pie. And you also promised a whole cart of turnips.” Odo gulps. Two big promises, and both came true!',
  'Odo keeps both promises. It turns out Big Ma loves turnips! And she cuts the rhubarb pie into slices for the whole crew. Moonpie wakes up and snuggles her furry chin.',
  'Back home, Odo paints new words on his megaphone: THINK FIRST, PROMISE SECOND. And every Tuesday, Moonpie visits Big Ma for turnips. “Clip-clop, don’t stop, no calf too small!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High on Cloudtop Pastures, where the clouds hang low enough to nibble, Farmer Odo Mudgeberry counts his calves every morning. Odo is a big hippo in muddy blue dungarees. One, two, three… oh no! Moonpie the spotty calf is missing!',
  '“Clip-Clop Crew, roll call!” Wendle the beagle, Sniffer, with his funnel sniff-scope! Ingrid the owl, Lookout, with her fold-out periscope! {name}, Map Reader, with a map drawn on a tea towel! “Clip-clop, don’t stop, no calf too small!”',
  'Now, Odo has one funny habit. Whenever he gets excited, he makes enormous promises. “I’ll give my famous rhubarb pie to whoever finds the calf-napper!” he booms through his megaphone, which is shaped like a giant turnip.',
  'Wendle sniffs the grass. Sniff, sniff… ACHOO! New smells always make him sneeze. “Little hoofprints! And… very, very big paw prints!” Ingrid peers through her periscope. “There’s a cave at the top of Rumble Hill!”',
  'Odo huffs and puffs up the hill, getting more and more excited with every step. “I wish I could just SEE who took Moonpie! I’d give anything at all to see them!”',
  'They peek into the dark cave. GRRRUMBLE! There sits the biggest bear in the whole world, Big Ma Hufflebrow, with eyebrows like two hedges and a necklace of pinecones. And curled up against her tummy is Moonpie!',
  'Odo’s knees knock together. “I wish I HADN’T seen! I’ll give my whole cart of turnips just to get home safe!” The bear frowns her hedgy frown and puts a claw to her lips. “SHHHHH!”',
  '{name} notices something small. The bear’s huge paw is curled gently round Moonpie, like a fuzzy blanket. “Shh, everyone. That’s not a grumpy face. That’s a shushing face. Moonpie is asleep!”',
  'Big Ma nods slowly. She found Moonpie lost and crying in the fog, and kept the little calf warm all night. “Very noisy calf,” she grumbles. “Snores like a tuba.” Phew! No calf-napper, just a calf-sitter!',
  'Then Big Ma turns to Odo. “I found your calf. So… I believe there was a pie. And you also promised a whole cart of turnips.” Odo gulps. Two enormous promises, and both of them came true!',
  'Odo keeps both promises, though his tummy is sad about the pie. It turns out Big Ma loves turnips! And she cuts the rhubarb pie into slices for the whole crew. Moonpie wakes up and snuggles her furry chin.',
  'Back home, Odo paints new words on his turnip megaphone: THINK FIRST, PROMISE SECOND. And every Tuesday, Moonpie visits Big Ma for turnips and a nap. “Clip-clop, don’t stop, no calf too small!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High on Cloudtop Pastures, where the fluffy clouds hang low enough to nibble, Farmer Odo Mudgeberry counts his calves every morning. Odo is a big, bouncy hippo in muddy blue dungarees. One, two, three… oh no! Moonpie the spotty calf, with a daisy chain on her head, is missing!',
  '“Clip-Clop Crew, roll call!” Wendle the beagle, Sniffer, with his funnel sniff-scope! Ingrid the owl, Lookout, with her fold-out periscope! {name}, Map Reader, with a map of every hill drawn on a tea towel! “Clip-clop, don’t stop, no calf too small!”',
  'Now, Odo has one funny habit. Whenever he gets excited, he makes enormous promises without thinking. “I’ll give my famous rhubarb pie to whoever finds the calf-napper!” he booms through his megaphone, which he carved himself, in the shape of a giant turnip.',
  'Wendle sniffs the grass. Sniff, sniff… ACHOO! New smells always make him sneeze. “Little hoofprints! And… very, very, VERY big paw prints!” Ingrid peers through her periscope and swivels it round. “There’s a cave at the top of Rumble Hill!”',
  'Odo huffs and puffs up the hill, getting more and more excited with every step, and the more excited he gets, the bigger his promises grow. “I wish I could just SEE who took Moonpie! I’d give anything at all to see them!”',
  'They peek into the dark, echoey cave. GRRRUMBLE! There sits the biggest bear in the whole wide world, Big Ma Hufflebrow, with eyebrows like two hedges and a necklace of pinecones. And curled up against her round tummy is Moonpie!',
  'Odo’s knees knock together like coconuts. “I wish I HADN’T seen! I’ll give my whole cart of turnips just to get home safe!” The bear frowns her hedgiest frown and puts one enormous claw to her lips. “SHHHHH!”',
  '{name} notices something small that nobody else has noticed. The bear’s huge paw is curled gently round Moonpie, like a fuzzy blanket. “Shh, everyone. That’s not a grumpy face. That’s a shushing face. Moonpie is asleep!”',
  'Big Ma nods slowly. She found Moonpie lost and crying in the thick fog, and kept the little calf warm all night long. “Very noisy calf,” she grumbles. “Snores like a tuba.” Phew! It wasn’t a calf-napper at all. It was a calf-sitter!',
  'Then Big Ma turns her hedgy eyebrows towards Odo. “I found your calf. So… I believe somebody promised a pie. And somebody also promised a whole cart of turnips.” Odo gulps. Two enormous promises, and both of them came true!',
  'Odo keeps both promises, though his tummy is rather sad about the pie. It turns out Big Ma loves turnips more than anything! And she cuts the rhubarb pie into slices for the whole crew. Moonpie wakes up and snuggles her furry chin.',
  'Back home, Odo paints new words on his turnip megaphone: THINK FIRST, PROMISE SECOND. And every Tuesday, Moonpie visits Big Ma for turnips, a story and a nap. “Clip-clop, don’t stop, no calf too small!”',
];

export default {
  id: 'farmer-odo-mudgeberry-promises-everything',
  title: 'Farmer Odo Mudgeberry Promises Everything (Clip-Clop!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'grumpy-heart', 'shout-along'],
  source: { tale: 'The Herdsman and the Lost Bull', origin: 'Aesop’s Fables (Townsend no. 19)' },
  blurb:
    'A spotty calf is missing, and the Clip-Clop Crew is on the case! But Farmer Odo the hippo makes enormous promises whenever he gets excited, and on Rumble Hill every one of them comes true, right in front of the biggest, grumpiest bear in the world.',
  lesson: 'Be careful what you wish for and what you promise. Think first!',
  artStyle:
    'Bright, bold cut-paper collage with torn edges and crayon details, like an action-packed rescue cartoon: Cloudtop Pastures, rolling green hills on a little planet with a pale violet sky and puffy clouds hanging low over the grass, a rope bridge, stepping stones and a round cave mouth at the top of Rumble Hill. Palette of grass green, sky violet, turnip purple and cream, with rhubarb pink accents. Farmer Odo Mudgeberry is a big, bouncy grey-pink hippo in muddy blue dungarees, carrying a megaphone carved like a giant purple turnip (later painted with THINK FIRST, PROMISE SECOND). Wendle is a tan-and-white beagle with a tin funnel strapped to his nose as a sniff-scope, sneezing with little star bursts. Ingrid is a small tawny owl with a fold-out cardboard periscope. The child carries a tea towel with a hand-drawn map of the hills. Moonpie is a small black-and-white spotty calf with a daisy chain on her head. Big Ma Hufflebrow is an enormous shaggy brown mountain bear with huge eyebrows like two hedges and a necklace of pinecones, frowning but gentle. Team roll-call panels, action lines and bold lettering for the catchphrase.',
  scenes: [
    'Cloudtop Pastures: Odo the hippo in dungarees counting calves, low clouds over the grass, an empty space where one spotty calf should be.',
    'Roll call: Wendle the beagle with a funnel sniff-scope, Ingrid the owl with a periscope, the child with a tea-towel map, Odo with a turnip megaphone.',
    'Odo booming a promise through his turnip megaphone, a thought bubble of a big rhubarb pie.',
    'Wendle sneezing at the grass beside small hoofprints and giant paw prints; Ingrid pointing her periscope at a cave on Rumble Hill.',
    'The crew climbing the hill; Odo puffing and waving his arms, making a big wish.',
    'Inside the cave: an enormous shaggy bear with hedge eyebrows and a pinecone necklace, the spotty calf curled against her tummy.',
    'Odo’s knees knocking; the bear frowning and putting a claw to her lips: SHHHHH.',
    'The child kneeling close, pointing at the bear’s paw wrapped gently round the sleeping calf.',
    'Big Ma telling how she found the calf in the fog; a little flashback bubble of fog and a crying calf; the crew sighing with relief.',
    'Big Ma looking at Odo; Odo gulping; thought bubbles of a pie and a cart of turnips.',
    'Odo handing over the pie and a cart of turnips; Big Ma munching a turnip happily and slicing pie for everyone; Moonpie hugging her chin.',
    'Back at the farm: Odo painting THINK FIRST, PROMISE SECOND on his megaphone; a calendar with Tuesday circled; Big Ma waving from the hill.',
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
      ask: 'Which way up Rumble Hill, {name}: over the wobbly rope bridge, or across the stepping stones?',
      options: [
        {
          icon: '🌉',
          label: 'Rope bridge',
          line: 'Over the wobbly rope bridge goes the crew, holding on tight.',
        },
        {
          icon: '🪨',
          label: 'Stepping stones',
          line: 'Across the stepping stones hops the crew, one by one.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'The giant bear says SHHH! What should {name} do: tiptoe closer, or whisper hello?',
      options: [
        {
          icon: '🐾',
          label: 'Tiptoe closer',
          line: '{name} tiptoes closer, very, very quietly.',
        },
        {
          icon: '🤫',
          label: 'Whisper hello',
          line: '“Hello,” whispers {name}, and tiptoes closer.',
        },
      ],
    },
  ],
} satisfies StarterStory;
