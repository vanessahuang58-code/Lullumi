import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rumble, rumble. “I’m FINE.”',
  '“Calm DOWN!” say the people. RUMBLE!',
  'Here comes Mochi. Slowly.',
  'They sit. They don’t say a word.',
  'The people make a giant CORK.',
  'It gets big. And BIG. And BIG!',
  'POP! Up goes the cork!',
  'Mochi and {name} didn’t go.',
  '“Are you REALLY fine?” asks {name}.',
  '“It was my BIRTHDAY. Nobody came.”',
  'Smell the flower. Blow out the candle.',
  '“It isn’t angry. It’s SAD.”',
  'Look! Everybody’s coming!',
  '“Happy birthday! We’re SORRY!”',
  'Whooosh! A THOUSAND sparkles!',
  '“How are you?” “A bit grumpy!”',
  'Goodnight, volcano. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. Mountains have feelings. They’re very big ones. On this island, there’s a volcano. Rumble, rumble! All the cups shake. “Are you all right?” calls {name}. “I’m FINE,” says the volcano. BOOM.',
  'Everybody comes to help. “Calm down!” says the baker. “Cheer up!” says the mailman. The mayor’s a goose, with a gold sash. “Stop that at ONCE!” she says. RUMBLE! It gets louder. When has “calm down” ever worked?',
  'Then along comes Mochi. She’s a panda, and she never hurries. She’s got a cushion under her arm. “Mochi!” says {name}. “What do we DO?” “I don’t know yet,” says Mochi. “Let’s go and sit with it.”',
  'They sit down on the grass. They don’t sit too close. Mochi pours some tea. She pours a very big cup for the volcano. She doesn’t ask it anything. The volcano looks at them. “What do YOU want?” it says. “Nothing,” says Mochi. “It’s nice here.”',
  'But the mayor can’t wait. “We’ll put a CORK in it!” she says. “Then it can’t go boom!” So the people make a giant cork. They pull it up the hill. Heave! They push it in at the top. SQUEAK! “There,” says the mayor. “All fixed.”',
  'Nothing can get out now. But it’s all still IN there. The volcano starts to swell. It gets fat, like a balloon. Its cheeks puff out. The palm trees lean over. “Mmmmmf,” says the volcano. “Mmmf mmmMMMF!” That means “I’m fine.”',
  'POP! Off goes the cork! It goes up, and up, right through a cloud. All of the people fall over. All of the hats blow off. It’s the loudest thing that anybody has ever heard. “Sorry,” says the volcano. “Sorry! I’m fine! I’m FINE!” But its lip is shaking.',
  'Everybody runs away. Well, nearly everybody. The smoke clears. There are Mochi and {name}. Their hair’s all sticking out backward. Mochi puts her cushion back. She sits down again. “You’re still HERE?” says the volcano. “Yes,” says Mochi.',
  '{name} puts one hand on the volcano. The rock’s nice and warm. “Are you fine?” asks {name}. “I’m FINE,” it says. {name} waits. Then {name} asks again, very softly. “Are you REALLY?” It’s quiet for a long, long time. “No,” says the volcano.',
  '“Yesterday was my birthday,” says the volcano. “I was a THOUSAND. I made a hat. I put out chairs. I thought that somebody would come.” A big tear rolls down. “I waited all day. But nobody came.”',
  'The volcano starts to shake again. “It’s all coming UP,” it says. “That’s all right,” says Mochi. “Do this. Smell the flower. Now, blow out the candle.” In goes the air, slow. Out goes the air, slow. {name} does it, too. You can, if you like.',
  '{name} runs to the village. They’re all still behind the bakery. “It isn’t angry!” says {name}. “It’s sad! It was a thousand YESTERDAY, and nobody came!” Nobody says a word. “Oh,” says the mayor. “And we put a CORK in it.”',
  'The sun’s going down. “Thank you for sitting with me,” says the volcano. “I feel a bit better.” “Look,” says Mochi. There are lights, coming up the hill. There’s one, and then there are ten, and then there are a HUNDRED. And there’s a cake as big as a house.',
  '“HAPPY BIRTHDAY!” shout all the people. They sit in the chairs. They fill up every one. Then the mayor takes a step. “We’re sorry that we didn’t ask,” she says. “And we’re VERY sorry about the cork.” “That’s all right,” says the volcano. And this time, it means it.',
  '“Make a wish,” says {name}, “and blow out the candles!” “I don’t have any candles,” says the volcano. “You ARE a candle,” says Mochi. So it takes a big breath. In. And out. WHOOSH! Out come a thousand gold sparks. They open up like flowers, all over the sky.',
  'Now somebody comes up the hill every morning. “How are you?” they say. “I’m FINE,” says the volcano. “REALLY?” they say. “Well,” it says, “I’m a bit grumpy. There’s a goat in my ear.” And then they talk about it. The cork makes a very good table.',
  'At bedtime, {name} and Mochi lean on the warm rock. “How are YOU, {name}?” asks the volcano. It waits. It really wants to know. And high up in the Lumiverse, a new star blinks on. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: mountains have feelings, and they’re mountain-sized. On this island, there’s a volcano with green eyebrows. It’s always been a quiet sort of volcano. But this morning, it’s rumbling. There’s smoke coming out of its ears. “Are you all right?” {name} calls up. “I’m FINE,” says the volcano. And a coconut falls off a tree.',
  'Everybody comes out to help. “Calm down!” says the baker. “Cheer up!” says the mailman. The mayor’s a goose, with a gold sash, and she claps her wings. “Now, stop that at ONCE,” she says. “You’re frightening the coconuts.” The volcano goes a darker red. “I SAID,” it says, “that I’m FINE.”',
  'In the middle of all this comes Mochi. She’s a small, round panda, and she likes things quiet, and she’s never hurried in her life. She’s got a cushion under one arm. “Mochi, the volcano’s going to blow its top!” says {name}. “What do we tell it?” “I don’t think that we tell it anything,” says Mochi. “I think that we go and sit down.”',
  'They sit down in the grass, near the volcano, but not too near. Mochi pours three cups of tea. Then she doesn’t say anything. {name} doesn’t say anything, and it’s not easy. The volcano looks at them out of the side of one eye. “What do YOU want?” it says. “Nothing,” says Mochi. “I just thought that you might like some company.” “Well, I don’t,” says the volcano. But it says it a bit more quietly.',
  'The trouble is, nobody else is any good at waiting. “We’ve got to DO something,” says the mayor. “We’ll put a cork in it!” It’s as big as a barn. They haul it up the hill on ropes, and they shove it into the very top. SQUEEEAK. The smoke stops. The rumbling stops. “There!” says the mayor, dusting off her wings. “No noise, no problem.” The volcano doesn’t say anything at all. Its eyes are very wide.',
  'Now, a cork doesn’t make a feeling go away. It only makes it wait. And the volcano starts to swell. Its cheeks puff out. Its sides go tight, and round, like a balloon. All of the palm trees lean over backward. “MMMMF,” says the volcano, through its teeth. “MMF MMMMF!” “What’s it saying?” asks the baker. “It’s saying that it’s fine,” says {name}.',
  'POP! It goes off like the biggest bottle in the world. The cork flies up, and up, and it makes a hole in a cloud, and it doesn’t come back down until Thursday. Everybody falls over. “Oh,” says the volcano. “Oh, no. I’m so sorry. I didn’t mean to. I’m fine. I’m FINE.” But its big stone lip is shaking.',
  'When the smoke clears, the meadow’s empty. Nearly. There’s Mochi, with all of her fur blown backward, and there’s {name}. Mochi picks up her cushion, and she dusts it off, and she moves it a little bit closer. Then she sits down again. The volcano stares. “You didn’t go,” it says. “No,” says Mochi. “But I was LOUD.” “You were,” says Mochi. “Would you like some more tea?”',
  '{name} gets up, and puts one hand on the rock. It’s warm, like a cat. “Are you fine?” asks {name}. “I’m fine,” says the volcano, straight away. Mochi has a rule about that. The first answer’s just the door. You have to wait, and then knock again. So {name} waits. Then, very softly, “Are you REALLY?” There’s a long, long silence. “No,” says the volcano. “Not really.”',
  '“It was my birthday yesterday,” says the volcano. “I was a thousand. That’s a big one. I made a hat. I put out some chairs. I didn’t like to SAY anything, because you shouldn’t have to say. I just thought that somebody might know. And I waited, until it got dark.” A tear rolls down its face, as big as a pond. “It’s silly, isn’t it?” “No,” says Mochi. “It isn’t silly at all.”',
  '“Oh, no,” says the volcano. “It’s all coming up again. I’m going to...” “That’s all right,” says Mochi. “It can come out. It just doesn’t have to come out all at ONCE.” She holds up a red flower. “Smell the flower,” she says. The volcano breathes in, and all the grass leans toward it. “Now, blow out the candle.” It breathes out, long and slow. The clouds move over. In, and out.',
  '{name} runs all the way to the village. Everybody’s still behind the bakery. “It isn’t angry at us,” says {name}. “It had a birthday. It was a thousand years old, and it put out CHAIRS, and nobody came.” It goes very quiet. “I saw the chairs,” says the mailman. The mayor looks at the ground. “And we told it to cheer up,” she says. “And then we put a cork in it.”',
  'The sun’s going down. “I do feel better,” says the volcano. “Thank you for asking twice.” “Look over there,” says Mochi. There’s a light on the path. Then there’s another one. Then there are hundreds, all winding up the hill, and there’s drumming, and there’s a cake on six wagons. The volcano doesn’t move. “Is that for somebody else?” it says, in a very small voice, for a mountain.',
  '“HAPPY BIRTHDAY!” everybody shouts. They sit down in the stone chairs, and they fill up every one, and the children sit on the grass. The mayor comes to the front. “We asked you to be quiet,” she says. “We should have asked you what was WRONG. We’re sorry. Especially about the cork.” “It’s all right,” says the volcano. “I should have said that I was sad. I just kept saying fine.” It smiles. “I’m not fine,” it says. “I’m HAPPY.”',
  '“Now blow out your candles,” says {name}. Mochi looks up at the volcano. “I think that you ARE the candle,” she says. So the volcano smells the flower, and it breathes out, long and slow. And up come the sparks, one for every year, a thousand of them, and they open out like golden flowers, all the way across the sky.',
  'Now, every morning, somebody walks up the hill with a cup of tea. “How are you?” they ask. “Fine,” says the volcano. And then they wait. They’ve learned that part. “Well,” it says, “I’m a bit wobbly, actually. I had a bad dream about the sea.” And they sit down, and they talk about it. They use the cork for a table. The volcano hasn’t blown its top since.',
  'At bedtime, {name} and Mochi lean back on the warm rock, and the volcano hums. “And how are YOU, {name}?” it says. Then it waits, for as long as it takes, because it really wants to know. High up in the Lumiverse, one more star blinks on, right over the top, like a candle. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: mountains have feelings, and they’re mountain-sized. On this island, there’s a volcano with green eyebrows. It’s always been a quiet sort of volcano. But this morning, it’s rumbling. The cups are walking along the shelves. There’s smoke coming out of its ears. “Are you all right?” {name} calls up. “I’m FINE,” says the volcano. And a coconut falls off a tree.',
  'Everybody comes out to help. “Calm down!” says the baker. “Cheer up!” says the mailman. “It could be worse!” says somebody at the back. “Other islands haven’t even GOT a volcano.” The mayor’s a goose, with a gold sash, and she claps her wings. “Now, stop that at ONCE,” she says. “You’re frightening the coconuts.” The volcano goes a darker red. “I SAID,” it says, “that I’m FINE.”',
  'In the middle of all this comes Mochi. She’s a small, round panda, and she likes things quiet, and she’s never hurried in her life. She’s got a cushion under one arm. “Mochi, the volcano’s going to blow its top!” says {name}. “What do we tell it?” “I don’t think that we tell it anything,” says Mochi. “I think that we go and sit down.”',
  'They sit down in the grass, near the volcano, but not too near. Mochi pours three cups of tea. One of them’s a barrel. Then she doesn’t say anything. {name} doesn’t say anything, and it’s not easy. The volcano looks at them out of the side of one eye. “What do YOU want?” it says. “Nothing,” says Mochi. “I just thought that you might like some company.” “Well, I don’t,” says the volcano. But it says it a bit more quietly.',
  'The trouble is, nobody else is any good at waiting. “We’ve got to DO something,” says the mayor. “We’ll put a cork in it!” It’s as big as a barn. They haul it up the hill on ropes, and they shove it into the very top. SQUEEEAK. The smoke stops. The rumbling stops. “There!” says the mayor, dusting off her wings. “No noise, no problem.” The volcano doesn’t say anything at all. Its eyes are very wide.',
  'Now, a cork doesn’t make a feeling go away. It only makes it wait. And the volcano starts to swell. Its cheeks puff out. Its sides go tight, and round, like a balloon. All of the palm trees lean over backward. The houses slide down the hill a bit. “MMMMF,” says the volcano, through its teeth. “MMF MMMMF!” “What’s it saying?” asks the baker. “It’s saying that it’s fine,” says {name}.',
  'POP! It goes off like the biggest bottle in the world. The cork flies up, and up, and it makes a hole in a cloud, and it doesn’t come back down until Thursday. Everybody falls over. Every hat on the island goes out to sea. “Oh,” says the volcano. “Oh, no. I’m so sorry. I didn’t mean to. I’m fine. I’m FINE.” But its big stone lip is shaking.',
  'When the smoke clears, the meadow’s empty. Nearly. There’s a panda in it, with all of her fur blown backward. And there’s {name}, with a teacup on one ear. Mochi picks up her cushion, and she dusts it off, and she moves it a little bit closer. Then she sits down again. The volcano stares. “You didn’t go,” it says. “No,” says Mochi. “But I was LOUD.” “You were,” says Mochi. “Would you like some more tea?”',
  '{name} gets up, and puts one hand on the rock. It’s warm, like a cat. “Are you fine?” asks {name}. “I’m fine,” says the volcano, straight away. Mochi has a rule about that. The first answer’s just the door. You have to wait, and then knock again. So {name} waits. Then, very softly, “Are you REALLY?” There’s a long, long silence. A bird sings, and stops. “No,” says the volcano. “Not really.”',
  '“It was my birthday yesterday,” says the volcano. “I was a thousand. That’s a big one.” It sniffs, and three trees fall over. “I made a hat. I put out some chairs. I didn’t like to SAY anything, because you shouldn’t have to say. I just thought that somebody might know. And I waited, until it got dark.” A tear rolls down its face, as big as a pond. “It’s silly, isn’t it?” “No,” says Mochi. “It isn’t silly at all.”',
  '“Oh, no,” says the volcano. “It’s all coming up again. I’m going to...” “That’s all right,” says Mochi. “It can come out. It just doesn’t have to come out all at ONCE.” She holds up a red flower. “Smell the flower,” she says. The volcano breathes in, and all the grass leans toward it. “Now, blow out the candle.” It breathes out, long and slow. The clouds move over. In, and out. You could do it, too. It could use the company.',
  '{name} runs all the way to the village. Everybody’s still behind the bakery. “It isn’t angry at us,” says {name}. “It had a birthday. It was a thousand years old, and it put out CHAIRS, and nobody came.” It goes very quiet. “I saw the chairs,” says the mailman. “I walked right past them. I thought that it was modern art.” The mayor looks at the ground. “And we told it to cheer up,” she says. “And then we put a cork in it.”',
  'The sun’s going down. “I do feel better,” says the volcano. “Thank you for asking twice.” “Look over there,” says Mochi. There’s a light on the path. Then there’s another one. Then there are hundreds, all winding up the hill, and there’s drumming, and there’s a cake on six wagons. They’ve all made hats out of leaves. The volcano doesn’t move. “Is that for somebody else?” it says, in a very small voice, for a mountain.',
  '“HAPPY BIRTHDAY!” everybody shouts. They sit down in the stone chairs, and they fill up every one, and the children sit on the grass. The mayor comes to the front. “We asked you to be quiet,” she says. “We should have asked you what was WRONG. We’re sorry. Especially about the cork.” “It’s all right,” says the volcano. “I should have said that I was sad. I just kept saying fine.” It smiles, and a lot of small rocks roll down. “I’m not fine,” it says. “I’m HAPPY.”',
  '“Now blow out your candles,” says {name}. “There aren’t any candles,” says the baker. “I ran out of cake to put them in.” Mochi looks up at the volcano. “I think that you ARE the candle,” she says. So the volcano smells the flower, and it breathes out, long and slow. And up come the sparks, one for every year, a thousand of them, and they open out like golden flowers, all the way across the sky.',
  'Now, every morning, somebody walks up the hill with a cup of tea. “How are you?” they ask. “Fine,” says the volcano. And then they wait. They’ve learned that part. “Well,” it says, “I’m a bit wobbly, actually. I had a bad dream about the sea.” Or, “I’m grumpy. There’s a goat in my ear.” And they sit down, and they talk about it. They use the cork for a table. The volcano hasn’t blown its top since.',
  'At bedtime, {name} and Mochi lean back on the warm rock, and the volcano hums. “And how are YOU, {name}?” it says. Then it waits, for as long as it takes, because it really wants to know. High up in the Lumiverse, one more star blinks on, right over the top, like a candle. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: mountains have feelings, and they’re mountain-sized. On this island, there’s a volcano with green eyebrows. It’s always been a quiet sort of volcano. But this morning, it’s rumbling. The cups are walking along the shelves. There’s smoke coming out of its ears. “Are you all right?” {name} calls up. “I’m FINE,” says the volcano. And a coconut falls off a tree. There are a lot of ways to say “fine.” That was not one of the good ones.',
  'Everybody comes out to help. “Calm down!” says the baker. “Cheer up!” says the mailman. “It could be worse!” says somebody at the back. “Other islands haven’t even GOT a volcano.” The mayor’s a goose, with a gold sash, and she claps her wings. “Now, stop that at ONCE,” she says. “You’re frightening the coconuts.” The volcano goes a darker red. “I SAID,” it says, “that I’m FINE.”',
  'In the middle of all this comes Mochi. She’s a small, round panda, and she likes things quiet, and she’s never hurried in her life. She’s got a cushion under one arm. “Mochi, the volcano’s going to blow its top!” says {name}. “What do we tell it?” “I don’t think that we tell it anything,” says Mochi. “I think that we go and sit down.” “Is that ALL?” says {name}. “It’s harder than it looks,” says Mochi.',
  'They sit down in the grass, near the volcano, but not too near. Mochi pours three cups of tea. One of them’s a barrel. Then she doesn’t say anything. {name} doesn’t say anything, and it’s not easy. The volcano looks at them out of the side of one eye. “What do YOU want?” it says. “Nothing,” says Mochi. “I just thought that you might like some company.” “Well, I don’t,” says the volcano. But it says it a bit more quietly. It drinks the tea when it thinks that they aren’t looking.',
  'The trouble is, nobody else is any good at waiting. “We’ve got to DO something,” says the mayor. “We’ll put a cork in it!” It’s as big as a barn. They haul it up the hill on ropes, and they shove it into the very top. SQUEEEAK. The smoke stops. The rumbling stops. “There!” says the mayor, dusting off her wings. “No noise, no problem.” The volcano doesn’t say anything at all. Its eyes are very wide.',
  'Now, a cork doesn’t make a feeling go away. It only makes it wait. And the volcano starts to swell. Its cheeks puff out. Its sides go tight, and round, like a balloon. All of the palm trees lean over backward. The houses slide down the hill a bit. “MMMMF,” says the volcano, through its teeth. “MMF MMMMF!” “What’s it saying?” asks the baker. “It’s saying that it’s fine,” says {name}. “I don’t think that it’s fine,” says the baker. It’s taken him since breakfast, but he’s gotten there.',
  'POP! It goes off like the biggest bottle in the world. The cork flies up, and up, and it makes a hole in a cloud, and it doesn’t come back down until Thursday. Everybody falls over. Every hat on the island goes out to sea. “Oh,” says the volcano. “Oh, no. I’m so sorry. I didn’t mean to. I’m fine. I’m FINE.” But its big stone lip is shaking.',
  'When the smoke clears, the meadow’s empty. Nearly. There’s a panda in it, with all of her fur blown backward. And there’s {name}, with a teacup on one ear. Mochi picks up her cushion, and she dusts it off, and she moves it a little bit closer. Then she sits down again. The volcano stares. “You didn’t go,” it says. “No,” says Mochi. “But I was LOUD.” “You were,” says Mochi. “Would you like some more tea?” Somebody staying is a very quiet sort of thing. But you’d be amazed how loudly you can hear it.',
  '{name} gets up, and puts one hand on the rock. It’s warm, like a cat. “Are you fine?” asks {name}. “I’m fine,” says the volcano, straight away. Mochi has a rule about that. The first answer’s just the door. You have to wait, and then knock again. So {name} waits. Then, very softly, “Are you REALLY?” There’s a long, long silence. A bird sings, and stops. “No,” says the volcano. “Not really.”',
  '“It was my birthday yesterday,” says the volcano. “I was a thousand. That’s a big one.” It sniffs, and three trees fall over. “I made a hat. I put out some chairs. I didn’t like to SAY anything, because you shouldn’t have to say. I just thought that somebody might know. And I waited, until it got dark.” A tear rolls down its face, as big as a pond. “It’s silly, isn’t it?” “No,” says Mochi. “It isn’t silly at all.”',
  '“Oh, no,” says the volcano. “It’s all coming up again. I’m going to...” “That’s all right,” says Mochi. “It can come out. It just doesn’t have to come out all at ONCE.” She holds up a red flower. “Smell the flower,” she says. The volcano breathes in, and all the grass leans toward it. “Now, blow out the candle.” It breathes out, long and slow. The clouds move over. In, and out. You could do it, too. It could use the company. By the ninth breath, it isn’t red anymore. It’s more of a peach.',
  '{name} runs all the way to the village. Everybody’s still behind the bakery. “It isn’t angry at us,” says {name}. “It had a birthday. It was a thousand years old, and it put out CHAIRS, and nobody came.” It goes very quiet. “I saw the chairs,” says the mailman. “I walked right past them. I thought that it was modern art.” The mayor looks at the ground. “And we told it to cheer up,” she says. “And then we put a cork in it.” The baker’s already putting on his apron. “How big,” he says, “is a cake for a mountain?”',
  'The sun’s going down. “I do feel better,” says the volcano. “Thank you for asking twice.” “Look over there,” says Mochi. There’s a light on the path. Then there’s another one. Then there are hundreds, all winding up the hill, and there’s drumming, and there’s a cake on six wagons. They’ve all made hats out of leaves. The volcano doesn’t move. “Is that for somebody else?” it says, in a very small voice, for a mountain.',
  '“HAPPY BIRTHDAY!” everybody shouts. They sit down in the stone chairs, and they fill up every one, and the children sit on the grass. The mayor comes to the front. “We asked you to be quiet,” she says. “We should have asked you what was WRONG. We’re sorry. Especially about the cork.” “It’s all right,” says the volcano. “I should have said that I was sad. I just kept saying fine.” It smiles, and a lot of small rocks roll down. “I’m not fine,” it says. “I’m HAPPY.”',
  '“Now blow out your candles,” says {name}. “There aren’t any candles,” says the baker. “I ran out of cake to put them in.” Mochi looks up at the volcano. “I think that you ARE the candle,” she says. So the volcano smells the flower, and it breathes out, long and slow. And up come the sparks, one for every year, a thousand of them, and they open out like golden flowers, all the way across the sky. Nobody falls over. Nobody runs. It’s the very same volcano, with the very same fire. It’s only that somebody listened to it first.',
  'Now, every morning, somebody walks up the hill with a cup of tea. “How are you?” they ask. “Fine,” says the volcano. And then they wait. They’ve learned that part. “Well,” it says, “I’m a bit wobbly, actually. I had a bad dream about the sea.” Or, “I’m grumpy. There’s a goat in my ear.” And they sit down, and they talk about it. They use the cork for a table. The volcano hasn’t blown its top since.',
  'At bedtime, {name} and Mochi lean back on the warm rock, and the volcano hums. “And how are YOU, {name}?” it says. Then it waits, for as long as it takes, because it really wants to know. (You could answer, if you like. Fine is all right. But so is everything else.) High up in the Lumiverse, one more star blinks on, right over the top, like a candle. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: mountains have feelings, and they’re mountain-sized. On this island, there’s a volcano with green eyebrows. It’s always been a quiet sort of volcano. But this morning, it’s rumbling. The cups are walking along the shelves. There’s smoke coming out of its ears. “Are you all right?” {name} calls up. “I’m FINE,” says the volcano. And a coconut falls off a tree. There are a lot of ways to say “fine.” That was not one of the good ones.',
  'Everybody comes out to help. “Calm down!” says the baker. “Cheer up!” says the mailman. “It could be worse!” says somebody at the back. “Other islands haven’t even GOT a volcano.” The mayor’s a goose, with a gold sash, and she claps her wings. “Now, stop that at ONCE,” she says. “You’re frightening the coconuts.” The volcano goes a darker red. “I SAID,” it says, “that I’m FINE.” In all of history, nobody has ever calmed down because they were told to. But people do keep trying it.',
  'In the middle of all this comes Mochi. She’s a small, round panda, and she likes things quiet, and she’s never hurried in her life. She’s got a cushion under one arm. “Mochi, the volcano’s going to blow its top!” says {name}. “What do we tell it?” “I don’t think that we tell it anything,” says Mochi. “I think that we go and sit down.” “Is that ALL?” says {name}. “It’s harder than it looks,” says Mochi.',
  'They sit down in the grass, near the volcano, but not too near. Mochi pours three cups of tea. One of them’s a barrel. Then she doesn’t say anything. {name} doesn’t say anything, and it’s not easy. The volcano looks at them out of the side of one eye. “What do YOU want?” it says. “Nothing,” says Mochi. “I just thought that you might like some company.” “Well, I don’t,” says the volcano. But it says it a bit more quietly. It drinks the tea when it thinks that they aren’t looking.',
  'The trouble is, nobody else is any good at waiting. “We’ve got to DO something,” says the mayor. “We’ll put a cork in it!” It’s as big as a barn. They haul it up the hill on ropes, and they shove it into the very top. SQUEEEAK. The smoke stops. The rumbling stops. “There!” says the mayor, dusting off her wings. “No noise, no problem.” The volcano doesn’t say anything at all. Its eyes are very wide. “Oh, dear,” says Mochi. She puts the lid back on the teapot, and she holds on to it.',
  'Now, a cork doesn’t make a feeling go away. It only makes it wait. And the volcano starts to swell. Its cheeks puff out. Its sides go tight, and round, like a balloon. All of the palm trees lean over backward. The houses slide down the hill a bit. “MMMMF,” says the volcano, through its teeth. “MMF MMMMF!” “What’s it saying?” asks the baker. “It’s saying that it’s fine,” says {name}. “I don’t think that it’s fine,” says the baker. It’s taken him since breakfast, but he’s gotten there.',
  'POP! It goes off like the biggest bottle in the world. The cork flies up, and up, and it makes a hole in a cloud, and it doesn’t come back down until Thursday. Everybody falls over. Every hat on the island goes out to sea. “Oh,” says the volcano. “Oh, no. I’m so sorry. I didn’t mean to. I’m fine. I’m FINE.” But its big stone lip is shaking. The people all go and hide behind the bakery. The mayor goes first, because she’s the mayor.',
  'When the smoke clears, the meadow’s empty. Nearly. There’s a panda in it, with all of her fur blown backward. And there’s {name}, with a teacup on one ear. Mochi picks up her cushion, and she dusts it off, and she moves it a little bit closer. Then she sits down again. The volcano stares. “You didn’t go,” it says. “No,” says Mochi. “But I was LOUD.” “You were,” says Mochi. “Would you like some more tea?” Somebody staying is a very quiet sort of thing. But you’d be amazed how loudly you can hear it.',
  '{name} gets up, and puts one hand on the rock. It’s warm, like a cat. “Are you fine?” asks {name}. “I’m fine,” says the volcano, straight away. Mochi has a rule about that. The first answer’s just the door. You have to wait, and then knock again. So {name} waits. Then, very softly, “Are you REALLY?” There’s a long, long silence. A bird sings, and stops. “No,” says the volcano. “Not really.”',
  '“It was my birthday yesterday,” says the volcano. “I was a thousand. That’s a big one.” It sniffs, and three trees fall over. “I made a hat. I put out some chairs. I didn’t like to SAY anything, because you shouldn’t have to say. I just thought that somebody might know. And I waited, until it got dark.” A tear rolls down its face, as big as a pond. “It’s silly, isn’t it?” “No,” says Mochi. “It isn’t silly at all.” It turns out that the rumbling was never anger. It was just being sad, with a lot of rock on top.',
  '“Oh, no,” says the volcano. “It’s all coming up again. I’m going to...” “That’s all right,” says Mochi. “It can come out. It just doesn’t have to come out all at ONCE.” She holds up a red flower. “Smell the flower,” she says. The volcano breathes in, and all the grass leans toward it. “Now, blow out the candle.” It breathes out, long and slow. The clouds move over. In, and out. You could do it, too. It could use the company. By the ninth breath, it isn’t red anymore. It’s more of a peach.',
  '{name} runs all the way to the village. Everybody’s still behind the bakery. “It isn’t angry at us,” says {name}. “It had a birthday. It was a thousand years old, and it put out CHAIRS, and nobody came.” It goes very quiet. “I saw the chairs,” says the mailman. “I walked right past them. I thought that it was modern art.” The mayor looks at the ground. “And we told it to cheer up,” she says. “And then we put a cork in it.” The baker’s already putting on his apron. “How big,” he says, “is a cake for a mountain?”',
  'The sun’s going down. “I do feel better,” says the volcano. “Thank you for asking twice.” “Look over there,” says Mochi. There’s a light on the path. Then there’s another one. Then there are hundreds, all winding up the hill, and there’s drumming, and there’s a cake on six wagons. They’ve all made hats out of leaves. The volcano doesn’t move. “Is that for somebody else?” it says, in a very small voice, for a mountain.',
  '“HAPPY BIRTHDAY!” everybody shouts. They sit down in the stone chairs, and they fill up every one, and the children sit on the grass. The mayor comes to the front. “We asked you to be quiet,” she says. “We should have asked you what was WRONG. We’re sorry. Especially about the cork.” “It’s all right,” says the volcano. “I should have said that I was sad. I just kept saying fine.” It smiles, and a lot of small rocks roll down. “I’m not fine,” it says. “I’m HAPPY.” “Would you like an umbrella?” the baker asks {name}. “It’s crying again.” “It’s the good kind,” says Mochi.',
  '“Now blow out your candles,” says {name}. “There aren’t any candles,” says the baker. “I ran out of cake to put them in.” Mochi looks up at the volcano. “I think that you ARE the candle,” she says. So the volcano smells the flower, and it breathes out, long and slow. And up come the sparks, one for every year, a thousand of them, and they open out like golden flowers, all the way across the sky. Nobody falls over. Nobody runs. It’s the very same volcano, with the very same fire. It’s only that somebody listened to it first.',
  'Now, every morning, somebody walks up the hill with a cup of tea. “How are you?” they ask. “Fine,” says the volcano. And then they wait. They’ve learned that part. “Well,” it says, “I’m a bit wobbly, actually. I had a bad dream about the sea.” Or, “I’m grumpy. There’s a goat in my ear.” And they sit down, and they talk about it. They use the cork for a table. The volcano hasn’t blown its top since. They even ask each other now. It turned out that the mailman hadn’t been fine for years.',
  'At bedtime, {name} and Mochi lean back on the warm rock, and the volcano hums. “And how are YOU, {name}?” it says. Then it waits, for as long as it takes, because it really wants to know. (You could answer, if you like. Fine is all right. But so is everything else.) High up in the Lumiverse, one more star blinks on, right over the top, like a candle. Goodnight, {name}.',
];

export default {
  id: 'volcano-says-its-fine',
  title: 'The Volcano Says It’s Fine',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    '“I’m FINE,” says the volcano. Its lid is rattling. There’s smoke coming out of its ears. The whole island tells it to calm down, and nothing in history has ever calmed down because somebody told it to. Mochi the panda doesn’t say anything at all. She just brings a cushion, and sits, and waits for the real answer.',
  lesson:
    '“Fine” doesn’t always mean fine. You can help by staying near, asking twice, and really listening.',
  artStyle:
    'Rich tropical paper-cut scenes with deep layers and soft shadows, hot coral, mango and magenta against cool jungle greens. The volcano is one enormous round mountain with a big expressive face of rock, bushy green jungle eyebrows, and a mouth at its foot. Mochi is one small round black-and-white panda with a flat green cushion. The mayor is one round white goose with a gold sash and a straw hat. The volcano glows softly orange inside and never spills lava. No letters or numbers anywhere.',
  scenes: [
    'A round tropical island village on a sunny morning under a giant volcano with a rocky face, whose teeth are clenched and eyebrows low, smoke squiggling from its ears; teacups rattling on every windowsill; the child holding a rattling cup.',
    'The villagers with the mayor goose in a straw hat at the volcano’s foot all wagging fingers and wings at once, holding up a hand fan, a cup of tea, a leaf; the volcano’s face getting redder, eye twitching.',
    'Mochi the panda walking calmly up the path between fleeing chickens, a flat green cushion under one arm and a small teapot in the other paw; the child running to meet her; everything else shaking.',
    'Mochi and the child on cushions a comfortable distance from the volcano’s big sulky face, in a flowery meadow, not looking straight at it; Mochi pouring tea into three cups, one as big as a barrel; the volcano peeking at them sideways.',
    'The villagers behind them building a gigantic wooden cork on a crane, hauling it with ropes toward the volcano’s top; the mayor with a rolled plan of drawings; the child looking back over a shoulder in alarm.',
    'The volcano swelling like a balloon, cheeks puffed out, turning deep magenta, trees tilting, houses at its foot leaning; a tiny whistling line of steam around the huge cork; everyone staring up.',
    'POP: the monstrous cork shooting up into the sky trailing steam, punching a hole in a cloud; everyone blown over backward, hats flying; the volcano looking shocked and ashamed at the hole at its top.',
    'The deserted meadow, torn grass and tipped teacups; Mochi and the child still there, hair and fur blown straight back, setting the cushions upright and sitting down again, a little closer; the volcano astonished to see them.',
    'Close: the child looking up into one of the volcano’s huge glowing amber eyes, small hand flat on the warm rock; a big glistening tear starting in the eye; Mochi watching softly.',
    'The volcano’s sad story shown as a dreamy scene: the great mountain wearing a small homemade party hat of leaves, a tidy circle of empty stone seats around it, waiting, sun going down.',
    'Mochi holding up the red flower in one paw to the mountain and pretending to blow out a candle with the other; the volcano breathing in, its whole slope rising, a flower petal drifting toward it, its glow softening; the child breathing along.',
    'Behind the bakery: the child explaining to the crouching villagers, whose faces change to guilt and tenderness, the baker with his hand over his mouth; the mayor taking off her (last) hat.',
    'The whole village streaming up the path at dusk with lanterns, garlands, drums and a cake on six wagons, everyone in new leaf hats; the volcano peeking, not daring to hope; Mochi still sitting beside it.',
    'The mayor bowing low before the volcano, hat to chest; the villagers filling every stone chair, garlands of flowers thrown over the mountain’s big nose; the volcano’s eyes brimming with happiness.',
    'Night, spectacular: the volcano breathing out slowly, and out of its top rising gentle golden sparks that open into a thousand flower-shaped fireworks across the whole sky, reflected in the sea; everyone gazing up.',
    'An ordinary sunny morning: the villagers calling up from the path and the volcano answering, a weekly chart of little face pictures on a stone; the child and Mochi on cushions, the cork now a picnic table; mayor listening with one wing behind her ear.',
    'Night: Mochi and the child leaning back on the warm rock, half asleep, the volcano snoring tiny golden sparks; one new star above its peak like a candle flame.',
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
      ask: 'It’s hard to sit and say nothing. What should {name} do: watch the clouds, or pick a flower?',
      options: [
        {
          icon: '☁️',
          label: 'Watch the clouds',
          line: '{name} watches the clouds. After a while, the volcano’s watching them, too.',
        },
        {
          icon: '🌺',
          label: 'Pick a flower',
          line: '{name} picks a red flower, and leaves it where the volcano can see it.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: '{name} wants to do something for the volcano. What should it be: tell the village, or sing to it right now?',
      options: [
        {
          icon: '🏃',
          label: 'Tell the village',
          line: '“I’ll be right back,” says {name}. “Don’t go anywhere.” The volcano has never gone anywhere.',
        },
        {
          icon: '🎵',
          label: 'Sing right now',
          line: '{name} sings the birthday song, all alone. Then {name} says, “Wait there. It needs more voices.”',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['grumpy-heart', 'feelings-strategy'],
} satisfies StarterStory;
