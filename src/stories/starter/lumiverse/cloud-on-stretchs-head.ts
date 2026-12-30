import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Stretch is hiding. We can see him.',
  'Plop! It sits on his head.',
  '“Say you’re not a mountain!” “I CAN’T.”',
  'It’s happy! It SNOWS on him.',
  'A goat climbs up. Tap, tap, tap.',
  'The cloud talks. And talks. And talks.',
  'Shh. Stretch tiptoes away.',
  '“Mountain? Where did you GO?”',
  'It cries and cries. SPLOSH!',
  '“This is my fault,” says Stretch.',
  '“I’m NOT a mountain! I’m STRETCH!”',
  'Sniff. “You’re not a mountain?”',
  '“I like giraffes BETTER,” says the cloud.',
  'Everybody’s looking. And that’s okay!',
  'Now they water the flowers!',
  'Stretch stands up tall.',
  'Soft cloud. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. Clouds need a place to sit. They like mountains best. Today there’s a small new cloud in the sky, and its little legs are tired. (Clouds have legs. They tuck them in.)',
  'Plop! The little cloud sits down, right on top of Stretch’s head. It wiggles, to get comfy. “Ahhh,” it says. “What a lovely MOUNTAIN.” Stretch doesn’t dare to move. “Um,” he says, very quietly. The cloud’s already asleep.',
  '{name} climbs up to talk to him. “It thinks that you’re a mountain,” says {name}. “You’ve got to tell it.” “I can’t,” whispers Stretch. “It looks so HAPPY. What if it’s upset? What if it’s embarrassed? I’ll just stand still.”',
  'In the morning, the cloud wakes up. It’s so happy that it SNOWS! It only snows on Stretch. It’s a hot, sunny day everywhere else. There’s snow on his nose. And all the zebras are looking. Stretch hates it when people look.',
  'Then a goat comes. “Oh, a new mountain!” she says. She climbs up his leg. She climbs up his neck. Tap, tap, tap. She puts a flag between his ears. “I did it!” she shouts. Stretch wants to sneeze.',
  'The little cloud loves to talk. “Mountains never answer me,” it says. “I sat on a big one. It said nothing for a WEEK. But you go ‘mm.’ You’re the best mountain that I ever had.” “Mm,” says Stretch. He’s starting to like it, too.',
  'That night, Stretch has an idea. It isn’t a good one. “I’ll sneak off while it’s asleep,” he whispers. {name} doesn’t like it. But Stretch puts the little cloud on a tall tree. Then he goes away, on tiptoe.',
  'In the morning, the little cloud wakes up. “Good morning, mountain!” it says. Nobody goes “mm.” It looks left. It looks right. “Mountain?” it says. “Did I talk too much?” It goes pale blue. And drip, drip, drip, it starts to rain.',
  'It cries, and it cries, and it gets bigger. It goes gray. It goes black. BOOM! says the sky. Now it’s raining on EVERYBODY. The grass is a lake. The warthogs are sitting in their picnic basket, and it’s floating.',
  'Far away, Stretch hears it. “It’s crying,” he says. “I did that. I wanted to be kind. So I didn’t tell the truth. And then I left.” He looks at {name}. “That wasn’t kind at all, was it?” “No,” says {name}. “But we can go back.”',
  'Stretch walks out to the top of the hill. Everybody looks at him. His knees shake. But he stretches up, and up, right into the black cloud. “I’m NOT A MOUNTAIN!” he shouts. “I’m a GIRAFFE! I’m Stretch! And I’m SORRY!”',
  'The rain slows down. “You’re not?” says a small voice. “No,” says Stretch. “I should have told you. I was scared that you’d be sad.” The cloud sniffs. “I’m not sad that you’re a GIRAFFE,” it says. “I’m sad that you LEFT.”',
  '“Mountains never said ‘mm,’” says the cloud. “I should have guessed.” It gets smaller. It gets lighter. Now it’s white again. “Actually,” it says, “I like giraffes better. Mountains are a bit cold.” And out comes the sun.',
  'Then Stretch remembers. Everybody’s LOOKING at him. But they aren’t laughing. They’re clapping! “I climbed up a GIRAFFE?” says the goat. “I’m so sorry. You should have said!” “Yes,” says Stretch. “I know that now.”',
  'Now Stretch and the cloud go everywhere together. When the flowers are thirsty, Stretch bends down, and the cloud rains, just a bit. When it’s hot, they stand still, and everybody sits in the shade. {name} shows them where to go.',
  'And Stretch doesn’t hide behind trees now. Well, he does on some days. But on the other days, he stands up tall. “It’s very high up here,” he says. “It’s a good place for somebody small to sit.”',
  'At night, the cloud comes down, and it makes itself long and flat. It’s a blanket now. It covers up Stretch, and it covers up {name}. “Mm,” says Stretch. And high up in the Lumiverse, a new star blinks on. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: clouds get tired, and when they do, they look for a mountain to sit on. That’s why mountains always have clouds on top. Today there’s one very small, very new cloud in the sky, and it’s all alone. It’s looking for something tall. And down below is Stretch.',
  'Plop! Down comes the cloud, right on top of Stretch’s head. “Ahhh,” it says. “What a lovely mountain.” Stretch goes stiff all over. “Um,” he says. “Excuse me. I’m not really a...” But he says it so quietly that only his own ears hear it. And the cloud’s already snoring.',
  '{name} climbs up a ladder, to talk to him. “It thinks that you’re a mountain,” says {name}. “I know,” whispers Stretch. “Aren’t you going to tell it?” “I can’t,” says Stretch. “It’s so little, and it’s so pleased. It’d be embarrassed. And then I’d be embarrassed that it was embarrassed.” He swallows. “I’ll just be a mountain until it goes,” he says.',
  'Here’s how a small cloud works. Whatever it feels, that’s the weather. When it’s happy, it snows. When it’s sad, it rains. And this morning, it’s VERY happy. So it’s a hot, sunny day all over the plain, and on Stretch, there’s a blizzard. The zebras stop eating. They stare. Stretch hates to be stared at more than anything in the world.',
  'Then a goat walks by, and she looks up. “I don’t know that mountain,” she says. And she gets out her rope. Up his leg she goes, and up his back, and all the way up his neck, tap, tap, tap. She puts a flag between his ears. “I’m the first!” she shouts.',
  'The little cloud loves to talk. It tells Stretch about the wind, and about geese, and about the time that it was nearly a sheep. “The other mountains never say anything,” it says. “I sat on one for a week, and I told it all my secrets, and it just SAT there. But you go ‘mm.’ You’re the nicest mountain that I ever met.” “Mm,” says Stretch. And he feels happy, and he feels awful, both at once.',
  'That night, when the cloud’s asleep, Stretch has an idea. “I’ll put it on that tall tree,” he whispers, “and I’ll tiptoe away. It’ll wake up, and it’ll think that I was a dream. Nobody will be embarrassed.” “I don’t think...” says {name}. But he’s already bending down. He slides the cloud off, as gently as anything. Then he tiptoes away, on four long legs.',
  'The little cloud wakes up. “Good morning, mountain!” it says. It waits for the “mm.” There isn’t one. It looks down, and there’s only a tree. “Mountain?” it says. “Mountain! Where did you go?” It turns pale blue. “I talked too much,” it says, in a tiny voice. “I always talk too much.” Drip. Drip, drip, drip.',
  'A sad cloud soaks things up, and that makes it grow. It isn’t as small as a cushion now. It’s as big as a house. It goes gray, and then it goes black, and it rains on the whole plain at once. The zebras are up to their stripes in water. The warthogs go by in their picnic basket. “Paddle!” says the mother.',
  'Far away, Stretch hears the crying. He’d know that voice anywhere. “I did that,” he says. “I didn’t want to hurt its feelings, so I fibbed. And then I didn’t want to say that I’d fibbed, so I left. And now its feelings are all over the zebras.” His lip shakes. “What do I do?” “You go back,” says {name}, “and you say the true thing. I’ll come with you.”',
  'Stretch walks out, in front of everybody, to the top of the highest hill. His knees are knocking. But he doesn’t hide. He stretches up, higher than he’s ever stretched in his life, until his head goes right into the black cloud. And he shouts. “I’M NOT A MOUNTAIN! I’M A GIRAFFE! MY NAME’S STRETCH! AND I’M SO SORRY!”',
  'It’s very quiet inside the cloud. “You’re not a mountain?” says a small, wet voice. “No,” says Stretch. “I should have told you on the first day. But you were so happy, and I was scared that you’d be sad.” The cloud thinks about it. Sniff. “I’m not sad that you’re a giraffe,” it says. “I’m sad that you went away. I thought that it was me.”',
  '“You did go ‘mm,’” says the cloud slowly. “Mountains don’t go ‘mm.’ And you were warm.” It starts to get smaller, and it starts to get lighter, until it’s white again, and it’s just the size of a cushion. “Do you know what?” it says. “I like giraffes better.” And out comes the sun, and all the wet grass shines.',
  'Then Stretch notices. Everybody’s looking at him, all of them, every single eye. He goes pink, from the bottom up, and it takes a while to get to the top. But they aren’t laughing. They’re clapping. “I put a FLAG in you,” says the goat, who’s gone pink, too. “You should have said something!” “Yes,” says Stretch. “I’ve been finding that out.”',
  'And now you’ll see them together nearly every day. If there are thirsty flowers, Stretch bends his long neck down, and the cloud thinks of something a little bit sad, and it rains on them. If it’s too hot, he stands still, and the cloud spreads out, and everybody sits in the shade. If you’re very lucky, and it hears a good joke, there’s snow.',
  'Stretch still goes a bit pink when people look at him. But he’s stopped hiding behind that tree. “I always thought that I was too much,” he tells {name}. “Too tall. Too easy to see.” He looks at himself in the pond, with his cloud on. “But if I wasn’t so tall, it would never have found me.”',
  'And at night, the little cloud stretches itself out, as long and as thin as it can go, and it tucks them both in. “Mm,” says Stretch, slower and slower. “Mm. Mm.” And high up in the Lumiverse, one more star blinks on. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: clouds get tired, and when they do, they look for a mountain to sit on. That’s why mountains always have clouds on top. Today there’s one very small, very new cloud in the sky, and it’s all alone, and it’s looking for something tall. And down below is Stretch. Stretch is a giraffe, and he’s shy, and he’s hiding behind a tree.',
  'Plop! Down comes the cloud, right on top of Stretch’s head. It wiggles around, the way that you do in a new bed. “Ahhh,” it says. “What a lovely mountain. So QUIET.” Stretch goes stiff all over. “Um,” he says. “Excuse me. I’m not really a...” But he says it so quietly that only his own ears hear it. And the cloud’s already snoring.',
  '{name} climbs up a ladder, to talk to him. “It thinks that you’re a mountain,” says {name}. “I know,” whispers Stretch. “Aren’t you going to tell it?” “I can’t,” says Stretch. “It’s so little, and it’s so pleased. It’d be embarrassed. And then I’d be embarrassed that it was embarrassed.” He swallows, and in a giraffe that takes a while. “I’ll just be a mountain until it goes,” he says. “How long can it take?”',
  'Here’s how a small cloud works. Whatever it feels, that’s the weather. When it’s happy, it snows. When it’s sad, it rains. And this morning, it’s VERY happy. So it’s a hot, sunny day all over the plain, and on Stretch, there’s a blizzard. The zebras stop eating. They stare. Stretch hates to be stared at more than anything in the world. He tries to hide behind the snow.',
  'Then a goat walks by, and she looks up. “I don’t know that mountain,” she says. “It’s a thin one.” And she gets out her rope. Up his leg she goes, and up his back, and all the way up his neck, tap, tap, tap. She puts a flag between his ears. “I’m the first!” she shouts. And a family of warthogs sits down on his foot, to have a picnic.',
  'The little cloud loves to talk. It tells Stretch about the wind, and about geese, and about the time that it was nearly a sheep. “The other mountains never say anything,” it says. “I sat on one for a week, and I told it all my secrets, and it just SAT there. But you go ‘mm.’ You’re the nicest mountain that I ever met.” “Mm,” says Stretch. And he feels happy, and he feels awful, both at once.',
  'That night, when the cloud’s asleep, Stretch has an idea. “I’ll put it on that tall tree,” he whispers, “and I’ll tiptoe away. It’ll wake up, and it’ll think that I was a dream. Nobody will be embarrassed.” “I don’t think...” says {name}. But he’s already bending down. He slides the cloud off, as gently as anything. Then he tiptoes away, on four long legs.',
  'The little cloud wakes up. “Good morning, mountain!” it says. “I dreamed about geese again.” It waits for the “mm.” There isn’t one. It looks down, and there’s only a tree. “Mountain?” it says. “Mountain! Where did you go?” It turns pale blue. “I talked too much,” it says, in a tiny voice. “I always talk too much.” Drip. Drip, drip, drip.',
  'A sad cloud soaks things up, and that makes it grow. It isn’t as small as a cushion now. It’s as big as a house. Then it’s as big as the sky. It goes gray, and then it goes black, and it rains on the whole plain at once. The zebras are up to their stripes in water. The warthogs go by in their picnic basket. “Paddle!” says the mother.',
  'Far away, Stretch hears the crying. He’d know that voice anywhere. “I did that,” he says. “I didn’t want to hurt its feelings, so I fibbed. And then I didn’t want to say that I’d fibbed, so I left. And now its feelings are all over the zebras.” His lip shakes, and it’s a long lip. “What do I do?” “You go back,” says {name}, “and you say the true thing. I’ll come with you.”',
  'Stretch walks out, in front of everybody, to the top of the highest hill. All the zebras look at him. All the warthogs look at him. His knees are knocking, and there’s a lot of knee. But he doesn’t hide. He stretches up, higher than he’s ever stretched in his life, until his head goes right into the black cloud. And he shouts. “I’M NOT A MOUNTAIN! I’M A GIRAFFE! MY NAME’S STRETCH! AND I’M SO SORRY!”',
  'It’s very quiet inside the cloud. “You’re not a mountain?” says a small, wet voice. “No,” says Stretch. “I should have told you on the first day. But you were so happy, and I was scared that you’d be sad.” The cloud thinks about it. Sniff. “I’m not sad that you’re a giraffe,” it says. “I’m sad that you went away. I thought that it was me.”',
  '“You did go ‘mm,’” says the cloud slowly. “Mountains don’t go ‘mm.’ And you were warm. And you smelled of leaves.” It starts to get smaller, and it starts to get lighter, until it’s white again, and it’s just the size of a cushion. “Do you know what?” it says. “I like giraffes better. I don’t think that mountains even LISTEN.” And out comes the sun, and all the wet grass shines.',
  'Then Stretch notices. Everybody’s looking at him, all of them, every single eye. He goes pink, from the bottom up, and it takes a while to get to the top. But they aren’t laughing. They’re clapping. The goat’s gone pink, too. “I put a FLAG in you,” she says. “You should have said something!” “Yes,” says Stretch. “I’ve been finding that out.”',
  'And now you’ll see them together nearly every day. If there are thirsty flowers, Stretch bends his long neck down, and the cloud thinks of something a little bit sad, and it rains on them. If it’s too hot, he stands still, and the cloud spreads out, and everybody sits in the shade. If you’re very lucky, and it hears a good joke, there’s snow.',
  'Stretch still goes a bit pink when people look at him. But he’s stopped hiding behind that tree. “I always thought that I was too much,” he tells {name}. “Too tall. Too easy to see.” He looks at himself in the pond, with his cloud on. “But if I wasn’t so tall, it would never have found me.”',
  'And at night, the little cloud stretches itself out, as long and as thin as it can go, and it tucks them both in. It tells them about geese. “Mm,” says Stretch, slower and slower. “Mm. Mm.” And high up in the Lumiverse, one more star blinks on, just about as high as a giraffe can reach. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: clouds get tired, and when they do, they look for a mountain to sit on. That’s why mountains always have clouds on top. Today there’s one very small, very new cloud in the sky, and it’s all alone, and it’s looking for something tall. And down below is Stretch. Stretch is a giraffe, and he’s shy, and he’s hiding behind a tree. It’s a good tree. It comes up to his knees.',
  'Plop! Down comes the cloud, right on top of Stretch’s head. It wiggles around, the way that you do in a new bed. “Ahhh,” it says. “What a lovely mountain. So QUIET.” Stretch goes stiff all over. “Um,” he says. “Excuse me. I’m not really a...” But he says it so quietly that only his own ears hear it. And the cloud’s already snoring. A cloud’s snore sounds like somebody sitting down slowly on a big cushion.',
  '{name} climbs up a ladder, to talk to him. “It thinks that you’re a mountain,” says {name}. “I know,” whispers Stretch. “Aren’t you going to tell it?” “I can’t,” says Stretch. “It’s so little, and it’s so pleased. It’d be embarrassed. And then I’d be embarrassed that it was embarrassed.” He swallows, and in a giraffe that takes a while. “I’ll just be a mountain until it goes,” he says. “How long can it take?”',
  'Here’s how a small cloud works. Whatever it feels, that’s the weather. When it’s happy, it snows. When it’s sad, it rains. And this morning, it’s VERY happy. So it’s a hot, sunny day all over the plain, and on Stretch, there’s a blizzard. The zebras stop eating. They stare. Stretch hates to be stared at more than anything in the world. He tries to hide behind the snow. “Nice weather you’re having,” says a zebra.',
  'Then a goat walks by, and she looks up. “I don’t know that mountain,” she says. “It’s a thin one.” And she gets out her rope. Up his leg she goes, and up his back, and all the way up his neck, tap, tap, tap. She puts a flag between his ears. “I’m the first!” she shouts. And a family of warthogs sits down on his foot, to have a picnic. “It’s warm, for a mountain,” says the mother. “It’s got a HEARTBEAT,” says the smallest one. “Eat your sandwich,” says the mother.',
  'The little cloud loves to talk. It tells Stretch about the wind, and about geese, and about the time that it was nearly a sheep. “The other mountains never say anything,” it says. “I sat on one for a week, and I told it all my secrets, and it just SAT there. But you go ‘mm.’ You’re the nicest mountain that I ever met.” “Mm,” says Stretch. And he feels happy, and he feels awful, both at once.',
  'That night, when the cloud’s asleep, Stretch has an idea. “I’ll put it on that tall tree,” he whispers, “and I’ll tiptoe away. It’ll wake up, and it’ll think that I was a dream. Nobody will be embarrassed.” “I don’t think...” says {name}. But he’s already bending down. He slides the cloud off, as gently as anything. Then he tiptoes away, on four long legs. He looks back eleven times. “Don’t look at me like that,” he says to {name}. {name} isn’t looking like anything.',
  'The little cloud wakes up. “Good morning, mountain!” it says. “I dreamed about geese again.” It waits for the “mm.” There isn’t one. It looks down, and there’s only a tree. “Mountain?” it says. “Mountain! Where did you go?” It turns pale blue. “I talked too much,” it says, in a tiny voice. “I always talk too much.” Drip. Drip, drip, drip. The tree doesn’t know what to say. Trees never do.',
  'A sad cloud soaks things up, and that makes it grow. It isn’t as small as a cushion now. It’s as big as a house. Then it’s as big as the sky. It goes gray, and then it goes black, and it rains on the whole plain at once. The zebras are up to their stripes in water. The warthogs go by in their picnic basket. “Paddle!” says the mother. “I SAID that it had a heartbeat,” says the smallest one.',
  'Far away, Stretch hears the crying. He’d know that voice anywhere. “I did that,” he says. “I didn’t want to hurt its feelings, so I fibbed. And then I didn’t want to say that I’d fibbed, so I left. And now its feelings are all over the zebras.” His lip shakes, and it’s a long lip. “What do I do?” “You go back,” says {name}, “and you say the true thing. I’ll come with you.”',
  'Stretch walks out, in front of everybody, to the top of the highest hill. All the zebras look at him. All the warthogs look at him. His knees are knocking, and there’s a lot of knee. But he doesn’t hide. He stretches up, higher than he’s ever stretched in his life, until his head goes right into the black cloud. And he shouts. “I’M NOT A MOUNTAIN! I’M A GIRAFFE! MY NAME’S STRETCH! AND I’M SO SORRY!” It’s the loudest thing that he’s ever said. Two hills away, somebody says, “Pleased to meet you.”',
  'It’s very quiet inside the cloud. “You’re not a mountain?” says a small, wet voice. “No,” says Stretch. “I should have told you on the first day. But you were so happy, and I was scared that you’d be sad.” The cloud thinks about it. Sniff. “I’m not sad that you’re a giraffe,” it says. “I’m sad that you went away. I thought that it was me.” “It was never you,” says Stretch. “I like you. I even like the snow. I don’t like the goat.”',
  '“You did go ‘mm,’” says the cloud slowly. “Mountains don’t go ‘mm.’ And you were warm. And you smelled of leaves.” It starts to get smaller, and it starts to get lighter, until it’s white again, and it’s just the size of a cushion. “Do you know what?” it says. “I like giraffes better. I don’t think that mountains even LISTEN.” And out comes the sun, and all the wet grass shines.',
  'Then Stretch notices. Everybody’s looking at him, all of them, every single eye. He goes pink, from the bottom up, and it takes a while to get to the top. But they aren’t laughing. They’re clapping. The goat’s gone pink, too. “I put a FLAG in you,” she says. “You should have said something!” “Yes,” says Stretch. “I’ve been finding that out.” “Can we still have picnics on your foot?” asks the smallest warthog. Stretch thinks. “If you ASK,” he says.',
  'And now you’ll see them together nearly every day. If there are thirsty flowers, Stretch bends his long neck down, and the cloud thinks of something a little bit sad, and it rains on them. If it’s too hot, he stands still, and the cloud spreads out, and everybody sits in the shade. If you’re very lucky, and it hears a good joke, there’s snow. {name} knows eleven good jokes. They’re saving the best one for August.',
  'Stretch still goes a bit pink when people look at him. But he’s stopped hiding behind that tree. “I always thought that I was too much,” he tells {name}. “Too tall. Too easy to see.” He looks at himself in the pond, with his cloud on. “But if I wasn’t so tall, it would never have found me.”',
  'And at night, the little cloud stretches itself out, as long and as thin as it can go, and it tucks them both in. It tells them about geese. “Mm,” says Stretch, slower and slower. “Mm. Mm.” And high up in the Lumiverse, one more star blinks on, just about as high as a giraffe can reach. He says goodnight to it. It’s only polite, when you’re neighbors. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: clouds get tired, and when they do, they look for a mountain to sit on. That’s why mountains always have clouds on top. Today there’s one very small, very new cloud in the sky, and it’s all alone, and it’s looking for something tall. And down below is Stretch. Stretch is a giraffe, and he’s shy, and he’s hiding behind a tree. It’s a good tree. It comes up to his knees.',
  'Plop! Down comes the cloud, right on top of Stretch’s head. It wiggles around, the way that you do in a new bed. “Ahhh,” it says. “What a lovely mountain. So QUIET.” Stretch goes stiff all over. “Um,” he says. “Excuse me. I’m not really a...” But he says it so quietly that only his own ears hear it. And the cloud’s already snoring. A cloud’s snore sounds like somebody sitting down slowly on a big cushion.',
  '{name} climbs up a ladder, to talk to him. “It thinks that you’re a mountain,” says {name}. “I know,” whispers Stretch. “Aren’t you going to tell it?” “I can’t,” says Stretch. “It’s so little, and it’s so pleased. It’d be embarrassed. And then I’d be embarrassed that it was embarrassed.” He swallows, and in a giraffe that takes a while. You can watch it go all the way down. “I’ll just be a mountain until it goes,” he says. “How long can it take?”',
  'Here’s how a small cloud works. Whatever it feels, that’s the weather. When it’s happy, it snows. When it’s sad, it rains. And this morning, it’s VERY happy. So it’s a hot, sunny day all over the plain, and on Stretch, there’s a blizzard. The zebras stop eating. They stare. Stretch hates to be stared at more than anything in the world. He tries to hide behind the snow. “Nice weather you’re having,” says a zebra.',
  'Then a goat walks by, and she looks up. “I don’t know that mountain,” she says. “It’s a thin one.” And she gets out her rope. Up his leg she goes, and up his back, and all the way up his neck, tap, tap, tap. She puts a flag between his ears. “I’m the first!” she shouts. And a family of warthogs sits down on his foot, to have a picnic. “It’s warm, for a mountain,” says the mother. “It’s got a HEARTBEAT,” says the smallest one. “Eat your sandwich,” says the mother.',
  'The little cloud loves to talk. It tells Stretch about the wind, and about geese, and about the time that it was nearly a sheep. “The other mountains never say anything,” it says. “I sat on one for a week, and I told it all my secrets, and it just SAT there. But you go ‘mm.’ You’re the nicest mountain that I ever met.” “Mm,” says Stretch. And he feels happy, and he feels awful, both at once. That’s what a fib does, if you carry it for too long. It gets into the good bits.',
  'That night, when the cloud’s asleep, Stretch has an idea. “I’ll put it on that tall tree,” he whispers, “and I’ll tiptoe away. It’ll wake up, and it’ll think that I was a dream. Nobody will be embarrassed.” “I don’t think...” says {name}. But he’s already bending down. He slides the cloud off, as gently as anything. Then he tiptoes away, on four long legs. He looks back eleven times. “Don’t look at me like that,” he says to {name}. {name} isn’t looking like anything.',
  'The little cloud wakes up. “Good morning, mountain!” it says. “I dreamed about geese again.” It waits for the “mm.” There isn’t one. It looks down, and there’s only a tree. “Mountain?” it says. “Mountain! Where did you go?” It turns pale blue. “I talked too much,” it says, in a tiny voice. “I always talk too much.” Drip. Drip, drip, drip. The tree doesn’t know what to say. Trees never do.',
  'A sad cloud soaks things up, and that makes it grow. It isn’t as small as a cushion now. It’s as big as a house. Then it’s as big as the sky. It goes gray, and then it goes black, and it rains on the whole plain at once. The zebras are up to their stripes in water. The warthogs go by in their picnic basket. “Paddle!” says the mother. “I SAID that it had a heartbeat,” says the smallest one.',
  'Far away, Stretch hears the crying. He’d know that voice anywhere. “I did that,” he says. “I didn’t want to hurt its feelings, so I fibbed. And then I didn’t want to say that I’d fibbed, so I left. And now its feelings are all over the zebras.” His lip shakes, and it’s a long lip. “What do I do?” “You go back,” says {name}, “and you say the true thing. I’ll come with you.” “In front of EVERYBODY?” says Stretch. {name} looks at the sky. “I think so,” says {name}. “It’s got quite big.”',
  'Stretch walks out, in front of everybody, to the top of the highest hill. All the zebras look at him. All the warthogs look at him. His knees are knocking, and there’s a lot of knee. But he doesn’t hide. He stretches up, higher than he’s ever stretched in his life, until his head goes right into the black cloud. And he shouts. “I’M NOT A MOUNTAIN! I’M A GIRAFFE! MY NAME’S STRETCH! AND I’M SO SORRY!” It’s the loudest thing that he’s ever said. Two hills away, somebody says, “Pleased to meet you.”',
  'It’s very quiet inside the cloud. “You’re not a mountain?” says a small, wet voice. “No,” says Stretch. “I should have told you on the first day. But you were so happy, and I was scared that you’d be sad.” The cloud thinks about it. Sniff. “I’m not sad that you’re a giraffe,” it says. “I’m sad that you went away. I thought that it was me.” “It was never you,” says Stretch. “I like you. I even like the snow. I don’t like the goat.”',
  '“You did go ‘mm,’” says the cloud slowly. “Mountains don’t go ‘mm.’ And you were warm. And you smelled of leaves.” It starts to get smaller, and it starts to get lighter, until it’s white again, and it’s just the size of a cushion. “Do you know what?” it says. “I like giraffes better. I don’t think that mountains even LISTEN.” And out comes the sun, and all the wet grass shines. Everybody’s been holding their breath. They let it go, all at once, and it makes a small breeze.',
  'Then Stretch notices. Everybody’s looking at him, all of them, every single eye. He goes pink, from the bottom up, and it takes a while to get to the top. But they aren’t laughing. They’re clapping. The goat’s gone pink, too. “I put a FLAG in you,” she says. “You should have said something!” “Yes,” says Stretch. “I’ve been finding that out.” “Can we still have picnics on your foot?” asks the smallest warthog. Stretch thinks. “If you ASK,” he says.',
  'And now you’ll see them together nearly every day. If there are thirsty flowers, Stretch bends his long neck down, and the cloud thinks of something a little bit sad, and it rains on them. If it’s too hot, he stands still, and the cloud spreads out, and everybody sits in the shade. If you’re very lucky, and it hears a good joke, there’s snow. {name} knows eleven good jokes. They’re saving the best one for August.',
  'Stretch still goes a bit pink when people look at him. But he’s stopped hiding behind that tree. “I always thought that I was too much,” he tells {name}. “Too tall. Too easy to see.” He looks at himself in the pond, with his cloud on. “But if I wasn’t so tall, it would never have found me.” “And you’re a very good listener,” says the cloud. “Mm,” says Stretch, and they both laugh until it snows.',
  'And at night, the little cloud stretches itself out, as long and as thin as it can go, and it tucks them both in. It tells them about geese. “Mm,” says Stretch, slower and slower. “Mm. Mm.” And high up in the Lumiverse, one more star blinks on, just about as high as a giraffe can reach. He says goodnight to it. It’s only polite, when you’re neighbors. Goodnight, {name}.',
];

export default {
  id: 'cloud-on-stretchs-head',
  title: 'There Is a Cloud on Stretch’s Head',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Stretch the giraffe is very tall and very shy, and he doesn’t like to be looked at. So it’s a bad day for a small lost cloud to sit down on his head, because it thinks that he’s a mountain. When it’s happy, it snows on him. When it’s sad, it rains. Now everybody’s looking. How do you tell a cloud that you’re not a mountain?',
  lesson:
    'The truth, said kindly, is better than pretending. And a real friend likes who you really are.',
  artStyle:
    'Bright flat gouache with chunky brushstrokes and big empty skies, in golden savanna yellows and soft teal, with lots of tall pages of air above. Stretch is one very tall, very thin giraffe with honey-colored patches, long eyelashes and a small green bow tie. The cloud is one small round white puff the size of a beanbag chair with a baby face; its color changes with its feelings: white and sparkly when happy, pale blue when sad, dark gray when upset. No letters or numbers anywhere.',
  scenes: [
    'Wide golden plain under an enormous sky: Stretch the giraffe standing behind a tree that is much too small to hide him, his whole neck and head sticking out over the top; the child waving at him from below.',
    'The small white cloud settling down with a sigh onto the top of Stretch’s head between his horns, like a fluffy hat; Stretch cross-eyed, looking up; the child pointing, delighted.',
    'The child up a ladder leaned on Stretch’s neck, face to face with the giraffe under his cloud hat; Stretch whispering with worried eyebrows; a crowd of zebras in the back beginning to stare.',
    'Morning: happy cloud wide awake, sparkly, dropping cheerful snowflakes only on Stretch, who has a heap of snow on his nose and icicles on his bow tie, standing in blazing sunshine; zebras staring openly.',
    'A mountain goat in a climbing rope halfway up Stretch’s neck, about to plant a tiny flag; at the bottom a family of tourist warthogs with picnic baskets and cameras; Stretch’s eyes enormous, holding perfectly still.',
    'Stretch chewing leaves in secret from the side of his mouth while the cloud chatters down at him, bright and white; the child on the ladder laughing; the long afternoon shadow of a giraffe with a cloud head across the plain.',
    'Night: Stretch creeping away on tiptoe hooves, neck bent low like a bridge, having slipped a tall coat stand / a tall bare tree under the sleeping cloud; the child helping hold the cloud’s edge, finger to lips.',
    'Gray dawn: the tiny cloud on top of the bare tree, pale blue, looking around in every direction, its lip trembling; first big drops falling; nobody anywhere.',
    'The plain under a huge dark swelling storm cloud, the once-tiny cloud now as wide as the sky, dark gray, sobbing sheets of rain; zebras up to their knees in water, the goat on a rock, warthogs in their picnic basket like a boat.',
    'Stretch a long way off under a dripping bush that covers only his face, soaked; the child in a raincoat standing in front of him, one hand on his long leg; Stretch’s eyes full of guilt; black sky behind.',
    'The great moment: Stretch stretched up to his fullest height on top of a hill in the rain, neck straight up into the black cloud, mouth open wide shouting for the first time; every animal in the plain looking at him; the child at his feet cheering.',
    'Inside the dark cloud: soft gray all around, only Stretch’s face and the cloud’s big wet baby eyes, nose to nose, very close and tender; one last raindrop hanging.',
    'The storm thinning to gold light, the cloud shrinking back to beanbag size, white with a pink blush; Stretch smiling with raindrops on his lashes; a rainbow starting; the child wringing out a hat.',
    'The animals gathered around Stretch on the shining wet plain: zebras clapping hooves, the goat taking down her flag with embarrassment and offering it to him; Stretch blushing, half hidden behind the cloud but smiling; the child beside him.',
    'A hot day: a line of thirsty flowers and hot animals; Stretch walking along the plain with the cloud on his head like a watering can, the cloud raining gently where he bends; the child pointing where to go next.',
    'Stretch looking at his own reflection in a clear pool with the cloud on his head, standing tall with neck straight, no tree in sight to hide behind; the child’s reflection next to him, grinning.',
    'Night on the plain: Stretch lying down with his neck curled around the child, the small cloud spread over the two of them like a quilt, everyone asleep, the smallest warthog sneaked in; one new star just above.',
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
      ask: 'Stretch wants to know how to look like a mountain. What should {name} tell him: “Stand very still,” or “Think about rocks”?',
      options: [
        {
          icon: '🗿',
          label: 'Stand very still',
          line: '“Stand very still,” says {name}. So Stretch does. A bird sits on his nose, has a nap, and flies away. He still doesn’t move.',
        },
        {
          icon: '🪨',
          label: 'Think about rocks',
          line: '“Think about rocks,” says {name}. Stretch thinks about rocks as hard as he can.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Stretch has to shout, and he’s never shouted in his life. How should {name} help him: count him in, or shout, too?',
      options: [
        {
          icon: '☝️',
          label: 'Count him in',
          line: '“I’ll count to three,” says {name}, “and then you shout.” Stretch nods. It’s a long way to nod.',
        },
        {
          icon: '📣',
          label: 'Shout, too',
          line: '“I’ll shout, too,” says {name}. “Then there’ll be two of us.” Stretch takes a big breath. It has a long way to go down.',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['feelings-as-colors', 'objects-with-feelings'],
} satisfies StarterStory;
