import type { PageTexts, StarterStory } from '../types';

// How an idea becomes a law, told through the true story of the second
// graders of Franklin, Massachusetts, who made the ladybug the state bug in
// 1974. A ladybug tells it, and the reader keeps asking, "Is it a law yet?"
//
// Facts checked against: Secretary of the Commonwealth of Massachusetts, "The
// Ladybug Story" (Palma Johnson's class, the petition, bill H.5155, the
// costumes, the yellow school bus, the hearing, the House and Senate, the
// parchment votes, the governor's office); WBZ NewsRadio, October 5, 2024
// (the grown-up class goes back to the State House).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I am a ladybug. There is a law about ME!',
  'Kids learn about a bird, a tree and a fish.',
  '“What about a bug?” “A ladybug!”',
  '“Let’s ask!” says their teacher.',
  'They write it down. Is it a law yet? Not yet!',
  'The idea gets a number.',
  'They dress up! Red wings! Black dots!',
  'Beep, beep! They ride the bus.',
  '“Please pick the ladybug!” they say.',
  'Yes, yes, yes! Is it a law yet? Not yet!',
  'More people say yes! Is it a law yet? Not yet!',
  'One more yes!',
  'Up, up, up the big stairs.',
  'The governor signs it. Is it a law yet? YES!',
  'The kids grow up. They still love me!',
  'What is YOUR idea, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I am a ladybug. I am very small, but there is a law about me. A real one! Children helped to make it. This is a true story.',
  'It is 1974. A class of seven-year-olds is learning about the place where they live. It is a state called Massachusetts. It has its own special bird. It has its own special tree and its own fish, too.',
  'A boy puts up his hand. “Do we have a special bug?” he asks. No, they don’t! “We should have one,” he says. “It should be a ladybug!” says a girl. Is it a law yet? Not yet!',
  '“You can ask for it,” says their teacher, Ms. Johnson. “Anybody can ask for a new law, even children.” So the class writes a letter to the people who make the laws.',
  'A paper comes back in the mail. The children write their idea on it: “Please make the ladybug our special bug.” One of the grown-ups who make the laws signs it to help them. Is it a law yet? Not yet!',
  'Now their idea has a new name. It is called a bill. A bill is an idea that wants to be a law. Every bill gets a number, so it can’t get lost.',
  'Soon the children will go and talk about their bill. How can they show that they love ladybugs? They make ladybug costumes! They put black dots on red wings.',
  'A yellow bus takes them to Boston, the big city. They go to the State House. That is where the laws are made. It has a gold roof that shines in the sun!',
  'First, a small group of grown-ups listens to them. The children stand up in their dots and wings. “Ladybugs are good,” they say. “Please pick the ladybug!” The group likes the idea. Is it a law yet? Not yet!',
  'Next, the bill goes to a big room called the House. The children sit up high and watch. The grown-ups there vote. That means each one says yes or no. The yeses win! Is it a law yet? Not yet!',
  'There is another room, called the Senate. The people there have to vote, too. Two groups check every bill, so they don’t make a mistake. The Senate says yes! Is it a law yet? Not yet!',
  'Now the bill is written on special, thick paper. Both groups vote one last time, just to be sure. Yes! And yes! The children clap. There is only one more thing to do.',
  'The governor is the leader of the state. This leader has to sign the bill. The children go up, up, up the big stairs, with their wings on their backs.',
  'The governor picks up a pen and signs the paper. Is it a law yet? YES! It’s a law! The ladybug is the special bug of Massachusetts. That’s me! Hooray for the kids!',
  'The children grew up. Fifty years later, some of them went back to the State House. They were moms and dads and even grandparents. And they still loved ladybugs!',
  'So if you have a good idea, {name}, say it out loud. Write it down. Ask someone to help. And when it takes a long time, don’t stop! What would YOU ask for?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}! Down here, on the leaf. I’m a ladybug. I’m smaller than your fingernail, but there’s a law about me, a real one. And the ones who started it were seven and eight years old. This is a true story, and I need your help to tell it.',
  'The story starts in 1974, in a second grade classroom in Franklin, Massachusetts. Ms. Johnson’s class is learning about their state. “Our state has a bird,” she tells them. “It has a tree and a fish as well.” These are called symbols. They stand for the state, like a flag.',
  'A boy puts up his hand. “What about a bug?” he asks. Everybody thinks. There isn’t one! “There should be,” he says. “It should be a ladybug,” says a girl. The whole class loves that idea. So here’s your part, {name}. Ask me, “Is it a law yet?” Not yet!',
  '“How do we get a state bug?” ask the children. “We ask for one,” says Ms. Johnson. In this country, anybody may ask the lawmakers for a new law. You don’t have to be rich or famous. You don’t even have to be a grown-up. So the class writes a letter.',
  'A form comes back in the mail. It’s called a petition, and that means asking for something in writing. The children fill in their idea. Then a lawmaker from their part of the state signs it, too, because he wants to help. Is it a law yet? Not yet!',
  'Now their idea is called a bill. A bill is an idea that hopes to become a law. There are lots of bills every year, so each one gets a number. Theirs is number 5155. It goes into the pile, and it has to wait its turn.',
  'At last, the lawmakers want to hear about the ladybug bill. The children will have to speak for it themselves! They want everyone to remember them, so out come the paint and the scissors. They make red wings, black dots and wobbly feelers.',
  'A yellow school bus drives into Boston, full of ladybugs. The children look up at the State House, where the laws are made. It has a shining gold dome. Everything looks huge when you’re in second grade, and it’s even bigger when you’re dressed as a bug.',
  'First comes the hearing. A small group of lawmakers, called a committee, sits and listens. One by one, the children stand up and say why the ladybug is best. They’re nervous, but they do it. The committee says, “We like this bill.” Is it a law yet? Not yet!',
  'Next, the bill goes to a big room called the House. The children watch from the balcony. In the breaks, they run down and talk to the lawmakers. “Please vote for the ladybug!” Then everybody votes. The answer is yes! Is it a law yet? Not yet!',
  'Not yet? Why not? Because there’s a second group of lawmakers, called the Senate. They have to agree, too. It’s like asking two friends to check your homework. The Senate talks about it, and the Senate votes. Yes again! Is it a law yet? Not yet!',
  'Now the bill is copied onto thick, special paper called parchment. The House votes on it one last time, and so does the Senate. Yes! And yes! The children have been so patient. There’s only one more person who has to agree.',
  'That person is the governor, the leader of the whole state. A governor can sign a bill or say no to it. This governor wants to sign it, and invites the whole class to come and watch. So they climb the grand staircase, step by step, trying not to bend their wings.',
  'The governor picks up a pen. The room goes quiet. Scratch, scratch, scratch goes the pen. All right, {name}, ask me one more time. Is it a law yet? YES! It’s a law! The ladybug is the state bug of Massachusetts, thanks to a class full of kids.',
  'And the children? They grew up, as children do. In 2024, fifty years later, some of them went back to the State House together. Now they had gray hair and glasses. But they still remembered the bus, the stairs and the wings.',
  'So that’s how it works. Somebody has an idea. They ask. They explain. They hear “not yet” again and again, and they keep going. I’m proof, {name}! Now I have to fly. But first, tell me: if you could ask for one new law, what would it be?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}! Down here, on the leaf. I’m a ladybug. I am smaller than your fingernail, and there is a law about me. It isn’t a pretend one. It’s written down in a big book of real laws. And the people who got it started were seven and eight years old. This is a true story, and I need your help to tell it.',
  'It begins in 1974, in a second grade classroom in the town of Franklin, Massachusetts. Ms. Johnson is teaching her class about their state. “Massachusetts has a state bird,” she says. “It also has a state tree and a state fish.” Things like these are called symbols. They stand for a place, the way a flag does.',
  'A boy puts up his hand. “What about a state bug?” he asks. Everybody looks at Ms. Johnson. There isn’t one. Nobody has ever thought of it! “There should be,” he says. “It should be a ladybug,” says a girl, and that settles it. Now, {name}, here is your job. Every so often, you ask me, “Is it a law yet?” Not yet!',
  '“But how do you get a state bug?” the children want to know. “You ask for one,” says Ms. Johnson. She explains that everybody in the country has the right to ask the government for something. You don’t have to be rich, or famous, or even a grown-up. So the class writes a letter and sends it to the State House.',
  'Back comes a form called a petition. To petition means to ask for something in writing. The children think hard about the words, and they write down their idea. Then a lawmaker who speaks for their town in the government reads it, smiles and signs it, too. Is it a law yet? Not yet!',
  'Now the idea is called a bill. A bill is an idea that would like to be a law when it grows up. Hundreds and hundreds of bills come in every year, about roads and schools and taxes. So that nobody loses one, each gets its own number. Number 5155 is about a small red bug, and it waits its turn.',
  'Then comes exciting news. The lawmakers are ready to hear about bill 5155, and the children may come and speak for it. How do you make busy grown-ups remember you? The class gets out the paint, the wire and the scissors. By the end of the week, there are red wings, black dots and wobbly feelers all over the classroom.',
  'So one day, a yellow school bus rolls into Boston, packed with ladybugs. The children climb out in front of the State House, where the laws of Massachusetts are made. Its dome is covered in real gold. One of the girls remembered later how huge everything looked. It must look even bigger when you’re dressed as an insect.',
  'First comes a hearing. A small group of lawmakers, called a committee, looks closely at each bill and listens to what people think of it. Today the people are second graders with feelers. Their knees shake, but they stand up and say why the ladybug should win. The committee likes the bill, and passes it on. Is it a law yet? Not yet!',
  'A few weeks later, the bill reaches a grand room full of lawmakers, called the House. The class watches from the balcony. Between the readings, they hurry down to talk to the lawmakers themselves. “Will you vote for the ladybug?” It’s hard to say no to a ladybug. The House votes, and the answer is yes! Is it a law yet? Not yet!',
  'You may be thinking, {name}, that this is taking a long time. It is! That’s on purpose. There’s a second group of lawmakers, called the Senate, and they must agree as well. Laws are for everybody, so it’s good to have more people check them. The children watch from another balcony. The Senate votes yes! Is it a law yet? Not yet!',
  'Next, the bill is copied out neatly on heavy paper called parchment, the kind that lasts for hundreds of years. Both groups vote one last time, to be quite certain. The House says yes. The Senate says yes. Up in the balcony, a whole row of wings begins to flutter. Now only one more person has to agree.',
  'That person is the governor, who leads the whole state. A governor can sign a bill and make it a law, or send it back and say no. This governor agrees to sign it, and invites the whole class to come and watch. So up they go, up the grand staircase, past the portraits of very serious people, trying hard not to bend their wings.',
  'The children crowd around the desk. The governor picks up a pen, and everybody holds their breath. Scratch, scratch, scratch. All right, {name}, nice and loud this time. Is it a law yet? YES! It’s a law! From that day on, the ladybug has been the state bug of Massachusetts, and it was all because somebody put up his hand.',
  'The children grew up, as children do. They got jobs and glasses, and some got children of their own. But in October 2024, fifty years later, a group of them went back to the State House to celebrate together. They could still remember the bus, and the stairs, and the wings. One of them said it was a highlight of her childhood.',
  'So that’s how an idea becomes a law. Somebody has a thought. They ask, they explain, and they hear “not yet” over and over again. Then they keep going. I’m only a bug, but I’m proof that it works. Now I must fly, because I have aphids to eat. But tell me first, {name}: if you could ask for one new law, what would it be?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}! No, down here, on the leaf. I’m a ladybug. I am smaller than your fingernail, and there is a law about me. I don’t mean a pretend one. It’s printed in a book, along with the laws about roads and schools and banks. The best part is who started it. They were seven and eight years old. This is a true story, and I need your help to tell it properly.',
  'It begins in 1974, in a second grade classroom in Franklin, Massachusetts. My great-great-great-grandmother may have been on the windowsill, but she never wrote anything down. The teacher, Palma Johnson, is telling her class about their state. “Massachusetts has a state bird,” she says. “It has a state tree and a state fish, too.” Things like these are called symbols. They stand for a place, the way a flag does.',
  'A boy puts up his hand. “What about a state bug?” he asks. Everybody turns to look at Ms. Johnson. There isn’t one. In all these years, nobody has thought of it! “Well, there should be,” he says. “It should be a ladybug,” says a girl, and that settles the matter. Now, {name}, here is your job. Whenever you can’t stand it any longer, ask me, “Is it a law yet?” Go on, try it. Not yet!',
  '“But how do you GET a state bug?” the children want to know. “You ask for one,” says Ms. Johnson. She explains something important. Everybody has the right to ask the government to do something, or to stop doing something. You don’t have to be rich or famous. You don’t have to be old enough to vote. So the class writes a letter, in its best handwriting, and mails it to the State House.',
  'Back comes a form called a petition. To petition means to ask for something officially, in writing. The children argue over every word, because words matter in a law, and then they write down their idea. Next, a state representative signs it. A representative is a lawmaker who was elected to speak for the people of one area, and that includes the people who still have wobbly teeth. Is it a law yet? Not yet!',
  'Now their idea is called a bill. You might say that a bill is an idea that would like to be a law when it grows up. Thousands of them come in, about highways and hospitals and taxes. A clerk gives each one a number, so that nobody loses it. Most bills never become laws at all. And somewhere in that great big pile is number 5155, about a small red bug, waiting for its turn.',
  'Then comes exciting news. The lawmakers are ready to hear about bill 5155, and anybody who cares about it may come and speak. How do you get busy grown-ups to remember you? You need a good reason, and it doesn’t hurt to have a good outfit. Out come the paint, the wire and the scissors. By the end of the week, there are red wings, black dots and wobbly feelers drying all over the classroom.',
  'So, one day, a yellow school bus rolls into Boston, packed to the windows with ladybugs. The children climb out in front of the State House, where the laws of Massachusetts are made. Its dome is covered with real gold, and you can see it shining from far away. One of the girls remembered, fifty years later, how huge everything looked. I know that feeling. I’m a ladybug. Everything does.',
  'First comes a hearing. A small group of lawmakers, called a committee, studies each bill and listens to anybody who wants to speak for it or against it. Today, the speakers are second graders with feelers. Their voices shake a little. But they stand up straight and explain why ladybugs deserve it: they bring good luck, and they eat the insects that eat our plants. The committee likes the bill and sends it on. Is it a law yet? Not yet!',
  'A few weeks later, the bill reaches an enormous room full of lawmakers, called the House of Representatives. The class leans over the balcony to watch. The bill has to be read three times, and between the readings, the children hurry down to talk to the lawmakers face to face. “Will you vote for the ladybug?” That’s called lobbying, and they’re very good at it. The House votes, and the answer is yes! Is it a law yet? Not yet!',
  'You may be thinking, {name}, that this is taking forever. It is slow, and it’s slow on purpose. There’s a second group of lawmakers, called the Senate, and they have to agree as well. A law is for everybody, so it’s worth having more people check it for mistakes. The class finds a new balcony and leans over that one. There’s more talking. There’s another vote. The Senate says yes! Is it a law yet? Not yet!',
  'Next, the bill is copied out on heavy paper called parchment, the sort that’s made to last for hundreds of years. Then both groups vote on it one final time, to be absolutely certain that it says what they meant. The House says yes. The Senate says yes. Up in the balcony, a whole row of wings begins to flutter. Now there’s only one more person in all of Massachusetts who has to agree.',
  'That person is the governor, who leads the whole state. A governor can sign a bill and make it a law, or refuse and send it back. That’s called a veto, and it has ended the hopes of many a bill. But this governor agrees to sign it, and invites the whole class to come and watch. So up they go, up the grand staircase, past the portraits of very serious people, trying as hard as they can not to bend their wings.',
  'The children crowd around the desk. The governor picks up a pen, and everybody holds their breath. Scratch, scratch, scratch. All right, {name}, this is it. Nice and loud. Is it a law yet? YES! It’s a law! From that day on, the ladybug has been the official bug of the whole state of Massachusetts, because one boy put up his hand, one girl had an answer, and nobody in the class gave up.',
  'The children grew up, as children do. They got jobs and glasses, and some of them got children of their own. One of them even became a lawmaker, and worked in that very same House for many years. In October 2024, fifty years after the ladybug law, a group of them went back to the State House to celebrate. They still remembered the bus, the stairs and the wings. One called it a highlight of her childhood.',
  'So that’s how an idea becomes a law. Somebody has a thought. Somebody else says, “Let’s ask.” They write it down and explain it, and they hear “not yet” over and over again. Then they keep on going. I’m only a bug, but I’m proof that it works. Now I really must fly, because those aphids won’t eat themselves. But tell me first, {name}: if you could ask for one new law, what would it be?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, {name}! No, down here, on the leaf. A little to the left. I’m a ladybug. I am smaller than your fingernail, and there is a law about me. I don’t mean a pretend one. It’s printed in a book, along with all the laws about roads and schools and banks. But the best part is who started it. They weren’t mayors or judges. They were seven and eight years old. This is a true story, and I’m going to need your help to tell it properly.',
  'It begins in 1974, in a second grade classroom in Franklin, Massachusetts. My great-great-great-grandmother may well have been on the windowsill, but she never wrote anything down, so we’ll have to rely on the people. The teacher, Palma Johnson, is telling her class about their state. “Massachusetts has a state bird,” she says. “It has a state tree and a state fish, too.” Things like these are called symbols. They stand for a place and what its people care about, the way a flag does.',
  'A boy puts up his hand. “What about a state bug?” he asks. Everybody turns to look at Ms. Johnson. There isn’t one. In all these years, not a single person has thought of it! “Well, there should be,” he says. “It should be a ladybug,” says a girl, in the kind of voice that settles the matter. Now, {name}, here is your job. Whenever you can’t stand it any longer, you ask me, “Is it a law yet?” Go on, try it now. Not yet! You’ll be asking that quite a lot.',
  '“But how do you GET a state bug?” the children want to know. “You ask for one,” says Ms. Johnson. Then she explains something important. Everybody has the right to ask the government to do something, to change something, or to stop doing something. You don’t have to be rich or famous. You don’t even have to be old enough to vote. It’s one of the oldest rights in the country. So the class writes a letter, in its very best handwriting, and mails it to the State House.',
  'Back comes a form called a petition. To petition means to ask for something officially, in writing. The children argue over every word, because in a law, one careless word can cause a lot of trouble, and then they write down their idea. Next, a state representative signs it. A representative is a lawmaker who was elected to speak for all the people of one area. That includes the people who are too young to vote and still have wobbly teeth. Is it a law yet? Not yet!',
  'Now their idea is called a bill. You might say that a bill is an idea that would like to be a law when it grows up. Thousands of them come in, about highways and hospitals and taxes, and a clerk gives each one a number, so that nobody loses it. I should be honest with you: most bills never become laws at all. They get stuck, or forgotten, or voted down. And somewhere in that great big pile is number 5155, about a small red bug, waiting for its turn.',
  'Then comes exciting news. The lawmakers are ready to hear about bill 5155, and anybody who cares about it may come and speak. How do you persuade a room full of busy grown-ups, and make sure that they remember you afterward? You need good reasons. It also doesn’t hurt to have a good outfit. Out come the paint, the wire and the scissors. By the end of the week, there are red wings, black dots and wobbly feelers drying all over the classroom, and one very spotty wastebasket.',
  'So, one day, a yellow school bus rolls into Boston, packed to the windows with ladybugs. The children climb out in front of the State House, where the laws of Massachusetts are made. Its dome is covered with a thin layer of real gold, and you can see it shining from far across the city. One of the girls remembered, fifty years later, how huge everything looked that day. I know the feeling. I’m a ladybug. Everything always does. The trick is to go in anyway.',
  'First comes a hearing. A small group of lawmakers, called a committee, studies each bill closely and listens to anybody who wants to speak for it or against it. Today, the speakers are second graders with feelers. Their voices shake a little. But they stand up straight and explain why ladybugs deserve it: people think of them as lucky, and they gobble up the insects that destroy farmers’ plants. The committee likes the bill, and recommends it to everybody else. Is it a law yet? Not yet!',
  'A few weeks later, the bill reaches an enormous room full of lawmakers, called the House of Representatives. The class leans over the balcony to watch. The bill has to be read three times, and between the readings, the children hurry down and talk to the lawmakers face to face. “Will you vote for the ladybug?” That’s called lobbying, and people do it as a job, though not often in wings. It’s extremely hard to say no to a ladybug. The House votes, and the answer is yes! Is it a law yet? Not yet!',
  'You may be thinking, {name}, that this is taking forever. It is slow, and it’s slow on purpose. There’s a second group of lawmakers, called the Senate, and they have to agree as well. A law is for everybody, and it can last for a hundred years, so it’s worth having more people check it for mistakes. The class finds a new balcony and leans over that one instead. There’s more talking. There’s more waiting. Then there’s another vote, and the Senate says yes! Is it a law yet? Not yet! I did warn you.',
  'Next, the bill is copied out on heavy paper called parchment, the sort that’s made to last for hundreds of years. Then both groups vote on it one final time, to be absolutely certain that it says exactly what they meant it to say. The House says yes. The Senate says yes. That makes four votes, one committee, one petition and one very long bus ride. Up in the balcony, a whole row of wings begins to flutter. Now there’s only one more person in all of Massachusetts who has to agree.',
  'That person is the governor, who leads the whole state. A governor can sign a bill and make it a law, or refuse and send it back. That’s called a veto, and it has ended the hopes of many a bill. It’s another way of checking, so that no single group gets to decide everything alone. But this governor agrees to sign it, and invites the whole class to come and watch. So up they go, up the grand staircase, past the portraits of very serious people, trying as hard as they possibly can not to bend their wings.',
  'The children crowd around the desk. The governor picks up a pen, and everybody holds their breath. Scratch, scratch, scratch. It’s such a small sound, after all that work. All right, {name}, this is it. Nice and loud. Is it a law yet? YES! It’s a law! From that day on, the ladybug has been the official bug of the whole state of Massachusetts. It happened because one boy put up his hand, one girl had an answer, one teacher said, “Let’s ask,” and nobody in the class gave up.',
  'The children grew up, as children do. They got jobs and glasses, and some of them got children of their own. One of them even became a lawmaker, and worked in that very same House for many years. Perhaps he looked up at the balcony sometimes. In October 2024, fifty years after the ladybug law, a group of them went back to the State House to celebrate together. They still remembered the bus, the stairs and the wings. One of them called that day a highlight of her childhood.',
  'So that’s how an idea becomes a law. Somebody has a thought. Somebody else says, “Let’s ask.” They write it down and explain it to one group of people after another, and they hear “not yet” over and over again. Then they keep on going until the “not yet” runs out. I’m only a bug, but I’m proof that it works. Now I really must fly, because those aphids won’t eat themselves. But tell me first, {name}, before I go: if you could ask for one new law, what would it be?',
];

export default {
  id: 'ladybug-law',
  title: 'The Ladybug Law',
  mood: 'daytime',
  genre: 'howWorldWorks',
  voice: 'repeat-predict',
  touches: ['shout-along', 'small-outsmarts-big', 'talks-to-reader'],
  blurb:
    'A ladybug tells {name} the true story of the second graders who got a real law passed, with a petition, a yellow bus and homemade wings. Is it a law yet? Not yet!',
  lesson:
    'True facts: how an idea becomes a law (petition, bill, hearing, two votes, signature), and how children in Franklin, Massachusetts, made the ladybug their state bug in 1974.',
  artStyle:
    'Cheerful 1970s classroom crafts: potato-print dots, wax crayon rubbings, construction paper and paste, with real pencil lines showing. Ladybug red, sunflower yellow, grass green and chocolate brown on warm oatmeal paper. The children wear striped shirts, corduroy and homemade cardboard wings. The ladybug storyteller is tiny and appears somewhere on every page, for children to find. No real person’s face is copied; the governor and the lawmakers are friendly, made-up people.',
  scenes: [
    'Close view of a tiny ladybug waving from a big green leaf; the child’s huge friendly face looking down at it.',
    'A 1970s classroom: a teacher pointing at pictures of a small bird, a tall tree and a fish; children at wooden desks; a ladybug on the windowsill.',
    'A boy with his hand up high and a girl beside him holding up a drawing of a ladybug; the whole class excited.',
    'The class gathered around one big sheet of paper, writing a letter together with the teacher; an envelope waiting.',
    'Small hands filling in an official-looking paper with a pencil; a friendly lawmaker with a pen adding his name at the bottom.',
    'A mountain of papers with numbers on them in a mail room; near the bottom, one paper with a small red ladybug drawn on it peeks out.',
    'The classroom full of paint, wire and scissors; children gluing black dots on red cardboard wings; feelers bobbing.',
    'A yellow school bus full of children in ladybug costumes in front of a big brick building with columns and a gold dome.',
    'A long wooden table with a few kind lawmakers listening; a small child in ladybug wings standing at a microphone.',
    'A grand round room seen from above, over a row of children in wings leaning on a balcony rail; lawmakers below with their hands up.',
    'A second, smaller grand room with a different balcony; the children leaning over again, one yawning; hands going up below.',
    'A thick, creamy sheet of paper being lettered carefully by hand; two groups of lawmakers on either side nodding.',
    'The children climbing a grand marble staircase in a long line, holding their wings carefully; big old portraits on the walls.',
    'The governor signing a paper at a big desk surrounded by cheering children in ladybug wings; red paper dots flying like confetti.',
    'A group of happy grown-ups in their fifties on the same grand staircase, a few of them wearing ladybug wings again.',
    'The child sitting in the grass with a pencil and paper, thinking of an idea, the ladybug lifting off from the pencil’s tip.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Which part of a ladybug costume would {name} like best: big red wings, or wobbly feelers?',
      options: [
        {
          icon: '🐞',
          label: 'Big red wings',
          line: 'Big red wings for {name}! Flap, flap! The class would like them, too.',
        },
        {
          icon: '📡',
          label: 'Wobbly feelers',
          line: 'Wobbly feelers for {name}! Boing, boing! The class would like them, too.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'If {name} wanted to ask for something for the whole town, what would it be: more trees, or a new playground?',
      options: [
        {
          icon: '🌳',
          label: 'More trees',
          line: 'More trees! The birds would thank {name}, and so would the bugs.',
        },
        {
          icon: '🛝',
          label: 'A new playground',
          line: 'A new playground! {name} could ask the town for that, just like the class did.',
        },
      ],
    },
  ],
} satisfies StarterStory;
