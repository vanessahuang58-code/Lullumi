import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lucky me, {name}!',
  'Monday. One sock!',
  'Tuesday. Two mittens!',
  'Wednesday. Three spoons!',
  'Thursday. Four marbles!',
  'Friday. Five pegs!',
  'Saturday. Six pots! Creak!',
  'Sunday. A long rope!',
  'Grab! Lucky me!',
  'Hee hee! A snake!',
  'Tangle! Tumble!',
  'Help? Help?',
  '{name} asks, “Whose things?”',
  'Give back. Sorry!',
  'Tug! Hee hee!',
  'Tuck in! Free!',
  'Not lucky. Tangly!',
  'Whose sock, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} comes to see Magnolia. She’s a crow. When she sees something she likes, she takes it. “Lucky me!” she says.',
  'It’s Monday. She sees one red sock, hung up to dry. “Lucky me!” She takes it home to her nest.',
  'It’s Tuesday. She sees two mittens on Mole’s gate. “Lucky me!” She takes them. Now Mole’s hands are cold.',
  'It’s Wednesday. She takes three spoons from Badger’s house. Now he has to stir his cake with a carrot!',
  'It’s Thursday. She takes four marbles from the grass. Two little hedgehogs look and look for them.',
  'It’s Friday. She takes five pegs. They held up the washing! Oops! Now it all blows away.',
  'It’s Saturday. She takes six flowerpots. Creak! Her nest is too full. It bends down low. It might fall!',
  'It’s Sunday. She needs a rope to tie up her nest. And look! There’s a long one with stripes on that rock.',
  '“Lucky me!” She grabs it. “Wait!” says {name}. “That rope has eyes!”',
  'It’s not a rope! It’s Cyril the snake. He was napping. Her feathers tickle him. “Hee hee! Put me down!”',
  'He laughs and he wiggles. He goes around and around her. Now they’re all wrapped up in a big bow! Bump!',
  '“Help!” calls Magnolia. “Is that my sock?” asks Mrs. Dewlap the hare. “Are those our marbles?” ask the hedgehog twins. Nobody helps.',
  '“You took things from all of them,” says {name}. “So who will want to help you?” Magnolia gets very quiet.',
  'So she gives it all back. Six pots, five pegs, four marbles, three spoons, two mittens and one sock. “I’m sorry,” she says.',
  'Now they all come to help. They pull and pull. But that tickles Cyril! He wiggles, and the knot gets tighter.',
  '“Pull in your feathers!” says {name}. Now they don’t tickle him. He lies still, and they get loose!',
  '“I’m not a rope,” says Cyril. “I’m sorry,” says Magnolia. “It wasn’t so lucky to take you.”',
  'The next Monday, she sees a sock. This time, she doesn’t take it. “{name}, whose sock is this?” she asks.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Magnolia Grabbity, a crow in a spotty apron. {name} watches Magnolia count. Everything she finds is lucky!',
  'On Monday, Magnolia finds one red sock on a washing line. “Lucky me!” she sings, and chalks one mark.',
  'On Tuesday, she finds two woolly mittens on Mole’s gate. “Lucky, lucky me!” Mole’s paws are a bit chilly.',
  'On Wednesday, she finds three wooden spoons on Badger’s windowsill. Badger has to stir his cake mix with a carrot.',
  'On Thursday, she finds four marbles in the grass. The hedgehog twins are still looking under every leaf.',
  'On Friday, she finds five pegs on a line. Mrs. Dewlap’s washing flaps away across the hill!',
  'On Saturday, she finds six flowerpots. She squeezes them in. CREAK! The whole nest sags like a hammock.',
  'On Sunday, Magnolia needs a rope to tie up her nest. And there, on the Warm Rock, lies a long stripy one!',
  '“Lucky, lucky ME!” She grabs it. {name} calls, “Wait! Does that rope have cucumber slices on its eyes?”',
  'The rope wakes up. It is Cyril Longwhistle, a grass snake, and he is very, very ticklish. “Hee hee! Put me down!”',
  'Her feathers tickle him. He wriggles and wraps and loops, until crow and snake are tied in one big bow. Bump!',
  '“Help!” calls Magnolia. The neighbours peep over the hedge. “Is that my sock?” “Are those my mittens?” Nobody comes.',
  '{name} asks gently, “Who will help, when you took something from all of them?” Magnolia goes very quiet.',
  'So she gives it all back: six pots, five pegs, four marbles, three spoons, two mittens and one sock. “Sorry.”',
  'Now the neighbours come running. They tug and pull. But every tug tickles Cyril. “Hee hee!” The knot gets tighter!',
  '{name} spots why. “Magnolia, tuck your feathers in!” No more tickles. Cyril stops wriggling, and loop by loop, they come free.',
  '“I am not a rope,” sniffs Cyril. Magnolia sighs. “My luckiest find turned into my most tangled day.”',
  'Next Monday, Magnolia finds a sock. She doesn’t grab it. “{name}, whose is this?” Her board says: Given back, one.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Magnolia Grabbity, a glossy crow in a spotty apron. A chalk board on her nest counts her lucky things. “Anything lying about is a gift from the sky!” Magnolia tells {name}.',
  'On Monday, Magnolia finds one red sock dangling from a washing line. “Lucky me!” she sings, and chalks one mark. Over the hedge, somebody is hopping about with one cold foot.',
  'On Tuesday, she finds two woolly mittens hanging on Mole’s garden gate. “Lucky, lucky me!” Two marks. Mole comes out to dig his carrots and blows on his chilly paws.',
  'On Wednesday, she finds three wooden spoons drying on Badger’s bakery windowsill. Three marks! Badger has to stir his cake mix with a carrot. It does not go well.',
  'On Thursday, she finds four marbles rolling in the grass. Four marks! The hedgehog twins search under every leaf and every dandelion, and one twin gets leaves stuck all over his prickles.',
  'On Friday, she finds five clothes pegs on a line. Five marks! Mrs. Dewlap the hare’s washing flaps away across the hill, and her spotty bloomers land on a cow.',
  'On Saturday, she finds six flowerpots outside Mole’s shed. She squeezes every one into her nest. CREAK! The branch bends, and the whole nest sags like a hammock.',
  'On Sunday, Magnolia needs a long rope to tie her nest back up. And there on the Warm Rock, stretched out in the sunshine, lies the longest, stripiest rope she has ever seen.',
  '“Lucky, lucky ME!” She swoops and grabs it. {name} calls out, “Wait! Since when do ropes wear cucumber slices on their eyes?” But Magnolia is already flapping away.',
  'The rope wakes up. It is Cyril Longwhistle, a green grass snake who naps here every Sunday. And Cyril is the most ticklish snake on the whole hill. “Hee hee! Put me down!”',
  'Magnolia’s feathers tickle his tummy. Cyril giggles and wriggles and wraps and loops, until crow and snake are tied in one big floppy bow. Bump! They tumble onto the grass.',
  '“Help!” calls Magnolia. The neighbours peep over the hedge. “Is that my sock in her nest?” says Mrs. Dewlap. “Are those my mittens?” says Mole. Nobody comes.',
  '{name} kneels beside the knot and asks gently, “Magnolia, who will help you, when you took something from every one of them?” Magnolia goes very quiet.',
  '“They weren’t lucky finds,” Magnolia whispers. “They were their things.” So, with help from {name}, it all goes back: six pots, five pegs, four marbles, three spoons, two mittens, one sock. “Sorry.”',
  'Now the neighbours come running. They tug the knot this way and that way. But every tug makes Magnolia’s feathers tickle Cyril. “Hee hee hee!” The knot gets even tighter!',
  '{name} spots the problem. “Magnolia, tuck your feathers in, tight!” She does. No more tickles. Cyril stops giggling, goes floppy, and loop by loop, Badger and Mole unwind them.',
  '“I am NOT a rope,” sniffs Cyril, putting his cucumbers back. Magnolia rubs her head. “My luckiest find turned into my most tangled day.” Badger brings real string to fix her nest.',
  'Next Monday, Magnolia finds a sock on the path. She doesn’t grab it. “{name}, whose is this?” And on her board, under the lucky marks, there is a new list: Given back, one.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Magnolia Grabbity, a glossy black crow in a spotty apron, with a chalk board nailed to her nest for counting lucky things. “Anything lying about is a gift from the sky!” Magnolia tells {name}. “Watch this week.”',
  'On Monday, Magnolia finds one red sock dangling from a washing line. “Lucky me!” she sings, and chalks one neat mark on her board. Over the hedge, somebody is hopping about on one cold foot.',
  'On Tuesday, she finds two woolly mittens hanging on Mole’s garden gate. “Lucky, lucky me!” Two marks. A little later, Mole comes out to dig his carrots and blows and blows on his chilly pink paws.',
  'On Wednesday, she finds three wooden spoons drying on the windowsill of Badger’s bakery. Three marks! Inside, Badger has to stir his cake mix with a carrot. It does not go well. There is batter on the ceiling.',
  'On Thursday, she finds four marbles rolling through the grass. Four marks! The hedgehog twins search under every leaf and every dandelion, and one twin ends up wearing six leaves on his prickles like a leafy coat.',
  'On Friday, she finds five clothes pegs on a line. Five marks! Mrs. Dewlap the hare’s washing flaps away across the hill, and her spotty bloomers land right on top of a very surprised cow.',
  'On Saturday, she finds six flowerpots outside Mole’s shed and squeezes every single one into her nest. CREAK! The branch bends low, and the whole nest sags like a hammock with too many cousins in it.',
  'On Sunday, Magnolia needs a long rope to tie her poor nest back up. And there on the Warm Rock, stretched out in the sunshine, lies the longest, stripiest rope she has ever seen in her life.',
  '“Lucky, lucky ME!” She swoops down and grabs it. {name} calls out, “Wait! Since when do ropes wear cucumber slices on their eyes?” But Magnolia is already flapping up, up, up with her prize.',
  'The rope wakes up. It is Cyril Longwhistle, a green-and-yellow grass snake who naps on the Warm Rock every Sunday. And Cyril is the most ticklish snake on the whole hill. “Hee hee! Put me down!”',
  'Magnolia’s feathers brush his tummy. Cyril giggles and wriggles and wraps and loops, round her wings and round her legs, until crow and snake are tied in one big floppy bow. Bump! They tumble onto the grass.',
  '“Help!” calls Magnolia. The neighbours peep over the hedge. “Is that my sock up in that nest?” says Mrs. Dewlap. “Are those my mittens?” says Mole. The hedgehog twins fold their arms. Nobody comes.',
  '{name} kneels down beside the wriggly knot and asks gently, “Magnolia, who will help you, when you took something from every single one of them?” Magnolia opens her beak to answer. Then she closes it again.',
  '“They weren’t lucky finds,” Magnolia whispers. “They were their things.” So, with help from {name}, every single thing goes back, counting down: six pots, five pegs, four marbles, three spoons, two mittens, one red sock. “Sorry.”',
  'Now the neighbours come running. They tug the knot this way and that way. But every tug makes Magnolia’s feathers tickle Cyril’s tummy. “Hee hee hee!” He wriggles, and the knot gets tighter and tighter and tighter!',
  '{name} spots the problem. “Magnolia, tuck your feathers in, nice and tight!” She does. No more tickles. Cyril stops giggling and goes as floppy as a noodle, and loop by loop, Badger and Mole unwind them.',
  '“I am NOT a rope,” sniffs Cyril, putting his cucumber slices back on. Magnolia rubs her head. “My luckiest find turned into my most tangled day.” Then Badger brings real string, and everyone helps fix her nest.',
  'Next Monday, Magnolia finds a sock lying on the path. She doesn’t grab it. “{name}, whose is this?” And on her chalk board, under all the lucky marks, there is a brand-new list: Given back, one.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Magnolia Grabbity, a glossy black crow in a spotty apron, who lives on Puddlemoss Hill under a planet with a ring round its middle. A chalk board is nailed to her nest for counting lucky things. “Anything lying about is a gift from the sky!” Magnolia tells {name}.',
  'On Monday, Magnolia finds one red sock dangling from a washing line. “Lucky me!” she sings, and chalks one neat mark on her board. Over the hedge, somebody is hopping about on one bare, chilly foot, muttering about socks.',
  'On Tuesday, she finds two woolly mittens hanging on Mole’s garden gate. “Lucky, lucky me!” Two marks. A little later, Mole comes out to dig up his breakfast carrots and has to blow and blow on his cold pink paws.',
  'On Wednesday, she finds three wooden spoons drying on the windowsill of Badger’s bakery. Three marks! Inside, Badger has to stir his cake mix with a carrot. It does not go well. There is batter on the ceiling, and some on Badger.',
  'On Thursday, she finds four marbles rolling through the grass. Four marks! The hedgehog twins search under every leaf and every dandelion on the hill, and one twin ends up wearing so many leaves on his prickles that he looks like a small walking bush.',
  'On Friday, she finds five clothes pegs on a line. Five marks! Mrs. Dewlap the hare’s washing flaps away across the hill like a flock of shirts, and her spotty bloomers land right on top of a very surprised cow.',
  'On Saturday, she finds six flowerpots outside Mole’s shed and squeezes every single one into her nest. CREAK! The branch bends low, and the whole nest sags like a hammock with far too many cousins in it. Magnolia frowns at it.',
  'On Sunday, Magnolia needs a long rope to tie her poor droopy nest back up. And there on the Warm Rock, stretched out in the sunshine, lies the longest, stripiest, most perfect rope she has ever seen in her whole life.',
  '“Lucky, lucky ME!” She swoops down and grabs it in both feet. {name} calls out, “Wait! Since when do ropes wear cucumber slices on their eyes?” But Magnolia is already flapping up, up, up with her wonderful prize.',
  'The rope wakes up. It is Cyril Longwhistle, a green-and-yellow grass snake who naps on the Warm Rock every Sunday without fail. And Cyril is, unfortunately, the most ticklish snake on the whole of Puddlemoss Hill. “Hee hee! Put me down!”',
  'Magnolia’s feathers brush his tummy. Cyril giggles and wriggles and wraps and loops, round her wings and round her legs and round himself twice, until crow and snake are tied in one big floppy bow. Bump! They tumble onto the grass.',
  '“Help!” calls Magnolia. The neighbours peep over the hedge. “Is that my sock up in that nest?” says Mrs. Dewlap. “Are those my mittens?” says Mole. The hedgehog twins fold their arms, which is tricky with prickles. Nobody comes.',
  '{name} kneels down beside the wriggly knot and asks gently, “Magnolia, who will help you, when you took something from every single one of them?” Magnolia opens her beak to say something clever. Then she closes it again, because there isn’t anything.',
  '“They weren’t lucky finds,” Magnolia whispers at last. “They were their things.” So, with help from {name}, every single thing goes back, counting down: six pots, five pegs, four marbles, three spoons, two mittens and one red sock. “Sorry. Really, truly sorry.”',
  'Now the neighbours come running, sleeves rolled up. They tug the knot this way and that way. But every tug makes Magnolia’s feathers tickle Cyril’s tummy. “Hee hee hee!” He wriggles helplessly, and the knot gets tighter and tighter and tighter!',
  '{name} spots the problem. “Magnolia, tuck your feathers in, nice and tight!” She does, squeezing her eyes shut. No more tickles. Cyril stops giggling and goes as floppy as a noodle, and loop by loop, Badger and Mole carefully unwind them.',
  '“I am NOT a rope,” sniffs Cyril, putting his cucumber slices back on with great dignity. Magnolia rubs her ruffled head. “My luckiest find turned into my most tangled day.” Then Badger brings real string, and the whole hill helps fix her nest.',
  'Next Monday, Magnolia finds a sock lying on the path. She doesn’t grab it. She doesn’t even chalk a mark. “{name}, whose is this?” And on her chalk board, under all the old lucky marks, there is a brand-new list: Given back, one.',
];

export default {
  id: 'magnolia-grabbity-finds-something-lucky-every-day',
  title: 'Magnolia Grabbity Finds Something Lucky Every Day',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'counting-days',
  touches: ['counting-along', 'kind-heroes'],
  source: {
    tale: 'The Crow and the Serpent',
    origin: 'Aesop’s Fables (Townsend no. 309)',
  },
  blurb:
    'Monday, one sock. Tuesday, two mittens. By Sunday, Magnolia the crow has found a lovely long stripy rope, and the rope is very, very ticklish. {name} helps untie the luckiest knot on the hill.',
  lesson:
    'Something that looks like a lucky find can turn into a big tangle, so look first, and ask whose it is.',
  artStyle:
    'Warm cut-paper collage with crayon scribbles and chalky textures, like a handmade counting book: each day’s page has a big painted weekday name and the found things laid out in a neat row to count. Palette of meadow greens, butter yellow, brick red and soft violet sky, with a pale ringed planet always hanging over Puddlemoss Hill. Magnolia Grabbity is a glossy blue-black crow with a bright orange beak, wearing a white apron with red polka dots; her messy twig nest has a little chalk board nailed to the front, covered in tally marks that grow every day. Cyril Longwhistle is a long, slim green grass snake with yellow stripes down his back and a creamy yellow tummy, wearing two cucumber slices over his eyes when he sunbathes. Mrs. Dewlap is a tall brown hare in a striped dress; Mole wears a green waistcoat; Badger is a floury baker in a tall white apron; the hedgehog twins are small and round with leaves stuck in their prickles. The pictures always let readers spot each neighbour missing the thing Magnolia just took.',
  scenes: [
    'Puddlemoss Hill under a ringed planet: the child waves up at Magnolia the crow in her polka-dot apron, beside her twig nest and its chalk tally board.',
    'MONDAY: Magnolia lifting one red sock off a washing line; in the background a hare hops on one bare foot behind the hedge.',
    'TUESDAY: Magnolia flying off with two woolly mittens from Mole’s gate; Mole blowing on cold paws by his carrot patch.',
    'WEDNESDAY: three wooden spoons in Magnolia’s feet; through the bakery window, Badger stirring with a carrot and batter splattered on the ceiling.',
    'THURSDAY: four marbles in Magnolia’s beak; the hedgehog twins searching under leaves, one covered in leaves like a little bush.',
    'FRIDAY: five pegs in Magnolia’s feet; washing blowing across the hill and spotty bloomers landing on a startled cow.',
    'SATURDAY: six flowerpots crammed into the nest; the branch bending and the nest drooping like a hammock; Magnolia frowning.',
    'SUNDAY: a long green-and-yellow stripy shape on a sunny rock, cucumber slices on its eyes; Magnolia’s eyes lighting up.',
    'Magnolia swooping and grabbing the stripy shape; the child pointing and calling out about the cucumber slices.',
    'Cyril the grass snake waking mid-air, cucumber slices flying off, giggling as feathers brush his tummy.',
    'Crow and snake tied together in one big floppy bow, tumbling onto the grass with a bump.',
    'Neighbours peeping over the hedge, frowning, each pointing at their own things in Magnolia’s nest; the hedgehog twins folding their arms.',
    'The child kneeling beside the knot, asking gently; Magnolia’s beak open, then shut, a small blush on her cheeks.',
    'Counting down: the child carrying each found thing back to its owner, from six flowerpots to one red sock; Magnolia saying sorry.',
    'Neighbours tugging the knot in every direction; Cyril laughing helplessly; the knot getting tighter.',
    'Magnolia with her feathers tucked in tight and eyes squeezed shut; Badger and Mole unwinding a floppy, calm Cyril loop by loop.',
    'Cyril putting his cucumber slices back on with great dignity; everyone fixing the nest with real string from Badger.',
    'The next Monday: Magnolia holding up a sock and asking the child; her chalk board now has a new column that says “Given back: 1”.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'The nest is sagging! What should {name} tell Magnolia: tie it up, or take some things out?',
      options: [
        {
          icon: '🧶',
          label: 'Tie it up',
          line: '“Tie it up!” says {name}. “Yes! I need a rope,” says Magnolia.',
        },
        {
          icon: '📦',
          label: 'Take some things out',
          line: '“Take some things out!” says {name}. “Never!” says Magnolia. “I need a rope.”',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Who should {name} give things back to first: Mrs. Dewlap the hare, or the hedgehog twins?',
      options: [
        {
          icon: '🧦',
          label: 'Mrs. Dewlap',
          line: '{name} takes the red sock back to Mrs. Dewlap first.',
        },
        {
          icon: '🦔',
          label: 'The hedgehog twins',
          line: '{name} rolls the marbles back to the hedgehog twins first.',
        },
      ],
    },
  ],
} satisfies StarterStory;
