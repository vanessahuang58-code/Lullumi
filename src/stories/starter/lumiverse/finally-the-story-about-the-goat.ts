import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'PLOMP! It’s Sparky the dragon!',
  '“It was DARK. There was a STORM.”',
  '“The goat was HUGE!” “No, I wasn’t.”',
  '“A hundred PIRATES!” “One duck.”',
  'The smoke goat steps OUT!',
  'MUNCH! It eats the trees!',
  '“Then a HERO came!” Oh, no. TWO of them!',
  '“Tell the TRUE story,” says Winifred.',
  '“I was small. I was lost. I cried.”',
  '“Then a goat came. She sat DOWN.”',
  'Puff! Puff! The pirates fade away.',
  '“She walked me home. It took all night.”',
  '“This is HER backpack,” says Sparky.',
  'The big goat bows. Puff. Good night.',
  '“That’s the BEST story you ever told.”',
  '“Once, there was a cheese,” says Winifred.',
  'Hic! Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. When a dragon tells a story, you can SEE it. It comes out in the smoke. PLOMP! Here’s Sparky now. “Did I ever tell you,” he says, “about the GOAT?” He says that every time. He’s never told it.',
  'Sparky takes a big breath. Out comes the smoke. “It was the darkest night EVER,” he says. And there it is, in the smoke! “There was a storm, as big as the world! And I was SO brave.” In the smoke, there’s a very strong dragon. “That’s me,” says Sparky.',
  '“And THEN,” says Sparky, “there was the GOAT! She was as tall as a MOUNTAIN!” Up in the smoke stands a giant purple goat. “I wasn’t,” says somebody. Out from behind the rock comes a very small goat. She’s got glasses on. “I’m Winifred,” she says. “I’m the goat.”',
  '“There were a hundred PIRATES!” says Sparky. “There was a duck,” says Winifred. “They had SWORDS!” “It had a bill.” “I flew around them, UPSIDE DOWN!” “He fell in a bush.” Up in the smoke, there are pirates everywhere. They look very real.',
  '“And the goat ate a whole SHIP!” says Sparky. “She ate the sails! She ate the MOON!” Too much! It’s too big a story. The smoke can’t hold it. And the giant purple goat puts one foot out of the smoke. THUD. It’s standing on the real grass.',
  'The giant goat’s hungry. MUNCH! It eats the top off a tree. MUNCH! It eats the tent. The smoky pirates jump out, too, and they take all the marshmallows. “Oh, no,” says Sparky. “I made it up, and now it’s REAL!”',
  '“I’ll fix it!” says Sparky. “And THEN, a giant HERO came, and he was even BIGGER!” Out of the smoke comes a giant dragon. It’s got huge muscles. But it’s no help. It treads on the hill. It shows off. “Look at ME!” it roars. Now there are TWO of them.',
  'They hide behind a rock. Hic! Out comes a star. “Only the TRUE story will make them go,” says Winifred. “You know that, Sparky.” Sparky looks at his toes. “I can’t,” he says. “It isn’t any good. I’m not brave in it.”',
  '“It was raining,” says Sparky, very quietly. “It wasn’t a big storm. It was just wet. I was little. I’d just learned to fly, and I got lost. And I wasn’t brave. I sat under a leaf, and I cried.” The new smoke is soft and clear. There’s a very small dragon in it.',
  '“And then,” says Sparky, “a goat came along. She was only small. She looked at me. I had the hiccups, and I’d burned the leaf. Everybody else had run away. But SHE didn’t. She sat right down next to me, in the wet.” “It was only polite,” says Winifred.',
  'Look! Puff! There goes a pirate. Puff! There goes another one. The marshmallows drop on the grass. The more that Sparky tells it true, the smaller they get. “Don’t stop,” whispers {name}. “What did you do THEN?”',
  '“She walked me home,” says Sparky. “It took all NIGHT. She told me stories, so that I wouldn’t be scared. They were very long. They were mostly about cheese. And there WAS a duck.” “I said that there was a duck,” says Winifred.',
  'Sparky takes off his red backpack. It’s old, and it’s got patches. “It’s this one,” he says. “It’s yours. I’ve worn it every single day.” Winifred looks at it. She takes off her glasses. She has to clean them. “You KEPT it,” she says.',
  'The giant goat isn’t a giant now. It’s just as big as Winifred. It looks at her. She looks at it. “You were much better than me,” it says. “Yes,” says Winifred, “but you were very TALL.” And puff! It’s gone, and there’s only the night, and the fire, and the stars.',
  '“Well,” says Sparky. “That’s it. That’s the story about the goat. It isn’t very big.” “It’s the best one that you ever told,” says {name}. “REALLY?” says Sparky. “Better than the one with the exploding cheese?” “Much better,” says {name}. “This one’s got a FRIEND in it.”',
  '“Now it’s MY turn,” says Winifred. “Once, there was a cheese.” “Oh, no,” says Sparky. But he puts his head down on his backpack. There’s no smoke. There are no pirates. It’s a very, very long story. It’s perfect for falling asleep.',
  'Hic! goes Sparky, in his sleep. Out pops a small gold star. It floats up, and up. And high up in the Lumiverse, a new star blinks on. And that really happened. You can ask the goat. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: when a dragon tells a story, you can see it. It comes out of his nose, in the smoke. PLOMP! That’s Sparky, landing on his bottom. “Did I ever tell you,” he says, “about the GOAT?” “No,” says {name}. “Tell it NOW.”',
  'Sparky takes a big breath, and out comes the smoke, pink, and green, and gold. “It was the darkest night that there’s ever been,” he says. And there it is, up in the smoke, all dark. “There was a storm as big as the WORLD. And I was flying right through the middle of it, and I wasn’t scared at ALL.” “Is that you?” asks {name}. “It’s a very good likeness,” says Sparky.',
  '“And THEN,” shouts Sparky, “there she was! The GOAT! She was as tall as a mountain, and she had eyes like FIRE!” And up in the smoke stands an enormous purple goat. “No, I wasn’t,” says somebody. “And I didn’t.” Out from behind the rock comes a very small, very tidy goat, in a shawl. “I’m Winifred. I’m the goat.” Sparky has gone a paler sort of green.',
  '“We were surrounded,” says Sparky, “by a hundred PIRATES!” “It was a duck,” says Winifred, who’s got her knitting out. “They all had SWORDS!” “It had a bill,” says Winifred. “I flew around them, upside DOWN!” “He fell in a bush.” And the more he says, the more smoke there is. Up over the fire, there are a hundred pirates now. {name} can nearly smell them.',
  '“And then the goat ate the whole SHIP!” shouts Sparky. “She ate the sails! She ate the anchor! She’d have eaten the MOON, if I hadn’t...” But there’s something that Sparky forgot. A story only stays in the smoke if it isn’t too big for it. And this one’s got much too big. THUD. An enormous purple hoof comes down, on the real grass. “Sparky,” says {name}, “is it supposed to do that?”',
  '“I’M THE GOAT,” says the goat, in a voice like a mine cart. MUNCH. It eats the top off a pine tree. MUNCH. That was the tent. And out of the smoke come the pirates, all hundred of them, and they go straight for the marshmallows. “I made it all up!” wails Sparky. “I made it up, and it’s come OUT!”',
  '“I’ll make it better,” says Sparky. “I’ll just tell a bigger bit!” “I wouldn’t,” says Winifred. “And THEN,” shouts Sparky, “along came a HERO! He was a dragon, and he was twice as big as the goat!” Out he comes, with muscles like boulders. He’s no help at all. He walks on the hill, and he flattens it. “LOOK AT ME!” he roars, and he looks at himself in the lake. Now there are two of them, and they’re having an argument.',
  'They get down behind a rock. Hic! A little gold star pops out of Sparky. He does that when he’s upset. “They’re made of fibs,” says Winifred. “There’s only one thing that’ll blow them away. You’ll have to tell the real one.” “I can’t,” says Sparky. Hic! “It isn’t any GOOD. I’m not brave in it. I’m not even BIG in it.” He looks at {name}. “You won’t want it.”',
  'Sparky shuts his eyes. “It was raining,” he says. It’s such a quiet voice that you wouldn’t know it was his. “It wasn’t a storm. It was only wet. I was very small, and I’d only just learned how to fly, and I’d gone too far, and I couldn’t find my way home.” The smoke comes out thin, and soft, and clear as water. There’s a tiny dragon in it, under a leaf. “I wasn’t fighting anybody,” says Sparky. “I was crying.”',
  '“I had the hiccups,” says Sparky. “Every time that I hiccuped, I set fire to something. Other people had gone by, but they saw the sparks, and they ran. And then a goat came along. She wasn’t big. She had a red backpack. And she looked at me, and I went HIC, and I burned a hole in her hat.” Winifred nods. “It was a good hat,” she says. “And she didn’t run. She sat down, right in the puddle, next to me. And she said, ‘Cookie?’”',
  '“Look!” whispers {name}. Up on the hill, the pirates are going thin. Puff. There goes one. Puff, puff, there go nine more, and down fall the marshmallows. The giant hero’s only as big as a house now, and he’s looking worried. A fib can’t stand next to a true thing for very long. “Keep going,” says {name}. “What happened next?” And Sparky finds that he wants to tell it.',
  '“She walked me home,” says Sparky. “It was miles. It took all night. And every time that I got scared, she told me a story. They weren’t very exciting. They were mostly about cheese.” “They were ALL about cheese,” says Winifred. “And I fell in a bush,” says Sparky, “and there really was a duck, and it came with us.” He’s smiling now. “And in the morning, there was my mountain. And she took off her backpack, and she put it on ME. She said that it had cookies in it, in case I ever got lost again.”',
  'Sparky reaches around, and he takes off his backpack. {name} has seen that backpack a hundred times. It’s red, and it’s old, and it’s more patches than bag. “It’s this one,” says Sparky. “I’ve worn it every day since. I tell everybody about you. Only, I thought that nobody would want to hear a story where I was small and I cried. So I put in some pirates.” Winifred takes off her glasses, and she wipes them. “You KEPT it,” she says.',
  'And down from the hill comes the last of the smoke. It isn’t a mountain now. It’s a small, purple goat, just as high as Winifred, and it stops in front of her. They look at each other. “I was only pretending,” it says. “I know, dear,” says Winifred. “You did it very well.” The purple goat bows. And puff, it’s gone, and there’s just the fire, and the dark, and a hundred marshmallows on the ground.',
  '“So that’s it,” says Sparky. “That’s the story about the goat. I’m sorry that it wasn’t very big.” {name} thinks about it. “It’s the best one that you’ve ever told,” says {name}. “Better than the exploding CHEESE?” “Much better,” says {name}. “The others have got you in them. This one’s got your friend in it.” Sparky goes pink, right through the green.',
  '“Now I’LL tell one,” says Winifred. She clears her throat. “Once, there was a cheese.” “Oh, no,” says Sparky happily. And he puts down his head on the old red backpack. There’s no smoke, when a goat tells a story. There aren’t any pirates. There’s only a voice, going on, and on, about a cheese. A duck comes out of the bushes, and it sits down. It’s heard this one before.',
  'Hic! goes Sparky, fast asleep, and out pops one gold spark. It goes up past the trees, and it goes up past the mountain, and it doesn’t come down. And high up in the Lumiverse, one more star blinks on. That’s all true, by the way. Every word. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: when a dragon tells a story, you can see it. It comes out of his nose, in the smoke. PLOMP! That’s Sparky, landing on his bottom. “Did I ever tell you,” he says, “about the GOAT?” He’s been saying that for years, and then he always gets the hiccups, or sees a moth. “No,” says {name}. “Tell it NOW.”',
  'Sparky takes a big breath, and out comes the smoke, pink, and green, and gold. “It was the darkest night that there’s ever been,” he says. And there it is, up in the smoke, all dark. “There was a storm as big as the WORLD. And I was flying right through the middle of it, and I wasn’t scared at ALL.” In the smoke, there’s a dragon with enormous muscles. “Is that you?” asks {name}. “It’s a very good likeness,” says Sparky.',
  '“And THEN,” shouts Sparky, “there she was! The GOAT! She was as tall as a mountain, and she had eyes like FIRE!” And up in the smoke stands an enormous purple goat. “No, I wasn’t,” says somebody. “And I didn’t.” Out from behind the rock comes a very small, very tidy goat, in a shawl. “Good evening,” she says. “I’m Winifred. I’m the goat.” Sparky has gone a paler sort of green.',
  '“We were surrounded,” says Sparky, “by a hundred PIRATES!” “It was a duck,” says Winifred, who’s got her knitting out. “They all had SWORDS!” “It had a bill,” says Winifred. “I flew around them, upside DOWN!” “He fell in a bush.” “I LANDED in a bush,” says Sparky. “On PURPOSE.” And the more he says, the more smoke there is. Up over the fire, there are a hundred pirates now. {name} can nearly smell them.',
  '“And then the goat ate the whole SHIP!” shouts Sparky. “She ate the sails! She ate the anchor! She’d have eaten the MOON, if I hadn’t...” But there’s something that Sparky forgot. A story only stays in the smoke if it isn’t too big for it. And this one’s got much too big. THUD. An enormous purple hoof comes down, on the real grass. Then comes another one. “Sparky,” says {name}, “is it supposed to do that?”',
  '“I’M THE GOAT,” says the goat, in a voice like a mine cart. MUNCH. It eats the top off a pine tree. MUNCH. That was the tent. And out of the smoke come the pirates, all hundred of them, and they go straight for the marshmallows. “Those are OURS!” says {name}. “Arrr,” say the pirates. “I made it all up!” wails Sparky. “I made it up, and it’s come OUT!”',
  '“I’ll make it better,” says Sparky. “I’ll just tell a bigger bit!” “I wouldn’t,” says Winifred. “And THEN,” shouts Sparky, “along came a HERO! He was a dragon, and he was twice as big as the goat!” Out he comes, with muscles like boulders. He’s no help at all. He walks on the hill, and he flattens it. “LOOK AT ME!” he roars, and he looks at himself in the lake. The goat eats the end of his tail. Now there are two of them, and they’re having an argument.',
  'They get down behind a rock. Hic! A little gold star pops out of Sparky. He does that when he’s upset. “They’re made of fibs,” says Winifred. “There’s only one thing that’ll blow them away. You’ll have to tell the real one.” “I can’t,” says Sparky. Hic! “It isn’t any GOOD. I’m not brave in it. I’m not even BIG in it.” He looks at {name}. “You won’t want it.”',
  'Sparky shuts his eyes. “It was raining,” he says. It’s such a quiet voice that you wouldn’t know it was his. “It wasn’t a storm. It was only wet. I was very small, and I’d only just learned how to fly, and I’d gone too far, and I couldn’t find my way home.” The smoke comes out thin, and soft, and clear as water. There’s a tiny dragon in it, under a leaf. “I wasn’t fighting anybody,” says Sparky. “I was crying.”',
  '“I had the hiccups,” says Sparky. “Every time that I hiccuped, I set fire to something. Other people had gone by, but they saw the sparks, and they ran. And then a goat came along. She wasn’t big. She had a red backpack. And she looked at me, and I went HIC, and I burned a hole in her hat.” Winifred nods. “It was a good hat,” she says. “And she didn’t run. She sat down, right in the puddle, next to me. And she said, ‘Cookie?’”',
  '“Look!” whispers {name}. Up on the hill, the pirates are going thin. Puff. There goes one. Puff, puff, there go nine more, and down fall the marshmallows. The giant hero’s only as big as a house now, and he’s looking worried. A fib can’t stand next to a true thing for very long. “Keep going,” says {name}. “What happened next?” And Sparky finds that he wants to tell it.',
  '“She walked me home,” says Sparky. “It was miles. It took all night. And every time that I got scared, she told me a story. They weren’t very exciting. They were mostly about cheese.” “They were ALL about cheese,” says Winifred. “And I fell in a bush,” says Sparky, “and there really was a duck, and it came with us.” He’s smiling now. “And in the morning, there was my mountain. And she took off her backpack, and she put it on ME. She said that it had cookies in it, in case I ever got lost again.”',
  'Sparky reaches around, and he takes off his backpack. {name} has seen that backpack a hundred times. It’s red, and it’s old, and it’s more patches than bag. “It’s this one,” says Sparky. “I’ve worn it every day since. I tell everybody about you. Only, I thought that nobody would want to hear a story where I was small and I cried. So I put in some pirates.” Winifred takes off her glasses, and she wipes them. She wipes them for a long time. “You KEPT it,” she says.',
  'And down from the hill comes the last of the smoke. It isn’t a mountain now. It’s a small, purple goat, just as high as Winifred, and it stops in front of her. They look at each other. “I was only pretending,” it says. “I know, dear,” says Winifred. “You did it very well.” The purple goat bows. And puff, it’s gone, and there’s just the fire, and the dark, and a hundred marshmallows on the ground.',
  '“So that’s it,” says Sparky. “That’s the story about the goat. I’m sorry that it wasn’t very big.” {name} thinks about it. “It’s the best one that you’ve ever told,” says {name}. “Better than the exploding CHEESE?” “Much better,” says {name}. “The others have got you in them. This one’s got your friend in it.” Sparky goes pink, right through the green.',
  '“Now I’LL tell one,” says Winifred. She clears her throat. “Once, there was a cheese.” “Oh, no,” says Sparky happily. And he puts down his head on the old red backpack. There’s no smoke, when a goat tells a story. There aren’t any pirates. There’s only a voice, going on, and on, about a cheese. A duck comes out of the bushes, and it sits down. It’s heard this one before.',
  'Hic! goes Sparky, fast asleep, and out pops one gold spark. It goes up past the trees, and it goes up past the mountain, and it doesn’t come down. And high up in the Lumiverse, one more star blinks on. That’s all true, by the way. Every word. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: when a dragon tells a story, you can see it. It comes out of his nose, in the smoke. PLOMP! That’s Sparky, landing on his bottom. “Did I ever tell you,” he says, “about the GOAT?” He’s been saying that for years, and then he always gets the hiccups, or sees a moth. “No,” says {name}. “Tell it NOW.” Sparky looks around. He’s got no hiccups. There aren’t any moths. “Oh,” he says. “Well. All right, then.”',
  'Sparky takes a big breath, and out comes the smoke, pink, and green, and gold. “It was the darkest night that there’s ever been,” he says. And there it is, up in the smoke, all dark. “There was a storm as big as the WORLD. And I was flying right through the middle of it, and I wasn’t scared at ALL.” In the smoke, there’s a dragon with enormous muscles. “Is that you?” asks {name}. “It’s a very good likeness,” says Sparky.',
  '“And THEN,” shouts Sparky, “there she was! The GOAT! She was as tall as a mountain, and she had eyes like FIRE!” And up in the smoke stands an enormous purple goat. “No, I wasn’t,” says somebody. “And I didn’t.” Out from behind the rock comes a very small, very tidy goat, in a shawl. “Good evening,” she says. “I’m Winifred. I’m the goat.” Sparky has gone a paler sort of green. “You’re EARLY,” he says. “I’m eleven years late,” says Winifred.',
  '“We were surrounded,” says Sparky, “by a hundred PIRATES!” “It was a duck,” says Winifred, who’s got her knitting out. “They all had SWORDS!” “It had a bill,” says Winifred. “I flew around them, upside DOWN!” “He fell in a bush.” “I LANDED in a bush,” says Sparky. “On PURPOSE.” And the more he says, the more smoke there is. Up over the fire, there are a hundred pirates now. {name} can nearly smell them.',
  '“And then the goat ate the whole SHIP!” shouts Sparky. “She ate the sails! She ate the anchor! She’d have eaten the MOON, if I hadn’t...” But there’s something that Sparky forgot. A story only stays in the smoke if it isn’t too big for it. And this one’s got much too big. THUD. An enormous purple hoof comes down, on the real grass. Then comes another one. “Sparky,” says {name}, “is it supposed to do that?” “I never ate a ship,” says Winifred. “I had one cookie.”',
  '“I’M THE GOAT,” says the goat, in a voice like a mine cart. MUNCH. It eats the top off a pine tree. MUNCH. That was the tent. And out of the smoke come the pirates, all hundred of them, and they go straight for the marshmallows. “Those are OURS!” says {name}. “Arrr,” say the pirates. “I made it all up!” wails Sparky. “I made it up, and it’s come OUT!”',
  '“I’ll make it better,” says Sparky. “I’ll just tell a bigger bit!” “I wouldn’t,” says Winifred. “And THEN,” shouts Sparky, “along came a HERO! He was a dragon, and he was twice as big as the goat!” Out he comes, with muscles like boulders. He’s no help at all. He walks on the hill, and he flattens it. “LOOK AT ME!” he roars, and he looks at himself in the lake. The goat eats the end of his tail. Now there are two of them, and they’re having an argument. It never works, putting a big fib on top of a small one. You just get a taller pile.',
  'They get down behind a rock. Hic! A little gold star pops out of Sparky. He does that when he’s upset. “They’re made of fibs,” says Winifred. “There’s only one thing that’ll blow them away. You’ll have to tell the real one.” “I can’t,” says Sparky. Hic! “It isn’t any GOOD. I’m not brave in it. I’m not even BIG in it.” He looks at {name}. “You won’t want it.”',
  'Sparky shuts his eyes. “It was raining,” he says. It’s such a quiet voice that you wouldn’t know it was his. “It wasn’t a storm. It was only wet. I was very small, and I’d only just learned how to fly, and I’d gone too far, and I couldn’t find my way home.” The smoke comes out thin, and soft, and clear as water. There’s a tiny dragon in it, under a leaf. “I wasn’t fighting anybody,” says Sparky. “I was crying.” And over on the hill, the giant hero stops shouting. He’s looking at his hand. He can see through it.',
  '“I had the hiccups,” says Sparky. “Every time that I hiccuped, I set fire to something. Other people had gone by, but they saw the sparks, and they ran. And then a goat came along. She wasn’t big. She had a red backpack. And she looked at me, and I went HIC, and I burned a hole in her hat.” Winifred nods. “It was a good hat,” she says. “And she didn’t run. She sat down, right in the puddle, next to me. And she said, ‘Cookie?’”',
  '“Look!” whispers {name}. Up on the hill, the pirates are going thin. Puff. There goes one. Puff, puff, there go nine more, and down fall the marshmallows. The giant hero’s only as big as a house now, and he’s looking worried. A fib can’t stand next to a true thing for very long. “Keep going,” says {name}. “What happened next?” And Sparky finds that he wants to tell it.',
  '“She walked me home,” says Sparky. “It was miles. It took all night. And every time that I got scared, she told me a story. They weren’t very exciting. They were mostly about cheese.” “They were ALL about cheese,” says Winifred. “And I fell in a bush,” says Sparky, “and there really was a duck, and it came with us.” He’s smiling now. “And in the morning, there was my mountain. And she took off her backpack, and she put it on ME. She said that it had cookies in it, in case I ever got lost again.”',
  'Sparky reaches around, and he takes off his backpack. {name} has seen that backpack a hundred times. It’s red, and it’s old, and it’s more patches than bag. “It’s this one,” says Sparky. “I’ve worn it every day since. I tell everybody about you. Only, I thought that nobody would want to hear a story where I was small and I cried. So I put in some pirates.” Winifred takes off her glasses, and she wipes them. She wipes them for a long time. “You KEPT it,” she says.',
  'And down from the hill comes the last of the smoke. It isn’t a mountain now. It’s a small, purple goat, just as high as Winifred, and it stops in front of her. They look at each other. “I was only pretending,” it says. “I know, dear,” says Winifred. “You did it very well.” The purple goat bows. And puff, it’s gone, and there’s just the fire, and the dark, and a hundred marshmallows on the ground.',
  '“So that’s it,” says Sparky. “That’s the story about the goat. I’m sorry that it wasn’t very big.” {name} thinks about it. “It’s the best one that you’ve ever told,” says {name}. “Better than the exploding CHEESE?” “Much better,” says {name}. “The others have got you in them. This one’s got your friend in it.” Sparky goes pink, right through the green. “He left out the bit where he was sick on my shoes,” says Winifred. “But otherwise, that’s just how it was.”',
  '“Now I’LL tell one,” says Winifred. She clears her throat. “Once, there was a cheese.” “Oh, no,” says Sparky happily. And he puts down his head on the old red backpack. There’s no smoke, when a goat tells a story. There aren’t any pirates. There’s only a voice, going on, and on, about a cheese. A duck comes out of the bushes, and it sits down. It’s heard this one before.',
  'Hic! goes Sparky, fast asleep, and out pops one gold spark. It goes up past the trees, and it goes up past the mountain, and it doesn’t come down. And high up in the Lumiverse, one more star blinks on. That’s all true, by the way. Every word. Well, there might have been only ninety pirates. You can ask the goat. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: when a dragon tells a story, you can see it. It comes out of his nose, in the smoke. PLOMP! That’s Sparky, landing on his bottom. “Did I ever tell you,” he says, “about the GOAT?” He’s been saying that for years, and then he always gets the hiccups, or sees a moth. “No,” says {name}. “Tell it NOW.” Sparky looks around. He’s got no hiccups. There aren’t any moths. “Oh,” he says. “Well. All right, then.”',
  'Sparky takes a big breath, and out comes the smoke, pink, and green, and gold. “It was the darkest night that there’s ever been,” he says. And there it is, up in the smoke, all dark. “There was a storm as big as the WORLD. And I was flying right through the middle of it, and I wasn’t scared at ALL.” In the smoke, there’s a dragon with enormous muscles. “Is that you?” asks {name}. “It’s a very good likeness,” says Sparky. Behind a rock, somebody coughs. It’s a small, dry, polite sort of cough.',
  '“And THEN,” shouts Sparky, “there she was! The GOAT! She was as tall as a mountain, and she had eyes like FIRE!” And up in the smoke stands an enormous purple goat. “No, I wasn’t,” says somebody. “And I didn’t.” Out from behind the rock comes a very small, very tidy goat, in a shawl. “Good evening,” she says. “I’m Winifred. I’m the goat.” Sparky has gone a paler sort of green. “You’re EARLY,” he says. “I’m eleven years late,” says Winifred.',
  '“We were surrounded,” says Sparky, “by a hundred PIRATES!” “It was a duck,” says Winifred, who’s got her knitting out. “They all had SWORDS!” “It had a bill,” says Winifred. “I flew around them, upside DOWN!” “He fell in a bush.” “I LANDED in a bush,” says Sparky. “On PURPOSE.” And the more he says, the more smoke there is. Up over the fire, there are a hundred pirates now. {name} can nearly smell them. One of the pirates looks down. That’s odd. Smoke doesn’t usually look at you.',
  '“And then the goat ate the whole SHIP!” shouts Sparky. “She ate the sails! She ate the anchor! She’d have eaten the MOON, if I hadn’t...” But there’s something that Sparky forgot. A story only stays in the smoke if it isn’t too big for it. And this one’s got much too big. THUD. An enormous purple hoof comes down, on the real grass. Then comes another one. “Sparky,” says {name}, “is it supposed to do that?” “I never ate a ship,” says Winifred. “I had one cookie.”',
  '“I’M THE GOAT,” says the goat, in a voice like a mine cart. MUNCH. It eats the top off a pine tree. MUNCH. That was the tent. And out of the smoke come the pirates, all hundred of them, and they go straight for the marshmallows. “Those are OURS!” says {name}. “Arrr,” say the pirates. “I made it all up!” wails Sparky. “I made it up, and it’s come OUT!” Winifred looks up at the giant goat for quite a while. “I’d never wear my hair like that,” she says.',
  '“I’ll make it better,” says Sparky. “I’ll just tell a bigger bit!” “I wouldn’t,” says Winifred. “And THEN,” shouts Sparky, “along came a HERO! He was a dragon, and he was twice as big as the goat!” Out he comes, with muscles like boulders. He’s no help at all. He walks on the hill, and he flattens it. “LOOK AT ME!” he roars, and he looks at himself in the lake. The goat eats the end of his tail. Now there are two of them, and they’re having an argument. It never works, putting a big fib on top of a small one. You just get a taller pile.',
  'They get down behind a rock. Hic! A little gold star pops out of Sparky. He does that when he’s upset. “They’re made of fibs,” says Winifred. “There’s only one thing that’ll blow them away. You’ll have to tell the real one.” “I can’t,” says Sparky. Hic! “It isn’t any GOOD. I’m not brave in it. I’m not even BIG in it.” He looks at {name}. “You won’t want it.” And {name} sees why he’s never finished that story, not in all these years. It wasn’t the moths.',
  'Sparky shuts his eyes. “It was raining,” he says. It’s such a quiet voice that you wouldn’t know it was his. “It wasn’t a storm. It was only wet. I was very small, and I’d only just learned how to fly, and I’d gone too far, and I couldn’t find my way home.” The smoke comes out thin, and soft, and clear as water. There’s a tiny dragon in it, under a leaf. “I wasn’t fighting anybody,” says Sparky. “I was crying.” And over on the hill, the giant hero stops shouting. He’s looking at his hand. He can see through it.',
  '“I had the hiccups,” says Sparky. “Every time that I hiccuped, I set fire to something. Other people had gone by, but they saw the sparks, and they ran. And then a goat came along. She wasn’t big. She had a red backpack. And she looked at me, and I went HIC, and I burned a hole in her hat.” Winifred nods. “It was a good hat,” she says. “And she didn’t run. She sat down, right in the puddle, next to me. And she said, ‘Cookie?’”',
  '“Look!” whispers {name}. Up on the hill, the pirates are going thin. Puff. There goes one. Puff, puff, there go nine more, and down fall the marshmallows. The giant hero’s only as big as a house now, and he’s looking worried. A fib can’t stand next to a true thing for very long. “Keep going,” says {name}. “What happened next?” And Sparky finds that he wants to tell it.',
  '“She walked me home,” says Sparky. “It was miles. It took all night. And every time that I got scared, she told me a story. They weren’t very exciting. They were mostly about cheese.” “They were ALL about cheese,” says Winifred. “And I fell in a bush,” says Sparky, “and there really was a duck, and it came with us.” He’s smiling now. “And in the morning, there was my mountain. And she took off her backpack, and she put it on ME. She said that it had cookies in it, in case I ever got lost again.”',
  'Sparky reaches around, and he takes off his backpack. {name} has seen that backpack a hundred times. It’s red, and it’s old, and it’s more patches than bag. “It’s this one,” says Sparky. “I’ve worn it every day since. I tell everybody about you. Only, I thought that nobody would want to hear a story where I was small and I cried. So I put in some pirates.” Winifred takes off her glasses, and she wipes them. She wipes them for a long time. “You KEPT it,” she says.',
  'And down from the hill comes the last of the smoke. It isn’t a mountain now. It’s a small, purple goat, just as high as Winifred, and it stops in front of her. They look at each other. “I was only pretending,” it says. “I know, dear,” says Winifred. “You did it very well.” The purple goat bows. And puff, it’s gone, and there’s just the fire, and the dark, and a hundred marshmallows on the ground. “Five-second rule,” says Sparky. It’s been about ten minutes.',
  '“So that’s it,” says Sparky. “That’s the story about the goat. I’m sorry that it wasn’t very big.” {name} thinks about it. “It’s the best one that you’ve ever told,” says {name}. “Better than the exploding CHEESE?” “Much better,” says {name}. “The others have got you in them. This one’s got your friend in it.” Sparky goes pink, right through the green. “He left out the bit where he was sick on my shoes,” says Winifred. “But otherwise, that’s just how it was.”',
  '“Now I’LL tell one,” says Winifred. She clears her throat. “Once, there was a cheese.” “Oh, no,” says Sparky happily. And he puts down his head on the old red backpack. There’s no smoke, when a goat tells a story. There aren’t any pirates. There’s only a voice, going on, and on, about a cheese. A duck comes out of the bushes, and it sits down. It’s heard this one before. It’s a yellow cheese. It doesn’t do very much. After a while, you find that you don’t mind.',
  'Hic! goes Sparky, fast asleep, and out pops one gold spark. It goes up past the trees, and it goes up past the mountain, and it doesn’t come down. And high up in the Lumiverse, one more star blinks on. That’s all true, by the way. Every word. Well, there might have been only ninety pirates. You can ask the goat. Goodnight, {name}.',
];

export default {
  id: 'finally-the-story-about-the-goat',
  title: 'Finally, the Story About the Goat',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Sparky the dragon has been saying “Did I ever tell you about the goat?” for years. Tonight, he’s finally going to tell it. There’s a storm, a pirate and a goat as tall as a mountain. There’s only one problem. The goat’s here. She’s called Winifred, she’s quite small, and that isn’t what happened.',
  lesson:
    'The true story is nearly always better than the big one, especially the part where you were scared.',
  artStyle:
    'Campfire storybook with warm painterly firelight and thick rainbow-colored dragon smoke, in which the told story appears as big glowing smoky pictures. Sparky is one round green dragon with shiny wings, a crooked grin and a patched red backpack. Winifred is one small, neat white goat with round glasses and a gray shawl. The smoke goat is an enormous see-through purple goat made of smoke. No letters or numbers anywhere.',
  scenes: [
    'A mountain meadow at night with a safe stone-ringed campfire and marshmallows; Sparky the round green dragon landing PLOMP on his bottom in a cloud of rainbow smoke and glitter; the child laughing with a blanket on.',
    'Sparky with arms spread dramatically, rainbow smoke curling out of his nose and forming a glowing scene of a colossal storm and a tiny heroic muscular dragon; the child wide-eyed with a marshmallow; behind a rock two small white ears.',
    'In the smoke above, a purple goat as tall as a mountain with fiery eyes; Sparky pointing up proudly; and stepping out into the firelight, a small neat white goat with glasses and a shawl, one eyebrow raised.',
    'Smoke scene: Sparky wrestling a hundred cartoon pirates on a flying ship with a goat; below, Sparky acting it out, Winifred shaking her head calmly while knitting; the child looking from one to the other.',
    'The smoke goat, doubled in size, leaning out of the smoke cloud, one enormous see-through purple hoof coming down on the real grass and leaving a dent; Sparky mid-boast not noticing; marshmallow stick dropping from the child’s hand.',
    'Chaos: the mountain-tall smoke goat munching the tops off real pine trees, smoky pirates pouring out and stealing marshmallows; Sparky’s jaw dropped; Winifred looking up at herself, displeased; the child pulling her out of the way.',
    'Sparky puffing his chest and telling a bigger lie to fix it, smoke forming a giant hero dragon; but that smoky hero dragon is stomping too, bumping into the goat, both now wrecking the hill; the child covering ears.',
    'The three huddled behind a rock in the dark, the giants stomping beyond; Sparky with wings wrapped around himself, hiccuping star sparks; Winifred with a hoof on his wing; the child close, asking.',
    'New soft, clear smoke scene in simple gentle colors: a very tiny round baby green dragon alone under a leaf in the rain, crying; around it the real Sparky telling quietly with eyes down.',
    'The clear smoke scene continues: a young small white goat with glasses trotting through rain with a red backpack, stopping by the leaf; the duck watching; the tiny dragon hiccuping stars at her.',
    'The hill at night: the smoke pirates going faint, blinking out one at a time still holding marshmallows which drop; the giant goat shrinking and softening; the real three out from behind the rock now, Sparky standing up a bit.',
    'The clear smoke scene: tiny dragon and small goat walking under stars after rain, she’s leading, him holding the strap of her red backpack; a duck following; dawn; funny and tender.',
    'Real scene by the fire: Sparky slipping off his patched red backpack and holding it out, showing the old worn goat-shaped stitching; Winifred taking off her glasses to wipe them; the child looking at it with wonder.',
    'The giant purple smoke goat, now just the size of a real small goat, standing nose to nose with Winifred, bowing, and dissolving into soft lilac sparkles that drift into the stars; hill peaceful.',
    'The three toasting new marshmallows close together under one big wing; Sparky relaxed, Winifred wrapped in his other wing; the child leaning in with shining eyes, asking something.',
    'Later that night: Winifred telling a story now, no smoke, just words, about cheese; the child, Sparky yawning; a duck arrived and sitting with them; stars above.',
    'Everyone asleep in a heap by glowing embers, Winifred still telling softly to the sleeping child; far above one new star; Sparky’s last star-hiccup floating up toward it.',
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
      ask: 'There’s one log left by the fire. What should {name} say to Winifred: “Please sit down,” or “Were you really there?”',
      options: [
        {
          icon: '🪵',
          label: 'Please sit down',
          line: '“Please sit down,” says {name}. Winifred sits, and she folds her hooves, and she waits for the first mistake.',
        },
        {
          icon: '👓',
          label: 'Were you there?',
          line: '“Were you really there?” asks {name}. “I was,” says Winifred. “I was there for ALL of it.”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Sparky’s afraid that {name} won’t like the real story. What should {name} say: “I want the real one,” or “I’ll hold your claw”?',
      options: [
        {
          icon: '📖',
          label: 'The real one',
          line: '“I want the REAL one,” says {name}. “I’ve been waiting for it for years.”',
        },
        {
          icon: '🤝',
          label: 'Hold his claw',
          line: '{name} holds on to his claw. “You start,” says {name}, “and I’ll listen.”',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['talks-to-reader', 'opposite-pals'],
} satisfies StarterStory;
