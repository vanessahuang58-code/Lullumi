import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Tiny Rangers, {name}!”',
  'An ant! A cornflake!',
  'Whoops! Plip!',
  'Coo! A leaf!',
  'Saved! “Thank you!”',
  '“My cherries! Grr!”',
  'Coo? Cherries!',
  'Creep, creep. Net!',
  'Tickle! “Hee-hoo!”',
  'Flap! Safe!',
  '“Why so grumpy?”',
  'Share! Plop, plop.',
  'Pie! And… a cherry!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Yusra is babysitting {name}. “Let’s play Tiny Rangers!” says Yusra. “We’ll look for tiny animals, and keep them safe.”',
  'They see an ant! His name is Pimbly. He’s carrying a whole cornflake!',
  'The wind blows on the cornflake, like a sail on a boat. Whoosh! Plip! Pimbly flies into the birdbath.',
  'A dove sits on the fence. She drops a leaf into the water. Now Pimbly can climb up on it!',
  'It floats like a boat to the side. He’s safe! “Thank you, dove! I’ll help you one day.”',
  'Mr Clatterpan lives next door. He stomps around his cherry tree. “That dove eats all my cherries!” he says.',
  'The dove sees the red cherries. Yum! She walks along the fence to get some. Coo, coo!',
  'Uh-oh! Mr Clatterpan has a big net. He walks up behind her. She doesn’t see him!',
  'But Pimbly does! He runs up Mr Clatterpan’s sock, and he tickles his leg. “Hee! Hoo! Ha!” He hops on one foot.',
  'So the net misses the dove! She flies up to the roof. “You helped me, and now I helped you!” calls Pimbly.',
  '“Why are you so mad?” {name} asks Mr Clatterpan. “She eats all the cherries,” he says. “I never get to make a pie.”',
  '{name} has an idea. The dove can have the cherries at the top. Mr Clatterpan can have the ones down low. So they share!',
  'Now there’s cherry pie for everyone! And here comes Pimbly. He’s carrying a whole cherry! He won’t put it down.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Yusra is babysitting, and she has a magnifying glass. “Let’s play Tiny Rangers, {name}! We look after small things.”',
  '“Ranger report!” says Yusra. {name} spots Pimbly the ant carrying a whole cornflake. “That’s like carrying a sofa!”',
  'Pimbly won’t put it down. A puff of wind catches the cornflake like a sail, and plip! Into the birdbath.',
  '“Rangers don’t jump in birdbaths,” says Yusra. On the fence, Mrs Fluffbreast the nosy dove peers down and drops a leaf.',
  'Pimbly climbs onto the leaf and paddles ashore, still holding the cornflake. “Thank you, dove! I owe you!”',
  'Over the fence, Mr Clatterpan stomps round his cherry tree. “That dove eats ALL my cherries!” “Not this year!”',
  'Mrs Fluffbreast spots the red cherries. She can’t help peering. She waddles along the fence toward the tree. Coo, coo!',
  'Mr Clatterpan creeps up behind her with a big floppy net. {name} gasps, then spots Pimbly marching toward the sandals.',
  'Pimbly runs up Mr Clatterpan’s long sock and tickles behind his knee. “Hee! Hoo! Ha!” He hops about on one foot.',
  'The net flops onto his wheelbarrow instead. Mrs Fluffbreast flaps up to the roof, safe. “Now we’re even!” calls Pimbly.',
  '{name} asks, “Why are you so grumpy?” Mr Clatterpan sighs. “That dove gets every cherry. I never get one pie.”',
  '{name} has an idea: the dove takes the top branches, Mr Clatterpan the low ones. Plop! She drops extra down.',
  'Soon they share cherry pie. “Kind turns come back,” says {name}. And here comes Pimbly, carrying a whole cherry.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Yusra from next door is babysitting today, and she has brought a magnifying glass. “Let’s play Tiny Rangers, {name}!” she says. “Our job is looking after very small things.”',
  '“Ranger report!” says Yusra. {name} peers through the glass and spots Pimbly the ant, marching along under a whole cornflake. “That’s like you carrying a sofa!” says Yusra.',
  'Pimbly is proud of her cornflake and will not put it down. Then a puff of wind catches it like a sail, and plip! Into the birdbath she goes.',
  '“Rangers don’t jump in birdbaths,” says Yusra. “Too splashy.” Up on the fence, Mrs Fluffbreast the dove, who is very nosy, peers down. Then she plucks a leaf and drops it in.',
  'Pimbly climbs onto the leaf and paddles to the edge, still holding her cornflake, of course. “Thank you, dove!” she squeaks. “I owe you one! Ants never forget.”',
  'Over the fence, Mr Clatterpan stomps around his cherry tree in socks and sandals. “That dove eats ALL my cherries,” he grumbles. “Every single year. Well, not this year!”',
  'Mrs Fluffbreast is far too nosy to stay away from bright red cherries. She waddles along the fence toward the tree, peering at every branch. Coo, coo, coo!',
  'Mr Clatterpan creeps up behind her with a big floppy net. “Yusra!” whispers {name}. “What do we do?” Then {name} spots something tiny marching toward Mr Clatterpan’s sandal.',
  'It’s Pimbly! She runs up his long sock and tickles the back of his knee. “Hee! Hoo! Ha-ha!” Mr Clatterpan hops about on one foot, wobbling like a jelly.',
  'The net flops down over his wheelbarrow instead. Mrs Fluffbreast flaps up to the roof, safe and sound. “Now we’re even!” calls Pimbly, waving her cornflake.',
  '{name} leans over the fence. “Mr Clatterpan, why are you so grumpy?” He sighs a long sigh. “That dove gets every cherry. I have never once made a cherry pie.”',
  '{name} has an idea. “The dove can have the top branches, and you can have the low ones.” Mrs Fluffbreast coos yes. Plop, plop! She even drops extra cherries down to him.',
  'That afternoon, everyone shares cherry pie on the wall. “Ranger report?” asks Yusra. “Kind turns come back,” says {name}. And here comes Pimbly, carrying a whole cherry.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Yusra from next door is babysitting today, and she has brought a big brass magnifying glass. “Let’s play Tiny Rangers, {name}!” she says. “Our job is looking after very small things. Ready?”',
  '“Ranger report!” says Yusra. {name} peers through the glass and spots Pimbly the ant, marching along with a whole cornflake balanced on top. “That’s like you carrying a sofa!” Yusra whispers.',
  'Pimbly is far too proud of her cornflake to put it down, not even for a little rest. Then a puff of wind catches it like a sail, and plip! Into the birdbath she goes.',
  '“Rangers don’t jump in birdbaths,” says Yusra. “Far too splashy.” Up on the fence, Mrs Fluffbreast the dove, who is very nosy, peers down to see what the fuss is. Then she drops a leaf in.',
  'Pimbly climbs onto the leaf and paddles to the edge, still holding her cornflake, of course. “Thank you, dove!” she squeaks, dripping. “I owe you one! Ants never, ever forget.”',
  'Over the fence, Mr Clatterpan stomps around his cherry tree in grey socks and sandals. “That dove eats ALL my cherries,” he grumbles. “Every single summer. Well, not this summer!”',
  'Mrs Fluffbreast is far too nosy to stay away from a tree full of bright red cherries. She waddles along the fence toward it, peering at every branch, one by one. Coo, coo, coo!',
  'Mr Clatterpan creeps up behind her with a big floppy net. “Yusra!” whispers {name}. “What do Rangers do now?” Then {name} spots something tiny marching straight toward Mr Clatterpan’s sandal.',
  'It’s Pimbly! She scurries up his long grey sock and tickles the back of his knee. “Hee! Hoo! Ha-ha-ha!” Mr Clatterpan hops about on one foot, wobbling like a jelly on a plate.',
  'The floppy net flops down over his wheelbarrow instead. Mrs Fluffbreast flaps up to the roof, safe and sound. “Now we’re even!” calls Pimbly, waving her cornflake like a flag.',
  '{name} leans over the fence. “Mr Clatterpan, why are you so grumpy?” He sighs a long, droopy sigh. “That dove gets every cherry first. I have never once made a cherry pie.”',
  '{name} has an idea. “The dove can have the top branches, and you can have the low ones.” Mrs Fluffbreast coos yes. Plop, plop, plop! She even drops extra cherries into his hands.',
  'That afternoon, everyone shares warm cherry pie on the wall. “Ranger report?” asks Yusra. “Kind turns come back to you,” says {name}. And here comes Pimbly, proudly carrying a whole cherry.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Yusra from next door is babysitting today, and she has brought a big brass magnifying glass. “Let’s play Tiny Rangers, {name}!” she says, pinning on a badge made from a lolly stick. “Our job is looking after very small things.”',
  '“Ranger report!” says Yusra. {name} peers through the glass and spots Pimbly the ant, marching across the patio with a whole cornflake balanced on top. “That’s like you carrying a sofa to the shops!” Yusra whispers.',
  'Pimbly is far too proud of her cornflake to put it down, not even for a tiny rest. Then a puff of wind catches it like a sail, and Pimbly skims across the patio. Plip! Into the birdbath she goes.',
  '“Rangers don’t jump in birdbaths,” says Yusra. “Far too splashy.” Up on the fence, Mrs Fluffbreast the dove, who is extremely nosy, cranes her neck to see what the fuss is. Then she plucks a leaf and drops it in.',
  'Pimbly scrambles onto the leaf and paddles to the edge, still clutching her cornflake, of course. “Thank you, dove!” she squeaks, dripping from her feelers. “I owe you one! And ants never, ever forget.”',
  'Over the fence, Mr Clatterpan stomps around his cherry tree in grey socks and sandals. “That dove gobbles ALL my cherries,” he grumbles. “Every single summer. Well, not this summer, my feathery friend!”',
  'Mrs Fluffbreast is far too nosy to stay away from a tree full of glossy red cherries. She waddles along the fence toward it, peering at every branch, one by one, and humming to herself. Coo, coo, coo!',
  'Mr Clatterpan tiptoes up behind her with a big floppy net. “Yusra!” whispers {name}. “What do Rangers do now?” Then {name} spots something very tiny marching straight toward Mr Clatterpan’s sandal.',
  'It’s Pimbly! She scurries up his long grey sock and tickles the back of his knee. “Hee! Hoo! Ha-ha-ha!” Mr Clatterpan hops about on one foot, wobbling like a jelly on a bouncy plate.',
  'The floppy net flops down over his wheelbarrow instead. Mrs Fluffbreast flaps up to the roof, safe and sound. “Now we’re even!” calls Pimbly, waving her soggy cornflake like a victory flag.',
  '{name} leans over the fence. “Mr Clatterpan, why are you so grumpy?” He sighs a long, droopy sigh. “That dove gets every cherry first. I have lived here forty years and never once made a cherry pie.”',
  '{name} has an idea. “The dove can have the top branches, and you can have the low ones.” Mrs Fluffbreast coos a happy yes. Plop, plop, plop! She even drops extra cherries right into his hands.',
  'That afternoon, everyone shares warm cherry pie on the garden wall. “Ranger report?” asks Yusra. “Kind turns come back to you,” says {name}. And here comes Pimbly, puffing proudly, carrying a whole cherry.',
];

export default {
  id: 'pimbly-will-not-put-down-the-cornflake',
  title: 'Pimbly Will Not Put Down the Cornflake',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'small-outsmarts-big', 'grumpy-heart'],
  source: { tale: 'The Ant and the Dove', origin: "Aesop's Fables (Townsend no. 133)" },
  blurb:
    'Yusra the babysitter and {name} are playing Tiny Rangers when a very proud ant sails into the birdbath on a cornflake. A nosy dove helps her out, and soon the ant gets her chance to tickle a grumpy neighbour into sharing his cherries.',
  lesson: 'When someone is kind to you, be kind back, because kind turns go round and round.',
  artStyle:
    'Sunny cut-paper collage with crayon scribbles and stamped textures, in a warm palette of cherry red, leafy green, patio-stone grey and buttery cornflake gold. A small back garden with a stone birdbath, a wooden fence, and next door a big cherry tree and a squeaky green wheelbarrow. Yusra is a cheerful teenage babysitter with a high black ponytail, a yellow raincoat with rolled-up sleeves, a lolly-stick Ranger badge and a big brass magnifying glass. Pimbly is a tiny, very determined black ant drawn large in close-ups, always carrying something far too big (a cornflake for most of the book, a whole cherry at the end), with a proud, puffed-out chest. Mrs Fluffbreast is a plump, soft grey dove with a rosy pink chest and a black half-collar, her neck always stretched out because she is peering at something. Mr Clatterpan is a tall, stooped neighbour with bushy white eyebrows, a cardigan with leather elbow patches, long grey socks pulled to his knees and brown sandals, carrying a floppy green net.',
  scenes: [
    'The back garden: Yusra in her yellow raincoat handing the child a lolly-stick Ranger badge and the brass magnifying glass.',
    'Close-up through the magnifying glass: Pimbly marching with a huge cornflake on her back; Yusra miming carrying a sofa.',
    'A gust catching the cornflake like a sail; Pimbly skimming across the patio and plopping into the birdbath.',
    'Mrs Fluffbreast on the fence, neck stretched out, nosily peering; a leaf falling from her beak toward the water.',
    'Pimbly paddling a leaf boat to the birdbath edge, still clutching the cornflake; the dove cooing.',
    'Over the fence: Mr Clatterpan in socks and sandals stomping round his cherry tree, glaring at an empty cherry bowl.',
    'Mrs Fluffbreast waddling along the fence top, peering at the cherries one by one.',
    'Mr Clatterpan tiptoeing with a floppy net; the child and Yusra peeking over the fence; a tiny ant marching toward his sandal.',
    'Mr Clatterpan hopping on one foot, laughing helplessly, a tiny ant at the back of his knee.',
    'The net flopped over the wheelbarrow; the dove safe on the roof; Pimbly waving the soggy cornflake like a flag.',
    'The child leaning over the fence talking kindly to a droopy Mr Clatterpan holding an empty pie dish.',
    'The dove eating cherries at the top of the tree and dropping extras into Mr Clatterpan’s hands below; the child pointing at the branches.',
    'Everyone on the garden wall sharing cherry pie; the dove on the fence; Pimbly arriving, puffing, under a whole cherry.',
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
      ask: 'Pimbly is in the birdbath! What should {name} shout: “Ranger emergency!” or “Hold on, little ant!”?',
      options: [
        {
          icon: '🚨',
          label: 'Ranger emergency!',
          line: '“Ranger emergency!” shouts {name}.',
        },
        {
          icon: '🐜',
          label: 'Hold on, little ant!',
          line: '“Hold on, little ant!” calls {name}.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} talk to grumpy Mr Clatterpan: offer him a biscuit, or wave hello?',
      options: [
        {
          icon: '🍪',
          label: 'Offer a biscuit',
          line: '{name} holds out a biscuit over the fence.',
        },
        {
          icon: '👋',
          label: 'Wave hello',
          line: '{name} gives Mr Clatterpan a friendly wave.',
        },
      ],
    },
  ],
} satisfies StarterStory;
