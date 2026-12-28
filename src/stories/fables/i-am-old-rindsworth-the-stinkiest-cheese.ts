import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Rindsworth. Phew!',
  'Stir, {name}! Hum!',
  'New cat. Psssht!',
  'WHAT is THAT?',
  'Move! Next week.',
  'Psssht! Achoo! Phew!',
  'Sweet peas. Next week.',
  'Fewer squirts. Hmph.',
  'Tea? Hum, hum.',
  'Smell what? says {name}.',
  'Smell WHAT?! Hmph!',
  'Bye, Pomander Row!',
  'No smell. Sleepless.',
  'Please come back!',
  'Ah. Home.',
  'Nobody notices. Good.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Old Rindsworth. I’m a cheese, and I’m the stinkiest one here! You can smell me from the moon. Phew!',
  'I live in a cheese shop. Haldor makes the cheese. He’s a capybara, a big, calm animal. {name} helps him stir the milk.',
  'Somebody new moves in next door. It’s Lady Nosegay. She’s a very fancy cat.',
  'She sniffs the air. “WHAT is THAT smell?” “It’s me!” I say. But people can’t hear cheese talk.',
  '“Your shop stinks! Move away!” she says. Haldor smiles. “I will, next week. I have to finish this cheese.”',
  'Psssht! Psssht! She sprays perfume all over, so that it smells like flowers. It makes the mailman sneeze. Achoo!',
  'The next week, Haldor says, “Next week.” So she holds flowers under her nose all day long.',
  'Two more weeks go by. She doesn’t spray so much now. She’s getting used to my smell! “Cheese. Hmph.”',
  'The next week, she comes over to say that it stinks. But she stays to have tea with Haldor!',
  '“Can you still smell Rindsworth?” asks {name}. Sniff, sniff. “Smell what?” says Lady Nosegay. She can’t smell me anymore!',
  'Smell WHAT? I’m Rindsworth! They can smell me from the moon! Now I’m mad.',
  'Then the cheese is done. So Haldor keeps his promise. We move away, up the hill.',
  'That night, there’s no cheese smell on her street. It smells like nothing at all! Lady Nosegay can’t sleep.',
  'Knock, knock! She came up the hill to see us. “Please come back!” she says. “I miss you. I even miss the smell!”',
  'So we move back. She puts a bit of me by her window. Sniff. “Ah,” she says. “It smells like home.”',
  'Now she’s so used to me that she forgets I’m here. That’s nice, {name}. It means that we’re friends.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Old Rindsworth, the stinkiest cheese on Pomander Row. I can be smelled from the far side of the moon. Magnificent.',
  'I live in Haldor Curdwell’s cheese shop. Haldor is a calm capybara. {name} helps stir the milk on Saturdays.',
  'One day a new neighbour moved in next door: Lady Clarimonde Nosegay, a fluffy white cat with a perfume squirter.',
  'She opened her window and sniffed. “WHAT is THAT?” “Me,” I said. Nobody heard. Nobody ever hears cheese.',
  '“Mr Curdwell! Move your smelly shop away at once!” Haldor smiled. “Of course. Next week. After this batch.”',
  'Psssht! Psssht! She sprayed perfume on her door, her windows and the postman. Achoo! The street went pink.',
  'Next week, Haldor said, “Next week.” Lady Nosegay carried a bunch of sweet peas under her nose. Even in the bath.',
  'By week three, she forgot the sweet peas. She squirted less. Her grumbles got shorter. “Mr Curdwell. Cheese. Hmph.”',
  'By week four, she came over to grumble and stayed for tea. Haldor hummed to the cheeses. She hummed along.',
  '{name} spotted a spider living in the dusty perfume squirter. “Can you still smell Rindsworth?” Sniff, sniff. “Smell what?”',
  'Smell WHAT? I am RINDSWORTH! I am smelled from the moon! I sulked. Cheeses sulk by going runny.',
  'Then Haldor said, “Good news! This batch is done. We’re moving, like I promised.” And up the hill we went.',
  'That night, Pomander Row smelled of nothing at all. No cheese. No humming. Lady Nosegay could not sleep a wink.',
  'Knock, knock. There she stood in her dressing gown. “Please come back,” she said. “It’s horribly fresh down there.”',
  'So we moved back. She bought a slice of me for her windowsill. Sniff. “Ah,” she said. “Home.”',
  'Now she hardly notices me at all. I used to hate that. But being someone’s normal is lovely. Isn’t it, {name}?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Old Rindsworth, the stinkiest cheese on Pomander Row in Moonbury. I am round and crusty and blue-veined, and I can be smelled from the far side of the moon. Magnificent.',
  'I live in Haldor Curdwell’s cheese shop. Haldor is a capybara, and he is very, very calm. {name} helps stir the milk on Saturdays, and Haldor hums to us cheeses.',
  'One day a new neighbour moved in next door: Lady Clarimonde Nosegay, a fluffy white cat with a pearl collar, a pink house and a perfume squirter. Psssht!',
  'On her first morning, she opened her window and sniffed. “WHAT is THAT?” “Me,” I said proudly. Nobody heard. Nobody ever hears cheese. It is a rule.',
  '“Mr Curdwell! That cheese! Move your shop away at once!” Haldor smiled slowly, the way capybaras do. “Of course. Next week. Right after this batch.”',
  'Psssht! Psssht! She sprayed perfume on her door, her windows and the postman. Achoo! Pomander Row went pink and foggy. I still won, of course.',
  'The next week, Haldor said, “Next week. After this batch.” So Lady Nosegay carried a bunch of sweet peas under her nose everywhere. Even in the bath.',
  'By week three, she forgot the sweet peas. She squirted less. Her grumbles got shorter: “Mr Curdwell. Cheese. Hmph.” Haldor said, “Next week,” and she just nodded.',
  'By week four, she came over to grumble and stayed for tea and a cheese scone. Haldor hummed to the cheeses. Lady Nosegay hummed along without noticing.',
  '{name} spotted a spider living in the dusty perfume squirter. “Lady Nosegay, can you still smell Rindsworth?” She sniffed. Sniff, sniff. “Smell what?”',
  'Smell WHAT? I am RINDSWORTH! I can be smelled from the far side of the moon! I was so cross that I sulked. Cheeses sulk by going runny.',
  'Then Haldor said, “Good news, Lady Nosegay! This batch is done. We’re moving, just like I promised.” And off we went on a cart, up the hill.',
  'That night, Pomander Row smelled of nothing at all. No cheese. No humming. Lady Nosegay tossed and turned. “Something is missing,” she said. She could not sleep a wink.',
  'Knock, knock. There she stood at our new door in her dressing gown. “Mr Curdwell, please come back,” she said. “It’s horribly fresh down there.”',
  'So we moved back. Lady Nosegay bought a slice of me for her windowsill. She sniffed it. “Ah,” she said. “Home.” “Funny how you get used to things,” said Haldor.',
  'Now she hardly notices me at all. I used to think that was the worst thing. But it turns out being someone’s normal is lovely. Still magnificent, though. Right, {name}?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Old Rindsworth, the stinkiest cheese on Pomander Row in Moonbury. I am round and crusty and blue-veined, and on a warm day I can be smelled from the far side of the moon. Magnificent, frankly.',
  'I live in Haldor Curdwell’s cheese shop. Haldor is a capybara, and he is very, very calm about everything. {name} helps stir the milk on Saturdays, and every night Haldor hums lullabies to us cheeses.',
  'One day a new neighbour moved in next door: Lady Clarimonde Nosegay, a fluffy white cat with a pearl collar, a very pink house and a perfume squirter shaped like a swan. Psssht!',
  'On her first morning, she flung open her window and sniffed. “WHAT is THAT?” “Me,” I said proudly. Nobody heard. Nobody ever hears cheese. It is one of the rules of being a cheese.',
  'She marched straight in. “Mr Curdwell! That cheese! Move your shop away at once!” Haldor smiled slowly, the way capybaras do. “Of course. Next week. Right after this batch.”',
  'Psssht! Psssht! She sprayed perfume on her door, her windows, her doormat and the postman. Achoo! Pomander Row went pink and foggy, and smelled of roses and cheese. I still won, of course.',
  'The next week, Haldor said, “Next week. After this batch.” So Lady Nosegay carried a bunch of sweet peas under her nose everywhere she went. To the shops. To the park. Even in the bath.',
  'By week three, she forgot the sweet peas. She squirted less. Her grumbles got shorter and shorter: “Mr Curdwell. Cheese. Hmph.” Haldor said, “Next week,” and she just nodded and went home.',
  'By week four, she came over to grumble and stayed for tea and a warm cheese scone. Haldor hummed his lullaby to the cheeses. Lady Nosegay hummed along without even noticing.',
  '{name} spotted a spider living happily in the dusty perfume squirter. “Lady Nosegay, can you still smell Rindsworth?” She lifted her nose and sniffed. Sniff, sniff. “Smell what, dear?”',
  'Smell WHAT? I am RINDSWORTH! I can be smelled from the far side of the moon! I was so offended that I sulked for two whole days. Cheeses sulk by going runny at the edges.',
  'Then Haldor said, “Good news, Lady Nosegay! This batch is finally done. We’re moving, just like I promised.” He meant it this time. And off we went on a creaky cart, up the hill.',
  'That night, Pomander Row smelled of nothing at all. No cheese. No humming. Lady Nosegay tossed and turned and counted sheep. “Something is missing,” she said. She could not sleep a wink.',
  'Knock, knock. There she stood at our new door on the hill, in her dressing gown and slippers. “Mr Curdwell, please come back,” she said. “It’s horribly fresh down there. I can’t bear it.”',
  'So we moved back. Lady Nosegay bought a slice of me for her windowsill. She sniffed it and sighed. “Ah. Home.” “Funny how you get used to things,” said Haldor. “Funny how you miss them,” she said.',
  'Now she hardly notices me at all. I used to think that was the worst thing that could happen to a cheese. But it turns out being someone’s normal is lovely. Still magnificent, though. Right, {name}?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Old Rindsworth, the stinkiest cheese on Pomander Row in Moonbury. I am round and crusty and blue-veined, and on a warm day I can be smelled from the far side of the moon. I am, frankly, magnificent, and I like to be noticed.',
  'I live in Haldor Curdwell’s cheese shop. Haldor is a capybara, and he is very, very calm about absolutely everything. {name} helps stir the milk in the big copper vat on Saturdays, and every night Haldor hums lullabies to us cheeses.',
  'One day a new neighbour moved in next door: Lady Clarimonde Nosegay, a fluffy white cat with a pearl collar, a very pink house, a very pink sofa and a perfume squirter shaped like a swan. Psssht!',
  'On her first morning, she flung open her window and took a deep, happy breath. Then she stopped. “WHAT is THAT?” “Me,” I said proudly. Nobody heard. Nobody ever hears cheese. It is one of the rules of being a cheese.',
  'She marched straight into the shop. “Mr Curdwell! That cheese! Move your shop away from my house at once!” Haldor smiled slowly, the way capybaras do. “Of course. Next week. Right after this batch.”',
  'Psssht! Psssht! She sprayed perfume on her door, her windows, her doormat and the poor postman. Achoo! Pomander Row went pink and foggy, and smelled of roses and cheese at the same time. I still won, of course.',
  'The next week, Haldor said, “Next week. After this batch.” So Lady Nosegay carried a bunch of sweet peas under her nose everywhere she went. To the shops. To the park. To the library. Even in the bath.',
  'By week three, she kept forgetting the sweet peas. She squirted less. Her grumbles got shorter and shorter, until they were just: “Mr Curdwell. Cheese. Hmph.” Haldor said, “Next week,” and she simply nodded and went home.',
  'By week four, she came over to grumble and somehow stayed for tea and a warm cheese scone. Haldor hummed his slow lullaby to the cheeses on the shelf. Lady Nosegay hummed along, without even noticing she was doing it.',
  '{name} spotted a spider living happily in the dusty perfume squirter. “Lady Nosegay, can you still smell Rindsworth?” She lifted her elegant nose and sniffed. Sniff, sniff. She looked puzzled. “Smell what, dear?”',
  'Smell WHAT? Smell WHAT?! I am RINDSWORTH! I can be smelled from the far side of the moon! I was so offended that I sulked for two whole days. Cheeses sulk by going a bit runny at the edges.',
  'Then Haldor said, “Good news, Lady Nosegay! This batch is finally done. We’re moving, just like I promised.” And, for once, he meant it. Off we went on a creaky cart, all the way up the hill.',
  'That night, Pomander Row smelled of nothing at all. No cheese. No humming. Just air. Lady Nosegay tossed and turned and counted sheep, and then counted them again. “Something is missing,” she said. She could not sleep a wink.',
  'Knock, knock. There she stood at our new door on the hill, in her dressing gown and fluffy slippers. “Mr Curdwell, please come back,” she said. “It is horribly fresh down there. I simply cannot bear it.”',
  'So we moved back. Lady Nosegay bought a slice of me for her windowsill. She sniffed it and gave a long, happy sigh. “Ah. Home.” “Funny how you get used to things,” said Haldor. “Funny how you miss them,” said she.',
  'Now she hardly notices me at all. I used to think being unnoticed was the very worst thing that could happen to a cheese. But it turns out being someone’s everyday, ordinary normal is lovely. Still magnificent, though. Right, {name}?',
];

export default {
  id: 'i-am-old-rindsworth-the-stinkiest-cheese',
  title: 'I Am Old Rindsworth, the Stinkiest Cheese on Pomander Row',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'wry-first-person',
  touches: ['silly-food', 'objects-with-feelings', 'grumpy-heart'],
  source: { tale: 'The Rich Man and the Tanner', origin: "Aesop's Fables (Townsend no. 295)" },
  blurb:
    'Old Rindsworth is the stinkiest cheese in Moonbury, and proud of it. Lady Nosegay next door is not impressed, and Haldor the capybara promises to move “next week” every week. Then one day she can’t smell a thing, and the cheese is outraged. A smelly, funny tale told by the cheese itself, with {name} stirring the milk and asking the question that changes everything.',
  lesson:
    'Something that bothers you at first can feel normal once you’re used to it, and you might even miss it.',
  artStyle:
    'Chunky, cheerful gouache with crayon texture and wobbly ink outlines, in buttery yellow, cheese-rind orange, mouldy blue, mint green and a loud flamingo pink for everything belonging to Lady Nosegay; smells are drawn as curly green-yellow ribbons that drift between the houses, and perfume as pink puffy clouds. Pomander Row is a short cobbled street in a little moon town with a big pale planet in the sky; the cheese shop is narrow and wooden with round cheeses stacked to the ceiling, next door to a very pink house with frilly curtains. Old Rindsworth is a big, round, crusty blue-veined cheese with a slightly melted, proud face, two thick eyebrows made of rind, and a little paper label like a medal; when he sulks his edges droop. Haldor Curdwell is a plump, sleepy-eyed brown capybara in a blue-and-white striped apron, usually holding a wooden spoon, with a tiny orange sitting on his head. Lady Clarimonde Nosegay is a fluffy white long-haired cat with a pearl collar, a pink silk scarf and a perfume squirter shaped like a swan; from page 7 to page 8 she carries a bunch of purple sweet peas under her nose. The child wears a cheese-shop apron and a paper hat.',
  scenes: [
    'Old Rindsworth on a shelf, puffing out his rind proudly, smell-ribbons drifting out of the shop and up toward the moon.',
    'Inside the cheese shop: Haldor the capybara humming to a row of cheeses, the child stirring a big copper vat of milk.',
    'A removal cart outside the pink house next door; Lady Nosegay stepping down with a swan-shaped perfume squirter.',
    'Lady Nosegay at her open window, fur on end, eyes watering; a green smell-ribbon curling right under her nose.',
    'Lady Nosegay pointing furiously inside the shop; Haldor smiling sleepily, wooden spoon in hand.',
    'Pink perfume clouds filling Pomander Row; the postman sneezing his letters into the air; Rindsworth smug.',
    'Lady Nosegay walking to the shops with sweet peas under her nose; then in a bubble bath, still holding them.',
    'Lady Nosegay at the shop door with a much shorter grumble; the sweet peas forgotten on her windowsill.',
    'Tea in the cheese shop: Lady Nosegay with a cheese scone, humming along with Haldor without noticing.',
    'The child pointing at a spider’s web inside the dusty perfume squirter; Lady Nosegay sniffing the air, puzzled.',
    'Rindsworth sulking on the shelf, edges drooping and runny, eyebrows furious.',
    'A creaky cart piled with cheeses rolling up the hill; Haldor waving; Lady Nosegay waving back from her doorstep.',
    'Night on Pomander Row with no smell-ribbons at all; Lady Nosegay wide awake in her pink bed, counting sheep.',
    'Lady Nosegay in a dressing gown and fluffy slippers knocking at a little shop on the hill.',
    'The cart rolling back down; a slice of Rindsworth on Lady Nosegay’s windowsill; Lady Nosegay sniffing it happily.',
    'Pomander Row at sunset, smell-ribbons and pink clouds mixing; Lady Nosegay, Haldor and the child having tea; Rindsworth on the shelf, content.',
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
      ask: 'What should {name} take next door to Lady Nosegay: a cheese scone, or a paper fan?',
      options: [
        {
          icon: '🧀',
          label: 'A cheese scone',
          line: '{name} takes a warm cheese scone next door. Lady Nosegay nibbles it. Hmm.',
        },
        {
          icon: '🪭',
          label: 'A paper fan',
          line: '{name} takes a paper fan next door. Lady Nosegay wafts. Hmm.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Lady Nosegay can’t sleep. What should {name} suggest: find Haldor, or count cheeses?',
      options: [
        {
          icon: '⛰️',
          label: 'Find Haldor',
          line: '“Go and find Haldor,” says {name}. Lady Nosegay pulls on her slippers.',
        },
        {
          icon: '🔢',
          label: 'Count cheeses',
          line: '“Count cheeses,” says {name}. Lady Nosegay counts one… and pulls on her slippers.',
        },
      ],
    },
  ],
} satisfies StarterStory;
