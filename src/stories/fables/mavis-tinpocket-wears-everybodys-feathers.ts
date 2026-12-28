import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Plain Mavis.',
  'What to wear? Blue!',
  'What to wear? Red!',
  'What to wear? Pink!',
  'GRUMBLE! Fox!',
  '“Pretty bird! Twirl?” Whoops!',
  '“Pretty bird! Bow?” Whoops!',
  '“Pretty bird! Sing?” Uh-oh.',
  'CAAAW! Cheese drops!',
  'Oh, Mavis.',
  'What can YOU do?',
  'Shiny! Splash! Found!',
  'A ribbon for Mavis!',
  '“Pretty bird?” “Nice try!”',
  '“Just ask!” Share!',
  'My OWN feathers!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a feather parade today! {name} meets Mavis. She’s a small gray bird. “I’m so plain,” she says.',
  'Mavis, what will you wear? The peacock drops a blue feather. She sticks it on with candy!',
  'Mavis, what will you wear? The parrot drops a red feather. She sticks that on too!',
  'Mavis, what will you wear? The flamingo drops a pink feather. Stick! Now she’s so many colors!',
  'Mavis looks so fancy! She has some cheese in her beak. GRUMBLE! Here comes a hungry fox.',
  '“Pretty bird, can you twirl?” asks the fox. Mavis twirls around. Whoops! The blue feather falls off!',
  '“Pretty bird, can you bow?” Mavis bows down low. Whoops! The red feather falls off!',
  'The fox doesn’t look at the feathers. He looks at the cheese! {name} sees that. “Pretty bird, can you sing?”',
  'Mavis opens her beak to sing. “CAAAW!” The cheese falls out! SNAP! The fox gets it. It was a trick!',
  'The pink feather falls off too. “That’s mine!” say the other birds. They take their feathers back. Now Mavis is plain again.',
  '“Mavis, what are YOU good at?” asks {name}. Mavis doesn’t know. “I lost my glasses!” calls the judge.',
  'Nobody can find them. But Mavis always sees shiny things. There they are, in the water! Splash! She gets them!',
  '“Mavis wins the prize!” says the judge. “She has the best eyes of all!” She didn’t need fancy feathers.',
  'GRUMBLE! “Pretty bird, can you twirl?” asks the fox. Now he wants her candy! “No!” says Mavis. “You can’t trick me again!”',
  '“I’m sorry,” says the fox. “I’m just hungry.” “Then just ask me,” says Mavis. So he asks, and she shares.',
  'Mavis, what will you wear? “My own gray feathers!” In the sun, they shine like silver. {name} claps for her!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Feather Parade day! {name} meets Mavis Tinpocket, a grey jackdaw. “Look at me,” she sighs. “Plain as porridge.”',
  'Mavis, Mavis, what will you wear? A peacock sneezes. A blue feather floats down! Stick! On it goes with a toffee.',
  'Mavis, Mavis, what will you wear? A parrot shakes. A red feather floats down! Stick! On it goes.',
  'Mavis, Mavis, what will you wear? A flamingo scratches. A pink feather floats down! Stick! Now Mavis is a rainbow.',
  'Mavis struts about with moon cheese in her beak. Then, GRUMBLE! A hungry fox strolls up.',
  '“Pretty bird, pretty bird, what can you do? Can you twirl?” Mavis twirls. Whoops! The blue feather flies off.',
  '“Pretty bird, pretty bird, can you bow?” Mavis bows low. Whoops! The red feather drops off.',
  '{name} notices that the fox never looks at the feathers, only at the cheese. “Pretty bird, can you sing?”',
  '“CAAAW!” Down drops the cheese, and SNAP! The fox catches it. Whoops! Off floats the pink feather too.',
  '“Mine!” says the peacock. “Mine!” says the parrot. “Mine!” says the flamingo. Mavis is plain again.',
  '“Mavis, Mavis, what can YOU do?” asks {name}. Mavis doesn’t know. Then the heron judge wails, “My glasses!”',
  'Nobody can find them. But Mavis never misses anything shiny. Glint! There, in the fountain! Splash! Got them!',
  'The judge puts on the glasses. “The prize goes to Mavis, the bird with the sharpest eyes, in her very own feathers!”',
  'GRUMBLE. “Pretty bird, pretty bird, can you twirl?” Mavis hides her toffees. “Nice try, Fox. Not twice!”',
  'The fox looks at his paws. “Sorry. I was just hungry.” “Then just ask,” says Mavis. So he asks, and they share.',
  'Mavis, Mavis, what will you wear? “My own grey feathers!” And in the sun, {name} sees them shine like silver.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Feather Parade day in Moonberry Square, and the finest bird wins a ribbon. {name} meets Mavis Tinpocket, a grey jackdaw. “Look at me,” she sighs. “Plain as porridge.”',
  'Mavis, Mavis, what will you wear? A peacock sneezes, and a blue feather floats down! Mavis sticks it on with a honey toffee from her pocket.',
  'Mavis, Mavis, what will you wear? A parrot shakes, and a red feather floats down! Stick! On it goes, next to the blue one.',
  'Mavis, Mavis, what will you wear? A flamingo scratches, and a pink feather floats down! Stick! Now Mavis is a rainbow. “Nobody will know it’s plain old me,” she whispers.',
  'Mavis struts about with her lunch, a wedge of moon cheese, in her beak. Then, GRUMBLE! A skinny fox in a purple waistcoat strolls up.',
  '“Pretty bird, pretty bird, what can you do? Such feathers! Can you twirl?” Mavis twirls round and round. Whoops! The blue feather flies off and floats back to the peacock.',
  '“Pretty bird, pretty bird, can you bow?” Mavis bows very low. Whoops! The red feather drops off and flutters back to the parrot. The fox’s tummy grumbles again.',
  '{name} notices something. The fox never looks at the feathers. Only at the cheese. “Pretty bird, a bird so fine must have the finest voice,” he purrs. “Can you sing?”',
  'Mavis opens her beak wide. “CAAAAW!” Down drops the cheese, and SNAP! The fox catches it. Whoops! Off floats the pink feather too, all the way back to the flamingo.',
  '“My feather!” says the peacock. “Mine!” says the parrot. “Mine!” says the flamingo. And there stands Mavis, plain and grey, with no lunch.',
  '{name} asks, “Mavis, Mavis, what can YOU do?” Mavis shrugs. She doesn’t know. Then the old heron judge flaps and wails, “Oh no! I’ve lost my glasses! I can’t judge a thing!”',
  'Nobody can find them. But Mavis can never walk past anything shiny. Glint! There, at the bottom of the fountain! Splash! Up she pops with the glasses.',
  'The judge puts on the glasses and peers around. “The silver ribbon goes to Mavis Tinpocket,” she says, “the bird with the sharpest eyes, in her very own feathers!”',
  'Then, GRUMBLE. “Pretty bird, pretty bird, what a ribbon! Can you twirl?” Mavis tucks her toffees deep in her pocket. “Nice try, Mr. Smarmsworth. Sweet words won’t get my lunch twice.”',
  'The fox looks at his paws. “Sorry. I was just very hungry.” “Then just ask,” says Mavis. So he asks, politely, and they share the toffees on the fountain step.',
  'Mavis, Mavis, what will you wear? “My own grey feathers!” And when the sun comes out, {name} sees something nobody noticed before. They shine like silver.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Feather Parade day in Moonberry Square! {name} meets Mavis Tinpocket, a small grey jackdaw with one tuft that sticks straight up. “Look at me,” she sighs. “Plain as porridge.”',
  'Mavis, Mavis, what will you wear? A peacock gives an enormous sneeze, and a blue feather floats down! Mavis sticks it on with a honey toffee from her pocket, which is always a bit sticky.',
  'Mavis, Mavis, what will you wear? A parrot gives a shake, and a red feather floats down! Stick! On it goes, right next to the blue one. Mavis gives it a proud pat.',
  'Mavis, Mavis, what will you wear? A flamingo has a scratch, and a pink feather floats down! Stick! Now Mavis is a rainbow. “Nobody will ever know it’s plain old me,” she whispers.',
  'Mavis struts about with her lunch, a wedge of moon cheese, in her beak. Then, GRUMBLE! A skinny fox in a shiny purple waistcoat strolls up, combing his whiskers. It’s Gideon Smarmsworth.',
  '“Pretty bird, pretty bird, what can you do? Such dazzling feathers! Surely you can twirl?” Mavis twirls round and round. Whoops! The blue feather flies off and floats back to the peacock.',
  '“Pretty bird, pretty bird, can you bow?” Mavis bows very, very low. Whoops! The red feather drops off and flutters back to the parrot. The fox’s tummy grumbles even louder.',
  '{name} notices something important. The fox never once looks at the feathers. Only at the cheese. “Pretty bird, a bird so fine must have the finest voice,” he purrs. “Will you sing?”',
  'Mavis puffs up proudly and opens her beak wide. “CAAAAAW!” Down drops the cheese, and SNAP! The fox catches it. Whoops! Off floats the pink feather too, all the way back to the flamingo.',
  '“My feather!” says the peacock. “Mine!” says the parrot. “Mine!” says the flamingo. And there in the middle of the square stands Mavis, plain and grey, with no lunch and a droopy tuft.',
  '{name} asks, “Mavis, Mavis, what can YOU do?” Mavis shrugs. She really doesn’t know. Then Judge Ophelia, the old heron, flaps and wails, “Oh no! I’ve lost my glasses! I can’t judge a thing!”',
  'Everyone looks under benches and in hats. Nobody finds them. But Mavis can never, ever walk past anything shiny. Glint! There, at the bottom of the fountain! Splash! Up she pops with the glasses.',
  'Judge Ophelia puts on the glasses and peers around. “The silver ribbon goes to Mavis Tinpocket,” she says, “the bird with the sharpest eyes in town, in her very own feathers!”',
  'Then, GRUMBLE. “Pretty bird, pretty bird, what a ribbon! Can you twirl?” Mavis tucks her toffees deep into her pocket. “Nice try, Mr. Smarmsworth. Sweet words won’t get my lunch twice.”',
  'The fox looks down at his paws. “Sorry. I was just very, very hungry.” “Then next time, just ask,” says Mavis. So he asks, very politely, and they share the toffees on the fountain step.',
  'Mavis, Mavis, what will you wear? “My own grey feathers!” And when the sun comes out, {name} sees something nobody noticed before. Mavis’s plain grey feathers shine like silver.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Feather Parade day in Moonberry Square! {name} meets Mavis Tinpocket, a small grey jackdaw with one tuft that sticks straight up and a pocket full of buttons. “Look at me,” she sighs. “Plain as porridge.”',
  'Mavis, Mavis, what will you wear? A peacock on the bandstand gives an enormous sneeze, and a blue feather floats down! Mavis sticks it on with a honey toffee from her pocket, which is always, always a bit sticky.',
  'Mavis, Mavis, what will you wear? A parrot on the lamppost gives a wiggly shake, and a red feather floats down! Stick! On it goes, right next to the blue one. Mavis gives it a proud little pat.',
  'Mavis, Mavis, what will you wear? A flamingo by the fountain has a good long scratch, and a pink feather floats down! Stick! Now Mavis is a rainbow. “Nobody will ever know it’s plain old me,” she whispers.',
  'Mavis struts up and down with her lunch, a wedge of moon cheese, in her beak. Then, GRUMBLE! A skinny fox in a shiny purple waistcoat strolls up, combing his whiskers. It’s Gideon Smarmsworth, and his tummy is very loud.',
  '“Pretty bird, pretty bird, what can you do?” he purrs. “Such dazzling feathers! Surely a bird like you can twirl?” Mavis twirls round and round and round. Whoops! The blue feather flies off and floats back to the peacock.',
  '“Pretty bird, pretty bird, can you bow, like a queen?” Mavis bows very, very low, nearly to her toes. Whoops! The red feather drops off and flutters back to the parrot. The fox’s tummy grumbles even louder.',
  '{name} notices something important. The fox never once looks at the feathers. Only at the cheese, and he keeps licking his lips. “Pretty bird, a bird so fine must have the finest voice in the world,” he purrs. “Will you sing?”',
  'Mavis puffs up proudly, shuts her eyes and opens her beak wide. “CAAAAAW!” Down drops the cheese, and SNAP! The fox catches it neatly. Whoops! Off floats the pink feather too, all the way back to the flamingo.',
  '“My feather!” says the peacock. “Mine!” says the parrot. “Mine, thank you!” says the flamingo. And there in the middle of the square stands Mavis, plain and grey, with no lunch and a very droopy tuft.',
  '{name} asks, “Mavis, Mavis, what can YOU do?” Mavis shrugs. She really doesn’t know. Then Judge Ophelia, the tall old heron, flaps her wings and wails, “Oh no! I’ve lost my glasses! I can’t judge a single thing!”',
  'Everyone looks under benches and inside hats. Nobody finds them. But Mavis can never, ever walk past anything shiny. Glint! There, at the very bottom of the fountain! Splash! Up she pops with the glasses, and a lost key too.',
  'Judge Ophelia puts on the dripping glasses and peers around the square. “The silver ribbon goes to Mavis Tinpocket,” she says, “the bird with the sharpest eyes in town, wearing her very own feathers!” Everyone cheers.',
  'Then, GRUMBLE. “Pretty bird, pretty bird, what a ribbon! Surely you can twirl?” Mavis tucks her toffees deep into her pocket. “Nice try, Mr. Smarmsworth. Sweet words are lovely, but they won’t get my lunch twice.”',
  'The fox looks down at his paws. His tummy grumbles. “Sorry. I was just very, very hungry.” “Then next time, just ask,” says Mavis. So he asks, very politely, and they share the toffees on the fountain step.',
  'Mavis, Mavis, what will you wear? “My own grey feathers, and my ribbon!” And when the sun comes out, {name} sees something nobody noticed before. Mavis’s plain grey feathers shine like silver. Not so plain after all.',
];

export default {
  id: 'mavis-tinpocket-wears-everybodys-feathers',
  title: 'Mavis Tinpocket Wears Everybody’s Feathers',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'repeat-predict',
  touches: ['shout-along', 'oops-to-wow'],
  source: {
    tale: 'The Fox and the Crow + The Vain Jackdaw',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Mavis the jackdaw thinks she is plain as porridge, so she borrows a blue feather, a red one and a pink one. Then a very polite fox with a very loud tummy asks her to twirl, to bow and to sing. {name} can guess what falls off next.',
  lesson:
    'When someone flatters you, check what they want. And your own feathers are the best ones to wear.',
  artStyle:
    'Cut-paper collage with real feather and fabric textures, bright and busy like a festival poster, with a clear guessing game on every page (the next feather’s owner is always visible somewhere before it drops). Moonberry Square is a round cobbled square with a stone fountain, a striped bandstand, a curly lamppost, strings of bunting and a pale daytime moon over the rooftops. Mavis Tinpocket is a small grey jackdaw with pale silver-blue eyes, one tuft on her head that sticks straight up, and a little brown waistcoat with one bulging pocket full of buttons, bottle tops and honey toffees in gold wrappers; the borrowed feathers (one blue-green peacock eye, one red parrot feather, one pink flamingo feather) are stuck on crookedly with blobs of toffee. Gideon Smarmsworth is a long, skinny fox in a shiny purple waistcoat a size too big, with a comb in his top pocket; little zigzag lines by his tummy show every GRUMBLE. Judge Ophelia Wadebury is a tall, stooped heron in a judge’s sash, with round glasses on a chain (and squinting without them). The peacock, the parrot and the flamingo watch from the bandstand, the lamppost and the fountain. Palette: cobble grey, bunting red and yellow, peacock teal, flamingo pink, with Mavis’s grey turning to soft silver in the final sunshine.',
  scenes: [
    'Moonberry Square hung with bunting; the child meets small grey Mavis, tuft up, looking glumly at her reflection in the fountain.',
    'A peacock on the bandstand mid-sneeze; a blue feather drifting down; Mavis unwrapping a honey toffee to stick it on.',
    'A parrot on the lamppost shaking; a red feather falling; Mavis patting it on, toffee blob showing.',
    'A flamingo scratching by the fountain; a pink feather landing; Mavis now a lopsided rainbow, whispering behind her wing.',
    'Mavis strutting with a big wedge of moon cheese in her beak; skinny Gideon in his purple waistcoat strolling in, zigzag grumble lines by his tummy.',
    'Mavis twirling like a top; the blue feather spinning off back toward the peacock, who catches it.',
    'Mavis bowing to her toes; the red feather fluttering back to the parrot; the fox’s eyes fixed on the cheese.',
    'The child pointing at the fox’s eyes on the cheese; the fox purring with one paw on his heart.',
    'Mavis singing with eyes shut, CAAAW in big letters; the cheese dropping into the fox’s paws; the pink feather floating away.',
    'The three birds holding their feathers; plain grey Mavis alone in the middle of the square, tuft drooping, toffee crumbs stuck to her.',
    'The child asking Mavis a question; behind them Judge Ophelia the heron squinting and flapping, glasses gone.',
    'Everyone searching under benches and in hats; Mavis diving into the fountain with a splash, glasses and a lost key in her beak.',
    'Judge Ophelia in dripping glasses pinning a silver ribbon on grey Mavis; the crowd cheering.',
    'Gideon back again, tummy grumbling, clasping his paws; Mavis tucking her toffees into her pocket with a knowing look.',
    'Gideon and Mavis sitting on the fountain step sharing gold-wrapped toffees; the fox looking sheepish.',
    'The sun bursting out; Mavis’s grey feathers shining silver, ribbon on her chest; the child and all the birds admiring her.',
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
      ask: 'Where should Mavis stick the blue feather, {name}: on her tail, or on her head?',
      options: [
        {
          icon: '🪶',
          label: 'On her tail',
          line: 'On the tail it goes, waggling like a fan.',
        },
        {
          icon: '👑',
          label: 'On her head',
          line: 'On the head it goes, bobbing like a flag.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Poor Mavis. How should {name} cheer her up: a big hug, or a silly dance?',
      options: [
        {
          icon: '🤗',
          label: 'A big hug',
          line: 'A big, warm hug for Mavis. Her tuft lifts, just a little.',
        },
        {
          icon: '💃',
          label: 'A silly dance',
          line: 'A silly chicken dance for Mavis. Her tuft lifts, just a little.',
        },
      ],
    },
  ],
} satisfies StarterStory;
