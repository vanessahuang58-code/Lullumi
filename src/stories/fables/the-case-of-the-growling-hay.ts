import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case file! {name}.',
  'Sniff, sniff. ACHOO!',
  '“Moo!” Hungry cows.',
  'Clue? A sandwich.',
  'Grrr. “Mine!”',
  'Clink, clonk!',
  '“A hay monster!”',
  'ACHOO! A dog!',
  'Dogs can’t eat hay.',
  'Stuck paw! Help!',
  'Tug. Stuck.',
  'Let go! POP!',
  '{name} gets it!',
  '“Let go of some!”',
  'Munch, munch!',
  '“Mine,” says Vernon. Smile.',
  'Dig, dig. A tree!',
  'Case closed! ACHOO!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is a detective, and finds out why things happen. Some cows are hungry. Why?',
  'Inspector Snufflegrub is a pig. She’s a detective too. She sniffs for clues. And she sneezes. ACHOO!',
  'Clue one! There are three hungry cows. They have lots of hay to eat. But they’re not eating it!',
  'Sniff, sniff! “I found a clue!” says the Inspector. No, it’s just a sandwich.',
  'Clue two! When a cow comes close, the hay growls! “Grrr. MINE!” So the cows are scared.',
  'Clue three! Clink, clonk! Something is rolling around on the floor.',
  '“There’s a monster in the hay!” whispers the Inspector. She hides behind {name}!',
  'The hay tickles her nose. ACHOO! It all blows away. It’s not a monster. It’s Vernon the sheepdog!',
  'Dogs don’t eat hay. But Vernon won’t let the cows have any. “It’s all MINE!” he growls.',
  'Clink, clonk! Here comes Conker the squirrel. His paw is stuck in a jar of nuts!',
  'He has a big bunch of nuts in his paw. He pulls and pulls. But he won’t let go of them.',
  '“Let go of some!” says {name}. So Conker drops half of them. POP! His paw comes out!',
  '{name} looks at Vernon. He won’t let go of the hay. He’s just like Conker!',
  '“I wanted all the nuts, and I got stuck,” Conker tells him. “If you let go of some, you still have a lot!”',
  'So Vernon keeps a little hay for his bed. The cows get all the rest! Munch, munch!',
  '“Thank you!” moo the cows. Conker gives Vernon the jar. “Mine,” says Vernon. And he smiles.',
  'Squirrels hide nuts in the ground, and forget some. Then a nut can grow into a tree! Conker hides three.',
  'Sniff, sniff! “A clue!” says the Inspector. No, it’s that sandwich again! ACHOO! Case closed!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file: The Case of the Hungry Cows. Place: Butterchurn Farm. Junior Detective: {name}. Two daytime moons watch, like spare buttons.',
  'Chief detective: Inspector Hyacinth Snufflegrub, a pig in a raincoat. Her nose sniffs out everything. It also sneezes. ACHOO!',
  'Clue one: the three Moodle sisters are mooing with hunger. But their manger is piled high with hay. Strange!',
  'Sniff, sniff. “Another clue!” cries the Inspector, nose first. It is the farmer’s cheese sandwich. Her nose loves snacks.',
  'Clue two: a growl from inside the manger. “Grrrr. MINE.” Every time a cow leans in, the hay growls.',
  'Clue three: clink, clonk, clink. Something round is rolling across the barn floor, all by itself.',
  '“I have it!” whispers the Inspector, hiding behind you, {name}. “A hay monster who collects jars!”',
  'Then the dust tickles her nose. ACHOO! The hay flies everywhere, and there sits Vernon Haybristle, a shaggy sheepdog.',
  'Fact: cows chew grass twice, but a dog’s tummy can’t use hay at all. “It’s MINE anyway,” growls Vernon.',
  'Clink, clonk! The jar rolls into view. Inside is a red squirrel’s paw, stuck tight, holding a fistful of hazelnuts.',
  '“I’m Conker! I grabbed one, two, LOTS!” he squeaks. He pulls and pulls, but he will not let go.',
  'You spot it, {name}. “Your fist is too fat with nuts. Let go of half!” Conker does. POP! Free!',
  'Then you look at Vernon, {name}. He is holding on too tight as well, to hay he cannot even eat.',
  'Conker scrambles over. “Vernon, I held everything and got nothing. Let go of some, and you still have plenty!”',
  'Vernon grumbles. He keeps one cosy corner for a bed, turns round three times, and flops. Munch, munch, go the cows!',
  'The Moodle sisters moo a big thank you. Conker gives Vernon the empty jar for his squeaky bone. “Mine,” he smiles.',
  'Fact: squirrels bury nuts and forget some. Conker buries three and forgets two. One day, a hazel tree may grow.',
  'Sniff! “A final clue!” It is the cheese sandwich again. ACHOO! Junior Detective {name}, this case is closed!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file: The Case of the Hungry Cows. Place: Butterchurn Farm, where two little daytime moons hang in the sky like spare buttons. Junior Detective: {name}. Notebook: ready!',
  'Chief detective: Inspector Hyacinth Snufflegrub, a round pink pig in a long raincoat with pockets full of hankies. Her nose can sniff out anything. Sadly, it also sneezes. ACHOO!',
  'Clue one: the three Moodle sisters are mooing with hunger. “Moooo!” But their manger is piled high with fresh, sweet hay. Hungry cows and a full manger? Strange!',
  'Sniff, sniff. “Another clue!” cries the Inspector, and marches off nose first. It is the farmer’s cheese sandwich, on a fence post. Her nose has a terrible weakness for snacks.',
  'Clue two: a low growl from deep inside the manger. “Grrrr. MINE.” Every time a cow leans in for a mouthful, the hay growls, and the cow jumps back.',
  'Clue three: clink, clonk, clink. Something round and glassy is rolling across the barn floor all by itself, bumping into buckets. Clonk!',
  '“I have solved it!” whispers the Inspector, hiding behind you, {name}. “A hay monster who growls and collects jars! Write it down: HAY MONSTER.”',
  'Then the dusty hay tickles her nose. Ah… ah… ACHOO! The hay flies everywhere, and there in the manger sits Vernon Haybristle, a shaggy sheepdog in a spotty neckerchief.',
  'Fact: a cow’s tummy has four parts, and cows chew their grass twice. A dog’s tummy can’t use hay at all. “Doesn’t matter. It’s MINE,” growls Vernon, hugging it.',
  'Clink, clonk! The jar rolls out from under a bucket. Inside it is a red squirrel’s paw, stuck tight, squeezing a big fistful of hazelnuts. Fact: red squirrels have tufty ears.',
  '“I’m Conker! I grabbed one, two, LOTS!” squeaks the squirrel. He pulls, and the Inspector pulls, but his paw won’t come out, because he will not let go.',
  'You spot the clue, {name}. “Your fist is too fat with nuts,” you say. “Let go of half!” Conker sighs, and drops some. POP! His paw slides out, still holding plenty.',
  'Then you look at Vernon, {name}, and the whole case clicks. Vernon is doing the same thing: holding on too tight, to hay he cannot even eat, so nobody gets any.',
  'Conker scrambles up on the manger. “Vernon, I held on to everything and got nothing,” he says. “Let go of some, and you still have plenty!” Vernon’s big eyebrows wobble.',
  'Vernon grumbles. Then he keeps one cosy corner for a bed, turns round three times like all dogs do, and flops. Munch, munch, munch, go the happy cows.',
  'The Moodle sisters moo a big thank you. Conker gives Vernon the empty jar to keep his squeaky bone in. “Mine,” says Vernon. But this time he is smiling.',
  'Fact: squirrels bury nuts for winter and forget some of them. Conker buries three hazelnuts in the meadow and forgets two. One day, those two may grow into hazel trees.',
  'Sniff, sniff! “A final clue!” cries the Inspector. It is the cheese sandwich again. ACHOO! Junior Detective {name}, write it in the notebook: Case closed!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file: The Case of the Hungry Cows. Place: Butterchurn Farm, where two little daytime moons hang in the sky like spare buttons. Junior Detective: {name}. Notebook: ready! Pencil: sharp!',
  'Chief detective: Inspector Hyacinth Snufflegrub, a round pink pig in a long raincoat with pockets full of hankies. Her nose can sniff out anything, from a lost key to a hidden biscuit. Sadly, it also sneezes. ACHOO!',
  'Clue one: the three Moodle sisters are mooing with hunger. “Moooo!” But their wooden manger is piled high with fresh, sweet hay. Hungry cows and a full manger? Very strange indeed!',
  'Sniff, sniff. “Another clue!” cries the Inspector, and marches off nose first, out of the barn and across the yard. It is the farmer’s cheese sandwich, on a fence post. Her nose has a terrible weakness for snacks.',
  'Clue two: a low growl from deep inside the manger. “Grrrr. MINE.” Every time a hungry cow leans in for a mouthful, the hay growls at her, and the poor cow jumps back.',
  'Clue three: clink, clonk, clink. Something round and glassy is rolling across the barn floor all by itself, bumping into buckets and spinning past the milking stool. Clonk!',
  '“I have solved it!” whispers the Inspector, hiding behind you, {name}. “It is a hay monster who growls and collects jars! Write it down in big letters: HAY MONSTER.”',
  'Then the dusty hay tickles her nose. Ah… ah… ACHOO! The hay flies everywhere like snow, and there in the middle of the manger sits Vernon Haybristle, a shaggy grey sheepdog in a spotty neckerchief.',
  'Fact: a cow’s tummy has four parts, and cows chew their grass twice to get all the goodness out. A dog’s tummy can’t use hay at all. “Doesn’t matter. It’s MINE,” growls Vernon, hugging an armful.',
  'Clink, clonk! The jar rolls out from under a bucket. Inside it is a red squirrel’s paw, stuck tight, squeezing a big fistful of hazelnuts. Fact: red squirrels have tufty ears, and this one’s are quivering.',
  '“I’m Conker! I grabbed one, two, LOTS!” squeaks the squirrel. He pulls, and the Inspector pulls, and they both fall over. But his paw won’t come out, because he will not let go of a single nut.',
  'You spot the clue, {name}. “Your fist is too fat with nuts to fit through,” you say. “Let go of half!” Conker sighs, and drops some. POP! His paw slides out, still holding plenty.',
  'Then you look at Vernon, {name}, and the whole case clicks into place. Vernon is doing the very same thing: holding on too tight, to hay he cannot even eat, so nobody gets any at all.',
  'Conker scrambles up on the edge of the manger. “Vernon, I held on to everything and ended up with nothing,” he says. “Let go of some, and you still have plenty!” Vernon’s big eyebrows wobble.',
  'Vernon grumbles under his breath. Then he keeps one cosy corner of hay for a bed, turns round three times like all dogs do, and flops down. Munch, munch, munch, go the happy cows.',
  'The Moodle sisters moo a big, warm thank you. Conker gives Vernon the empty jar to keep his squeaky bone in. “Mine,” says Vernon, holding it close. But this time, he is smiling.',
  'Fact: squirrels bury nuts for winter and forget where they put some of them. Conker buries three hazelnuts in the meadow and forgets two. One day, those two may grow into hazel trees for everyone.',
  'Sniff, sniff! “A final clue!” cries the Inspector, nose twitching. It is the cheese sandwich again. ACHOO! Junior Detective {name}, write it in the notebook, nice and big: Case closed!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Case file: The Case of the Hungry Cows. Place: Butterchurn Farm, where two little daytime moons hang in the blue sky like spare buttons on a coat. Junior Detective: {name}. Notebook: ready! Pencil: sharp! Snacks: none, yet.',
  'Chief detective: Inspector Hyacinth Snufflegrub, a round pink pig in a long raincoat with pockets full of spotty hankies. Her nose can sniff out anything, from a lost key to a biscuit hidden in a boot. Sadly, it also sneezes. ACHOO!',
  'Clue one: the three Moodle sisters are mooing with hunger. “Moooo!” But their wooden manger is piled high with fresh, sweet-smelling hay. Hungry cows and a full manger? The Inspector writes it down: Very strange indeed.',
  'Sniff, sniff. “Another clue!” cries the Inspector, and marches off nose first, out of the barn and right across the muddy yard. It is the farmer’s cheese sandwich, on a fence post. Her nose has a terrible weakness for snacks.',
  'Clue two: a low, rumbly growl from deep inside the manger. “Grrrr. MINE.” Every time a hungry cow leans in for a mouthful, the hay growls at her, and the poor cow jumps back with her ears flat.',
  'Clue three: clink, clonk, clink. Something round and glassy is rolling across the barn floor all by itself, bumping into buckets, wobbling round the milking stool and spinning in circles. Clonk!',
  '“I have solved it!” whispers the Inspector, hiding behind you, {name}. Only a curly pink tail is showing. “It is a hay monster who growls and collects jars! Write it down in big letters: HAY MONSTER.”',
  'Then the dusty hay tickles her nose. Ah… ah… ah… ACHOO! The hay flies everywhere like a snowstorm, and there in the middle of the manger sits Vernon Haybristle, a shaggy grey sheepdog in a spotty neckerchief.',
  'Fact: a cow’s tummy has four parts, and cows chew their grass twice to get all the goodness out. A dog’s tummy can’t use hay at all. “Doesn’t matter. It’s MINE,” growls Vernon, hugging an armful to his chest.',
  'Clink, clonk! The jar rolls out from under a bucket. Inside it is a red squirrel’s paw, stuck tight, squeezing an enormous fistful of hazelnuts. Fact: red squirrels have tufty ears, and this one’s are quivering with worry.',
  '“I’m Conker! I grabbed one, two, LOTS!” squeaks the squirrel. He pulls, and the Inspector pulls, and they both tumble over into a bucket. But his paw won’t come out, because he will not let go of a single nut.',
  'You spot the clue, {name}. “Your fist is too fat with nuts to fit back through the top,” you say. “Let go of half!” Conker sighs a very long sigh, and drops some. POP! His paw slides out, still holding plenty.',
  'Then you look over at Vernon, {name}, and the whole case clicks into place. Vernon is doing the very same thing: holding on too tight, to hay he cannot even eat, so that nobody gets any at all.',
  'Conker scrambles up on the edge of the manger, still clutching his nuts. “Vernon, I held on to everything and ended up with nothing,” he says. “Let go of some, and you still have plenty!” Vernon’s big eyebrows wobble.',
  'Vernon grumbles under his breath for quite a long time. Then he keeps one cosy corner of hay for a bed, turns round three times like all dogs do, and flops down. Munch, munch, munch, go the happy cows.',
  'The Moodle sisters moo a big, warm, grassy thank you. Conker gives Vernon the empty jar to keep his squeaky bone in. “Mine,” says Vernon, holding it close. But this time, under all that fur, he is smiling.',
  'Fact: squirrels bury nuts for winter and forget where they put some of them. Conker buries three hazelnuts in the meadow and forgets two straight away. One day, those two may grow into hazel trees with nuts for everyone.',
  'Sniff, sniff! “A final clue!” cries the Inspector, nose twitching wildly. It is the farmer’s cheese sandwich, again. ACHOO! Junior Detective {name}, write it in the notebook, nice and big, and underline it twice: Case closed!',
];

export default {
  id: 'the-case-of-the-growling-hay',
  title: 'The Case of the Growling Hay (and the Squirrel in a Jar)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'case-file',
  touches: ['animal-detectives', 'grumpy-heart'],
  source: {
    tale: 'The Boy and the Filberts + The Dog in the Manger',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'The cows are hungry, the hay is growling, and a jar is rolling around the barn by itself. Junior Detective {name} and a sneezy pig inspector crack the case with real animal facts.',
  lesson: 'Don’t hog what you can’t even use, and don’t grab so much that you end up with nothing.',
  artStyle:
    'Stamped linocut-style prints with chunky carved lines and slightly uneven ink, in barn red, hay yellow, grass green, inky navy and pig pink, with case-file labels (Clue One, Fact!) printed like rubber stamps in the corners. Butterchurn Farm has a red barn with a round window, a long wooden manger, buckets and a three-legged milking stool, and two small pale moons in the daytime sky like spare buttons. Inspector Hyacinth Snufflegrub is a round pink pig in a long mustard raincoat with bulging pockets full of spotty hankies and a magnifying glass on a string; her snout is always a little red from sneezing. Vernon Haybristle is a big shaggy grey sheepdog with enormous bushy eyebrows, a red spotty neckerchief and a chewed squeaky bone. Conker Scramblepaw is a small red squirrel with tall tufty ears and a fluffy tail, his paw stuck in a clear glass jar of hazelnuts. The Moodle sisters are three brown-and-white cows with cowbells of different sizes. The child carries a little notebook and pencil.',
  scenes: [
    'Butterchurn Farm with two button moons in the sky; the child with notebook and pencil, a stamped CASE FILE label in the corner.',
    'Inspector Snufflegrub in her mustard raincoat, sniffing with her magnifying glass, then sneezing so hard her hankies fly out.',
    'Clue one: three hungry cows mooing beside a manger heaped with hay.',
    'The Inspector nose-first at a fence post, sniffing the farmer’s cheese sandwich; the child shaking a head.',
    'Clue two: a cow leaning in, and a growl coming out of the hay; the cow jumping back.',
    'Clue three: a glass jar rolling past buckets and a milking stool, motion lines behind it.',
    'The Inspector hiding behind the child, only her curly tail showing, pointing to HAY MONSTER in the notebook.',
    'A huge ACHOO blowing hay everywhere; Vernon the shaggy sheepdog revealed in the manger, hugging hay.',
    'A FACT stamp with a cut-away cow tummy in four parts; Vernon glaring over an armful of hay.',
    'The jar rolling into view with Conker the red squirrel’s paw stuck inside, tufty ears quivering.',
    'Conker, the Inspector and the child tugging the jar; the Inspector and Conker tumbling into a bucket.',
    'Conker dropping half his hazelnuts; POP, his paw sliding out of the jar.',
    'The child looking from Conker to Vernon with a lightbulb moment, the two pictures side by side.',
    'Conker on the edge of the manger, talking to Vernon, whose bushy eyebrows wobble.',
    'Vernon curled in one corner of hay after turning round three times; the cows munching the rest.',
    'The cows mooing thanks; Vernon holding the empty jar with his squeaky bone inside, smiling.',
    'Conker burying hazelnuts in the meadow, with a dotted dream picture of a future hazel tree.',
    'The Inspector sniffing the cheese sandwich again and sneezing; a big CASE CLOSED stamp across the page.',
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
      ask: 'The Inspector’s nose found a sandwich. What should {name} write in the notebook: “Not a clue” or “Lunch”?',
      options: [
        { icon: '❌', label: 'Not a clue', line: '{name} writes: NOT A CLUE.' },
        { icon: '🥪', label: 'Lunch', line: '{name} writes: LUNCH.' },
      ],
    },
    {
      afterPage: 11,
      ask: 'Conker’s paw is stuck! How should {name} try to help first: tug the jar, or tickle his toes?',
      options: [
        { icon: '💪', label: 'Tug the jar', line: '{name} tugs the jar. It will not budge.' },
        {
          icon: '🪶',
          label: 'Tickle his toes',
          line: '{name} tickles Conker’s toes. Still stuck.',
        },
      ],
    },
  ],
} satisfies StarterStory;
