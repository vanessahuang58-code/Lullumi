import type { PageTexts, StarterStory } from '../types';

// A true story told by Homer the otter, whose busy brain has ten ideas at
// once: how José Rizal of the Philippines learned his letters at three, gave
// away his other slipper (so the famous story goes), learned many languages,
// became an eye doctor, drew "The Monkey and the Turtle," wrote books about
// fairness, and built a school and a water system for a small town.
//
// Facts checked against: National Historical Commission of the Philippines,
// "José Rizal" (https://nhcp.gov.ph); Britannica, "José Rizal"
// (https://www.britannica.com/biography/Jose-Rizal); National Library of the
// Philippines on "The Monkey and the Turtle" (1885). The slipper story is a
// popular tale and the book says so. Left out: exile, trial and his death.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Homer! Ideas! Ideas!',
  'A boy! José! A, B, C!',
  'Splash! A slipper!',
  'Draw! Carve! Write!',
  'Hola! Bonjour! Hallo!',
  'An eye doctor!',
  'A monkey! A turtle!',
  'Books! Be fair!',
  'A school! Water!',
  'One at a time. Yay!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Homer. My brain has ten ideas at once! Wait, back to the story.',
  'Long ago in the Philippines, a boy named José learned his letters at three!',
  'People say he dropped a slipper in the river. So he threw in the other one too!',
  'José loved to draw, to carve clay and to write poems.',
  'He learned to speak lots of languages, more than ten!',
  'He became an eye doctor and helped his mother see better.',
  'He drew a funny story about a monkey and a turtle.',
  'He wrote books about unfair rules, so people would want things to be fair.',
  'In a little town, he built a school and brought clean water.',
  'He did lots of things, one at a time. I can too, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Homer the otter! My brain has ten ideas at once: shells, boats, kites, snacks... Wait, wait. Back to the story!',
  'About 165 years ago in the Philippines, a boy named José Rizal was born. His mother taught him his letters when he was only three!',
  'People tell a famous story. On a boat, José dropped one slipper into the river. So he threw in the other one too! Why? So whoever found them would have a pair!',
  'José was good at so many things. He drew pictures, carved little statues out of clay, and wrote poems.',
  'He studied in Manila, then sailed to Europe to study more. He learned lots of languages, more than ten!',
  'He became an eye doctor. One of the first people he helped was his own mother, so she could see better.',
  'José drew and wrote “The Monkey and the Turtle,” an old Filipino story, with funny pictures. Some people call it the first Filipino comic!',
  'He wrote two big books showing the unfair rules in the Philippines back then. People read them and wanted things to be fair.',
  'Later, in a little town called Dapitan, José built a school, a small clinic and pipes to bring clean water to the town.',
  'José did lots of things, but one at a time. Today he is the Philippines’ national hero. One idea at a time, {name}. I can do that! Probably!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Homer the otter! My brain has ten ideas at once: shells! Boats! Kites! A snack made of kites! Wait, wait, wait. Back to the story! This true story is about someone who had lots of ideas too.',
  'About 165 years ago, in a town called Calamba in the Philippines, a boy named José Rizal was born. His mother taught him the alphabet when he was only three years old, and he loved her stories.',
  'People tell a famous story about young José. On a boat trip, one of his slippers fell into the river and floated away. So José threw the other slipper in too! Why? “Now whoever finds them will have a pair!”',
  'José was good at so many things. He drew pictures, carved little statues out of clay and wood, played sports and wrote poems. His busy brain never stopped!',
  'He studied in Manila, then sailed all the way to Europe to study even more. He learned lots of languages, more than ten of them, including Spanish, French, German and English!',
  'He became an eye doctor. One of the first people he helped was his own mother, who was having trouble seeing. He operated on her eyes so she could see better.',
  'José drew and wrote “The Monkey and the Turtle,” an old Filipino folk tale, with funny pictures in boxes, page after page. Some people call it the very first Filipino comic!',
  'He also wrote two big books, called novels, showing how unfair the rules were in the Philippines back then, when Spain was in charge. People read them and began to want fairness for everyone.',
  'Later, José lived in a little seaside town called Dapitan. There, he built a school for boys, a small clinic, and pipes to bring clean water to the whole town!',
  'Today José Rizal is the Philippines’ national hero, and there’s a giant park named after him in Manila. He did lots of things, but one at a time. One idea at a time, {name}. I can do that! Probably! Ooh, a kite!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Homer the otter! My brain has ten ideas at once: shells! Boats! Kites! A snack shaped like a kite shaped like a boat! Wait, wait, wait. Back to the story! This true story is about someone who had lots and lots of ideas too, and actually did them.',
  'About 165 years ago, in a town called Calamba in the Philippines, a boy named José Rizal was born, the seventh of eleven children. His mother taught him the alphabet when he was only three years old, and read him stories every night.',
  'People tell a famous story about young José. On a boat trip, one of his slippers fell into the river and floated away. José thought for a second, then threw the other slipper in too! Why? “The one who finds the first slipper can use the other one. Now they’ll have a pair!”',
  'José was good at so many things. He drew pictures, carved little statues out of clay and wood, played sports, and wrote poems, some of them when he was still a kid. His busy brain never stopped bubbling.',
  'He studied in Manila, then sailed all the way to Europe to study even more. Along the way, he learned lots of languages, more than ten of them, including Spanish, French, German, English and Japanese!',
  'He became an eye doctor. One of the first people he helped was his own mother, who was having trouble seeing because of cloudy eyes. He operated on her eyes so that she could see clearly again.',
  'In 1885, José drew and wrote “The Monkey and the Turtle,” an old Filipino folk tale about a clever turtle and a greedy monkey who share a banana tree. He drew it in pictures in boxes, page after page. Some people call it the very first Filipino comic!',
  'He also wrote two big books, called novels, showing how unfair the rules were in the Philippines back then, when Spain was in charge. People passed them around and read them, and more and more people began to want fairness for everyone.',
  'Later, José lived in a little seaside town called Dapitan. There, he built a school for boys, opened a small clinic, and dug pipes to bring clean water to the whole town. He even made a giant map of the island in the garden for his students!',
  'Today José Rizal is the Philippines’ national hero, and there’s a giant park named after him in Manila. He did lots of things, but one at a time. One idea at a time, {name}. I can do that! Probably! Definitely! Ooh, a kite! No. Focus. One at a time.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Homer the otter! My brain has ten ideas at once: shells! Boats! Kites! A snack shaped like a kite shaped like a boat full of shells! Wait, wait, wait. Back to the story! This true story is about someone who had lots and lots of ideas too, and who actually finished them. I need tips.',
  'About 165 years ago, in a town called Calamba in the Philippines, a boy named José Rizal was born, the seventh of eleven children. His mother taught him the alphabet when he was only three years old, and read him stories at night, like one about a little moth who flew too close to a lamp.',
  'People tell a famous story about young José. On a boat trip, one of his slippers fell into the river and floated away. José thought for a second, then threw the other slipper in after it! His friends stared. “The one who finds the first slipper can use the other one,” he said. “Now they’ll have a pair!” Nobody knows if it really happened, but Filipino kids love it.',
  'José was good at so many things. He drew pictures, carved little statues out of clay and wood, fenced, did gymnastics and wrote poems, some of them when he was still a kid. His busy brain never stopped bubbling, a bit like mine, but tidier.',
  'He studied in Manila, then sailed all the way to Europe to study even more, in Spain, France and Germany. Along the way, he learned lots of languages, more than ten of them, including Spanish, French, German, English and Japanese, so he could read and talk with people everywhere.',
  'He became an eye doctor. One of the first people he helped was his own mother, who was having trouble seeing because of cloudy eyes. He operated on her eyes himself, so that she could see clearly again. Imagine helping your own mom see!',
  'In 1885, José drew and wrote “The Monkey and the Turtle,” an old Filipino folk tale about a clever turtle and a greedy monkey who share a banana tree. He drew it in pictures in boxes with words underneath, page after page. Some people call it the very first Filipino comic!',
  'He also wrote two big books, called novels, showing how unfair the rules were in the Philippines back then, when Spain was in charge. The people in charge did not like them at all, but people passed them around and read them secretly, and more and more Filipinos began to want fairness for everyone.',
  'Later, José lived in a little seaside town called Dapitan. There, he built a school for boys, opened a small clinic, and dug pipes to bring clean water to the whole town. He even made a giant map of the island of Mindanao in the garden, out of earth and stones, so his students could learn geography by walking on it!',
  'Today José Rizal is the Philippines’ national hero, and there’s a giant park named after him in Manila. He did lots of things, but one at a time, all the way to the end. One idea at a time, {name}. I can do that! Probably! Definitely! Ooh, a kite! No. Focus, Homer. One. At. A. Time.',
];

export default {
  id: 'jose-rizal-and-the-other-slipper',
  title: 'José Rizal and the Other Slipper',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Homer the otter has ten ideas at once, just like José Rizal, the Philippines’ national hero: he learned his letters at three, gave away his other slipper, spoke more than ten languages, became an eye doctor and drew one of the first Filipino comics. {name} helps Homer do one idea at a time.',
  lesson:
    'True facts: José Rizal (1861-1896) of Calamba learned the alphabet at 3, studied in Manila and Europe, learned more than ten languages, became an eye doctor who operated on his mother, drew “The Monkey and the Turtle” (1885), wrote two novels about unfair colonial rule, and built a school and water system in Dapitan; he is the Philippines’ national hero. Lots of ideas work best one at a time.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Philippine palette: rice-field green, sampaguita white, mango yellow, sea blue and capiz-shell pearl, with little woven banig mat borders. Homer is a sleek brown otter with a busy, bouncy energy, thought bubbles full of ideas popping around his head, and a pocket full of shells; he narrates from the corner of each page. The history pages show the Philippines and Europe about 165 to 130 years ago: a stone house in Calamba with a garden, a mother teaching a small boy letters, a river boat with a slipper floating away, José carving clay figures, a European city with a university, José in a white doctor’s coat with an eye chart, his comic pages of a monkey and a turtle under a banana tree, José writing at a desk by lamplight, and the seaside town of Dapitan with a little school, water pipes and a big relief map in the garden.',
  scenes: [
    'Homer the otter surrounded by ten popping thought bubbles (a shell, a boat, a kite, a snack...), juggling three of them; the child laughing.',
    'A stone house in Calamba with a garden; José’s mother teaching a three-year-old José the alphabet with a book on her lap.',
    'A small river boat; one slipper floating away downstream; young José tossing the other slipper after it with a grin; friends staring.',
    'Young José at a table carving little clay figures, a drawing pad and a poem beside him; Homer trying to carve a clay otter.',
    'José on a big steamship to Europe, speech bubbles around him in many languages; the child waving from the dock.',
    'José in a white doctor’s coat gently checking his mother’s eyes; an eye chart on the wall.',
    'José’s comic pages: a clever turtle and a greedy monkey under a banana tree, drawn in boxes; the child reading them and laughing.',
    'José writing a thick book by lamplight; then people passing the book from hand to hand in a town square.',
    'The seaside town of Dapitan: a little school, clean water running from a pipe, and a big map of the island made of earth and stones in a garden with children walking on it.',
    'Homer and the child at the giant Rizal Park in Manila at sunset, Homer holding just one thought bubble, proudly, the child holding his paw.',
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
      ask: 'If {name} dropped one slipper in the river, what would {name} do: throw in the other one too, or hop home on one foot?',
      options: [
        {
          icon: '🩴',
          label: 'Throw it in too',
          line: '{name} throws the other slipper in too. Splash! Now someone downstream will have a pair.',
        },
        {
          icon: '🦶',
          label: 'Hop home',
          line: '{name} hops home on one foot, hop, hop, hop, laughing all the way.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'José drew a comic about a monkey and a turtle. What should {name} draw in the next box: the clever turtle, or the greedy monkey?',
      options: [
        {
          icon: '🐢',
          label: 'The clever turtle',
          line: '{name} draws the clever turtle, smiling under the banana tree.',
        },
        {
          icon: '🐒',
          label: 'The greedy monkey',
          line: '{name} draws the greedy monkey, cheeks full of bananas.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'oops-to-wow', 'ask-why'],
} satisfies StarterStory;
