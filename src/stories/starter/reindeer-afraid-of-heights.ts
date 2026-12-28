import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Up they fly! Not Juniper.',
  '“Hello, bus! Hello, dog!”',
  '“Just look up!” “No, thanks.”',
  'Fog! Up... and BUMP.',
  '{name} knows! The BUS!',
  '“Fare, please!” “Um.”',
  'Ding! Ding! Santa loves it.',
  'Squeak! Woof! This way.',
  'A door! Wipe, wipe, wipe.',
  'A boat! Wibble. Wobble. Ooh.',
  'Up, up? Not Juniper. “I’ll wait.”',
  'A little house. “You missed one.”',
  'A note. “We’re behind the tree.”',
  'Sleepy bus. Shhh.',
  '“Teach us the BUS!”',
  'Up, a sleigh. Down, a bus! Ding!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'At the North Pole, reindeer fly. Whoosh! They go right over the stable. But Juniper doesn’t fly. It’s much too high. “No, thank you,” says Juniper. “I’ll take the bus.” {name} waits at the bus stop with her.',
  'Juniper knows every street in town. She knows the squeaky gate. She knows the driver, Dot. She knows a dog called Gerald. “Evening, Gerald,” she says. “Woof,” says Gerald.',
  '“Don’t you want to fly?” say the others. “You can see everything from up there!” “You can see roofs,” says Juniper. “I like doors.”',
  'It’s Christmas Eve! But there’s fog. It’s as thick as porridge. Up goes the sleigh. Down comes the sleigh. BUMP! “I can’t see one single chimney,” says Santa, out of a snowdrift.',
  'What now? Everybody looks at the sack. It’s as big as a shed. Nobody says anything. Then Juniper puts up a hoof. “The Number 12 is running,” she says. {name} has a ticket.',
  'The bus comes. “Fare, please,” says Dot. Santa looks in his pockets. He’s got a sugar mouse, some string and a very long list. He hasn’t got any money. {name} pays for him. “And one for the sack,” says Dot.',
  'Santa has never been on a bus. It’s warm! There’s a bell! He presses it. Ding! He presses it again. Ding! “That means STOP,” says {name}. “I know,” says Santa. Ding!',
  'They get off in the fog. {name} can’t see a thing. But Juniper counts. “Eleven steps. A squeaky gate.” SQUEAK! “And Gerald.” “Woof!” says Gerald. “Here we are,” says Juniper. “Number five.”',
  '“Where’s the chimney?” says Santa. “You could use the DOOR,” says {name}. Santa has a magic key, and he’s never even tried it. Click! He wipes his feet. He wipes them again. “What a good idea a door is,” he says.',
  'Next, they take the ferry to the island. The other reindeer come to help. But the boat goes up and down. The reindeer go green. “Don’t look down,” says Juniper, kindly. “Look along.”',
  'The last building is very, very tall. It has a glass elevator. Juniper looks up, and up. Her knees go funny. “I’ll wait here,” she says. “That’s okay,” says {name}. So Juniper calls out the doors from the bottom, and {name} and Santa go up.',
  'The sack is nearly empty. “All done!” says Santa. “No,” says Juniper. She walks to the end of Quarry Lane. There’s a big, dark tree. And behind the tree, there’s a little house. “You missed this one,” she says. “You always miss this one.”',
  'There’s a note on the door. {name} reads it out. “Dear Santa, we’re behind the big tree. Love, Posy. I’m four now.” Santa takes off his hat. He’s very quiet. Then he gets out four presents. That’s one for each Christmas.',
  'They ride home on the first bus. The sun comes up, and the fog goes away. Santa is asleep on Juniper. The mouse is asleep on Santa. {name} is asleep under the scarf. Dot drives very, very gently.',
  '“Don’t you wish that you could fly?” ask the others. “Then who’d have found Posy?” says Juniper. They think about that. Then one of them says, “Could you teach us the bus?” So she does. First, you wait in a line. They’re terrible at it.',
  'Now it’s Christmas Eve again, and there’s no fog at all. Up in the sky goes the sleigh. And down below goes the Number 12, covered in tinsel. Juniper’s on it, and {name}, and a big sack. So who’s that by the window? Ding! It’s Santa. Ding! Ding!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the North Pole, all of the reindeer fly. Whoosh! They go right over the stable roof. All but one. Juniper doesn’t like high places, not a bit. “No, thank you,” she says. “I’ll take the bus.” So {name} waits at the bus stop with her.',
  'When you take the bus, you get to know things. Juniper knows every street in town. She knows which gate squeaks, and who makes the best soup. She knows the driver, Dot, and a dog called Gerald. “Evening, Gerald,” she says. “Woof,” says Gerald.',
  '“It’s easy!” say the others. “Don’t look down! Look up!” Juniper thinks about it. “I don’t want to look down,” she says, “and I don’t want to look up. I like to look ALONG.”',
  'Then it’s Christmas Eve, and the fog comes down. It’s as thick as cold porridge. Up goes the sleigh. There’s a bit of a silence. Down comes the sleigh. BUMP! “I can’t see one single chimney,” says Santa, from inside a snowdrift. “I found the clock tower. With my ear.”',
  'Nobody knows what to do. They sit in the snow, and look at the sack. It’s as big as a shed. “Somebody would have to know the way with their eyes shut,” says Santa. There’s a cough. It’s Juniper. “Well,” she says, “the Number 12 is running.”',
  'Up comes the bus, with its lamps lit. “Fare, please,” says Dot. Santa pats his pockets. He finds a sugar mouse, and some string, and a list with nine million names on it. He’s never needed money before. {name} pays for him. “And a child’s ticket for the sack,” says Dot.',
  'Santa has never been on a bus before. It’s warm. It’s got other people in it! And there’s a bell. He presses it. Ding! He presses it again. Ding! “That means that you want to get off,” says {name}. “I don’t,” says Santa. “I LOVE it here.” Ding!',
  'They get off, and the fog is so thick that {name} can’t see Santa. He’s holding {name}’s hand. But Juniper shuts her eyes, and counts. “Eleven steps. Then there’s a squeaky gate.” SQUEAK! “And then there’s Gerald.” “Woof!” “Number five,” says Juniper. “Twins. Mind the wobbly step.”',
  '“Now, where’s the chimney?” says Santa. “I think that you could use the door,” says {name}. Santa has a magic key, for emergencies. He’s had it for four hundred years. Click! He wipes his feet very carefully. “A DOOR,” he whispers. “You don’t even get dirty!”',
  'For the island, you need the ferry. The other reindeer come along to help carry. But the boat goes up, and the boat goes down, and the reindeer all go green. They’ve flown through storms. It turns out that they can’t do boats. “Just don’t look down,” says Juniper, kindly. “Try looking along.”',
  'Then there’s the apartment building. It has twenty-two floors, and a glass elevator. Juniper looks up, and up, and her knees go backward. “I’ll wait here,” she says. “That’s okay,” says {name}, and it is. {name} and Santa ride up. Juniper stays at the bottom, and calls out the doors. “Four has moved! Try nine! Nine has a cat!”',
  'The sack is nearly empty. “That’s everybody!” says Santa, and he looks for the bell. “No,” says Juniper. “It isn’t.” She leads them to the end of Quarry Lane, where there’s one huge, dark tree. Behind it, there’s a very small house. “You missed this one,” says Juniper. “You always miss this one.”',
  'There’s a note pinned to the door. {name} holds up the lamp, and reads it. “Dear Santa, we’re still behind the big tree. Love, Posy. P.S. I’m four now.” Santa takes his hat off. He doesn’t say a word. He goes back to the sack, and he gets out four presents. There’s one for each Christmas.',
  'They go home on the first bus of the morning. The fog is lifting, and it’s pink. Santa has gone to sleep on Juniper’s shoulder. The mouse is asleep in his hat. {name} is warm under the end of the green scarf. Dot goes slowly over the bumps.',
  'Back at the stable, one of the reindeer says, “Don’t you EVER wish that you could fly?” “If I’d been flying,” says Juniper, “who’d have found Posy?” They all think about that. Then somebody says, in a small voice, “Could you teach us the bus?” So Juniper does. Lesson one is waiting in a line. They’re terrible at it.',
  'The next Christmas Eve, there’s no fog at all. The stars are out, and the sleigh goes over the roofs. And down below goes the Number 12, covered in tinsel, to all of the houses that you can’t see from the sky. Juniper’s on it, and so is {name}. And so is somebody big, by the window. Ding! “He could have gone in the sleigh,” says Dot. Ding! Ding!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the North Pole, all of the reindeer can fly. Whoosh! They go right over the stable roof, and they never even bump the chimney. All but one. Juniper doesn’t like high places. They make her knees go backward. “No, thank you,” she says, very politely, whenever anybody asks. “I’ll take the bus.” So {name} waits at the bus stop with her.',
  'When you go by bus, you get to know things. Juniper knows every street in town, and where they all go. She knows which gate squeaks, and which step is wobbly, and who makes the best soup. She knows Dot, who drives. She knows a dog called Gerald. “Evening, Gerald,” she says. “Woof,” says Gerald, who’s always pleased to be asked.',
  '“It’s EASY,” say the others. “Just don’t look down! Look up!” They mean it kindly. Juniper thinks about it. “I don’t want to look down,” she says, “and I don’t much want to look up. I like to look ALONG.” They’re not sure what to say to that. “Poor Juniper,” they whisper, and off they go.',
  'Then it’s Christmas Eve, and the fog comes down. It’s as thick as cold porridge. Up goes the sleigh, with all of the bells ringing. There’s a bit of a silence. Then down comes the sleigh. BUMP! There are legs sticking out of a snowdrift, and one of them is wearing a big black boot. “I can’t see one single chimney,” says Santa. “I did find the clock tower. With my ear.”',
  'Nobody knows what to do. They sit in the snow, and look at the sack, which is as big as a shed. “We’d need somebody who knows the way with their eyes shut,” says Santa. “Every street. Every door.” Everybody shakes their heads. Then there’s a small cough. It’s Juniper. “Well,” she says, “the Number 12 is running.” {name} is already holding out a ticket.',
  'Up comes the bus, with its lamps lit, looking very pleased to see them. “Fare, please,” says Dot. Santa pats all of his pockets. He finds a sugar mouse, and some string, and a list with nine million names on it. There’s a line of people behind him, tapping their feet. He’s never had to stand in a line before. {name} pays for him. “And a half for the sack,” says Dot.',
  'Santa has never been on a bus before. It’s always been just him, and a lot of cold wind. The bus is warm. It’s got other people in it! And there’s a bell. He presses it. Ding! He presses it again. Ding! “That means that you want to get off,” says {name}. “Oh, but I don’t,” says Santa. “I LOVE it here.” Ding!',
  'They get off, and the fog is so thick that {name} can’t see Santa, and Santa is quite big. Everybody holds on to the green scarf. Juniper shuts her eyes, and walks, and counts. “Eleven steps. Then there’s a squeaky gate.” SQUEAK! “And then there’s Gerald.” “Woof!” says Gerald. “Evening, Gerald. This is number five. Twins. Mind the wobbly step.”',
  '“Now, where’s the chimney?” says Santa, looking up. “You could always use the door,” says {name}. There’s a pause. Santa does have a magic key, for emergencies. He’s had it for four hundred years, and it still has the label on. Click! The door opens. He wipes his feet, and then he wipes them again. “A DOOR,” he whispers. “You don’t get stuck, or anything.”',
  'For the island, you need the ferry. The other reindeer come along to help carry. The boat goes up, and the boat goes down, and up, and down, and one by one, the reindeer turn green. They’ve flown through storms and over mountains. It turns out that they can’t do boats. “It’s EASY,” says Juniper, and she passes them a bucket. “Just don’t look down. Try looking along.”',
  'Then there’s the apartment building. It has twenty-two floors, and a glass elevator. Juniper looks up, and up, and her knees go backward. If this were another kind of story, she’d get in. “I think that I’ll wait here,” she says. “That’s okay,” says {name}, and it really is. So {name} and Santa ride up, and Juniper stays on the ground, by the speaker, and tells them which doors. “Not four, they’ve moved! Try nine! Nine has a cat!”',
  'The sack is nearly empty. “That’s everybody!” says Santa, and he reaches for the bell. “No,” says Juniper. “It isn’t.” It’s the end of the line, where the bus turns around. She leads them down Quarry Lane, up to one huge, dark tree. Behind it, there’s a very small house, with one light on. “You can’t see it from above,” she says. “You always miss this one.”',
  'There’s a note pinned to the door, and it’s in crayon. {name} holds up the lamp, and reads it. “Dear Santa, it’s all right if you’re busy. We’re still behind the big tree. Love, Posy. P.S. I’m four now.” Santa takes his hat off, and he doesn’t say a word for a long time. Then he goes back to the sack, and gets out four presents. There’s one for each Christmas.',
  'They go home on the first bus of the morning. The fog is lifting at last, all pink and gold. Santa has gone to sleep on Juniper’s shoulder, with his mouth open. The mouse is asleep in his hat. {name} is warm under the end of the green scarf. Nobody presses the bell. Dot goes slowly over the bumps.',
  'Back at the stable, one of the reindeer asks, “Don’t you EVER wish that you could fly?” “If I’d been flying,” says Juniper, “who’d have found Posy?” Nobody has an answer to that. They look at their hooves. Then somebody says, in a small voice, “Could you teach us how to do the bus?” So Juniper does. Lesson one is standing in a line. {name} plays the driver. They’re terrible at it.',
  'The next Christmas Eve, there isn’t any fog. The stars are out, and the sleigh goes over the roofs. And down below goes the Number 12, covered in tinsel, to all of the doors that you can’t see from the sky. There turned out to be quite a few. Juniper’s on it, looking along, and so is {name}. And there’s somebody large in the seat by the window. “He could have gone in the sleigh,” says Dot. “It’s clear as anything up there.” Ding! says the bell. Ding! Ding!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the North Pole, all of the reindeer can fly. Whoosh! They go right over the stable roof, and they hardly ever bump the chimney. All but one. Juniper doesn’t like high places. They make her knees go backward. “No, thank you,” she says, very politely, whenever anybody asks, and people ask a lot. “I’ll take the bus.” So {name} is waiting at the bus stop with her, in the snow. She has a pass, on a string.',
  'When you go by bus, you get to know things. Juniper knows every street in town, and which ones are only pretending to go somewhere. She knows which gate squeaks, and which step is wobbly, and who makes the best soup. She knows Dot, who drives. She knows a dog called Gerald. “Evening, Gerald,” she says. “Woof,” says Gerald. The other reindeer have flown over him a thousand times, and they think that he’s a bush.',
  '“It’s EASY,” say the others. “Just don’t look down! Look up! You can see the whole town from there!” They mean it kindly. “You can see the roofs,” says Juniper. She thinks about it. “I don’t want to look down, and I don’t much want to look up. I like to look ALONG.” They’re not sure what to say to that. “Poor Juniper,” they whisper, and off they go.',
  'Then it’s Christmas Eve, and the fog comes down. It’s as thick as cold porridge, and it’s the same color. Up goes the sleigh, with all of its bells ringing. There’s a bit of a silence. Then down comes the sleigh. BUMP! There are legs sticking out of a snowdrift, and two of them are wearing big black boots. “I can’t see one single chimney,” says Santa. “I did find the clock tower. With my ear.”',
  'Nobody knows what to do. They sit in the snow, and look at the sack, which is as big as a shed. “We’d need somebody who knows the way with their eyes shut,” says Santa. “Every street. Every door.” The reindeer all look at each other. They know every cloud. Then there’s a small cough. It’s Juniper. “Well,” she says, “the Number 12 is running.” {name} is already holding out a ticket.',
  'Up comes the bus, with its lamps lit, looking very pleased to see them. “Fare, please,” says Dot. Santa pats all of his pockets. He finds a sugar mouse, and some string, and a list with nine million names on it. “Do you know who I AM?” he says, but only because he’s hoping that somebody will tell Dot. “You’re holding up my bus,” says Dot. So {name} pays for him. “And a half for the sack,” says Dot.',
  'Santa has never been on a bus before. For four hundred years, it’s been just him, and the backs of some reindeer, and a lot of cold wind. The bus is warm. It’s got other people in it! A baby gives him half a cracker. And there’s a bell. He presses it. Ding! “That means that you want to get off,” says {name}. “Oh, but I don’t,” says Santa. “I LOVE it here.” Ding!',
  'They get off, and the fog is so thick that {name} can’t see Santa, and there’s a lot of Santa to see. Everybody holds on to the green scarf. Juniper shuts her eyes, and walks, and counts under her breath. “Eleven steps. Then there’s a squeaky gate.” SQUEAK! “And then there’s Gerald.” “Woof!” says Gerald. “Evening, Gerald. This is number five. Twins. One of them’s a light sleeper. Mind the wobbly step.”',
  '“Now, where’s the chimney?” says Santa, looking up. “You could always use the door,” says {name}. There’s a long pause. Santa does have a magic key, for emergencies. He’s had it for four hundred years, and it still has the label on. Click! The door opens. He wipes his feet, and then he wipes them again, because he’s always wanted to. “A DOOR,” he whispers. “It’s Santa-shaped! You don’t get stuck, or anything.”',
  'For the island, you need the ferry. The other reindeer come along to help carry. The boat goes up, and the boat goes down, and up, and down, and one by one, the reindeer turn green. They’ve flown through storms, and over mountains. It turns out that they can’t do boats. Juniper is eating a carrot. She could say something. “It isn’t silly,” is what she says. “Everybody’s got a thing. Don’t look down. Try looking along.”',
  'Then there’s the apartment building. It has twenty-two floors, and a glass elevator. Juniper looks up, and up, and her knees go backward. If this were another kind of story, she’d shut her eyes, and get in, and find out that it was fine. “I think that I’ll wait here,” she says. “That’s okay,” says {name}, and it really is. So {name} and Santa ride up, and Juniper stays on the ground, by the speaker, and tells them which doors. “Not four, they’ve moved! Try nine! Nine has a cat!”',
  'The sack is nearly empty. “That’s everybody!” says Santa, and he reaches happily for the bell. “No,” says Juniper. “It isn’t.” It’s the end of the line, where the bus turns around. She leads them down Quarry Lane, up to one huge, dark tree, with its branches right over everything. Behind it, there’s a very small house, with one light on. “You can’t see it from above,” she says. “I go past it every day. You always miss this one.”',
  'There’s a note pinned to the door, and it’s in crayon. {name} holds up the lamp, and reads it. “Dear Santa, it’s all right if you’re busy. We’re still behind the big tree. Love, Posy. P.S. I’m four now.” Santa takes his hat off, and he doesn’t say a word for a long time. “I’ve got a list,” he says. “I check it twice.” Then he goes back to the sack, and gets out four presents. There’s one for each Christmas.',
  'They go home on the first bus of the morning. The fog is lifting at last, all pink and gold, and the streets come back one at a time, just where Juniper said they were. Santa has gone to sleep on her shoulder, with his mouth open. The mouse is asleep in his hat. {name} is warm under the end of the green scarf. Nobody presses the bell. Dot goes slowly over the bumps.',
  'Back at the stable, one of the reindeer asks, “But don’t you EVER wish that you could fly?” “If I’d been flying,” says Juniper, “who’d have found Posy?” Nobody has an answer to that. They look at their hooves. Then somebody says, in a small voice, “Could you teach us how to do the bus?” Nobody says “poor” anything. So Juniper does. Lesson one is standing in a line. {name} plays the driver. They’re terrible at it. They keep going over the top.',
  'The next Christmas Eve, there isn’t any fog. The stars are out, and the sleigh goes over the roofs. And down below goes the Number 12, covered in tinsel, to all of the doors that you can’t see from the sky. There turned out to be quite a few. Juniper has made a list, and she’s checked it once, because she got it right. She’s in the front seat, looking along, and so is {name}. And there’s somebody large by the window. “He could have gone in the sleigh,” says Dot. “It’s clear as anything up there.” Ding! says the bell. Ding! Ding!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the North Pole, all of the reindeer can fly. Whoosh! They go right over the stable roof, and they hardly ever bump the chimney. All but one. Juniper doesn’t like high places. They make her knees go backward. “No, thank you,” she says, very politely, whenever anybody asks, and people do ask, a lot, in the sort of voice that you’d use for somebody with a cold. “I’ll take the bus.” So {name} is waiting at the bus stop with her, in the snow. She has a pass, on a string, and she’s extremely proud of it.',
  'When you go by bus, you get to know things. Juniper knows every street in town, and which ones are only pretending to go somewhere. She knows which gate squeaks, and which step is wobbly, and who’s just had a baby, and who makes the best soup. She knows Dot, who drives. She knows a dog called Gerald. “Evening, Gerald,” she says. “Woof,” says Gerald. The other reindeer have flown over him a thousand times, and they think that he’s a bush.',
  '“It’s EASY,” say the others. “Just don’t look down! Look up! You can see the whole town from there!” They mean it kindly. That’s what makes it so tiring. “You can see the roofs,” says Juniper. She thinks about it. “I don’t want to look down, and I don’t much want to look up. I like to look ALONG.” They’re not sure what to say to that. “Poor Juniper,” they whisper, and off they go, over the top of everything.',
  'Then it’s Christmas Eve, and the fog comes down. It’s as thick as cold porridge, and it’s the same color, and nobody up there can tell which way is up. Up goes the sleigh, with all of its bells ringing. There’s a bit of a silence. Then down comes the sleigh. BUMP! There are legs sticking out of a snowdrift, and two of them are wearing big black boots. “I can’t see one single chimney,” says Santa. “I did find the clock tower. With my ear.”',
  'Nobody knows what to do. They sit in the snow, and look at the sack, which is as big as a shed. “We’d need somebody who knows the way with their eyes shut,” says Santa. “Every street. Every door.” The reindeer all look at each other. They know every cloud, by name. It isn’t the same. Then there’s a small cough, from the back, where nobody has been looking. It’s Juniper. “Well,” she says, “the Number 12 is running.” {name} is already holding out a ticket.',
  'Up comes the bus, with its lamps lit, looking very pleased to see them. “Fare, please,” says Dot. Santa pats all of his pockets. He finds a sugar mouse, and some string, and a list with nine million names on it. “Do you know who I AM?” he says, but only because he’s hoping that somebody will tell Dot. “You’re holding up my bus,” says Dot. There’s a mouse behind him, tapping her foot. So {name} pays for him. “And a half for the sack,” says Dot. “And it can’t have a seat.”',
  'Santa has never been on a bus before. For four hundred years, it’s been just him, and the backs of some reindeer, and a lot of cold wind. The bus is warm. It’s got other people in it, and they’re AWAKE! A baby gives him half a cracker, and it’s the first time that anybody has ever handed him something in person. And there’s a bell. He presses it. Ding! “That means that you want to get off,” says {name}. “Oh, but I don’t,” says Santa. “I LOVE it here.” Ding!',
  'They get off, and the fog is so thick that {name} can’t see Santa, and there’s a lot of Santa to see. Everybody holds on to the green scarf. Juniper shuts her eyes, and walks, and counts under her breath. It’s how she’s always done it, on dark mornings. “Eleven steps. Then there’s a squeaky gate.” SQUEAK! “And then there’s Gerald.” “Woof!” says Gerald. “Evening, Gerald. This is number five. Twins. One of them’s a light sleeper. Mind the wobbly step.” Santa minds it. He looks at Juniper for quite a long time.',
  '“Now, where’s the chimney?” says Santa, looking up. “You could always use the door,” says {name}. There’s a long pause. Santa does have a magic key, for emergencies. He’s had it for four hundred years, and it still has the label on. Click! The door opens. He wipes his feet, and then he wipes them again, because he’s read so many mats, and he’s never once been able to do what they say. “A DOOR,” he whispers. “It’s practically Santa-shaped! You don’t get stuck, or anything.”',
  'For the island, you need the ferry. The other reindeer come along to help carry. The boat goes up, and the boat goes down, and up, and down, and one by one, the reindeer turn a gentle green. They’ve flown through storms, and over mountains. It turns out that they can’t do boats. Juniper is eating a carrot. She could say something. She’s had years to think of what to say. {name} waits for it. “It isn’t silly,” is what she says. “Everybody’s got a thing. Don’t look down. Try looking along.”',
  'Then there’s the apartment building. It has twenty-two floors, and a glass elevator. Juniper looks up, and up, and her knees go backward. If this were another kind of story, she’d shut her eyes, and get in, and find out that it was fine all along. “I think that I’ll wait here,” she says. “That’s okay,” says {name}, and it really is. So {name} and Santa ride up, and Juniper stays on the ground, by the speaker, and tells them which doors. “Not four, they’ve moved! Try nine! Nine has a cat! Fourteen’s on nights, so go in quietly!” There isn’t one that she doesn’t know.',
  'The sack is nearly empty. “That’s everybody!” says Santa, and he reaches happily for the bell. “No,” says Juniper. “It isn’t.” It’s the end of the line, where the bus turns around. She leads them down Quarry Lane, up to one huge, dark tree, with its branches right over everything. Behind it, there’s a very small house, with one light on. “You can’t see it from above,” she says. “There’s only a tree, from above. I go past it every day. You always miss this one.” She isn’t telling him off. She just thinks that he ought to know.',
  'There’s a note pinned to the door, and it’s in crayon. {name} holds up the lamp, and reads it. “Dear Santa, it’s all right if you’re busy. We’re still behind the big tree. Love, Posy. P.S. I’m four now.” Santa takes his hat off, and he doesn’t say a word for a long time. “I’ve got a list,” he says, at last. “I check it twice. And all that time, I was too high up to see.” Then he goes back to the sack, and gets out four presents. There’s one for each Christmas. He writes on the last label himself, and it takes him three goes.',
  'They go home on the first bus of the morning. The fog is lifting at last, all pink and gold, and the streets come back one at a time, just where Juniper said that they were. She’s the only one who’s looking. Santa has gone to sleep on her shoulder, with his mouth open. The mouse is asleep in his hat. {name} is warm under the end of the green scarf. Nobody presses the bell. Dot goes slowly over the bumps, and at the end of Quarry Lane, just for once, she gives one very small toot.',
  'Back at the stable, one of the reindeer asks, “But don’t you EVER wish that you could fly?” “If I’d been flying,” says Juniper, “who’d have found Posy?” Nobody has an answer to that. They look at their hooves. Then somebody says, in a small voice, “Could you teach us how to do the bus?” Nobody says “poor” anything, and nobody ever does again. So Juniper teaches them. Lesson one is standing in a line. {name} plays the driver. They’re terrible at it. They keep going over the top.',
  'The next Christmas Eve, there isn’t any fog. The stars are out, and the sleigh goes over the roofs. And down below goes the Number 12, covered in tinsel, to all of the doors that you can’t see from the sky. There turned out to be quite a few. Juniper has made a list, and she’s only checked it once, because she got it right. She’s in the front seat, looking along, and so is {name}. They go past number five. “Woof!” And there’s somebody large by the window, who’s brought his own ticket this time. “He could have gone in the sleigh,” says Dot. “It’s clear as anything up there.” Ding! says the bell. Ding! Ding!',
];

export default {
  id: 'reindeer-afraid-of-heights',
  title: 'The Reindeer Who Took the Bus',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'For Christmas. Juniper the reindeer won’t fly, thank you. She takes the Number 12. Then a thick fog lands every sleigh on Christmas Eve, and Santa has to stand at a bus stop, with nine million presents and no change.',
  lesson:
    'You don’t have to be brave in the same way as everybody else. What you know by heart might be just what’s needed.',
  artStyle:
    'Cozy, funny Christmas picture-book art in gouache with soft grain: Juniper, a calm brown reindeer in a green knitted scarf with a bus pass on a string, a big, polite Santa who has never been on a bus, a round red Number 12 bus with a friendly face, and streets swimming in pearly fog with golden windows and wreaths. Deep teal, cranberry red, warm yellow light. Fog makes everything soft; the bus is the brightest thing on each page.',
  scenes: [
    'Snowy North Pole yard: young reindeer flying over a red stable; Juniper on the ground in a green scarf, waiting beside the child at a bus stop.',
    'Inside and outside the round red Number 12 bus on a snowy street, Juniper greeting a dog and the driver, Dot, a badger in a cap.',
    'Two sleek flying reindeer hovering just above Juniper; Juniper looking calmly along the lamplit street.',
    'Christmas Eve: a sleigh nose-down in a snowdrift in thick fog, reindeer legs sticking out, Santa’s hat askew.',
    'Everyone sitting glumly in the snow round a huge sack; Juniper raising one hoof, the child pointing at the bus stop sign glowing in the fog.',
    'The bus stop in fog: Santa patting his pockets in front of Dot the badger driver, a mouse, a lady and a baby queuing behind the giant sack.',
    'Inside the glowing bus: Santa squeezed into a seat, delighted, pressing the bell; passengers smiling; presents everywhere.',
    'A foggy lane: Juniper walking ahead with eyes shut, counting steps; the child and Santa holding on to her scarf; Gerald the dog at a gate.',
    'Santa at a front door with a golden key, wiping his boots very thoroughly on the mat, the child holding presents; a wreath on the door.',
    'A little ferry in fog, sunk low under the sack; the flying reindeer green and seasick at the rail; Juniper munching a carrot.',
    'The lobby of a very tall apartment building with a glass elevator; Juniper holding the doors open with a hoof and giving directions; the child and Santa inside with presents.',
    'The end of a dark lane: Juniper stopped in front of one enormous snowy fir tree; behind it, just visible, a tiny house with one lit window.',
    'On the tiny house’s door, a child’s note pinned up; Santa reading it with his hat off, the child beside him holding a lantern.',
    'The night bus home at dawn: everybody asleep in a heap, Santa on Juniper’s shoulder, the child under a scarf; fog lifting pink outside.',
    'Back at the stable: the reindeer in a wonky line holding pretend tickets, Juniper teaching them, the child laughing.',
    'Next Christmas Eve, clear and starry: a sleigh in the sky and, below, the Number 12 covered in tinsel, Santa waving from its window beside Juniper and the child.',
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
      ask: 'Where should {name} sit on the bus: at the front with Dot, or at the back with the sack?',
      options: [
        {
          icon: '🚌',
          label: 'At the front',
          line: '{name} sits behind Dot. There’s nothing to see but fog. “Left here,” says Juniper, and Dot turns left.',
        },
        {
          icon: '🎁',
          label: 'At the back',
          line: '{name} sits by the sack. It rustles. Something in there says, “Quack.” Nobody mentions it.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'They’re all getting cold. What should {name} buy at the late-night stall: hot chocolate, or warm chestnuts?',
      options: [
        {
          icon: '☕',
          label: 'Hot chocolate',
          line: '{name} buys hot chocolate for everybody. Santa gets some on his beard, and saves it for later.',
        },
        {
          icon: '🌰',
          label: 'Warm chestnuts',
          line: '{name} buys a paper bag of warm chestnuts, and they pass it up and down the bus.',
        },
      ],
    },
  ],
  voice: 'cool-and-calm',
  touches: ['vehicles-with-faces', 'big-little-moments'],
} satisfies StarterStory;
