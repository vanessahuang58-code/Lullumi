import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Yawn! Too early!',
  'Grumble, grumble, grumble!',
  'BOING! Swappity-swoo!',
  'Clinkety-clonk!',
  'Too heavy! Swap!',
  'Swappity-swoo, {name}!',
  'PSSHT! Phew-wee!',
  'Too whiffy!',
  'Peek, {name}!',
  'A giant carrot!',
  'Doodle! Welcome home!',
  'Heave-ho! POP!',
  'Good, good, good!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Doodle the donkey works on a farm on a hill. “Get up!” Granny calls to him. He yawns and sits still.',
  '“It’s too early!” he grumbles. “It’s too far! It’s too wet! And three little carrots is all that I get!”',
  'BOING! Here’s the Swapperoo! “Swappity-swoo! I can swap you your job for a job that is new!”',
  'Now Doodle has tiles on his back, and they clonk! He takes them upstairs for a bear. Clonk, clonk, clonk!',
  '“Too heavy!” he grumbles. “Too dusty for me! And one little biscuit is all that I see!”',
  '“Swappity-swoo!” says the Swapperoo. “Hop! I’ll send you to work in a nice perfume shop!”',
  'A skunk makes the perfume. PSSHT! Oh no, pew! It smells like old socks, and it smells like old stew!',
  '“Too stinky!” says Doodle. He starts to feel sad. “I want to see Granny! Her farm wasn’t bad!”',
  '“You can’t swap it back!” says the Swapperoo. “No!” “Let’s see if she wants him,” says {name}. “Let’s go!”',
  'They look in her garden. And what do they see? A carrot that’s nearly as big as a tree!',
  'It says, “This is for Doodle.” She grew it for him! “I missed you!” says Granny. And Doodle runs in!',
  'They all pull the carrot. They pull, pull, and… POP! They fall in the cabbages, plippity-plop!',
  '“I’ve got lots of good things!” says Doodle. “Let’s see! There’s Granny! And carrots! And {name}! And me!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Turnip Hill, before the sun, Granny Kettlecress calls, “Up, Doodle! Work to be done!” Doodle yawns. “Zibble-zab!”',
  '“Too early! Too wormy! Too flumpity far! And only three carrots!” Four hooves. Four grumbles. There they are.',
  'BOING! Up hops the Swapperoo, stripy and bright: “Swappity-swoppity, flippity-flop! Off to a brand-new job you hop!”',
  'Now Doodle hauls tiles for Mr Clonkworth the bear, clinkety-clonkety, up Rooftop Row, stair after stair.',
  '“Too heavy! Too dusty! One dry biscuit for tea!” Five grumbles! Four hooves! “Swap me again! Swap me!”',
  '“Swappity-swoppity, flippity-flop!” sings the Swapperoo, waving a ticket. “To Madame Pongeline’s Perfume Shop!”',
  'Madame Pongeline the skunk makes Eau de Old Sock and Whiffle-Pong Number Nine. PSSHT! Phew-wee! What a stinkety pong!',
  '“Too whiffy! Too stinkety! Even the flies hold their noses!” Doodle sniffles. “I miss Granny. And her carrots. And her roses.”',
  '“No take-backs!” says the Swapperoo. But {name} has an idea. “What if Granny wants Doodle back? Let’s tiptoe up and have a peek over here!”',
  'Over the wall, in the cabbagey bed, grows a carrot as big as a sofa! Its tag says, “For Doodle. Happy birthday.”',
  '“Doodle!” cries Granny. “I missed you so!” And the Swapperoo beams, “Swap-backs are fine, if they want you. Off you go!”',
  'Heave-ho, heave-ho… POP! Out flies the carrot, and Doodle and {name} tumble into the cabbages. Carrot for everyone!',
  'Doodle counts good things: Granny, sunrise, carrots, roses… out of hooves! “May I borrow your fingers, {name}?”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Turnip Hill, before the sun is even up, Granny Kettlecress the tortoise calls, “Up you get, Doodle! Cabbages to carry!” Doodle Zabbington yawns a big donkey yawn. “Zibble-zab! Already?”',
  'Off they plod to Bumbledown Market. “Too early! Too wormy! Too flumpity far! And only three carrots!” Doodle counts on his hooves. Four grumbles. Four hooves. “That’s ALL of my hooves!”',
  'BOING! Up hops the Swapperoo, a rainbow-striped kangaroo with a pouch full of tickets. “Swappity-swoppity, flippity-flop! Off to a brand-new job you hop!” And she hands Doodle a ticket.',
  'Now Doodle works for Mr Clonkworth the bear, who makes roof tiles. Clinkety-clonkety! Doodle carries wobbly stacks of them up Rooftop Row, stair after stair after stair.',
  '“Too heavy! Too dusty! Too many stairs! And just one dry biscuit for tea!” Five grumbles, and only four hooves! “Swappity-swoo!” cries Doodle. “Swap me again! Swap me!”',
  'BOING! The Swapperoo rummages in her pouch. “Swappity-swoppity, flippity-flop! Off you go to Madame Pongeline’s Perfume Shop!” “Perfume?” says Doodle. “Ooh, lovely!”',
  'Madame Pongeline the skunk makes very special perfumes: Eau de Old Sock, Whiffle-Pong Number Nine and Essence of Soggy Cabbage. Every morning she sprays Doodle “for luck”. PSSHT! Phew-wee!',
  '“Too whiffy! Too stinkety! Too pongity-poo!” Even the flies follow Doodle around, holding their noses. He has run out of hooves again. “I miss Granny,” he sniffs. “And her carrots.”',
  '“No take-backs! Swappity rules!” says the Swapperoo. But {name} has a question. “What if Granny wants Doodle back?” So they all tiptoe to Turnip Hill to peek over the wall.',
  'Granny is pulling her cabbage cart herself, very, very slowly. And in the middle of the garden grows a carrot as big as a sofa, with a tag: “For Doodle. Happy Birthday.”',
  'She had been growing it all summer, watering it at dawn. That’s why they got up so early! “Doodle!” cries Granny. “I missed you!” “Swap-backs are allowed,” beams the Swapperoo, “if they want you!”',
  'Heave-ho, heave-ho… POP! Out flies the giant carrot, and Doodle and {name} tumble into the cabbages. There is carrot cake, carrot soup and carrot crunch for everyone.',
  'Doodle counts good things: Granny, sunrise, carrots, the garden, the cabbages, even the worms. He runs out of hooves! “May I borrow your fingers, {name}?” Swappity-swoo. Doodle is staying.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Turnip Hill, before the sun is even up, Granny Kettlecress the tortoise calls, “Up you get, Doodle! Cabbages to carry, carrots to pull!” Doodle Zabbington yawns an enormous donkey yawn. “Zibble-zab! Already?”',
  'Off they plod to Bumbledown Market. “Too early! Too wormy! Too flumpity far! And only three carrots a day!” Doodle counts his grumbles on his hooves. Four grumbles. Four hooves. “That’s ALL of my hooves!”',
  'BOING! Up hops the Swapperoo, a rainbow-striped kangaroo with a pouch full of tickets and a voice like a kazoo. “Swappity-swoppity, flippity-flop! Off to a brand-new job you hop!” She hands Doodle a ticket.',
  'Now Doodle works for Mr Clonkworth the bear, who makes roof tiles. Clinkety-clonkety! Clinkety-clonk! Doodle carries wobbly stacks of them up Rooftop Row, stair after stair after stair after stair.',
  '“Too heavy! Too dusty! Too stairy-scary! And just one dry biscuit for tea!” Five grumbles, and only four hooves! Doodle counts the fifth one on his tail. “Swappity-swoo! Swap me again! Swap me!”',
  'BOING! The Swapperoo rummages in her pouch, past socks, spoons and a sandwich. “Swappity-swoppity, flippity-flop! Off you go to Madame Pongeline’s Perfume Shop!” “Perfume?” says Doodle. “Ooh, lovely!”',
  'Madame Pongeline the skunk makes very special perfumes: Eau de Old Sock, Whiffle-Pong Number Nine and Essence of Soggy Cabbage. Every morning she sprays Doodle “for luck”. PSSHT! Phew-wee! His eyes water.',
  '“Too whiffy! Too stinkety! Too pongity-poo-ity!” Even the flies follow Doodle around, holding their noses. He has run out of hooves again, and tail. “I miss Granny,” he sniffs. “And her three carrots.”',
  '“No take-backs! Swappity rules!” says the Swapperoo firmly. But {name} has a question. “What if Granny wants Doodle back?” The Swapperoo blinks. So they all tiptoe to Turnip Hill to peek over the wall.',
  'Poor Granny is pulling her cabbage cart herself, very, very slowly. And in the middle of the garden grows a carrot as big as a sofa, with a ribbon and a tag: “For Doodle. Happy Birthday.”',
  'She had been growing it all summer, watering it every dawn. That’s why they got up so early! Doodle never noticed. He was too busy counting grumbles. “Doodle!” cries Granny. “I missed you!” “Swap-backs are allowed,” beams the Swapperoo, “if they want you!”',
  'Heave-ho, heave-ho, heave-ho… POP! Out flies the giant carrot, and Doodle and {name} tumble into the cabbages. Soon there is carrot cake, carrot soup and crunchy carrot sticks for everyone, even the Swapperoo.',
  'Doodle counts good things: Granny, sunrise, carrots, the garden, the cabbages, even the wiggly worms. He runs out of hooves, and tail! “May I borrow your fingers, {name}?” Swappity-swoo, says the Swapperoo. Doodle is staying.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Turnip Hill, before the sun has even poked its nose up, Granny Kettlecress the tortoise calls, “Up you get, Doodle! Cabbages to carry and carrots to pull!” Doodle Zabbington yawns an enormous, wibbly donkey yawn. “Zibble-zab! ALREADY?”',
  'Off they plod down the bumpity lane to Bumbledown Market. “Too early! Too wormy! Too flumpity far! And only three carrots a day!” Doodle counts his grumbles on his hooves. Four grumbles. Four hooves. “That’s ALL of my hooves!”',
  'BOING! Up hops the Swapperoo, a rainbow-striped kangaroo with a pouch full of tickets and a voice like a kazoo. “Swappity-swoppity, flippity-flop! Off to a brand-new job you hop!” She hands Doodle a ticket. “Have a zingy day!”',
  'Now Doodle works for Mr Clonkworth the bear, who makes roof tiles and hums while he does it. Clinkety-clonkety! Clinkety-clonk! Doodle carries wobbly stacks of tiles up Rooftop Row, stair after stair after stair after stair.',
  '“Too heavy! Too dusty! Too stairy-scary! And just one dry biscuit for tea, with no jam!” Five grumbles, and only four hooves! Doodle has to count the fifth one on his tail. “Swappity-swoo! Swap me again! Swap me!”',
  'BOING! The Swapperoo rummages in her pouch, past socks, spoons, a squashed sandwich and a trumpet. “Swappity-swoppity, flippity-flop! Off you go to Madame Pongeline’s Perfume Shop!” “Perfume?” says Doodle, perking up. “Ooh, lovely!”',
  'Madame Pongeline the skunk makes very special perfumes: Eau de Old Sock, Whiffle-Pong Number Nine and Essence of Soggy Cabbage. Every morning she sprays Doodle with a different one, “for luck”. PSSHT! Phew-wee! His eyes water and his ears curl.',
  '“Too whiffy! Too stinkety! Too pongity-poo-ity-pee!” Even the flies follow Doodle around, holding their noses. He has run out of hooves again, and tail, and ears. “I miss Granny,” he sniffs. “And her three crunchy carrots.”',
  '“No take-backs! Swappity rules are swappity rules!” says the Swapperoo firmly. But {name} has a question. “What if Granny wants Doodle back?” The Swapperoo blinks twice. So they all tiptoe to Turnip Hill to peek over the garden wall.',
  'Poor Granny is pulling her cabbage cart all by herself, very, very, very slowly. And right in the middle of the garden grows a carrot as big as a sofa, with a floppy green top, a ribbon and a tag: “For Doodle. Happy Birthday.”',
  'She had been growing it all summer, watering it every single dawn. That’s why they got up so early! Doodle never noticed. He was too busy counting grumbles. “Doodle!” cries Granny. “I missed you!” “Swap-backs are allowed,” beams the Swapperoo, “if they want you!”',
  'Heave-ho, heave-ho, heave-ho… POP! Out flies the giant carrot, and Doodle and {name} tumble backwards into the cabbages. Soon there is carrot cake, carrot soup and crunchy carrot sticks for everyone, even the Swapperoo, who tucks three into her pouch.',
  'Doodle counts good things: Granny, sunrises, carrots, the garden, the cabbages, the market, even the wiggly worms. He runs out of hooves, and tail, and ears! “May I borrow your fingers, {name}?” “Swappity-swoo,” smiles the Swapperoo, and bounces away. Doodle is staying.',
];

export default {
  id: 'doodle-zabbington-wants-a-swap',
  title: 'Doodle Zabbington Wants a Swap (Swappity-Swoo!)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'nonsense-bounce',
  touches: ['grumpy-heart', 'counting-along'],
  source: { tale: 'The Ass and His Masters', origin: "Aesop's Fables (Townsend no. 126)" },
  blurb:
    'Doodle the donkey has four grumbles and only four hooves to count them on, so he asks the Swapperoo for a better job. And a better one. And a better one. Clinkety-clonk! PSSHT! Phew-wee! Can {name} help Doodle see what was growing at home all along?',
  lesson: 'Be thankful for what you have; a new thing isn’t always a better thing.',
  artStyle:
    'Bright, springy risograph-style prints in tangerine, leaf green, hot pink and teal, with slightly off-register edges and lots of bouncing motion lines, like a zany songbook. Turnip Hill is a round green hill of cabbage rows and roses under a big lemon sunrise; Rooftop Row is a wobbly stack of skinny houses with endless zigzag stairs; Madame Pongeline’s Perfume Shop is a little purple shop with green whiffy swirls curling out of the chimney. Doodle Zabbington is a small, round, dusty-grey donkey with a big pale muzzle, very long expressive ears and one tuft of straw-yellow hair that sticks straight up, who counts grumbles by lifting his hooves (and later his tail and ears). Granny Kettlecress is a tiny, slow, smiling tortoise with a flowery shell, a straw sunhat with a pink ribbon and a green watering can. The Swapperoo is a tall rainbow-striped kangaroo whose pouch overflows with paper tickets, socks, spoons and a trumpet. Mr Clonkworth is a big brown bear in a dusty red apron with roof tiles under each arm. Madame Pongeline is an elegant black-and-white skunk in a purple shawl with a perfume spray bottle. A little cloud of flies holding their noses follows Doodle after the perfume shop. The giant carrot is as big as a sofa, with a ribbon and a hand-written tag.',
  scenes: [
    'Turnip Hill before sunrise; Granny Kettlecress with her watering can calling; Doodle yawning hugely beside the cabbage cart; the child arriving to help.',
    'Doodle plodding to Bumbledown Market with cabbages, holding up hooves one by one to count grumbles; three carrots in a tiny bowl.',
    'The Swapperoo bouncing in on a BOING with motion lines, pulling a ticket from her overflowing pouch.',
    'Mr Clonkworth the bear humming; Doodle wobbling up the endless zigzag stairs of Rooftop Row under a tall stack of clinking tiles.',
    'Doodle with one dry biscuit, all four hooves up and counting the fifth grumble on his tail; dust everywhere.',
    'The Swapperoo rummaging in her pouch (socks, spoons, a squashed sandwich, a trumpet flying out); Doodle perking up at the word perfume.',
    'Madame Pongeline’s purple shop with bottles labelled Eau de Old Sock and Whiffle-Pong No. 9; PSSHT, Doodle sprayed, his eyes watering, green whiffy swirls.',
    'Doodle trudging, followed by a little cloud of flies holding their noses; Doodle looking sadly towards Turnip Hill.',
    'The Swapperoo, the child and Doodle tiptoeing up Turnip Hill to peek over the garden wall.',
    'Over the wall: Granny slowly hauling the cabbage cart alone; a sofa-sized carrot in the middle of the garden with a ribbon and a tag reading “For Doodle. Happy Birthday.”',
    'Granny spotting Doodle and opening her arms; Doodle’s ears drooping with happy tears; the Swapperoo beaming and waving a ticket that says “Swap-back”.',
    'POP: the giant carrot flying out of the ground; the child and Doodle tumbling into the cabbages; then a picnic of carrot cake, soup and carrot sticks.',
    'Sunset on Turnip Hill: Doodle counting good things on his hooves, tail and ears, then on the child’s fingers; the Swapperoo bouncing away into the distance.',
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
      ask: 'What new job should {name} ask the Swapperoo for: somewhere that smells lovely, or somewhere easy-peasy?',
      options: [
        {
          icon: '🌸',
          label: 'Smells lovely',
          line: '“Somewhere that smells lovely, please!” says {name}.',
        },
        {
          icon: '😌',
          label: 'Easy-peasy',
          line: '“Somewhere easy-peasy, please!” says {name}.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} help pull up the giant carrot: everyone tug in a line, or tie it to Doodle’s tail?',
      options: [
        {
          icon: '🙌',
          label: 'Everyone tug!',
          line: '{name}, Granny, Doodle and the Swapperoo grab on in one long line.',
        },
        {
          icon: '🎀',
          label: 'Tie it to his tail',
          line: '{name} ties the carrot top to Doodle’s tail with Granny’s pink ribbon.',
        },
      ],
    },
  ],
} satisfies StarterStory;
