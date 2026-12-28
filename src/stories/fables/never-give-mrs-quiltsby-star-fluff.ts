import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}! Clink!',
  'Bimble. And Jink.',
  'Quilt everything! Clink!',
  'NEVER give star-fluff!',
  'Uh-oh. A parcel!',
  'Puffy, puffy Bimble!',
  'Slide. Fwump!',
  'More padding!',
  'Roll! Boing! Plop!',
  'Jink swings! Phew!',
  'Bare paws, {name}?',
  'Bimble climbs up!',
  'Big hug, both twins.',
  'Soft mat. Try again!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Mrs. Quiltsby. She’s a monkey, and she makes soft blankets called quilts. {name} lives next door.',
  'She has two boys. “Bimble is my sweet baby!” she says. “And Jink? Oh, Jink is fine.”',
  'She puts a soft quilt on everything. She puts one on the door. She even puts them on the bananas!',
  'Here’s a rule. NEVER give her star-fluff! It’s the puffiest stuff there is. She’ll make everything too puffy!',
  'Uh-oh! A bat brings a parcel, a big box. {name} reads the label. “STAR-FLUFF!”',
  'She wants to keep Bimble safe. So she makes him a big puffy suit. Now he can’t even bend his arms!',
  'The boys go to climb a tree. Jink goes up fast. But Bimble has puffy mittens on. He can’t hold on. Fwump!',
  '“You need more fluff!” says his mom. Now he’s as round as a ball. You can only see his nose!',
  'The wind blows, and he rolls away! Down, down the hill he goes. Plop! He lands in the pond.',
  'Jink can help! He swings on a vine, and he pulls Bimble out. Phew! Now they have to climb up.',
  'Bimble can’t hold the vine. It slips out of his puffy mittens. “What if he takes them off?” asks {name}.',
  'So his mom takes them off. Now he can hold on! Bimble climbs all the way up to the top!',
  '“I kept you so safe that you couldn’t learn,” she tells Bimble. “And I forgot about you, Jink.” She hugs them both.',
  'Now she puts the star-fluff under the tree. It’s a soft place to fall! Then they can try again.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Mrs. Quiltsby, a capuchin monkey who quilts. She has a silver thimble on every finger. {name} lives next door.',
  'She has twins. Bimble is her precious pumpkin. Jink is, well, “Oh, Jink is fine.” Jink hangs upside down.',
  'She loves to quilt. She has quilted the doorknob, the bananas and the bird bath. Clinkety-clink!',
  'The biggest rule: NEVER give Mrs. Quiltsby star-fluff, the puffiest stuffing in the galaxy. She will pad everything!',
  'So of course, a sleepy bat brings an enormous parcel of star-fluff. {name} reads the label and gulps.',
  'By lunchtime, Bimble wears a puffy suit, puffy mittens and a puffy helmet. “Safe as a cloud!” He can’t bend his elbows.',
  'Climbing day at the Big Fig! Jink scrambles up fast. Bimble’s puffy mittens slide off the bark. Fwump!',
  '“You need more padding!” cries Mrs. Quiltsby. Clinkety-clink! Now Bimble is round as a ball. Only his nose pokes out.',
  'A breeze blows. Bimble tips over and rolls down Wobbly Hill. Boing! Plop! He floats in the lily pond.',
  'Mrs. Quiltsby is tangled in star-fluff. But Jink swings from vine to vine and pulls Bimble onto a branch.',
  'The vine keeps slipping out of Bimble’s mittens. {name} looks closely and asks, “What if Bimble tries with bare paws?”',
  'Mrs. Quiltsby unpicks the mittens. Bimble wiggles his fingers, grabs the vine and climbs all the way up!',
  '“I kept Bimble so safe he never got to learn,” says Mrs. Quiltsby. “And I forgot Jink.” She hugs them both.',
  'Now the star-fluff is a big soft mat under the Big Fig, for falling and trying again. The bat gets a padded bag.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is everything you need to know about Mrs. Mirelda Quiltsby. She is a capuchin monkey who quilts, with a silver thimble on every finger. Clinkety-clink! {name} lives next door.',
  'Rule one: she loves her twins. Bimble is her precious pumpkin, tucked in twice a night. Jink is, well, “Oh, Jink is fine.” (Jink is hanging upside down.)',
  'Rule two: she loves to quilt. She has quilted the doorknob, the bananas and the bird bath. If it stands still long enough, it gets a padded jacket.',
  'Rule three, the biggest rule: NEVER give Mrs. Quiltsby a whole roll of star-fluff, the puffiest stuffing in the galaxy. She will want to pad everything.',
  'So of course, on Tuesday, a sleepy bat postman flaps up with an enormous parcel. “One roll of star-fluff,” he yawns. {name} reads the label and gulps.',
  'Clinkety-clink go the thimbles. By lunchtime, Bimble wears a puffy suit, puffy mittens and a puffy helmet. “Safe as a cloud!” says his mum. Bimble can’t bend his elbows.',
  'Rule four: on Thursdays, little capuchins learn to climb the Big Fig. Jink scrambles up fast. Bimble reaches for the bark, but his puffy mittens slide off. Fwump!',
  '“My precious pumpkin!” cries Mrs. Quiltsby. “You need more padding!” Clinkety-clink! Now Bimble is as round as a beach ball, and only his nose pokes out.',
  'Then a breeze blows. Bimble wobbles. Bimble tips. Bimble rolls down Wobbly Hill, bounces off a hammock, boing, and plops into the lily pond.',
  'Mrs. Quiltsby’s tail is tangled in star-fluff, so she can’t reach him. But Jink swings from vine to vine and hauls Bimble onto a branch. “Hold on!”',
  'But the vine keeps slipping out of Bimble’s puffy mittens. {name} looks closely and asks, “What if Bimble tries with bare paws?” Mrs. Quiltsby goes very quiet.',
  'Slowly, she unpicks the mittens. Bimble wiggles ten small fingers. He grabs the vine. He pulls. He climbs, all the way to the top branch!',
  '“Oh dear,” says Mrs. Quiltsby. “I kept Bimble so safe he never got to learn. And I hardly noticed Jink.” She gives both twins one big, un-padded hug.',
  'The last thing to know: she still loves star-fluff. Now it’s a giant landing mat under the Big Fig, for falling off and trying again. (The bat has a padded mailbag.)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about Mrs. Mirelda Quiltsby. She is a capuchin monkey, the best quilter in Hammock Hollow, with a silver thimble on every finger. Clinkety-clink! {name} lives in the next tree.',
  'Rule one: Mrs. Quiltsby loves her twins. Bimble is her precious pumpkin, tucked in twice a night. Jink is, well, “Oh, Jink is fine.” (In the picture, Jink hangs upside down eating a mango.)',
  'Rule two: Mrs. Quiltsby loves to quilt. She has quilted the doorknob, the bananas, the bird bath and the branch by her window. If it stands still long enough, it gets a padded jacket.',
  'Rule three, the most important rule: NEVER give Mrs. Quiltsby a whole roll of star-fluff, the puffiest stuffing in the galaxy. One roll, and she will want to pad everything.',
  'So of course, on Tuesday, a bat in a postman’s cap flaps up with an enormous parcel. “One roll of star-fluff,” he yawns. “Sign here.” {name} reads the label and gulps.',
  'Clinkety-clink go the thimbles, faster and faster. By lunchtime, Bimble wears a puffy suit, puffy mittens and a puffy helmet. “Safe as a cloud!” says Mrs. Quiltsby. Bimble cannot bend his elbows.',
  'Rule four: on Thursdays, little capuchins learn to climb the Big Fig. Jink scrambles up in a flash. Bimble reaches for the bark, but his puffy mittens slide right off. Fwump!',
  '“My precious pumpkin!” cries Mrs. Quiltsby. “You need more padding!” Clinkety-clink! Another layer, then another. Now Bimble is as round as a beach ball, and only his nose pokes out.',
  'Then a breeze blows through Hammock Hollow. Bimble wobbles. Bimble tips. Bimble rolls down Wobbly Hill, bounces off a hammock, boing, and plops into the lily pond like a giant dandelion.',
  'Mrs. Quiltsby can’t reach him, because her tail is tangled in star-fluff. But Jink can. He swings from vine to vine, hooks Bimble with his toes and hauls him onto a branch. “Hold on!”',
  'But Bimble can’t hold on. The vine keeps slipping out of his puffy mittens. {name} looks closely and asks, “What if Bimble tries with bare paws?” Mrs. Quiltsby goes very quiet.',
  'Slowly, she unpicks one mitten, then the other. Bimble wiggles ten small fingers. He grabs the vine. He pulls. He climbs! Up past the hammock, all the way to the top branch.',
  '“Oh dear,” says Mrs. Quiltsby. “I kept Bimble so safe that he never got to learn. And I fussed so much I hardly noticed Jink.” She gives both twins one big, un-padded hug.',
  'The last thing you need to know: Mrs. Quiltsby still loves star-fluff. She quilted one giant landing mat under the Big Fig, for falling off and trying again. (The postman bat has a padded mailbag.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is everything you need to know about Mrs. Mirelda Quiltsby. She is a capuchin monkey, the best quilter in Hammock Hollow, and she wears a silver thimble on every finger. Clinkety-clink! {name} lives in the very next tree.',
  'Rule one: Mrs. Quiltsby loves her twins. Bimble is her precious little pumpkin, and she tucks him in twice a night. Jink is, well, “Oh, Jink is fine.” (In the picture, Jink is hanging upside down, eating a mango.)',
  'Rule two: Mrs. Quiltsby loves to quilt. She has quilted the doorknob, the banana bunch, the bird bath and the branch outside her window. If something stands still for long enough, it gets a padded jacket.',
  'Rule three, the most important rule of all: NEVER give Mrs. Quiltsby a whole roll of star-fluff. Star-fluff is the puffiest, squishiest stuffing in the galaxy. One roll, and she will want to pad everything.',
  'So of course, on Tuesday morning, a bat in a postman’s cap flaps up to the door with an enormous parcel. “One roll of star-fluff,” he yawns. “Sign here, please.” {name} reads the label and gulps.',
  'Mrs. Quiltsby’s thimbles go clinkety-clink, faster and faster. By lunchtime, Bimble is wearing a puffy star-fluff suit, puffy mittens and a puffy helmet. “Safe as a cloud!” she says. Bimble cannot bend his elbows.',
  'Rule four: on Thursdays, little capuchins learn to climb the Big Fig. Jink scrambles up in a flash. Bimble reaches for the bark, but his puffy mittens just slide off. Fwump. He lands softly on his bottom.',
  '“Oh, my precious pumpkin!” cries Mrs. Quiltsby. “You need more padding!” Clinkety-clink! She sews on another layer, then another. Now Bimble is as round as a beach ball, and only his nose pokes out.',
  'Then a breeze blows through Hammock Hollow. Bimble wobbles. Bimble tips. Bimble rolls down Wobbly Hill, bounces off a hammock, boing, and plops into the lily pond, where he floats like a giant dandelion.',
  'Mrs. Quiltsby cannot reach him, because her tail is tangled in a mountain of star-fluff. But Jink can. He swings from vine to vine, hooks Bimble with his toes and hauls him onto a low branch. “Hold on!”',
  'But Bimble cannot hold on. The vine keeps slipping out of his puffy mittens. {name} looks closely and asks the question nobody has asked yet. “What if Bimble tries it with bare paws?” Mrs. Quiltsby goes very quiet.',
  'Slowly, she unpicks one mitten, then the other. Bimble wiggles ten small fingers. He grabs the vine. He pulls. He climbs! Up past the lily pads, up past the hammock, all the way to the top branch.',
  '“Oh dear,” says Mrs. Quiltsby softly. “I was so busy keeping Bimble safe that I never let him learn anything. And I was so busy fussing that I hardly noticed Jink.” She gives both twins one big, un-padded hug.',
  'Here is the last thing you need to know. Mrs. Quiltsby still loves star-fluff. She used every scrap to quilt one giant landing mat under the Big Fig, for falling off and trying again. (The postman bat now has a padded mailbag.)',
];

export default {
  id: 'never-give-mrs-quiltsby-star-fluff',
  title: 'Never Give Mrs. Quiltsby a Roll of Star-Fluff',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'silly-rules',
  touches: ['pile-up', 'oops-to-wow'],
  source: {
    tale: 'The Monkeys and Their Mother',
    origin: 'Aesop’s Fables (Townsend no. 163)',
  },
  blurb:
    'Here is everything you need to know about Mrs. Quiltsby, the capuchin who pads doorknobs. Rule three: NEVER give her star-fluff. Guess what the postman bat just delivered? Soon her favourite twin is a bouncing ball, and only {name} thinks to ask about paws.',
  lesson:
    'Too much fussing can stop little ones learning: hugs are lovely, but let them try things for themselves.',
  artStyle:
    'Cosy, busy picture-book art in quilted fabric collage with visible running stitches and button details, laid over soft gouache backgrounds, like a patchwork come to life. Palette: mango orange, fig purple, leaf green and a pale lilac sky with two small moons over Hammock Hollow, a jungle valley strung with stripy hammocks, the huge twisty Big Fig tree, round Wobbly Hill and a lily pond. Mrs. Mirelda Quiltsby is a slim brown-and-cream capuchin monkey with a tuft of cream hair on top, a patchwork apron stuffed with thread spools, and a tiny silver thimble on every finger that clinks; everything near her (doorknob, bananas, bird bath) wears a little padded jacket. Bimble is a small capuchin twin who, after page 6, wears a puffy white star-fluff suit with mittens and a round helmet that grows into a ball with only his pink nose poking out. Jink, his twin, is a scruffy capuchin with a torn knee patch and a mango, usually upside down or mid-swing. The postman bat is sleepy, in a crooked blue cap, carrying a parcel labelled STAR-FLUFF: HANDLE WITH CARE; at the end his mailbag is quilted.',
  scenes: [
    'Hammock Hollow under two moons; Mrs. Quiltsby on her porch sewing, a silver thimble on every finger; the child waving from the next tree.',
    'Mrs. Quiltsby tucking Bimble in with two quilts; Jink in the background hanging upside down from a branch, eating a mango.',
    'A doorknob, a banana bunch, a bird bath and a branch, all wearing little padded jackets with stitches.',
    'A big warning sign in the style of a rulebook: a roll of star-fluff with a red cross over it, and Mrs. Quiltsby’s eyes sparkling at it.',
    'A sleepy bat in a crooked postman’s cap holding out an enormous parcel; the child reading the label STAR-FLUFF and gulping.',
    'Thimbles flying; Bimble in a puffy suit, mittens and helmet, arms sticking straight out; Mrs. Quiltsby beaming.',
    'Climbing class at the Big Fig: Jink halfway up in a flash, Bimble’s puffy mittens sliding down the bark, fwump.',
    'Bimble now as round as a beach ball, only his nose poking out; Mrs. Quiltsby sewing on yet another layer.',
    'Bimble rolling down Wobbly Hill, bouncing off a stripy hammock, then floating in the lily pond like a giant dandelion.',
    'Mrs. Quiltsby tangled in a mountain of star-fluff; Jink swinging vine to vine and hooking Bimble with his toes.',
    'Bimble on a low branch, the vine slipping out of his puffy mittens; the child pointing at his paws, asking.',
    'Mitten by mitten unpicked; Bimble with bare paws climbing up past the hammock to the top branch, grinning.',
    'Mrs. Quiltsby hugging both twins at once, no padding, Jink surprised and pleased.',
    'A giant quilted landing mat under the Big Fig; both twins jumping onto it; the bat flying past with a padded mailbag.',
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
      ask: 'The star-fluff is here! What should {name} do with it: hide it in a bush, or sit on it?',
      options: [
        {
          icon: '🌿',
          label: 'Hide it in a bush',
          line: '{name} hides the parcel in a bush. But Mrs. Quiltsby finds it in two seconds.',
        },
        {
          icon: '🪑',
          label: 'Sit on it',
          line: '{name} sits right on the parcel. But Mrs. Quiltsby finds it in two seconds.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Bimble is out of the pond! How should {name} cheer: a big clap, or a monkey hoot?',
      options: [
        {
          icon: '👏',
          label: 'A big clap',
          line: '{name} claps and claps. Then {name} spots a problem.',
        },
        {
          icon: '🐒',
          label: 'A monkey hoot',
          line: '“Hoo-hoo-hoo!” hoots {name}. Then {name} spots a problem.',
        },
      ],
    },
  ],
} satisfies StarterStory;
