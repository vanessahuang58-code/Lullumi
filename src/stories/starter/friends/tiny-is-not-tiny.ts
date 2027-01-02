import type { PageTexts, StarterStory } from '../types';

// A name joke: the narrator insists that Tiny is tiny, while every page (and
// every friend craning their neck) says otherwise, until the narrator owns up.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Tiny. Tiny is tiny!',
  'Tiny eats ferns. Lots!',
  'Tiptoe… BOOM! Hi, {name}!',
  'Hide! Behind a bush? Found you!',
  'Behind a tree? Found you!',
  'Tiny is sad.',
  '{name} looks up. Up. UP!',
  'Okay. Tiny is BIG.',
  'The big lantern! Too high!',
  'Everyone looks at Tiny. “Me?”',
  'Up, up, up! It glows!',
  'Hooray, Tiny!',
  'Climb up! Wheee! Slide down!',
  'So high! Stars!',
  'Big is great!',
  'Tiny is just right. Bye, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Tiny. He’s a dinosaur. He’s very, very small. Don’t look at the picture! I told you, he’s small.',
  'Tiny likes to eat leaves. He only eats a few. Well, he eats about a thousand every day!',
  'Today Tiny comes to play with Lumi, Luna and {name}. Tiny tries to walk quietly. BOOM! BOOM! “Sorry,” says Tiny. “Those were my feet.”',
  'They play hide-and-seek. Tiny hides behind a little bush. But the bush only hides his foot! “I see you,” says Luna.',
  'Then Tiny hides behind a tree. But they can see his head on top, and they can see his tail, too. “I see you,” says Lumi.',
  'Tiny is sad. He puts his head down, down, down. “I’m too big for everything,” he says. “I want to be small.”',
  '{name} looks up at Tiny. Up, up, up! “Tiny,” says {name}, “I don’t think you’re small.”',
  'Okay, okay. I have to tell you the truth. Tiny is not small. Tiny is very, very BIG. I just wanted to be nice.',
  'Tonight they want to put the Great Lantern on top of the tallest tree. But it’s so high up that nobody can reach!',
  'Everyone looks at Tiny. Tiny looks behind him. Nobody is there. “Me?” he asks. “You want ME to help?”',
  'Tiny has a very long neck. Up, up, up it goes, right to the top of the tree! He hangs the lantern there, and it glows.',
  '“Hooray for Tiny!” everyone cheers. Then Lumi has an idea. “Tiny, can we climb on you?”',
  'So {name}, Lumi and Luna climb all the way up to Tiny’s head. Then they slide down his long neck. Wheee!',
  'When they sit on Tiny’s head, they’re so high up! They can see all the lanterns. They can see the stars.',
  '“Maybe it’s okay to be big,” says Tiny. “It’s great to be big!” says Luna. “Let’s slide again!” says Lumi.',
  'So Tiny is not tiny. He’s just the right size to be Tiny. See you tomorrow, {name}! BOOM! BOOM!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Tiny. Tiny is a dinosaur. And as you can see, Tiny is very, very tiny. (Don’t look at the picture.)',
  'Tiny lives in Fern Valley. He eats little ferns. Just a few. About a thousand a day. Long-necked dinosaurs like Tiny could be as tall as four houses stacked up.',
  'Today Tiny is visiting Lantern Meadow to play with Lumi, Luna and {name}. Tiny tiptoes in very quietly. BOOM. BOOM. BOOM. “Sorry,” says Tiny. “Tiny feet.”',
  '“Let’s play hide-and-seek!” says Lumi. Tiny hides behind a little bush. The bush is on his foot. “Found you,” says Luna.',
  'Tiny hides behind a tree. Tiny is behind the tree, and above the tree, and on both sides of the tree. “Found you,” says Lumi.',
  'Tiny’s head droops. Way, way, way down. “I’m too big for everything,” he says. “I wish I was really tiny.”',
  '{name} looks up at Tiny. Up. Up. Up. “Tiny,” says {name}, “I don’t think you’re tiny.” Tiny gasps. “You noticed?”',
  'All right. I have to tell the truth now. Tiny is not tiny. Tiny is enormous. I’m sorry. I was only trying to be nice.',
  'That evening is the Lantern Festival. The Great Lantern must go on top of the tallest tree. But the ladders are too short, and the lantern is too heavy to fly up.',
  'Everyone looks at Tiny. Tiny looks behind him, to see who they’re looking at. Nobody is there. “Me?” says Tiny.',
  'Up, up, up goes Tiny’s long neck, past the branches, past the nests, past a very surprised owl. He hangs the Great Lantern right on the top. It glows over the whole meadow.',
  '“Hooray for Tiny!” everyone cheers. Then Lumi has an idea. “Tiny… can we climb you?”',
  'So {name} and Lumi and Luna climb up Tiny’s tail, across his back, all the way up to his head. Then, wheee! They slide all the way down his long neck. “Again!”',
  'From the top of Tiny’s head, they can see everything: the lanterns, the river, the whole meadow, and the stars, close enough to touch.',
  '“Maybe being big is okay,” says Tiny. “Big is great,” says Luna. “Do the slide again,” says Lumi.',
  'So here is the true story: Tiny is not tiny. Tiny is exactly the right size for Tiny. See you tomorrow, {name}! (Watch your step. BOOM.)',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Tiny. Tiny is a dinosaur. And as you can clearly see, Tiny is very, very, very tiny. (Please don’t look too closely at the picture.)',
  'Tiny lives in Fern Valley. He eats little ferns for breakfast. Just a few. About a thousand a day. Long-necked dinosaurs like Tiny could grow as tall as four houses stacked on top of each other.',
  'Today Tiny is visiting Lantern Meadow to play with Lumi, Luna and {name}. Tiny tiptoes in very, very quietly. BOOM. BOOM. BOOM. “Sorry,” says Tiny. “Tiny feet.”',
  '“Let’s play hide-and-seek!” says Lumi. Tiny hides behind a little bush. The bush is under his foot. “Found you,” says Luna, without even counting.',
  'Tiny hides behind a tree. Tiny is behind the tree, and above the tree, and on both sides of the tree, all at once. “Found you,” says Lumi.',
  'Tiny’s head droops. Way, way, way down, until his chin is on the grass. “I’m too big for everything,” he says sadly. “I wish I was really tiny.”',
  '{name} looks up at Tiny. Up. Up. Up. Up. “Tiny,” says {name}, “I don’t think you’re tiny at all.” Tiny gasps. “You noticed?”',
  'All right. I have to tell the truth now. Tiny is not tiny. Tiny is enormous. Tiny is the biggest friend in the whole meadow. I’m sorry. I was only trying to be nice.',
  'That evening is the Lantern Festival. The Great Lantern must go on top of the tallest tree, like every year. But the ladders are too short, Luna can’t climb that high, and the lantern is too heavy for Merlin to fly up.',
  'Everyone turns and looks at Tiny. Tiny looks behind him, to see who they’re all looking at. Nobody is there. “Me?” says Tiny.',
  'Up, up, up goes Tiny’s long, long neck, past the branches, past the nests, past a very surprised owl in her nightcap. He hangs the Great Lantern right on the very top. It glows over the whole meadow.',
  '“Hooray for Tiny!” everyone cheers. Then Lumi has an idea, and a big grin. “Tiny… can we climb you?”',
  'So {name} and Lumi and Luna climb up Tiny’s tail, across his wide back, all the way up to the top of his head. Then, wheee! They slide all the way down his long neck. “Again! Again!”',
  'From the top of Tiny’s head, they can see absolutely everything: the lanterns, the river, the whole sleepy meadow, and the stars, close enough to touch.',
  '“Maybe being big is okay,” says Tiny. “Big is great,” says Luna. “Big is the best,” says Lumi. “Now do the slide again.”',
  'So here is the true story, at last: Tiny is not tiny. Tiny is exactly the right size for Tiny. See you tomorrow, {name}! (Watch your step. BOOM.)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Tiny. Tiny is a dinosaur. And as you can clearly see, Tiny is very, very, very tiny. Probably the tiniest dinosaur there ever was. (Please don’t look too closely at the picture.)',
  'Tiny lives in Fern Valley. He eats little ferns for breakfast. Just a few. About a thousand a day, with a few trees for pudding. Long-necked dinosaurs like Tiny could grow as tall as four houses stacked on top of each other.',
  'Today Tiny is visiting Lantern Meadow to play with Lumi, Luna and {name}. Tiny tiptoes in very, very quietly, so as not to bother anyone. BOOM. BOOM. BOOM. “Sorry,” says Tiny. “Tiny feet.”',
  '“Let’s play hide-and-seek!” says Lumi. Tiny hides behind a little bush. The bush is under his foot. “Found you,” says Luna, without even opening her eyes to count.',
  'Tiny hides behind a tree. Tiny is behind the tree, and above the tree, and on both sides of the tree, all at once, like a tree wearing a dinosaur. “Found you,” says Lumi.',
  'Tiny’s head droops. Way, way, way down, until his chin is resting on the grass. “I’m too big for everything,” he says sadly. “Too big for hiding. Too big for houses. I wish I was really tiny.”',
  '{name} looks up at Tiny. Up. Up. Up. Up. Up. “Tiny,” says {name}, kindly, “I don’t think you’re tiny at all.” Tiny gasps a huge gasp. “You noticed?”',
  'All right. I have to tell the truth now. Tiny is not tiny. Tiny is enormous. Tiny is the biggest friend in the whole meadow, by a very long way. I’m sorry. I was only trying to be nice.',
  'That evening is the Lantern Festival. The Great Lantern must go on top of the tallest tree, like it does every year. But the ladders are too short, Luna can’t climb that high, and the lantern is far too heavy for Merlin to fly up.',
  'Everyone turns and looks at Tiny. Tiny looks behind him, to see who they’re all looking at. Nobody is there. Just more meadow. “Me?” says Tiny.',
  'Up, up, up goes Tiny’s long, long neck, past the branches, past the nests, past a very surprised owl in her nightcap. He hangs the Great Lantern right on the very top. It glows golden over the whole meadow.',
  '“Hooray for Tiny!” everyone cheers, louder than they’ve ever cheered. Then Lumi has an idea, and a very big grin. “Tiny… can we climb you?”',
  'So {name} and Lumi and Luna climb up Tiny’s tail, across his wide, warm back, all the way up to the top of his head. Then, wheeee! They slide all the way down his long, smooth neck. “Again! Again!”',
  'From the top of Tiny’s head, they can see absolutely everything: the lanterns, the river, the whole sleepy meadow, the hills beyond, and the stars, close enough to touch.',
  '“Maybe being big is okay,” says Tiny slowly. “Big is great,” says Luna. “Big is the very best,” says Lumi. “Now please do the slide again.”',
  'So here is the true story, at last: Tiny is not tiny. Tiny is exactly the right size for Tiny. See you tomorrow, {name}! (Watch your step. BOOM.)',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Tiny. Tiny is a dinosaur. And as you can clearly see, Tiny is very, very, very tiny. Probably the tiniest dinosaur there ever was, in the whole history of dinosaurs. (Please don’t look too closely at the picture.)',
  'Tiny lives in Fern Valley. He eats little ferns for breakfast. Just a few. About a thousand a day, with a few treetops for pudding. Long-necked dinosaurs like Tiny could grow as tall as four houses stacked on top of each other.',
  'Today Tiny is visiting Lantern Meadow to play with Lumi, Luna and {name}. Tiny tiptoes in very, very quietly, so as not to bother anyone at all. BOOM. BOOM. BOOM. “Sorry,” says Tiny. “Tiny feet.”',
  '“Let’s play hide-and-seek!” says Lumi. Tiny hides behind a little bush. The bush is under his foot. “Found you,” says Luna, without even opening her eyes to count to ten.',
  'Tiny hides behind a tree. Tiny is behind the tree, and above the tree, and on both sides of the tree, all at once, like a tree wearing a dinosaur costume. “Found you,” says Lumi.',
  'Tiny’s head droops. Way, way, way down, until his chin is resting on the grass. “I’m too big for everything,” he says sadly. “Too big for hiding. Too big for houses. Too big for swings. I wish I was really tiny.”',
  '{name} looks up at Tiny. Up. Up. Up. Up. Up. Up. “Tiny,” says {name}, kindly, “I don’t think you’re tiny at all.” Tiny gasps a huge gasp that ruffles all the leaves. “You noticed?”',
  'All right. I have to tell the truth now. Tiny is not tiny. Tiny is enormous. Tiny is the biggest friend in the whole meadow, by a very, very long way. I’m sorry. I was only trying to be nice.',
  'That evening is the Lantern Festival. The Great Lantern must go on top of the tallest tree, like it does every single year. But the ladders are too short, Luna can’t climb that high, and the lantern is far too heavy for Merlin to fly up.',
  'Everyone turns and looks at Tiny. Tiny looks behind him, to see who they’re all looking at. Nobody is there. Just more meadow, and a very small rabbit. “Me?” says Tiny.',
  'Up, up, up goes Tiny’s long, long neck, past the branches, past the nests, past a very surprised owl in her nightcap. He hangs the Great Lantern right on the very tip-top. It glows golden over the whole meadow, like a second moon.',
  '“Hooray for Tiny!” everyone cheers, louder than they have ever cheered for anything. Then Lumi has an idea, and a very big grin. “Tiny… can we climb you?”',
  'So {name} and Lumi and Luna climb up Tiny’s tail, across his wide, warm back, all the way up to the very top of his head. Then, wheeeee! They slide all the way down his long, smooth neck. “Again! Again! Again!”',
  'From the top of Tiny’s head, they can see absolutely everything: the lanterns, the river, the whole sleepy meadow, the hills beyond the hills, and the stars, close enough to touch.',
  '“Maybe being big is okay,” says Tiny slowly, trying the idea on. “Big is great,” says Luna. “Big is the very best,” says Lumi. “Now please, please do the slide again.”',
  'So here is the true story, at last: Tiny is not tiny. Tiny is exactly the right size for Tiny. See you tomorrow, {name}! (Watch your step. BOOM.)',
];

export default {
  id: 'tiny-is-not-tiny',
  title: 'Tiny Is Not Tiny',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'The narrator insists that Tiny the dinosaur is very, very tiny. Tiny can’t hide behind a bush, though, or a tree, and he wishes he were small. Then {name} notices the truth, and the Great Lantern needs hanging.',
  lesson: 'You are exactly the right size for you, and what makes you different can help everyone.',
  artStyle:
    'Bright, funny picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, turning to lantern-lit evening), built on a joke between words and pictures: the text says Tiny is tiny, while the pictures show an enormous, gentle long-necked dinosaur who often doesn’t fit on the page (only his feet, or his neck disappearing off the top). Tiny is soft sage-green with pale spots, a sweet worried face and a very long neck. Friends look tiny beside him: Lumi (a small fox with a glowing tail), Luna (a grey wolf pup), Merlin (a young eagle), an owl in a nightcap. Lantern Meadow, a bush under a giant foot, a tree with a dinosaur around it, the Great Lantern glowing on the tallest tree, friends sliding down his neck.',
  scenes: [
    'Only Tiny’s giant foot fits on the page; the text calls him tiny.',
    'Tiny munching a mountain of ferns.',
    'Tiny tiptoeing into the meadow; BOOM letters; the child looking up.',
    'Tiny “hiding” behind a bush that is under his foot.',
    'Tiny wrapped around a tree, sticking out everywhere.',
    'Tiny’s long neck drooping all the way to the grass.',
    'The child looking up, up, up at Tiny’s face.',
    'The narrator’s text in small, sheepish letters admitting the truth.',
    'The Great Lantern; short ladders; Merlin straining.',
    'Everyone looking at Tiny; Tiny looking behind himself.',
    'Tiny’s neck stretching past nests and a surprised owl to hang the lantern.',
    'Everyone cheering under the glowing lantern.',
    'Friends sliding down Tiny’s long neck.',
    'The child on top of Tiny’s head among the stars.',
    'Tiny smiling, friends hugging his leg.',
    'Tiny waving goodbye, a BOOM under his step.',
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
      ask: 'Tiny has arrived! What should {name} say first: “Welcome, Tiny!” or “WOW!”?',
      options: [
        {
          icon: '👋',
          label: '“Welcome, Tiny!”',
          line: '“Welcome, Tiny!” says {name}. Tiny smiles a very big smile.',
        },
        {
          icon: '🤩',
          label: '“WOW!”',
          line: '“WOW!” says {name}. Tiny looks around to see what is so wow.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should Tiny carry the Great Lantern up, {name}: gently in his mouth, or balanced on his nose?',
      options: [
        {
          icon: '🦕',
          label: 'In his mouth',
          line: 'Tiny holds the lantern’s handle very gently in his mouth.',
        },
        {
          icon: '🏮',
          label: 'On his nose',
          line: 'Tiny balances the lantern carefully on the tip of his nose.',
        },
      ],
    },
  ],
} satisfies StarterStory;
