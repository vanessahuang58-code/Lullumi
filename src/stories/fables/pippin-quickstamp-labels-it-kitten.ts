import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Ready, {name}?” “Ready!”',
  '“BOOT!” “Watering can.”',
  '“KITTEN!” “Hmm.”',
  '“Puppy?” “Hmm.”',
  '“Not with hens!” Crunch.',
  '“A bunny!” “Hmm.”',
  'Ball! ZOOM!',
  'SQUAWK! Feathers!',
  '“It’s a chaser.”',
  'Roll, ball! Out!',
  '“Aroo?” “AROOOO!”',
  'Mama wolf! Hug!',
  'Biscuits! Hmph.',
  '“BASKET!” “Yes!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is where lost things go. {name} helps two friends here. Pippin the rabbit looks at things. Delvetta the mole can’t see well, so she feels them.',
  'They put a label on each thing. “It’s a BOOT!” says Pippin. Delvetta feels it with her nose. “No, it’s a watering can,” she says.',
  'Pippin has a basket with something fluffy in it. “It’s a KITTEN!” he says. “Hmm,” says Delvetta. “Let me feel it.”',
  '“It has big paws and a long nose,” she says. “That’s not a kitten.” “Then it’s a puppy!” says Pippin. “Maybe. I can’t tell.”',
  '“But don’t put it with the hens,” says Delvetta. “It’s so sweet!” says Pippin. Crunch! It’s chewing on the basket.',
  '“I know! I’ll make it look like a bunny!” Pippin puts bunny ears on it, and a fluffy tail. “Hmm,” says Delvetta.',
  '“See? It’s a bunny!” “Wait and see,” says Delvetta. Then a ball rolls by. ZOOM! The little one runs after it!',
  'It runs right into the henhouse, where the hens live! SQUAWK! Feathers fly, and the hens jump up on the roof. Oh no!',
  '“Is it being bad?” asks Pippin. “No,” says Delvetta. “It just loves to run after things. You can’t change that with bunny ears!”',
  '{name} has an idea. It runs after things that roll! So {name} rolls the ball out of the gate. Zoom! Out it runs.',
  '“Aroo!” says the little one. “AROOOO!” says someone far away. “Now I know!” says Delvetta. “It’s a baby wolf!”',
  'A big wolf runs up. It’s his mama! “Scramble! There you are!” She gives him a big hug.',
  '“He loves to run after things,” she says. “I’m teaching him to run after balls, not hens.” She gives everyone cookies.',
  'Now Pippin shuts his eyes, and he feels something. “Is it a BASKET?” “Yes!” says Delvetta. You can’t just look. You have to feel too!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Lost and Found Burrow, {name} helps two friends. Delvetta the mole feels things. Pippin the rabbit looks. It’s where lost things wait for their owners.',
  '“A BOOT!” says Pippin, stamping a label. Delvetta feels it with her starry nose. “It’s a watering can, Pippin.”',
  'Pippin hops in with a basket. Inside is a fluffy grey bundle. “A KITTEN!” “Hmm,” says Delvetta. “Let me feel.”',
  '“Big paws. Pointy ears. A long nose.” “A puppy, then!” “Maybe a fox cub. Maybe a wolf pup. I can’t tell.”',
  '“But whatever it is, don’t put it in with the hens.” “Look at its sweet face!” “I don’t need to. Listen.” Crunch! It’s chewing the basket!',
  '“I know!” says Pippin. “We’ll make it a bunny!” He adds ears and a fluffy tail. “Hmm,” says Delvetta.',
  '“See? A perfect bunny!” says Pippin. “Wait for it,” says Delvetta. A ball rolls past. ZOOM! Off goes the pup.',
  'Straight into the henhouse! SQUAWK! Feathers fly, and the hens flap up onto the roof. “Oh no!” cries Pippin. The bunny ears didn’t trick the hens at all.',
  '“Is it being naughty?” asks Pippin. “No,” says Delvetta. “It’s being itself. Some little ones are chasers.” Bunny ears can’t change that.',
  '{name} spots that the pup chases anything that rolls, and rolls the ball out of the gate. Zoom! Out comes the pup.',
  'The pup lifts its nose. “Aroo!” From the hill comes a big “AROOOO!” “Now I can tell,” says Delvetta. “Wolf pup.” That’s his family calling!',
  'A big wolf in a flowery apron runs up. “Scramble! There you are!” She scoops him into a floury hug. So that’s who lost him!',
  '“He’s a chaser,” says Mrs Grizzlewood. “We’re teaching him to chase balls only.” She hands out biscuits, even to the hens.',
  'Pippin shuts his eyes and feels the basket. “BASKET?” “Yes!” says Delvetta. Then he labels her: BEST FRIEND. “Correct.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Deep in the Lost and Found Burrow under Pebblehump Hill, {name} helps two friends sort things. Delvetta Loamley the mole can’t see, but she can feel anything. Pippin Quickstamp the rabbit looks, and labels.',
  '“A BOOT!” says Pippin, stamping a label on it. Delvetta feels it with her starry pink nose. “It has a spout, Pippin. It’s a watering can.” “…Oh.”',
  'Pippin hops in with a basket. Inside is a fluffy grey bundle with its eyes closed. “A KITTEN!” he says, already stamping. “Hmm,” says Delvetta. “Let me feel first.”',
  '“Big paws. Pointy ears. A long nose. Sharp little teeth.” “A puppy, then!” says Pippin. “Maybe a fox cub,” says Delvetta. “Maybe a wolf pup. I can’t tell which yet.”',
  '“But one thing I can tell: whatever it is, don’t put it in with the hens.” “But look at its sweet little face!” “I don’t need to look, Pippin. Listen.” Crunch! It’s eating the label stamp.',
  '“I know!” says Pippin. “We’ll make it a bunny! Then it can live in the Bunny Burrow.” He adds paper ears, a cotton tail and a bib that says BUNNY. “Hmm,” says Delvetta.',
  '“See? A perfect bunny,” says Pippin. “Wait for it,” says Delvetta. Then a red ball rolls past the door. The pup’s ears go up. ZOOM! Off it goes, cotton tail flying.',
  'Straight into the henhouse! SQUAWK! Feathers fly everywhere, and all the hens flap up onto the roof. “Oh no, oh no, oh NO!” cries Pippin. “Told you,” says Delvetta.',
  '“Is it being naughty?” asks Pippin. “No,” says Delvetta. “It isn’t hurting anyone. It’s being itself. A chaser chases, even in bunny ears. Ears on top don’t change what’s inside.”',
  '{name} watches closely and notices something: the pup chases anything that rolls. So {name} rolls the ball out of the gate. Zoom! Out comes the pup, and the hens can breathe.',
  'The pup lifts its nose. “Aroo!” From far up the hill comes a big “AROOOOO!” “Was that…?” whispers Pippin. “Now I can tell,” says Delvetta. “It’s a wolf pup.”',
  'A big wolf in a flowery apron, flour on her paws, comes running. “Scramble! There you are!” She scoops him up into a floury hug. The bunny ears fall off.',
  '“He’s a chaser, my Scramble,” says Mrs Grizzlewood. “We’re teaching him to chase balls only.” She hands out oat biscuits, even to the hens on the roof. “Hmph,” say the hens, crunching.',
  'Pippin shuts his eyes and feels the empty basket. “BASKET?” “Yes!” says Delvetta. “Now you’re learning.” Then Pippin stamps a label on Delvetta: BEST FRIEND. “Hmm,” she says. “Correct.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Deep in the Lost and Found Burrow under Pebblehump Hill, {name} helps two friends sort lost things. Delvetta Loamley the mole can’t see, but she can feel anything. Pippin Quickstamp the rabbit looks, and labels, very fast.',
  '“A BOOT!” says Pippin, stamping a label on it. Delvetta feels it all over with her starry pink nose. “It has a spout and a handle, Pippin. It’s a watering can.” Pippin looks at it. “…Oh.”',
  'Pippin hops in with a basket from the gate. Inside is a fluffy grey bundle with its eyes squeezed shut. “A KITTEN!” he says, already stamping. “Hmm,” says Delvetta. “Let me feel it first.”',
  '“Big paws. Pointy ears. A long nose. Sharp little teeth.” “A puppy, then!” says Pippin. “Maybe a fox cub,” says Delvetta slowly. “Maybe a wolf pup. I can’t tell which one yet.”',
  '“But I can tell you one thing: whatever it is, don’t put it in with the hens.” “But look at its sweet little face!” “I don’t need to look, Pippin. Listen.” Crunch, crunch! It’s eating the label stamp.',
  '“I know!” says Pippin. “We’ll make it a bunny! Then it can live in the Bunny Burrow with my cousins.” He adds paper ears, a cotton tail and a little bib that says BUNNY. “Hmm,” says Delvetta.',
  '“See? A perfect bunny,” says Pippin proudly. “Wait for it,” says Delvetta. Then a red ball rolls slowly past the door. The pup’s real ears go up. ZOOM! Off it goes, cotton tail flying.',
  'Straight into the henhouse! SQUAWK! Feathers fly everywhere, eggs wobble, and all the hens flap up onto the roof. “Oh no, oh no, oh NO!” cries Pippin, hopping on the spot. “Told you,” says Delvetta.',
  '“Is it being naughty?” asks Pippin. “No,” says Delvetta. “Hear that? Yips and a wagging tail. It isn’t hurting anyone. It’s just being itself. A chaser chases, even in bunny ears. Ears on top don’t change what’s inside.”',
  '{name} watches closely and notices something: the pup chases anything that rolls. So {name} rolls the red ball right out of the gate. Zoom! Out comes the pup, and the hens can finally breathe.',
  'The pup lifts its nose to the sky. “Aroo!” From far up the hill comes a big, deep “AROOOOO!” “Was that… a wolf?” whispers Pippin. “Now I can tell,” says Delvetta, smiling. “It’s a wolf pup.”',
  'Down the hill comes a big wolf in a flowery apron, flour on her paws from baking. “Scramble! There you are!” She scoops him up into a floury hug, and the paper bunny ears drop off.',
  '“He’s a chaser, my Scramble,” says Mrs Grizzlewood. “We’re teaching him to chase balls only.” She hands out warm oat biscuits, even to the hens on the roof. “Hmph,” say the hens, crunching anyway.',
  'Pippin shuts his eyes tight and feels the empty basket all over. “BASKET?” “Yes!” says Delvetta. “Now you’re learning.” Then Pippin stamps one last label and sticks it on Delvetta: BEST FRIEND. “Hmm,” she says. “Correct.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Deep in the Lost and Found Burrow under Pebblehump Hill, lit by little fallen-star lamps, {name} helps two friends sort lost things. Delvetta Loamley the mole can’t see, but she can feel anything. Pippin Quickstamp the rabbit looks, and labels, very fast.',
  '“A BOOT!” says Pippin, stamping a label on it, thunk. Delvetta feels it all over with her starry pink nose. “It has a spout and a handle, Pippin. It’s a watering can.” Pippin looks at it for a long time. “…Oh.”',
  'Pippin hops in with a basket someone left by the gate. Inside is a fluffy grey bundle with its eyes squeezed shut. “A KITTEN!” he announces, already stamping. “Hmm,” says Delvetta, holding up a paw. “Let me feel it first.”',
  '“Big paws. Pointy ears. A long nose. Sharp little teeth.” “A puppy, then!” says Pippin. “Maybe a fox cub,” says Delvetta slowly, “or maybe a wolf pup. They feel very alike when they’re small. I can’t tell which one yet.”',
  '“But I can tell you one thing: whatever it is, don’t put it in with the hens.” “But look at its sweet little face!” “I don’t need to look, Pippin. Listen.” Crunch, crunch, crunch! It is happily eating the label stamp.',
  '“I know!” says Pippin. “We’ll make it a bunny! Then it can live in the Bunny Burrow with my cousins.” He adds paper ears, a cotton-wool tail and a little bib that says BUNNY in big letters. “Hmm,” says Delvetta.',
  '“See? A perfect bunny,” says Pippin proudly. “Wait for it,” says Delvetta. Then a red ball rolls slowly past the door. The pup’s real ears shoot up behind the paper ones. ZOOM! Off it goes, cotton tail flying.',
  'Straight into the henhouse! SQUAWK! Feathers fly everywhere, eggs wobble in their nests, and all the hens flap up onto the roof. “Oh no, oh no, oh NO!” cries Pippin, hopping on the spot. “Told you,” says Delvetta.',
  '“Is it being naughty?” asks Pippin. “No,” says Delvetta. “Hear that? Happy yips and a wagging tail. It isn’t hurting anyone. It’s just being itself. A chaser chases, even in bunny ears. Ears on top don’t change what’s inside.”',
  '{name} watches closely and notices something important: the pup only chases things that roll or run. So {name} picks up the red ball and rolls it right out of the gate. Zoom! Out comes the pup, and the hens can finally breathe.',
  'The pup sits, lifts its nose to the sky and goes, “Aroo!” From far up the hill comes a big, deep “AROOOOO!” “Was that… a wolf?” whispers Pippin, ears trembling. “Now I can tell,” says Delvetta, smiling. “It’s a wolf pup.”',
  'Down the hill comes a big grey wolf in a flowery apron, flour on her paws from baking. “Scramble! There you are!” She scoops him up into a floury hug, and the paper bunny ears drop off and float to the ground.',
  '“He’s a chaser, my Scramble, just like his grandpa,” says Mrs Grizzlewood. “We’re teaching him to chase balls only.” She hands out warm oat biscuits, even to the ruffled hens on the roof. “Hmph,” say the hens, crunching anyway.',
  'Pippin shuts his eyes tight and feels the empty basket all over, very slowly. “BASKET?” “Yes!” says Delvetta. “Now you’re learning.” Then Pippin stamps one last label and sticks it gently on Delvetta: BEST FRIEND. “Hmm,” she says. “Correct.”',
];

export default {
  id: 'pippin-quickstamp-labels-it-kitten',
  title: 'Pippin Quickstamp Labels It KITTEN (Delvetta Says Hmm)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'cheeky-and-patient'],
  source: { tale: 'The Blind Man and the Whelp', origin: 'Aesop’s Fables (Townsend no. 234)' },
  blurb:
    'A speedy rabbit labels everything by how it looks. A star-nosed mole who can’t see feels first, and is always right. So when a fluffy “KITTEN” turns up in a basket, she has one rule: not near the hens. Then the bunny ears go on, a ball rolls by, and {name} works out what the pup really is.',
  lesson: 'What someone does shows who they really are, more than how they look or what they wear.',
  artStyle:
    'Chunky, cosy hand-painted clay-and-plasticine look, photographed in warm lamplight, with thumbprint textures and rounded shapes. Palette: earthy browns and moss greens underground, warm amber from the fallen-star lamps, buttery yellow for the hens, with tomato red for the rolling ball. The Lost and Found Burrow is a round underground room under Pebblehump Hill with shelves of odd lost things (a teapot lid, a single mitten, a kite, a watering can) and little glowing fallen-star lamps hanging from roots; a round door opens onto a sunny yard with a henhouse. Delvetta Loamley is an elderly velvety black star-nosed mole with a pink star of twenty-two little feelers on her nose, big pink digging paws, a lavender knitted shawl and a long walking cane with a tiny brass bell on the tip; her eyes are small and closed, and she always looks calm. Pippin Quickstamp is a skinny, springy white rabbit with one brown patch over his eye, a yellow bow tie and a chunky orange label stamper he points at everything; his labels are often wrong in the pictures. Scramble is a round fluffy grey wolf pup with huge paws, wearing paper bunny ears on a headband, a cotton-wool tail and a bib saying BUNNY. Mrs Grizzlewood is a big, soft grey wolf in a flowery apron with flour on her paws. The hens are plump and buttery yellow with red combs.',
  scenes: [
    'The Lost and Found Burrow lit by fallen-star lamps; the child between Delvetta the star-nosed mole in her shawl and Pippin the rabbit with his label stamper.',
    'Pippin stamping BOOT on a watering can; Delvetta feeling the spout with her star nose; the child trying not to laugh.',
    'Pippin holding a basket with a fluffy grey bundle inside, stamper raised, label KITTEN ready; Delvetta with one paw up: “Hmm.”',
    'Delvetta gently feeling the pup’s big paws and long nose with her star nose; Pippin peering over, ears in question marks.',
    'Close-up of the pup crunching Pippin’s orange label stamper; Pippin pointing at its sweet face; Delvetta with her head tilted, listening.',
    'Pippin fitting paper bunny ears, a cotton tail and a BUNNY bib on the pup; Delvetta shaking her head.',
    'The pup in bunny costume sitting sweetly; a red ball rolling past the round door; the pup’s real ears shooting up.',
    'The henhouse in chaos: feathers flying, hens flapping onto the roof, the pup zooming in circles with bunny ears flopping; Pippin hopping in panic.',
    'Delvetta standing calm in the doorway, cane bell ringing, explaining; the pup yipping happily, tail wagging, nobody hurt.',
    'The child rolling the red ball out of the gate; the pup zooming after it; the hens on the roof sighing.',
    'The pup sitting with its nose to the sky howling a tiny “aroo”; a big wolf silhouette on the hill howling back; Pippin’s ears trembling.',
    'Mrs Grizzlewood in a flowery apron scooping the pup into a floury hug; paper bunny ears floating to the ground.',
    'Mrs Grizzlewood handing out oat biscuits from her apron pocket to the child, Pippin, Delvetta and the hens on the roof, who are crunching with cross faces.',
    'Pippin with eyes shut feeling the empty basket; then sticking a BEST FRIEND label on Delvetta’s shawl; Delvetta smiling.',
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
      ask: 'The pup is chewing everything! What should {name} give it instead?',
      options: [
        {
          icon: '🧦',
          label: 'An old sock',
          line: '{name} gives it an old sock. It chews that too.',
        },
        {
          icon: '🦴',
          label: 'A chew stick',
          line: '{name} gives it a chew stick. It chews that too.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} get the pup out of the henhouse?',
      options: [
        {
          icon: '🔴',
          label: 'Use the red ball',
          line: '“I’ve got an idea,” says {name}, picking up the ball.',
        },
        {
          icon: '🏃',
          label: 'Run and call',
          line: '{name} starts to run, then spots the red ball.',
        },
      ],
    },
  ],
} satisfies StarterStory;
