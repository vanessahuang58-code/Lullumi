import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Egg. Egg. Egg. Gary.',
  'Eggs are heavy. Gary is light!',
  'Eggs sit still. Gary goes BOING!',
  '“Time for a test,” says Egg One.',
  'Eggs sink. Gary floats!',
  'Shine a light. Gary is empty!',
  'Gary has words on him. Uh-oh.',
  '“You are not an egg.” Poor Gary.',
  'Egg Seven looks. She rolls!',
  '“Stop!” But eggs can’t bounce.',
  'Tok! Tok! TOK! Gary comes!',
  '“I am a ball,” says Gary.',
  '“You are OUR Gary,” says Egg Seven.',
  'Eggs do not bounce. Gary does!',
  'Ping! Pong! Ping! Pong! Hooray!',
  'This is Kevin. Kevin is an egg. Shh, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here is a box of twelve eggs. Egg, egg, egg, egg. And at the very end, Gary. Gary is a perfectly normal egg. Gary says so.',
  'Eggs are smooth and heavy. If you tap an egg, it goes “tup.” Gary is very round and very light. If you tap Gary, he goes “TOK!” Don’t say anything, {name}.',
  'Every morning, the eggs sit very still. It is what eggs do best. But Gary goes up and down. Tok, tok, tok! “Eggs do not bounce,” says Egg One. “I am not bouncing,” says Gary. “I have the hiccups.”',
  'The eggs whisper. “Gary is very round.” “Gary is very bouncy.” Egg One thinks and thinks. Then she says, “We will do a test. An egg test. Then we will know if Gary is an egg.” “I love tests!” says Gary.',
  'First, the water. Egg One gets in and goes right down to the bottom. Fresh eggs do that. They sink. Then Gary gets in. He does not sink. He floats on the top like a little boat! “I am a good swimmer,” says Gary.',
  'Next, the light. If you shine a bright light on an egg, you can see a round shadow inside. That is the yolk, the yellow part. The eggs shine a light on Gary. There is no shadow. There is nothing in there! “I skipped breakfast,” says Gary.',
  'Then Egg Seven sees some very small words on the back of Gary. She reads them out loud. “It says, PING-PONG BALL.” Nobody says a word. “That is my middle name,” says Gary.',
  '“Gary,” says Egg One, “I think you are a ball.” Gary stops bouncing. He sits very, very still, just like an egg. Then he rolls away, all by himself, and hides behind the teapot.',
  'Little Egg Seven misses Gary. She leans out of the box to look for him. She leans too far. Oops! Out she rolls. She rolls across the counter, and she can’t stop!',
  'She is rolling to the edge! The floor is a long, long way down, and it is hard. “Stop!” shout the eggs. But they can’t run, and they can’t jump. “Eggs do not bounce,” whispers Egg One.',
  'TOK! Gary bounces out from behind the teapot. Tok, tok, TOK! He bounces up high and lands on one end of a big wooden spoon. The spoon tips over, clonk, in front of Egg Seven. It is like a gate! She rolls into it, and she stops. She is safe!',
  'It is very quiet. “An egg can’t do that,” says Egg One. “No,” says Gary in a small voice. “I don’t think I am an egg. I think I am a ball. I just liked it here.”',
  '“You are not an egg,” says Egg Seven. “You are our Gary!” Egg One looks at the box. “There are twelve places,” she says. “Eleven are for eggs. One is for Gary.” So Gary hops back in.',
  'Now there is a new rule in the box. Egg One writes it inside the lid. “EGGS DO NOT BOUNCE. GARY BOUNCES FOR US.” “And now,” says Egg One, “let’s play Gary’s game! What is it called? Ping-pong!”',
  'The eggs make a little net out of a tea bag. Two eggs hold teaspoons. Gary flies over the net. Ping! He flies back again. Pong! “WHEEE!” says Gary. “This is what I’m for!”',
  'The next day, somebody new comes to the box. He is small and brown and hairy. He is a kiwi fruit. “This is Kevin,” says Gary. “Kevin is a perfectly normal egg.” The eggs look at Kevin. “Good morning, Kevin,” they say. Shh, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is a blue egg box. It has twelve places for twelve eggs. Here is an egg. Here is another egg. Here are nine more eggs. And here, at the very end, is Gary. Gary is a perfectly normal egg. He told us so.',
  'Eggs are a little bit pointy at one end. Gary is round all over. Eggs are heavy. Gary is as light as a feather. If you tap an egg, it goes “tup.” If you tap Gary, he goes “TOK!” “It’s just my voice,” says Gary. Don’t say anything, {name}.',
  'Every morning, the eggs practice sitting still. Egg One is in charge. “Good sitting, everybody,” she says. Then comes a sound from the back row. Tok, tok, tok! Gary is going up and down. “Eggs do not bounce,” says Egg One. “I’m not bouncing,” says Gary, going past her. “I have the hiccups.”',
  'The eggs begin to whisper. “He’s very round.” “He’s very bouncy.” “Last night he talked in his sleep,” says little Egg Seven. “He said, ‘Your turn to serve.’” Egg One thinks for a long time. “We will do an egg test,” she says. “Water first.” “Good,” says Gary. “I’m very good at being an egg.”',
  'The first test is the water test. A fresh egg is heavy, so it sinks. Egg One gets in. Blub. Down she goes, and she sits on the bottom. Now it is Gary’s turn. Gary gets in. He stays on the top and spins around like a little boat. “I’m a very good swimmer,” says Gary. “Did I win?”',
  'Next is the light test. If you shine a bright light behind an egg, you can see a round shadow inside it. That is the yolk, the yellow part. Egg Four stands in front of the lamp. There is the shadow! Then Gary stands in front of the lamp. He glows all over, like a tiny moon. There is nothing inside him at all. “I skipped breakfast,” says Gary.',
  'Then little Egg Seven sees something on Gary’s back. It is some very small writing. She doesn’t want to read it out. She reads it out anyway. “It says, PING-PONG BALL.” It is very quiet in the egg box. “That’s my middle name,” says Gary. “Gary Ping-Pong Ball Egg.”',
  '“Gary,” says Egg One, as kindly as she can, “I don’t think you are an egg. I think you are a ball.” Gary stops hiccuping. For the first time ever, he sits perfectly still. It is the best sitting anyone has ever seen. Then he rolls off across the counter, all by himself, and stops behind the teapot.',
  'Little Egg Seven misses Gary already. She climbs up on the side of the box to look for him. She leans out a bit. She leans out a bit more. Then, oops, out she rolls! She rolls past the salt. She rolls past the spoons. Eggs are good at sitting. They are not good at stopping.',
  'Egg Seven is rolling straight for the edge. Past the edge, it is a long way down, and the floor is very hard. “Stop!” shout the eggs. “Help!” But they can’t run, and they can’t jump. All they can do is sit. “Eggs do not bounce,” whispers Egg One. It has never sounded so bad.',
  'TOK! Something comes over the top of the teapot. It is Gary! A big wooden spoon is lying across a bowl, only just balancing, like a seesaw. Gary bounces, tok, tok, TOK, and lands right on one end. The other end comes down, clonk, just in front of Egg Seven, like a gate. She rolls up to it. She bumps it, very gently. She stops.',
  'Nobody says anything for a while. “An egg could not have done that,” says Egg One. “No,” says Gary in a small voice. “I don’t think I’m an egg. I think I’ve known for a while. I just liked it here. It’s a very nice box.”',
  '“You’re right. You’re not an egg,” says Egg Seven. “You’re our Gary. That’s better.” Egg One looks at the empty place in the box. “I have counted again,” she says. “There are twelve places. Eleven are for eggs, and one is for Gary. It has always been like that.” It has not always been like that. Nobody says so.',
  'Egg One writes a new rule inside the lid. It says: “EGGS DO NOT BOUNCE. GARY DOES IT FOR US.” Gary reads it four times. “Now then,” says Egg One. “It says ping-pong on your back. What is ping-pong?” “I don’t know,” says Gary. “But I dream about it.” “Then we had better play it,” says Egg One.',
  'The eggs make a net out of an old tea bag. Two eggs hold teaspoons for bats. Over the net goes Gary. Ping! Back he comes. Pong! Ping! Pong! The eggs all sit very still and watch, which makes them a wonderful crowd. “So THIS is what I’m for!” shouts Gary, going over again.',
  'The next morning, there is somebody new by the box. He is small, and brown, and very hairy. If you ask me, he is a kiwi fruit. “This is Kevin,” says Gary. “Kevin is a perfectly normal egg.” Eleven eggs look at Kevin. Kevin looks at the eggs. “Good morning, Kevin,” says Egg Seven, and she moves over. Please don’t say anything, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is a blue egg box on a kitchen counter. It has twelve places, for twelve eggs. Here is an egg. Here is another egg. Here are nine more, sitting up nicely. And here, at the very end of the back row, is Gary. Gary is a perfectly normal egg. We know this because Gary mentions it quite often.',
  'The other eggs are a little bit pointy at one end. Gary is not pointy anywhere. The other eggs are heavy for their size. Gary is so light that he has to hold on when somebody sneezes. If you tap an egg, it goes “tup.” If you tap Gary, he goes “TOK!” “I have a cold,” says Gary. Please don’t say anything, {name}.',
  'Every morning, the eggs practice sitting still. Egg One is in charge, because she is in the first place. “Lovely sitting, everybody,” she says. Then comes a sound from the back row. Tok, tok, tok! Gary is going up and down, higher each time. “Gary,” says Egg One, “eggs do not bounce.” “I’m not bouncing,” says Gary, on his way past. “These are hiccups.”',
  'The eggs begin to whisper. It is a small box, so everybody can hear. “He’s very round.” “He’s very bouncy.” “Last night he talked in his sleep,” says little Egg Seven. “He said, ‘Your turn to serve.’” Egg One thinks for a long time. “We will do an egg test,” she says at last. “We will start with water.” “Wonderful,” says Gary. “Being an egg is my best subject.”',
  'The first test is the water test. A fresh egg is heavy, so when you put it in water, it sinks. Egg One goes in. Blub, blub. She sits on the bottom and looks pleased. Now it is Gary’s turn. Gary goes in, and Gary stays exactly where he is, on the top, spinning slowly like a very small boat. The eggs look at each other. “I’ve had swimming lessons,” says Gary. “Did I win?”',
  'Next is the light test. If you shine a bright light behind an egg, you can see a round, dark shadow inside. That is the yolk, the yellow part. Egg Four stands in front of the lamp, and there is her yolk, plain as anything. Then Gary stands in front of the lamp. He glows all over, like a tiny moon. There is no shadow. There is nothing inside him at all. “I skipped breakfast,” says Gary.',
  'Then little Egg Seven sees something on Gary’s back, where he can’t see it himself. It is some very small writing. She doesn’t want to read it out, but everybody is waiting. “It says, PING-PONG BALL,” she whispers. It is very quiet in the egg box. “That’s my middle name,” says Gary. “Gary Ping-Pong Ball Egg. It’s an old family name.”',
  '“Gary,” says Egg One, as kindly as she can, “I don’t think you’re an egg. I think you’re a ball.” Gary stops hiccuping. For the first time ever, he sits perfectly still. It is the best sitting anyone has ever seen, and nobody enjoys it. Then he climbs out of the twelfth place and rolls away across the counter, tok, tok, tok, until he is behind the teapot, where no one can see him.',
  'Little Egg Seven misses Gary already. She climbs up on the side of the box to see if he is all right. She leans out a bit. She leans out a bit more. “Gary?” she calls. Then, oops, out she rolls! She rolls past the salt. She rolls past the jam. Eggs are very good at sitting. They are not at all good at stopping. And there, straight ahead, is the edge of the counter.',
  'Egg Seven is rolling straight for the edge. Past the edge, it is a very long way down, and the floor is made of very hard tiles. “Stop!” shout the eggs. “Somebody do something!” But they can’t run, and they can’t jump. All they can do is sit, and they are doing that already. “Eggs do not bounce,” whispers Egg One. She has said it every day. It has never sounded so bad.',
  'TOK! Something small and white comes flying over the teapot. It is Gary! A big wooden spoon is lying across a bowl, only just balancing, like a seesaw. Gary bounces off the bread bin. He bounces off the wall. He lands right on one end of the spoon. It tips, and the other end comes down, clonk, at the very edge of the counter, like a gate. Egg Seven rolls up to it. She bumps it, very gently. She stops.',
  'Nobody says anything for quite a long while. “No egg in the world could have done that,” says Egg One. “No,” says Gary, in a small voice. “I don’t think I’m an egg. I think I’ve known since the water. I just liked it here. It’s a very nice box, and Egg Seven says good morning to me.”',
  '“You’re right. You’re not an egg,” says Egg Seven. “You’re our Gary. That’s better.” Egg One turns and looks at the empty place at the end of the back row. She looks for some time. “I have counted again,” she says. “This box has twelve places. Eleven are for eggs, and one is for Gary. It has always been like that.” It has not always been like that. Nobody says so. Gary hops in.',
  'Egg One writes a new rule inside the lid, in her best writing. It says: “EGGS DO NOT BOUNCE. GARY DOES IT FOR US.” Gary reads it four times and has to look at the ceiling for a moment. “Now then,” says Egg One. “It says ping-pong on your back. What is ping-pong?” “I don’t know,” says Gary. “But I dream about it every night. There’s a little net.” “Then we had better play it,” says Egg One. “Who’s first?”',
  'The eggs make a little net out of an old tea bag, and use two teaspoons for bats. Over the net goes Gary. Ping! Back he comes. Pong! Ping! Pong! Everybody gets a turn. The rest of the eggs sit very still and watch, which makes them the best crowd in the world. “So THIS is what I’m for!” shouts Gary, on his way over. “Your turn to serve!” cries Egg Seven. Now everybody knows what that means.',
  'The next morning, there is somebody new standing beside the box. He is small, and brown, and very hairy indeed. If you ask me, he is a kiwi fruit. “Everybody, this is Kevin,” says Gary. “Kevin is a perfectly normal egg.” Eleven eggs look at Kevin. Kevin looks nervous. “Good morning, Kevin,” says Egg Seven. “What a lovely coat,” says Egg One. And they find him an eggcup to sit in. Please don’t say anything, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is a blue egg box on a kitchen counter. It has twelve places, for twelve eggs. Here is an egg. Here is another egg. Here are nine more, all sitting up nicely and saying nothing, which is what eggs do. And here, at the very end of the back row, is Gary. Gary is a perfectly normal egg. We know this because Gary mentions it quite often, usually before anybody has asked.',
  'The other eggs are a little bit pointy at one end. Gary is not pointy anywhere. The other eggs feel heavy for their size, because they are full. Gary is so light that he has to hold on to the box when somebody sneezes. If you tap an egg, it goes “tup.” If you tap Gary, he goes “TOK!” “I have a bit of a cold,” says Gary. You may have noticed something, {name}. Please don’t say anything.',
  'Every morning, the eggs practice sitting still. Egg One is in charge, because she is in the first place and has a loud whisper. “Lovely sitting, everybody,” she says. Then comes a sound from the back row. Tok, tok, tok! Gary is going up and down, a little higher each time. “Gary,” says Egg One, “eggs do not bounce.” “I’m not bouncing,” says Gary, on his way up. “These are hiccups,” he adds, on his way down.',
  'The eggs begin to whisper. It is a small box, so everybody hears everything, including Gary. “He’s very round.” “He’s very bouncy.” “Last night he talked in his sleep,” says little Egg Seven. “He said, ‘Your turn to serve.’” Nobody knows what that means. Egg One thinks for a long time. “There is a test for this,” she says at last. “We will start with water.” “Wonderful,” says Gary. “Being an egg is my best subject.”',
  'The first test is the water test. A fresh egg is heavy, so when you put it in water, it sinks to the bottom. This is true, and it works every time. Egg One goes in. Blub, blub. She sits on the bottom, looking pleased with herself. Now it is Gary’s turn. Gary goes in, and Gary stays exactly where he is, on the top, spinning slowly like a very small boat. The eggs look at each other. “I’ve had swimming lessons,” explains Gary. “Did I win?”',
  'Next is the light test. If you shine a bright light behind an egg, you can see a round, dark shadow inside. That is the yolk, the yellow part. Farmers really do look at eggs this way. Egg Four stands in front of the lamp, and there is her yolk, plain as anything. Then Gary stands in front of the lamp. He glows all over, like a tiny moon. It is rather beautiful. It is also completely empty. “I skipped breakfast,” says Gary.',
  'Then little Egg Seven sees something on Gary’s back, in the one spot where he could never see it himself. It is some very small green writing. She doesn’t want to read it out, but everybody is waiting. “It says, PING-PONG BALL,” she whispers. It is very quiet in the egg box. “That’s my middle name,” says Gary, after a while. “Gary Ping-Pong Ball Egg. It’s an old family name.” His voice goes a bit thin on the word “Egg.”',
  '“Gary,” says Egg One, as kindly as she can, “I don’t think you’re an egg. I think you’re a ball.” Gary stops hiccuping. For the first time ever, he sits perfectly still. It is the best sitting anyone has ever seen, and nobody enjoys it at all. “I see,” says Gary politely. “Then this must be somebody else’s place.” He climbs out of the box and rolls away across the counter, very quietly for him, until he is behind the teapot, where no one can see him.',
  'Little Egg Seven misses Gary already. The place next to her is so quiet. She climbs up on the side of the box to see if he is all right. She leans out a bit. She leans out a bit more. “Gary?” she calls. Then, oops, out she rolls! She rolls past the salt. She rolls past the jam. Eggs are extremely good at sitting. They are not at all good at stopping. And there, straight ahead and getting closer, is the edge of the counter.',
  'Egg Seven is rolling straight for the edge. Past the edge, it is a very long way down, and the floor is made of very hard tiles. “Stop!” shout ten eggs, all together. “Somebody do something!” But they can’t run, and they can’t jump. All they can do is sit, and they are doing that already. “Eggs do not bounce,” whispers Egg One. She has said it every single day. It has never sounded like bad news before.',
  'TOK! Something small and white comes flying over the teapot. It is Gary! A big wooden spoon is lying across a mixing bowl, only just balancing, like a seesaw. Gary bounces off the bread bin. He bounces off the wall. He bounces off a potato, who says, “Excuse me!” Then he lands right on one end of the spoon. It tips, and the other end comes down, clonk, at the very edge of the counter, like a gate. Egg Seven rolls up to it. She bumps it, very gently. She stops.',
  'Nobody says anything for quite a long while. “No egg in the world could have done that,” says Egg One. “No,” says Gary, in a small voice. “About that. I don’t think I’m an egg. I think I’ve known since the water, and I had an idea before that. I just liked it here. It’s a very nice box, and Egg Seven says good morning to me.” He gets ready to roll away again.',
  '“You’re right. You’re not an egg,” says Egg Seven. “You’re our Gary. That’s better, because we have lots of eggs.” Egg One turns and looks at the empty place at the end of the back row. She looks for some time. “I have counted again,” she announces. “This box has twelve places. Eleven are for eggs, and one is for Gary. It has always been like that.” It has not always been like that. Nobody says so. Gary hops in, and he fits exactly as well as he ever did.',
  'Egg One writes a new rule inside the lid, in her best writing. It says: “EGGS DO NOT BOUNCE. GARY DOES IT FOR US.” Gary reads it four times and has to look at the ceiling for a moment. “Now then,” says Egg One briskly. “It says ping-pong on your back. What is ping-pong?” “I’m not sure,” says Gary. “But I dream about it every night. There’s a little net, and everybody is pleased to see me.” “Then we had better play it,” says Egg One. “Who would like to go first?”',
  'The eggs make a little net out of an old tea bag, and use two teaspoons for bats. Over the net goes Gary. Ping! Back he comes. Pong! Ping! Pong! Everybody gets a turn. The rest of the eggs sit very still and watch, which makes them the best crowd in the world. Their heads go left. Their heads go right. “So THIS is what I’m for!” shouts Gary, on his way over. “Your turn to serve!” cries Egg Seven, and at last everybody knows what that means.',
  'The next morning, there is somebody new standing beside the box. He is small, and brown, and very hairy indeed. If you ask me, he is a kiwi fruit. “Everybody, this is Kevin,” says Gary. “Kevin is a perfectly normal egg.” Eleven eggs look at Kevin. Kevin looks at his feet, which he hasn’t got. “Good morning, Kevin,” says Egg Seven. “What a lovely warm coat,” says Egg One. Then they find him an eggcup and put it right next to Gary. You may have noticed something, {name}. Please don’t say anything.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is a blue egg box on a kitchen counter, between the teapot and the bread bin. It has twelve places, for twelve eggs. Here is an egg. Here is another egg. Here are nine more, all sitting up nicely and saying nothing, which is mostly what eggs do. And here, at the very end of the back row, is Gary. Gary is a perfectly normal egg. We know this because Gary mentions it quite often, usually before anybody has asked, and sometimes in his sleep.',
  'The other eggs are a little bit pointy at one end. Gary is not pointy anywhere. The other eggs feel heavy for their size, because they are full of egg. Gary is so light that he has to hold on to the box whenever somebody sneezes. If you tap an egg, it goes “tup.” If you tap Gary, he goes “TOK!” “I have a bit of a cold,” says Gary. He has had it since the day he arrived. You may have noticed something by now, {name}. Please don’t say anything. He is very happy.',
  'Every morning, the eggs practice sitting still. Egg One is in charge, because she sits in the first place and has a very loud whisper. “Lovely sitting, everybody,” she says. “I can hardly tell you’re here.” Then comes a sound from the back row. Tok, tok, tok! Gary is going up and down, a little higher each time. “Gary,” says Egg One, “there is one rule in this box. Eggs do not bounce.” “I’m not bouncing,” says Gary, on his way up. “These are hiccups,” he adds, on his way down.',
  'The eggs begin to whisper. It is a small box, so everybody hears everything, including Gary. “He’s awfully round.” “He’s awfully bouncy.” “Last night he talked in his sleep,” says little Egg Seven, who sits next to him and likes him very much. “He said, ‘Your turn to serve.’” Nobody knows what that means. Egg One thinks for a long time. “There is a proper test for this,” she says at last. “We will start with water.” “Wonderful,” says Gary. “Being an egg is my best subject.”',
  'The first test is the water test. A fresh egg is heavier than water, so when you put it in, it sinks to the bottom. This is true, and you can try it. Egg One goes in. Blub, blub. She sits on the bottom, looking pleased with herself. Now it is Gary’s turn. Gary goes in, and Gary stays exactly where he is, on the top, spinning slowly like a very small boat with nowhere to be. The eggs look at each other. An egg coughs. “I’ve had swimming lessons,” explains Gary. “Did I win?”',
  'Next is the light test. If you shine a bright light behind an egg, you can see a round, dark shadow inside. That is the yolk, the yellow part. Farmers really do check eggs this way, and they call it candling, because they used to do it with a candle. Egg Four stands in front of the lamp, and there is her yolk, plain as anything. Then Gary stands in front of the lamp. He glows all over, like a tiny moon. It is rather beautiful. It is also completely empty. “I skipped breakfast,” says Gary.',
  'Then little Egg Seven sees something on Gary’s back, in the one spot where he could never see it himself. It is some very small green writing. She doesn’t want to read it out. She wishes she had never learned to read. But everybody is waiting. “It says, PING-PONG BALL,” she whispers. It is very quiet in the egg box. “That’s my middle name,” says Gary, after a while. “Gary Ping-Pong Ball Egg. It’s an old family name.” But his voice goes a bit thin on the word “Egg,” and he doesn’t look at anybody.',
  '“Gary,” says Egg One, as kindly as she can, “I don’t think you’re an egg. I think you’re a ball.” Gary stops hiccuping. For the first time ever, he sits perfectly still. It is the best sitting anyone has ever seen, and nobody enjoys it at all. “I see,” says Gary politely. “Then this must be somebody else’s place. I’m sorry I got it all bouncy.” He climbs out of the box and rolls away across the counter, very quietly for him, until he is behind the teapot, where no one can see him. The twelfth place looks much bigger with nobody in it.',
  'Little Egg Seven misses Gary already. The place next to her is so quiet that she can hear the clock. She climbs up on the side of the box to see if he is all right. She leans out a bit. She leans out a bit more. “Gary?” she calls. Then, oops, out she rolls! She rolls past the salt. She rolls past the jam. “I’m sorry to bother anyone,” she says, going by. Eggs are extremely good at sitting. They are not at all good at stopping. And there, straight ahead and getting closer, is the edge of the counter.',
  'Egg Seven is rolling straight for the edge. Past the edge, it is a very long way down, and the floor is made of very hard tiles. “Stop!” shout ten eggs, all together, which is the most noise that box has ever made. “Somebody do something!” But they can’t run, and they can’t jump. All they can do is sit, and they are doing that already, as hard as they can. “Eggs do not bounce,” whispers Egg One. She has said it every single day. It has never sounded like bad news before.',
  'TOK! Something small and white comes flying over the teapot. It is Gary! Now, a big wooden spoon is lying across a mixing bowl, only just balancing, like a seesaw. Even something as light as Gary could tip it. Gary bounces off the bread bin. He bounces off the wall. He bounces off a potato, who says, “Excuse me!” Then he lands right on one end of the spoon. Down goes his end, and round swings the other, clonk, to the very edge of the counter, like a gate. Egg Seven rolls up to it. She bumps it, very gently. She stops.',
  'Nobody says anything for quite a long while. “No egg in the world could have done that,” says Egg One. “No,” says Gary, in a small voice. “About that. I don’t think I’m an egg. I think I’ve known since the water, and I had a sort of idea before that, whenever I bounced. I just liked it here. I rolled in by mistake one night, and it was a very nice box, and Egg Seven said good morning to me. Nobody had ever said good morning to me.” He gets ready to roll away again.',
  '“You’re right. You’re not an egg,” says Egg Seven. “You’re our Gary. That’s better. We’ve got lots of eggs, and only one of you.” Egg One turns and looks at the empty place at the end of the back row. She looks for some time. “I have counted again,” she announces. “This box has twelve places. Eleven are for eggs, and one is for Gary. It has always been like that.” It has not always been like that. Nobody says so. Gary hops in, and he fits exactly as well as he ever did, which is to say, he rattles a bit.',
  'Egg One crosses out the old rule inside the lid and writes a new one, in her best writing. It says: “EGGS DO NOT BOUNCE. GARY DOES IT FOR US.” Gary reads it four times and has to look at the ceiling for a moment. “Now then,” says Egg One briskly, because she has to look at the ceiling too. “It says ping-pong on your back. What is ping-pong?” “I’m not sure,” says Gary. “But I dream about it every night. There’s a little net, and everybody is pleased to see me.” “Then we had better play it,” says Egg One. “Who would like to go first?”',
  'The eggs make a little net out of an old tea bag, and use two teaspoons for bats. Over the net goes Gary. Ping! Back he comes. Pong! Ping! Pong! Everybody gets a turn, even Egg One, who turns out to be alarmingly good. The rest of the eggs sit very still and watch, which makes them the best crowd in the world. They look left. They look right. They look left. “So THIS is what I’m for!” shouts Gary, on his way over. “Your turn to serve!” cries Egg Seven, and at last everybody knows what that means.',
  'The next morning, there is somebody new standing beside the box. He is small, and brown, and very hairy indeed. If you ask me, he is a kiwi fruit. But nobody has asked me. “Everybody, this is Kevin,” says Gary. “Kevin is a perfectly normal egg.” Eleven eggs look at Kevin. Kevin looks at his feet, which he hasn’t got. “Good morning, Kevin,” says Egg Seven. “What a lovely warm coat,” says Egg One. “Do you bounce?” “No,” says Kevin. “Perfect,” says Egg One. Then they find him an eggcup and put it right next to Gary. You may have noticed something, {name}. Please don’t say anything.',
];

export default {
  id: 'perfectly-normal-egg',
  title: 'Gary Is a Perfectly Normal Egg',
  mood: 'daytime',
  genre: 'funny',
  voice: 'deadpan',
  touches: ['silly-food', 'oops-to-wow'],
  blurb:
    'Twelve eggs live in a blue box, and one of them is very round, very light and goes boing. Gary says he is a perfectly normal egg. The day he admits he isn’t is the day he saves everybody.',
  lesson: 'You don’t have to be the same as everyone else to belong.',
  artStyle:
    'Layered cut-paper art: thick sheets of colored paper stacked with real soft shadows between the layers, so each page looks like a tiny paper stage. Clean and calm, with a lot of empty space, to match the flat, straight-faced jokes. A sky-blue egg box, a butter-yellow counter, a tomato-red teapot, teal wall. The eggs are smooth cream and tan paper ovals with two small dot eyes and very little else, and each has one paper detail: Egg One wears round glasses, Egg Four a small bow tie, little Egg Seven has three freckles. Gary is a perfectly round, plain white ping-pong ball, clearly not an egg, with big hopeful eyes. The humor comes from everybody keeping a completely straight face.',
  scenes: [
    'A blue egg box from the side, eleven eggs in a neat row and one perfectly round white ball, Gary, at the end, all looking straight at the reader.',
    'Close-up of an egg and Gary side by side, a teaspoon tapping each: a small “tup” by the egg, a big “TOK” by Gary, who looks innocent.',
    'Morning light. Eleven eggs sitting perfectly still in the box; Gary caught in mid-air above his place, hopping, looking casual.',
    'The eggs leaning together and whispering; Egg One, in round glasses, points at a tiny chart that says EGG TEST; Gary beams, delighted.',
    'A clear container of water: Egg One sits on the bottom, looking dignified; Gary floats and spins on top like a little boat.',
    'A dark counter with one bright lamp. Egg Four shows a round yolk shadow inside; beside Egg Four, Gary glows all over like a tiny moon, quite empty.',
    'Little Egg Seven peering at tiny printed words on Gary’s back that read PING-PONG BALL; every other egg frozen.',
    'Gary rolling away alone across the wide, empty counter toward a red teapot, small and slow; the eggs watch from the box.',
    'Little Egg Seven tipping out over the side of the box, eyes wide, starting to roll past the salt.',
    'Egg Seven rolling toward the edge of the counter with the floor far below; the eggs in the box all calling out, unable to move.',
    'Gary bouncing high over the teapot and landing on one end of a long wooden spoon; its other end tips down like a gate right in front of Egg Seven, who is stopped safely.',
    'Everyone quiet. Gary small and alone in the middle of the counter; the row of eggs looking at him kindly.',
    'Gary settling back into his own place in the box; Egg Seven leaning against him; Egg One counting twelve.',
    'Inside the lid of the box, Egg One has written: EGGS DO NOT BOUNCE. GARY DOES IT FOR US. Gary reads it, glowing with pride.',
    'A ping-pong game on the counter: a tea-bag net, two eggs holding teaspoons, Gary flying joyfully over the net, a motionless crowd of eggs.',
    'The next morning. A small, brown, hairy kiwi fruit named Kevin stands by the box beside Gary; eleven eggs look at Kevin with completely straight faces.',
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
      ask: '{name}, what should Egg One use for the egg test: a big blue bowl or a soup pot?',
      options: [
        {
          icon: '🥣',
          label: 'A big blue bowl',
          line: 'Egg One picks the big blue bowl and fills it to the top.',
        },
        {
          icon: '🍲',
          label: 'A soup pot',
          line: 'Egg One picks the soup pot and fills it to the top.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: '{name}, who should play Gary’s game first: Egg Seven or Egg One?',
      options: [
        {
          icon: '🥚',
          label: 'Egg Seven',
          line: 'Egg Seven gets to play first. She is very excited. She sits still.',
        },
        {
          icon: '👓',
          label: 'Egg One',
          line: 'Egg One gets to play first. She polishes her glasses.',
        },
      ],
    },
  ],
} satisfies StarterStory;
