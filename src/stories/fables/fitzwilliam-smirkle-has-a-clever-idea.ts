import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am very clever.',
  'Who wears the hat?',
  'Spoolsby! Wiggle, wiggle.',
  'Spoolsby wins. Hmph.',
  'A sneaky idea.',
  'Grab! BOING!',
  '“Ha! Look first!”',
  'Uh-oh. So dark.',
  '{name}: “Who lights them?”',
  'Tug. Down he comes.',
  '“Sorry, Spoolsby.”',
  'Glow, glow, glow.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Fitzwilliam, and I’m a very smart fox. I write all my good ideas in a little book.',
  'Tonight we choose a new Lantern Keeper. That’s who lights the lamps at bedtime. The Keeper gets a hat. I want it!',
  'Here comes Spoolsby the monkey. He wants to be the Keeper too. He dances all the time! Wiggle, wiggle!',
  'I give a long speech. Yawn! Then Spoolsby dances, and they all clap. So Spoolsby is the new Keeper. Hmph!',
  'I’m mad, so I think of a trick. I hang up a net. I put a shiny gold pear in it. Spoolsby will want that!',
  'Spoolsby sees the pear. He doesn’t stop to look. He grabs it! BOING! Now he’s stuck in the net, upside down.',
  '“Ha!” I say. “You should look before you grab!” I’m happy with my trick. But then I see something.',
  'It’s getting dark. Nobody lit the lamps! A little rabbit is lost. She can’t find her bed.',
  '“Who will light the lamps now?” asks {name}. Oh. Oh dear. I look in my book. I don’t have an idea for that.',
  '{name} pulls on the bow, and the net opens. Down comes Spoolsby! And the gold pear? Just a painted pinecone!',
  '“Next time, I’ll look first,” says Spoolsby. “And I won’t play mean tricks,” I say. “I’m sorry.”',
  'Now we do the job together. I look out for him. Spoolsby dances up the trees and lights the lamps. One, two, three!',
  'The rabbit finds her bed. The lamps glow softly. Goodnight, Spoolsby. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Fitzwilliam Smirkle, the cleverest fox in Moonhush Wood. I write my clever ideas in a notebook. I have lots.',
  'Tonight the wood chooses a Lantern Keeper, who lights the moon lanterns at bedtime. The Keeper gets a hat. I want it.',
  'Then along comes Spoolsby Swingabout, a little monkey with flowers behind his ears. Spoolsby dances all the time, even eating soup.',
  'I give a clever speech. Somebody yawns. Then Spoolsby dances, and everyone cheers. Spoolsby is Keeper. Hmph.',
  'I sulk and write Clever Idea Four Hundred and Thirteen: tell Spoolsby about a golden pear, hidden in a net.',
  'Spoolsby doesn’t stop to look or think. He shimmies and grabs. BOING! There he is, upside down in the net.',
  '“Aha!” I say. “A Keeper should look before grabbing!” I am very pleased. Then I notice something.',
  'It is getting dark. The lanterns aren’t lit. A hedgehog bumps into a mushroom. A little rabbit can’t find bed.',
  '{name} comes along and asks me, “Who is going to light the lanterns now?” I check my notebook. No answer.',
  '{name} spots that the knot is only a bow. One tug, and down floats Spoolsby. The pear? A painted pine cone.',
  '“I should look before I grab,” says Spoolsby. “And I shouldn’t trick,” I say. “Sorry.” That’s my best idea yet.',
  'Now we keep the lanterns together. I look ahead. Spoolsby dances up the trees and lights each lantern, one by one.',
  'The wood glows, soft and quiet. Spoolsby is asleep, one toe wiggling. My last idea: sleep. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Fitzwilliam Smirkle, the cleverest fox in Moonhush Wood. I know, because I write my clever ideas in a little green notebook. There are four hundred and twelve.',
  'Tonight the wood chooses a Lantern Keeper, who lights the moon lanterns so everyone finds their way to bed. The Keeper wears the Lantern Hat. I want it.',
  'Then along comes Spoolsby Swingabout, a small golden monkey with a flower behind each ear. Spoolsby cannot sit still. He dances when happy, when nervous, and while eating soup.',
  'At the choosing, I give a very clever speech about lantern safety. Somebody yawns. Then Spoolsby dances, and the whole wood cheers. Just like that, Spoolsby is Keeper. Hmph.',
  'I sulk and write Clever Idea Number Four Hundred and Thirteen: tell Spoolsby about a golden sugar pear, kept for the Keeper, under the Bendy Willow. In a net.',
  'Spoolsby does not stop to look. Spoolsby does not stop to think. He shimmies and grabs. BOING! The willow branch springs up, and there is our Keeper, upside down.',
  '“Aha!” I say. “How can you look after a whole wood if you grab before you look?” I am very pleased with that. Then I notice something.',
  'It is getting dark. The moon lanterns are not lit. A hedgehog bumps into a mushroom. The littlest rabbit can’t find the way to bed. Oh dear.',
  'Then {name} comes along, looks at Spoolsby, looks at me and asks, “Who is going to light the lanterns now?” I check my notebook. No answer.',
  '{name} spots that the knot on the net is only a bow. One gentle tug, and down floats Spoolsby. The golden pear? A pine cone I painted. My ears go hot.',
  '“I should look before I grab,” says Spoolsby. “And I should not trick,” I say. “Sorry, Spoolsby.” I write it down: Clever Idea Four Hundred and Fourteen.',
  'So now we keep the lanterns together. I walk ahead and look at every path. Spoolsby dances up the trees and lights each lantern, one by one, very softly.',
  'Moonhush Wood is glowing and quiet. Spoolsby is asleep in the Lantern Hat, one toe wiggling. My last idea: go to sleep. Goodnight, Spoolsby. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Fitzwilliam Smirkle, the cleverest fox in Moonhush Wood. I know, because I write my clever ideas in a little green notebook. There are four hundred and twelve. Number nine is “wear spectacles.”',
  'Tonight the wood is choosing a Lantern Keeper, who lights the moon lanterns so everyone can find their way to bed. The Keeper wears the Lantern Hat. I have practised looking modest in it.',
  'Then along comes Spoolsby Swingabout, a small golden monkey with a flower behind each ear. Spoolsby cannot sit still. He dances when he’s happy, when he’s nervous, and even while eating soup.',
  'At the choosing, I give a very clever speech about lantern safety. Somebody yawns. Then Spoolsby dances, and the wood cheers so loudly that an owl spills her cocoa. Spoolsby is Keeper. Hmph.',
  'I sulk in my den and write Clever Idea Number Four Hundred and Thirteen: a golden sugar pear, kept for the Keeper, under the Bendy Willow. In a net. Underlined twice.',
  'Spoolsby does not stop to look. Spoolsby does not stop to think. He does a little shimmy and grabs. BOING! The willow branch springs up, and there is our Keeper, upside down.',
  '“Aha!” I say. “How can you look after a whole wood if you grab before you look?” I am very pleased with that line. But then I notice something.',
  'It is getting dark. The moon lanterns are not lit. A hedgehog bumps into a mushroom and says sorry to it. The littlest rabbit can’t find the way to bed. Oh dear.',
  'Then {name} comes along, looks up at Spoolsby, looks at me and asks one small question: “Who is going to light the lanterns now?” I check my notebook. No answer at all.',
  '{name} spots that the knot on the net is only a bow. One gentle tug, and down floats Spoolsby, flower first. The golden pear? A pine cone I painted. My ears go hot.',
  '“You were right,” says Spoolsby. “I should look before I grab.” “And I should not trick,” I say. “Sorry, Spoolsby.” I write it down: Clever Idea Four Hundred and Fourteen. My best yet.',
  'So now we keep the lanterns together. I walk ahead and look, checking every branch and path. Spoolsby dances up the trees and lights each lantern, one by one, very softly.',
  'Moonhush Wood is glowing and quiet. Spoolsby is asleep in the Lantern Hat, one toe still wiggling. I write my last idea, very slowly: go to sleep. Goodnight, Spoolsby. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'I am Fitzwilliam Smirkle, the cleverest fox in Moonhush Wood. I know, because I write all my clever ideas in a little green notebook. There are four hundred and twelve. Number nine is “wear spectacles.” I look extremely wise.',
  'Tonight the wood is choosing a new Lantern Keeper, who lights the moon lanterns every evening so everyone can find their way to bed. The Keeper wears the Lantern Hat. I have practised looking modest in it.',
  'Then along comes Spoolsby Swingabout, a small golden monkey in a stripy jumper, with a flower behind each ear. Spoolsby cannot sit still. He dances when he’s happy, when he’s nervous, and while eating soup. It is exhausting.',
  'At the choosing, I give a very clever speech about lantern safety. Somebody yawns. Then Spoolsby dances, spinning and wiggling, and the wood cheers so loudly that an owl spills her cocoa. Spoolsby is Keeper. Hmph.',
  'I did not like it. Not one bit. In my den I write Clever Idea Number Four Hundred and Thirteen: a golden sugar pear, kept for the Keeper, under the Bendy Willow. In a net. Underlined twice.',
  'Spoolsby does not stop to look. Spoolsby does not stop to think. He does a little shimmy and grabs. BOING! The willow branch springs up, and there dangles our new Keeper, upside down in a net.',
  '“Aha!” I say. “How can you look after a whole wood if you grab before you look?” It is possibly my finest line. I may write it down. But then I notice something.',
  'It is getting dark. The moon lanterns are not lit. A hedgehog bumps into a mushroom and politely says sorry to it. The littlest rabbit can’t find the way to bed. My clever idea is not so clever.',
  'Then {name} comes along the path, looks up at Spoolsby, looks at me and asks one small question: “Who is going to light the lanterns now?” I open my notebook. Four hundred and thirteen ideas. Not one answer.',
  '{name} spots that the knot on the net is only a bow. One gentle tug, and down floats Spoolsby, flower first, hugging the golden pear. It turns out to be a pine cone I painted. My ears go hot.',
  '“You were right,” says Spoolsby, the right way up. “I should look before I grab.” I take a breath. “And I should not trick. Sorry, Spoolsby.” I write it down: Clever Idea Four Hundred and Fourteen. My best yet.',
  'So now we keep the lanterns together. I walk ahead and look, checking every branch and path. Spoolsby dances up the trees and lights each lantern, one by one. The hedgehog says goodnight to the mushroom.',
  'Now Moonhush Wood is glowing and quiet. Spoolsby is asleep in the Lantern Hat, one toe still wiggling. I write my last idea, very slowly: Four Hundred and Fifteen, go to sleep. Goodnight, Spoolsby. Goodnight, {name}.',
];

export default {
  id: 'fitzwilliam-smirkle-has-a-clever-idea',
  title: 'Fitzwilliam Smirkle Has a Clever Idea (Number 413)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Fox and the Monkey', origin: "Aesop's Fables (Townsend no. 74)" },
  blurb:
    'Fitzwilliam the fox has 412 clever ideas in his notebook and is sure he should be Lantern Keeper. But Spoolsby the monkey dances, and wins. So Clever Idea 413 involves a golden pear and a net. Then the wood goes dark, and {name} asks the one question his notebook can’t answer.',
  lesson: 'Stop and look before you grab, and real cleverness is kind, not tricky.',
  artStyle:
    'Soft, velvety pastel and chalk on deep blue-black paper, with glowing warm lantern light (honey gold, apricot, soft pink) against midnight blues and mossy greens; gentle grainy texture, rounded shapes, cosy and hushed. Moonhush Wood is a quiet forest of round-topped trees hung with little paper moon lanterns, mushrooms with doors, a rabbit burrow with a tiny lit window, and the Bendy Willow, a droopy willow with one springy branch. Fitzwilliam Smirkle is a slim silver-grey fox with a cream bib, half-moon spectacles on a gold chain, a long pointed smirk and a small green notebook with a pencil tucked into its spine; his ears turn pink when he is embarrassed. Spoolsby Swingabout is a small golden monkey with a long curly tail, a red-and-white stripy jumper and a pink flower behind each ear, almost always mid-dance, drawn with little wiggle lines. The Lantern Hat is a floppy purple hat with a tiny glowing lantern swinging on top. The golden sugar pear is a pine cone painted gold. A hedgehog, a rabbit family and an owl with a mug of cocoa appear in the background. Calm, warm and gently funny, nothing scary; the dark is soft, never spooky.',
  scenes: [
    'Fitzwilliam at his desk in a cosy den, spectacles on, proudly holding up his green notebook open to a page that says 412.',
    'A clearing of moon lanterns; the floppy purple Lantern Hat on a stump; Fitzwilliam practising a modest face in a puddle.',
    'Spoolsby dancing into the clearing in his stripy jumper, flowers behind his ears, slurping soup mid-twirl.',
    'Fitzwilliam giving a long speech with a pointer and chart while a rabbit yawns; then Spoolsby dancing and the crowd cheering, an owl spilling cocoa.',
    'Fitzwilliam sulking in his den, scribbling IDEA 413 with a sketch of a pear and a net, underlined twice.',
    'Spoolsby grabbing a golden pear under the Bendy Willow; the branch boinging up; Spoolsby upside down in a soft net, the Lantern Hat dangling.',
    'Fitzwilliam pointing up at Spoolsby, looking smug, one paw raised to make a speech.',
    'The wood growing dark: unlit lanterns, a hedgehog bumping into a mushroom, a tiny rabbit peering around for its burrow.',
    'The child arriving on the path, looking from upside-down Spoolsby to Fitzwilliam, who is flipping frantically through his notebook.',
    'The child tugging the bow on the net; Spoolsby floating down flower first; the golden pear revealed as a painted pine cone; Fitzwilliam’s ears turning pink.',
    'Fitzwilliam and Spoolsby face to face, Fitzwilliam bowing his head to say sorry, writing IDEA 414 in his notebook.',
    'Fitzwilliam walking ahead with a small lantern checking the path; Spoolsby dancing up the trees lighting moon lanterns one by one; the rabbits reaching their glowing burrow.',
    'The whole wood softly glowing; Spoolsby asleep in the Lantern Hat, one toe wiggling; Fitzwilliam in bed writing IDEA 415: go to sleep.',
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
      ask: 'What dance should Spoolsby do at the choosing, {name}: a spinning dance, or a wiggly dance?',
      options: [
        {
          icon: '🌀',
          label: 'A spinning dance',
          line: 'Behind a tree, Spoolsby practises a spinning dance.',
        },
        {
          icon: '🐛',
          label: 'A wiggly dance',
          line: 'Behind a tree, Spoolsby practises a wiggly dance.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} do while the lanterns are lit: count them softly, or hum a lullaby?',
      options: [
        {
          icon: '🏮',
          label: 'Count them softly',
          line: '{name} counts the lanterns softly as they start to glow.',
        },
        {
          icon: '🎵',
          label: 'Hum a lullaby',
          line: '{name} hums a lullaby softly as the lanterns start to glow.',
        },
      ],
    },
  ],
} satisfies StarterStory;
