import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}! I am going to POP!',
  'My name is Big Boom. It’s hot in here!',
  'Three, two, one… nothing.',
  'POP! That was Dolores.',
  'Pop! Pop! Pop! Not me. Not me.',
  'Don’t look at me, {name}! Did you peek?',
  'Puffy, puffy, puffy… Nope.',
  'Quiet now. Tink. Just little me.',
  'What if I never pop, {name}?',
  'Dolores gives me a soft hug.',
  '“Back in, Boom! And Stan! And Mo!”',
  'Warm… warmer… How are you, Stan?',
  'POP!!!',
  'It was me! I’m big and fluffy!',
  'Pop! Stan! Pop! Mo! Hooray!',
  'Wait! I’ll do it again! Three, two, one…',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}! You are just in time. I am a little piece of popcorn, but I have not popped yet. I am still small and yellow and hard. But any second now, I am going to POP!',
  'My name is Big Boom. I picked it myself! I am in a pan with a hundred friends. Grandpa Lou makes the pan hot. When we get hot, the water inside us turns to steam. It pushes and pushes, and then we go POP!',
  'Here I go! Cover your ears, {name}! Three… two… one… Hmm. Nothing happened. I am still small. That was just for practice.',
  'POP! Was that me? No. That was Dolores. She was small and yellow, just like me. Now she is big and white and fluffy, like a cloud. Good for Dolores. I’m next!',
  'Pop! Pop! Pop, pop, POP! Everybody is popping! It looks like snow in here. White, fluffy popcorn is flying all around. But not me. I’m fine! I’m just saving my pop for later.',
  'Wait. I know what’s wrong! You are looking at me, {name}! I can’t pop when somebody is looking. Close your eyes! …Did you peek? You peeked! Okay. I need a new plan. I will think about something big and puffy.',
  'I think puffy thoughts. I hold my breath. I squeeze my eyes shut. I say, “Puffy, puffy, puffy!” I go a little bit orange. But I do not pop. I just get the hiccups.',
  'Now it is quiet in the pan. The popping has stopped. Grandpa Lou tips us all into a big bowl. My friends land softly. Fluff, fluff, fluff. I land on the bottom. Tink. I am still small and hard.',
  'Can I tell you a secret, {name}? Come close. I was not saving my pop. I don’t know how to do it. All my friends did it, and I can’t. What if I never, ever pop?',
  'Something soft sits down next to me. It’s Dolores! “I didn’t do anything special,” she says. “I just got warm. Everyone gets warm at a different time.” Then she gives me a hug. It is like hugging a cloud.',
  'A big hand comes down. It’s Grandpa Lou! He finds me at the bottom of the bowl. He finds Stan and Mo, too. They didn’t pop either! “There are always some late ones,” he says. “Let’s give you a bit more time.” And he puts us back in the pan.',
  'It is warm in here. It is nice. I don’t count this time. I don’t hold my breath. I ask Stan and Mo how they feel. “A bit scared,” says Mo. “Me too,” I say. “Let me tell you a joke. Why did the corn go to the doctor? Because it had an…”',
  'POP!!! …ear ache! Wait. What was that? Was that… Was that ME?',
  'It was me! I popped! Look, {name}! I am big and white and fluffy now. My soft inside puffed up and came outside. I look like a sheep! A very handsome sheep! And I didn’t even cover my ears!',
  'POP! That’s Stan! POP! That’s Mo! We did it! Dolores claps for us. Then Grandpa Lou puts us all on a long string. He hangs us in the window, and we look like snow. I am right in the middle!',
  'Wait, {name}! Don’t go! I think I am going to do it again! Cover your ears! Three… two… one… Nothing. Oh. Dolores says popcorn only pops one time. That’s okay. It was a really good one!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}! You’re just in time. See me? I’m the little yellow one, waving. I am a popcorn seed. Right now I’m small and hard, but that is about to change. Any second now, I am going to pop. It’s going to be ENORMOUS.',
  'My name is Big Boom. I picked it myself. I’m in a pan with a hundred friends, and Grandpa Lou is warming us up. Here is how it works. There is a tiny drop of water inside each of us. When it gets hot, it turns to steam. The steam pushes and pushes until, POP!',
  'Here I go! Cover your ears, {name}! Are they covered? Three… two… one… … Did you hear anything? No. Me neither. That was only practice. A very good one, I thought.',
  'POP! Was that me? Let me check. No. That was Dolores. One second ago, she was small and yellow, just like me. Now she’s white and puffy, like a cloud with a hat on. Well done, Dolores. Very nice. I’m next.',
  'Pop! Pop-pop! Pop, pop, POP! Now everybody’s popping! They jump up, they bump the lid, and they come down white and puffy. It looks like it’s snowing in here. Not me, though. I’m fine! I’m not worried. I’m just saving mine. The best one always goes last.',
  'Wait a minute. I know what’s wrong. It’s you, {name}! You’re looking at me. Nobody can pop when somebody’s looking. Close your eyes. Count to three. … Now open them. Still me? You peeked! Fine. New plan. I’m going to think about something big and puffy. Then I’ll GET big and puffy.',
  'I’m thinking puffy thoughts. I’m holding my breath. I’m squeezing so hard that I’ve gone a bit orange. Puffy, puffy, puffy, puffy… Pop? No. That was a hiccup. Hic. Thinking about it doesn’t work at all.',
  'It’s gone quiet in here. No more pops. Grandpa Lou turns off the heat and tips us all into a big blue bowl. My friends come down softly, like snow. Fluff, fluff, fluff. And then there’s me. Tink. Right to the bottom. That’s the sound of somebody who hasn’t popped.',
  '{name}? Can I tell you something? Come a bit closer. I wasn’t saving it. I just said that. The truth is, I don’t know how to pop. Everybody else did it, and I tried so hard, and I’m still the same. What if I’m the one who never does?',
  'Something soft squashes down next to me. It’s Dolores! “Can I tell you MY secret?” she says. “I didn’t do anything clever. I wasn’t even trying. I just got warm enough. Some of us take longer to get warm, that’s all.” Then she leans on me. It’s like being leaned on by a cloud.',
  'Then a big, warm hand comes down through the fluff. It’s Grandpa Lou. “There you are,” he says. “There are always a few late ones.” A FEW? He finds Stan. He finds Mo. They didn’t pop either! They’ve been at the bottom all this time. “You just need a bit longer,” says Grandpa Lou, and he puts all three of us back in the pan.',
  'It gets warm. Then it gets warmer. This time, I don’t count down. I don’t squeeze. “How are you doing?” I ask the others. “A bit scared,” says Mo. “Me too,” I say, and that makes all of us feel better. “I know a joke,” I tell them. “Why did the corn go to the doctor? Because it had an…”',
  'POP!!! …ear ache. Wait. What was that noise? Who did that? Stan, was that you? Mo? No? Then that means… {name}! Was that ME?',
  'It WAS me! I popped! Look at me, {name}! I’ve turned inside out! That’s what popping is. The soft, white part was inside me all the time, and now it’s on the outside. I’ve got a fluffy bit here and a curly bit there. I look like a sheep. A very handsome sheep.',
  'POP! There goes Stan! POP! There goes Mo! Now it’s a party. Dolores says it was worth the wait. Then Grandpa Lou threads us onto a long, long string, one by one. It tickles! He hangs us across the window, like a row of little clouds. I’m right in the middle, next to Dolores.',
  'Wait, {name}! Don’t close the book! I’ve got a funny feeling. I think I’m going to do it again! Cover your ears! Three… two… one… … Nothing. Dolores says popcorn only pops once. That’s all right. Mine was worth waiting for. Do you want to hear about it?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh, hello, {name}! You’re just in time. See me? Down here. Small, yellow, waving. I am a popcorn kernel, which is a seed of corn that hasn’t popped yet. The important word there is YET. Any second now, I am going to pop, and it is going to be ENORMOUS. You may want to sit down.',
  'My name is Big Boom. I picked it myself. I’m in a big pan with a glass lid and a hundred friends, and Grandpa Lou is warming us up. Here is how popping works. There is a tiny drop of water inside each of us. When we get hot, the water turns into steam. The steam wants to get out. It pushes, and it pushes, and it pushes, until, POP!',
  'All right. Here I go! Cover your ears, {name}! Both of them. Three… two… one… … You can uncover them now. Nothing happened. That was only a practice pop. All the great ones practice. You were very good at the ears.',
  'POP! Was that me? Let me check. No. Still small. That was Dolores. One second ago, she was a little yellow kernel, just like me. Now she’s as white and puffy as a cloud wearing a hat. “Ooh!” says Dolores. “That tickled!” Well done, Dolores. Very nice. A bit early, but nice. I’m next.',
  'Pop! Pop-pop! Poppity-pop-pop-POP! Now they’re all at it! They leap up, bump the lid, and come down white and puffy, until it looks like a snowstorm in here. “Wheee!” “Excuse me!” “Is that my foot?” Not me, though. I’m fine! I’m not worried at all. I’m just saving mine. The best one always goes last. Everybody knows that.',
  'Wait a minute. I’ve worked out what’s wrong. It’s you, {name}! You’re looking at me. Nobody can pop with somebody staring at them. Close your eyes and count to three. … Now open them. Still small? Then you peeked! I felt it. Never mind. New plan. If I think about something big and puffy, then I’ll get big and puffy too. That’s just science.',
  'I’m thinking the puffiest thoughts I’ve got. I’m holding my breath. I’m squeezing so hard that I’ve gone a bit orange. Puffy, puffy, puffy, puffy… Pop? No. That was a hiccup. Hic. It turns out that you can’t think yourself puffy. You can only think yourself tired.',
  'It’s gone quiet in here. No more pops. Grandpa Lou takes the pan off the heat and tips us all into a big blue bowl. My friends come down softly, like snow. Fluff, fluff, fluff, fluff. And then there’s me. Tink. I roll right down to the bottom, under everybody. “Tink” is not a big sound. It’s hardly even a sound at all.',
  '{name}? Can I tell you something? You have to come close, because I’m only going to say it quietly. I wasn’t saving it. I just said that. The truth is that everybody else popped, and I tried as hard as I could, and I’m still exactly the same. What if I’m the one who never does? Then Big Boom is a very silly name.',
  'Something soft squashes its way down next to me. It’s Dolores! “I heard that,” she says. “Can I tell you MY secret? I didn’t do anything clever. I wasn’t even trying. I was thinking about socks. I just got warm enough, and it happened. Some of us take longer to get warm, that’s all.” Then she leans on me. It’s like being leaned on by a cloud. I don’t say anything. It’s nice.',
  'Then a big, warm hand comes down through the fluff. It’s Grandpa Lou, feeling around at the bottom of the bowl. “There you are,” he says. “There are always a few late ones.” A FEW? I look around. There’s Stan. There’s Mo. They didn’t pop either! They’ve been down here the whole time, feeling just like me. “You only need a bit longer,” says Grandpa Lou, and he tips the three of us back into the pan.',
  'It gets warm. Then it gets warmer, all the way through to my middle. This time, I don’t count down. I don’t squeeze. I forget to, because I’m busy. “How are you two doing?” I ask. “A bit scared,” says Mo. “Me too,” I say, and somehow that makes all of us feel better. “Here, I know a joke,” I tell them. “Why did the corn go to the doctor? Because it had an…”',
  'POP!!! …ear ache. Wait. What was that noise? It was ENORMOUS. Who did that? Stan, was it you? No, you’re still small. Mo? No. Then that only leaves… Hang on. {name}, tell me the truth. Was that ME?',
  'It WAS me! I popped! Look, {name}, look! I’ve turned inside out! That’s what popping really is. The soft, white part was curled up inside me all along, and now it’s on the outside. I’ve got a puffy bit here, and a curly bit there, and what I think is an ear. I look like a sheep! A very handsome sheep! And I wasn’t even ready!',
  'POP! There goes Stan! POP! There goes Mo, and he isn’t a bit scared now! Up in the bowl, everybody cheers. “Worth the wait,” says Dolores. Then Grandpa Lou threads us all onto a long, long string, one by one. It tickles! He hangs us across the window, like a row of little clouds, for the whole street to see. I’m right in the middle, next to Dolores. Best view in the house.',
  'Wait, {name}! Don’t close the book! I’ve got a funny feeling in my ear. I think I’m going to do it AGAIN! Cover your ears! Three… two… one… … … Nothing. Dolores says popcorn can only pop once. Well, that’s all right. I only needed one, and mine was worth waiting for. Would you like to hear about it? It starts like this. “Hello, {name}…”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh, hello, {name}! You’re just in time. See me? Down here. Small, yellow, waving. I am a popcorn kernel, which is a seed of corn that hasn’t popped yet. The important word there is YET. Any second now, I am going to pop, and it is going to be ENORMOUS. People will talk about it. You may want to sit down. You may want to hold on to something.',
  'My name is Big Boom. I picked it myself. Before that, I was Number Sixty-Two. I’m in a big pan with a glass lid and a hundred friends, and Grandpa Lou is doing the hot part, because that is a grown-up’s job. Here is how popping works. There is a tiny drop of water inside each of us. When we get hot, the water turns into steam. The steam wants to get out. It pushes, and it pushes, and it pushes, until, POP!',
  'All right. This is it. Cover your ears, {name}! Both of them. Tell the neighbors. Three… two… one… … You can uncover them now. Nothing happened. That was only a practice pop. All the great ones practice. You were very good at the ears, by the way. Very professional.',
  'POP! Was that me? Let me check. No. Still small. That was Dolores. One second ago, she was a little yellow kernel, just like me. Now she’s as white and puffy as a cloud wearing a hat. “Ooh!” says Dolores. “That tickled!” Well done, Dolores. I’m very happy for you. A bit early, if you ask me, but nice. Watch closely now, {name}, because I’m next.',
  'Pop! Pop-pop! Poppity-pop-pop-POP! Now they’re all at it! They leap up, bump the lid, and come down white and puffy, until it looks like a snowstorm in here. “Wheee!” “Excuse me!” “Is that my foot?” Not me, though. I’m fine! Do I look worried? I’m not worried. I’m just saving mine. The best one always goes last. Everybody knows that. Fireworks do it.',
  'Wait a minute. I’ve worked out what’s wrong. It’s you, {name}! You’re looking at me. Nobody can pop with somebody staring at them. Could you do it? Exactly. Close your eyes and count to three. … Now open them. Still small? Then you peeked! I felt it. Never mind, I forgive you. New plan. If I think about something big and puffy, I’ll get big and puffy too. That’s just science.',
  'I’m thinking the puffiest thoughts I’ve got. I’m holding my breath. I’m standing on one end. I’m squeezing so hard that I’ve gone a bit orange. Puffy, puffy, puffy, puffy… Pop? No. That was a hiccup. Hic. It turns out you can’t think yourself puffy. You can only think yourself tired. Don’t write that down, {name}. I’d rather nobody knew.',
  'It’s gone quiet in here. No more pops. Grandpa Lou takes the pan off the heat and tips us all into a big blue bowl. My friends come down softly, like snow. Fluff, fluff, fluff, fluff. And then there’s me. Tink. I roll right down to the bottom, underneath everybody, where it’s dark and a little bit salty. “Tink” is not a big sound. If you were reading a very exciting book, you might not even hear it.',
  '{name}? Can I tell you something? You’ll have to come close, because I’m only going to say it quietly. I wasn’t saving it. I just said that, because it sounded better. The truth is that everybody else popped, and I tried as hard as I could, and I’m still exactly the same. What if I’m the one who never does? Then Big Boom is a very silly name, and I’ll have to go back to being Number Sixty-Two.',
  'Something soft squashes its way down next to me. It’s Dolores! “I heard that,” she says. “Can I tell you MY secret? I didn’t do anything clever. I wasn’t even trying. I was thinking about socks. I just got warm enough, and it happened. Some of us have thicker shells, so we take longer to get warm. That’s all it is.” Then she leans on me. It’s like being leaned on by a cloud. For once, I don’t say anything. It’s nice.',
  'Then a big, warm hand comes down through the fluff. It’s Grandpa Lou, feeling around at the bottom of the bowl. “There you are,” he says. “There are always a few late ones.” A FEW? I look around. There’s Stan, looking at the floor. There’s Mo, pretending to be asleep. They didn’t pop either! They’ve been down here the whole time, feeling exactly like me. “You only need a bit longer,” says Grandpa Lou, and he tips the three of us back into the pan.',
  'It gets warm. Then it gets warmer, right through my shell and all the way to my middle. This time, I don’t count down. I don’t squeeze. I completely forget to, because I’m busy. “How are you two doing?” I ask. “A bit scared,” says Mo. “Honestly? Me too,” I say, and somehow that makes all of us feel better. “Here, I know a joke,” I tell them. “Why did the corn go to the doctor? Because it had an…”',
  'POP!!! …ear ache. Wait. Hold on. What was that noise? It was ENORMOUS. The lid jumped! Who did that? Stan, was it you? No, you’re still small. Mo? No, you’re still pretending to be asleep. Then that only leaves… Hang on. {name}, look at me, and tell me the truth. Was that ME?',
  'It WAS me! I popped! Look, {name}, look! I’ve turned inside out! That’s what popping really is. The soft, white part was packed up inside me all along, and now it’s on the outside. I’ve got a puffy bit here, and a curly bit there, and what I’m fairly sure is an ear. I look like a sheep! A very handsome sheep! After all that counting, I wasn’t even ready!',
  'POP! There goes Stan! POP! There goes Mo, and he isn’t a bit scared now! Up in the bowl, everybody cheers. “Worth the wait,” says Dolores. Then Grandpa Lou threads us all onto a long, long string, one by one. It tickles! He hangs us across the front window, like a row of little clouds, for the whole street to see. I’m right in the middle, between Dolores and Stan. It’s the best view in the house, and I hardly mention it at all.',
  'Wait, {name}! Don’t close the book! I’ve got a funny feeling in my ear. I think I’m going to do it AGAIN! Cover your ears! You remember how. Three… two… one… … … Nothing. Dolores says popcorn can only pop once. She could have said so before the countdown. Well, that’s all right. I only needed one, and mine was worth waiting for. Would you like to hear about it? It starts like this. “Oh, hello, {name}! You’re just in time…”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Oh, hello, {name}! You’re just in time. See me? Down here. Small, yellow, waving. No, that’s Dolores. Left a bit. There! I am a popcorn kernel, which is a seed of corn that hasn’t popped yet. The important word there is YET. Any second now, I am going to pop, and it is going to be ENORMOUS. People will talk about it for years. You may want to sit down. You may want to hold on to something. I would, if I had hands.',
  'My name is Big Boom. I picked it myself. Before that, I was Number Sixty-Two, and nobody writes songs about a Number Sixty-Two. I’m in a big pan with a glass lid and a hundred friends, and Grandpa Lou is doing the hot part, because that is a grown-up’s job. Here is how popping works. There is a tiny drop of water sealed inside each of us. When we get hot, the water turns into steam. The steam wants to get out. It pushes, and it pushes, and it pushes against the shell, until, POP!',
  'All right. This is it. Cover your ears, {name}! Both of them. Warn the neighbors. Hold on to the cat. Three… two… one… … … You can uncover them now. Nothing happened. That was only a practice pop. All the great ones practice. You were very good at the ears, by the way. Very professional. I’d like you to do exactly that again when it’s real.',
  'POP! Was that me? Let me check. No. Still small. That was Dolores. One second ago, she was a little yellow kernel, just like me. Now she’s as white and puffy as a cloud wearing a hat. “Ooh!” says Dolores. “That tickled!” Well done, Dolores. I’m very happy for you. A bit early, if you ask me, and not much of a countdown, but nice. Watch closely now, {name}, because I’m definitely, certainly, absolutely next.',
  'Pop! Pop-pop! Poppity-pop-pop-POP! Now they’re all at it! They leap up, bump the lid, and come down white and puffy, until it looks like a snowstorm in here. “Wheee!” “Excuse me!” “Is that my foot?” Not me, though. I’m fine! Do I look worried? I’m not worried. This is just how my face goes. I’m saving mine, that’s all. The best one always goes last. Everybody knows that. Fireworks do it. Birthday cakes do it. It’s called timing.',
  'Wait a minute. I’ve worked out what’s wrong. It’s you, {name}! You’re looking at me. Nobody can pop with somebody staring at them. Could you do it? Exactly. Close your eyes and count to three. … Now open them. Still small? Then you peeked! I felt it, right here, on my shell. Never mind, I forgive you. New plan. If I think very hard about something big and puffy, I’ll get big and puffy too. That’s just science. (It is not science. I looked it up later.)',
  'I’m thinking the puffiest thoughts I’ve got. I’m holding my breath. I’m standing on one end. I’m squeezing so hard that I’ve gone from yellow to quite a worrying orange. Puffy, puffy, puffy, puffy… Pop? No. That was a hiccup. Hic. It turns out you can’t think yourself puffy. You can only think yourself tired. Don’t write that down, {name}. Heroes in books never get the hiccups, and I’d like this to be that kind of book.',
  'It’s gone quiet in here. No more pops. Grandpa Lou takes the pan off the heat and tips us all into a big blue bowl. My friends come drifting down, like snow. Fluff, fluff, fluff, fluff. And then there’s me. Tink. I roll right down to the bottom, underneath everybody, where it’s dark and a little bit salty. “Tink” is not a big sound. If you were reading a very exciting book, you might not even hear it. I’ve never been so glad that nobody was listening. Except you.',
  '{name}? Are you still there? Can I tell you something? You’ll have to come close, because I’m only going to say it quietly. I wasn’t saving it. I just said that, because it sounded better than the real thing. The real thing is that everybody else popped, and I tried as hard as I could, and I’m still exactly the same. What if I’m the one who never does? Then Big Boom is a very silly name, and I’ll have to go back to being Number Sixty-Two. There. That’s all of it.',
  'Something soft squashes its way down next to me. It’s Dolores! “I heard that,” she says. “You’re not as quiet as you think. Can I tell you MY secret? I didn’t do anything clever. I wasn’t even trying. I was thinking about socks. I just got warm enough, and it happened. Some of us have thicker shells, so it takes longer for the warm to get in. That’s all it is.” Then she leans on me. It’s like being leaned on by a cloud. For once, I can’t think of a single thing to say. It’s nice.',
  'Then a big, warm hand comes down through the fluff. It’s Grandpa Lou, feeling around at the bottom of the bowl. “There you are,” he says. “There are always a few late ones. Some of my favorites were late ones.” A FEW? I look around. There’s Stan, looking at the floor. There’s Mo, pretending to be asleep. They didn’t pop either! They’ve been down here the whole time, each of us thinking we were the only one. “You just need a bit longer,” says Grandpa Lou, and he tips the three of us back into the pan.',
  'It gets warm. Then it gets warmer, right through my thick shell and all the way to my middle. This time, I don’t count down. I don’t squeeze. I don’t even think about clouds. I completely forget to, because I’m busy. “How are you two doing?” I ask. “A bit scared,” says Mo. “Honestly? Me too,” I say, and somehow that makes all of us feel better. “Here, I know a joke,” I tell them. “It’s a good one. Why did the corn go to the doctor? Because it had an…”',
  'POP!!! …ear ache. Wait. Hold on. What was that noise? It was ENORMOUS. The lid jumped! A spoon fell off the wall! Who did that? Stan, was it you? No, you’re still small. Mo? No, you’re still pretending to be asleep, and not very well. Then that only leaves… Hang on. Nobody move. {name}, look at me, and tell me the truth. Was that ME?',
  'It WAS me! I popped! Look, {name}, look! I’ve turned completely inside out! That’s what popping really is. The soft, white part was packed up tight inside me all along, even when I went “tink,” and now it’s on the outside. I’ve got a puffy bit here, and a curly bit there, and what I’m fairly sure is an ear. I look like a sheep! A very handsome sheep! And after all that counting, I missed it. I was in the middle of a joke.',
  'POP! There goes Stan! POP! There goes Mo, and he isn’t a bit scared now! Up in the bowl, everybody cheers. “Worth the wait,” says Dolores, and she’d know. Then Grandpa Lou threads us all onto a long, long string, one by one. It tickles! He hangs us across the front window, like a row of little clouds, for the whole street to see. I’m right in the middle, between Dolores and Stan. It’s the best view in the house. A dog looked at me. I hardly mention it at all.',
  'Wait, {name}! Don’t close the book! I’ve got a funny feeling in my ear. I think I’m going to do it AGAIN! Cover your ears! You remember how. You were very professional. Three… two… one… … … Nothing. Dolores says popcorn can only pop once. She could have mentioned that before the countdown. Well, that’s all right. I only needed one, and mine was worth waiting for. Yours will be too, whatever it is. Would you like to hear about mine again? It starts like this. “Oh, hello, {name}! You’re just in time…”',
];

export default {
  id: 'i-am-about-to-pop',
  title: 'I Am About to Pop!',
  mood: 'daytime',
  genre: 'funny',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'silly-food', 'shout-along'],
  blurb:
    'Big Boom, the world’s most confident popcorn seed, tells {name} to cover both ears, because it is about to POP. Any second now. Any second. Then all the others pop first.',
  lesson: 'Everybody gets there in their own time.',
  artStyle:
    'Everything looks like a shiny foil or rubber party balloon: plump, glossy shapes with bright highlights, tiny puckered seams and soft reflections, floating against smooth candy-colored backgrounds. The unpopped seeds are small, hard, golden foil balloons with little stubby arms. When one pops it becomes a big, white, squashy bunch of balloons, like a cloud. Big Boom is the smallest and shiniest, with thick eyebrows and a very big smile. Dolores wears a tiny pink hat. The pan is a giant red balloon ring, and Grandpa Lou is a kind, round balloon-like grandfather with a gray mustache. Hot pink, sunny yellow, turquoise and white. Huge, bouncy lettering for every POP.',
  scenes: [
    'One tiny golden popcorn seed, Big Boom, waving both arms at the reader from the middle of a big empty page.',
    'Inside a round red pan full of golden seeds; Big Boom in front taking a bow; Grandpa Lou smiling down from above.',
    'Big Boom with eyes squeezed shut and arms out, counting down; everyone else leaning away; nothing happening at all.',
    'A huge white burst: Dolores, now a big fluffy cloud in a tiny pink hat; Big Boom beside her, still small, checking its own tummy.',
    'The pan full of flying white popcorn like a snowstorm; Big Boom alone at the bottom, still golden, pretending to be relaxed.',
    'Extreme close-up of Big Boom’s face looking straight out at the reader, one eyebrow up, suspicious.',
    'Big Boom straining, cheeks puffed, turning a little orange, thinking so hard that little cloud shapes float above; one hiccup.',
    'Fluffy popcorn tumbling softly into a big blue bowl; one tiny golden seed at the very bottom with a small “tink”.',
    'Big Boom alone in the shadowy bottom of the bowl, whispering behind one hand to the reader.',
    'Dolores leaning her big soft side against Big Boom; the two of them cozy at the bottom of the bowl.',
    'Grandpa Lou’s big, gentle hand reaching down through the fluff, with Big Boom, Stan and Mo sitting in the palm.',
    'Three small golden seeds sitting close together in the warm pan, talking and telling a joke, steam curling around them.',
    'A page-filling burst of white, yellow and pink: POP! Nobody can be seen yet.',
    'Big Boom, now enormous, white, fluffy and curly like a proud sheep, admiring itself in the side of a shiny spoon.',
    'Stan and Mo popping too; then a long string of popcorn hanging across a snowy window, Big Boom in the very middle beside Dolores.',
    'Fluffy Big Boom on the string, eyes shut and arms out again, counting down; Dolores beside it, laughing.',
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
      ask: 'What kind of big, puffy cloud should Big Boom think about, {name}: a fluffy one or a stormy one?',
      options: [
        {
          icon: '☁️',
          label: 'A fluffy cloud',
          line: 'A fluffy cloud! Good one, {name}. I’m a cloud. Floof. I’m a cloud.',
        },
        {
          icon: '⛈️',
          label: 'A stormy cloud',
          line: 'A stormy cloud! Good one, {name}. I’m a cloud. Rumble, rumble. I’m a cloud.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Who should Big Boom sit next to in the pan, {name}: Stan or Mo?',
      options: [
        {
          icon: '🙂',
          label: 'Stan',
          line: 'I squeeze in next to Stan. Stan is very good at sitting.',
        },
        { icon: '😊', label: 'Mo', line: 'I squeeze in next to Mo. Mo leans on me. That is nice.' },
      ],
    },
  ],
} satisfies StarterStory;
