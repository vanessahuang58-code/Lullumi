import type { PageTexts, StarterStory } from '../types';

// How a court works, told as a small case between two neighbors in which the
// child is a witness. The case is made up; what each person in court does is
// real, and is described as it works in the United States.
//
// Facts checked against: Arizona Judicial Branch, "The Players in a Trial
// Courtroom" (judge, jury, attorneys, witnesses, court reporter, bailiff;
// juries of six to twelve).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Oh no! Purple paint on the white van!',
  '“You did it!” “No, I did not!”',
  '{name} saw something.',
  'They go to court. A judge can help.',
  'The judge wears a black robe. Everybody stands up.',
  'The jury will listen and choose.',
  'Two helpers. One for each side.',
  'Mrs. Okafor talks first. Shh! Listen.',
  'Mr. Dill talks next. Shh! Listen.',
  'Now {name} must tell the truth.',
  '“The lid was off. The wind blew. SPLASH!”',
  '“Be fair,” says the judge.',
  'The jury talks and talks.',
  '“Mr. Dill must help clean the van.”',
  '“I’m sorry,” says Mr. Dill.',
  'Purple ice cream for everybody!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mrs. Okafor sells ice cream from a clean white van. But today, there is purple paint all over it! Next door, Mr. Dill is painting his fence. His paint is purple, too.',
  '“You spilled paint on my van!” says Mrs. Okafor. “I did not!” says Mr. Dill. “The wind did it!” They both get louder and louder. They used to be friends. Now they are both very cross.',
  '{name} lives across the street. {name} was looking out of the window this morning, and saw the paint fall. {name} is the only one who saw it happen.',
  'When people can’t agree, they can go to court. A court is a place where people fix big problems by talking, not by shouting. Everybody gets a turn to speak.',
  'In the court, a woman in a long black robe sits up high. She is the judge. She makes sure that everybody follows the rules and is treated fairly. Everybody stands up when she comes in.',
  'Some people sit together in two rows. They are the jury. They don’t know Mrs. Okafor or Mr. Dill, so they won’t pick a friend. They will listen to everything, and then decide who is right.',
  'Mrs. Okafor has a helper, and Mr. Dill has a helper, too. The helpers are called lawyers. A lawyer knows the laws, and helps you tell your side of the story.',
  'Mrs. Okafor goes first. She shows a photo of her van with purple paint all over it. “I couldn’t sell any ice cream,” she says. The photo helps to show what is true. That is called evidence.',
  'Now it is Mr. Dill’s turn. “It was so windy!” he says. He shows a page from the newspaper. It says, “Big wind today.” That is evidence, too. Hmm! Now who is right?',
  'Then the judge calls {name}. A person who saw what happened is called a witness. {name} sits in a special chair and makes a promise: “I will tell the truth.”',
  '“The paint can was on the fence,” says {name}. “The lid was off. Then the wind came and pushed it. Splash! It fell on the van.” “Who took off the lid?” asks a lawyer. “I didn’t see that,” says {name}. That’s the truth, too.',
  '“It was me,” says Mr. Dill in a small voice. “I forgot to put the lid back on.” The judge turns to the jury. “Think about what you saw and heard today,” she says. “And be fair to both of them.”',
  'The jury goes into a quiet room to talk. “It was the wind!” says one. “But he left the lid off,” says another. They listen to each other until they agree.',
  'The jury comes back. “Mr. Dill didn’t mean to do it,” they say. “But he should have closed the can. So he must pay to clean the van.” What the jury decides is called a verdict.',
  '“That’s fair,” says Mr. Dill. “I’m sorry about your van.” “I’m sorry I shouted at you,” says Mrs. Okafor. They shake hands. The judge smiles a little.',
  'Splish, splash! Mr. Dill and {name} wash the van. It’s white again, but Mrs. Okafor keeps one purple stripe. She likes it! Then they all have purple ice cream. And the paint? The lid is ON.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Plum Street, everybody knows Mrs. Okafor’s ice cream van. It’s as white as vanilla. But on Monday morning, a big purple splash runs all the way down one side! Next door stands Mr. Dill, painting his fence. It’s purple. So are his shoes.',
  '“You splashed my van!” says Mrs. Okafor. “I did no such thing,” says Mr. Dill. “The wind did it.” “The wind doesn’t own a paintbrush!” They used to have tea together every Sunday. Now they won’t even look at each other.',
  'Across the street, {name} has a problem. {name} was eating toast at the window that morning, and saw exactly what happened. Nobody else did. “I think I should tell somebody,” says {name}.',
  'Mrs. Okafor and Mr. Dill can’t agree, so they go to court. A court is a place where people can solve a problem without shouting or fighting. They tell what happened, and somebody fair decides what to do.',
  '“All rise!” That means everybody has to stand up. In comes the judge, in a long black robe. She sits up high, where she can see everyone. The judge doesn’t take sides. Her job is to make sure that everybody follows the rules.',
  'Beside her sit six people called the jury. One is a bus driver, and one plays the tuba. They’ve never met Mrs. Okafor or Mr. Dill, and that’s the point. They’ll listen to both sides before they make up their minds.',
  'Each neighbor has a lawyer. Lawyers know the law very well, and they help people tell their side of the story. Mrs. Okafor’s lawyer has a big folder. Mr. Dill’s lawyer has a small folder and a purple tie.',
  'Mrs. Okafor’s side goes first. Her lawyer holds up a photo of the van, with paint dripping down the picture of the strawberry cone. Things that help to show what’s true are called evidence. The jury leans in to look.',
  'Then it’s Mr. Dill’s turn, and nobody may interrupt him. His lawyer has evidence, too. It’s a weather report. “Very strong wind on Monday,” it says. The tuba player scratches her head. This isn’t as easy as it looked!',
  '“We call {name}!” {name} is a witness, someone who saw what happened. {name} sits in a chair beside the judge and promises to tell the truth. {name}’s tummy is full of butterflies. “Take your time,” says the judge.',
  '“The paint can was on top of the fence,” says {name}. “The lid was off. There was a big gust, and it tipped over. Splash!” “And who took the lid off?” asks a lawyer. {name} thinks. “I don’t know. I didn’t see that part.” “I don’t know” is a very good answer, when it’s true.',
  'It’s so quiet that you can hear the clock. Then Mr. Dill puts up his hand. “It was me,” he says. “I left the lid off when I went in for a sandwich.” The judge nods. “Jury, think only about what you saw and heard in this room,” she says, “and be fair.”',
  'The jury goes into a small room and shuts the door. “The wind did it,” says the bus driver. “But a lid would have stopped it,” says the tuba player. They talk, and they listen, and two of them change their minds. Changing your mind is allowed.',
  'At last, they come back. Their answer is called the verdict. “It was an accident,” they say. “But Mr. Dill should have put the lid on. So Mr. Dill must pay to have the van cleaned.” The judge thanks them, and says that they may all go home.',
  '“Well,” says Mr. Dill, “that’s fair. I’m sorry about your van, Ngozi.” “And I’m sorry I yelled about your paintbrush,” says Mrs. Okafor. Now that everybody has listened, they don’t feel so cross. “Tea on Sunday?” “Tea on Sunday.”',
  'Mr. Dill scrubs the van until it shines. {name} helps with a sponge. “Stop!” calls Mrs. Okafor. “Leave me one purple stripe. It suits me.” Then she hands out blueberry ice cream, the purplest kind there is. And the paint can? This time, the lid is on tight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Plum Street, everybody knows Mrs. Okafor’s ice cream van. It’s as white as vanilla, with a strawberry cone painted on the side. But on Monday morning, a great purple splash runs all the way down it, from the roof to the wheels. Next door stands Mr. Dill, painting his fence. The fence is purple. So are his shoes.',
  '“You splashed my van!” says Mrs. Okafor. “I did no such thing,” says Mr. Dill. “It was the wind.” “The wind doesn’t own a paintbrush!” “Well, the wind doesn’t park so close to my fence!” They used to have tea together every Sunday. Now they’re both looking hard in different directions.',
  'Across the street, {name} puts down a piece of toast. {name} was at the window that morning and saw exactly what happened. Nobody else did. It would be easier to say nothing. But two people are angry, and {name} knows something that could help. “I think I should tell somebody,” says {name}.',
  'Mrs. Okafor and Mr. Dill have tried to work it out, and they can’t. So they go to court. A court is a place where people can settle a problem with words, when nothing else has worked. Each side tells its story. Then somebody who isn’t on either side decides what’s fair.',
  '“All rise!” calls a man in a uniform, and everybody stands. He’s the bailiff, who keeps the courtroom calm and safe. In comes the judge in a long black robe, and she sits up high, where she can see everybody. A judge knows the law and doesn’t take sides. She makes sure that both neighbors get the same chance.',
  'Beside her sit six people called the jury. They’re ordinary people from around the town. One drives a bus, one fixes teeth and one plays the tuba. Nobody on the jury knows Mrs. Okafor or Mr. Dill, and that’s on purpose. It’s hard to be fair when one of them is your friend.',
  'Each neighbor has a lawyer. Lawyers have studied the law for years, and they help people tell their side clearly. Mrs. Okafor’s lawyer has a very big folder. Mr. Dill’s lawyer has a very small folder and a purple tie. In front of them, a woman types every single word that anybody says. Even “um.”',
  'Mrs. Okafor asked for help, so her side goes first. Her lawyer holds up a photo of the van, with purple dripping down the strawberry cone. “She couldn’t sell ice cream for four days,” he says. A photo like this is evidence. Evidence is anything that helps to show what really happened.',
  'Then it’s Mr. Dill’s turn, and nobody may interrupt, not even with a sigh. His lawyer has evidence, too. It’s a weather report. “Monday: very strong wind,” she reads. “A paint can weighs about as much as a cat. This wind blew over trash cans!” The tuba player scratches her head. It looked so easy a minute ago.',
  '“We call {name}!” A person who saw or heard something important is called a witness. {name} walks to the chair beside the judge, raises one hand, and promises to tell the truth. All the faces turn. {name}’s tummy is full of butterflies. “Take your time,” says the judge kindly. “Just tell us what you saw.”',
  '“The paint can was on top of the fence,” says {name}. “The lid was off. Then came a big gust, and it tipped over. Splash!” “And who took the lid off?” asks the lawyer. {name} could guess. But a guess isn’t the same as seeing. “I don’t know,” says {name}. “I didn’t see that part.” The judge writes it down, and she looks pleased.',
  'It’s so quiet that you can hear the clock. Then, slowly, Mr. Dill puts up a hand. “It was me,” he says. “I went inside for a sandwich, and I didn’t put the lid back.” The judge nods. She turns to the jury. “You must decide,” she says. “Use only what you saw and heard in this room. Leave out what you guess, and who you like best.”',
  'The jury goes into a little room and shuts the door. “The wind did it,” says the bus driver. “But a lid would have stopped it,” says the tuba player. The dentist wants to see the photo again. They talk, and they listen, and two of them change their minds. That isn’t being silly. That’s what listening is for.',
  'After an hour, there’s a knock, and the jury comes back. What they’ve decided is called the verdict. “It was an accident,” they say. “Mr. Dill didn’t want this to happen. But an open can on a windy day isn’t careful. So he must pay to have the van cleaned.” The judge thanks them all for their work.',
  '“Well,” says Mr. Dill, turning as pink as he is purple, “that’s fair. I’m sorry about your van, Ngozi.” “And I’m sorry I shouted about your paintbrush,” says Mrs. Okafor. It’s easier to say, now that somebody has really listened to them both. “Tea on Sunday?” asks Mr. Dill. “Tea on Sunday,” says Mrs. Okafor.',
  'Mr. Dill scrubs the van until it shines, and {name} helps with a sponge as big as a loaf of bread. “Stop!” calls Mrs. Okafor. “Leave me one purple stripe. I’ve decided that it suits me.” Then she hands out blueberry ice cream, which is the purplest kind there is. And the paint can? The lid is on. Mr. Dill has checked it four times.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Plum Street, everybody knows Mrs. Okafor’s ice cream van. It’s as white as vanilla, with a strawberry cone painted on the side and a bell that plays half a song. But on Monday morning, an enormous purple splash runs all the way down it, from the roof to the wheels. Next door stands Mr. Dill, painting his fence. The fence is purple. So is the brush, and so are his shoes. It doesn’t look good for Mr. Dill.',
  '“You splashed my van!” says Mrs. Okafor. “I did no such thing,” says Mr. Dill. “It was the wind.” “The wind doesn’t own a paintbrush!” “Well, the wind didn’t park right up against my fence!” Doors slam on both sides. These two have had tea together every Sunday for eleven years. Now they’re standing back to back, with their arms folded, glaring at nothing.',
  'Across the street, {name} puts down a piece of toast. {name} was at the window that morning and saw exactly what happened, and nobody else did. It would be so much easier to say nothing at all. But two people are angry, and {name} knows something that could help them both. That’s a heavy thing to carry around. “I think,” says {name}, “that I should tell somebody.”',
  'The two neighbors try to work it out by themselves, and it goes badly. So they do what people can do when nothing else has worked: they go to court. A court is a place where a disagreement is settled with words instead of with shouting. Each side tells its story and shows its proof. Then somebody who isn’t on either side decides what would be fair. It isn’t about who’s loudest.',
  '“All rise!” calls a man in a uniform, and everybody stands up. He’s the bailiff, who keeps the courtroom calm and safe. In comes the judge in a long black robe, and she sits down behind a high wooden desk. A judge knows the law and doesn’t take sides. She makes sure that both neighbors get exactly the same chance to be heard. “Good morning,” she says. “Let’s find out about this van.”',
  'On one side sit six people called the jury. They haven’t studied law. They’re ordinary people from around the town: one drives a bus, one fixes teeth and one plays the tuba. Each of them got a letter that said, “It’s your turn to help.” Nobody on the jury has met Mrs. Okafor or Mr. Dill, and that’s on purpose. It’s hard to be fair when one of them is your best friend, or owes you money.',
  'Each neighbor has a lawyer. Lawyers study the law for years, and it’s their job to help one person tell their side as well as it can be told. Mrs. Okafor’s lawyer has a very thick folder. Mr. Dill’s lawyer has a very thin folder and a purple tie. In front of them all sits the court reporter, who types every single word that anybody says, so that nobody can argue about it later. She even types “um.”',
  'Mrs. Okafor is the one who asked the court for help, so her side goes first. Her lawyer holds up a big photo of the van, with purple dripping down the strawberry cone. “She couldn’t sell ice cream for four whole days,” he says, “and it was sunny.” The jury gasps. A photo like this is evidence. Evidence is anything that helps to show what really happened: a picture, a letter, a footprint, or what somebody saw.',
  'Then it’s Mr. Dill’s turn, and nobody may interrupt him, not even with a loud sigh. His lawyer has evidence, too. It’s a weather report. “Monday: very strong wind,” she reads. “This wind knocked over eleven trash cans. My client didn’t throw any paint. He didn’t even see it fall.” The tuba player scratches her head. A minute ago, she was completely sure. That’s why a jury must always wait for the second story.',
  '“We call {name}!” Someone who saw or heard something important is called a witness. {name} walks past all those faces to the chair beside the judge, raises one hand, and promises to tell the truth. That promise is so serious that breaking it is against the law. {name}’s tummy is full of butterflies. “Take your time,” says the judge kindly. “You don’t have to be clever. Just tell us what you saw.”',
  '“The paint can was on top of the fence,” says {name}. “The lid was off. Then there was a big gust, and it tipped over. Splash!” “And who took the lid off?” asks the lawyer, leaning in. {name} has a pretty good guess. But a guess isn’t the same as seeing. “I don’t know,” says {name}. “I didn’t see that part.” It’s one of the best answers a witness can give, when it’s true. The judge writes it down.',
  'It’s so quiet that you can hear the clock. Then, very slowly, Mr. Dill puts up a hand. “It was me,” he says. “I went inside for a sandwich, and I didn’t put the lid back on. I knew it was windy, too.” The judge nods. She turns to the jury. “Now it’s up to you,” she says. “Use only what you’ve seen and heard in this room. Leave out what you’re guessing, and leave out who you like best.”',
  'The jury goes into a little room and shuts the door. “The wind did it, plain and simple,” says the bus driver. “But a lid would have stopped the wind,” says the tuba player. The dentist asks to see the photo again. They talk for an hour. They listen, too, and two of them change their minds. That isn’t weak, and it isn’t silly. It’s exactly what the listening is for.',
  'There’s a knock on the door, and the jury files back in. What they’ve decided is called the verdict. “It was an accident,” they say. “Mr. Dill didn’t want this to happen. But leaving an open can on a fence on a windy day isn’t careful enough. So he must pay to have the van cleaned.” If either neighbor thinks the court made a mistake, they can ask a higher court to check. That’s called an appeal.',
  'Nobody wants to appeal. “Well,” says Mr. Dill, turning as pink as he is purple, “that’s fair. I’m sorry about your van, Ngozi. I should have said so on Monday.” “And I’m sorry I shouted about your paintbrush,” says Mrs. Okafor. It’s easier to say, now that somebody has really listened to each of them, all the way to the end. “Tea on Sunday?” asks Mr. Dill. “Tea on Sunday,” says Mrs. Okafor. “Bring the good cookies.”',
  'Mr. Dill scrubs the van until it shines, and {name} helps with a sponge as big as a loaf of bread. “Stop!” calls Mrs. Okafor, just before the last bit. “Leave me one purple stripe. I’ve decided that it suits me.” Then she rings the bell and hands out blueberry ice cream, which is the purplest kind there is. And the paint can? The lid is on. Mr. Dill has checked it four times, and he’s put a brick on top. Case closed.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Plum Street, everybody knows Mrs. Okafor’s ice cream van. It’s as white as vanilla, with a strawberry cone painted on the side and a bell that plays exactly half a song. But on Monday morning, an enormous purple splash runs all the way down it, from the roof to the wheels. Next door stands Mr. Dill, painting his fence. The fence is purple. So is the brush, so are his shoes, and so, for some reason, is his left ear. It doesn’t look good for Mr. Dill.',
  '“You splashed my van!” says Mrs. Okafor. “I did no such thing,” says Mr. Dill. “It was the wind.” “The wind doesn’t own a paintbrush!” “Well, the wind didn’t park right up against my fence!” Doors slam on both sides of the hedge. These two have had tea together every single Sunday for eleven years, and they know each other’s cats by name. Now they’re standing back to back with their arms folded, glaring at nothing, and each of them is absolutely certain of being right.',
  'Across the street, {name} puts down a piece of toast. {name} was at the window that morning and saw exactly what happened, and nobody else did. It would be so much easier to say nothing at all, and finish the toast. But two people are angry, and {name} knows something that could help them both. A secret like that gets heavier the longer you carry it around. “I think,” says {name}, “that I should tell somebody.”',
  'The two neighbors try to work it out by themselves, and it goes badly. So they do what people are able to do when nothing else has worked: they go to court. A court is a place where a disagreement is settled with words instead of with shouting or shoving. Each side tells its story and shows its proof. Then somebody who isn’t on either side decides what would be fair. It isn’t about who’s loudest, or richest, or best at slamming doors.',
  '“All rise!” calls a man in a uniform, and everybody stands up. He’s the bailiff, who keeps the courtroom calm and safe. In comes the judge in a long black robe, and she sits down behind a high wooden desk called the bench. A judge knows the law and doesn’t take sides, even if one side is much more charming. She makes sure that both neighbors get exactly the same chance to be heard. “Good morning,” she says, and looks over her glasses. “Now, let’s find out about this van.”',
  'On one side sit six people called the jury. Some juries have twelve. They haven’t studied law, and they aren’t paid much for this. They’re ordinary citizens from around the town: one drives a bus, one fixes teeth and one plays the tuba. Each of them got a letter that said, more or less, “It’s your turn to help.” Nobody on the jury has ever met Mrs. Okafor or Mr. Dill, and that’s on purpose. It’s hard to be fair when one of them is your best friend, or still has your ladder.',
  'Each neighbor has a lawyer. Lawyers study the law for years, and it’s their job to help one person tell their side of the story as well as it can possibly be told. Mrs. Okafor’s lawyer has a very thick folder. Mr. Dill’s lawyer has a very thin folder and a purple tie, which may have been a mistake. In front of them all sits the court reporter, who types every single word that anybody says, so that nobody can argue about it later. She even types “um.” There are a surprising number of those.',
  'Mrs. Okafor is the one who asked the court for help, so her side goes first, and it’s up to her side to prove what it says. Her lawyer holds up a big photo of the van, with purple dripping sadly down the strawberry cone. “My client couldn’t sell ice cream for four whole days,” he says, “and all four were sunny.” The jury gasps. A photo like this is called evidence. Evidence is anything that helps to show what really happened: a picture, a letter, a footprint, or the words of somebody who was there.',
  'Then it’s Mr. Dill’s turn, and nobody may interrupt him, not even with a loud sigh. His lawyer has evidence as well. It’s a weather report. “Monday: very strong wind,” she reads aloud. “This wind knocked over eleven trash cans and a garden gnome. My client didn’t throw any paint. He didn’t even see it fall.” The tuba player scratches her head. A minute ago, she was completely sure who was right, and now she isn’t. That’s exactly why a jury must always wait for the second story before it believes the first.',
  '“We call {name}!” Someone who saw or heard something important is called a witness. {name} walks past all those faces to the chair beside the judge, raises one hand, and promises to tell the truth. It’s such a serious promise that breaking it on purpose is against the law, because a court can’t be fair if people make things up. {name}’s tummy is full of butterflies, and several of them are wearing boots. “Take your time,” says the judge kindly. “You don’t have to be clever. You don’t have to help anybody win. Just tell us what you saw.”',
  '“The paint can was on top of the fence,” says {name}. “The lid was off. Then there was a big gust, and it tipped over. Splash!” “And who took the lid off?” asks the lawyer, leaning in. {name} has a pretty good guess. Everybody in the room has a pretty good guess. But guessing isn’t the same as seeing. “I don’t know,” says {name}. “I didn’t see that part.” It sounds like a small answer, but it’s one of the best that a witness can give, when it’s true. The judge writes it down, and underlines it.',
  'It’s so quiet that you can hear the clock. Then, very slowly, Mr. Dill puts up a purple hand. “It was me,” he says. “I went inside for a sandwich, and I didn’t put the lid back on. I knew it was windy, too.” The judge nods, and turns to the jury. “Now it’s up to you,” she says. “Use only what you’ve seen and heard in this room. Leave out what you’re guessing, and leave out who you like best. Ask yourselves whose side the evidence is on.” Then she sends them away to think.',
  'The jury goes into a little room and shuts the door. What they say in there is private. But I can tell you that the bus driver says, “The wind did it, plain and simple,” and the tuba player says, “But a lid would have stopped the wind.” The dentist asks to see the photo again. They talk for an hour. They listen, too, and two of them change their minds. That isn’t weak, and it isn’t silly. When you learn something new, changing your mind is exactly what it’s for.',
  'There’s a knock on the door, and the jury files back in. What they’ve decided is called the verdict. “It was an accident,” they say. “Mr. Dill didn’t want this to happen. But leaving an open can on a fence on a windy day isn’t careful enough. So he must pay to have the van cleaned.” Nobody goes to jail over a paint can. Other courts are for that sort of thing, when someone may have broken the law, and there, a person counts as innocent until it’s proven that they did it. And if either neighbor thinks this court made a mistake, a higher court can check. That’s called an appeal.',
  'Nobody wants to appeal. “Well,” says Mr. Dill, turning as pink as he is purple, “that’s fair. I’m sorry about your van, Ngozi. I should have said so on Monday, and saved us both the parking.” “And I’m sorry I shouted about your paintbrush,” says Mrs. Okafor. “I like your paintbrush.” It’s easier to say these things, now that somebody has really listened to each of them, all the way to the end. “Tea on Sunday?” asks Mr. Dill. “Tea on Sunday,” says Mrs. Okafor. “And bring the good cookies, not the ones you give to visitors.”',
  'Mr. Dill scrubs the van until it shines, and {name} helps with a sponge as big as a loaf of bread. “Stop!” calls Mrs. Okafor, just before the very last bit. “Leave me one purple stripe. I’ve looked at the evidence, and I’ve decided that it suits me.” Then she rings the bell, which plays its half of a song, and hands out blueberry ice cream, the purplest kind there is. The judge has two scoops. And the paint can? The lid is on. Mr. Dill has checked it four times, put a brick on top, and written “WINDY?” on it in large letters. Case closed.',
];

export default {
  id: 'case-of-the-purple-van',
  title: 'The Case of the Purple Van',
  mood: 'daytime',
  genre: 'howWorldWorks',
  voice: 'case-file',
  touches: ['big-little-moments', 'talks-to-reader'],
  blurb:
    'There’s purple paint all over Mrs. Okafor’s ice cream van, and Mr. Dill next door says that the wind did it. Only {name} saw what happened, so {name} is going to court to tell the truth.',
  lesson:
    'True facts: what a court is for, and what the judge, the jury, the lawyers and a witness each do. “I don’t know” is a good answer when it’s true, and it’s fair to hear both sides.',
  artStyle:
    'Clean European comic look: even black outlines, flat clear colors, lots of tiny details to find and expressive faces, with big full-page pictures rather than panels. Purple is saved for the paint, so the eye can follow it through the book: the splash, the shoes, the tie, the last stripe, the ice cream. Sunny pale blue and cream street, warm wood brown in the courtroom. Mrs. Okafor is a tall Nigerian woman in an apron and a bright head wrap; Mr. Dill is short and round with a white mustache.',
  scenes: [
    'A sunny street: a white ice cream van with a huge purple splash down its side; Mrs. Okafor shocked with her hands on her cheeks; Mr. Dill next door beside a half-painted purple fence, brush in hand.',
    'Mrs. Okafor and Mr. Dill standing back to back with folded arms on either side of the fence, both frowning; two cats looking at each other.',
    'The child at a window across the street with a piece of toast, eyes wide; a purple drip still falling from the fence below.',
    'The outside of a stone courthouse with columns and wide steps; Mrs. Okafor and Mr. Dill walking up on opposite sides, the child between them.',
    'A warm wooden courtroom: everybody standing as the judge, a woman with glasses and a black robe, takes her high seat; a bailiff by the door.',
    'Two rows of six very different jurors, one holding a bus driver’s cap, one a dentist’s mirror, one with a tuba case between her knees.',
    'Two lawyers at two tables, one with a very thick folder and one with a very thin folder and a purple tie; a court reporter typing in front.',
    'A lawyer holding up a big photo of the splashed van; Mrs. Okafor nodding; the jury leaning forward to look.',
    'The other lawyer holding up a weather report with a big swirly wind drawn on it; Mr. Dill nodding hard; the tuba player scratching her head.',
    'The child sitting in the big witness chair beside the judge with one hand raised, feet not reaching the floor; the judge smiling kindly.',
    'A picture of the child’s memory in a big thought cloud: a paint can with no lid on top of a fence, a gust of wind, and purple flying toward the van.',
    'Mr. Dill at his table slowly raising a purple hand, looking sorry; everybody turning to look; a big clock on the wall.',
    'The six jurors around a small table with the photo and the weather report in the middle, talking and listening; one changing her mind with a finger in the air.',
    'The jurors standing in a row while one reads from a sheet of paper; the judge, both neighbors and the child listening.',
    'Mrs. Okafor and Mr. Dill shaking hands in the middle of the courtroom, both a little shy, the child beaming.',
    'The street again: the van shining white with one neat purple stripe, Mr. Dill with a bucket, the child with a giant sponge and a purple ice cream; the paint can with a brick on its lid.',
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
      ask: 'How can {name} remember what happened: draw a picture, or tell it to a teddy bear?',
      options: [
        {
          icon: '✏️',
          label: 'Draw a picture',
          line: '{name} draws the fence, the paint and the van, so nothing gets forgotten.',
        },
        {
          icon: '🧸',
          label: 'Tell a teddy bear',
          line: '{name} tells it all to a teddy bear, twice, so nothing gets forgotten.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'It’s Saturday, and time to wash the van! What should {name} bring: bubbles, or a radio with music?',
      options: [
        {
          icon: '🫧',
          label: 'Lots of bubbles',
          line: '{name} makes a bucket of bubbles so big that they float down the street.',
        },
        {
          icon: '📻',
          label: 'A radio with music',
          line: '{name} brings a radio, and everybody scrubs in time to the music.',
        },
      ],
    },
  ],
} satisfies StarterStory;
