import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Merlin knows it all. “This way!”',
  'Over the bridge. “Hello, Duck!”',
  'Bridge. Mushrooms. Tree. “Hello, Duck!”',
  '“Wrong way?” “No, no! This way!”',
  'Bridge! Tree! Duck! “Same duck!”',
  '“Look! We were here before!”',
  '“Fly up and look!” “…No.”',
  '{name} sits. Mmm, sandwiches. “Merlin? Okay?”',
  '“I have to know,” says Merlin.',
  '“I don’t know. Let’s find out!”',
  '“I… don’t… know!” He said it!',
  'Duck points. Merlin flies up, up!',
  'Round and round! Ha ha ha!',
  'Turn right! There’s the hill!',
  'Pie on the hill! Yum, yum!',
  '“I don’t know! Let’s find out!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Merlin is an eagle. He has a tall purple hat and a very big book. He says he knows everything. Today he and {name} are going on a picnic, at the top of Blueberry Hill. “Do you know the way?” asks {name}. “I know ALL the ways,” says Merlin.',
  'They go over a little bridge. They go past some red mushrooms. They turn left at a crooked tree. There is a duck, sitting on a log. She is knitting a red scarf. “Hello,” says Duck. “Are you lost?” “No!” says Merlin. “Of course not!”',
  'They walk and walk. They go over a little bridge. They go past some red mushrooms. They turn left at a crooked tree. There is a duck on a log! Her red scarf is longer now. “Hello again,” says Duck. “That is a different duck,” says Merlin.',
  '“I think we were here before,” says {name}. “No, no,” says Merlin. He opens his big book. “My book says that all woods have a bridge. All woods have mushrooms. And all woods have a duck.” He shuts the book. “This way!” he says.',
  'Bridge. Mushrooms. Crooked tree. Duck! Her red scarf is so long that it touches the ground. “Hello, hello, hello,” says Duck. “Different duck,” says Merlin. But he says it in a small voice. {name}’s tummy goes grrrr. It is past time for lunch. {name} has an idea.',
  'They walk on. They go over the bridge. They go past the mushrooms. They come to the crooked tree. And there is the mark that {name} made! “Look, Merlin!” says {name}. “We are going round and round.” Merlin looks at it. “Somebody has copied you,” he says.',
  '“Merlin,” says {name}, “you are an eagle. You can fly up high and look for the hill.” Merlin plays with his hat. “I could,” he says. “But only an eagle who is lost would do that.” He holds up his big book and reads it. The book is upside down.',
  '{name} does not laugh, and {name} does not get mad. {name} pats the log. “Let’s sit down and have a sandwich,” says {name}. Duck moves over. They all eat. Then {name} says, “Merlin? What happens if you don’t know something?”',
  'Merlin is quiet for a long time. “Everybody asks me things,” he says. “I always know. That is what I’m for. If I don’t know, then nobody will ask me anymore.” His voice gets very small. “Then I’m not wise. I’m just a bird in a hat.”',
  '“I don’t know lots of things,” says {name}. “I don’t know why cats purr. I don’t know how deep the sea is.” “How awful!” says Merlin. “No, it’s fun,” says {name}. “I just say this: I don’t know. Let’s find out! And then the good part starts.”',
  'Merlin takes a big breath. “I d…” he says. “I d-d-d…” It is so hard to say! {name} holds his wing. “I don’t know the way,” says Merlin, very fast. Then he shuts his eyes tight. He waits. Nothing bad happens! Duck just goes on knitting.',
  '“I live here,” says Duck. “I know the way. Nobody ever asked me before! At the crooked tree, everybody turns left. You have to turn RIGHT.” “Thank you!” says {name}. And up goes Merlin, high over the trees, to look. An eagle can see very, very far.',
  '“I see the hill!” shouts Merlin. “And I see our footprints! They go round and round and round, like a doughnut!” He flies back down. He begins to laugh. “It was the same duck!” says Merlin. “It was always the same duck!” “Yes,” says Duck. “It was.”',
  'They come to the crooked tree. This time, they turn right. They take ten steps. And there is Blueberry Hill! It was so close, all the time! “I did not know that,” says Merlin. He says it out loud. He says it with a smile.',
  'At the top, they sit in the sun. Duck comes, too. Duck brings a blueberry pie! Her red scarf is done. It is so long that it goes around all three of them. Merlin opens his big book. He writes on a new page: “Things I don’t know yet.”',
  'The sun goes down, and they walk home. “Merlin,” says {name}, “why do ducks waddle when they walk?” Merlin puts up one wing. He opens his beak. Then he stops, and he smiles. “I don’t know!” says Merlin. “Let’s find out!” “You could ask me,” says Duck.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Merlin the eagle has a tall purple hat, a cape with a star on it, and a Big Book of Plans. He has an answer for everything. Today he and {name} are going to have a picnic at the top of Blueberry Hill. “Do you know the way?” asks {name}. “My dear {name},” says Merlin, “I know ALL the ways.”',
  'Into the woods they go. Over the little bridge, past the red mushrooms, and left at the crooked tree. On a log sits a duck. She’s knitting a red scarf, as long as a sock. “Good morning,” says Duck. “Are you lost?” “Lost?” says Merlin. “Certainly not!”',
  'They walk and walk. Over a little bridge. Past some red mushrooms. Left at a crooked tree. On a log sits a duck, knitting a red scarf. It’s as long as a cat now. “Good morning again,” says Duck. {name} looks at Merlin. Merlin looks straight ahead. “That,” he says, “is a different duck.”',
  '“Merlin,” says {name}, “I think we’ve been here before.” “Not at all,” says Merlin, and he opens the Big Book of Plans. “It says here that every wood has a bridge. Every wood has mushrooms. And every wood has a duck who knits.” He shuts the book with a clap. “This way!”',
  'Bridge. Mushrooms. Crooked tree. Duck. Her red scarf hangs off the log now and curls up on the ground. “Well, hello, hello, hello,” says Duck. “Different duck,” says Merlin, but he says it quietly. {name}’s tummy rumbles. It’s time to find out. “I’ll leave a mark here, by the crooked tree,” says {name}.',
  'On they go. Over the bridge. Past the mushrooms. Left at the crooked… “Stop!” says {name}. “Look! That’s the mark I made. We’re going round and round.” Merlin bends down and looks at the mark for a long time. “Hmm,” he says. “Somebody has been copying you.”',
  '“Merlin,” says {name}, “you’re an eagle. Couldn’t you fly up and look for the hill?” Merlin gets very busy with his hat. “I could,” he says. “I could easily. But only an eagle who was LOST would need to do that.” And he holds up the Big Book of Plans and pretends to read. It’s upside down.',
  '{name} doesn’t laugh. “Let’s have our picnic lunch right here,” says {name}, and pats the log. Duck moves over. Then {name} asks, very kindly, “Merlin? What do you think would happen, if there was something you didn’t know?”',
  'Merlin is quiet for a long time. “Everybody asks me things,” he says at last. “And I always have an answer. That’s what I’m FOR. If I say I don’t know, people might stop asking.” He takes off his hat. “And then I wouldn’t be wise Merlin anymore. I’d just be a bird in a hat.”',
  '“There are lots of things I don’t know,” says {name}. “I don’t know why cats purr. I don’t know how deep the sea is.” “How awful!” says Merlin. “It isn’t,” says {name}. “It’s how all the best things start. I just say, ‘I don’t know. Let’s find out!’ You try it.”',
  'Merlin takes a deep breath. “I d…” he says. “I d-d-d… I do n-n-n…” {name} takes hold of the tip of his wing. “I don’t know the way!” says Merlin, all in one go, and he shuts his eyes tight. He waits. The sky stays up. {name} is still holding his wing. A leaf comes down.',
  '“I’ve lived in this wood all my life,” says Duck. “I know the way to the hill. At the crooked tree, everyone turns left. You want to turn RIGHT.” “Thank you, Duck!” says {name}. And up goes Merlin to make sure. An eagle can see about four times as far as a person can.',
  '“I see the hill!” shouts Merlin from the sky. “And I can see our footprints. They go round and round! We’ve walked a doughnut!” He comes down laughing so hard that he has to sit on his hat. “It was the same duck!” he says. “It was the same duck all along!” “It was,” says Duck.',
  'At the crooked tree, they turn right. One, two, three… ten steps, and the trees open up like curtains. There’s Blueberry Hill. It was just behind the log the whole time. “Well!” says Merlin. “I didn’t know THAT.” And he says it out loud.',
  'On top of the hill there’s sun, and wind, and room for three. Duck has brought a blueberry pie. Her red scarf is finished at last, and it’s so long that it goes around everybody. Merlin opens the Big Book of Plans to a clean new page. At the top he writes, “Things I Don’t Know Yet.”',
  'The sun goes down, and they all walk home together, over the little bridge, just once. “Merlin,” says {name}, “why do ducks waddle?” Merlin puffs out his chest. Then he stops, and a big smile spreads across his face. “I don’t know,” he says happily. “Let’s find out!” Behind them, somebody coughs. “You could just ask me,” says Duck.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Merlin the eagle has a tall purple hat, a cape with a star on it, and a Big Book of Plans that is nearly as big as he is. If you ask Merlin anything at all, he has an answer. Today he and {name} are going to have a picnic at the top of Blueberry Hill. “Do you know the way?” asks {name}. “My dear {name},” says Merlin, “I know ALL the ways.”',
  'Into the woods they go. Over the little bridge, past the red mushrooms, and left at the crooked tree. On a log sits a duck. She’s knitting a red scarf, and so far it’s only as long as a sock. “Good morning,” says Duck. “Are you lost?” “Lost?” says Merlin, and laughs a big laugh. “Certainly not!”',
  'They walk, and they walk. Over a little bridge. Past some red mushrooms. Left at a crooked tree. On a log sits a duck, knitting a red scarf. It’s as long as a cat now. “Good morning again,” says Duck. {name} looks at Merlin. Merlin looks straight ahead. “That,” he says, “is a different duck.”',
  '“Merlin,” says {name}, “I think we’ve been here before.” “Not at all,” says Merlin, and he opens the Big Book of Plans. “It says here that every wood has a bridge. Every wood has mushrooms. And every wood has a duck who knits.” “Can I see?” asks {name}. Merlin shuts the book with a clap. “No time!” he says. “This way!”',
  'Bridge. Mushrooms. Crooked tree. Duck. Her red scarf hangs off the log now and curls up on the ground. “Well, hello, hello, hello,” says Duck. “Different duck,” says Merlin, but he says it quietly, and he doesn’t look at her. {name}’s tummy rumbles. “I know how we can find out,” thinks {name}. “I’ll leave a mark right here, by the crooked tree. If we see it again, we’ll know.”',
  'On they go. Over the bridge. Past the mushrooms. Left at the crooked… “Stop!” says {name}. “Look! That’s the mark I made. We really have been here before. We’re going round and round.” Merlin bends down and looks at the mark for a long time. He looks at it from the other side. “Hmm,” he says. “Somebody has been copying you.”',
  '“Merlin,” says {name}, “you’re an eagle. Couldn’t you fly up and look for the hill?” Merlin gets very busy with his hat. “I could,” he says. “I could easily. But only an eagle who was LOST would need to do that.” And he holds up the Big Book of Plans and pretends to read. It’s upside down. {name} could say, “I told you so.” {name} doesn’t.',
  '{name} doesn’t laugh, and {name} doesn’t get cross. “Let’s have our picnic lunch right here,” says {name}, and pats the log. Duck moves over. Merlin sits down with a bump that makes his hat wobble. For a bit there’s only the sound of sandwiches. Cheese, mostly. Then {name} asks, very kindly, “Merlin? What do you think would happen, if there was something you didn’t know?”',
  'Merlin is quiet for a long time. “Everybody asks me things,” he says at last. “And I always have an answer. That’s what I’m FOR. If I say I don’t know, people might stop asking.” He takes off his hat and looks inside it, as if the way to the hill might be in there. It isn’t. “And then I wouldn’t be wise Merlin anymore. I’d just be a bird in a hat.”',
  '“There are lots of things I don’t know,” says {name}. “I don’t know why cats purr. I don’t know how deep the sea is. I don’t know what’s inside this sandwich.” “How awful!” says Merlin. “However do you stand it?” “It isn’t awful,” says {name}. “It’s how all the best things start. I just say, ‘I don’t know. Let’s find out!’ You try it.”',
  'Merlin takes a deep breath. “I d…” he says. “I d-d-d… I do n-n-n…” {name} takes hold of the tip of his wing. “I don’t know the way!” says Merlin, all in one go, and he shuts his eyes tight and waits for something terrible. The sky stays up. {name} is still holding his wing. A leaf comes down, and Duck finishes a row. “Oh,” says Merlin. Then he sits up straight. “So… let’s find out!”',
  '“I’ve lived in this wood all my life,” says Duck. “I know the way to the hill. Nobody ever asked me before. They ask if I’m knitting a scarf. At the crooked tree, everyone turns left. You want to turn RIGHT.” “Thank you, Duck!” says {name}. And up goes Merlin to make sure, over the branches, over the treetops, into the big blue sky. An eagle can see about four times as far as a person can.',
  '“I see the hill!” shouts Merlin from the sky. “It’s lovely! And I can see our footprints. We’ve walked a doughnut!” He comes down laughing so hard that he has to sit on his hat. “It was the same duck!” he says. “It was the same duck all along!” “It was,” says Duck.',
  'At the crooked tree, they turn right. One, two, three… ten steps, and the trees open up like curtains. There’s Blueberry Hill, round and green, with the sun on it. It was just behind the log the whole time. “Well!” says Merlin. “I didn’t know THAT.” And he says it out loud, in front of everybody, as if it’s the best news he’s had all day.',
  'On top of the hill there’s sun, and wind, and room for three. Duck has brought a blueberry pie. Her red scarf is finished at last, and it’s so long that it goes around everybody, with some left over. Merlin opens the Big Book of Plans to a clean new page. At the top he writes, “Things I Don’t Know Yet.” Then he asks {name} for some to put in.',
  'The sun goes down, and they all walk home together, over the little bridge, just once. “Merlin,” says {name}, “why do ducks waddle?” Merlin puts up one wing. He puffs out his chest. Then he stops, and a big smile spreads across his face. “I don’t know,” he says happily. “Let’s find out!” Behind them, somebody coughs. “You could just ask me,” says Duck.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Merlin the eagle has a tall purple hat, a cape with a star on it, and a Big Book of Plans that is nearly as big as he is. If you ask Merlin anything at all, he has an answer. Sometimes he has it before you’ve finished asking. Today he and {name} are going to have a picnic at the top of Blueberry Hill. “Do you know the way?” asks {name}. “My dear {name},” says Merlin, “I know ALL the ways.”',
  'Into the woods they go. Over the little bridge, past the red mushrooms, and left at the crooked tree. On a log sits a duck. She’s knitting a red scarf, and so far it’s only as long as a sock. “Good morning,” says Duck. “Are you lost?” “Lost?” says Merlin, and laughs a big laugh. “Certainly not!” “People often are,” says Duck, “around here.” But Merlin is already marching on.',
  'They walk, and they walk. Over a little bridge. Past some red mushrooms. Left at a crooked tree. On a log sits a duck, knitting a red scarf. It’s as long as a cat now. “Good morning again,” says Duck. {name} looks at Merlin. Merlin looks straight ahead. “That,” he says, “is a different duck.” “She said ‘again,’” says {name}. “A very friendly different duck,” says Merlin.',
  '“Merlin,” says {name}, “I think we’ve been here before.” “Not at all,” says Merlin, and he opens the Big Book of Plans. “It says here that every wood has a bridge. Every wood has mushrooms. And every wood has a duck who knits.” “Can I see?” asks {name}. Merlin shuts the book with a clap. “No time!” he says. “This way!” He points one wing to the left. Then he points the other one to the right. Then he goes left.',
  'Bridge. Mushrooms. Crooked tree. Duck. Her red scarf hangs off the log now and curls up on the ground. “Well, hello, hello, hello,” says Duck. “Different duck,” says Merlin, but he says it quietly, and he doesn’t look at her. {name}’s tummy rumbles. It’s long past lunchtime. So is Merlin’s. It sounds like a small, faraway bear. “I know how we can find out,” thinks {name}. “I’ll leave a mark right here, by the crooked tree. If we see it again, we’ll know.”',
  'On they go. Over the bridge. Past the mushrooms. Left at the crooked… “Stop!” says {name}. “Look! That’s the mark I made. We really have been here before. We’re going round and round.” Merlin bends down and looks at the mark for a long time. He looks at it from the other side. “Hmm,” he says. “Somebody has been copying you.” On the log, Duck puts down her knitting so that she can enjoy this properly.',
  '“Merlin,” says {name}, “you’re an eagle. You can see farther than anybody. Couldn’t you fly up and look for the hill?” Merlin gets very busy with his hat. “I could,” he says. “I could easily. But only an eagle who was LOST would need to do that.” And he holds up the Big Book of Plans and pretends to read. It’s upside down. His feathers are shaking a little. The pages are, too. {name} could say, “I told you so.” {name} doesn’t.',
  '{name} doesn’t laugh, and {name} doesn’t get cross. “Let’s have our picnic lunch right here,” says {name}, and pats the log. Duck moves over. Merlin sits down with a bump that makes his hat wobble. For a bit there’s only the sound of sandwiches. Cheese, mostly. Then {name} asks, very kindly, “Merlin? What do you think would happen, if there was something you didn’t know?” Merlin stops chewing.',
  'Merlin is quiet for a long time. “Everybody asks me things,” he says at last. “And I always have an answer. That’s what I’m FOR. If I say I don’t know, people might stop asking.” He takes off his hat and looks inside it, as if the way to the hill might be in there. It isn’t. “And then I wouldn’t be wise Merlin anymore. I’d just be a bird in a hat.” “It’s a very good hat,” says Duck. “Thank you,” says Merlin sadly.',
  '“There are lots of things I don’t know,” says {name}. “I don’t know why cats purr. I don’t know how deep the sea is. I don’t know what’s inside this sandwich.” “How awful!” says Merlin. “However do you stand it?” “It isn’t awful,” says {name}. “It’s how all the best things start. I just say, ‘I don’t know. Let’s find out!’ You try it.” “Just like that? Out loud?” “Out loud,” says {name}.',
  'Merlin takes a deep breath. “I d…” he says. “I d-d-d… I do n-n-n…” The words are stuck, like a cork in a bottle. {name} takes hold of the tip of his wing. “I don’t know the way!” says Merlin, all in one go, and he shuts his eyes tight and waits for something terrible. The sky stays up. {name} is still holding his wing. A leaf comes down, and Duck finishes a row. Merlin opens one eye. “Is that all?” he says. “That’s all,” says {name}. “Oh,” says Merlin. Then he sits up straight. “So… let’s find out!”',
  '“I’ve lived in this wood all my life,” says Duck. “I know the way to the hill. Nobody ever asked me before. They ask if I’m knitting a scarf. At the crooked tree, everyone turns left. You want to turn RIGHT.” “Thank you, Duck!” says {name}. And up goes Merlin to make sure, over the branches, over the treetops, into the big blue sky. It’s a wonderful feeling, to go up and look for something, instead of staying down and being sure. An eagle can see about four times as far as a person can.',
  '“I see the hill!” shouts Merlin from the sky. “It’s lovely! And I can see our footprints. They go round, and round, and round, in one big ring. We’ve walked a doughnut!” He comes down laughing so hard that he has to sit on his hat. “It was the same duck!” he says. “It was the same duck all along!” “It was,” says Duck. “I’m sorry I said you were a different one,” says Merlin. “I’ve been called worse,” says Duck.',
  'At the crooked tree, they turn right. One, two, three… ten steps, and the trees open up like curtains. There’s Blueberry Hill, round and green, with the sun on it. It was just behind the log the whole time. “Well!” says Merlin. “I didn’t know THAT.” And he says it out loud, in front of everybody, as if it’s the best news he’s had all day. “Race you to the top!” shouts {name}, and off they go.',
  'On top of the hill there’s sun, and wind, and room for three. Duck has brought a blueberry pie. Her red scarf is finished at last, and it’s so long that it goes around everybody, with some left over. “It got a lot of extra rows today,” says Duck. “I had a lot of visitors.” Merlin opens the Big Book of Plans to a clean new page. At the top he writes, “Things I Don’t Know Yet.” Then he asks {name} for some to put in.',
  'The sun goes down, and they all walk home together, over the little bridge, just once. “Merlin,” says {name}, “why do ducks waddle?” Merlin puts up one wing. He puffs out his chest. He opens his beak. Then he stops, and a big smile spreads across his face. “I don’t know,” he says happily. “Let’s find out!” And he gets out his pencil. Behind them, somebody coughs. “You could just ask me,” says Duck.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Merlin the eagle has a tall purple hat, a cape with a star on it, and a Big Book of Plans that is nearly as big as he is. If you ask Merlin anything at all, he has an answer. Sometimes he has it before you’ve finished asking. Today he and {name} are going to have a picnic at the top of Blueberry Hill. “Do you know the way?” asks {name}. “My dear {name},” says Merlin, “I know ALL the ways.” This turns out to be true, in a manner of speaking. They go nearly all of them.',
  'Into the woods they go. Over the little bridge, past the red mushrooms, and left at the crooked tree. On a log sits a duck. She’s knitting a red scarf, and so far it’s only as long as a sock. “Good morning,” says Duck. “Are you lost?” “Lost?” says Merlin, and laughs a big laugh. “Certainly not!” “People often are,” says Duck, “around here.” But Merlin is already marching on. {name} waves goodbye to her. It’s a bit early for that, as it turns out.',
  'They walk, and they walk. Over a little bridge. Past some red mushrooms. Left at a crooked tree. On a log sits a duck, knitting a red scarf. It’s as long as a cat now. “Good morning again,” says Duck. {name} looks at Merlin. Merlin looks straight ahead. “That,” he says, “is a different duck.” “She said ‘again,’” says {name}. “A very friendly different duck,” says Merlin. “I’m the same duck,” says Duck, to her knitting.',
  '“Merlin,” says {name}, “I think we’ve been here before.” “Not at all,” says Merlin, and he opens the Big Book of Plans. “It says here that every wood has a bridge. Every wood has mushrooms. And every wood has a duck who knits.” “Can I see?” asks {name}. Merlin shuts the book with a clap. “No time!” he says. “This way!” He points one wing to the left. Then he points the other one to the right. Then he goes left. {name} thinks the page looked rather empty. It’s hard to be sure.',
  'Bridge. Mushrooms. Crooked tree. Duck. Her red scarf hangs off the log now and curls up on the ground. “Well, hello, hello, hello,” says Duck. “Different duck,” says Merlin, but he says it quietly, and he doesn’t look at her. {name}’s tummy rumbles. It’s long past lunchtime. So is Merlin’s. It sounds like a small, faraway bear. “I know how we can find out,” thinks {name}. “I’ll leave a mark right here, by the crooked tree. If we see it again, we’ll know.” It’s what an explorer would do. It’s also what somebody would do who wants a sandwich.',
  'On they go. Over the bridge. Past the mushrooms. Left at the crooked… “Stop!” says {name}. “Look! That’s the mark I made. We really have been here before. We’re going round and round.” Merlin bends down and looks at the mark for a long time. He looks at it from the other side. “Hmm,” he says. “Somebody has been copying you.” On the log, Duck puts down her knitting so that she can enjoy this properly. “It’s a compliment, really,” says Merlin.',
  '“Merlin,” says {name}, “you’re an eagle. You can see farther than anybody. Couldn’t you fly up and look for the hill?” Merlin gets very busy with his hat. “I could,” he says. “I could easily. But only an eagle who was LOST would need to do that.” And he holds up the Big Book of Plans and pretends to read. It’s upside down. His feathers are shaking a little. The pages are, too. {name} could say, “I told you so.” It’s right there, ready to go. {name} doesn’t. One look at those shaking feathers, and the words go away again.',
  '{name} doesn’t laugh, and {name} doesn’t get cross. “Let’s have our picnic lunch right here,” says {name}, and pats the log. Duck moves over. Merlin sits down with a bump that makes his hat wobble. For a bit there’s only the sound of sandwiches. Cheese, mostly. Then {name} asks, very kindly, “Merlin? What do you think would happen, if there was something you didn’t know?” Merlin stops chewing. Nobody has ever asked him that. It’s a question he doesn’t have an answer ready for.',
  'Merlin is quiet for a long time. “Everybody asks me things,” he says at last. “And I always have an answer. That’s what I’m FOR. If I say I don’t know, people might stop asking.” He takes off his hat and looks inside it, as if the way to the hill might be in there. It isn’t. “And then I wouldn’t be wise Merlin anymore. I’d just be a bird in a hat.” “It’s a very good hat,” says Duck. “Thank you,” says Merlin sadly. Without it, he looks smaller, and a bit fluffy on top.',
  '“There are lots of things I don’t know,” says {name}. “I don’t know why cats purr. I don’t know how deep the sea is. I don’t know what’s inside this sandwich.” “How awful!” says Merlin. “However do you stand it?” “It isn’t awful,” says {name}. “It’s how all the best things start. I just say, ‘I don’t know. Let’s find out!’ You try it.” “Just like that? Out loud?” “Out loud,” says {name}. Merlin looks over both shoulders, in case there are any owls about.',
  'Merlin takes a deep breath. “I d…” he says. “I d-d-d… I do n-n-n…” The words are stuck, like a cork in a bottle. {name} takes hold of the tip of his wing. “I don’t know the way!” says Merlin, all in one go, and he shuts his eyes tight and waits for something terrible. The sky stays up. {name} is still holding his wing. A leaf comes down, and Duck finishes a row. Merlin opens one eye. “Is that all?” he says. “That’s all,” says {name}. “Oh,” says Merlin. “I’ve been carrying that since the bridge,” he adds. “It was heavier than the book.” Then he sits up straight. “So… let’s find out!”',
  '“I’ve lived in this wood all my life,” says Duck. “I know the way to the hill. Nobody ever asked me before. They ask if I’m knitting a scarf. At the crooked tree, everyone turns left. You want to turn RIGHT.” “Thank you, Duck!” says {name}. And up goes Merlin to make sure, over the branches, over the treetops, into the big blue sky. It’s a wonderful feeling, to go up and look for something, instead of staying down and being sure. An eagle can see about four times as far as a person can. That’s true of all eagles, with or without a hat.',
  '“I see the hill!” shouts Merlin from the sky. “It’s lovely! And I can see our footprints. They go round, and round, and round, in one big ring. We’ve walked a doughnut!” He comes down laughing so hard that he has to sit on his hat. “It was the same duck!” he says. “It was the same duck all along!” “It was,” says Duck. “I’m sorry I said you were a different one,” says Merlin. “I’ve been called worse,” says Duck. “Somebody once asked me if I was a small goose.”',
  'At the crooked tree, they turn right. One, two, three… ten steps, and the trees open up like curtains. There’s Blueberry Hill, round and green, with the sun on it. It was just behind the log the whole time. “Well!” says Merlin. “I didn’t know THAT.” And he says it out loud, in front of everybody, as if it’s the best news he’s had all day. “Race you to the top!” shouts {name}, and off they go. Merlin doesn’t fly. He runs, with his cape out behind him and his hat in his wing.',
  'On top of the hill there’s sun, and wind, and room for three. Duck has brought a blueberry pie. Her red scarf is finished at last, and it’s so long that it goes around everybody, with some left over. “It got a lot of extra rows today,” says Duck. “I had a lot of visitors.” Merlin opens the Big Book of Plans to a clean new page. At the top he writes, “Things I Don’t Know Yet.” Then he asks {name} for some to put in. By the end of the pie, it’s his favorite page. It’s the only one with any room.',
  'The sun goes down, and they all walk home together, over the little bridge, just once. “Merlin,” says {name}, “why do ducks waddle?” Merlin puts up one wing. He puffs out his chest. He opens his beak. Then he stops, and a big smile spreads across his face. “I don’t know,” he says happily. “Let’s find out!” And he gets out his pencil. Behind them, somebody coughs. “You could just ask me,” says Duck. So they do. (It’s because their legs are set wide apart, and rather far back. It’s very good for swimming.)',
];

export default {
  id: 'merlin-is-not-lost',
  title: 'Merlin Is Not Lost',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'repeat-predict',
  touches: ['feelings-strategy', 'ask-why'],
  blurb:
    'Merlin the eagle knows all the ways to Blueberry Hill. So why do he and {name} keep passing the same duck? This time, {name} teaches the wisest bird in the woods the three hardest words he has ever had to say.',
  lesson: 'Nobody knows everything. “I don’t know. Let’s find out!” is a wise thing to say.',
  artStyle:
    'A whole world made of knitting: every tree, hill and mushroom is chunky knitted wool with clear stitches, moss-stitch grass, cable-knit tree bark, pom-pom bushes, blue yarn for the brook, and soft autumn light that makes the fuzz glow. Rust, mustard, moss green, cream and berry red. Merlin is a round young bald eagle knitted in cream and warm brown, with a yellow felt beak and feet, a tall purple wizard hat with gold stars, a short purple cape fastened with a gold star, and a very fat Big Book of Plans. Duck is a plump white duck with small round glasses who sits on a log, knitting a bright red scarf. The scarf is the clock of the book: it must be longer each time we see it. The crooked tree bends like a letter S. Merlin’s faces matter: grand and sure at first, then shifty, then small and worried without his hat, and at last wide open with delight.',
  scenes: [
    'The edge of the knitted wood on a bright autumn morning. Merlin, chest out, one wing pointing grandly ahead, the Big Book under the other, very sure of himself. The child carries a picnic basket and looks at him with happy trust.',
    'The crooked tree and a log. Duck sits on the log with a red scarf only as long as a sock on her needles, looking politely curious. Merlin marches past with his beak in the air; the child waves to Duck.',
    'The very same view: crooked tree, log, Duck, but the scarf is now as long as a cat. Merlin stares straight ahead, stiff, beak shut tight. The child looks back over one shoulder at Duck, puzzled. Duck looks amused.',
    'Merlin holds the Big Book open close to his face so nobody can see inside; one eye peeps nervously over the top. The child stands on tiptoe, trying to see the page, doubtful. Red mushrooms around them.',
    'Duck on her log, the scarf now hanging down and curling on the ground. Merlin looks away with a small guilty face. The child, one hand on a rumbling tummy, looks at the foot of the crooked tree with a bright I-have-an-idea face.',
    'The foot of the crooked tree. Merlin bends far over, tail up, looking at something on the ground that his cape hides from us. His face is alarmed, pretending not to be. The child points at the same spot, sure and excited. On the log, Duck has put down her knitting to watch.',
    'Merlin hides behind the Big Book, which is upside down (its cover picture is a star and moon the wrong way up), hat crooked, feathers trembling, eyes worried. The child looks at him with a face that changes from impatient to kind.',
    'Three in a row on the log: Duck, Merlin with his hat slipped over one eye, and the child, all with sandwiches. The scarf lies in loops at their feet. The child has turned to Merlin with a gentle, asking face. Merlin has stopped with the sandwich half way to his beak.',
    'Close up: Merlin has taken off his hat and is looking sadly down into it. Without it he is small, with a fluffy tuft on his head, eyes shiny. The child leans against his side; Duck looks at him kindly over her glasses.',
    'The child, still on the log, spreads both arms wide, face full of fun and wonder; above, in loose loops of yarn, float a purring cat, a deep blue sea and a sandwich with a question mark. Merlin stares, horrified and fascinated.',
    'Merlin with his eyes squeezed shut, shoulders up to his ears, beak just open, having said it. The child holds the tip of his wing, smiling, calm and proud. One leaf floats down. Duck goes on knitting, perfectly peaceful.',
    'Two things at once: below, Duck on her log points to the right with one knitting needle, the child listening eagerly; above, Merlin sweeps up over the treetops into a big blue sky, cape flying, eyes bright and curious.',
    'Seen from high up: the knitted wood from above, with one ring of footprints going round and round through it like a doughnut, and a round green hill close beside it. Merlin in the air in front, laughing, wings over his tummy; far below, tiny, the child and Duck wave.',
    'The trees open like curtains onto Blueberry Hill, round and green in the sun. The child runs up it, laughing; Merlin runs behind on his own two feet, cape out, hat held in one wing, his face wide open with happiness. Duck waddles after them with a covered dish.',
    'The top of the hill. The child, Merlin and Duck sit close with one very long red scarf wrapped around all three. A blueberry pie in the middle. Merlin writes with a pencil on a clean page of his book, tongue out, delighted; the child leans over to help.',
    'Sunset on the little bridge. Merlin has stopped with one wing up and a huge happy smile, saying it. The child looks up at him, laughing. Just behind them, Duck, wearing one end of the scarf, gives them a flat, patient look over her glasses.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: '{name}, what mark will you leave by the crooked tree: a ring of pinecones or a bow made of Duck’s red yarn?',
      options: [
        {
          icon: '🌲',
          label: 'A ring of pinecones',
          line: '{name} puts a ring of pinecones by the crooked tree.',
        },
        {
          icon: '🧶',
          label: 'A red yarn bow',
          line: 'Duck shares some red yarn, and {name} ties a bow by the crooked tree.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: '{name}, how will you find out the way first: ask Duck, or ask Merlin to fly up and look?',
      options: [
        { icon: '🦆', label: 'Ask Duck', line: '“Duck, can you help us?” asks {name}.' },
        {
          icon: '🦅',
          label: 'Ask Merlin to fly',
          line: '“Merlin, will you fly up and look?” asks {name}. “I will!” says Merlin. “But first, let’s ask Duck.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
