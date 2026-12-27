import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Play foxes, Grandma?”',
  'A hundred tricks!',
  '{name} the cat: one trick.',
  'Woof! Real puppies!',
  '“Which trick, Grandma?”',
  'Up the tree! Zip!',
  'Lick, lick, lick!',
  'Trick one hundred!',
  'Whistle! SIT!',
  'Bye bye, puppies!',
  'One good trick.',
  'Whistle! Sit! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Grandma, let’s play foxes and cats!” says {name}. “I’ll be the fox!” says Grandma. She puts on a duster for a tail.',
  '“A fox has a hundred tricks to get away from dogs,” says Grandma. “I wrote them all in this book!”',
  '“I’m the cat,” says {name}. “I have just one trick. I climb up the pear tree!”',
  '“Now we need some dogs,” says Grandma. “Woof!” Then they hear a real woof! Seven muddy puppies run in from next door!',
  '“Quick, Grandma! Do a trick!” “Wait,” says Grandma. She looks in her book. “Trick one… no. Trick two… no.”',
  '{name} climbs up the pear tree, into the treehouse. Zip! The puppies can’t get up there. “Climb up, Grandma!” “Wait! I’m on trick three!”',
  'Grandma tries to lie still like a log. But seven puppies lick her face! Now she’s laughing.',
  '{name} sees the book in the grass. It’s open to the last page. “Grandma! Trick one hundred! Whistle, and say SIT!”',
  'Grandma whistles. “SIT!” And all seven puppies sit down! “Why didn’t you do that one first?” asks {name}.',
  'Mrs Adebayo comes from next door. “I’m so sorry! Come home, puppies!” Bye-bye, puppies!',
  '“I had a hundred tricks,” says Grandma. “I took too long to pick one! You had one good trick, and you used it.”',
  'The next week, the puppies come back. Grandma doesn’t look in her book. She just whistles. Sit! “Now I’m a fox AND a cat!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Grandma, let’s play foxes and cats.” “Ooh! Bags I the fox.” Grandma tucks a feather duster in her belt for a tail.',
  '“How many tricks has a fox got?” “A hundred!” Grandma pulls a notebook out of pocket thirty-seven. “All written down.”',
  '“Cats only have one trick,” says {name}. “Climb the pear tree.” “Just one? Do you want to borrow some of mine?”',
  '“Now we need hounds. Pretend ones. Woof!” says Grandma. Then, real woofs. Next door’s gate is open. Seven muddy puppies!',
  '“Quick, Grandma, which trick?” “Hang on, love. Trick one: hide in the compost. Too smelly. Trick two: be a bush…”',
  'Zip! Up the pear tree goes {name}, into the treehouse, in three seconds. “Grandma, climb!” “Trick three: run in circles!”',
  'The puppies love circles. “Trick fourteen: lie still like a log.” Seven puppies lick Grandma’s face. They find the biscuits too.',
  'From the treehouse, {name} spots the notebook in the grass, flapping open. “Grandma! Trick one hundred: WHISTLE and say SIT!”',
  'Grandma whistles. “SIT!” Seven muddy bottoms sit down. “Grandma, why didn’t you start with that one?” “It was at the end, love.”',
  'Mrs Adebayo from next door comes running. “So sorry! Come on, puppies.” Grandma waves, covered in grass and licks.',
  '“A cat with one good trick beats a fox with a hundred in a notebook,” says Grandma. “Maybe you need just one,” says {name}.',
  'Next Saturday, the gate is open again. Grandma does not open her notebook. She whistles. Sit! “I’m a cat-fox now.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Grandma, let’s play foxes and cats.” “Ooh! Bags I the fox.” Grandma tucks a feather duster into her belt for a tail. “And you, {name}, can be the cat.”',
  '“How many tricks has a fox got, Grandma?” “A hundred!” Grandma pulls a notebook out of pocket thirty-seven of her gardening apron. “All written down. In order.”',
  '“Cats only have one trick,” says {name}. “Climb the pear tree, fast.” “Just one? Oh, poor puss. Would you like to borrow one of mine? Trick fifty-four is very good.”',
  '“Now we need hounds. Pretend ones. Woof! Woof!” says Grandma, being the hounds as well. Then come real woofs. Next door’s gate is open. Seven muddy spaniel puppies come tumbling in!',
  '“Quick, Grandma, which trick?” “Hang on, love, let me find my place. Trick one: hide in the compost heap. Too smelly. Trick two: pretend to be a bush. Where’s a bush?”',
  'Zip! Up the pear tree goes {name}, into the treehouse, in three seconds flat. “Grandma, climb!” “Not yet, I’m on trick three: run in circles to confuse them!”',
  'The puppies love circles. “Trick fourteen: lie still as a log.” Grandma flops on the lawn. Seven puppies lick her face. Then they find the biscuits in pocket sixty-two.',
  'From the treehouse, {name} looks down for anything that might help. The notebook is lying in the grass, flapping open at the very last page. “Grandma! Trick one hundred: WHISTLE, then say SIT!”',
  'Grandma whistles, loud and high. “SIT!” Seven muddy bottoms sit down at once. “Grandma, why didn’t you start with that one?” “Well, love, it was at the end. I hadn’t got that far.”',
  'Mrs Adebayo from next door comes running. “So sorry! Come on, puppies, home.” Grandma waves from the lawn, covered in grass, mud and licks. One puppy runs off with her tail.',
  '“You know,” says Grandma, “a cat with one good trick beats a fox with a hundred in a notebook.” “Maybe you just need one,” says {name}. Grandma tears out page one hundred and keeps it.',
  'Next Saturday, the gate is open again. Grandma does not open her notebook. She just whistles. Sit! Seven bottoms sit. “Look, {name}. I’m a cat-fox now.” Lemonade in the treehouse.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Grandma, let’s play foxes and cats.” “Ooh! Bags I the fox.” Grandma tucks a pink feather duster into her belt for a tail and wiggles it. “And you, {name}, can be the cat.”',
  '“How many tricks has a fox got, Grandma?” “A hundred!” Grandma pulls a notebook out of pocket thirty-seven of her gardening apron. It has a hundred pockets. She counted. “All written down. In order.”',
  '“Cats only have one trick,” says {name}. “Climb the pear tree, fast.” “Just one? Oh, poor puss. Would you like to borrow one of mine? Trick fifty-four is very good. You pretend to be a garden gnome.”',
  '“Now we need hounds. Pretend ones. Woof! Woof!” says Grandma, being the hounds as well. Then come real woofs. Next door’s gate is open. Seven muddy spaniel puppies come tumbling across the lawn!',
  '“Quick, Grandma, which trick?” “Hang on, love, let me find my place. Trick one: hide in the compost heap. No, much too smelly. Trick two: pretend to be a bush. Where’s a bush when you need one?”',
  'Zip! Up the pear tree goes {name}, into the treehouse, in three seconds flat. “Grandma, climb!” “Not yet, I’m only on trick three: run in circles to confuse them!” Round and round goes Grandma.',
  'The puppies love circles. They join in. “Trick fourteen: lie still as a log.” Grandma flops on the lawn. Seven puppies lick her face, her ears and her glasses. Then they find the biscuits in pocket sixty-two.',
  'From the treehouse, {name} looks down for anything that might help. The notebook is lying in the grass, flapping open in the breeze, right at the very last page. “Grandma! Trick one hundred: WHISTLE, then say SIT!”',
  'Grandma puts two fingers in her mouth and whistles, loud and high. “SIT!” Seven muddy bottoms sit down at once. “Grandma, why didn’t you start with that one?” “Well, love, it was at the end. I hadn’t got that far.”',
  'Mrs Adebayo from next door comes running, very pink. “So sorry! Come on, puppies, home time.” Grandma waves from the lawn, covered in grass, mud and licks. The smallest puppy trots off proudly with her feather-duster tail.',
  '“You know,” says Grandma, picking a leaf out of her hair, “a cat with one good trick beats a fox with a hundred in a notebook.” “Maybe you just need one,” says {name}. Grandma tears out page one hundred and keeps it.',
  'Next Saturday, the gate is open again. Woof! Grandma does not open her notebook. She just whistles. Sit! Seven bottoms sit. “Look, {name}. I’m a cat-fox now.” They have lemonade in the treehouse to celebrate.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Grandma, let’s play foxes and cats.” “Ooh! Bags I the fox.” Grandma tucks a pink feather duster into her belt for a tail and gives it a tremendous wiggle. “And you, {name}, can be the cat. Ears on, please.”',
  '“How many tricks has a fox got, Grandma?” “A hundred!” Grandma pulls a notebook out of pocket thirty-seven of her gardening apron. The apron has exactly a hundred pockets. She counted twice. “All written down, love. Neatly. In order.”',
  '“Cats only have one trick,” says {name}. “Climb the pear tree, fast.” “Just one? Oh, poor puss. Would you like to borrow one of mine? Trick fifty-four is very good. You stand still and pretend to be a garden gnome.”',
  '“Now we need hounds. Pretend ones. Woof! Woof! Aroooo!” says Grandma, being the hounds as well. Then come real woofs. Next door’s gate has swung open. Seven muddy spaniel puppies come tumbling across the lawn, ears flapping!',
  '“Quick, Grandma, which trick?” “Hang on, love, let me find my place. Trick one: hide in the compost heap. No, much too smelly. Trick two: pretend to be a bush. Where on earth is a bush when you need one?”',
  'Zip! Up the pear tree goes {name}, into the treehouse, in three seconds flat. “Grandma, climb!” “Not yet, I’m only on trick three: run in circles to confuse them!” Round and round and round goes Grandma.',
  'The puppies love circles. They join in, yapping. “Trick fourteen: lie still as a log.” Grandma flops on the lawn. Seven puppies lick her face, her ears and her glasses. Then they sniff out the biscuits in pocket sixty-two.',
  'From the treehouse, {name} looks down for anything that might help. The notebook is lying in the grass, flapping open in the breeze, right at the very last page. “Grandma! Grandma! Trick one hundred: WHISTLE, then say SIT!”',
  'Grandma puts two fingers in her mouth and whistles, loud and high, like a kettle. “SIT!” Seven muddy bottoms sit down at once. “Grandma, why didn’t you start with that one?” “Well, love, it was right at the end. I hadn’t got that far.”',
  'Mrs Adebayo from next door comes running, very pink and puffed. “So sorry! Come on, puppies, home time.” Grandma waves from the lawn, covered in grass, mud and licks. The smallest puppy trots off proudly with her feather-duster tail.',
  '“You know,” says Grandma, picking a leaf out of her hair, “a cat with one good trick beats a fox with a hundred in a notebook.” “Maybe you just need one,” says {name}. Grandma carefully tears out page one hundred and tucks it in pocket one.',
  'Next Saturday, the gate is open again. Woof! Grandma does not even open her notebook. She just whistles. Sit! Seven bottoms sit. “Look, {name}. I’m a cat-fox now.” They have lemonade in the treehouse, and Grandma climbs up first.',
];

export default {
  id: 'grandma-has-a-hundred-tricks',
  title: 'Grandma Has a Hundred Tricks (Number One Hundred Is the Good One)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'love-game'],
  source: { tale: 'The Fox and the Cat (one trick or a hundred)', origin: 'Aesopic tradition' },
  blurb:
    'Grandma plays the fox, with a hundred tricks in a notebook and a feather-duster tail. {name} plays the cat, with just one. Then next door’s seven muddy puppies come tumbling in, and Grandma is still on trick three.',
  lesson: 'One good trick you really know beats a hundred you can’t choose between.',
  artStyle:
    'Warm, scribbly back-garden picture-book art in colored pencil and crayon over loose watercolor washes, like a family sketchbook: a sunny Saturday lawn, a compost heap, an old pear tree with a wonky wooden treehouse and a rope ladder, a gap in the fence to next door. Palette of grass green, pear yellow, terracotta, sky blue and spaniel brown-and-white. Grandma is tall and bony with a big frizzy grey bun, round red glasses, wellies with odd socks, and a gardening apron covered in exactly one hundred small numbered pockets; a pink feather duster is tucked into her belt as a fox tail; she carries a fat floral notebook stuffed with lists. The child wears card cat ears and a drawn-on whisker face. The seven spaniel puppies are muddy, floppy-eared, brown-and-white, each with a different patch, and the smallest has one white ear. Mrs Adebayo from next door wears a yellow cardigan and slippers.',
  scenes: [
    'Grandma in her hundred-pocket apron tucking a pink feather duster into her belt as a tail; the child putting on card cat ears.',
    'Grandma proudly holding open a fat notebook titled ONE HUNDRED TRICKS; the list unspooling down the page.',
    'The child pointing up at the pear tree with the treehouse; Grandma offering the notebook, frozen as a garden gnome.',
    'Grandma on all fours going “Woof!”; behind her the fence gate swinging open and seven muddy puppies tumbling through.',
    'Grandma flipping pages frantically, holding a pot plant in front of her face as a bush; puppies racing closer.',
    'The child up in the treehouse already; Grandma running in circles on the lawn with puppies happily chasing her.',
    'Grandma lying flat on the grass laughing, seven puppies licking her face and nosing biscuits out of an apron pocket.',
    'The child leaning out of the treehouse pointing at the notebook in the grass, open at TRICK 100: WHISTLE, SAY SIT.',
    'Grandma whistling with two fingers; seven puppies sitting in a perfect muddy row.',
    'Mrs Adebayo in a yellow cardigan scooping up puppies; the smallest puppy trotting away with the feather-duster tail.',
    'Grandma, covered in grass, tearing out the last page of the notebook; the child grinning.',
    'The next Saturday: Grandma whistling, seven puppies sitting; then Grandma and the child sipping lemonade in the treehouse.',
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
      ask: 'Grandma has a hundred tricks to lend. Should {name} borrow one, or keep just the one cat trick?',
      options: [
        {
          icon: '📓',
          label: 'Borrow a trick',
          line: '{name} borrows the garden gnome trick and stands very, very still. Then it’s time for hounds.',
        },
        {
          icon: '🐱',
          label: 'Keep just one',
          line: '“One is plenty, thank you,” says {name}. Then it’s time for hounds.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Grandma is covered in puppies! Should {name} shout for Grandma, or look around for a clue?',
      options: [
        {
          icon: '📢',
          label: 'Shout for Grandma',
          line: '“GRANDMA!” shouts {name}. But Grandma is laughing too much to hear.',
        },
        {
          icon: '🔍',
          label: 'Look for a clue',
          line: '{name} leans out of the treehouse, looking hard.',
        },
      ],
    },
  ],
} satisfies StarterStory;
