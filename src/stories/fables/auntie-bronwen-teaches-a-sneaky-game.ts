import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Auntie! A wolf!” says {name}.',
  '“Shh! Sneaky game!”',
  'Nab! “Good boy!”',
  '“Is that fair?”',
  '“My toast?!”',
  '“My welly! My peg!”',
  '“You taught me!”',
  '“Oh, crumbs.”',
  '“My strawberries!”',
  '{name}: “New game!”',
  'Sneaky… GIVING!',
  'Plop! Plop! Plop!',
  '“Sorry, Mrs Gruntle.”',
  'Presents! Aw-hic-OOO!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Auntie, there’s a wolf with your sheep!” says {name}. “That’s Scrumble,” says Auntie Bronwen. “I found him when he was little. He thinks he’s a sheepdog!”',
  '“Let’s play a game,” says Auntie. “You walk very quietly. Then you take something, and nobody sees you! Let’s take one of Mrs Gruntle’s strawberries.”',
  'Scrumble goes under the fence, very quietly. He takes a big red strawberry! Auntie claps her hands. “Clever boy! Do it again!”',
  '“Is that fair?” asks {name}. “They’re Mrs Gruntle’s strawberries.” “It’s only a game,” says Auntie. So Scrumble plays it all week.',
  'The next morning, Auntie makes some toast. She looks away. When she looks back, it’s gone! “Who took my toast?”',
  'Then one of her boots is gone! Then the pin in her hair is gone too. Boing! Her curls pop out! Who is taking all her things?',
  '{name} finds them under the hay. Scrumble took them! He wags his tail. “I did it just like you showed me!” he says. “You clapped!”',
  '“Oh no,” says Auntie. “I taught him to take things. So now he takes MY things!” It isn’t a fun game when they’re your things.',
  'Here comes Mrs Gruntle the goat! “Who took all my strawberries?”',
  '“Scrumble is good at being sneaky,” says {name}. “So let’s teach him a new game. Let’s be sneaky and GIVE things!”',
  'Scrumble walks very quietly to Mrs Gruntle’s house. He puts the basket by her door. There’s a note in it. It says SORRY. Then he runs away!',
  'Scrumble loves this game even more! He gives Auntie back her boot. He gives back her pin. He even gives back her toast!',
  '“I’m sorry,” says Auntie to Mrs Gruntle. “I taught him to take your strawberries. That was wrong.” Mrs Gruntle smiles. “Come and have some tea,” she says.',
  'Now there are surprise presents all over the hill. Who put them there? Everybody knows! Aw-hic-OOO!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Auntie Bronwen, why is there a wolf in with your sheep?” asks {name}. “That’s Scrumble. Found him in a hedge. He thinks he’s a sheepdog.”',
  '“Fancy a game?” Auntie grins. “It’s called Sneaky Paws. Low belly, soft feet, quick nab! Let’s nab one of Mrs Gruntle’s strawberries.”',
  'Scrumble creeps under the fence, low and soft, and nabs one fat strawberry. Auntie claps and claps. “Clever boy! Again!”',
  '“Auntie, is that fair to Mrs Gruntle?” asks {name}. “Oh, it’s only a game, poppet,” says Auntie. Scrumble practises all week.',
  'On Monday morning, Auntie turns around, and her breakfast toast vanishes right off her plate. “Who took my toast?” There is only a trail of crumbs.',
  'Then her left welly disappears. Then the peg in her hair. Boing! Her silver curls spring everywhere. “Where is everything going?”',
  '{name} finds a pile under the hay: toast, welly, peg, whistle. Scrumble wags proudly. “You taught me, Auntie! Low belly, soft feet, quick nab!”',
  'Auntie flops onto a hay bale. “Oh, crumbs. I taught him to nab, so now he nabs from me. Whatever you teach comes back to you.”',
  'Then Mrs Gruntle the goat stomps up the hill, very cross. “Somebody has been nabbing my strawberries all week!”',
  '{name} has an idea. “Scrumble is very good at sneaky. So let’s teach him a new game. Sneaky GIVING!”',
  'Low belly, soft feet, quick… plop! Scrumble leaves the basket on Mrs Gruntle’s step, with a note that says SORRY.',
  'Scrumble loves sneaky giving even more than nabbing. He sneaks back the welly, the peg and the whistle. He even gives back one slightly chewed crust.',
  '“I’m sorry, Mrs Gruntle,” says Auntie. “I taught him a silly game.” Mrs Gruntle sniffs. Then she smiles. “Come for tea.”',
  'Now everyone on the hill wakes up to secret presents on their doorsteps, and everyone knows who left them. “Best game ever,” says Auntie, hugging {name}. “Aw-hic-OOO!” says Scrumble.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Auntie Bronwen,” says {name}, “why is there a wolf in with your sheep?” Auntie whistles through her teeth. “That’s Scrumble. Found him in a hedge as a pup. He thinks he’s a sheepdog.” The sheep look unconvinced.',
  '“Fancy a game?” Auntie grins, wiggling her odd wellies, one green, one spotty. “It’s called Sneaky Paws. Low belly, soft feet, quick nab! Let’s nab one of Mrs Gruntle’s prize strawberries. Just one.”',
  'Scrumble creeps under the fence, low and soft, on his too-big paws, and nabs one fat strawberry. Auntie claps and claps. “Clever boy! You’re a natural! Again!” Scrumble glows with pride.',
  '“Auntie, is that fair to Mrs Gruntle?” asks {name}. “Oh, it’s only a game, poppet,” says Auntie. And all week, Scrumble practises. Low belly. Soft feet. Quick nab.',
  'On Monday morning, Auntie’s breakfast toast vanishes right off her plate while she pours the tea. “Who took my toast?” There is a trail of crumbs leading out of the kitchen door.',
  'Then her left welly disappears. Then the clothes peg holding up her hair. Boing! Her silver curls spring out everywhere. “Where is everything GOING?” she cries, hopping on one foot.',
  '{name} peeks under the hay and finds a pile: toast, welly, peg, tin whistle and teapot lid. Scrumble wags his tail proudly. “You taught me, Auntie! Low belly, soft feet, quick nab! You clapped!”',
  'Auntie flops down onto a hay bale. “Oh, crumbs. I taught him to nab, so now he nabs from me.” She sighs. “Whatever you teach someone, they might just do right back to you.”',
  'Then Mrs Gruntle the goat comes stomping up the hill in her strawberry pinafore, very cross. “Somebody,” she says, “has been nabbing my strawberries ALL WEEK. I named every one of them!”',
  '{name} has an idea. “Scrumble is very, very good at sneaky. So let’s not stop the sneaky. Let’s teach him a new game. Sneaky GIVING!” Scrumble’s ears shoot straight up.',
  'Low belly, soft feet, quick… plop! Scrumble tiptoes down the hill and leaves the basket on Mrs Gruntle’s step, with a note in Auntie’s wobbly writing: SORRY. LOVE, THE NABBERS.',
  'Scrumble loves sneaky giving even more than sneaky nabbing. He sneaks back the welly, the peg, the whistle, the teapot lid and one slightly chewed crust of toast.',
  '“I’m so sorry, Mrs Gruntle,” says Auntie. “I taught him a silly game.” Mrs Gruntle sniffs a long sniff. Then her beard twitches into a smile. “Well. Come for tea. Bring the wolf.”',
  'Now everyone on the hill wakes up to secret presents on their doorsteps: daisies, eggs, one very polished pebble. “Best game ever taught,” says Auntie, hugging {name}. “Aw-hic-OOO!” says Scrumble.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Auntie Bronwen,” says {name}, “why is there a wolf in with your sheep?” Auntie whistles through her teeth. “That’s Scrumble. Found him in a hedge when he was a pup. He thinks he’s a sheepdog.” The sheep look extremely unconvinced.',
  '“Fancy a game?” Auntie grins, wiggling her odd wellies, one green, one spotty. “It’s called Sneaky Paws. Low belly, soft feet, quick nab! Let’s nab one of Mrs Gruntle’s prize strawberries. Just one. For fun.”',
  'Scrumble creeps under the fence, low and soft, tripping only once on his too-big paws, and nabs one fat strawberry. Auntie claps and claps. “Clever boy! You’re a natural! Again!” Scrumble glows with pride from nose to tail.',
  '“Auntie, is that fair to Mrs Gruntle?” asks {name}. “Oh, it’s only a game, poppet,” says Auntie, waving a hand. And all week, Scrumble practises and practises. Low belly. Soft feet. Quick nab. He gets very, very good.',
  'On Monday morning, Auntie’s breakfast toast vanishes right off her plate while she pours the tea. “Who took my toast?” There is a trail of buttery crumbs leading out of the kitchen door and across the yard.',
  'Then her left welly disappears. Then the clothes peg holding up her hair. Boing! Her silver curls spring out everywhere like a burst cushion. “Where is everything GOING?” she cries, hopping about on one foot.',
  '{name} peeks under the hay and finds a tidy pile: toast, welly, peg, tin whistle and a teapot lid. Scrumble wags his tail proudly. “You taught me, Auntie! Low belly, soft feet, quick nab! And you clapped!”',
  'Auntie flops down onto a hay bale. “Oh, crumbs. I taught him to nab, so now he nabs from me.” She sighs a big sigh. “Whatever you teach someone, they might just do right back to you. Even the silly bits.”',
  'Then Mrs Gruntle the goat comes stomping up the hill in her strawberry pinafore, very cross indeed. “Somebody,” she says, “has been nabbing my strawberries ALL WEEK. I had names for every one of them! Where is Big Barbara?”',
  '{name} has an idea. “Scrumble is very, very good at sneaky. So let’s not stop the sneaky. Let’s just teach him a brand-new game. It’s called Sneaky GIVING!” Scrumble’s ears shoot straight up like two flags.',
  'Low belly, soft feet, quick… plop! Scrumble tiptoes down the hill and leaves the basket on Mrs Gruntle’s step, with a note in Auntie’s wobbly writing: SORRY ABOUT YOUR STRAWBERRIES. LOVE, THE NABBERS.',
  'Scrumble loves sneaky giving even more than sneaky nabbing. Before lunch, he sneaks back the welly, the peg, the whistle, the teapot lid, and one slightly chewed crust of toast, which Auntie says is the thought that counts.',
  '“I’m so sorry, Mrs Gruntle,” says Auntie. “I taught him a silly game, and it came straight back to nab my toast.” Mrs Gruntle sniffs a very long sniff. Then her beard twitches into a smile. “Well. Come for tea. Bring the wolf.”',
  'Now everyone on the hill wakes up to secret presents on their doorsteps: daisies, eggs, one very polished pebble. “Best game I ever taught him,” says Auntie, hugging {name}. “Well, you taught him.” “Aw-hic-OOO!” says Scrumble.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Auntie Bronwen,” says {name}, “why is there a wolf in with your sheep?” Auntie whistles through the gap in her teeth. “That’s Scrumble. Found him in a hedge when he was a scrap of a pup. He thinks he’s a sheepdog.” The sheep look extremely unconvinced.',
  '“Fancy a game?” Auntie grins, wiggling her odd wellies, one green, one spotty, both muddy. “It’s called Sneaky Paws. Low belly, soft feet, quick nab! Let’s nab one of Mrs Gruntle’s prize strawberries from over the fence. Just one. For fun.”',
  'Scrumble creeps under the fence, low and soft, tripping only once on his enormous too-big paws, and nabs one fat, shiny strawberry. Auntie claps and claps. “Clever boy! You’re a natural! Again, again!” Scrumble glows with pride from his nose to the tip of his tail.',
  '“Auntie, is that really fair to Mrs Gruntle?” asks {name}. “Oh, it’s only a game, poppet,” says Auntie, waving a muddy hand. And all week long, Scrumble practises and practises. Low belly. Soft feet. Quick nab. He gets very, very, VERY good at it.',
  'On Monday morning, Auntie’s breakfast toast vanishes right off her plate while she is busy pouring the tea. “Hang on. Who took my toast?” There is a trail of buttery crumbs leading out of the kitchen door, across the yard and into the barn.',
  'Then her left welly disappears. Then the clothes peg holding up her hair. Boing! Her silver curls spring out everywhere like a burst cushion. “Where is everything GOING?” she cries, hopping about the yard on one foot while the sheep pretend not to notice.',
  '{name} peeks under the hay and finds a very tidy pile: toast, welly, peg, tin whistle and a teapot lid. Scrumble thumps his tail proudly. “You taught me, Auntie! Low belly, soft feet, quick nab! And when I nabbed the very first one, you clapped!”',
  'Auntie flops down onto a hay bale, curls everywhere. “Oh, crumbs. I taught him to nab, so now he nabs from me.” She sighs the biggest sigh on the hill. “Whatever you teach someone, they might just do right back to you. Even the silly bits. Especially the silly bits.”',
  'Then Mrs Gruntle the goat comes stomping up the hill in her strawberry pinafore, very cross indeed, her beard quivering. “Somebody,” she says, “has been nabbing my strawberries ALL WEEK. I had names for every single one of them! Where is Big Barbara?”',
  '{name} has an idea. “Scrumble is very, very good at sneaky. So let’s not stop the sneaky. Let’s just teach him a brand-new game. It’s called Sneaky GIVING! Same paws, different job.” Scrumble’s ears shoot straight up like two little flags.',
  'Low belly, soft feet, quick… plop! Scrumble tiptoes all the way down the hill and leaves the basket on Mrs Gruntle’s step, with a note in Auntie’s wobbly writing: SORRY ABOUT YOUR STRAWBERRIES (ESPECIALLY BIG BARBARA). LOVE, THE NABBERS.',
  'Scrumble loves sneaky giving even more than sneaky nabbing. Before lunch, he sneaks back the welly, the peg, the whistle, the teapot lid, and one slightly chewed crust of toast, which Auntie says is definitely the thought that counts.',
  '“I’m so sorry, Mrs Gruntle,” says Auntie, pegging her curls back up. “I taught him a silly game, and it came straight back to nab my toast.” Mrs Gruntle sniffs a very long sniff. Then her beard twitches into a smile. “Well. Come for tea. Bring the wolf.”',
  'Now everyone on Wobblecombe Hill wakes up to secret presents on their doorsteps: daisies, eggs, one extremely polished pebble. “Best game I ever taught him,” says Auntie, hugging {name}. “Well. Best game you taught him.” “Aw-hic-OOO!” says Scrumble, which means yes.',
];

export default {
  id: 'auntie-bronwen-teaches-a-sneaky-game',
  title: 'Auntie Bronwen Teaches a Sneaky Game (Aw-hic-OOO!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'kind-heroes'],
  source: { tale: 'The Shepherd and the Wolf', origin: 'Aesop’s Fables (Townsend no. 84)' },
  blurb:
    'Auntie Bronwen teaches her lanky wolf pup a cheeky game called Sneaky Paws, and claps when he nabs a strawberry. Then her toast goes missing. And her welly. And her hair peg… Luckily {name} invents a much better game.',
  lesson:
    'Be careful what you teach others, because they might do it right back to you, so teach them good things.',
  artStyle:
    'Loose, lively ink-and-watercolor with scratchy pen lines and splashy washes in grass green, strawberry red, wool cream and a soft twilight lilac, on a breezy hill farm called Wobblecombe Hill, where two small pale moons hang in the daytime sky and the dry-stone walls zigzag. Auntie Bronwen is a tall, rosy shepherd with a wild cloud of silver curls held up by a wooden clothes peg, a gap in her front teeth, a mustard knitted jumper with darned elbows, and odd wellies (one green, one white with red spots). Scrumble is a lanky grey wolf pup with huge too-big paws, a white sock on one back leg, ears that flop at the tips and shoot up when excited; when he howls a hiccup bubble pops out (“Aw-hic-OOO!”). Mrs Gruntle is a stout white nanny goat with a long beard, a strawberry-print pinafore and a garden of strawberries with little name flags (one, “Big Barbara”, is enormous). The sheep are woolly and deeply unimpressed in every picture. Cheeky, warm and windy.',
  scenes: [
    'A sheep pen on Wobblecombe Hill: the child pointing at a lanky wolf pup among the sheep; Auntie Bronwen leaning on the gate, whistling through her teeth.',
    'Auntie crouching low like a spy, demonstrating “Sneaky Paws” to Scrumble and the child, with Mrs Gruntle’s strawberry patch over the fence.',
    'Scrumble wriggling under the fence with a fat strawberry in his mouth; Auntie clapping wildly; a sheep rolling its eyes.',
    'The child asking a question, hands on hips; Auntie waving it off; a small montage of Scrumble practising sneaking all week.',
    'Auntie’s kitchen: an empty plate, Auntie mid-pour of tea, a crumb trail leading out of the door.',
    'Auntie hopping on one foot with one welly, silver curls exploding out of place, as her peg vanishes.',
    'Under the hay: a neat pile of toast, a welly, a clothes peg, a tin whistle and a teapot lid; Scrumble wagging proudly; the child peeking.',
    'Auntie flopped on a hay bale, curls everywhere, thinking hard; the child sitting beside her.',
    'Mrs Gruntle storming up the hill in her strawberry pinafore, pointing at empty name flags in her strawberry patch.',
    'The child explaining the new game; Scrumble’s ears shooting straight up.',
    'Scrumble tiptoeing down the hill with a basket and a wobbly SORRY note to Mrs Gruntle’s doorstep.',
    'Scrumble sneaking things back into place: welly by the door, peg on the table, whistle on its hook, one chewed crust on Auntie’s plate.',
    'Mrs Gruntle’s doorstep: Auntie apologising; Mrs Gruntle’s beard twitching into a smile; a teapot waiting inside.',
    'Morning on Wobblecombe Hill: neighbours opening doors to daisies, eggs and a polished pebble; Auntie hugging the child; Scrumble mid-hiccup-howl.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'How should {name} say hello to the wolf pup: “Here, boy!” or a polite “How do you do?”',
      options: [
        { icon: '🐺', label: 'Here, boy!', line: 'Scrumble bounds over and howls. “Aw-hic-OOO!”' },
        {
          icon: '🎩',
          label: 'How do you do?',
          line: 'Scrumble bows, trips on his paws, and howls. “Aw-hic-OOO!”',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should Scrumble sneak to Mrs Gruntle first, {name}: a basket of eggs or a bunch of daisies?',
      options: [
        { icon: '🥚', label: 'Basket of eggs', line: 'Into a basket go six brown eggs.' },
        { icon: '🌼', label: 'Bunch of daisies', line: 'Into a basket go twelve fat daisies.' },
      ],
    },
  ],
} satisfies StarterStory;
