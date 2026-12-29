import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I’m Fidelia. Hi, {name}.',
  'Seeds. Plip, plip.',
  'Seeds make nets!',
  'Listen, birds!',
  'Munch. Chirp. Gone.',
  'A puppet show? Ha!',
  'Tall blue flowers.',
  'A net. Ahem.',
  'Red cherries!',
  'Stuck! Tangled!',
  'I won’t say it.',
  'Wiggle. Untie. Free!',
  'Sorry, Hobart.',
  '“We’ll listen.”',
  'Goodnight, birds.',
  'Goodnight, {name}. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Fidelia. I’m a swallow, a little bird, and I see everything. But nobody listens to me! Only {name} does.',
  'Farmer Hobart is planting some seeds. He’s a tall stork. Plip, plip. I know what those seeds are!',
  'They grow into flax. That’s a plant that you can make string from. String makes nets. And nets catch birds!',
  'I have to tell the birds! I ask them all to come. I draw a lot of pictures to show them.',
  'But nobody listens. Chubbins the pigeon eats my chalk! The twins fight. Another bird sings. Then they all fly away.',
  'The seeds start to grow. So I put on a puppet show about nets. The birds just laugh at me.',
  'Now the plants are tall. They have pretty blue flowers. I move to the barn, so I can watch.',
  'Farmer Hobart cuts the plants. He makes string. Then he makes a big net out of it. I told them!',
  'He puts the net over his cherry tree. He doesn’t want the birds to eat all his cherries.',
  'The birds fly down to get some cherries. Oh no! Now they’re all stuck in the net!',
  'I want to say, “I told you so!” But {name} looks at me. So I don’t say it. I help them.',
  'I pull the knots open with my beak, one by one. It takes a long time. Now they’re all free!',
  'Farmer Hobart comes out. “We’re sorry,” say the birds. “Next time, just ask me for some,” he says.',
  '“You told us about the seeds,” the birds tell me. “Next time, we’ll listen to you!”',
  'The moon comes up. Goodnight, birds. Goodnight, farm.',
  'I tuck in my wings. Goodnight, {name}. I told you so! (I said it very quietly.) Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Fidelia Forktail, a swallow. I notice things. Nobody ever listens to me. Except {name}.',
  'One evening, Farmer Hobart Reedleg, a tall stork, sows tiny brown seeds. Plip, plip, plip. I notice.',
  'Those are flax seeds. Flax grows into string. String gets woven into nets. Nets catch birds. Obviously.',
  'So I call a meeting on the fence. I bring my chalkboard, my pointer twig and twenty-seven pictures.',
  'Chubbins the pigeon eats my chalk. The Twittle twins squabble. Croonsby the robin sings over me. They fly off.',
  'The seeds sprout. So I do a puppet show about nets, with an interval. The birds laugh. “Fusstail!”',
  'The flax grows tall, with little blue flowers. I move my nest to the barn, to keep an eye on things.',
  'Farmer Hobart cuts the flax, spins it into string and weaves a big net. I say, “Ahem,” very loudly.',
  'The cherries go red. Farmer Hobart throws the net over his cherry tree, to keep off the cherry nibblers.',
  'At dawn, the birds dive for the cherries. Now Chubbins is upside down, and the twins are knotted together.',
  'I take a big breath to say, “I told you so.” {name} looks at me. I let the breath out.',
  'Knots are my favourite thing to be fussy about. I untie them one by one, very carefully. Everyone is free!',
  'At sunset, Farmer Hobart comes with a lantern. The birds say sorry. “Next time, just ask,” says Hobart kindly.',
  '“We should have listened when it was just a seed,” says Chubbins. “Next time, we will. Even to the long version.” I say, “Fix it small.”',
  'The moon comes up over the farm. Goodnight, Chubbins. Goodnight, twins. Goodnight, Croonsby, humming very softly.',
  'I tuck in my forked tail under the barn roof. Goodnight, {name}. I told you so. Only a tiny one. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Fidelia Forktail, a swallow, and I notice things. Little things. Important things. Nobody ever listens to me about them. Except {name}, who is listening right now.',
  'One evening under the lilac moon, Farmer Hobart Reedleg, a tall stork with a seed bag, sows tiny brown seeds along the lane. Plip, plip, plip. I notice.',
  'Those are flax seeds. Flax grows into tall stalks. The stalks get spun into string. String gets woven into nets. And nets catch birds. Obviously.',
  'So I call an urgent meeting on the fence. I bring my chalkboard, my pointer twig and twenty-seven pictures, all labelled. “Ahem. Slide one. The Seed.”',
  'By slide four, Chubbins the pigeon has eaten my chalk. The Twittle twins are squabbling. Croonsby the robin is singing right over me. Then they all fly off.',
  'The seeds sprout into green shoots. So I put on a puppet show about nets, in three acts, with an interval. The birds laugh. “Fidelia Fusstail, always worrying!”',
  'The flax grows tall, with little sky-blue flowers. I don’t like it one bit. I move my nest into the barn, right under the roof, to keep an eye on things.',
  'Farmer Hobart cuts the flax, soaks it, spins it into string and weaves an enormous net. I perch on his spinning wheel and say, “Ahem,” very loudly. Nobody notices.',
  'Then the cherries on the old tree go fat and red. Farmer Hobart throws the big net right over the cherry tree, to keep the cherry nibblers off.',
  'At dawn, the birds dive in for cherries. Now Chubbins is upside down, the twins are knotted together, and Croonsby’s big song has turned into a very small squeak.',
  'I take an enormous breath to say, “I TOLD YOU SO.” Then {name} looks at me, a long, quiet look. And I let that breath out, slowly.',
  'Knots are my favourite thing to be fussy about. So I untie them one at a time, very neatly, with my beak. Twittle, Twittle, Chubbins, Croonsby. Everyone is free!',
  'At sunset, Farmer Hobart comes with his lantern. The birds hang their heads and say sorry. “That net was for cherry thieves,” says Hobart kindly. “Next time, just ask.”',
  '“We should have listened when the trouble was just a tiny seed,” says Chubbins. “Next time, we will. Even to the long version.” I say, “There won’t be a long version. Just: fix it small.”',
  'The moon comes up, soft and lilac. Goodnight, Chubbins, in the dovecote. Goodnight, twins, holding wings. Goodnight, Croonsby, humming very, very softly.',
  'I tuck my forked tail in under the barn roof and close my eyes. Goodnight, {name}. And just between us: I told you so. Only a tiny one. Shh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Fidelia Forktail, a swallow, and I notice things. Little things. Important things. Nobody ever listens to me about them, which is very rude. Except {name}, who is listening right now. Thank you.',
  'One evening under the lilac moon, Farmer Hobart Reedleg, a tall stork with a seed bag, sows tiny brown seeds all along Orchard Lane. Plip, plip, plip. Everybody else is busy. I notice.',
  'Those are flax seeds. Flax grows into tall stalks. The stalks get spun into string. String gets woven into nets. And nets catch birds. It’s obvious. To me, anyway.',
  'So I call an urgent meeting on the fence. I bring my chalkboard, my pointer twig and twenty-seven pictures, all neatly labelled. “Ahem,” I say. “Slide one. The Seed. Please hold your questions.”',
  'By slide four, Chubbins the pigeon has eaten my chalk. The Twittle twins are squabbling about whose turn it is to squabble. Croonsby the robin is singing right over me. Then they all fly off.',
  'The seeds sprout into little green shoots. So I put on a puppet show about nets, in three acts, with an interval. The birds laugh so hard they fall off the fence. “Fidelia Fusstail, always worrying!”',
  'The flax grows tall, with little sky-blue flowers that nod in the breeze. I don’t like it one bit. I move my nest into the barn, right under the roof, to keep an eye on Farmer Hobart.',
  'Farmer Hobart cuts the flax, soaks it, spins it into string and weaves an enormous net. I perch on his spinning wheel and say, “Ahem,” very loudly, several times. Nobody notices. Typical.',
  'Then the cherries on the old tree go fat and red and shiny. Farmer Hobart throws the big net right over the cherry tree. “There,” he says. “That will keep the cherry nibblers off.”',
  'At dawn, the birds dive in for cherries. Now Chubbins is hanging upside down, the twins are knotted together by their tails, and Croonsby’s big song has turned into a very small squeak.',
  'I take the biggest breath of my whole life, ready to say, “I TOLD YOU SO.” Then {name} looks at me, a long, quiet look. And I let that big breath out, slowly, like a leaky balloon.',
  'It turns out knots are my favourite thing to be fussy about. So I untie them one at a time, very neatly, with my beak, while the birds hold still. Twittle, Twittle, Chubbins, Croonsby. Everyone is free!',
  'At sunset, Farmer Hobart comes with his lantern. The birds hang their heads and say sorry for the cherries. “That net was for cherry thieves,” says Hobart kindly. “Friends can just ask. There are plenty.”',
  '“We should have listened when the trouble was only a tiny seed,” says Chubbins. “Next time, we will. Even to the long version.” I fluff my feathers. “There won’t be a long version,” I say. “Just three words: fix it small.”',
  'The moon comes up, soft and lilac, over Orchard Lane. Goodnight, Chubbins, in the dovecote. Goodnight, twins, holding wings. Goodnight, Croonsby, humming very, very softly so nobody has to listen.',
  'I tuck my forked tail in under the barn roof and close my eyes. Goodnight, {name}. And just between us, very quietly: I told you so. Only a tiny one. Shh. Don’t tell them.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Fidelia Forktail, a swallow, and I notice things. Little things. Important things. Nobody ever listens to me about them, which, frankly, is very rude. Except {name}, who is listening right now. Thank you. Please continue.',
  'One evening under the lilac moon, Farmer Hobart Reedleg, a tall stork with a seed bag slung over one shoulder, sows tiny brown seeds all along Orchard Lane. Plip, plip, plip. Everybody else is busy chattering. I notice.',
  'Those are flax seeds. Flax grows into tall stalks. The stalks get spun into string. The string gets woven into nets. And nets catch birds. It is completely obvious. To me, anyway. Apparently not to anyone else.',
  'So I call an urgent meeting on the fence. I bring my chalkboard, my pointer twig and twenty-seven pictures, all neatly labelled and numbered. “Ahem,” I say. “Slide one. The Seed. Please hold all questions until the end.”',
  'By slide four, Chubbins the pigeon has eaten my chalk. The Twittle twins are squabbling about whose turn it is to squabble. Croonsby the robin is singing a song about himself right over me. Then they all simply fly off.',
  'The seeds sprout into little green shoots. So I put on a puppet show about nets, in three dramatic acts, with an interval. The birds laugh so hard they fall off the fence. “Fidelia Fusstail,” they hoot. “Always worrying!”',
  'The flax grows tall, with little sky-blue flowers that nod in the breeze as if nothing is wrong. I don’t like it one bit. I move my nest into the barn, right under the roof, so I can keep an eye on Farmer Hobart.',
  'Farmer Hobart cuts the flax, soaks it, spins it into string and weaves an enormous net, knot after knot. I perch on his spinning wheel and say, “Ahem,” very loudly, several times. Nobody notices. Absolutely typical.',
  'Then the cherries on the old tree go fat and red and shiny. Farmer Hobart throws the big net right over the cherry tree and tucks in the corners. “There,” he says. “That will keep the cherry nibblers off.”',
  'At dawn, the birds dive in for cherries without even looking. Now Chubbins is hanging upside down, the twins are knotted together by their tails, and Croonsby’s big, show-off song has turned into a very small squeak.',
  'I take the biggest breath of my whole life, ready to say, “I TOLD YOU SO,” so loudly the moon hears it. Then {name} looks at me, a long, quiet look. And I let that enormous breath out, slowly, like a leaky balloon.',
  'It turns out knots are my favourite thing in the world to be fussy about. So I untie them one at a time, very neatly, with my beak, while the birds hold perfectly still. Twittle, Twittle, Chubbins, Croonsby. Everyone is free!',
  'At sunset, Farmer Hobart comes up the lane with his lantern. The birds hang their heads and say sorry for the cherries. “That net was for cherry thieves,” says Hobart kindly, “not for friends. Friends can just ask. There are plenty.”',
  '“We should have listened while the trouble was only a tiny seed,” says Chubbins, with cherry on his beak. “Next time, we will. Even to the long version.” I fluff my feathers. “There won’t be a long version,” I say. “Just three words: fix it small.”',
  'The moon comes up, soft and lilac, over sleepy Orchard Lane. Goodnight, Chubbins, snoring in the dovecote. Goodnight, twins, holding wings so nobody gets knotted. Goodnight, Croonsby, humming very, very softly, just for himself.',
  'I tuck my forked tail in under the barn roof and close my eyes at last. Goodnight, {name}. And just between us, very, very quietly: I told you so. Only a teeny one. Shh. Please don’t tell the others.',
];

export default {
  id: 'i-am-fidelia-forktail-and-i-did-warn-you',
  title: 'I Am Fidelia Forktail, and I Did Warn You (With Diagrams)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'grumpy-heart'],
  source: { tale: 'The Swallow and the Other Birds (the flax seeds)', origin: 'Aesopic tradition' },
  blurb:
    'A swallow sees flax seeds being planted and knows exactly what they will become, so she warns everyone, with twenty-seven pictures and a puppet show. Nobody listens. Then the cherries go red… {name} is the only one who listens, and the one who stops a very big “I told you so.”',
  lesson: 'Listen to a friend’s warning, and fix a small problem while it’s still small.',
  artStyle:
    'Soft ink-and-wash bedtime pictures with loose brown ink lines and gentle watercolour washes, lots of evening light that grows dimmer and bluer through the book, ending in deep indigo with a glowing lantern. Palette: lilac moon, dusk blue, wheat-straw yellow, flax-flower sky blue and juicy cherry red as the one bright pop. Orchard Lane is a little farm lane with a wooden fence, a red barn with a deep roof, a dovecote, a hedge and one old cherry tree, under a big lilac moon. Fidelia Forktail is a sleek navy-blue swallow with a rusty-red throat, a cream tummy and a long forked tail that she flicks when annoyed; she carries a little pointer twig and, early on, a small chalkboard on a stand. Farmer Hobart Reedleg is a very tall, gentle white stork with long red legs, a straw sun hat and a brown seed bag, later a spinning wheel and a tin lantern. Chubbins is a round grey pigeon with a shiny green neck and chalk dust on his beak. The Twittle twins, Tiff and Taff, are two small yellow finches, one with a red cap of feathers and one with a blue, always pecking at each other. Croonsby Redvest is a puffed-up robin with a bright orange chest who sings with his beak wide open and his eyes shut. The flax grows from tiny shoots to tall green stalks with sky-blue flowers.',
  scenes: [
    'Evening at Orchard Lane under a lilac moon; Fidelia the swallow on the barn roof edge, pointer twig under one wing, looking straight out at the reader; the child sitting below listening.',
    'Farmer Hobart the tall stork sowing tiny seeds from his bag along the lane; Fidelia leaning over, eyes narrowed: she noticed.',
    'Fidelia’s chalkboard diagram: seed, arrow, stalk, arrow, string, arrow, net, arrow, a cross-looking bird; the child nodding.',
    'The bird meeting on the fence: Fidelia with pointer and chalkboard of twenty-seven pictures; Chubbins, the Twittle twins and Croonsby looking bored.',
    'Chaos: Chubbins munching the chalk, the twins pecking each other, Croonsby singing eyes-shut, everyone flapping away; Fidelia alone with her board.',
    'Tiny green flax shoots; Fidelia’s little puppet theatre with sock-puppet birds and a string net; the birds falling off the fence laughing.',
    'Tall flax with sky-blue flowers; Fidelia flying her nest into the barn under the roof, frowning back at the field.',
    'Inside the barn: Hobart at his spinning wheel and a huge net; Fidelia perched on the wheel with her beak open: “Ahem.”',
    'The old tree heavy with red cherries; Hobart throwing the big net over it and tucking the corners.',
    'Dawn: Chubbins hanging upside down in the net, the twins knotted together by their tails, Croonsby squeaking; cherries everywhere.',
    'Fidelia puffed up huge with an enormous breath; the child giving a long, quiet look; Fidelia’s breath leaking out slowly.',
    'Fidelia carefully untying knots with her beak while the child holds the net open; birds wriggling free one by one.',
    'Sunset: Hobart with his lantern; the birds with heads hanging; Hobart offering a small bowl of cherries.',
    'Chubbins with cherry on his beak promising; Fidelia fluffing her feathers and holding up three wing-tips: three words.',
    'Moonlit farm: Chubbins asleep in the dovecote, the twins asleep holding wings in the hedge, Croonsby humming quietly on a branch.',
    'Fidelia tucked into her nest under the barn roof, tail folded, eyes nearly closed, whispering to the reader; the lilac moon and stars above.',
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
      ask: 'Nobody listened to the swallow. What tip should {name} give her?',
      options: [
        {
          icon: '✂️',
          label: 'Make it shorter',
          line: '“Make it shorter,” says {name}. I hear “make it fancier.”',
        },
        {
          icon: '🎵',
          label: 'Make it fun',
          line: '“Make it fun,” says {name}. I hear “make it longer.”',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Who should {name} help untangle first?',
      options: [
        {
          icon: '🐦',
          label: 'The knotted twins',
          line: '“The twins first,” says {name}.',
        },
        {
          icon: '🙃',
          label: 'Upside-down Chubbins',
          line: '“Chubbins first,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
