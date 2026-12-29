import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Uh-oh. The moon is GREEN.',
  '“I need your eyes,” says Nova.',
  'A purple pond! A green hat!',
  'It isn’t wet. It isn’t paint!',
  '“YOU’RE green!” “I’m a FROG.”',
  'WOOF! Green. BONG! Purple. Hmm!',
  'There it goes! After it!',
  'Everybody shouts. SPLASH! SPLASH!',
  '“Too loud!” says Nova. She hides.',
  '“Hush. Sit down. Give it room.”',
  'They wait. Somebody peeks out.',
  '“I’m sorry,” says the little light.',
  '“Breathe in. Slow. Breathe out.”',
  'Up goes Wisp! The colors go, too!',
  '“WISP!” Here come Mom and Dad!',
  'They dance. Nobody makes a sound.',
  '“Case closed,” says Nova. Snap!',
  'Hello, Wisp! Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. Every color has a place where it belongs. Grass is green. The sky is blue. And the moon is NOT green. But tonight, it is. This is a job for Nova.',
  '{name} comes up to Nova’s office. “I smell a mystery,” says Nova. “It smells a bit like limes. My whiskers can feel things that eyes can’t. But you’re good at looking. Will you help me?” “YES,” says {name}.',
  'It isn’t just the moon! The pond is purple. The mailbox is green, and it GLOWS. The mayor runs out in her nightgown. She’s a goose, and she’s very upset. “Look at my HAT!” she says. “It was a QUIET hat!”',
  'Clue number one. {name} touches the green, but it isn’t wet. It doesn’t come off. It isn’t paint at all! It’s a bit warm, and it tingles. “It’s LIGHT,” says Nova. “Somebody has been spilling light.”',
  '“AHA!” says Nova. There’s somebody by the pond, and he’s GREEN. “You did it!” says Nova. “Your hands are green! Your FACE is green!” “I’m a frog,” says the frog. “I’m always this color. It’s ten o’clock at night.”',
  '{name} thinks hard. There’s a splash by the barking dog. There’s a splash by the clock that goes BONG. There’s a splash by the door that slams. “They’re all LOUD places!” says {name}. “Somebody got a fright!”',
  'Then something moves! It’s small, and it glows, and it goes around the corner, ZIP! “After it!” shouts Nova. They run. CRASH go the cans! And SPLASH! A whole street turns green.',
  'Now everybody wakes up. They all come out, with nets and pots. “GET IT!” they shout. BANG, BANG, BANG! It’s a terrible idea. SPLASH! The whole town turns green, and pink, and purple. Even the milk. Even the MAYOR.',
  'It’s too much noise. Nova goes under a cart, and she makes herself small. {name} lies down, too, but not too close. “I don’t like it when people grab,” says Nova. “I need some room.” Then she stops. “OH,” says Nova.',
  '“Everybody, STOP,” says Nova. “Put down the nets. Nobody shout. Nobody point. Would YOU come out, if a crowd was yelling at you?” Everybody thinks about it. “No,” says the mayor. So they all sit down, and they hush.',
  'They sit on the steps. They don’t look. Nova yawns, on purpose, to show that nobody’s in a hurry. They wait, and wait. Then a small light comes out from behind the barrel. It’s as long as a scarf. It has two round eyes.',
  '“I’m sorry about the moon,” whispers the light. “I’m Wisp. When I’m scared, my colors come out. I can’t stop it.” Drip, goes a drop of green. “I’m a northern light. I lost my mom and dad. Everybody kept SHOUTING.”',
  '“I can’t stop the shaking,” says Wisp. “Don’t STOP it,” says Nova. “Just make it slow. Breathe in. Now, breathe out.” Wisp tries. The shaking gets slower. It gets longer. It isn’t a shake now. It’s a WAVE.',
  'Up goes Wisp, over the roofs, slow and smooth. And all of the lost colors go up, too! The green comes off the moon. The purple comes out of the pond. Wisp gets longer, and brighter, and BIGGER.',
  'Far away, somebody sees that light. And over the mountains they come, two great, long ribbons of green and gold. “WISP!” It’s Mom and Dad! They wrap around Wisp, and around and around. It’s the biggest hug in the sky.',
  'Then the three lights dance, just to say thank you. The whole town lies down to watch. Nobody shouts, and nobody points. “Oooh,” says the frog, but he says it very, very softly.',
  '“Case closed,” says Nova, and she shuts her notebook. Snap! “Who did it?” says {name}. “Nobody did it,” says Nova. “Somebody was only scared.” Then she holds out her cape. “You can hold it,” she says. “You don’t even have to ask.”',
  'Now, on some nights, a bit of green waves over the roofs. It’s only Wisp, saying hello. Nova waves her tail. And high up in the Lumiverse, a new star blinks on. It’s white. Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: colors know where they live. Green lives on grass, and on frogs, and on the last bit of a watermelon. It doesn’t live on the moon. But on Thursday night, at nine o’clock, the moon came up, and it was as green as a pickle. Somebody had painted it. This was a job for Nova.',
  '“You took your time,” says Nova, when {name} comes in. “I’ve got the whiskers, and I can feel a clue in the dark. But you’ve got the eyes. Somebody has painted the moon, and I want to know who, and I want to know why.” She shuts her notebook, snap. “And don’t touch my cape without asking.”',
  'It turns out that it isn’t only the moon. The pond has gone purple. The mailbox is bright green, and it’s glowing. And here comes the mayor, in her nightgown, running, and she’s a goose, so there’s a lot of flapping. “My HAT!” she honks. “Look at it! It was a nice quiet hat! Now it’s SHOUTING!”',
  '“Clue number one,” says {name}, and holds the flashlight close. The green isn’t wet. It doesn’t come off on your finger, and it doesn’t smell of paint. It’s warm, and it tingles a bit, like a foot that’s been asleep. Nova puts one whisker on it. The whisker hums. “This isn’t paint,” she says slowly. “This is LIGHT. Somebody has been spilling light.”',
  '“AHA!” says Nova. By the pond, there’s somebody with green hands, green feet, and a green face. “Caught you!” she says. “You’re green all over!” “I’m a frog,” says the frog. “I’m ALWAYS green all over.” Nova looks at him for a while. “That’s just what a green person would say,” she says. “I’d like to go to bed,” says the frog.',
  '{name} puts a button down for every splash, and then sits back to look. “There’s one next to the dog who barks,” says {name}. “There’s one under the clock, and that goes BONG. And there’s one by the door that slams. Nova, those are all places where you’d JUMP.” Nova’s whiskers go up. “So it isn’t somebody who’s being naughty,” she says. “It’s somebody who’s being startled.”',
  'Just then, something goes past the end of the alley. It’s small, and fast, and it’s shining. “STOP!” shouts Nova. “In the name of ME!” They run after it. CRASH go the garbage cans. BANG goes the gate. And with every crash and every bang, there’s another splash. The bakery turns green. The church turns purple. Both sides of the street are glowing like a fairground.',
  'By now, everybody’s awake. They all come out in their slippers, with nets, and pots, and one very large ladle. “THERE it is! GET it! CATCH it!” they shout, all at once. It’s the worst thing that they could have done. SPLASH! SPLASH! SPLASH! It goes off like fireworks. The mayor’s green down one side.',
  'It’s too loud, and there are too many hands. Nova goes under a cart, and she wraps her tail around herself. {name} lies down on the ground, but not too close. {name} knows how Nova is. “When everybody comes at me,” says Nova, “I don’t want to come out. I want to go up a tree. And if anybody GRABS me...” Then she stops, and her eyes get very big. “Oh,” says Nova. “OH.”',
  '“STOP,” says Nova, and because she says it quietly, everybody does. “Put down the nets, please. And the ladle. We’re not catching it. If a whole town was running at YOU with a ladle, would you come out?” The people look at each other. So {name} goes around and blows out the lanterns. They all sit down on the cold ground, and nobody says a word.',
  'They sit down on some quiet steps, and they look the other way. That’s the hard part. Nova yawns, to show that nobody’s in a hurry. A long time goes by. And then, from behind the rain barrel, comes a glow. It’s a thin little ribbon of light, about as long as a scarf, with two round, worried eyes. And it’s shaking.',
  '“I’m sorry about the moon,” it whispers. “I bumped into it. And I’m sorry about the hat.” Drip, goes a drop of green. “I’m Wisp. When I get nervous, my colors fall out, and I can’t stop them. And then people shout, and I get MORE nervous.” It’s a baby northern light. Northern lights dance in the sky, way up in the cold. Wisp was dancing at the back, and turned the wrong way, and got lost.',
  '“I keep trying to stop shaking,” says Wisp, “and it only makes it worse.” “Then don’t stop it,” says Nova. “Just slow it down. I do this when there’s thunder. Breathe in, right to the end of your tail. Now, out.” Wisp breathes. The shaking gets slower, and longer, and smoother. And {name} sees what it is. “That isn’t shaking anymore,” says {name}. “That’s DANCING.”',
  'Wisp goes up over the roofs, in one long, slow curve. And then all of the spilled colors begin to lift. The purple comes up out of the pond like a sigh. The green slides off the mailbox, and the milk, and the mayor. And last of all, the moon turns white again. Every drop goes back to Wisp, and Wisp gets longer, and brighter, until the ribbon goes right across the town.',
  'And because Wisp is so bright now, somebody far away can see it. Over the mountains comes a glow. Then comes another one. “WISP!” They come down over the town like two great curtains, and they wrap around their baby, and around, and around, until you can’t see who’s who.',
  'Then all three lights dance, for the whole town, to say thank you. Everybody lies down in the square to watch, on blankets, and coats, and each other. Nobody shouts. “Ooooh,” they all go, but they do it in a whisper. The frog has made popcorn. He gives the first bit to Nova. “No hard feelings,” he says.',
  'It’s nearly morning when they get back to the office. Nova takes out her notebook. “The moon wasn’t painted,” she says. “It was only bumped into, by somebody small, on a bad night. Case closed.” Snap. She looks at {name} for a while. Then she holds out one corner of her cape. “Go on,” she says. “Good work. You can hold it all the way home.”',
  'So if you ever see a bit of green wave at you from the edge of the sky, don’t shout, and don’t point. Just wave back, nice and slowly. It’s only Wisp, saying hello. And high up in the Lumiverse, one more star blinks on. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: colors know where they live. Green lives on grass, and on frogs, and on the last bit of a watermelon. It doesn’t live on the moon. But on Thursday night, at nine o’clock, the moon came up, and it was as green as a pickle. Somebody had PAINTED it. This was a job for Nova.',
  '“You took your time,” says Nova, when {name} comes in. {name} took four minutes. “Here’s how we’ll do it. I’ve got the whiskers, and I can feel a clue in the dark. But you’ve got the eyes. Somebody has painted the moon, and I want to know who, and I want to know why.” She shuts her notebook, snap. “And don’t touch my cape without asking.”',
  'It turns out that it isn’t only the moon. The pond has gone purple. The mailbox is bright green, and it’s glowing. And here comes the mayor, in her nightgown, running, and she’s a goose, so there’s a lot of flapping. “My HAT!” she honks. “Look at it! It was a nice quiet hat! Now it’s SHOUTING!” {name} draws a picture of the hat, for the notebook.',
  '“Clue number one,” says {name}, and holds the flashlight close. The green isn’t wet. It doesn’t come off on your finger, and it doesn’t smell of paint. It’s warm, and it tingles a bit, like a foot that’s been asleep. Nova puts one whisker on it. The whisker hums. “This isn’t paint,” she says slowly. “This is LIGHT. Somebody has been spilling light all over my town.”',
  '“AHA!” says Nova. By the pond, there’s somebody with green hands, green feet, and a green face. “Caught you!” she says. “You’re green all over!” “I’m a frog,” says the frog. “I’m ALWAYS green all over.” Nova looks at him for a while. “That’s just what a green person would say,” she says. “I’d like to go to bed,” says the frog.',
  '{name} puts a button down for every splash, and then sits back to look. “There’s one next to the dog who barks,” says {name}. “There’s one under the clock, and that goes BONG. And there’s one by the door that slams. Nova, those are all places where you’d JUMP.” Nova’s whiskers go up. “So it isn’t somebody who’s being naughty,” she says. “It’s somebody who’s being startled.”',
  'Just then, something goes past the end of the alley. It’s small, and fast, and it’s shining. “STOP!” shouts Nova. “In the name of ME!” They run after it. CRASH go the garbage cans. BANG goes the gate. And with every crash and every bang, there’s another splash. The bakery turns green. The church turns purple. Both sides of the street are glowing like a fairground.',
  'By now, everybody’s awake. They all come out in their slippers, with nets, and pots, and one very large ladle. “THERE it is! GET it! CATCH it!” they shout, all at once. It’s the worst thing that they could have done. SPLASH! SPLASH! SPLASH! It goes off like fireworks. The roofs turn pink. The milk turns blue. The mayor’s green down one side.',
  'It’s too loud, and there are too many hands. Nova goes under a cart, and she wraps her tail around herself. {name} lies down on the ground, but not too close. {name} knows how Nova is. “When everybody comes at me,” says Nova, “I don’t want to come out. I want to go up a tree. And if anybody GRABS me...” Then she stops, and her eyes get very big. “Oh,” says Nova. “OH. We’ve been doing this all wrong.”',
  '“STOP,” says Nova, and because she says it quietly, everybody does. “Put down the nets, please. And the ladle. We’re not catching it. If a whole town was running at YOU with a ladle, would you come out?” The people look at each other. “I’d leak, too,” says the frog. So {name} goes around and blows out the lanterns. They all sit down on the cold ground, and nobody says a word.',
  'They sit down on some quiet steps, and they look the other way. That’s the hard part. Nova yawns, to show that nobody’s in a hurry. A long time goes by. “Don’t look,” says Nova, without moving her mouth. “I’m not,” says {name}, without moving either. And then, from behind the rain barrel, comes a glow. It isn’t a robber. It isn’t even big. It’s a thin little ribbon of light, about as long as a scarf, with two round, worried eyes. And it’s shaking.',
  '“I’m sorry about the moon,” it whispers. “I bumped into it. And I’m sorry about the hat.” Drip, goes a drop of green. “I’m Wisp. When I get nervous, my colors fall out, and I can’t stop them. And then people shout, and I get MORE nervous.” It’s a baby northern light. Those are the big ribbons of color that dance in the sky, way up where it’s cold. Wisp was dancing at the back, and turned the wrong way, and got lost.',
  '“I keep trying to stop shaking,” says Wisp, “and it only makes it worse.” “Then don’t stop it,” says Nova. “Just slow it down. I do this when there’s thunder. Breathe in, right to the end of your tail. Now, out.” Wisp breathes. The shaking gets slower, and longer, and smoother. And {name} sees what it is. “That isn’t shaking anymore,” says {name}. “That’s DANCING.”',
  'Wisp goes up over the roofs, in one long, slow curve. And then all of the spilled colors begin to lift. The purple comes up out of the pond like a sigh. The green slides off the mailbox, and the milk, and the mayor. And last of all, the moon turns white again. Every drop goes back to Wisp, and Wisp gets longer, and brighter, until the ribbon goes right across the town.',
  'And because Wisp is so bright now, somebody far away can see it. Over the mountains comes a glow. Then comes another one. They’re as long as rivers, green, and rose, and gold, and they’ve been looking all night long. “WISP!” They come down over the town like two great curtains, and they wrap around their baby, and around, and around, until you can’t see who’s who.',
  'Then all three lights dance, for the whole town, to say thank you. Everybody lies down in the square to watch, on blankets, and coats, and each other. Nobody shouts. Nobody bangs a pot. “Ooooh,” they all go, but they do it in a whisper. The frog has made popcorn. He gives the first bit to Nova. “No hard feelings,” he says. “I’m sorry that I said you were green,” says Nova. “I AM green,” says the frog.',
  'It’s nearly morning when they get back to the office. Nova takes out her notebook. “The moon wasn’t painted,” she says. “It was only bumped into, by somebody small, on a bad night. Case closed.” Snap. She looks at {name} for a while. Then she holds out one corner of her cape. “Go on,” she says. “Good work. You can hold it all the way home.”',
  'So if you ever see a bit of green wave at you from the edge of the sky, don’t shout, and don’t point. Just wave back, nice and slowly. It’s only Wisp, saying hello. And high up in the Lumiverse, one more star blinks on. It’s a plain white one. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: colors know where they live. Green lives on grass, and on frogs, and on the last bit of a watermelon. It doesn’t live on the moon. But on Thursday night, at nine o’clock, the moon came up, and it was as green as a pickle. Somebody had PAINTED it. This was a job for Nova. She’s a cat, and she’s purple, and she’s never once lost a mystery, except for the one about the missing tuna, and she doesn’t discuss that.',
  '“You took your time,” says Nova, when {name} comes in. {name} took four minutes. “Here’s how we’ll do it. I’ve got the whiskers, and I can feel a clue in the dark. But you’ve got the eyes. Somebody has painted the moon, and I want to know who, and I want to know why.” She shuts her notebook, snap. “And don’t touch my cape without asking.” “Can I touch your cape?” asks {name}. Nova thinks about it. “One corner,” she says.',
  'It turns out that it isn’t only the moon. The pond has gone purple. The mailbox is bright green, and it’s glowing. And here comes the mayor, in her nightgown, running, and she’s a goose, so there’s a lot of flapping. “My HAT!” she honks. “Look at it! It was a nice quiet hat! Now it’s SHOUTING!” {name} draws a picture of the hat, for the notebook.',
  '“Clue number one,” says {name}, and holds the flashlight close. The green isn’t wet. It doesn’t come off on your finger, and it doesn’t smell of paint. It’s warm, and it tingles a bit, like a foot that’s been asleep. Nova puts one whisker on it. The whisker hums. “This isn’t paint,” she says slowly. “This is LIGHT. Somebody has been spilling light all over my town.” Now, who’d do that? You can’t buy light by the bucket. {name} has asked.',
  '“AHA!” says Nova. By the pond, there’s somebody with green hands, green feet, and a green face. “Caught you!” she says. “You’re green all over!” “I’m a frog,” says the frog. “I’m ALWAYS green all over.” Nova looks at him for a while. “That’s just what a green person would say,” she says. “I’d like to go to bed,” says the frog. {name} writes, “Not the frog,” and underlines it. Nova reads it upside down. “I said PROBABLY,” she says.',
  '{name} puts a button down for every splash, and then sits back to look. “There’s one next to the dog who barks,” says {name}. “There’s one under the clock, and that goes BONG. And there’s one by the door that slams. Nova, those are all places where you’d JUMP.” Nova’s whiskers go up. “So it isn’t somebody who’s being naughty,” she says. “It’s somebody who’s being startled.”',
  'Just then, something goes past the end of the alley. It’s small, and fast, and it’s shining. “STOP!” shouts Nova. “In the name of ME!” They run after it. CRASH go the garbage cans. BANG goes the gate. And with every crash and every bang, there’s another splash. The bakery turns green. The church turns purple. Both sides of the street are glowing like a fairground. You’d think that a detective would notice something about that. She does. But it takes her two more streets.',
  'By now, everybody’s awake. They all come out in their slippers, with nets, and pots, and one very large ladle. “THERE it is! GET it! CATCH it!” they shout, all at once. It’s the worst thing that they could have done. SPLASH! SPLASH! SPLASH! It goes off like fireworks. The roofs turn pink. The milk turns blue. The mayor’s green down one side. “Which side?” says the mayor. “Your good one,” says the frog.',
  'It’s too loud, and there are too many hands. Nova goes under a cart, and she wraps her tail around herself. {name} lies down on the ground, but not too close. {name} knows how Nova is. “When everybody comes at me,” says Nova, “I don’t want to come out. I want to go up a tree. And if anybody GRABS me...” Then she stops, and her eyes get very big. “Oh,” says Nova. “OH. We’ve been doing this all wrong.”',
  '“STOP,” says Nova, and because she says it quietly, everybody does. “Put down the nets, please. And the ladle. We’re not catching it. If a whole town was running at YOU with a ladle, would you come out?” The people look at each other. “I’d leak, too,” says the frog. So {name} goes around and blows out the lanterns. They all sit down on the cold ground, and nobody says a word. It’s surprisingly nice. The baker says later that he hadn’t sat down since March.',
  'They sit down on some quiet steps, and they look the other way. That’s the hard part. Nova yawns, to show that nobody’s in a hurry. A long time goes by. “Don’t look,” says Nova, without moving her mouth. “I’m not,” says {name}, without moving either. And then, from behind the rain barrel, comes a glow. It isn’t a robber. It isn’t even big. It’s a thin little ribbon of light, about as long as a scarf, with two round, worried eyes. And it’s shaking. Every time that it shakes, a drop of green falls off.',
  '“I’m sorry about the moon,” it whispers. “I bumped into it. And I’m sorry about the hat.” Drip, goes a drop of green. “I’m Wisp. When I get nervous, my colors fall out, and I can’t stop them. And then people shout, and I get MORE nervous.” It’s a baby northern light. Those are the big ribbons of color that dance in the sky, way up where it’s cold. Wisp was dancing at the back, and turned the wrong way, and got lost.',
  '“I keep trying to stop shaking,” says Wisp, “and it only makes it worse.” “Then don’t stop it,” says Nova. “Just slow it down. I do this when there’s thunder. Breathe in, right to the end of your tail. Now, out.” Wisp breathes. The shaking gets slower, and longer, and smoother. And {name} sees what it is. “That isn’t shaking anymore,” says {name}. “That’s DANCING.” And not one single drop falls off.',
  'Wisp goes up over the roofs, in one long, slow curve. And then all of the spilled colors begin to lift. The purple comes up out of the pond like a sigh. The green slides off the mailbox, and the milk, and the mayor. And last of all, the moon turns white again. Every drop goes back to Wisp, and Wisp gets longer, and brighter, until the ribbon goes right across the town.',
  'And because Wisp is so bright now, somebody far away can see it. Over the mountains comes a glow. Then comes another one. They’re as long as rivers, green, and rose, and gold, and they’ve been looking all night long. “WISP!” They come down over the town like two great curtains, and they wrap around their baby, and around, and around, until you can’t see who’s who. Nova has something in her eye. “It’s only dust,” she says. It’s a lot of dust. She has to borrow {name}’s sleeve.',
  'Then all three lights dance, for the whole town, to say thank you. Everybody lies down in the square to watch, on blankets, and coats, and each other. Nobody shouts. Nobody bangs a pot. “Ooooh,” they all go, but they do it in a whisper. The frog has made popcorn. He gives the first bit to Nova. “No hard feelings,” he says. “I’m sorry that I said you were green,” says Nova. “I AM green,” says the frog.',
  'It’s nearly morning when they get back to the office. Nova takes out her notebook. “The moon wasn’t painted,” she says. “It was only bumped into, by somebody small, on a bad night. Case closed.” Snap. She looks at {name} for a while. Then she holds out one corner of her cape. “Go on,” she says. “Good work. You can hold it all the way home.” From Nova, that’s about the same as fireworks.',
  'So if you ever see a bit of green wave at you from the edge of the sky, don’t shout, and don’t point. Just wave back, nice and slowly. It’s only Wisp, saying hello. And high up in the Lumiverse, one more star blinks on. It’s a plain white one. Nova checks it, twice, with her whiskers. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: colors know where they live. Green lives on grass, and on frogs, and on the last bit of a watermelon. It doesn’t live on the moon. But on Thursday night, at nine o’clock, the moon came up, and it was as green as a pickle. Somebody had PAINTED it. This was a job for Nova. She’s a cat, and she’s purple, and she’s never once lost a mystery, except for the one about the missing tuna, and she doesn’t discuss that.',
  '“You took your time,” says Nova, when {name} comes in. {name} took four minutes. “Here’s how we’ll do it. I’ve got the whiskers, and I can feel a clue in the dark. But you’ve got the eyes. Somebody has painted the moon, and I want to know who, and I want to know why.” She shuts her notebook, snap. “And don’t touch my cape without asking.” “Can I touch your cape?” asks {name}. Nova thinks about it. “One corner,” she says.',
  'It turns out that it isn’t only the moon. The pond has gone purple. The mailbox is bright green, and it’s glowing. And here comes the mayor, in her nightgown, running, and she’s a goose, so there’s a lot of flapping. “My HAT!” she honks. “Look at it! It was a nice quiet hat! Now it’s SHOUTING!” {name} draws a picture of the hat, for the notebook. “Did your hat have any enemies?” asks Nova. The mayor says that she’ll make a list.',
  '“Clue number one,” says {name}, and holds the flashlight close. The green isn’t wet. It doesn’t come off on your finger, and it doesn’t smell of paint. It’s warm, and it tingles a bit, like a foot that’s been asleep. Nova puts one whisker on it. The whisker hums. “This isn’t paint,” she says slowly. “This is LIGHT. Somebody has been spilling light all over my town.” Now, who’d do that? You can’t buy light by the bucket. {name} has asked.',
  '“AHA!” says Nova. By the pond, there’s somebody with green hands, green feet, and a green face. “Caught you!” she says. “You’re green all over!” “I’m a frog,” says the frog. “I’m ALWAYS green all over.” Nova looks at him for a while. “That’s just what a green person would say,” she says. “I’d like to go to bed,” says the frog. {name} writes, “Not the frog,” and underlines it. Nova reads it upside down. “I said PROBABLY,” she says.',
  '{name} puts a button down for every splash, and then sits back to look. “There’s one next to the dog who barks,” says {name}. “There’s one under the clock, and that goes BONG. And there’s one by the door that slams. Nova, those are all places where you’d JUMP.” Nova’s whiskers go up. “So it isn’t somebody who’s being naughty,” she says. “It’s somebody who’s being startled.” “I once got such a fright that I lost half of my tail fluff,” she adds. “But I didn’t leave it on people’s HATS.”',
  'Just then, something goes past the end of the alley. It’s small, and fast, and it’s shining. “STOP!” shouts Nova. “In the name of ME!” They run after it. CRASH go the garbage cans. BANG goes the gate. And with every crash and every bang, there’s another splash. The bakery turns green. The church turns purple. Both sides of the street are glowing like a fairground. You’d think that a detective would notice something about that. She does. But it takes her two more streets.',
  'By now, everybody’s awake. They all come out in their slippers, with nets, and pots, and one very large ladle. “THERE it is! GET it! CATCH it!” they shout, all at once. It’s the worst thing that they could have done. SPLASH! SPLASH! SPLASH! It goes off like fireworks. The roofs turn pink. The milk turns blue. The mayor’s green down one side. “Which side?” says the mayor. “Your good one,” says the frog.',
  'It’s too loud, and there are too many hands. Nova goes under a cart, and she wraps her tail around herself. {name} lies down on the ground, but not too close. {name} knows how Nova is. “When everybody comes at me,” says Nova, “I don’t want to come out. I want to go up a tree. And if anybody GRABS me...” Then she stops, and her eyes get very big. “Oh,” says Nova. “OH. We’ve been doing this all wrong.” It isn’t easy for Nova to say that. She says it again, to see if it gets any easier. It doesn’t.',
  '“STOP,” says Nova, and because she says it quietly, everybody does. “Put down the nets, please. And the ladle. We’re not catching it. If a whole town was running at YOU with a ladle, would you come out?” The people look at each other. “I’d leak, too,” says the frog. So {name} goes around and blows out the lanterns. They all sit down on the cold ground, and nobody says a word. It’s surprisingly nice. The baker says later that he hadn’t sat down since March.',
  'They sit down on some quiet steps, and they look the other way. That’s the hard part. Nova yawns, to show that nobody’s in a hurry. A long time goes by. “Don’t look,” says Nova, without moving her mouth. “I’m not,” says {name}, without moving either. And then, from behind the rain barrel, comes a glow. It isn’t a robber. It isn’t even big. It’s a thin little ribbon of light, about as long as a scarf, with two round, worried eyes. And it’s shaking. Every time that it shakes, a drop of green falls off.',
  '“I’m sorry about the moon,” it whispers. “I bumped into it. And I’m sorry about the hat.” Drip, goes a drop of green. “I’m Wisp. When I get nervous, my colors fall out, and I can’t stop them. And then people shout, and I get MORE nervous.” It’s a baby northern light. Those are the big ribbons of color that dance in the sky, way up where it’s cold. Wisp was dancing at the back, and turned the wrong way, and got lost. “I once got lost in a paper bag,” says Nova kindly. She’s never told anybody that before.',
  '“I keep trying to stop shaking,” says Wisp, “and it only makes it worse.” “Then don’t stop it,” says Nova. “Just slow it down. I do this when there’s thunder. Breathe in, right to the end of your tail. Now, out.” Wisp breathes. The shaking gets slower, and longer, and smoother. And {name} sees what it is. “That isn’t shaking anymore,” says {name}. “That’s DANCING.” And not one single drop falls off.',
  'Wisp goes up over the roofs, in one long, slow curve. And then all of the spilled colors begin to lift. The purple comes up out of the pond like a sigh. The green slides off the mailbox, and the milk, and the mayor. And last of all, the moon turns white again. Every drop goes back to Wisp, and Wisp gets longer, and brighter, until the ribbon goes right across the town. “I might miss it, a bit,” says the mayor, looking at her hat. “It had started to grow on me.”',
  'And because Wisp is so bright now, somebody far away can see it. Over the mountains comes a glow. Then comes another one. They’re as long as rivers, green, and rose, and gold, and they’ve been looking all night long. “WISP!” They come down over the town like two great curtains, and they wrap around their baby, and around, and around, until you can’t see who’s who. Nova has something in her eye. “It’s only dust,” she says. It’s a lot of dust. She has to borrow {name}’s sleeve.',
  'Then all three lights dance, for the whole town, to say thank you. Everybody lies down in the square to watch, on blankets, and coats, and each other. Nobody shouts. Nobody bangs a pot. “Ooooh,” they all go, but they do it in a whisper. The frog has made popcorn. He gives the first bit to Nova. “No hard feelings,” he says. “I’m sorry that I said you were green,” says Nova. “I AM green,” says the frog.',
  'It’s nearly morning when they get back to the office. Nova takes out her notebook. “The moon wasn’t painted,” she says. “It was only bumped into, by somebody small, on a bad night. Case closed.” Snap. She looks at {name} for a while. Then she holds out one corner of her cape. “Go on,” she says. “Good work. You can hold it all the way home.” From Nova, that’s about the same as fireworks.',
  'So if you ever see a bit of green wave at you from the edge of the sky, don’t shout, and don’t point. Just wave back, nice and slowly. It’s only Wisp, saying hello. And high up in the Lumiverse, one more star blinks on. It’s a plain white one. Nova checks it, twice, with her whiskers. Goodnight, {name}.',
];

export default {
  id: 'case-of-the-green-moon',
  title: 'The Case of the Green Moon',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Somebody has painted the moon green. They’ve painted the pond purple, and they’ve done something terrible to the mayor’s hat. Nova the cat is on the case, with her whiskers, her notebook and her very good assistant, {name}. There are clues everywhere. But the more that they chase the painter, the more colorful it gets.',
  lesson:
    'When somebody’s nervous, don’t crowd them. Give them some space, and let them come to you.',
  artStyle:
    'Moody storybook detective night in deep navy and violet, drawn in soft ink with lamplight, with wild splashes of glowing neon green, turquoise and violet light as the only bright color. Nova is one sleek purple cat with long silver whiskers and green eyes, and a small detective’s cape. Wisp, the baby northern light, first seen on page 11, is one ribbon of soft glowing light about as long as a scarf, with two round shy eyes. The frog is one plain green frog in a bathrobe. No letters or numbers anywhere; Nova’s notebook shows only paw prints and drawings.',
  scenes: [
    'A sleeping town at night in blue and violet with a big bright GREEN moon over the rooftops, casting green light; Nova the purple cat in a small cape on a chimney pot, silhouetted, narrowing her eyes at it.',
    'Nova’s tiny attic office with a desk lamp: she’s flicking open a notebook full of paw prints; the child arriving in pajamas with a flashlight and a magnifying glass; rain-blue light at the window with green in it.',
    'The town square: a purple pond, a turquoise statue, a glowing green mailbox, and the mayor goose in a nightgown pointing at her glowing pink-and-green hat; Nova sniffing the edge of a green splash; the child shining the flashlight.',
    'Close-up: the child’s flashlight on a glowing green splash on a wall, Nova’s paw lifted from it perfectly clean and dry; the glow lighting both of their puzzled faces.',
    'A green frog in a bathrobe on a lily pad, blinking in the beam of the child’s flashlight, holding a mug; Nova pointing an accusing paw; everything about the frog ordinary and annoyed.',
    'A map of the town as a little model on the ground: the child laying out buttons where the splashes are; tiny drawings of a barking dog, a slamming door and a clock tower beside them; Nova’s tail curling into a question mark.',
    'A narrow alley: something small and glowing whisking around a corner, leaving a ribbon of turquoise light; Nova mid-leap with claws in, the child running behind with the flashlight, garbage can lids flying.',
    'The whole town out in nightclothes with nets, pots and lanterns, shouting and pointing; the glowing thing a scared streak above them; colors exploding everywhere like fireworks, even the mayor half green; Nova in the middle, paws over her ears.',
    'Nova under a cart in the dark, away from the crowd, her ears flat, tail wrapped around herself, a little shaken; the child lying on the cobbles nearby but not touching her, chin on hands; crowd’s feet and lanterns beyond.',
    'Nova standing on the rim of the fountain with one paw raised, calm and firm, the crowd lowering their nets and pots; the child going from person to person, finger on lips, blowing out lanterns.',
    'A quiet stone stairway in the dark: Nova and the child sitting with their backs half turned, looking the other way on purpose; from behind a rain barrel a thin ribbon of trembling light with two big round shy eyes peeking.',
    'The ribbon of light, Wisp, coiled a little closer on the step, dripping one green drop with embarrassed eyes; the child holding still with an open hand resting on the step; Nova with a very soft face.',
    'Nova demonstrating with one paw on her tummy, eyes closed, breathing; Wisp copying, its ribbon filling and settling in slow, even waves of steady soft green; the child breathing too, smiling.',
    'Wisp rising above the rooftops in one long graceful curve of green and violet, and all the spilled colors peeling up off the pond, the mailbox and the hat to join it like streams of light; townspeople looking up, silent and amazed.',
    'The great curtain of the northern lights coming over the mountains, green, rose and violet, with two huge kind pairs of eyes, bending down to the little ribbon; the child and Nova tiny on a rooftop below.',
    'The whole town lying on blankets in the square looking up at the three lights dancing, the frog in his bathrobe with popcorn, the mayor in her plain hat, everyone quiet and glowing.',
    'Nova’s office at dawn: she’s pressing a paw print into the notebook, case closed; the mayor’s hat on the desk with one tiny glowing green spot left on its brim; the child holding the corner of the cape, allowed.',
    'A calm night later: a normal white moon over the town with one small ribbon of green waving beside it like a hand; Nova and the child waving back from the chimney; one new star shining between them.',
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
      ask: 'Which clue should {name} look at next: the drips, or the tiny humming sound?',
      options: [
        {
          icon: '💧',
          label: 'The drips',
          line: '{name} follows the drips. They zigzag, as if somebody was in a hurry, or in a fright.',
        },
        {
          icon: '👂',
          label: 'The humming',
          line: '{name} listens. The humming stops the second that anybody steps closer.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: '{name} and Nova go to wait, just the two of them. What should {name} do first: whisper hello, or say nothing at all?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper hello',
          line: '“Hello,” whispers {name}, to nobody in particular. Nothing answers. But nothing runs away.',
        },
        {
          icon: '🤲',
          label: 'Say nothing',
          line: '{name} says nothing at all, and sits with two empty hands, where anybody could see them.',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['animal-detectives', 'feelings-as-colors'],
} satisfies StarterStory;
