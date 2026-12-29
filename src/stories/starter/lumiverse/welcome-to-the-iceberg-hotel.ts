import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Welcome! Nine rooms, all icy.',
  '{name} helps. “Your key, sir!”',
  'A whale! “Sorry. You’re too big.”',
  'Drip! Two rooms are GONE.',
  'It’s warm! We’re floating SOUTH.',
  'Five rooms. Drip in the soup!',
  'Wrap it up! Oh no. That’s WARM.',
  'One room. One bed. Move over!',
  '“Tell them,” says {name}. Pip sniffs.',
  '“It’s melting. I’m scared,” says Pip.',
  'CRACK! Now it’s just a RAFT!',
  'Up, up, UP! It’s the WHALE!',
  'No walls. But it’s STILL a hotel!',
  'Bang, bang! They build a new one.',
  'Music! Dance! Slide to the left!',
  'New rule: “You can be worried here.”',
  'Goodnight, whale. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. You can sleep inside an iceberg, if you know the right penguin. This is Pip. This is her hotel. It has nine rooms, and they’re all made of ice. “Welcome!” says Pip, and she bows.',
  '{name} gets a hat, and a job. There are lots of guests! There’s a big walrus with a tiny bag. There’s Mrs. Puffin, with two chicks. “Rule one,” says Pip. “Always smile. Rule two. The guest must never, EVER be worried.”',
  'Then a whale comes. He’s as big as the whole hotel! “Do you have a room?” he asks. “Only a small one?” Pip looks at him. She looks at the door. “I’m so sorry, sir,” she says. “You won’t FIT.” “That’s all right,” says the whale. “I’ll wait.”',
  'On Tuesday, there are seven rooms. “Pip!” says {name}. “There were NINE!” Drip, goes the ceiling. Pip smiles, very hard. “It’s just getting cozier,” she says. “Please bring more towels.”',
  '{name} looks out at the sea. The sun’s hot. The sky’s yellow. There’s a PALM TREE. “Pip,” says {name}, “we’re floating south, where it’s warm. The hotel’s melting!” Icebergs do that. It’s nobody’s fault. “Hush!” says Pip. “The GUESTS will hear!”',
  'On Wednesday, there are five rooms. The ballroom’s as big as a bathroom. The walrus has to put his tail out of the window. Drip, drip, into the soup. “Is it raining INSIDE?” says one chick. “It’s an indoor fountain,” says Pip. “It’s very modern.”',
  'That night, Pip has a plan. “We’ll wrap it up!” she says. So they put blankets on the hotel, and all of the towels. But blankets keep things WARM! SPLOSH! By morning, there are only three rooms.',
  'On Friday, there’s ONE room. It’s got one bed. The walrus is in it, and the puffins, and {name}. “Move over,” says everybody. Pip stands at the end, with a tray. She’s smiling. But there’s a tear on her face, and it’s frozen.',
  '{name} sits next to Pip on the step. “You have to tell them,” says {name}. “But I’m supposed to look after everybody!” says Pip. “I’m the one with the TIE.” “Who looks after you?” asks {name}. Pip doesn’t know.',
  '“I’ve got something to say,” says Pip. “The hotel’s melting. I should have told you. I’m sorry, and I’m scared.” It’s very quiet. “We KNOW, dear,” says Mrs. Puffin. “We’re sitting in it.” “But we LIKE it here,” says the walrus. “We like YOU.”',
  'CRACK! The last wall falls in. Now there isn’t a room at all. There’s only a bit of ice, as big as a table, and everybody’s standing on it. It wobbles. It’s getting smaller. “Hold on to each other!” says {name}. Ting! goes the little hotel bell.',
  'Then something comes up under them. It’s big, and it’s blue. Up, up, UP they go! It’s the WHALE! He’s been there the whole time. “I heard the bell,” he says. “I haven’t got a room, either. But I’ve got a very big BACK.”',
  'Pip looks around. There aren’t any walls. There’s no roof. But there’s the walrus, and there’s Mrs. Puffin. They’ve got their bags. They’re all looking at her. “OH,” says Pip. “It wasn’t the ICE.” And she puts her tie straight.',
  'They all help. The walrus bangs in the posts. “Not too hard,” says the whale. “It tickles.” They make tents out of the curtains. They hang up beds that swing. And there’s room for everybody. There’s room for a HUNDRED!',
  'That night, there’s a dance. The band plays. The walrus dances with Mrs. Puffin. And the whale dances, too! He goes to the left, and they all slide left. He goes to the right, and they all slide right. “I’ve never been to a party,” says the whale. “I was always too big to come in.”',
  'Pip has two new rules now. “Rule one. Be kind,” she says. “Rule two. If you’re worried, SAY so. Then we’ll all be worried together, and it’s much less heavy.” And there’s no such thing as too big.',
  'At bedtime, Pip puts a fish on every pillow. There’s a very big pillow for the whale. “Goodnight, sir,” she says. And high up in the Lumiverse, a new star blinks on. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: the best hotel in the northern sea is carved out of an iceberg. It’s got nine bedrooms, and a ballroom, and a fish on every pillow. And there at the door, in a red bow tie, is Pip the penguin. “Good evening, and welcome,” says Pip, and she bows so low that her beak taps the carpet.',
  '{name} gets a hat with a gold button, and a job. “There are only two rules,” says Pip. “One: be polite. Two: the guests must never, ever be worried. If something goes wrong, we smile, and we bring more towels.” In come the guests: a walrus with an enormous mustache, and Mrs. Puffin, with her two chicks. They’re already sliding down the stairs.',
  'The last guest is a whale. He’s longer than the whole hotel, and he takes off his hat. “I’ve heard such nice things,” he says shyly. “I wondered if you had a room.” Pip looks at the whale, and she looks at the little ice door. “I’m terribly sorry, sir,” she says. “We’ve got nothing in your size.” “Then I’ll just float nearby,” says the whale, “if that’s all right. I like the music.”',
  'On Tuesday morning, {name} takes the breakfast around, and counts the doors. There are seven. “Pip, there were nine rooms yesterday.” “Were there?” says Pip. Drip, goes the ceiling, right onto her head. She doesn’t blink. “The hotel’s getting cozier. The guests will love it.” And she smiles the sort of smile that’s got nothing behind it.',
  '{name} climbs up to the top of the tower, and looks through the telescope. It’s hot up there. There’s a palm tree. Icebergs always float south in the end, and then they turn back into sea. “Pip,” says {name}, “the hotel’s melting.” “SHHH!” says Pip. She looks all around. “Rule two! If the guests get worried, they’ll go. And then I won’t have a hotel. I’ll just be a penguin in a tie.”',
  'On Wednesday, there are five rooms. Dinner’s in the ballroom, and the ballroom’s now about as big as a bathroom. The walrus has to have his tail out of the window. Drip, goes the roof, into the soup. “Is it raining indoors?” asks the biggest chick. “That’s the fountain, madam,” says Pip. “It’s terribly modern.”',
  'That night, Pip has a plan. “When something’s falling apart,” she says, “you wrap it up.” So they do. They wrap the hotel in every blanket that they’ve got, and the curtains, and two hundred towels. Then {name} feels the ice. “Pip, what do blankets DO?” “They keep you nice and...” says Pip. She stops. “Oh, dear.” SPLOSH. There go two more rooms.',
  'By Friday, there’s one room left, and one bed. They’re all in it. The walrus has got the middle. “This is our family suite,” says Pip, at the end of the bed, with a tray. “It’s very popular.” And she smiles, and smiles. But {name} sees that there’s a tear on her cheek, and it’s frozen there, like a tiny pearl.',
  '{name} sits down next to Pip on the last step. “I think that you’ve got to tell them,” says {name}. “I can’t,” says Pip. “I’m the one who looks after everybody. I’m the one with the tie. If I say that I’m scared, what sort of hotel is it?” {name} thinks. “A true one,” says {name}. And then, very gently, “Your tie’s crooked.” “I know,” says Pip.',
  '“Ladies and gentlemen,” says Pip, and then her voice gives out, so she starts again. “The hotel’s melting. I should have told you on Tuesday. I’m very sorry, and I’m frightened, and I don’t know what to do.” Nobody speaks. “We know, dear,” says Mrs. Puffin. “We’re IN it.” “Then why did you stay?” says Pip. “It’s the best hotel that I’ve ever stayed in,” says the walrus. “Nobody else has ever remembered my name.”',
  'And then, CRACK! Away goes the last wall, and away goes the roof. There’s no hotel now. There’s a piece of ice about as big as a kitchen table, with six of them on it, and one of them’s a walrus. It’s getting smaller while you look at it. “Everybody, hold on to somebody!” says {name}. And in the middle of it all, Pip’s holding up the hotel bell. Ting.',
  'The sea goes smooth. Then it goes round. And something enormous and blue comes up beneath them, very slowly, and lifts them right up into the sunshine. It’s the whale. He’s been floating nearby all week, listening to the music. “I heard your bell,” he says.',
  'Pip looks around her. There are no walls, and no beds, and no carpet. But the walrus is there. The puffins are there. They’ve put down their bags, and they’re looking at her, the way that people look at somebody who’s going to make it all right. “Oh,” says Pip slowly. “The hotel was never the ICE, was it?” “No,” says {name}. “It was you.” Pip straightens her tie. “More towels,” she says.',
  'So they build it again, and this time everybody helps. They make tents out of the curtains, and beds that hang and swing. The walrus ties the knots. The chicks do the flags. “Is that all right, sir?” says Pip, every few minutes. “It tickles a bit,” says the whale. “Please don’t stop.” And when the red carpet’s down, there’s room for nine bedrooms, and a ballroom, and a garden.',
  'That night, there’s a dance in the ballroom, with lanterns. The walrus dances with Mrs. Puffin. {name} dances with Pip, who counts under her breath. And the whale dances, too, just a little. He goes to the left, and everybody slides to the left. “I’ve been to the outside of a lot of parties,” says the whale. “I’ve never been to the INSIDE of one.” “Sir,” says Pip, “tonight, you ARE the inside.”',
  'There are new rules at the front desk. “Rule one,” says Pip, “is still be polite. But rule two’s different.” She looks at the new guests, a crab, and a seal, and an octopus who isn’t sure if he’s got the right day. “If you’re worried, you may say so. Then we’ll come and be worried with you. It’s part of the service.” “Is there a room in my size?” says the octopus. “ALWAYS,” says Pip.',
  'At bedtime, Pip goes around with the fish, one for every pillow. The last pillow’s enormous, and it’s floating next to the whale’s left eye. “Goodnight, sir,” says Pip. “Goodnight, Pip,” says the whale. High up in the Lumiverse, one more star blinks on. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: the best hotel in the northern sea is carved out of an iceberg. It’s got nine bedrooms, and a ballroom, and a fish on every pillow. And there at the door, in a red bow tie, is Pip the penguin. “Good evening, and welcome,” says Pip, and she bows so low that her beak taps the carpet. “Do wipe your feet. Not too hard. It’s ice.”',
  '{name} gets a hat with a gold button, and a job. “There are only two rules,” says Pip. “One: be polite. Two: the guests must never, ever be worried. If something goes wrong, we smile, and we bring more towels.” In come the guests: a walrus with an enormous mustache, and Mrs. Puffin, with her two chicks. They’re already sliding down the stairs.',
  'The last guest is a whale. He’s longer than the whole hotel, and he takes off his hat. “I’ve heard such nice things,” he says shyly. “I wondered if you had a room.” Pip looks at the whale, and she looks at the little ice door. “I’m terribly sorry, sir,” she says. “We’ve got nothing in your size.” “Oh, nobody ever has,” says the whale. “I’ll just float nearby, if that’s all right. I like the music.”',
  'On Tuesday morning, {name} takes the breakfast around, and counts the doors. There are seven. “Pip, there were nine rooms yesterday.” “Were there?” says Pip. Drip, goes the ceiling, right onto her head. She doesn’t blink. “The hotel’s getting cozier. The guests will love it.” And she smiles the sort of smile that’s got nothing behind it.',
  '{name} climbs up to the top of the tower, and looks through the telescope. It’s hot up there. There’s a palm tree. Icebergs always float south in the end, and then they turn back into sea. It’s just what they do. “Pip,” says {name}, “the hotel’s melting.” “SHHH!” says Pip. She looks all around. “Rule two! If the guests get worried, they’ll go. And then I won’t have a hotel. I’ll just be a penguin in a tie.”',
  'On Wednesday, there are five rooms. Dinner’s in the ballroom, and the ballroom’s now about as big as a bathroom. The walrus has to have his tail out of the window. Drip, goes the roof, into the soup. “Is it raining indoors?” asks the biggest chick. “That’s the fountain, madam,” says Pip. “It’s terribly modern.” The walrus looks at his soup. It was tomato, and now it’s mostly sea.',
  'That night, Pip has a plan. “When something’s falling apart,” she says, “you wrap it up.” So they do. They wrap the hotel in every blanket that they’ve got, and the curtains, and two hundred towels. It looks like a very large baby. Then {name} feels the ice. “Pip, what do blankets DO?” “They keep you nice and...” says Pip. She stops. “Oh, dear.” SPLOSH. There go two more rooms.',
  'By Friday, there’s one room left, and one bed. They’re all in it. The walrus has got the middle. The chicks have got his mustache. “This is our family suite,” says Pip, at the end of the bed, with a tray. “It’s very popular.” And she smiles, and smiles. But {name} sees that there’s a tear on her cheek, and it’s frozen there, like a tiny pearl.',
  '{name} sits down next to Pip on the last step. “I think that you’ve got to tell them,” says {name}. “I can’t,” says Pip. “I’m the one who looks after everybody. I’m the one with the tie. If I say that I’m scared, what sort of hotel is it?” {name} thinks. “A true one,” says {name}. And then, very gently, “Your tie’s crooked.” “I know,” says Pip. “It’s been crooked since Tuesday.”',
  '“Ladies and gentlemen,” says Pip, and then her voice gives out, so she starts again. “The hotel’s melting. I should have told you on Tuesday. I’m very sorry, and I’m frightened, and I don’t know what to do.” Nobody speaks. “We know, dear,” says Mrs. Puffin. “We’re IN it.” “Then why did you stay?” says Pip. “It’s the best hotel that I’ve ever stayed in,” says the walrus. “Nobody else has ever remembered my name.”',
  'And then, CRACK! Away goes the last wall, and away goes the roof. There’s no hotel now. There’s a piece of ice about as big as a kitchen table, with six of them on it, and one of them’s a walrus. It tips to the left. It tips to the right. It’s getting smaller while you look at it. “Everybody, hold on to somebody!” says {name}. And in the middle of it all, Pip’s holding up the hotel bell. Ting.',
  'The sea goes smooth. Then it goes round. And something enormous and blue comes up beneath them, very slowly, and lifts them right up into the sunshine. It’s the whale. He’s been floating nearby all week, listening to the music. “I heard your bell,” he says. “I hope that you don’t mind. I’m rather big. But I thought, perhaps, for once, that might be useful.”',
  'Pip looks around her. There are no walls, and no beds, and no carpet. But the walrus is there. The puffins are there. They’ve put down their bags, and they’re looking at her, the way that people look at somebody who’s going to make it all right. “Oh,” says Pip slowly. “The hotel was never the ICE, was it?” “No,” says {name}. “It was you.” Pip straightens her tie. “More towels,” she says.',
  'So they build it again, and this time everybody helps. They make tents out of the curtains, and beds that hang and swing. The walrus ties the knots. The chicks do the flags. “Is that all right, sir?” says Pip, every few minutes. “It tickles a bit,” says the whale. “Please don’t stop.” And when the red carpet’s down, there’s room for nine bedrooms, and a ballroom, and a garden.',
  'That night, there’s a dance in the ballroom, with lanterns. The walrus dances with Mrs. Puffin. {name} dances with Pip, who counts under her breath. And the whale dances, too, just a little. He goes to the left, and everybody slides to the left. “I’ve been to the outside of a lot of parties,” says the whale. “I’ve never been to the INSIDE of one.” “Sir,” says Pip, “tonight, you ARE the inside.”',
  'There are new rules at the front desk. “Rule one,” says Pip, “is still be polite. But rule two’s different.” She looks at the new guests, a crab, and a seal, and an octopus who isn’t sure if he’s got the right day. “If you’re worried, you may say so. Then we’ll come and be worried with you. It’s part of the service.” “Is there a room in my size?” says the octopus. “ALWAYS,” says Pip.',
  'At bedtime, Pip goes around with the fish, one for every pillow. The last pillow’s enormous, and it’s floating next to the whale’s left eye. “Goodnight, sir,” says Pip. “Goodnight, Pip,” says the whale. And he sails on, very smoothly, so that nobody will wake up. High up in the Lumiverse, one more star blinks on. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: the best hotel in the northern sea is carved out of an iceberg. It’s got nine bedrooms, and a ballroom, and a fish on every pillow. And there at the door, in a red bow tie, is Pip the penguin. “Good evening, and welcome,” says Pip, and she bows so low that her beak taps the carpet. “Do wipe your feet. Not too hard. It’s ice.” Everybody gets a life vest at the door. “It goes with everything,” says Pip.',
  '{name} gets a hat with a gold button, and a job. “There are only two rules,” says Pip. “One: be polite. Two: the guests must never, ever be worried. If something goes wrong, we smile, and we bring more towels.” In come the guests: a walrus with an enormous mustache, and Mrs. Puffin, with her two chicks. They’re already sliding down the stairs. “I’d like a room with a view of the sea,” says the walrus. “They’ve all got one of those, sir,” says Pip.',
  'The last guest is a whale. He’s longer than the whole hotel, and he takes off his hat. “I’ve heard such nice things,” he says shyly. “I wondered if you had a room.” Pip looks at the whale, and she looks at the little ice door. “I’m terribly sorry, sir,” she says. “We’ve got nothing in your size.” “Oh, nobody ever has,” says the whale. “I’ll just float nearby, if that’s all right. I like the music.”',
  'On Tuesday morning, {name} takes the breakfast around, and counts the doors. There are seven. “Pip, there were nine rooms yesterday.” “Were there?” says Pip. Drip, goes the ceiling, right onto her head. She doesn’t blink. “The hotel’s getting cozier. The guests will love it.” And she smiles the sort of smile that’s got nothing behind it. “More towels,” she adds.',
  '{name} climbs up to the top of the tower, and looks through the telescope. It’s hot up there. There’s a palm tree. Icebergs always float south in the end, and then they turn back into sea. It’s just what they do. “Pip,” says {name}, “the hotel’s melting.” “SHHH!” says Pip. She looks all around. “Rule two! If the guests get worried, they’ll go. And then I won’t have a hotel. I’ll just be a penguin in a tie.”',
  'On Wednesday, there are five rooms. Dinner’s in the ballroom, and the ballroom’s now about as big as a bathroom. The walrus has to have his tail out of the window. Drip, goes the roof, into the soup. “Is it raining indoors?” asks the biggest chick. “That’s the fountain, madam,” says Pip. “It’s terribly modern.” The walrus looks at his soup. It was tomato, and now it’s mostly sea. “Everything all right, sir?” says Pip. “Lovely,” says the walrus, who’s polite, too. That’s how these things go on for so long.',
  'That night, Pip has a plan. “When something’s falling apart,” she says, “you wrap it up.” So they do. They wrap the hotel in every blanket that they’ve got, and the curtains, and two hundred towels. It looks like a very large baby. Then {name} feels the ice. “Pip, what do blankets DO?” “They keep you nice and...” says Pip. She stops. “Oh, dear.” SPLOSH. There go two more rooms. One of them was the kitchen.',
  'By Friday, there’s one room left, and one bed. They’re all in it. The walrus has got the middle. The chicks have got his mustache. “This is our family suite,” says Pip, at the end of the bed, with a tray. “It’s very popular.” And she smiles, and smiles. But {name} sees that there’s a tear on her cheek, and it’s frozen there, like a tiny pearl.',
  '{name} sits down next to Pip on the last step. “I think that you’ve got to tell them,” says {name}. “I can’t,” says Pip. “I’m the one who looks after everybody. I’m the one with the tie. If I say that I’m scared, what sort of hotel is it?” {name} thinks. “A true one,” says {name}. And then, very gently, “Your tie’s crooked.” “I know,” says Pip. “It’s been crooked since Tuesday.” And she leans on {name}, just a bit. It isn’t in the rules. There isn’t a rule against it, either.',
  '“Ladies and gentlemen,” says Pip, and then her voice gives out, so she starts again. “The hotel’s melting. I should have told you on Tuesday. I’m very sorry, and I’m frightened, and I don’t know what to do.” Nobody speaks. “We know, dear,” says Mrs. Puffin. “We’re IN it.” “Then why did you stay?” says Pip. “It’s the best hotel that I’ve ever stayed in,” says the walrus. “Nobody else has ever remembered my name.”',
  'And then, CRACK! Away goes the last wall, and away goes the roof. There’s no hotel now. There’s a piece of ice about as big as a kitchen table, with six of them on it, and one of them’s a walrus. It tips to the left. It tips to the right. It’s getting smaller while you look at it. “Everybody, hold on to somebody!” says {name}. And in the middle of it all, Pip’s holding up the hotel bell. Ting. “Would somebody help us, please?” says Pip. She’s never said that before, in all her life. And somebody’s been listening.',
  'The sea goes smooth. Then it goes round. And something enormous and blue comes up beneath them, very slowly, and lifts them right up into the sunshine. It’s the whale. He’s been floating nearby all week, listening to the music. “I heard your bell,” he says. “I hope that you don’t mind. I’m rather big. But I thought, perhaps, for once, that might be useful.”',
  'Pip looks around her. There are no walls, and no beds, and no carpet. But the walrus is there. The puffins are there. They’ve put down their bags, and they’re looking at her, the way that people look at somebody who’s going to make it all right. “Oh,” says Pip slowly. “The hotel was never the ICE, was it?” “No,” says {name}. “It was you.” Pip straightens her tie. “More towels,” she says. There’s only one towel. It’s the one that {name} gave to the whale. The whale has kept it.',
  'So they build it again, and this time everybody helps. They make tents out of the curtains, and beds that hang and swing. The walrus ties the knots. The chicks do the flags. “Is that all right, sir?” says Pip, every few minutes. “It tickles a bit,” says the whale. “Please don’t stop.” And when the red carpet’s down, there’s room for nine bedrooms, and a ballroom, and a garden.',
  'That night, there’s a dance in the ballroom, with lanterns. The walrus dances with Mrs. Puffin. {name} dances with Pip, who counts under her breath. And the whale dances, too, just a little. He goes to the left, and everybody slides to the left. “I’ve been to the outside of a lot of parties,” says the whale. “I’ve never been to the INSIDE of one.” “Sir,” says Pip, “tonight, you ARE the inside.” The whale has to go under for a second. He’s got something in his eye.',
  'There are new rules at the front desk. “Rule one,” says Pip, “is still be polite. But rule two’s different.” She looks at the new guests, a crab, and a seal, and an octopus who isn’t sure if he’s got the right day. “If you’re worried, you may say so. Then we’ll come and be worried with you. It’s part of the service.” “Is there a room in my size?” says the octopus. “ALWAYS,” says Pip.',
  'At bedtime, Pip goes around with the fish, one for every pillow. The last pillow’s enormous, and it’s floating next to the whale’s left eye. “Goodnight, sir,” says Pip. “Goodnight, Pip,” says the whale. And he sails on, very smoothly, so that nobody will wake up. High up in the Lumiverse, one more star blinks on. Pip looks at it, and she bows. You never know. It might be thinking of booking. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: the best hotel in the northern sea is carved out of an iceberg. It’s got nine bedrooms, and a ballroom, and a fish on every pillow. And there at the door, in a red bow tie, is Pip the penguin. “Good evening, and welcome,” says Pip, and she bows so low that her beak taps the carpet. “Do wipe your feet. Not too hard. It’s ice.” Everybody gets a life vest at the door. “It goes with everything,” says Pip.',
  '{name} gets a hat with a gold button, and a job. “There are only two rules,” says Pip. “One: be polite. Two: the guests must never, ever be worried. If something goes wrong, we smile, and we bring more towels.” In come the guests: a walrus with an enormous mustache, and Mrs. Puffin, with her two chicks. They’re already sliding down the stairs. “I’d like a room with a view of the sea,” says the walrus. “They’ve all got one of those, sir,” says Pip.',
  'The last guest is a whale. He’s longer than the whole hotel, and he takes off his hat. “I’ve heard such nice things,” he says shyly. “I wondered if you had a room.” Pip looks at the whale, and she looks at the little ice door. “I’m terribly sorry, sir,” she says. “We’ve got nothing in your size.” “Oh, nobody ever has,” says the whale. “I’ll just float nearby, if that’s all right. I like the music.” {name} brings him a towel, anyway. It covers about one eyelash.',
  'On Tuesday morning, {name} takes the breakfast around, and counts the doors. There are seven. “Pip, there were nine rooms yesterday.” “Were there?” says Pip. Drip, goes the ceiling, right onto her head. She doesn’t blink. “The hotel’s getting cozier. The guests will love it.” And she smiles the sort of smile that’s got nothing behind it. “More towels,” she adds.',
  '{name} climbs up to the top of the tower, and looks through the telescope. It’s hot up there. There’s a palm tree. Icebergs always float south in the end, and then they turn back into sea. It’s just what they do. “Pip,” says {name}, “the hotel’s melting.” “SHHH!” says Pip. She looks all around. “Rule two! If the guests get worried, they’ll go. And then I won’t have a hotel. I’ll just be a penguin in a tie.” It’s the first time that {name} has heard her voice wobble. It’s very well ironed, usually.',
  'On Wednesday, there are five rooms. Dinner’s in the ballroom, and the ballroom’s now about as big as a bathroom. The walrus has to have his tail out of the window. Drip, goes the roof, into the soup. “Is it raining indoors?” asks the biggest chick. “That’s the fountain, madam,” says Pip. “It’s terribly modern.” The walrus looks at his soup. It was tomato, and now it’s mostly sea. “Everything all right, sir?” says Pip. “Lovely,” says the walrus, who’s polite, too. That’s how these things go on for so long.',
  'That night, Pip has a plan. “When something’s falling apart,” she says, “you wrap it up.” So they do. They wrap the hotel in every blanket that they’ve got, and the curtains, and two hundred towels. It looks like a very large baby. Then {name} feels the ice. “Pip, what do blankets DO?” “They keep you nice and...” says Pip. She stops. “Oh, dear.” SPLOSH. There go two more rooms. One of them was the kitchen.',
  'By Friday, there’s one room left, and one bed. They’re all in it. The walrus has got the middle. The chicks have got his mustache. “This is our family suite,” says Pip, at the end of the bed, with a tray. “It’s very popular.” And she smiles, and smiles. But {name} sees that there’s a tear on her cheek, and it’s frozen there, like a tiny pearl. It’s hard work, holding up a hotel with only your face.',
  '{name} sits down next to Pip on the last step. “I think that you’ve got to tell them,” says {name}. “I can’t,” says Pip. “I’m the one who looks after everybody. I’m the one with the tie. If I say that I’m scared, what sort of hotel is it?” {name} thinks. “A true one,” says {name}. And then, very gently, “Your tie’s crooked.” “I know,” says Pip. “It’s been crooked since Tuesday.” And she leans on {name}, just a bit. It isn’t in the rules. There isn’t a rule against it, either.',
  '“Ladies and gentlemen,” says Pip, and then her voice gives out, so she starts again. “The hotel’s melting. I should have told you on Tuesday. I’m very sorry, and I’m frightened, and I don’t know what to do.” Nobody speaks. “We know, dear,” says Mrs. Puffin. “We’re IN it.” “Then why did you stay?” says Pip. “It’s the best hotel that I’ve ever stayed in,” says the walrus. “Nobody else has ever remembered my name.” “And there’s the fish on the pillow,” says the biggest chick. “Yes,” says the walrus. “I’m coming to the fish.”',
  'And then, CRACK! Away goes the last wall, and away goes the roof. There’s no hotel now. There’s a piece of ice about as big as a kitchen table, with six of them on it, and one of them’s a walrus. It tips to the left. It tips to the right. It’s getting smaller while you look at it. “Everybody, hold on to somebody!” says {name}. And in the middle of it all, Pip’s holding up the hotel bell. Ting. “Would somebody help us, please?” says Pip. She’s never said that before, in all her life. And somebody’s been listening.',
  'The sea goes smooth. Then it goes round. And something enormous and blue comes up beneath them, very slowly, and lifts them right up into the sunshine. It’s the whale. He’s been floating nearby all week, listening to the music. “I heard your bell,” he says. “I hope that you don’t mind. I’m rather big. But I thought, perhaps, for once, that might be useful.” “Sir,” says Pip, “you’re exactly the right size.” And the whale goes pink. On a whale, that takes until lunchtime.',
  'Pip looks around her. There are no walls, and no beds, and no carpet. But the walrus is there. The puffins are there. They’ve put down their bags, and they’re looking at her, the way that people look at somebody who’s going to make it all right. “Oh,” says Pip slowly. “The hotel was never the ICE, was it?” “No,” says {name}. “It was you.” Pip straightens her tie. “More towels,” she says. There’s only one towel. It’s the one that {name} gave to the whale. The whale has kept it.',
  'So they build it again, and this time everybody helps. They make tents out of the curtains, and beds that hang and swing. The walrus ties the knots. The chicks do the flags. “Is that all right, sir?” says Pip, every few minutes. “It tickles a bit,” says the whale. “Please don’t stop.” And when the red carpet’s down, there’s room for nine bedrooms, and a ballroom, and a garden. “And it goes wherever you want,” says the whale. “Most hotels don’t do that.”',
  'That night, there’s a dance in the ballroom, with lanterns. The walrus dances with Mrs. Puffin. {name} dances with Pip, who counts under her breath. And the whale dances, too, just a little. He goes to the left, and everybody slides to the left. “I’ve been to the outside of a lot of parties,” says the whale. “I’ve never been to the INSIDE of one.” “Sir,” says Pip, “tonight, you ARE the inside.” The whale has to go under for a second. He’s got something in his eye.',
  'There are new rules at the front desk. “Rule one,” says Pip, “is still be polite. But rule two’s different.” She looks at the new guests, a crab, and a seal, and an octopus who isn’t sure if he’s got the right day. “If you’re worried, you may say so. Then we’ll come and be worried with you. It’s part of the service.” “Is there a room in my size?” says the octopus. “ALWAYS,” says Pip. And she’s got more towels. She’s got four hundred. Some things, she’s never going to change.',
  'At bedtime, Pip goes around with the fish, one for every pillow. The last pillow’s enormous, and it’s floating next to the whale’s left eye. “Goodnight, sir,” says Pip. “Goodnight, Pip,” says the whale. And he sails on, very smoothly, so that nobody will wake up. High up in the Lumiverse, one more star blinks on. Pip looks at it, and she bows. You never know. It might be thinking of booking. Goodnight, {name}.',
];

export default {
  id: 'welcome-to-the-iceberg-hotel',
  title: 'Welcome to the Iceberg Hotel',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Pip the penguin runs the finest hotel in the northern sea. There are nine rooms, there’s fish on every pillow, and it’s all carved out of one iceberg. The trouble is that the iceberg’s floating south. On Monday there are nine rooms. On Tuesday there are seven. “Nothing is wrong,” says Pip. “It’s just getting cozier.”',
  lesson:
    'A home isn’t the walls. It’s how you make people feel. And it’s all right to say that you need help.',
  artStyle:
    'Elegant vintage travel-poster look in smooth flat shapes, icy mint, turquoise and white with touches of cherry red and gold, like a grand old hotel. Pip is one small round penguin with a red bow tie and a very straight back. The walrus is one huge mustached walrus with a tiny suitcase; the Puffins are a mother and two chicks. The whale is one enormous gentle blue whale with a small top hat. Everybody wears an orange life vest. The iceberg starts as tall as a palace on page 1 and is smaller on every page to page 11. No letters or numbers anywhere.',
  scenes: [
    'A magnificent glittering iceberg carved into a palace hotel with ice balconies, red flags and a red carpet running down to the water; tiny Pip in a bow tie bowing at the revolving ice door; the child arriving in a small boat.',
    'The icy lobby: a huge walrus with a mustache squeezed at the front desk with a tiny suitcase, Mrs. Puffin with two chicks sliding down the ice banister; Pip handing out ice keys; the child in a too-big bellhop cap.',
    'At the red carpet’s edge: a gigantic blue whale rising politely from the water, holding a small top hat on one fin tip, the hotel looking small beside him; Pip on tiptoe with a clipboard, regretful; the child waving.',
    'Morning in a corridor of ice: Pip smiling fixedly in front of two doors that have melted away into open sea view, holding a “nothing to see” tray; the child pointing, a drip falling onto Pip’s head.',
    'The child and Pip at the top of the icy tower with a telescope: warm golden sun, palm-tree island far on the horizon, wind pushing them south; Pip’s smile slipping as she looks.',
    'Dinner in the shrunken ballroom, everyone wedged at one table with the walrus’s tail out of the window; the ice chandelier dripping into the soup; Pip serving with perfect posture as if normal; chicks giggling.',
    'Pip and the child at night wrapping the whole little iceberg in every blanket, quilt and towel they have; steam rising from the cracks; water pouring out from under the blankets.',
    'Thursday: everyone in one little room of ice: walrus, Mrs. Puffin, chicks, the child, all in one big bed, shoulder to shoulder, while Pip stands at the foot of it with a tray, still smiling, one tear freezing on her cheek.',
    'A small ice step outside, at night, under stars: the child sitting beside Pip, whose bow tie is crooked for the first time; feet nearly in the water; soft light from the doorway behind.',
    'Dawn: Pip on a chair in front of the one bed, tray lowered, telling the truth; the guests looking back at her with warm, unsurprised faces, the walrus wiping his eyes with a chick; the child beside her.',
    'CRACK: the last bit of iceberg now the size of a table, everyone balanced on it in life vests holding on to each other, a lamp, the bell and one suitcase, the sea all around; Pip in the middle holding the hotel bell up.',
    'The sea bulging up beneath them and the whale’s enormous smooth blue back rising, lifting everyone gently out of the water as the last ice slides away; his small top hat on; everyone amazed.',
    'Pip on the whale’s back, flippers behind her, looking at the empty blue, at the guests around her, the bell in her hands; an idea arriving in her eyes; the child putting the bellhop hat back on.',
    'Busy building on the whale’s back: striped tents from curtains, driftwood beams, hammocks, a red carpet; the walrus hammering with a tusk, chicks hanging flags; the whale beaming; a passing turtle bringing planks.',
    'Evening ball on the whale’s back under strings of lanterns: walrus waltzing with Mrs. Puffin, Pip dancing with the child, the whale swaying gently so everyone slides one way then the other, laughing.',
    'The new hotel’s front: Pip hanging up a sign with pictures (a smile, then a worried face with an arm around it); new guests in line: a crab, a seal, a shy octopus; the child carrying bags.',
    'Night: the Whale Hotel sailing under a huge starry sky, lanterns low, guests asleep in hammocks, a fish on each pillow and one enormous pillow by the whale’s eye with a fish on it; Pip and the child in pajamas at the bell; one new star.',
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
      ask: 'The whale looks a bit lonely out there. What should {name} do: wave goodnight to him, or save him a dance?',
      options: [
        {
          icon: '👋',
          label: 'Wave goodnight',
          line: '{name} waves goodnight. The whale waves back, and it rains for a minute.',
        },
        {
          icon: '💃',
          label: 'Save him a dance',
          line: '“I’ll save you a dance,” says {name}. The whale hums along to the music, all evening.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Pip is ready to tell the guests. How should {name} help: straighten the bow tie, or hold her flipper?',
      options: [
        {
          icon: '🎀',
          label: 'Straighten the tie',
          line: '{name} straightens her tie. Pip stands up tall, and takes a very deep breath.',
        },
        {
          icon: '🐧',
          label: 'Hold her flipper',
          line: '{name} holds her flipper. It’s cold, and it’s shaking, but it holds on.',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['counting-along'],
} satisfies StarterStory;
