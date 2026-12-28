import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Ringwald here.',
  'Step 1: tricks!',
  'Step 2: friends!',
  'Pomona. “Climb.”',
  'HONK! Bath geese!',
  'Up she goes. Um…',
  'Oops! SPLAT!',
  'Hedgehog? ACHOO! No.',
  'Heron? Flap. No.',
  'Tortoise? Thunk. No.',
  'Bubbles! Help!',
  'The tail, {name}!',
  'Climb! Safe!',
  '“Friend,” says Pomona.',
  'Paws only. Splish!',
  'One trick. One friend.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Ringwald the raccoon. I made this book for you. It tells you how to get away from a bath!',
  'Step 1: Have a hundred tricks. Mine are all on my belt! I have a pogo stick, a fake bush and a rubber duck.',
  'Step 2: Have a hundred friends. I put them all in my Friend Book. If I need help, one of them will help me!',
  'This is Pomona the cat. She lives next door. She has just ONE trick. She only ever says one word. “Climb.”',
  'HONK! Here come three big geese with brushes. They wash anyone who’s dirty. And I’m VERY dirty!',
  'Step 3: Pick a trick. “Climb,” says Pomona. She runs up a tree. But which trick will I pick? I have a fake bush, a pogo stick and lots more!',
  'I hide in my fake bush. The geese wash the bush! I jump on my pogo stick. SPLAT! I fall in the mud.',
  'Step 4: Ask a friend! “Can I hide here?” I ask the hedgehog. “Sorry!” he says. “I’m busy. I’m practicing my sneeze!”',
  '“Hide behind my leg!” says a tall bird. But her leg is as thin as a straw! They can still see me.',
  '“Hide in my shell!” says the tortoise. But only my head fits in there! There’s no room for the rest of me.',
  'Step 5: Oh no, oh no! The geese are all around me! I have a hundred tricks and a hundred friends. But nothing helped!',
  'Then {name} looks up at Pomona in the tree. Her long tail hangs down. “Ringwald! Grab the tail!”',
  '“Climb,” says Pomona. I grab her tail, and I climb up. I’m safe! Her one good trick is better than all of mine.',
  '“But you’re not even in my Friend Book,” I tell her. “Friend,” says Pomona. She’s the one who helped me!',
  'The geese are sad. “We just wanted you to have clean paws for our picnic!” Oh! So I wash my paws. Splish! It’s nice!',
  'Here are my new steps. Have one good trick. Have one good friend. Wash your paws. Now we can have a picnic!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}! I am Ringwald Fiddlesby, the trickiest raccoon in Maple Hollow. This is my how-to book: How to Escape a Bath.',
  'Step 1: Have a hundred tricks. I keep mine on my belt. A pogo stick. A fake bush. A rubber duck. Number 100 is a secret.',
  'Step 2: Have a hundred friends. My Friend Book has a hundred pawprints in it. Lots of friends means lots of help!',
  'This is Auntie Pomona Kinkletail, the cat next door. She has ONE trick. She only ever says one word. “Climb.” Poor thing.',
  'Why escape a bath? The Sudsington Sisters: three huge geese with scrubbing brushes. HONK! They scrub anyone grubby. I am very grubby.',
  'Step 3: When you hear a honk, pick a trick. HONK! “Climb,” says Pomona, and up the plum tree she goes. Me? Trick 12? Trick 47? I can’t choose!',
  'Trick 12, the fake bush: the geese scrub the bush. Trick 47, the pogo stick: boing, boing, SPLAT, into a puddle. Now I’m grubbier.',
  'Step 4: When tricks fail, call your friends! Sniffy Nettlewick the hedgehog says, “Hide you? Sorry! I’m practising my sneeze. ACHOO!”',
  'Lady Reedalina the heron says, “Hide behind my leg!” Her leg is as thin as a straw. Then, “Oh, is that the time?” Flap. Gone.',
  'Old Ponderby the tortoise says, “Come inside my shell!” My head fits. Nothing else does. “Sorry. It’s a one-room shell.”',
  'Step 5: PANIC. The Sudsington Sisters surround me. Bubbles everywhere. A hundred tricks, a hundred friends, and nobody to help.',
  'Then {name} spots Pomona’s bendy tail, hanging down from the branch like a hook. “Grab the tail!” calls {name}.',
  '“Climb,” says Pomona. I grab her tail and scramble up. Safe! One good trick beats a hundred muddled ones.',
  '“But you’re not even in my Friend Book,” I say. “Friend,” says Pomona. One true friend beats a hundred pawprints.',
  'The geese look sad. “We only wanted your paws clean for the picnic.” Raccoons love washing their paws. So, paws only. Splish! It’s nice.',
  'My new steps, {name}. One: have one good trick. Two: have one true friend. Three: wash your paws. And trick 100? A picnic for three.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}! I am Ringwald Fiddlesby, the trickiest raccoon in Maple Hollow, where a ringed planet floats in the sky. This is my how-to book: How to Escape a Bath. You can be my assistant.',
  'Step 1: Have a hundred tricks. I keep mine on my belt: a pogo stick, a fake bush, a rubber duck, a bag of marbles, a pretend moustache. Trick number 100 is a secret.',
  'Step 2: Have a hundred friends. My Friend Book has a hundred pawprints in it: hedgehogs, herons, tortoises, a moth. Lots of friends means lots of help. Obviously.',
  'This is Auntie Pomona Kinkletail, the cat next door, in a lavender cardigan, with a bend at the end of her tail. She has ONE trick. She only ever says one word. “Climb.” Poor thing.',
  'Why escape a bath? Because of the Sudsington Sisters: three enormous geese with scrubbing brushes and bubble buckets. HONK! On Spring Scrub Day, they scrub anyone grubby. I am very grubby. There is jam in my ear.',
  'Step 3: When you hear a honk, pick a trick. HONK! “Climb,” says Pomona, and up the plum tree she goes. Me? Trick 12? Trick 47? Trick 63? I can’t choose! I’m still choosing!',
  'Trick 12, the fake bush: the geese think it’s a grubby bush and scrub it. Trick 47, the pogo stick: boing, boing, SPLAT, straight into a puddle. Now I’m even grubbier.',
  'Step 4: When tricks fail, call your friends! Friend number 1: Sniffy Nettlewick the hedgehog. “Hide you? Oh, sorry! I’m practising my sneeze. Ah… ah… ACHOO!”',
  'Friend number 2: Lady Reedalina the heron. “Hide behind my leg, dear!” Her leg is as thin as a drinking straw. Then she says, “Oh, is that the time?” Flap, flap. Gone.',
  'Friend number 3: Old Ponderby the tortoise. “Come inside my shell!” I try. My head fits. Nothing else does. “Sorry,” says Ponderby. “It’s a one-room shell.”',
  'Step 5: PANIC. The Sudsington Sisters surround me. Brushes up. Bubbles everywhere. HONK! I have a hundred tricks and a hundred friends, and nobody is helping.',
  'Then {name} spots something up in the plum tree. Pomona’s bendy tail is hanging down from the branch, curled exactly like a hook. “Grab the tail, Ringwald!” calls {name}.',
  '“Climb,” says Pomona. I grab her tail and scramble up, up, up. Safe! I didn’t need a hundred tricks. I needed one good trick, done right away.',
  '“But Pomona,” I say, “you’re not even in my Friend Book.” Pomona thinks. “Friend,” she says. One true friend is better than a hundred pawprints. I cross out Step 2.',
  'Down below, the geese look sad. “We only wanted your paws clean for the Spring Picnic.” Well. Raccoons love washing their paws. Paws only, then. Splish, splash! It’s actually nice.',
  'Here are my new steps, {name}. Step 1: Have one good trick. Step 2: Have one true friend. Step 3: Wash your paws. And secret trick number 100? A picnic for three.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}! I am Ringwald Fiddlesby, the trickiest raccoon in all of Maple Hollow, where a ringed planet floats in the sky. This is my how-to book: How to Escape a Bath. You can be my assistant. Take notes.',
  'Step 1: Have a hundred tricks. I keep mine on my belt: a pogo stick, a fake bush, a rubber duck, a bag of marbles, a pretend moustache and ninety-five more. Trick number 100 is a secret.',
  'Step 2: Have a hundred friends. My Friend Book has a hundred pawprints in it: hedgehogs, herons, tortoises, two frogs and a moth. Lots of friends means lots of help. Obviously.',
  'This is Auntie Pomona Kinkletail, the cat next door, in her lavender cardigan, with a bend at the end of her tail. She has ONE trick. She only ever says one word at a time. “Climb.” Poor thing.',
  'Why escape a bath? Because of the Sudsington Sisters: three enormous geese with scrubbing brushes and bubble buckets. HONK! On Spring Scrub Day, they scrub anyone grubby. I am very grubby. There is jam in my ear.',
  'Step 3: When you hear a honk, pick a trick, quickly. HONK! “Climb,” says Pomona, and up the plum tree she goes. Me? Trick 12? Trick 47? Trick 63? I can’t choose! I’m still choosing!',
  'Trick 12, the fake bush: the geese think it’s a grubby bush and scrub it till it squeaks. Trick 47, the pogo stick: boing, boing, SPLAT, straight into a muddy puddle. Now I’m even grubbier.',
  'Step 4: When tricks fail, call your friends! Friend number 1: Sniffy Nettlewick the hedgehog. “Hide you? Oh, I’d love to, but I’m practising my sneeze. Ah… ah… ACHOO!” His prickles fly everywhere.',
  'Friend number 2: Lady Reedalina the heron. “Hide behind my leg, dear!” Her leg is as thin as a drinking straw, and I stick out on both sides. “Oh, is that the time?” Flap, flap. Gone.',
  'Friend number 3: Old Ponderby the tortoise. “Come inside my shell!” I try. My head fits. My tail does not. My middle definitely does not. “Sorry,” says Ponderby. “It’s a one-room shell.”',
  'Step 5: PANIC. The Sudsington Sisters surround me. Brushes up. Bubbles everywhere. HONK! HONK! I have a hundred tricks and a hundred friends, and nobody is helping me at all.',
  'Then {name} spots something up in the plum tree. Pomona’s bendy tail is hanging down from the branch, curled exactly like a hook. “Grab the tail, Ringwald!” calls {name}. That is not in my book.',
  '“Climb,” says Pomona. I grab her tail and scramble up, up, up into the plum tree. Safe! I didn’t need a hundred tricks. I needed one good trick, done right away, without dithering.',
  '“But Pomona,” I say, “you’re not even in my Friend Book.” Pomona thinks about it. “Friend,” she says. One true friend is better than a hundred pawprints. I cross out Step 2 and write a new one.',
  'Down below, the geese look rather sad. “We only wanted your paws clean for the Spring Picnic.” Well. Raccoons love washing their paws. Paws only, then. Splish, splash! It’s actually rather nice.',
  'Here are my new steps, {name}. Step 1: Have one good trick. Step 2: Have one true friend. Step 3: Wash your paws. And secret trick number 100? A picnic basket, with enough for three.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, {name}! I am Ringwald Fiddlesby, the trickiest, cleverest, most amazing raccoon in all of Maple Hollow, where a ringed planet floats in the afternoon sky. This is my how-to book: How to Escape a Bath. You can be my assistant. Take notes, please.',
  'Step 1: Have a hundred tricks. I keep mine on my belt: a pogo stick, a fold-up fake bush, a rubber duck, a bag of marbles, a pretend moustache and ninety-five more. Each one has a number. Trick number 100 is a secret.',
  'Step 2: Have a hundred friends. My Friend Book has a hundred pawprints in it: hedgehogs, herons, tortoises, two frogs and a moth who signed it by accident. Lots of friends means lots of help. Obviously.',
  'This is Auntie Pomona Kinkletail, the cat next door, in her lavender cardigan, with a tail that bends at the end like a question mark. She has ONE trick. She only ever says one word at a time. “Climb.” Poor thing.',
  'Why escape a bath? Because of the Sudsington Sisters: three enormous geese in flowery shower caps, with scrubbing brushes and bubble buckets. HONK! On Spring Scrub Day, they scrub anyone grubby. I am extremely grubby. There is jam in my ear.',
  'Step 3: When you hear a honk, pick a trick, quickly. HONK! “Climb,” says Pomona, and up the plum tree she goes, just like that. Me? Trick 12? Trick 47? Trick 63? They’re all so good! I can’t choose! I’m still choosing!',
  'Trick 12, the fake bush: the geese think it’s a grubby bush and scrub it till it squeaks. Trick 47, the pogo stick: boing, boing, SPLAT, straight into the muddiest puddle in Maple Hollow. Now I’m even grubbier than before.',
  'Step 4: When tricks fail, call your friends! Friend number 1: Sniffy Nettlewick the hedgehog. “Hide you? Oh, I’d love to, but I’m practising my sneeze today. It’s very important. Ah… ah… ACHOO!” His prickles fly everywhere.',
  'Friend number 2: Lady Reedalina the heron. “Hide behind my leg, dear!” Her leg is as thin as a drinking straw, and I stick out on both sides. Then she looks at the sky. “Oh, is that the time?” Flap, flap. Gone.',
  'Friend number 3: Old Ponderby the tortoise. “Come inside my shell, young fellow!” I try. My head fits. My tail does not. My middle definitely does not. “Sorry,” says Ponderby slowly. “It’s a one-room shell.”',
  'Step 5: PANIC. The Sudsington Sisters surround me in a circle of bubbles. Brushes up. Shower caps on. HONK! HONK! I have a hundred tricks and a hundred friends, and nobody, not one single friend, is helping me.',
  'Then {name} spots something up in the plum tree. Pomona’s bendy tail is hanging down from the branch, curled exactly like a hook. “Grab the tail, Ringwald!” calls {name}. That is not in my book. It is not even in the index.',
  '“Climb,” says Pomona. I grab her tail and scramble up, up, up into the plum tree. Safe! The geese honk below. I didn’t need a hundred tricks. I needed one good trick, done straight away, without dithering.',
  '“But Pomona,” I say, “you’re not even in my Friend Book.” Pomona thinks about it for a long moment. “Friend,” she says. One true friend is better than a hundred pawprints. I cross out Step 2 and write a new one.',
  'Down below, the geese look rather sad. “We only wanted your paws clean for the Spring Picnic,” says Brunhilda. Well. Raccoons do love washing their paws. Paws only, then. Splish, splash! It’s actually rather nice. Pomona says, “No.”',
  'Here are my new steps, {name}. Step 1: Have one good trick. Step 2: Have one true friend. Step 3: Wash your paws. And secret trick number 100? A picnic basket, with plum jam sandwiches, and enough for three.',
];

export default {
  id: 'how-to-escape-a-bath-by-ringwald-fiddlesby',
  title: 'How to Escape a Bath, by Ringwald Fiddlesby (100 Tricks, 100 Friends)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'how-to',
  touches: ['talks-to-reader', 'opposite-pals', 'small-outsmarts-big'],
  source: {
    tale: 'The Fox and the Cat (one trick or a hundred) + The Hare With Many Friends',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Ringwald the raccoon has a hundred tricks on his belt and a hundred pawprints in his Friend Book. Auntie Pomona the cat has one trick and one word. When the bath-crazy Sudsington geese come honking, guess which one {name} needs?',
  lesson:
    'One good trick you can count on beats a hundred you can’t choose from, and one true friend beats a hundred pretend ones.',
  artStyle:
    'Lively crayon and colored-pencil drawings over loose watercolor, laid out like a scrappy handmade how-to notebook: lined paper backgrounds, taped-in labels, numbered arrows, crossed-out steps and doodled diagrams. Palette of plum purple, leaf green, sunny yellow, bubble blue and raccoon grey, with a pale ringed planet in the sky of Maple Hollow. Ringwald Fiddlesby is a plump grey raccoon with a black eye-mask, a stripy ringed tail, jam on one ear and mud on his knees, wearing a leather tool belt crammed with numbered gadgets (a pogo stick, a fold-up fake bush, a rubber duck, a bag of marbles, a pretend moustache) and carrying a fat Friend Book covered in pawprints. Auntie Pomona Kinkletail is a calm, round tabby cat in a lavender cardigan, with half-closed eyes and a tail that bends at the tip like a question mark. The Sudsington Sisters (Brunhilda, Plimsoll and Soapsy) are three enormous white geese in flowery shower caps, holding long scrubbing brushes and buckets overflowing with bubbles; they are bossy and silly, never scary. Sniffy Nettlewick is a small hedgehog with a red hanky; Lady Reedalina is a tall, elegant heron with a pearl necklace and very thin legs; Old Ponderby is a wrinkly tortoise with a tiny shell door. A big plum tree stands in the middle of the garden. The child wears dungarees and holds a pencil and notepad as Ringwald’s assistant.',
  scenes: [
    'Ringwald waving hello beside a notebook titled How to Escape a Bath; a ringed planet in the sky over Maple Hollow; the child with a notepad.',
    'Ringwald showing off his tool belt with numbered tricks; a big question mark over a locked box labelled 100.',
    'Ringwald proudly flipping open his Friend Book full of a hundred pawprints, including a smudgy moth print.',
    'Auntie Pomona in her lavender cardigan on a garden wall, eyes half closed, with a speech bubble saying just “Climb.”',
    'The Sudsington Sisters marching in flowery shower caps with brushes and bubble buckets, HONK in big letters; Ringwald with jam in his ear.',
    'Pomona already halfway up the plum tree while Ringwald stands frozen, gadgets spilling from his belt, thought bubbles full of numbers.',
    'Split picture: geese scrubbing the fake bush till it squeaks, and Ringwald on a pogo stick landing SPLAT in a puddle.',
    'Sniffy Nettlewick the hedgehog sneezing a huge ACHOO, prickles flying; Ringwald ducking.',
    'Lady Reedalina the heron on one skinny leg, Ringwald sticking out on both sides, then the heron flapping away.',
    'Old Ponderby the tortoise with a tiny shell door; only Ringwald’s head fits inside.',
    'Ringwald surrounded by three geese in a ring of bubbles, brushes raised, his notebook page scribbled PANIC.',
    'The child pointing up at Pomona’s bendy tail hanging down from a plum branch like a hook.',
    'Ringwald scrambling up Pomona’s tail into the plum tree, safe among the plums; geese honking below.',
    'Ringwald and Pomona side by side on a branch; Ringwald crossing out Step 2 in his notebook; Pomona with a tiny smile.',
    'The geese with sad faces holding out a bowl of water; Ringwald happily washing just his paws; Pomona refusing with a flat “No.”',
    'A picnic on a branch of the plum tree: Ringwald, Pomona and the child sharing plum jam sandwiches; the notebook’s new steps pinned up.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Ringwald can’t choose! Which trick should {name} tell him to try first: the fake bush, or the pogo stick?',
      options: [
        {
          icon: '🌳',
          label: 'The fake bush',
          line: '“The fake bush!” says {name}. Ringwald tries it, and then one more.',
        },
        {
          icon: '🦘',
          label: 'The pogo stick',
          line: '“The pogo stick!” says {name}. Ringwald tries it, and then one more.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} help Ringwald see the tail: shout “Up here!” or point and wave?',
      options: [
        {
          icon: '📣',
          label: 'Shout “Up here!”',
          line: '“Up here!” shouts {name}, as loud as a goose.',
        },
        {
          icon: '👆',
          label: 'Point and wave',
          line: '{name} points and waves at the bendy tail.',
        },
      ],
    },
  ],
} satisfies StarterStory;
