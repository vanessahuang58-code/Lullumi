import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Lorenzo! Chill, {name}.',
  'Ouch! Ankle! Rest.',
  'Rabbits! Munch, munch.',
  'Goat! Munch, munch.',
  'Geese! Munch, munch.',
  'Nurse Cat! Munch!',
  'No clover! Rumble!',
  '{name} sees empty paws.',
  '“Please stop eating!”',
  'Oops! Sorry, Lorenzo!',
  'Presents! Thank you!',
  'Thank you, Dibs!',
  'Dance! “No, thanks!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Meet Lorenzo, {name}! He’s a big deer. He never gets mad. He just says, “Chill as a hill!” That means he’s calm.',
  'Lorenzo falls when he’s dancing, and he hurts his foot. The doctor says, “Rest at home.” His home is a field of clover. That’s his food too!',
  'Eight rabbits come to see him. They sing him a song. Then they eat some of his clover! “Have some!” he says.',
  'Next, a goat comes. She reads him a poem. Then she eats the poem! And she eats his clover too. “Chill as a hill.”',
  'Then two geese come to talk to him. Honk, honk! They eat his clover too. Munch, munch. There’s not much left now!',
  'Nurse Purrkins the cat comes to look at his foot. She eats up all his clover cakes! “Chill as… a hill,” says Lorenzo.',
  'Now the clover is all gone. There’s nothing left for Lorenzo to eat! His tummy goes GRRRUMBLE!',
  '{name} sees it. They all came to eat Lorenzo’s food! Only Dibs the mole helped. She’s tiny, and she brings him water.',
  '“Do you feel better?” asks the cat. Lorenzo is still calm. “I’ll feel better when you all stop eating my food,” he says.',
  '“Oops!” they say. “You never told us that you minded! We’re sorry.” “I’m not mad,” says Lorenzo. “But I’m so hungry.”',
  'They all run home. Then they come back with carrots for him, and with seeds. They plant them, so his clover will grow again!',
  '“Thank you, Dibs,” says Lorenzo. “You helped me every day.” He hangs her tiny cup on his horns.',
  'Now his foot is better, and he can dance! Someone wants to hang a kite on him. “No, thanks!” he says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Meet Lorenzo Mossby, {name}, the calmest stag in Clover Hollow. Everyone hangs things on his antlers. He just murmurs, “Chill as a hill.”',
  'At the barn dance, Lorenzo twirls, slips in a puddle and twists his ankle. “Rest in your clover patch for a week,” says Doctor Heron.',
  'Then eight rabbit cousins come to cheer him up. They sing a song and munch a ring of clover. “Help yourselves,” sighs Lorenzo.',
  'Next, Nanette the goat reads him a poem. Then she eats the poem. Then she eats more clover. “Chill as a hill.”',
  'Then two gossipy geese waddle over. “Honk! Have you heard?” Munch, munch. The clover gets smaller and smaller.',
  'Nurse Purrkins the cat arrives in a white apron. “Say ahh,” she purrs, and gobbles his clover cakes. “Chill as… a hill.”',
  'Soon there is no clover left at all. Not one leaf. Lorenzo’s tummy goes GRRRUMBLE. “Chill as a… hmm.”',
  '{name} notices something. Everyone came with empty paws and left with full cheeks. Only Dibs the tiny mole brought him water.',
  '“And how are we feeling today?” purrs Nurse Purrkins. Lorenzo smiles calmly. “I’ll feel much better when everyone stops eating my patch.”',
  'Everyone freezes. “Oops,” say the rabbits. “We thought you didn’t mind,” mumbles the goat. “I’m chill,” says Lorenzo. “But I’m hungry.”',
  'The visitors hurry home. They come back with carrots, fresh hay and a bag of clover seeds, and they plant them together.',
  '“Thank you, Dibs,” whispers Lorenzo. “You brought me something every single day.” He hangs her tiny thimble on his antler, in the best spot.',
  'A week later, Lorenzo dances again, and everyone brings a dish. Someone tries to hang a kite on him. “No, thanks,” he answers. “Chill as a hill.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Meet Lorenzo Mossby, {name}, the calmest stag in Clover Hollow. Everyone hangs things on his big antlers: a kite, a bird feeder, somebody’s socks. Lorenzo doesn’t mind. He just murmurs, “Chill as a hill.”',
  'At the barn dance, Lorenzo does a fancy twirl, slips in a puddle and twists his ankle. Doctor Heron wraps it up. “Rest in your clover patch for a week, and eat lots of clover.”',
  'The next morning, eight rabbit cousins hop over to cheer him up. They sing him a get-well song, and while they sing, they munch a ring of his clover. “Help yourselves,” sighs Lorenzo.',
  'Next, Nanette the goat reads him a poem she wrote. Then she eats the poem. Then she eats a big patch of clover, for dessert. Lorenzo smiles. “Chill as a hill.”',
  'Then two gossipy geese waddle over. “Honk! Have you heard the news?” They talk all afternoon. Munch, munch, honk, munch. The clover patch gets smaller and smaller.',
  'Then Nurse Purrkins the cat arrives in a crisp white apron. “Say ahh,” she purrs, and while he says ahh, she gobbles up his whole tin of clover cakes. “Chill as… a hill.”',
  'Soon there is no clover left at all. Not one leaf. Not one flower. Lorenzo’s tummy goes GRRRUMBLE, louder than a tractor. He tries to say it. “Chill as a… hmm.”',
  '{name} notices something. Every visitor came with empty paws and left with full cheeks. Only Dibs the tiny mole brought something: a thimble of cool water, every day. “Lorenzo, who brought YOU anything?”',
  'Just then, Nurse Purrkins comes back, licking her whiskers. “And how are we feeling today, dear?” Lorenzo stays very calm. “I’ll feel much better,” he says, “when everyone stops eating my patch.”',
  'Everyone freezes. “Oops,” say the eight rabbits. “We thought you didn’t mind,” mumbles the goat. Lorenzo nods. “I’m chill. But chill doesn’t mean you can take everything. And I’m really hungry.”',
  'The visitors hurry home, and this time they come back with presents: carrots, fresh hay, a poem nobody eats, and a big bag of clover seeds. They plant them together.',
  '“Thank you, Dibs,” whispers Lorenzo. “You were the real friend. You brought me something every single day, and took nothing.” He hangs her tiny thimble on his antler, in the very best spot.',
  'A week later, Lorenzo’s ankle is better. At the barn dance, everyone brings a dish to share. Someone tries to hang a kite on him. “No, thanks,” he answers, smiling. “Chill as a hill.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Meet Lorenzo Mossby, {name}, the calmest stag in Clover Hollow, under a big ringed planet. Everyone hangs things on his wide antlers: a kite, a bird feeder, somebody’s socks. Lorenzo never minds. He just murmurs, “Chill as a hill.”',
  'At the barn dance, Lorenzo does a fancy twirl, slips in a puddle and twists his ankle. Doctor Heron wraps it in a stripy bandage. “Rest in your clover patch for one week, and eat lots and lots of clover.”',
  'The very next morning, eight rabbit cousins hop over to cheer him up. They sing him a get-well song in eight different keys, and while they sing, they munch a ring of his clover. “Help yourselves,” sighs Lorenzo.',
  'Next, Nanette the goat reads him a long poem she wrote about ankles. Then she eats the poem. Then she eats a big patch of clover, for dessert. Lorenzo just smiles. “Chill as a hill.”',
  'Then two gossipy geese waddle over. “Honk! Have you heard the news? Have you heard the OTHER news?” They talk all afternoon. Munch, munch, honk, munch. The clover patch gets smaller and smaller.',
  'Then Nurse Purrkins the cat arrives in a crisp white apron. “Say ahh,” she purrs, peering into his mouth, and while he says ahh, she gobbles up his whole tin of clover cakes. “Chill as… a hill.”',
  'Soon there is no clover left at all. Not one leaf. Not one little pink flower. Lorenzo’s tummy goes GRRRUMBLE, louder than a tractor going uphill. He tries to say it. “Chill as a… hmm.”',
  '{name} notices something. Every visitor came with empty paws and left with full cheeks. Only Dibs the tiny mole brought something: a thimble of cool water, every single day. “Lorenzo,” asks {name}, “who brought YOU anything?”',
  'Just then, Nurse Purrkins comes back, licking crumbs off her whiskers. “And how are we feeling today, dear?” Lorenzo stays very, very calm. “I’ll feel much better,” he says, “when everyone stops eating my patch.”',
  'Everyone freezes. “Oops,” say all eight rabbits. “We thought you didn’t mind,” mumbles the goat. Lorenzo nods. “I’m chill. But chill doesn’t mean you can take everything. And I’m really, really hungry.”',
  'The visitors hurry home, and this time they come back with presents: crunchy carrots, fresh sweet hay, a poem that nobody eats, and a big bag of clover seeds. They all plant the seeds together.',
  '“Thank you, Dibs,” whispers Lorenzo. “You were the real friend all along. You brought me something every single day, and you never took a thing.” He hangs her tiny thimble on his antler, in the very best spot.',
  'A week later, Lorenzo’s ankle is mended. At the next barn dance, everyone brings a dish to share. Someone tries to hang a kite on his antlers. “No, thanks,” he answers, smiling. “Chill as a hill.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Meet Lorenzo Mossby, {name}, the calmest stag in Clover Hollow, under a big ringed planet that spins in the sky like a plate. Everyone hangs things on his wide antlers: a kite, a bird feeder, somebody’s socks. Lorenzo never minds. He just murmurs, “Chill as a hill, that’s me.”',
  'At the Saturday barn dance, Lorenzo does a fancy twirl, slips in a puddle and twists his ankle. Doctor Heron wraps it in a stripy bandage and peers over her spectacles. “Rest in your clover patch for one whole week, and eat lots and lots of clover.”',
  'The very next morning, eight rabbit cousins hop over to cheer him up. They sing him a get-well song in eight different keys, all at once, and while they sing, they munch a neat ring of his clover. “Help yourselves,” sighs Lorenzo. “Chill as a hill.”',
  'Next, Nanette the goat reads him a long, long poem she wrote about ankles. Then she eats the poem, page by page. Then she eats a big patch of clover, for dessert. Lorenzo just smiles his easy smile. “Chill as a hill.”',
  'Then two gossipy geese waddle over. “Honk! Have you heard the news? Have you heard the OTHER news?” They talk all afternoon, without stopping for breath. Munch, munch, honk, munch. The clover patch gets smaller, and smaller, and smaller.',
  'Then Nurse Purrkins the cat arrives in a crisp white apron, carrying a tiny bag. “Say ahh,” she purrs, peering into his mouth, and while he says ahh, she gobbles up his whole tin of clover cakes, crumbs and all. “Chill as… a hill.”',
  'Soon there is no clover left at all. Not one leaf. Not one little pink flower. Just bare brown earth. Lorenzo’s tummy goes GRRRUMBLE, louder than a tractor going uphill. He tries to say it. “Chill as a… hmm. Chill as a… rumble.”',
  '{name} notices something. Every visitor came with empty paws and left with full cheeks. Only Dibs the tiny mole brought something: a thimble of cool water from the stream, every single day, without a word. “Lorenzo,” asks {name}, “who brought YOU anything?”',
  'Just then, Nurse Purrkins comes back, licking crumbs off her whiskers. “And how are we feeling today, dear?” Lorenzo thinks about it. Then he stays very, very calm. “I’ll feel much better,” he says, “when everyone stops eating my patch.”',
  'Everyone freezes. “Oops,” say all eight rabbits at once. “We thought you didn’t mind,” mumbles the goat. Lorenzo nods slowly. “I’m chill. I’m always chill. But chill doesn’t mean you can take everything. And I’m really, really hungry.”',
  'The visitors hurry home, a bit pink in the ears, and this time they come back with presents: crunchy carrots, fresh sweet hay, a poem that nobody eats, and a big bag of clover seeds. They all plant the seeds together, in neat rows.',
  '“Thank you, Dibs,” whispers Lorenzo. “You were the real friend all along. You brought me something every single day, and you never took a thing.” Dibs turns pink. He hangs her tiny thimble on his antler, in the very best spot, right at the top.',
  'A week later, Lorenzo’s ankle is mended and the clover is sprouting. At the next barn dance, everyone brings a dish to share. Someone tries to hang a kite on his antlers. “No, thanks,” he answers, smiling his easy smile. “Chill as a hill, that’s me.”',
];

export default {
  id: 'lorenzo-mossby-is-chill-as-a-hill',
  title: 'Lorenzo Mossby Is Chill as a Hill (Until His Tummy Rumbles)',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'cool-and-calm',
  touches: ['shout-along', 'kind-heroes'],
  source: { tale: 'The Sick Stag', origin: "Aesop's Fables (Townsend no. 61)" },
  blurb:
    'Lorenzo the stag is so laid-back that he lets everyone hang their socks on his antlers. So when he has to rest his ankle in his clover patch, his visitors cheer him up… and eat it. All of it. Chill as a hill? Not on an empty tummy, says {name}.',
  lesson: 'Real friends bring something, not just take, and it’s okay to say “no, thanks.”',
  artStyle:
    'Chunky, cheerful crayon and gouache with visible wax texture and soft rounded shapes, like a well-loved storybook from a farm cottage. Clover Hollow is a green, sunny dip between hills under a huge pale-gold ringed planet, with a red barn, a twisty stream and a round patch of clover full of tiny pink flowers that shrinks page by page until it is bare brown earth. Palette: clover green, barn red, butter yellow, sky blue and soft brown. Lorenzo Mossby is a tall, gentle, toffee-brown stag with sleepy half-closed eyes, an easy smile and enormous wide antlers that always carry other people’s things (a yellow kite, a bird feeder, a pair of striped socks), and later a tiny silver thimble right at the top; his front ankle wears a red-and-white stripy bandage. The eight rabbit cousins are small and grey, each a slightly different size. Nanette is a white goat with a curly beard and a paper poem. The geese are fat and white with orange beaks. Nurse Purrkins is a sleek ginger cat in a crisp white apron, licking crumbs. Dibs is a tiny velvety black mole with pink paws, carrying a thimble of water. Doctor Heron is a grey heron in spectacles. Funny, warm and calm.',
  scenes: [
    'Clover Hollow under a ringed planet: Lorenzo lying relaxed, antlers covered with a kite, a bird feeder and striped socks; the child waving.',
    'The barn dance: Lorenzo mid-twirl slipping in a puddle; then Doctor Heron wrapping his ankle in a stripy bandage.',
    'Eight rabbit cousins singing in a row with open mouths, clover sticking out of their cheeks; a bare ring appearing in the patch.',
    'Nanette the goat reading a paper poem, then chewing it, then munching clover; Lorenzo smiling.',
    'Two gossipy geese honking at each other, munching; the clover patch noticeably smaller.',
    'Nurse Purrkins in a white apron peering into Lorenzo’s mouth while her paw slips clover cakes from a tin.',
    'A bare brown patch; Lorenzo’s tummy rumbling with big wobbly lines; one goose waddling off with the last leaf.',
    'The child pointing out visitors leaving with stuffed cheeks, while tiny Dibs the mole carries a thimble of water to Lorenzo.',
    'Nurse Purrkins licking her whiskers asking how he feels; Lorenzo answering calmly with a gentle smile.',
    'All the visitors frozen mid-chew, embarrassed, ears going pink.',
    'The visitors coming back with carrots, hay, an uneaten poem and a bag of clover seeds; everyone planting in neat rows.',
    'Lorenzo bowing his head to Dibs; the tiny thimble hanging at the very top of his antlers.',
    'Barn dance again: everyone sharing dishes; a rabbit holding up a kite and Lorenzo smiling “No, thanks”; new clover sprouting.',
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
      ask: 'What should Lorenzo use for a pillow, {name}: a mossy rock or a pile of leaves?',
      options: [
        {
          icon: '🪨',
          label: 'A mossy rock',
          line: 'Lorenzo rests his head on a soft, mossy rock.',
        },
        {
          icon: '🍂',
          label: 'A pile of leaves',
          line: 'Lorenzo rests his head on a crunchy pile of leaves.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} bring hungry Lorenzo: a basket of apples or a jug of water?',
      options: [
        {
          icon: '🍎',
          label: 'Basket of apples',
          line: '{name} brings Lorenzo a basket of apples. Crunch!',
        },
        {
          icon: '💧',
          label: 'Jug of water',
          line: '{name} brings Lorenzo a jug of cool water. Gulp!',
        },
      ],
    },
  ],
} satisfies StarterStory;
