import type { PageTexts, StarterStory } from '../types';

// Why we have laws and where they come from, told by Nova the cat, who
// starts out sure that rules are not for cats.
//
// Facts checked against: World History Encyclopedia, "Code of Ur-Nammu" (the
// oldest laws we still have, about 2100-2050 BCE, in what is now Iraq) and
// "Code of Hammurabi" (282 laws on a stone over seven feet tall, now in the
// Louvre).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Nova. The sign says NO. I say yes!',
  '“Let’s play No Rules Town,” says {name}.',
  'Ice cream for breakfast! Pajamas outside!',
  'Honk! Honk! All the cars are stuck.',
  'Hey! Somebody took my blanket!',
  'No books! Nobody brought them back.',
  '“That’s not fair!” I say.',
  '“Then we need one rule,” says {name}.',
  'We open our eyes. Our town is back!',
  'Long ago, people wrote rules on clay.',
  'A king put rules on a big, big stone.',
  'A bad rule? We can fix it!',
  'People talk. People vote. A new law!',
  'Click! Stop! Go! Laws keep us safe.',
  'I make a law, too.',
  'Everybody gets a turn in the sun. Purr.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am Nova. I am a cat, and I do what I like. This sign says “Keep off the wall.” Ha! Rules are not for cats. So I sit on the wall.',
  '“What if nobody had any rules?” asks {name}. I like that! “Let’s pretend,” says {name}. “Close your eyes. We are in No Rules Town!” I close my eyes, and we play.',
  'In No Rules Town, we eat ice cream for breakfast. We wear pajamas outside. Nobody says “Brush your teeth!” or “Time for bed!” This is the best town in the world.',
  'Then we go for a walk. Honk! Honk! There are no red lights here, so no car stops for the others. They all go at the same time, and now every car is stuck.',
  'We go to the park. I put my blanket in a sunny spot. A big dog sits down on it! “This is mine now,” he says. “There’s no rule that says I can’t take it.”',
  'We go to the library to get a book. But all the shelves are empty! People took the books home, and nobody brought them back. There is no rule that says they must.',
  '“That is not fair!” I say. My tail gets very big. “I want my blanket. I want a book. I want to cross the street!” I don’t like No Rules Town anymore.',
  '“Then let’s make a rule,” says {name}. “Don’t take things that are not yours.” I like that rule! “It’s for you, too,” says {name}. Oh. So I give back the dog’s ball.',
  'We open our eyes, and our real town is back. The cars stop at the red light. “A law is a rule for everybody in a town or a country,” says {name}.',
  'Long, long ago, people kept laws in their heads. But people forget things! So they wrote the laws down. They had no paper, so they pressed the words into wet clay.',
  'A king named Hammurabi put his laws on a smooth black stone. It was taller than a grown-up! He put it where people could see it, so everybody could know the laws.',
  'Some old laws were not fair. Once, there were laws that kept some children out of some schools, just because of their skin color. People stood up and said, “This is wrong!” The laws were changed.',
  'Who makes the laws now? In many countries, grown-ups vote. That means they pick people to make the laws for them. Those people talk and talk, and then they vote, too.',
  'We walk home and look for laws. Click! A seat belt keeps a baby safe. A car stops, so we can cross. The baker washes his hands, so the bread is clean. Laws are all around us!',
  'I want to make a law for my roof. “A good law is fair,” says {name}. “It’s for everybody, and it helps people.” I think and think. Then I know just what to write!',
  'My law says, “Everybody gets a turn in the sun.” I sign it with my paw. Then the wall wobbles, and a brick falls down. Oh! So THAT is why the sign says “Keep off.” I get off.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The name is Nova. I’m a cat. There’s a sign on this wall, and it says, “Please keep off the wall.” I have read it twice. I am sitting on the wall. Rules, you see, are not for cats.',
  '“What if nobody had any rules?” asks {name}. At last, a good idea. “Let’s pretend,” says {name}. “Close your eyes and count to three. One, two, three. Welcome to No Rules Town!”',
  'No Rules Town is wonderful. We have ice cream for breakfast and pancakes for dessert. {name} wears pajamas and rubber boots. Nobody says “Bedtime!” I do not see one single sign. I may move here.',
  'We stroll down the street. HONK! There are no red lights and no stop signs, so all the cars drove into the crossing at once. Now nobody can go forward, and nobody can go back. One driver has started knitting.',
  'Never mind. We go to the park, and I spread my blanket in the sunniest spot. I turn around once. When I look again, a large dog is lying on it. “It’s mine now,” he says. “Is there a rule against it?” There isn’t.',
  'We go to the library, because a book always helps. But the shelves are empty! Everybody borrowed books, and nobody brought any back. There’s no rule that they have to. All that’s left is half a book about soup.',
  '“This is NOT FAIR!” I say, and my tail puffs up like a brush. {name} looks at me. “I thought you didn’t like rules,” says {name}. I look at my paws. “I would like one,” I say. “A small one. About blankets.”',
  '“How about this?” says {name}. “Don’t take what isn’t yours.” Perfect! “And it’s for everybody,” says {name}. “Even cats.” I hadn’t thought of that. Slowly, I take the dog’s ball out from behind my back.',
  'We open our eyes. Our own town is still here, with its red lights and full shelves. “A rule is for a game or a house,” says {name}. “When it’s for a whole town or a whole country, it’s called a law.”',
  'Laws are very old. At first, people kept them in their heads, but heads forget. So more than four thousand years ago, in a land that is now called Iraq, a king had his laws written down. They were pressed into wet clay with a little stick.',
  'Later came a king named Hammurabi. He had almost three hundred laws carved into one black stone, taller than a grown-up. Now the laws couldn’t change from one day to the next. They were there for everyone to see.',
  'Not every law is a good law. In the United States, there used to be laws that kept Black children and white children in different schools. People marched and spoke up, because that was unfair. And the laws were changed. Laws can be fixed!',
  'So who makes laws now? In many countries, the people do it together. Grown-ups vote to pick lawmakers. The lawmakers share ideas, listen, argue and change the words. Then they vote. If enough of them say yes, there’s a new law.',
  '{name} and I walk home and hunt for laws. I spot one! A seat belt goes click, to keep a baby safe. {name} spots one, too: cars stop at the striped crossing. The baker washes his hands. That’s a law, and I’m glad, because I eat there.',
  '“I shall make a law for my roof,” I say. {name} has three questions to test it. Is it fair to everybody? Does it help somebody? Can everybody understand it? My first law was “All fish belongs to Nova.” It didn’t pass.',
  'Here is my new law: “Everybody gets a turn in the sun.” I sign it with one inky paw. Just then, the wall goes wobble, and a loose brick falls off. Ah. So that’s why the sign says “Keep off.” Somebody was looking after me. I get down.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The name is Nova. I am a cat of the rooftops, and I go where I please. There’s a sign on this old wall that says, “Please keep off the wall.” I have read it twice. It’s very nicely painted. I am sitting on the wall. Rules, you understand, are not for cats.',
  '“What would happen if nobody had any rules at all?” asks {name}. Finally, somebody is asking the right questions. “Let’s pretend,” says {name}. “Close your eyes and count to three.” I close one eye, to be careful. One, two, three. “Welcome to No Rules Town!”',
  'I like No Rules Town at once. We have ice cream for breakfast and pancakes for dessert. {name} walks down the street in pajamas and rubber boots. Nobody says “Bedtime!” or “Not on the table, Nova!” There isn’t a sign anywhere. I begin to look for a house.',
  'Then we get to the crossing. HONK! HOOONK! There are no red lights and no stop signs here, so every car drove in at the same moment. Now they’re all stuck, nose to nose, and nobody can go forward or back. They have been here since Tuesday. One driver has knitted a scarf.',
  'Never mind. We go to the park, and I spread out my blanket in the sunniest spot. I turn around once, as cats do. When I’m finished, a very large dog is lying on it. “It’s mine now,” he says, quite politely. “Is there a rule against it?” I open my mouth, and I close it again. There isn’t.',
  'We go to the library, because a good book always helps. But the shelves are bare. “Everybody borrowed,” says the librarian sadly, “and nobody brought anything back. They don’t have to, here.” All that’s left is half a book about soup, and it’s the half without the recipes.',
  '“This is NOT FAIR!” My tail is as fat as a bottle brush. {name} looks at me for a while. “I thought you didn’t like rules,” says {name}. I lick one paw, to gain time. “I might like one,” I say at last. “Just a small one. About blankets.”',
  '“How about this?” says {name}. “Don’t take what isn’t yours.” It’s beautiful. I tell the dog. He gets up at once. “But a rule only works if it’s for everybody,” says {name}. “Even for you.” Ah. That’s the tricky part. Slowly, I bring out the dog’s red ball from behind my back.',
  'We open our eyes, and there’s our own town, with its red lights and its full shelves. I have never been so pleased to see a stop sign. “Families have rules, and games have rules,” says {name}. “When a rule is for everybody in a whole town or country, it’s called a law.”',
  'Laws are very, very old. At first, people had to remember them, and a king could say, “No, no, the rule was different yesterday.” Then, more than four thousand years ago, in the land that is now Iraq, King Ur-Nammu’s laws were written down. There was no paper yet, so the words were pressed into wet clay.',
  'A few hundred years later, King Hammurabi of Babylon had 282 laws carved into one great black stone, much taller than he was. Some of those laws were very harsh, and we wouldn’t want them today. But writing them in stone was a clever idea. Now anybody could point and say, “Look. It’s right here.”',
  'That’s the other thing about laws. They can be wrong. In parts of the United States, there were once laws that kept Black children and white children in separate schools. It was unfair, and many brave people said so. They marched, they went to court, and they didn’t stop. In the end, the laws were changed.',
  'So who makes the laws these days? In many countries, there’s no king with a stone. Grown-ups vote to choose lawmakers. When somebody has an idea for a law, the lawmakers read it, ask questions, argue about it and change the words. Then they vote on it. If enough of them say yes, it can become a law.',
  'On the way home, {name} and I go law spotting. Click! A seat belt, to keep a baby safe. That’s one. A truck stops at the striped crossing for a very slow duck. Two! The baker washes his hands before he touches the bread. That’s a law as well, and I approve of it, because I eat there.',
  'Now I feel like making a law for my rooftop. {name} gives me three questions to test it with. Is it fair to everybody? Does it keep somebody safe or happy? Can everybody understand it? I write, “All fish belongs to Nova.” {name} just looks at me. All right. I cross it out and start again.',
  'Here is Nova’s Law: “Everybody gets a turn in the sun.” I sign it with one inky paw. At that very moment the wall gives a wobble, and a loose brick drops off, just beside my tail. Ah. So that’s why the sign says “Keep off.” It wasn’t being bossy. It was looking after me. I get down, calmly, as if it were my own idea.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The name is Nova. I am a cat of the rooftops, and I go exactly where I please. There’s a sign on this old wall that says, “Please keep off the wall.” I’ve read it twice, and I have no complaints about the painting. I am, as you can see, sitting on the wall. Rules, you understand, are a thing for people. They were never meant for cats.',
  '“What would happen if nobody had any rules at all?” asks {name}. Finally, somebody is asking the right questions. “Let’s pretend,” says {name}. “Close your eyes and count to three, and we’ll go and see.” I close one eye, because I’m careful. Then I close the other, because I’m curious. One, two, three. “Welcome to No Rules Town!”',
  'I like No Rules Town immediately. We have ice cream for breakfast and pancakes for dessert, and then ice cream again, because who’s going to stop us? {name} strolls down the street in pajamas and rubber boots. Nobody says “Bedtime!” or “Not on the table, Nova!” There isn’t a sign to be seen anywhere. I begin looking for a house with a good roof.',
  'Then we reach the crossing. HONK! HOOONK! There are no red lights here and no stop signs, so every car drove in at the same moment. Now they’re all stuck, nose to nose, and not one of them can move forward or back. “How long have you been here?” asks {name}. “Since Tuesday,” says a driver. He has knitted a scarf, and he’s starting on the second sleeve of a sweater.',
  'Never mind. We go on to the park, where I spread my blanket in the sunniest spot. I turn around once, as cats do. When I’ve finished, a very large dog is lying on it. “It’s mine now,” he says, quite politely. “Is there a rule against it?” I open my mouth to answer. Then I close it again. There isn’t one. That’s the whole point of this town, and I’ve stopped enjoying it.',
  'We try the library, because a good book nearly always helps. But the shelves are bare, all the way up to the ceiling. “Everybody borrowed,” says the librarian sadly, “and nobody brought anything back. They don’t have to, here.” All that’s left is half a book about soup. It turns out to be the half without any recipes.',
  '“This is NOT FAIR!” My tail has gone as fat as a bottle brush. {name} looks at me for quite a long time. “I thought you didn’t like rules,” says {name}. I wash one paw, to give myself a moment to think. It’s annoying to be wrong, and even more annoying to have somebody watch. “I might like one,” I say at last. “Just a small one. About blankets.”',
  '“How about this?” says {name}. “Don’t take what isn’t yours.” It’s beautiful. I repeat it to the dog, and he gets up at once and even shakes the blanket out for me. “But a rule is only fair if it’s for everybody,” says {name}. “Even for the one who asked for it.” Ah. That’s the tricky part. Slowly, I bring out the dog’s red ball from behind my back.',
  'We open our eyes, and there’s our own town, with its red lights and its full shelves. I’ve never been so pleased to see a stop sign in all my life. “Families have rules, and so do games,” says {name}. “But when a rule is for everybody in a whole town or a whole country, it’s called a law.” The mayor has to follow it. The police have to follow it. So, I’m told, do cats.',
  'Laws are very old. At first, people had to keep them in their heads, and that caused trouble. A ruler could say, “No, no, the law was different yesterday,” and who could prove him wrong? Then, more than four thousand years ago, in the land that is now Iraq, the laws of King Ur-Nammu were written down. There was no paper yet, so the words were pressed into wet clay with a reed. They’re the oldest laws we still have.',
  'A few hundred years later, King Hammurabi of Babylon had 282 laws carved into a single black stone, taller than any person. Some of them were terribly harsh, and nobody would want them today. But carving them in stone was a powerful idea. A law that’s written down belongs to everybody. Even somebody poor could say to somebody rich, “Look. It’s right here.” The stone is in a museum in Paris now, and you can still visit it.',
  'There’s something else about laws, though. They can be wrong. In parts of the United States, there were once laws that kept Black children out of the schools that white children went to. That was cruel and unfair, and many brave people said so, including children. They marched, they went to court, they were told to be quiet, and they weren’t. In the end, those laws were thrown out. A law isn’t right just because it’s a law.',
  'So who makes the laws these days? In many countries, there’s no king with a stone. Instead, grown-up citizens vote to choose lawmakers, and if they don’t like what the lawmakers do, they can choose different ones next time. When somebody has an idea for a law, the lawmakers read it, ask questions, argue about it and change the words. Then they vote. If enough of them say yes, the idea can become a law.',
  'On the way home, {name} and I go law spotting. Click! That’s a seat belt, to keep a baby safe. One. A truck waits at the striped crossing for an extremely slow duck. Two! The baker washes his hands before he touches the dough. Three, and I’m strongly in favor of that one, because I eat there. Once you start looking, you find laws everywhere, quietly doing their work, like cats at night.',
  'Now I feel like making a law for my own rooftop. {name} gives me three questions to test it with. Is it fair to everybody? Does it keep somebody safe, or make life better? Can everybody understand it? I think hard, and I write, “All fish belongs to Nova.” {name} says nothing at all, but says it very loudly. All right, all right. I cross it out and start again.',
  'Here, then, is Nova’s Law: “Everybody gets a turn in the sun.” I sign it with one inky paw. It looks splendid. At that very moment the wall gives a wobble, and a loose brick drops off, just where my tail was. Ah. So THAT is why the sign says “Keep off.” It wasn’t being bossy. Somebody was looking after me, and they hadn’t even met me. I get down, calmly, as though it had been my own idea all along.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The name is Nova. I am a cat of the rooftops, and I go exactly where I please. There’s a sign on this old wall that says, “Please keep off the wall.” I’ve read it twice, from both ends, and I have no complaints at all about the painting. I am, as you can see, sitting on the wall. Rules, you understand, are a thing for people, like umbrellas and homework. They were never meant for cats.',
  '“What would happen if nobody had any rules at all?” asks {name}. Finally, somebody around here is asking the right questions. “Let’s pretend,” says {name}. “Close your eyes and count to three, and we’ll go and find out.” I close one eye, because I’m careful. Then I close the other, because I’m curious, and in cats, curious usually wins. One, two, three. “Welcome,” says {name}, “to No Rules Town!”',
  'I like No Rules Town immediately. We have ice cream for breakfast and pancakes for dessert, followed by more ice cream, because who’s going to stop us? {name} strolls down the middle of the street in pajamas and rubber boots. Nobody says “Bedtime!” or “Not on the table, Nova!” or “Whose fish was that?” There isn’t a sign to be seen anywhere. I begin looking for a house with a good roof and a view of the harbor.',
  'Then we reach the crossing. HONK! HOOOONK! There are no red lights here and no stop signs, so every single car drove in at the same moment. Now they’re all stuck, nose to nose, and not one of them can move forward or back. “How long have you been here?” asks {name}. “Since Tuesday,” says a driver gloomily. He has knitted an entire scarf, and he’s starting on the second sleeve of a sweater. Everybody was free to go first, so nobody got to go at all.',
  'Never mind. We go on to the park, where I spread out my blanket in the sunniest spot. I turn around once, as cats do. When I’ve finished turning, a very large dog is lying on it. “It’s mine now,” he says, quite politely. “Is there a rule against it?” I open my mouth to give him a sharp answer. Then I close it again, because I haven’t got one. That is the whole point of this town, and I notice that I’ve stopped enjoying it.',
  'We try the library, because a good book nearly always helps. But the shelves are bare, all the way up to the ceiling, and our footsteps echo. “Everybody borrowed,” says the librarian sadly, “and nobody brought anything back. They don’t have to, here. The first few people kept their books, so the next ones thought, ‘Why should I return mine?’” All that’s left is half a book about soup, and it turns out to be the half without any recipes.',
  '“This is NOT FAIR!” I say, and my tail goes as fat as a bottle brush. {name} looks at me for quite a long time. “I thought you didn’t like rules,” says {name}. I wash one paw, very thoroughly, to give myself a moment to think. It’s annoying to be wrong. It’s even more annoying to have somebody there to see it. “I might like one,” I say at last, to the paw. “Just a small one. Hardly a rule at all, really. About blankets.”',
  '“How about this?” says {name}. “Don’t take what isn’t yours.” It’s beautiful. It’s short, it’s clear, and it has my blanket in it. I repeat it to the dog, who gets up at once and even shakes out the crumbs for me. “But a rule is only fair if it’s for everybody,” says {name}. “Even for the one who asked for it.” Ah. There’s always a tricky part, isn’t there? Slowly, looking at the sky, I bring out the dog’s red ball from behind my back.',
  'We open our eyes, and there’s our own town, with its red lights and its full shelves. I have never been so pleased to see a stop sign in all my nine lives. “Families have rules, and so do games,” says {name}. “But when a rule is for everybody in a whole town or a whole country, it’s called a law.” The mayor has to follow it. The richest person in town has to follow it, and so do the police and the people who wrote it. So, I am informed, do cats.',
  'Laws are extremely old. At first, people had to keep them in their heads, and that caused trouble. A ruler could simply say, “No, no, the law was different yesterday,” and who could prove him wrong? Then, more than four thousand years ago, in the land that is now Iraq, the laws of King Ur-Nammu were written down. There was no paper yet, so the words were pressed into wet clay with a cut reed, and the clay was left to harden. A few of those tablets survived, and they hold the oldest laws we can still read.',
  'A few hundred years later, King Hammurabi of Babylon had 282 laws carved into a single black stone, over seven feet tall. Some of them were terribly harsh, and they weren’t the same for rich and poor, so nobody would want them today. But carving them in stone was a powerful idea. When a law is written down, it’s harder to cheat. A person with no money at all could point and say, “Look. It’s right here.” The stone is in a museum in Paris now. It has outlasted the king, his palace and everybody who ever argued with it.',
  'There’s something else you should know about laws, though. They can be wrong. In parts of the United States, there were once laws that kept Black children out of the schools that white children went to. That was cruel and unfair, and many brave people said so, including children no older than you. They marched, they went to court, they were told to be quiet, and they weren’t. In 1954, the highest court in the country agreed with them. A law isn’t right just because it’s a law. That’s why it matters that people can change one.',
  'So who makes the laws these days? In many countries, there’s no king with a stone. Instead, grown-up citizens vote to choose lawmakers, and if they don’t care for what those lawmakers do, they can choose different ones next time. When a country is run this way, it’s called a democracy. Somebody has an idea for a law. The lawmakers read it, ask questions, argue about it and change the words, sometimes for months. Then they vote. If enough of them say yes, the idea can become a law, and it goes for them, too.',
  'On the way home, {name} and I go law spotting. Click! That’s a seat belt, to keep a baby safe. One. A truck waits at the striped crossing for an extremely slow duck. Two! The baker washes his hands before he touches the dough. Three, and I’m strongly in favor of that one, because I eat there. A builder checks that a new balcony is strong enough. Four. Once you start looking, you find laws everywhere, quietly doing their work while nobody notices, a little like cats at night.',
  'Now I feel like making a law for my own rooftop. {name} gives me three questions to test it with. Is it fair to everybody, not only to the one who wrote it? Does it keep somebody safe, or make life better? Can everybody understand it? I think hard, chew the pen, and write, “All fish belongs to Nova.” {name} says absolutely nothing, but says it very loudly. All right, all right. It does fail the first question. And the second. I cross it out and start again.',
  'Here, then, is Nova’s Law: “Everybody gets a turn in the sun.” I sign it at the bottom with one inky paw. It looks splendid. At that very moment the wall gives a wobble, and a loose brick drops off, exactly where my tail was a second ago. Ah. So THAT is why the sign says “Keep off.” It wasn’t being bossy. Somebody had noticed a danger and thought about whoever might sit here next, and they had never even met me. I get down, calmly, as though it had been my own idea all along. Somebody should fix that wall. There ought to be a law.',
];

export default {
  id: 'what-if-there-were-no-rules',
  title: 'What If There Were No Rules?',
  mood: 'daytime',
  genre: 'howWorldWorks',
  voice: 'cool-and-calm',
  touches: ['pretend-turns-real', 'ask-why'],
  blurb:
    'Nova the cat is quite sure that rules are not for cats. So {name} takes her to a pretend town without any, where breakfast is ice cream, and where a very large dog is about to sit on her blanket.',
  lesson:
    'True facts: a law is a rule for everybody; the oldest laws we still have were written on clay over 4,000 years ago; in many countries people vote for those who make the laws; and unfair laws can be changed.',
  artStyle:
    'Loose, lively ink-and-wash city sketches with a dry sense of humor: wobbly black pen lines, big areas of white paper, and splashes of only three colors, sunny yellow, brick red and slate blue. In No Rules Town the red takes over and the lines get wilder; back in the real town everything settles. The pages about long ago look like clay and stone, in warm sandy tones. Nova is a very fluffy blue-gray cat with amber eyes and a calm, serious face.',
  scenes: [
    'Nova sitting very straight on a crumbling brick wall, right above a neatly painted wooden sign; the child looking up at her.',
    'The child and Nova sitting side by side on the sidewalk with their eyes closed, one of Nova’s eyes still a little open; a crooked town beginning to appear around them.',
    'The child in pajamas and rubber boots with a tall ice cream, Nova with her own; pancakes on a street bench; no signs anywhere.',
    'A street crossing completely jammed with cars nose to nose; one driver knitting a very long scarf out of his window; the child and Nova on the corner.',
    'A sunny park: a very large, polite dog lying on Nova’s small striped blanket; Nova standing beside it with her mouth open.',
    'A tall library with completely empty shelves; a sad librarian holding half a book; the child and Nova looking up.',
    'Nova with her fur puffed up and her tail like a brush, the child looking at her with raised eyebrows, the empty library behind them.',
    'The dog politely handing back the striped blanket while Nova slowly brings out a red ball from behind her back; the child between them.',
    'The real town: red traffic light, cars waiting, people crossing, the library full of books; Nova hugging a stop sign pole.',
    'Long ago in Mesopotamia: a scribe pressing small wedge marks into a wet clay tablet with a reed, mud-brick houses and palm trees behind.',
    'A tall, smooth black stone covered with rows of tiny writing, standing in a sunny square in Babylon; ordinary people gathered around it, one pointing at a line.',
    'A calm, hopeful march: children and grown-ups of many skin colors walking together toward a school with open doors, carrying plain signs with hearts.',
    'A big round room where lawmakers of all kinds talk and raise their hands; the child and Nova watching from a balcony.',
    'The walk home: a baby in a car seat, a truck stopped at a striped crossing for a slow duck, a baker washing his hands; Nova holding up a paw to count.',
    'A rooftop in evening light: Nova chewing a pen over a sheet of paper with one line crossed out; the child holding up three fingers.',
    'Nova stepping down calmly from the wobbly wall as a brick falls; her law with an inky paw print hangs beside the sign; the dog, the duck and the child all sharing a patch of sun.',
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
      ask: 'No rules! What should {name} do first: slide down the stairs on a pillow, or paint a rainbow on the wall?',
      options: [
        {
          icon: '🛝',
          label: 'Slide on a pillow',
          line: 'Whee! {name} slides all the way down the stairs on a pillow. No rules!',
        },
        {
          icon: '🌈',
          label: 'Paint a rainbow',
          line: 'Swish! {name} paints a rainbow right across the wall. No rules!',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'I am ready to write my new law. What should {name} give me: a gold pen, or a purple crayon?',
      options: [
        {
          icon: '🖋️',
          label: 'A gold pen',
          line: 'I write my new law with the gold pen from {name}. Very grand.',
        },
        {
          icon: '🖍️',
          label: 'A purple crayon',
          line: 'I write my new law with the purple crayon from {name}. Very bold.',
        },
      ],
    },
  ],
} satisfies StarterStory;
