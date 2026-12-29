import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Left! No, the OTHER left!”',
  '“I’m too BUSY to listen!”',
  'Swish! Zap! Uh-oh. Wrong word!',
  'Merlin is as small as a BUG!',
  'Whoops! The wind blows him away.',
  'Wow. The grass is like TREES.',
  '“MOVE!” says Merlin. The ants don’t.',
  '“Our town is on the ROAD,” says Granny Ant.',
  'BOOM! BOOM! Here comes the parade!',
  '“Make me BIG!” Plop. Only his HAT!',
  '“{name}? I need help. Please.”',
  'The elephant stops. She LISTENS.',
  '“What do YOU think?” asks Merlin.',
  'Boom, boom! The best parade EVER!',
  'Tiny writing! He’s small enough to read it.',
  'ZING! He’s big again! Hug!',
  'Now Merlin comes down to say hello.',
  'Goodnight, little town. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. Words are magic. So it matters which ones you use. Merlin the eagle uses a LOT of them. He’s up on the clock tower. “You! Move that flag! You! Stand up straight!” he shouts. From up there, everybody’s just a dot.',
  '{name} climbs up to see him. “Merlin, the ants say...” “Not NOW,” says Merlin. “I’ve got a plan. I’ve got a hundred problems. I don’t have time to LISTEN.” He flaps. “I wish that my problems were SMALLER!” Then he stops. “Aha,” says Merlin.',
  'He waves his wings. “Little and less, and less and wee, make my problem small as a pea!” But who’s Merlin’s biggest problem? The magic has a look around. It thinks about it. And it picks MERLIN. ZING!',
  'The smoke goes away. Where’s Merlin? {name} looks down. There, on the book, is a very small eagle in a very small hat. He’s as big as a ladybug. But his VOICE is just as big as before. “WHY,” he shouts, “IS EVERYTHING SO LARGE?”',
  '“I can still be in charge!” says Merlin. “I’ll just FLY down.” He flaps. But he’s so light now! Whoosh! The wind picks him up like a bit of fluff. “I’m in CHARGE!” he shouts, going around and around. “I’m in CHAAARGE!”',
  'Bump! He lands in the grass. It’s as tall as trees. There’s a drop of water, and it’s bigger than he is. It’s got a whole tiny rainbow inside. Merlin’s never seen that before. “Has this always been here?” he says. For once, he says it quietly.',
  'Here come some ants! They’re carrying crumbs. “You’re doing it WRONG!” shouts Merlin. “Go LEFT!” The ants just walk around him. One old ant stops. She’s bigger than he is. “And who are you, dear?” she says. “I’m MERLIN!” “That’s nice,” says the ant.',
  'The old ant takes him home. There are a hundred ant children, and they all like his hat. “We’re very worried,” she says. “There’s a parade today, and it’s coming right down our road. Boom, boom, boom! We sent a message. But the eagle wouldn’t LISTEN.” Merlin stops eating.',
  'BOOM! BOOM! BOOM! It’s starting! Merlin runs out to the road. “STOP!” he shouts. “STOP THE PARADE!” His voice is very loud. But everybody looks UP, at the clock tower. “He says stop.” “He says that every day.” And they keep on coming.',
  '“I’ll use MAGIC!” says Merlin. “Little no more, no less, no small! Make me BIG, and make me TALL!” ZING! But he’s in such a hurry that he says it to his HAT. The hat gets huge. FLUMP! It lands on top of him. Now it’s dark, too.',
  'Somebody lifts up the hat. It’s {name}! Merlin opens his beak. He nearly says, “You’re LATE.” But he looks at the ants. “{name},” he says, very quietly. “I can’t do this on my own. Please, will you help me?” And {name} says, “Of course.”',
  'The elephant stops, with one foot in the air. {name} holds up one hand, and Merlin’s on it, and so is Granny Ant. “Don’t tell them what to do,” whispers {name}. “Just tell them what you SAW.” So he does.',
  '“Where should the parade go?” asks {name}. Merlin has eleven ideas. He holds his beak shut with one wing. Then he says something new. “What do YOU think?” And everybody’s got something to say! “By the river,” says Granny Ant. “It’s lovely there.”',
  'So the parade goes by the river. The flowers are out. The drums go boom, boom, and nobody’s roof falls in. And the ants have a parade, too! They walk along the top of the wall, with petals for flags. Merlin rides on {name}’s shoulder. Merlin hardly shouts at all.',
  'That night, they go back to the Big Book. “What about the tiny writing?” says {name}. It’s much too small to read. But it isn’t too small for MERLIN. He walks to the bottom of the page, and he reads it out. “To get big again, ask for help. Then LISTEN.”',
  'ZING! And there’s Merlin, as big as ever! He looks at his wings. He looks at {name}. “I’ve got a hundred things to tell you,” he says. Then he stops. “But you go first,” says Merlin. And he sits down, and he listens.',
  'Merlin’s still bossy. He still has a very big book. But every Tuesday, he comes DOWN. He lies on his tummy in the grass, and he says, “What’s new?” And the ants tell him. It takes all day. He doesn’t mind.',
  'At night, they look up at the stars. “They look like dots,” says {name}. “Ah,” says Merlin. “That’s only because we’re far away.” And high up in the Lumiverse, a new star blinks on. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: words are magic. That’s why you’ve got to be careful with them. Merlin is an eagle with a wizard hat, and he isn’t careful with them. He’s got too many. Today’s the Flower Parade, and he’s in charge, up at the top of the clock tower. “LEFT!” he shouts. “The OTHER left! Dot number nine, you’re LATE!” From up there, everybody looks like a dot.',
  '{name} climbs all the way up the stairs. “Merlin, I’ve got a message from the ants. They say that the parade...” “Not NOW,” says Merlin. He looks at his Big Book of Plans. It’s got spells at the back. “What I need,” he says, “is to make my problems smaller.” And he starts to turn the pages.',
  '“Wait,” says {name}. “There’s some tiny writing at the bottom.” “I don’t read TINY writing,” says Merlin. He spreads his wings. “Little and less, and less and wee, make my biggest problem small as a pea!” Now, magic does just what you ask. It looked all around the town for Merlin’s biggest problem. And then it stopped, and it looked at Merlin. ZING!',
  'When the smoke clears, there’s no Merlin. “Merlin?” says {name}. “DOWN HERE!” shouts a voice, so loud that the windows shake. {name} looks down. On the page of the book, there’s an eagle, with a hat, and a cape, and he’s exactly as big as a ladybug. “WHO,” roars the tiny eagle, “HAS MADE EVERYTHING SO LARGE?”',
  '“This changes nothing,” says Merlin. “I’m still in charge. I’ll fly down, and I’ll tell them all what to do.” He jumps off the book. But he doesn’t weigh anything now. One little breeze comes by, and it takes him, tail over beak, out of the window. “LEFT!” he shouts at the wind. “I said LEFT!” The wind has never listened to anybody.',
  'He lands, bump, on something soft. It’s moss. All around him, the grass goes up and up, like a green forest. In front of him is a drop of dew, as round and as big as a house, and it’s got the whole sky in it, upside down. Merlin’s flown over this lawn every day of his life. “Has all this been here the whole TIME?” he says. And then he finds that he’s whispering.',
  'Along comes a line of ants, each with a crumb on its back. “HALT!” shouts Merlin. “You’re doing that all wrong! Big crumbs at the BACK!” The ants go around him, as if he’s a stone. One old ant, in an apron, stops to look. She’s a head taller than he is. “Are you lost, dear?” she says. “I’m MERLIN!” says Merlin. “I’m in CHARGE!” “Of what?” says the ant. And he can’t think of a single thing.',
  'It’s nice in the ant’s kitchen. But nobody looks happy. “It’s the parade,” says Granny Ant. “Somebody’s put it on OUR road. There’ll be boots, and wheels, and an elephant. It’ll come straight through the roof. We sent a message with that nice child, but the eagle in charge was too busy to listen.” Merlin puts down his crumb. He isn’t hungry.',
  'BOOM. The soup jumps in the bowls. BOOM. It’s the elephant, at the front of the parade. Merlin runs out into the middle of the road. “STOP!” he shouts, in his very biggest voice. And everybody hears him. They all look up at the clock tower. “He’s shouting again,” says the baker. “Best to just keep going.” BOOM. BOOM.',
  '“Then I’ll just have to be big again,” says Merlin. “Large and larger, high and tall, make this thing not small at all!” ZING! But magic does just what you ask. He’d said “this thing,” and he’d been holding on to his hat. FLUMP. Now there’s an enormous hat in the road, and there’s a very small eagle in the dark underneath. “BOTHER,” says the hat. And the elephant is getting closer.',
  'The hat lifts up, and light comes in. It’s {name}, who’s run down three hundred steps. Merlin opens his beak to say, “What TIME do you call this?” But then he looks at Granny Ant, and he shuts it. He starts again. “I was wrong,” says the very small eagle, in a very small voice. “You tried to tell me about the ants. I didn’t listen. I need some help, {name}. Please.”',
  'The elephant stops, with one big foot in the air. {name} holds up a hand, as high as it’ll go, and there’s Merlin on it, next to Granny Ant. “Go on,” whispers {name}. “Don’t give orders. Just tell them.” So Merlin does. He tells them about the kitchen, and the soup, and the hundred grandchildren. “There’s a whole town down here,” he says. “I never saw it. I was too high up.” Nobody says a word. Then the elephant puts her foot down, somewhere else.',
  '“So which way should it go?” says {name}. Merlin already knows. He’s got it all worked out. But he takes hold of his beak with one wing, and he waits until they’ve gone down. “What do YOU think?” he asks. Nobody’s ever heard him say that. They all talk at once. “By the river,” says Granny Ant. “The ground’s hard, and the flowers are out.” “I LIKE the river,” says the elephant.',
  'And off goes the parade, along the river, under the blossom. The drums go boom, and the elephant dances, and nobody’s soup jumps. Along the top of the wall goes another parade, just an inch high, with petals for flags. Merlin rides on {name}’s shoulder, and he watches all of it. “Tell the baker that he’s doing very well,” he says. “What’s his name?” “It’s Tom,” says {name}.',
  'That evening, they go back up to the Big Book of Plans. “There was that tiny writing,” says {name}. It’s right at the bottom, and it’s far too small for anybody to read. Merlin walks down the page, all the way to the corner, and he puts his beak up close. “To undo this spell,” he reads, “ask for help, say please, and listen to the answer.” He looks up. “But I’ve already DONE that,” says Merlin.',
  'ZING! And there he is, a great big eagle, sitting in the middle of his book. The hat fits. “I’m BACK!” shouts Merlin. “Now, then,” he says. “I’ve got a hundred things to say.” He looks at {name}. “But you go first.” It takes him a lot of effort, but he does it.',
  'Merlin’s still bossy. But every Tuesday, he shuts his book, and he comes down from the clock tower, and he lies on his tummy in the grass. “What’s new?” he says. And Granny Ant tells him, and so do all hundred of the grandchildren, one at a time. He knows all of their names now.',
  'At night, they lie there, and they look up. “The stars look like dots,” says {name}. “Yes,” says Merlin. He’s quiet for a while. “But I expect that they’ve got names. And soup.” And high up in the Lumiverse, one more star blinks on, as if it had heard. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: words are magic. That’s why you’ve got to be careful with them. Merlin is an eagle with a wizard hat, and he isn’t careful with them. He’s got too many. Today’s the Flower Parade, and he’s in charge, up at the top of the clock tower. “LEFT!” he shouts. “The OTHER left! Dot number nine, you’re LATE!” From up there, everybody looks like a dot.',
  '{name} climbs all the way up the stairs. “Merlin, I’ve got a message from the ants. They say that the parade...” “Not NOW,” says Merlin. “Can’t you see that I’m busy? I’ve got a hundred problems, and they’re all BIG.” He looks at his Big Book of Plans. It’s got spells at the back. “What I need,” he says, “is to make my problems smaller.” And he starts to turn the pages.',
  '“Wait,” says {name}. “There’s some tiny writing at the bottom.” “I don’t read TINY writing,” says Merlin. He spreads his wings. “Little and less, and less and wee, make my biggest problem small as a pea!” Now, magic does just what you ask. It looked all around the town for Merlin’s biggest problem. And then it stopped, and it looked at Merlin. ZING!',
  'When the smoke clears, there’s no Merlin. “Merlin?” says {name}. “DOWN HERE!” shouts a voice, so loud that the windows shake. {name} looks down. On the page of the book, there’s an eagle, with a hat, and a cape, and he’s exactly as big as a ladybug. “WHO,” roars the tiny eagle, “HAS MADE EVERYTHING SO LARGE?”',
  '“This changes nothing,” says Merlin. “I’m still in charge. I’ll fly down, and I’ll tell them all what to do.” He jumps off the book. But he doesn’t weigh anything now. One little breeze comes by, and it takes him, tail over beak, out of the window. “LEFT!” he shouts at the wind. “I said LEFT!” The wind has never listened to anybody.',
  'He lands, bump, on something soft. It’s moss. All around him, the grass goes up and up, like a green forest. In front of him is a drop of dew, as round and as big as a house, and it’s got the whole sky in it, upside down. Merlin’s flown over this lawn every day of his life. “Has all this been here the whole TIME?” he says. And then he finds that he’s whispering.',
  'Along comes a line of ants, each with a crumb on its back. “HALT!” shouts Merlin. “You’re doing that all wrong! Big crumbs at the BACK!” The ants go around him, as if he’s a stone. One old ant, in an apron, stops to look. She’s a head taller than he is. “Are you lost, dear?” she says. “I’m MERLIN!” says Merlin. “I’m in CHARGE!” “Of what?” says the ant. And he can’t think of a single thing.',
  'It’s nice in the ant’s kitchen. There’s soup, and a hundred grandchildren, and they all want to touch his hat. But nobody looks happy. “It’s the parade,” says Granny Ant. “Somebody’s put it on OUR road. There’ll be boots, and wheels, and an elephant. It’ll come straight through the roof. We sent a message with that nice child, but the eagle in charge was too busy to listen.” Merlin puts down his crumb. He isn’t hungry.',
  'BOOM. The soup jumps in the bowls. BOOM. It’s the elephant, at the front of the parade. Merlin runs out into the middle of the road. “STOP!” he shouts, in his very biggest voice. And everybody hears him. They all look up at the clock tower. “He’s shouting again,” says the baker. “He’s always shouting,” says the elephant. “Best to just keep going.” BOOM. BOOM.',
  '“Then I’ll just have to be big again,” says Merlin. “Large and larger, high and tall, make this thing not small at all!” ZING! But magic does just what you ask. He’d said “this thing,” and he’d been holding on to his hat. FLUMP. Now there’s an enormous hat in the road, and there’s a very small eagle in the dark underneath. “BOTHER,” says the hat. And the elephant is getting closer.',
  'The hat lifts up, and light comes in. It’s {name}, who’s run down three hundred steps. Merlin opens his beak to say, “What TIME do you call this?” But then he looks at Granny Ant, and he shuts it. He starts again. “I was wrong,” says the very small eagle, in a very small voice. “You tried to tell me about the ants. I didn’t listen. I need some help, {name}. Please.”',
  'The elephant stops, with one big foot in the air. {name} holds up a hand, as high as it’ll go, and there’s Merlin on it, next to Granny Ant. “Go on,” whispers {name}. “Don’t give orders. Just tell them.” So Merlin does. He tells them about the kitchen, and the soup, and the hundred grandchildren. “There’s a whole town down here,” he says. “I never saw it. I was too high up.” Nobody says a word. Then the elephant puts her foot down, somewhere else.',
  '“So which way should it go?” says {name}. Merlin already knows. He’s got it all worked out. He’s got eleven ideas, and they’re in order. But he takes hold of his beak with one wing, and he waits until they’ve gone down. “What do YOU think?” he asks. Nobody’s ever heard him say that. They all talk at once. “By the river,” says Granny Ant. “The ground’s hard, and the flowers are out.” “I LIKE the river,” says the elephant.',
  'And off goes the parade, along the river, under the blossom. The drums go boom, and the elephant dances, and nobody’s soup jumps. Along the top of the wall goes another parade, just an inch high, with petals for flags. Merlin rides on {name}’s shoulder, and he watches all of it. “Tell the baker that he’s doing very well,” he says. “What’s his name?” “It’s Tom,” says {name}. “TOM!” shouts Merlin. “VERY NICE HAT!”',
  'That evening, they go back up to the Big Book of Plans. “There was that tiny writing,” says {name}. It’s right at the bottom, and it’s far too small for anybody to read. Well, for nearly anybody. Merlin walks down the page, all the way to the corner, and he puts his beak up close. “To undo this spell,” he reads, “ask for help, say please, and listen to the answer.” He looks up. “But I’ve already DONE that,” says Merlin.',
  'ZING! And there he is, a great big eagle, sitting in the middle of his book. The hat fits. “I’m BACK!” shouts Merlin. Then he sees that he’s bumped the shelf, and he looks down, and he checks very carefully all around his feet before he moves them. “Now, then,” he says. “I’ve got a hundred things to say.” He looks at {name}. “But you go first.” It takes him a lot of effort, but he does it.',
  'Merlin’s still bossy. You can’t fix everything with one spell. But every Tuesday, he shuts his book, and he comes down from the clock tower, and he lies on his tummy in the grass. “What’s new?” he says. And Granny Ant tells him, and so do all hundred of the grandchildren, one at a time. He knows all of their names now. He’s got them written down, in very tiny writing.',
  'At night, they lie there, and they look up. “The stars look like dots,” says {name}. “Yes,” says Merlin. He’s quiet for a while. “But I expect that they’ve got names. And soup. And a hundred grandchildren.” And high up in the Lumiverse, one more star blinks on, as if it had heard. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: words are magic. That’s why you’ve got to be careful with them. Merlin is an eagle with a wizard hat, and he isn’t careful with them. He’s got too many. Today’s the Flower Parade, and he’s in charge, up at the top of the clock tower. “LEFT!” he shouts. “The OTHER left! Dot number nine, you’re LATE!” From up there, everybody looks like a dot. Dot number nine is the baker. He’s got a name. It’s Tom. But you can’t see that from a clock tower.',
  '{name} climbs all the way up the stairs. “Merlin, I’ve got a message from the ants. They say that the parade...” “Not NOW,” says Merlin. “Can’t you see that I’m busy? I’ve got a hundred problems, and they’re all BIG.” He looks at his Big Book of Plans. It’s got spells at the back. “What I need,” he says, “is to make my problems smaller.” And he starts to turn the pages.',
  '“Wait,” says {name}. “There’s some tiny writing at the bottom.” “I don’t read TINY writing,” says Merlin. He spreads his wings. “Little and less, and less and wee, make my biggest problem small as a pea!” Now, magic does just what you ask. It looked all around the town for Merlin’s biggest problem. And then it stopped, and it looked at Merlin. ZING! You could say that it was rude. You couldn’t say that it was wrong.',
  'When the smoke clears, there’s no Merlin. “Merlin?” says {name}. “DOWN HERE!” shouts a voice, so loud that the windows shake. {name} looks down. On the page of the book, there’s an eagle, with a hat, and a cape, and he’s exactly as big as a ladybug. “WHO,” roars the tiny eagle, “HAS MADE EVERYTHING SO LARGE?”',
  '“This changes nothing,” says Merlin. “I’m still in charge. I’ll fly down, and I’ll tell them all what to do.” He jumps off the book. But he doesn’t weigh anything now. One little breeze comes by, and it takes him, tail over beak, out of the window. “LEFT!” he shouts at the wind. “I said LEFT!” The wind has never listened to anybody. “WAIT for me!” shouts {name}, and runs down all three hundred steps.',
  'He lands, bump, on something soft. It’s moss. All around him, the grass goes up and up, like a green forest. In front of him is a drop of dew, as round and as big as a house, and it’s got the whole sky in it, upside down. Merlin’s flown over this lawn every day of his life. “Has all this been here the whole TIME?” he says. And then he finds that he’s whispering.',
  'Along comes a line of ants, each with a crumb on its back. “HALT!” shouts Merlin. “You’re doing that all wrong! Big crumbs at the BACK!” The ants go around him, as if he’s a stone. One old ant, in an apron, stops to look. She’s a head taller than he is. “Are you lost, dear?” she says. “I’m MERLIN!” says Merlin. “I’m in CHARGE!” “Of what?” says the ant. And he can’t think of a single thing. “Never mind,” says the ant. “You look hungry. Come and have some crumb.”',
  'It’s nice in the ant’s kitchen. There’s soup, and a hundred grandchildren, and they all want to touch his hat. But nobody looks happy. “It’s the parade,” says Granny Ant. “Somebody’s put it on OUR road. There’ll be boots, and wheels, and an elephant. It’ll come straight through the roof. We sent a message with that nice child, but the eagle in charge was too busy to listen.” Merlin puts down his crumb. He isn’t hungry.',
  'BOOM. The soup jumps in the bowls. BOOM. It’s the elephant, at the front of the parade. Merlin runs out into the middle of the road. “STOP!” he shouts, in his very biggest voice. And everybody hears him. They all look up at the clock tower. “He’s shouting again,” says the baker. “He’s always shouting,” says the elephant. “Best to just keep going.” BOOM. BOOM. That’s the trouble with shouting all the time. When you really need it, there isn’t any left.',
  '“Then I’ll just have to be big again,” says Merlin. “Large and larger, high and tall, make this thing not small at all!” ZING! But magic does just what you ask. He’d said “this thing,” and he’d been holding on to his hat. FLUMP. Now there’s an enormous hat in the road, and there’s a very small eagle in the dark underneath. “BOTHER,” says the hat. And the elephant is getting closer.',
  'The hat lifts up, and light comes in. It’s {name}, who’s run down three hundred steps. Merlin opens his beak to say, “What TIME do you call this?” But then he looks at Granny Ant, and he shuts it. He starts again. “I was wrong,” says the very small eagle, in a very small voice. “You tried to tell me about the ants. I didn’t listen. I need some help, {name}. Please.” It’s the first quiet thing that he’s said all day. {name} hears every word.',
  'The elephant stops, with one big foot in the air. {name} holds up a hand, as high as it’ll go, and there’s Merlin on it, next to Granny Ant. “Go on,” whispers {name}. “Don’t give orders. Just tell them.” So Merlin does. He tells them about the kitchen, and the soup, and the hundred grandchildren. “There’s a whole town down here,” he says. “I never saw it. I was too high up.” Nobody says a word. Then the elephant puts her foot down, somewhere else.',
  '“So which way should it go?” says {name}. Merlin already knows. He’s got it all worked out. He’s got eleven ideas, and they’re in order. But he takes hold of his beak with one wing, and he waits until they’ve gone down. “What do YOU think?” he asks. Nobody’s ever heard him say that. They all talk at once. “By the river,” says Granny Ant. “The ground’s hard, and the flowers are out.” “I LIKE the river,” says the elephant. It’s a better plan than any of the eleven. Merlin checks. It’s quite a lot better.',
  'And off goes the parade, along the river, under the blossom. The drums go boom, and the elephant dances, and nobody’s soup jumps. Along the top of the wall goes another parade, just an inch high, with petals for flags. Merlin rides on {name}’s shoulder, and he watches all of it. “Tell the baker that he’s doing very well,” he says. “What’s his name?” “It’s Tom,” says {name}. “TOM!” shouts Merlin. “VERY NICE HAT!”',
  'That evening, they go back up to the Big Book of Plans. “There was that tiny writing,” says {name}. It’s right at the bottom, and it’s far too small for anybody to read. Well, for nearly anybody. Merlin walks down the page, all the way to the corner, and he puts his beak up close. “To undo this spell,” he reads, “ask for help, say please, and listen to the answer.” He looks up. “But I’ve already DONE that,” says Merlin. “Then it’s just been waiting for you to read it,” says {name}. That’s the thing about small print. It’s very patient.',
  'ZING! And there he is, a great big eagle, sitting in the middle of his book. The hat fits. “I’m BACK!” shouts Merlin. Then he sees that he’s bumped the shelf, and he looks down, and he checks very carefully all around his feet before he moves them. “Now, then,” he says. “I’ve got a hundred things to say.” He looks at {name}. “But you go first.” It takes him a lot of effort, but he does it.',
  'Merlin’s still bossy. You can’t fix everything with one spell. But every Tuesday, he shuts his book, and he comes down from the clock tower, and he lies on his tummy in the grass. “What’s new?” he says. And Granny Ant tells him, and so do all hundred of the grandchildren, one at a time. He knows all of their names now. He’s got them written down, in very tiny writing. “Green bit” has been crossed out in the book. It says “town” now.',
  'At night, they lie there, and they look up. “The stars look like dots,” says {name}. “Yes,” says Merlin. He’s quiet for a while. “But I expect that they’ve got names. And soup. And a hundred grandchildren.” And high up in the Lumiverse, one more star blinks on, as if it had heard. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: words are magic. That’s why you’ve got to be careful with them. Merlin is an eagle with a wizard hat, and he isn’t careful with them. He’s got too many. Today’s the Flower Parade, and he’s in charge, up at the top of the clock tower. “LEFT!” he shouts. “The OTHER left! Dot number nine, you’re LATE!” From up there, everybody looks like a dot. Dot number nine is the baker. He’s got a name. It’s Tom. But you can’t see that from a clock tower.',
  '{name} climbs all the way up the stairs. “Merlin, I’ve got a message from the ants. They say that the parade...” “Not NOW,” says Merlin. “Can’t you see that I’m busy? I’ve got a hundred problems, and they’re all BIG.” He looks at his Big Book of Plans. It’s got spells at the back. “What I need,” he says, “is to make my problems smaller.” And he starts to turn the pages. “I think that it’s quite important,” says {name}. “Everybody thinks that,” says Merlin.',
  '“Wait,” says {name}. “There’s some tiny writing at the bottom.” “I don’t read TINY writing,” says Merlin. He spreads his wings. “Little and less, and less and wee, make my biggest problem small as a pea!” Now, magic does just what you ask. It looked all around the town for Merlin’s biggest problem. And then it stopped, and it looked at Merlin. ZING! You could say that it was rude. You couldn’t say that it was wrong.',
  'When the smoke clears, there’s no Merlin. “Merlin?” says {name}. “DOWN HERE!” shouts a voice, so loud that the windows shake. {name} looks down. On the page of the book, there’s an eagle, with a hat, and a cape, and he’s exactly as big as a ladybug. “WHO,” roars the tiny eagle, “HAS MADE EVERYTHING SO LARGE?” “I don’t think that it’s everything,” says {name}, as kindly as possible.',
  '“This changes nothing,” says Merlin. “I’m still in charge. I’ll fly down, and I’ll tell them all what to do.” He jumps off the book. But he doesn’t weigh anything now. One little breeze comes by, and it takes him, tail over beak, out of the window. “LEFT!” he shouts at the wind. “I said LEFT!” The wind has never listened to anybody. “WAIT for me!” shouts {name}, and runs down all three hundred steps.',
  'He lands, bump, on something soft. It’s moss. All around him, the grass goes up and up, like a green forest. In front of him is a drop of dew, as round and as big as a house, and it’s got the whole sky in it, upside down. Merlin’s flown over this lawn every day of his life. “Has all this been here the whole TIME?” he says. And then he finds that he’s whispering. From the clock tower, he’d always put it down in his book as “green bit.”',
  'Along comes a line of ants, each with a crumb on its back. “HALT!” shouts Merlin. “You’re doing that all wrong! Big crumbs at the BACK!” The ants go around him, as if he’s a stone. One old ant, in an apron, stops to look. She’s a head taller than he is. “Are you lost, dear?” she says. “I’m MERLIN!” says Merlin. “I’m in CHARGE!” “Of what?” says the ant. And he can’t think of a single thing. “Never mind,” says the ant. “You look hungry. Come and have some crumb.”',
  'It’s nice in the ant’s kitchen. There’s soup, and a hundred grandchildren, and they all want to touch his hat. But nobody looks happy. “It’s the parade,” says Granny Ant. “Somebody’s put it on OUR road. There’ll be boots, and wheels, and an elephant. It’ll come straight through the roof. We sent a message with that nice child, but the eagle in charge was too busy to listen.” Merlin puts down his crumb. He isn’t hungry. “What sort of an eagle would do a thing like that?” says the smallest ant. Merlin pulls his hat down over his eyes.',
  'BOOM. The soup jumps in the bowls. BOOM. It’s the elephant, at the front of the parade. Merlin runs out into the middle of the road. “STOP!” he shouts, in his very biggest voice. And everybody hears him. They all look up at the clock tower. “He’s shouting again,” says the baker. “He’s always shouting,” says the elephant. “Best to just keep going.” BOOM. BOOM. That’s the trouble with shouting all the time. When you really need it, there isn’t any left.',
  '“Then I’ll just have to be big again,” says Merlin. “Large and larger, high and tall, make this thing not small at all!” ZING! But magic does just what you ask. He’d said “this thing,” and he’d been holding on to his hat. FLUMP. Now there’s an enormous hat in the road, and there’s a very small eagle in the dark underneath. “BOTHER,” says the hat. And the elephant is getting closer. “Is it always like this,” says the smallest ant, “being in charge?”',
  'The hat lifts up, and light comes in. It’s {name}, who’s run down three hundred steps. Merlin opens his beak to say, “What TIME do you call this?” But then he looks at Granny Ant, and he shuts it. He starts again. “I was wrong,” says the very small eagle, in a very small voice. “You tried to tell me about the ants. I didn’t listen. I need some help, {name}. Please.” It’s the first quiet thing that he’s said all day. {name} hears every word.',
  'The elephant stops, with one big foot in the air. {name} holds up a hand, as high as it’ll go, and there’s Merlin on it, next to Granny Ant. “Go on,” whispers {name}. “Don’t give orders. Just tell them.” So Merlin does. He tells them about the kitchen, and the soup, and the hundred grandchildren. “There’s a whole town down here,” he says. “I never saw it. I was too high up.” Nobody says a word. Then the elephant puts her foot down, somewhere else. “Well, why didn’t he SAY?” says the baker. “I think that he just did,” says the elephant.',
  '“So which way should it go?” says {name}. Merlin already knows. He’s got it all worked out. He’s got eleven ideas, and they’re in order. But he takes hold of his beak with one wing, and he waits until they’ve gone down. “What do YOU think?” he asks. Nobody’s ever heard him say that. They all talk at once. “By the river,” says Granny Ant. “The ground’s hard, and the flowers are out.” “I LIKE the river,” says the elephant. It’s a better plan than any of the eleven. Merlin checks. It’s quite a lot better.',
  'And off goes the parade, along the river, under the blossom. The drums go boom, and the elephant dances, and nobody’s soup jumps. Along the top of the wall goes another parade, just an inch high, with petals for flags. Merlin rides on {name}’s shoulder, and he watches all of it. “Tell the baker that he’s doing very well,” he says. “What’s his name?” “It’s Tom,” says {name}. “TOM!” shouts Merlin. “VERY NICE HAT!” Tom has to sit down for a minute.',
  'That evening, they go back up to the Big Book of Plans. “There was that tiny writing,” says {name}. It’s right at the bottom, and it’s far too small for anybody to read. Well, for nearly anybody. Merlin walks down the page, all the way to the corner, and he puts his beak up close. “To undo this spell,” he reads, “ask for help, say please, and listen to the answer.” He looks up. “But I’ve already DONE that,” says Merlin. “Then it’s just been waiting for you to read it,” says {name}. That’s the thing about small print. It’s very patient.',
  'ZING! And there he is, a great big eagle, sitting in the middle of his book. The hat fits. “I’m BACK!” shouts Merlin. Then he sees that he’s bumped the shelf, and he looks down, and he checks very carefully all around his feet before he moves them. “Now, then,” he says. “I’ve got a hundred things to say.” He looks at {name}. “But you go first.” It takes him a lot of effort, but he does it. He even waits for the end. Then he waits a bit longer, in case there’s more.',
  'Merlin’s still bossy. You can’t fix everything with one spell. But every Tuesday, he shuts his book, and he comes down from the clock tower, and he lies on his tummy in the grass. “What’s new?” he says. And Granny Ant tells him, and so do all hundred of the grandchildren, one at a time. He knows all of their names now. He’s got them written down, in very tiny writing. “Green bit” has been crossed out in the book. It says “town” now.',
  'At night, they lie there, and they look up. “The stars look like dots,” says {name}. “Yes,” says Merlin. He’s quiet for a while. “But I expect that they’ve got names. And soup. And a hundred grandchildren.” And high up in the Lumiverse, one more star blinks on, as if it had heard. “Good evening!” shouts Merlin. “WHAT’S NEW?” Goodnight, {name}.',
];

export default {
  id: 'very-small-merlin',
  title: 'The Very Small Merlin',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Merlin the eagle has a hat, a Big Book of Plans, and very strong opinions about your parade. He wants a spell to make his problems smaller. He gets the words a tiny bit wrong. Now he’s the size of a ladybug, but his bossy voice is as big as ever. And the parade is coming right down the road that he’s standing on.',
  lesson:
    'Things look different from down low. Before you tell people what to do, ask them, and listen.',
  artStyle:
    'Lush, highly detailed storybook painting with rich jewel colors and golden light, that zooms down into giant grass, dewdrops and flowers for the small pages. Merlin is one eagle with a white feathered head, a brown body, a purple starry wizard hat and a short purple cape, and he has wings, not hands. From page 4 to page 15 he’s the size of a ladybug, so everything around him is enormous. The ants are glossy and black with tiny aprons. No letters or numbers anywhere, also not in the Big Book of Plans, which shows only drawings.',
  scenes: [
    'High over a town: Merlin the eagle on top of the clock tower in his starry hat and cape, wings on hips, a huge open book before him, pointing bossily at tiny dot-like people below setting up for a parade.',
    'Merlin pacing in front of his Big Book of Plans, feathers ruffled, a line of worried people with questions on the stairs behind; the child holding up a sheet with a drawing of ants and a road; Merlin waving it away with a wing.',
    'Merlin on the tower with wings spread, cape flying, purple swirling sparkles spiraling around him from the open book; the child in the doorway with one hand stretched out, warning him; a tiny footnote-like squiggle at the bottom corner of the page glowing, unnoticed.',
    'A tiny ladybug-sized Merlin on the enormous page of his own book, hat and cape perfect but minuscule, beak wide open shouting; the child’s giant astonished face leaning down like a moon over him.',
    'Merlin trying to fly in a breeze, tumbling head over heels past a dandelion seed the size of an umbrella; the child’s hand reaching; far down, the green lawn like a jungle.',
    'Down in the grass: blades like green towers, a round dewdrop as big as a house beside him reflecting tiny Merlin’s stunned face, hat askew; everything glowing and gorgeous; he’s never seen it before.',
    'Tiny Merlin with a wing up shouting orders at a line of ants carrying big crumbs who simply flow around him; an old ant with an apron stopping, hands on hips, a head taller than he is; ant town of little mud chimneys at the edge of a wide road behind.',
    'Inside a cozy ant kitchen underground lit by a glowworm: Merlin at a tiny table with an enormous crumb, ant children staring at his hat; the old ant pointing out of the round door at the huge road; Merlin’s beak stopped mid-chew.',
    'Outside, ground view: the gigantic parade starting far down the road, elephant feet, drums and flower floats looming like moving mountains; tiny Merlin in the road center, wings up, shouting; dust shaking off the pebbles.',
    'Merlin’s failed magic: waving his wings on a pebble, an enormous full-size purple wizard hat plopping down out of the sky and covering him and half the ants’ chimney tops; only a tip of wing sticking out from the brim; elephant nearer.',
    'The child running up and lifting the brim of the huge hat, face at ground level; tiny Merlin looking up, feathers flat, in the light, very humble; Granny Ant and the ant children behind him.',
    'The elephant with one great foot stopped in mid-air above the road; the child on tiptoe holding up a flat palm with tiny Merlin and Granny Ant on it, to the elephant’s kind eye and big ear; whole parade halted, listening.',
    'Merlin seated on a mushroom facing a circle of ants and parade people all at different sizes, his wings folded, asking, listening; the child drawing a new curvy route in the dirt with a stick; the baker (big) and Granny Ant (small) both pointing.',
    'The glorious parade winding along the shining river among blossoms, elephant with garlands, drums, floats, and marching alongside at the edge on a wall, a tiny ant parade with petals for flags; tiny Merlin riding on the child’s shoulder.',
    'Back on the tower at dusk: tiny Merlin walking across the enormous book page to the bottom corner, bending to the smallest squiggle, his face lighting up; the child leaning close with a lamp.',
    'ZING: Merlin full-size again sitting on the giant book with a shower of purple sparkles, his enormous hat now fitting perfectly, hugging the child with both wings; on the windowsill Granny Ant waving a hanky.',
    'The next week: Merlin lying on his tummy on the lawn, nose to nose with a hundred ant children on a buttercup, his hat upside down as an ant swimming pool; the child lying beside him; an empty clock tower behind.',
    'Night: Merlin and the child on the grass looking up between giant-looking blades, the stars like dots above; one new star blinking on; the tiny lit windows of the ant town glowing at the edge of the lawn.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'Merlin is very upset. What should {name} say: “You’re still you,” or “I like your tiny hat”?',
      options: [
        {
          icon: '💜',
          label: 'You’re still you',
          line: '“You’re still you,” says {name}. “I KNOW I am,” says Merlin. “There’s just LESS of it.”',
        },
        {
          icon: '🎩',
          label: 'I like your hat',
          line: '“I like your tiny hat,” says {name}. “It’s the SAME hat,” says Merlin, but he stands up a bit straighter.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'The parade is coming. What should {name} do: stand in front of it and wave, or talk to the elephant?',
      options: [
        {
          icon: '👐',
          label: 'Stand and wave',
          line: '{name} stands well in front, with both arms up. The elephant can’t help but see.',
        },
        {
          icon: '🐘',
          label: 'Talk to the elephant',
          line: '“Excuse me!” {name} calls up to the elephant. “Somebody small needs a word.”',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['tiny-world', 'oops-to-wow'],
} satisfies StarterStory;
