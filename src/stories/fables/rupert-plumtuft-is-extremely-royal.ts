import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Off we go, {name}!',
  'King of Bananas! BOING!',
  'Pickles. Mm.',
  'Gold castle! BOING!',
  'Windy? Mm.',
  'Statues! Sigh. BOING!',
  '“Stone can’t talk.”',
  'BOING! BOING! BOING!',
  'Ahem. EEK!',
  'Hello, old tortoise.',
  'A juggler? Oh.',
  'No boing. Hmm.',
  'Juggle, Rupert?',
  'One, two, three! Wow!',
  'I made it up. No boing!',
  'Juggle! Hooray!',
  'Clap… CLAP!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} walks to a picnic with two friends. Rupert is a monkey with a paper crown. Odessa is a fox.',
  '“My great-grandpa was a king!” says Rupert. BOING! His crown jumps right off his head!',
  '“My great-grandpa was a fox,” says Odessa. “He liked pickles. He was nice.”',
  '“We had a big gold house!” says Rupert. BOING! There goes his crown again. {name} catches it.',
  '“It jumps off when you fib!” says {name}. “No, it’s just the wind!” says Rupert. But there is no wind.',
  'They walk by some old stone statues. “They all worked for my family!” says Rupert. BOING!',
  '“They’re made of stone,” says Odessa. “So they can’t say that you’re wrong.” “That’s right!” says Rupert.',
  '“This one cleaned our crowns! This one peeled our bananas!” BOING! BOING! It’s all fibs!',
  'Then one statue opens its eye! “I did NOT peel bananas,” it says. “EEK!” yells Rupert.',
  'It’s not a statue. It’s a very old tortoise! “I knew your great-grandpa,” she says.',
  '“He was no king. He was a juggler! He threw things up and caught them. He made everyone laugh.” “Oh,” says Rupert.',
  '“So we had no gold house,” he says. Look! His crown didn’t jump off. That was the truth!',
  '“Can YOU juggle?” asks {name}. “I don’t know,” says Rupert. “I never tried!”',
  'One, two, three, four! He throws them up, and he catches them all. He’s so good at it!',
  '“I made it all up,” says Rupert. “I’m sorry.” His crown stays on. “The truth is better,” says Odessa.',
  'At the picnic, Rupert juggles for everyone. “My great-grandpa was a juggler, and so am I!” They all cheer.',
  'The old tortoise claps too. But she’s so slow! Clap… clap… Hooray for Rupert!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Pebblewhistle Road, Rupert the monkey and Odessa the fox walk to the Lantern Picnic with {name}. “Did I mention I’m royal?”',
  '“My great-grandpa was King of All the Bananas!” BOING! Rupert’s paper crown pops off. “It does that,” he says.',
  '“My great-grandpa was a fox,” says Odessa, crunching a pickle. “He liked pickles.” “How ordinary.” “Mm. He was nice.”',
  '“We had a gold castle with a banana slide!” BOING! {name} catches the crown. “Thank you, royal crown-catcher.”',
  '“Your crown only pops when you fib,” says {name}. “Nonsense! It’s windy!” Odessa looks at the trees. Not one leaf moves.',
  'They reach the Old Stone Garden, full of mossy statues. Rupert sighs. “These were all my family’s servants.” BOING!',
  'Odessa crunches a pickle. “Well. They’re stone. They can’t say you’re wrong.” “EXACTLY,” says Rupert, very pleased.',
  '“This one polished our crowns! This one fanned us! This one peeled our bananas!” BOING! BOING! BOING!',
  'Then the mossiest statue opens one eye. “Ahem. I have never… peeled… a banana.” “EEEK!” Rupert leaps into Odessa’s arms.',
  'It’s Great-Granny Grindlestone, a very old, very still tortoise. “I’ve sat here… two hundred years. I knew… your great-grandpa.”',
  '“The King of Bananas?” “Figgins… the juggler. Juggled coconuts… made everyone laugh.” “A juggler?” says Rupert. “Oh.”',
  '“So… no castle. No servants. No banana slide,” Rupert mumbles. Odessa blinks. “Mm. Your crown stayed on just then.”',
  '“Rupert,” asks {name}, “can YOU juggle?” Rupert scratches his head. “I don’t know. I’ve never tried.”',
  'One, two, three, FOUR, FIVE! Rupert’s hands are quick and clever. He’s brilliant! Great-Granny begins to lift her front feet to clap.',
  '“I made it all up,” says Rupert. No boing. “Mm,” says Odessa. “Fibs are wobbly. They fall off. The truth stays put.”',
  'At the Lantern Picnic, Rupert juggles and everyone laughs and cheers. “My great-grandpa was a juggler. And so am I!”',
  '“My great-grandpa liked pickles,” says Odessa. “So do I.” And at last Great-Granny Grindlestone’s front feet meet. CLAP!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Pebblewhistle Road, under three small moons, Rupert Plumtuft the monkey and Odessa Tasselwick the fox walk to the Lantern Picnic with {name}. “Did I mention I’m royal?” says Rupert. “Mm,” says Odessa. “Eleven times.”',
  '“My great-grandpa was the King of All the Bananas!” BOING! Rupert’s tall paper crown pops right off. Odessa looks at it. “Your crown fell off.” “It does that. Royal crowns are jumpy.”',
  '“My great-grandpa was a fox,” says Odessa, crunching a pickle from her jar. “He liked pickles.” Rupert sniffs. “How ordinary.” Odessa shrugs. “Mm. He was nice.”',
  '“We had a castle made of gold, with a banana slide and a moat full of custard!” BOING! {name} catches the crown. “Thank you,” says Rupert, “royal crown-catcher.”',
  '“Rupert,” says {name}, “your crown only pops when you fib.” “Nonsense!” says Rupert. “It’s windy!” Odessa looks at the trees. Not one leaf is moving. “Mm.”',
  'They come to the Old Stone Garden, full of mossy statues of long-ago animals. Rupert lets out an enormous sigh. “What’s that for?” asks Odessa. “These were all my family’s servants.” BOING!',
  'Odessa crunches a pickle and thinks. “Well. They’re stone. They can’t say you’re wrong.” “EXACTLY,” says Rupert, very pleased, and straightens his tablecloth cape.',
  '“This one polished our crowns! This one fanned us with a leaf! This one peeled all our bananas!” BOING! BOING! BOING! {name} is very busy catching crowns.',
  'Then the mossiest statue of all slowly opens one eye. “Ahem. I have never… in my life… peeled… a banana.” “EEEK!” Rupert leaps straight into Odessa’s arms.',
  'It’s Great-Granny Grindlestone, a very old tortoise in a bonnet of moss. “I’ve sat here… two hundred years… practising being still. And I knew… your great-grandpa.”',
  '“The King of All the Bananas?” “Figgins… the juggler. He juggled coconuts… at the Lantern Picnic… and made everyone laugh.” “A juggler?” says Rupert. “Oh.”',
  '“So… no castle. No servants. No banana slide,” Rupert mumbles, climbing down. Odessa blinks slowly. “Mm. Your crown stayed on just then.” Rupert touches it. “…It did.”',
  '“Rupert,” asks {name}, “can YOU juggle?” Rupert scratches his head under the crown. “I don’t know. Nobody ever asked. I was too busy being royal.”',
  'One, two, three, FOUR, FIVE! Rupert’s hands are quick and clever, and he doesn’t drop a thing. He’s brilliant! Very slowly, Great-Granny Grindlestone begins to lift her front feet to clap.',
  '“I made it all up,” says Rupert. “The castle, the servants, the custard.” No boing. “Mm,” says Odessa. “Fibs are wobbly. Sooner or later they fall off. The truth stays put.”',
  'At the Lantern Picnic, Rupert juggles five paper lanterns, and everyone laughs and cheers. “My great-grandpa was a juggler,” says Rupert. “And so am I.” The crown stays on.',
  '“My great-grandpa liked pickles,” says Odessa. “So do I.” “How ordinary,” says Rupert, grinning. “Mm. He was nice.” And at last, Great-Granny Grindlestone’s front feet meet. CLAP!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Pebblewhistle Road, under three small moons, Rupert Plumtuft the monkey and Odessa Tasselwick the fox are walking to the Lantern Picnic with {name}. “Did I mention I’m royal?” says Rupert, fluffing his cape. “Mm,” says Odessa. “Eleven times. Since breakfast.”',
  '“My great-grandpa was the King of All the Bananas!” BOING! Rupert’s tall paper crown pops right off his head and lands in a puddle. Odessa looks at it. “Your crown fell off.” “It does that. Royal crowns are very jumpy.”',
  '“My great-grandpa was a fox,” says Odessa, crunching a pickle from the jar she always carries. “He liked pickles.” Rupert sniffs. “How terribly ordinary.” Odessa shrugs. “Mm. He was nice.”',
  '“We had a castle made of solid gold, with a banana slide and a moat full of custard!” BOING! {name} catches the crown before it lands. “Thank you,” says Rupert grandly, “royal crown-catcher.”',
  '“Rupert,” says {name}, “your crown only pops off when you fib.” “Nonsense!” says Rupert. “It’s windy today!” Odessa looks up at the trees. Not one single leaf is moving. “Mm,” says Odessa.',
  'They come to the Old Stone Garden, full of mossy statues of long-ago animals. Rupert lets out an enormous, wobbly sigh. “What’s that for?” asks Odessa. “These were all my family’s servants, once upon a time.” BOING!',
  'Odessa crunches a pickle and thinks about it. “Well. They’re made of stone. They can’t say you’re wrong.” “EXACTLY,” says Rupert, very pleased indeed, and straightens his checked tablecloth cape.',
  '“This one polished our crowns! This one fanned us with a giant leaf! And this one peeled all our bananas, every single morning!” BOING! BOING! BOING! {name} is very busy catching crowns.',
  'Then the mossiest statue of all slowly, slowly opens one eye. “Ahem. I have never… in my whole life… peeled… a banana. For anyone.” “EEEK!” Rupert leaps straight into Odessa’s arms.',
  'It’s Great-Granny Grindlestone, a very old tortoise in a bonnet of moss. “I’ve sat here… two hundred years… practising being still. I’m very good at it. And I knew… your great-grandpa.”',
  '“The King of All the Bananas?” asks Rupert. “Figgins… the juggler. He juggled coconuts… at the Lantern Picnic… and made everyone laugh till their tummies hurt.” “A juggler?” says Rupert. “Oh.”',
  '“So… no castle. No servants. No banana slide,” Rupert mumbles, climbing down from Odessa’s arms. Odessa blinks slowly. “Mm. Your crown stayed on just then.” Rupert reaches up and touches it. “…It did.”',
  '“Rupert,” asks {name}, “can YOU juggle?” Rupert scratches his head under the crown. “I don’t know. Nobody ever asked me. I was always too busy being royal.”',
  'One, two, three, FOUR, FIVE! Rupert’s hands are quick and clever, and he doesn’t drop a single thing. He’s brilliant! Very, very slowly, Great-Granny Grindlestone begins to lift her front feet to clap.',
  '“I made it all up,” says Rupert. “The castle, the servants, the custard moat.” No boing. Not even a wobble. “Mm,” says Odessa. “Fibs are wobbly. Sooner or later they fall right off. The truth stays put.”',
  'At the Lantern Picnic, Rupert juggles five glowing paper lanterns, and everyone laughs and cheers until their tummies hurt. “My great-grandpa was a juggler,” says Rupert proudly. “And so am I.” The crown stays on.',
  '“My great-grandpa liked pickles,” says Odessa. “So do I.” “How ordinary,” says Rupert, grinning from ear to ear. “Mm,” says Odessa. “He was nice.” And at last, Great-Granny Grindlestone’s feet meet. CLAP!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Pebblewhistle Road, under three small moons, Rupert Plumtuft the monkey and Odessa Tasselwick the fox are walking to the Lantern Picnic with {name}. “Did I mention I’m royal?” says Rupert, fluffing his cape. “Mm,” says Odessa. “Eleven times. Since breakfast. Which was toast.”',
  '“My great-grandpa was the King of All the Bananas!” BOING! Rupert’s tall paper crown pops right off his head and lands in a puddle. Odessa peers at it. “Your crown fell off.” “It does that,” says Rupert airily. “Royal crowns are very jumpy.”',
  '“My great-grandpa was a fox,” says Odessa, crunching a pickle from the jar she always carries. “He liked pickles.” Rupert sniffs. “How terribly ordinary.” Odessa shrugs one long shoulder. “Mm. He was nice.”',
  '“We had a castle made of solid gold, with a banana slide, a hundred bedrooms and a moat full of custard!” BOING! {name} catches the crown just before it hits the road. “Thank you,” says Rupert grandly, “royal crown-catcher.”',
  '“Rupert,” says {name}, “I’ve noticed something. Your crown only pops off when you fib.” “Nonsense!” says Rupert. “It’s windy today!” Odessa looks up at the trees. Not one single leaf is moving. “Mm,” says Odessa.',
  'They come to the Old Stone Garden, full of mossy statues of long-ago animals with lichen hats. Rupert lets out an enormous, wobbly sigh. “What’s that for?” asks Odessa. “These were all my family’s servants, once upon a time,” says Rupert. BOING!',
  'Odessa crunches a pickle and thinks about it for a long moment. “Well. They’re made of stone. They can’t say you’re wrong.” “EXACTLY,” says Rupert, very pleased indeed, and straightens his checked tablecloth cape.',
  '“This one polished our crowns! This one fanned us with a giant leaf! And this one peeled all our bananas, every single morning, with a golden spoon!” BOING! BOING! BOING! {name} is very busy catching crowns, and running out of hands.',
  'Then the mossiest statue of all slowly, slowly, slowly opens one eye. “Ahem. I have never… in my whole long life… peeled… a banana. For anyone. With any spoon.” “EEEK!” Rupert leaps straight into Odessa’s arms.',
  'It’s Great-Granny Grindlestone, an extremely old tortoise in a bonnet of moss. “I’ve sat here… two hundred years… practising being still. I’m very good at it. Birds nest on me. And I knew… your great-grandpa.”',
  '“The King of All the Bananas?” asks Rupert in a tiny voice. “Figgins… the juggler. He juggled coconuts… at the Lantern Picnic… every summer… and made everyone laugh till their tummies hurt.” “A juggler?” says Rupert. “Oh.”',
  '“So… no castle. No servants. No banana slide,” Rupert mumbles, climbing slowly down from Odessa’s arms. Odessa blinks her sleepy eyes. “Mm. Your crown stayed on just then.” Rupert reaches up and touches it, amazed. “…It did.”',
  '“Rupert,” asks {name}, “can YOU juggle?” Rupert scratches his head under the crown and thinks about it for the first time ever. “I don’t know. Nobody ever asked me. I was always far too busy being royal.”',
  'One, two, three, FOUR, FIVE! Rupert’s hands turn out to be quick and clever, and he doesn’t drop a single thing. He’s brilliant! Odessa raises one eyebrow, which for Odessa is cheering. Very, very slowly, Great-Granny Grindlestone begins to lift her front feet to clap.',
  '“I made it all up,” says Rupert. “The castle, the servants, the custard moat, the golden spoon.” No boing. Not even a wobble. “Mm,” says Odessa. “Fibs are wobbly. Sooner or later they always fall right off. The truth stays put.”',
  'At the Lantern Picnic, Rupert juggles five glowing paper lanterns while balancing on one foot, and everyone laughs and cheers until their tummies hurt, just like long ago. “My great-grandpa was a juggler,” says Rupert proudly. “And so am I.” The crown stays exactly where it is.',
  '“My great-grandpa liked pickles,” says Odessa. “So do I.” “How ordinary,” says Rupert, grinning from ear to ear and stealing one. “Mm,” says Odessa. “He was nice.” And at long, long last, Great-Granny Grindlestone’s two front feet meet. CLAP!',
];

export default {
  id: 'rupert-plumtuft-is-extremely-royal',
  title: 'Rupert Plumtuft Is Extremely Royal (Boing)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'shout-along'],
  source: {
    tale: 'The Fox and the Monkey (the tombs)',
    origin: "Aesop's Fables (Townsend no. 202)",
  },
  blurb:
    'Rupert the monkey is extremely royal, he says, and his paper crown says BOING. Odessa the fox says “Mm” and eats a pickle. Then Rupert tells a garden of old statues all about his servants, and one of the statues opens an eye.',
  lesson: 'Fibs and boasts always wobble and fall off; the truth stays put.',
  artStyle:
    'Loose ink line with soft watercolor and colored pencil on creamy paper, lots of white space around the two pals like a comic-strip duet, big expressive faces and BOING sound words in hand-drawn bubble letters. Palette: banana yellow, rust orange, sage and moss greens, dusky lavender sky with three small pale moons. Rupert Plumtuft is a small, skinny brown capuchin monkey with a cream face, a long curly tail and a very tall, slightly crumpled gold paper crown, wearing a red-and-white checked picnic tablecloth as a cape tied at the neck; every time he fibs the crown shoots straight up off his head with zigzag BOING lines. Odessa Tasselwick is a tall, thin, unhurried red fox with half-closed sleepy eyes and a white-tipped tail, wearing a baggy mustard cardigan with brown elbow patches and carrying a glass jar of green pickles. Great-Granny Grindlestone is an enormous, ancient grey tortoise so still and mossy she looks carved from stone, with a bonnet of green moss, a lichen-spotted shell and a small bird’s nest on her back; she moves in tiny steps across the last pages. The Old Stone Garden is a grassy clearing with rows of mossy statues of long-ago animals (a big-nosed boar, a badger with a fan, a heron) wearing lichen hats. The Lantern Picnic is a meadow strung with glowing paper lanterns at dusk.',
  scenes: [
    'Pebblewhistle Road winding through hills under three small moons; Rupert in his paper crown and tablecloth cape striding ahead, Odessa ambling with her pickle jar, the child between them.',
    'Rupert arms wide, boasting; his crown shooting straight up with BOING lines and landing in a puddle; Odessa peering down at it.',
    'Odessa crunching a pickle, looking calm; Rupert with his nose in the air.',
    'A thought bubble of a gold castle with a banana slide and a custard moat; the crown flying off; the child diving to catch it.',
    'The child pointing at the crown; Rupert licking a finger and holding it up to test the wind; every tree perfectly still.',
    'The Old Stone Garden: rows of mossy statues in lichen hats; Rupert draped dramatically, sighing; the crown already in the air.',
    'Odessa and Rupert side by side, Odessa mid-pickle, Rupert beaming and straightening his cape.',
    'Rupert dashing from statue to statue pointing; three crowns-worth of BOINGs; the child juggling to catch the crown again and again.',
    'The biggest, mossiest statue opening one eye; Rupert leaping into Odessa’s arms with his tail straight up.',
    'Great-Granny Grindlestone revealed as a huge ancient tortoise in a moss bonnet, a little bird’s nest on her shell, a bird peeking out.',
    'A sepia memory bubble of a monkey juggling coconuts at a lantern picnic, crowds laughing; Rupert’s crown drooping.',
    'Rupert sitting on the grass, small and quiet; Odessa beside him; the crown sitting perfectly still on his head.',
    'The child asking a question; Rupert scratching his head under the crown; Odessa’s pickle jar in the foreground.',
    'Rupert juggling five things in a perfect arc, eyes shining; Odessa with one eyebrow raised; the tortoise’s feet just beginning to lift.',
    'Rupert with paws spread, admitting; the crown firmly on; Odessa nodding, pickle in hand.',
    'The Lantern Picnic at dusk: Rupert juggling five glowing paper lanterns on one foot; animals cheering; the crown on.',
    'Odessa and Rupert sharing the pickle jar; the child laughing; far behind, Great-Granny Grindlestone’s two front feet finally meeting in one big CLAP.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'Which statue should Rupert boast about next, {name}: the one with the big nose, or the one in the moss bonnet?',
      options: [
        {
          icon: '🐗',
          label: 'The big nose',
          line: '“And THIS one with the big nose tickled our toes!” BOING!',
        },
        {
          icon: '🍃',
          label: 'The moss bonnet',
          line: '“And THIS one in the moss bonnet sang us lullabies!” BOING!',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What should Rupert try juggling first, {name}: Odessa’s pickles, or pinecones?',
      options: [
        {
          icon: '🥒',
          label: 'Odessa’s pickles',
          line: 'Odessa hands over three pickles. “Don’t drop them. They’re lunch.”',
        },
        {
          icon: '🌲',
          label: 'Pinecones',
          line: 'Three pinecones it is. “Drop them if you like,” says Odessa. “They’re only pinecones.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
