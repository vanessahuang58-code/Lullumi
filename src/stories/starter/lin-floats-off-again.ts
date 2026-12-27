import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name} goes to school on a mountain. BONG! goes the big gong.',
  'This is Lin. Lin is a flying squirrel.',
  'Push! Whee! Lin floats away. “Oh no, not again!” says Lin.',
  'This is Teacher Gu. She is a grumpy toad. “Try again!” she says.',
  'Look! A big animal is on the road. His name is Huff. Nobody can get by!',
  'Who can help? Teacher Gu picks a name. It is Lin!',
  'Lin tries not to float. Push! Whee! Splash! Now Lin is wet and sad.',
  'Look, a leaf on the water! It floats around a rock.',
  '“Float like the leaf!” says Teacher Gu. Lin floats left. Lin floats right.',
  'Up the mountain they go. There is Huff! HUFF! He blows and blows.',
  'HUFF! Lin floats up. HUFF! Lin floats around him.',
  'Now Huff is tired. He sits down. “Are you sad?” asks Lin.',
  'BONG! goes the gong. “Too loud!” says Huff. “I can’t sleep!”',
  'Back at school, {name} puts a soft blanket on the gong. Bmmf!',
  'Now Huff can sleep. Now he is happy. Everyone can use the road!',
  'Jump in the hay! Lin jumps. {name} jumps. Even Teacher Gu jumps. Whee!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} goes to a kung fu school on a green mountain. BONG! goes the big gong. That means school is starting! The gong is so loud that the teacups shake.',
  '{name} has a best friend at school. Her name is Lin, and she is a little flying squirrel. She has soft flaps of skin at her sides. When she opens her arms, the flaps open like a kite.',
  'Lin loves kung fu, but she has a problem. When someone gives her a push, she jumps, and her flaps pop open. Then the air lifts her up, and whee! Lin floats away.',
  'Their teacher is Teacher Gu. She is a very small toad, and she is very grumpy. “Kung fu takes practice,” she says. “Lin, come down from that tree. Again!”',
  'One day, there is bad news. A big, shaggy animal is standing on the mountain road. His name is Huff. When people come near, he blows them away. HUFF! Now nobody can pull their carts to the market.',
  '“One of you must go and help,” says Teacher Gu. She puts all their names in a basket. She shuts her eyes and takes one out. It says “Lin.” Everyone is surprised, and Lin is the most surprised of all!',
  'So Lin starts to practice. She tries to stand very still, like a rock. {name} gives her a tiny push. Whee! She floats into the pond. Splash! “I’m no good at this,” says Lin.',
  'Lin and {name} sit by a stream. A leaf comes floating by. A big rock is in the way, but the leaf doesn’t stop. The water carries it around the rock!',
  'Teacher Gu has been watching, too. “Be like the leaf, Lin,” she says. “Don’t try to stop floating. Learn to steer!” So Lin moves her tail. When it goes left, she floats left. When it goes right, she floats right!',
  '{name}, Lin and their friends walk up the mountain. There is Huff! He is as big as a cow. He takes a deep breath. HUFF! The wind from his nose blows their friends down the path. {name} holds on to a tree.',
  'HUFF! He blows at Lin, too. But Lin opens her flaps, and the wind lifts her up. She steers with her tail and floats all the way around him. HUFF! HUFF! He can’t blow her away!',
  'Huff blows and blows until he has no more breath. Bump! He sits down. {name} sees that his eyes are red and sleepy. Lin floats down next to him. “Are you all right?” she asks.',
  'Then, far away, the school gong goes BONG! Huff hides his head in a bush. “That noise!” he says. “It wakes me up every day. I am so tired!” Now they know why he is so cross.',
  '“I’m sorry, Huff. We didn’t know,” says Lin. {name} has an idea. Back at school, they hang a thick blanket over the gong. Now it doesn’t go BONG. It goes bmmf. It is a soft, quiet sound.',
  'Up on the mountain, Huff goes to sleep. He sleeps for three days! When he wakes up, he is happy. He even helps pull the carts to the market. The road is open again.',
  '“Not bad, Lin,” says Teacher Gu, and she almost smiles. Now she has a new lesson for everyone. It is how to float! They all jump into a big, soft pile of hay. Even Teacher Gu! Whee!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'High on a green mountain in China, there is a little kung fu school. Every morning and every noon, somebody rings the big gong to call everyone to class. BONG! It is so loud that the teacups shake. {name} runs in, just in time.',
  '{name}’s best friend at school is Lin. She is a flying squirrel, and she is very small. She has soft, furry flaps between her arms and her legs. When she stretches out, the flaps open like a kite, and she can float on the air.',
  'More than anything, Lin wants to be good at kung fu. But her teacher, Teacher Gu, has one big rule. You have to keep your feet on the ground. When someone pushes Lin, she jumps, and her flaps pop open. Whee! Off she floats again.',
  'Teacher Gu is a toad no bigger than a teapot. She is also very grumpy. “Kung fu means getting good at something by practicing for a long time,” she says. “Lin! Come down from that tree. Again!”',
  'Then one morning, a mouse runs in with bad news. A big, shaggy animal called Huff is standing on the mountain road. When people come near, he blows a great wind out of his nose. HUFF! Nobody can get their carts past him to the market.',
  '“One of you must go and open the road,” says Teacher Gu. She writes everyone’s name on paper and puts the papers in a basket. Then she shuts her eyes and takes one out. It says “Lin.” Everyone looks at Lin. She is the smallest one in the class!',
  'So Lin has to practice. She tries to stand as still as a rock. {name} gives her the smallest push. Whee! She floats across the yard and lands in the pond. Splash! “I’m just a squirrel who floats away,” she says sadly.',
  '{name} and Lin sit beside the stream. A leaf comes floating down. There is a big rock in its way, but the leaf doesn’t stop. The water carries it around the rock, and on it goes.',
  '“Did you see that?” says Teacher Gu, who has been watching. “The leaf doesn’t push the rock. It goes around. So stop trying not to float, Lin. Learn to steer!” Lin turns her tail to the left, and she floats left. She turns it to the right, and she floats right!',
  '{name} and Lin climb the mountain with their friends Rui the badger and Wen the otter. At the top stands Huff. He is as big as a cow. Rui and Wen try to push him. HUFF! They roll all the way back down the path. {name} holds on tight to a tree.',
  'Now it is Lin’s turn. HUFF! goes Huff. But Lin doesn’t push back. She opens her flaps, and his wind lifts her up. She turns her tail and floats right around him. The harder he blows, the better she floats!',
  'At last, Huff runs out of breath. Bump! He sits down in the grass. {name} looks at him closely. His eyes are red, and he yawns a huge yawn. Lin lands softly beside him. “Are you all right?” she asks.',
  'Just then, far down the mountain, the school gong rings. BONG! Huff pushes his head into a bush. “There it is again!” he says. “It wakes me up every single day.” {name} looks at Lin. “It’s our gong!” says {name}. “That’s why he’s so cross!”',
  '“We’re sorry, Huff,” says Lin. “We didn’t know you could hear it up here.” Then {name} has an idea. They hurry back to school and hang a thick blanket over the gong. Now, when it rings, it only goes bmmf.',
  'That night, Huff sleeps, and he doesn’t wake up for three days. When he does, he feels so much better that he helps to pull the carts to the market. The road is open, and nobody had to fight.',
  '“Not bad,” says Teacher Gu. From her, that is a very big thing to say. Then she teaches the whole class a new kung fu move. It is called Floating Off. One by one, they jump into a big, soft pile of hay. Last of all jumps Teacher Gu. Whee!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High on a green mountain in China, where the tea bushes grow in rows, there is a little kung fu school. Three times a day, somebody rings the big gong. BONG! It is so loud that the teacups dance on their shelf. {name} skids through the gate just as the morning class begins.',
  '{name}’s best friend is already there. Lin is a flying squirrel, and the smallest one in the class. She has soft, furry flaps of skin between her arms and her legs. When she stretches out, they open like a kite, and the air holds her up.',
  'What Lin wants most in the world is to be good at kung fu. Sadly, the first rule at this school is to keep your feet on the ground. Whenever somebody pushes Lin, she gets a surprise, she jumps, and her flaps pop open. Whee! There she goes again.',
  'Their teacher is Teacher Gu, a toad about the size of a teapot. She has never been seen to smile. “Kung fu means a skill you get from lots and lots of practice,” she tells them. “It doesn’t mean sitting in a tree, Lin. Come down. Again!”',
  'One morning, a mouse comes running in with his hat on backward. “There’s a giant on the mountain road!” he says. The giant is called Huff, and he is big and shaggy. Whenever somebody comes near, he blows a storm of wind out of his nose. Now nobody can get their tea carts to the market.',
  '“One of you will have to open the road,” says Teacher Gu, and she drops everyone’s name into a basket. Everyone hopes she will pick Rui the badger, who is strong. She shuts her eyes, reaches in and pulls out one piece of paper. It says “Lin.” Nobody says a word. Lin looks behind her, in case there is another Lin. “Hmph,” says Teacher Gu. “That’s that, then.”',
  'So Lin practices harder than ever. She plants her feet and thinks about rocks. {name} pushes her with just one finger. Whee! Lin floats over the wall, bounces off the washing, and lands in the pond. “I’m not a kung fu hero,” she says, with a lily pad on her head. “I’m just somebody who floats away.”',
  '{name} and Lin sit down beside the stream, and for a while they only watch the water. Along comes a little leaf. There is a great big rock in its way. But the leaf doesn’t stop, and it doesn’t push. The water carries it around the side, and on it goes.',
  '“Hmph,” says a voice. Teacher Gu has been sitting on the rock the whole time. “That leaf is better at kung fu than any of you. Stop trying not to float, Lin. Learn to steer.” So Lin does. When she swings her tail to the left, she floats left. When she swings it to the right, she floats right. By the next morning, she can go all the way around the school.',
  'Up through the clouds they climb, {name} and Lin, Rui the badger and Wen the otter. There on the road stands Huff. He is a takin, a mountain animal as big as a cow, with curved horns and a coat like a golden rug. “GO AWAY!” he shouts. Rui and Wen push him as hard as they can. HUFF! Down the path they roll, all the way to the bottom.',
  '{name} holds on tight to a tree. Now it is Lin’s turn. Huff takes a very deep breath. HUFF! But Lin doesn’t push back. She opens her flaps, and his own wind lifts her into the air. She swings her tail and floats around his left horn. HUFF! She floats around his right one. The harder he blows, the better she flies.',
  'At last, Huff has no breath left. He sits down with a bump that shakes the bushes. {name} takes a good look at him. His eyes are red, and he is yawning the biggest yawn on the mountain. He isn’t mean. He’s tired! Lin lands beside his big, soft nose. “Are you all right?” she asks.',
  'Nobody has ever asked him that. “No,” says Huff in a small voice. “I came here because it was quiet, but I can’t sleep. Three times a day there is a terrible…” BONG! Far below, it is time for lunch. The sound bounces off the cliffs and gets louder and louder. Huff pushes his whole head into a bush. “Oh!” says {name}. “It’s our gong!”',
  '“I’m so sorry,” says Lin. “We didn’t know it was so loud up here.” They run all the way down, and {name} tells Teacher Gu what is wrong. She looks at her gong for a long time. Then she goes and gets the quilt from her own bed. They hang it over the gong, and {name} gives it a try. Bmmf. It sounds like a pillow landing on a pillow.',
  'That night, Huff goes to sleep, and he sleeps for three whole days. He wakes up feeling like a new takin. He says sorry to Rui and Wen, and he even pulls the tea carts up the steep part of the road. The road is open again, and it took no hitting at all, only a good listener and a quilt.',
  'Teacher Gu bows to Lin, very low, although a toad isn’t very high to begin with. “Not bad,” she says. It is the nicest thing she has ever said to anyone. After that, she teaches the whole class a new move, which is called Floating Off Again. One by one, they leap into a great big pile of hay. Teacher Gu goes last. “Whee,” she says. Then she says, “Again!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High on a green mountain in China, where the tea bushes grow in long, neat rows, there is a little kung fu school. Three times a day, somebody rings the big bronze gong. BONG! It is so loud that the teacups dance on their shelf and the sparrows forget what they were saying. {name} skids through the gate just as the morning class begins.',
  '{name}’s best friend is already there, waving with both arms. Lin is a flying squirrel, and the smallest one in the class. She has soft, furry flaps of skin that join her arms to her legs. When she stretches out, they open like a kite, and the air holds her up.',
  'What Lin wants most in the world is to be good at kung fu. She even practices in her sleep. Sadly, the first rule at this school is to keep your feet on the ground. Whenever somebody pushes Lin, she gets a surprise, she jumps, and her flaps pop open. Whee! There she goes again, right over the persimmon tree.',
  'Their teacher is Teacher Gu, a toad about the size of a teapot, and nobody has ever seen her smile. “The words ‘kung fu’ mean a skill you earn by practicing for a very long time,” she tells them. “You can have kung fu at cooking. You can have kung fu at sweeping. You cannot have kung fu at sitting in a tree, Lin. Come down. Again!”',
  'One morning, a mouse comes running in with his hat on backward. “There’s a giant on the mountain road!” he says. The giant is called Huff, and he came to the mountain in spring. He is big, he is shaggy, and whenever somebody comes near, he blows a storm of wind out of his nose. Now nobody can get their tea carts to the market.',
  '“One of you will have to open the road,” says Teacher Gu, and she drops everyone’s name into a basket. Everyone hopes she will pick Rui the badger, who can lift a cupboard. She shuts her eyes, reaches in and pulls out one piece of paper. It says “Lin.” It is very quiet. Lin looks behind her, in case there is another Lin. There isn’t. “Hmph,” says Teacher Gu. “That’s that, then.”',
  'So Lin practices harder than ever. She plants her feet, puffs out her cheeks and thinks about rocks. {name} pushes her with just one finger. Whee! Lin floats over the wall, bounces off the washing, and lands in the pond. “I’m not a kung fu hero,” she says, with a lily pad on her head. “I’m just somebody who floats away.”',
  '{name} and Lin sit down beside the stream, and for a while they only watch the water. Along comes a little yellow leaf. There is a rock in its way, a hundred times bigger than the leaf. But the leaf doesn’t stop, and it doesn’t push. The water carries it neatly around the side, and on it goes, all the way down the mountain.',
  '“Hmph,” says the rock. No, it is Teacher Gu, who has been sitting on top of it the whole time. “That leaf is better at kung fu than any of you. Stop trying not to float, Lin. Learn to steer.” So Lin does. When she swings her tail to the left, she floats left. When she swings it to the right, she floats right. By the next morning, she can go all the way around the school without hitting one single thing.',
  'Up through the clouds they climb, {name} and Lin, Rui the badger and Wen the otter. There on the road stands Huff. He is a takin, a mountain animal as big as a cow, with curved horns and a coat like a golden rug. “GO AWAY!” he shouts. Rui and Wen push him as hard as they can, and he pushes back harder. HUFF! Down the path they roll, all the way to the bottom.',
  '{name} holds on tight to a tree. Now it is Lin’s turn. Huff takes a breath so deep that the grass leans toward him. HUFF! But Lin doesn’t push back. She opens her flaps, and his own wind lifts her into the air. She swings her tail and sails around his left horn. HUFF! She sails around his right one. There is nothing for him to push against, and the harder he blows, the better she flies.',
  'At last, Huff has no breath left. He sits down with a bump that shakes the bushes. {name} takes a good look at him. His eyes are red, his ears are drooping, and he is yawning the biggest yawn on the mountain. That isn’t what mean looks like. That is what tired looks like! Lin lands beside his big, soft nose. “Are you all right?” she asks.',
  'Nobody has ever asked him that. “No,” says Huff in a small voice. “I came here because it was quiet, but I haven’t had a good sleep since spring. Three times a day there is a terrible…” BONG! Far below, it is time for lunch. The sound bounces from cliff to cliff, and it gets louder every time. Huff pushes his whole head into a bush. “Oh!” says {name}, staring at Lin. “It’s our gong!”',
  '“I’m so sorry,” Lin tells the bush. “We didn’t know how loud it was up here.” They run all the way down, and {name} tells Teacher Gu what is wrong. She looks at her gong for a long time, because she loves it very much. Then she goes and gets the quilt from her own bed. They hang it over the gong, and {name} gives it a try. Bmmf. It sounds like a pillow landing on another pillow.',
  'That night, Huff goes to sleep, and he sleeps for three whole days. His snores roll down the mountain like friendly thunder. He wakes up feeling like a new takin. He says sorry to Rui and Wen, and he even pulls the tea carts up the steepest part of the road. The way is open again, and it took no hitting at all, only one good question and a quilt.',
  'Teacher Gu bows to Lin, very low, although a toad isn’t very high to begin with. “Not bad,” she says. It is the nicest thing she has ever said to anyone, and Lin floats a little, just from hearing it. After that, the whole class learns a new move, which is called Floating Off Again. One by one, they leap into a great big pile of hay. Teacher Gu goes last. “Whee,” she says. Then she coughs and says, “Again!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High on a green mountain in China, where the tea bushes grow in long, neat rows, there is a little kung fu school with a very big gong. Three times a day, somebody rings it. BONG! It is so loud that the teacups dance on their shelf, and the sparrows forget what they were saying and have to start again. {name} skids through the gate just as the morning class begins.',
  '{name}’s best friend is already there, waving with both arms, which is a risky thing for her to do. Lin is a flying squirrel, and the smallest one in the class. She has soft, furry flaps of skin that join her arms to her legs. When she stretches out, they open like a kite, and the air holds her up, whether she wants it to or not.',
  'What Lin wants most in the world is to be good at kung fu. She even practices in her sleep. Sadly, the first rule at this school is to keep your feet on the ground. Whenever somebody pushes Lin, she gets a surprise, she jumps, and her flaps pop open. Whee! There she goes again, over the persimmon tree, saying “Sorry! Sorry!” to everyone she passes.',
  'Their teacher is Teacher Gu, a toad about the size of a teapot, and nobody has ever seen her smile. “The words ‘kung fu’ mean a skill you earn by practicing for a very long time,” she tells them. “You can have kung fu at cooking. You can have kung fu at sweeping the yard. You cannot have kung fu at sitting in a tree, Lin. Come down. Again!”',
  'One morning, a mouse comes running in with his hat on backward. “There’s a giant on the mountain road!” he gasps. The giant is called Huff, and he came to the mountain in spring. He is enormous, he is shaggy, and whenever somebody comes near, he blows a storm of wind out of his nose. The whole village’s tea is stuck in its carts, and nobody can get to the market.',
  '“One of you will have to open the road,” says Teacher Gu, and she drops everyone’s name into a basket. Everyone hopes she will pick Rui the badger, who can lift a cupboard with the plates still in it. She shuts her eyes, reaches in and pulls out one piece of paper. It says “Lin.” There is a long silence. Lin looks behind her, in case there is another Lin. There isn’t. “Hmph,” says Teacher Gu. “That’s that, then.”',
  'So Lin practices harder than ever. She plants her feet, puffs out her cheeks and thinks about rocks. {name} pushes her with just one finger. Whee! Lin floats over the wall, bounces off the washing, and lands in the pond wearing somebody’s sock. “I’m not a kung fu hero,” she says, with a lily pad on her head. “I’m just somebody who floats away.”',
  '{name} and Lin sit down beside the stream, and for a while they only watch the water. Along comes a little yellow leaf. There is a rock in its way, a hundred times bigger than the leaf. But the leaf doesn’t stop, and it doesn’t push, and it doesn’t seem worried in the least. The water carries it neatly around the side, and on it goes, all the way down the mountain.',
  '“Hmph,” says the rock. No, it is Teacher Gu, who has been sitting on top of it the whole time. “That leaf is better at kung fu than any of you. Stop trying not to float, Lin. Learn to steer.” So Lin does. When she swings her tail to the left, she floats left. When she swings it to the right, she floats right. By the next morning, she can go all the way around the school without hitting one single thing, except Rui, once, who says it’s fine.',
  'Up through the clouds they climb, {name} and Lin, Rui the badger and Wen the otter. There on the road stands Huff. He is a takin, a mountain animal as big as a cow, with curved horns and a coat like a golden rug that needs a wash. “GO AWAY!” he shouts. Rui and Wen push him as hard as they can, and he pushes back harder. HUFF! Down the path they roll, over and over, all the way to the bottom.',
  '{name} holds on tight to a tree. Now it is Lin’s turn. Huff takes a breath so deep that the grass leans toward him. HUFF! But Lin doesn’t push back. She opens her flaps, and his own wind lifts her into the air. She swings her tail and sails around his left horn. HUFF! She sails around his right one, and for the first time in her life, she doesn’t say sorry. There is nothing for him to push against, and the harder he blows, the better she flies.',
  'At last, Huff has no breath left. He sits down with a bump that shakes the bushes. {name} takes a good look at him. His eyes are red, his ears are drooping, and he is yawning the biggest yawn on the mountain. That isn’t what mean looks like. That is what tired looks like! Lin lands beside his big, soft nose. “Are you all right?” she asks.',
  'Nobody has ever asked him that. “No,” says Huff, in a surprisingly small voice. “I came here because it was quiet, but I haven’t had one good sleep since spring. Three times a day there is a terrible…” BONG! Far below, it is time for lunch. The sound bounces from cliff to cliff, and it gets louder every time. Huff pushes his whole head into a bush. {name} stares at the bush, and then at Lin. “Oh!” says {name}. “It’s our gong!”',
  '“I’m so sorry,” Lin tells the bush. “We never knew how loud it was up here.” They run all the way down, and {name} explains everything to Teacher Gu. She looks at her gong for a long time, because she loves it more than nearly anything. Then, without a word, she goes and gets the quilt from her own bed. They hang it over the gong, and {name} gives it a try. Bmmf. It sounds like a pillow landing on another pillow.',
  'That night, Huff goes to sleep, and he sleeps for three whole days. His snores roll down the mountain like friendly thunder. He wakes up feeling like a completely new takin. He says sorry to Rui and Wen, and he even pulls the tea carts up the steepest part of the road. The way is open again, and it took no hitting at all, only one good question and a quilt.',
  'Teacher Gu bows to Lin, very low, although a toad isn’t very high to begin with. “Not bad,” she says. It is the nicest thing she has ever said to anyone, and Lin floats a little, just from hearing it. After that, the whole class learns a new move, which is called Floating Off Again. One by one, they leap into a great big pile of hay. Teacher Gu goes last. “Whee,” she says, quite quietly. Then she coughs, looks as grumpy as she can, and says, “Again!”',
];

export default {
  id: 'lin-floats-off-again',
  title: 'Lin Floats Off Again',
  mood: 'daytime',
  genre: 'heroes',
  voice: 'deadpan',
  touches: ['oops-to-wow', 'grumpy-heart', 'kind-heroes'],
  blurb:
    'Lin the flying squirrel wants to be good at kung fu, but every little push sends her floating off. When a huge, huffing giant blocks the mountain road, {name} helps Lin find out what floating is good for, and why the giant is so cross.',
  lesson:
    'The thing you think is wrong with you may be what you do best, and it helps to ask a cross person what the matter is.',
  artStyle:
    'Loose brush and ink with soft watercolor washes on warm, speckled paper: quick, funny lines with lots of bounce, big empty misty spaces, and rows of tea bushes fading into cloud. Tea green, persimmon orange, warm grey and cream, with one bright accent of bronze for the gong. Animals look like real animals drawn with humor, on two feet at school, in plain soft jackets of undyed cotton with cloth belts; no armor, no masks, no palace, no glowing scroll. Lin is a tiny red-brown and cream flying squirrel with huge dark eyes, a long flat fluffy tail and wide furry flaps from wrists to ankles that open like a kite. Teacher Gu is a teapot-sized bumpy olive toad with heavy eyelids, a permanent frown and a small straw hat. Rui is a broad, gentle grey badger; Wen is a sleek brown otter with a green scarf. Huff is a takin: a huge, heavy mountain animal with a shaggy golden coat, a big rounded nose, small curved horns and tired pink-rimmed eyes. The school is a simple village courtyard with a tiled roof, a pond, a persimmon tree and a washing line.',
  scenes: [
    'A small tiled-roof school courtyard on a misty green mountain with neat rows of tea bushes; a big bronze gong swinging just after being hit, teacups hopping on a shelf, sparrows scattering; the child running in through the gate.',
    'Lin the tiny flying squirrel waving with both arms, her furry flaps half open like a kite, standing on tiptoe on a wooden step so that she is nearer the child’s height; the child waving back.',
    'A practice class in the yard: Lin sailing backward over a persimmon tree with her flaps wide open and a very surprised face; Wen the otter still holding out one paw from the gentle push; the child looking up.',
    'Teacher Gu, a teapot-sized frowning toad in a small straw hat, standing on an upturned bucket and pointing a twig up at Lin, who is clinging to a branch; the child and the other students lined up, trying not to laugh.',
    'A flustered mouse with his hat on backward telling his news in the yard; behind her, in a cloud of mist drawn like a thought, a huge shaggy golden shape on the mountain road and tea carts waiting in a line.',
    'Teacher Gu standing on a stool beside a woven basket, holding up one small slip of paper with her eyes just opening; the whole class turning to stare at Lin, who is looking over her own shoulder to see who they mean; Rui the badger, Wen the otter and the child beside her.',
    'Lin sitting in the pond with a lily pad on her head and her ears drooping; the washing line above still swinging; the child kneeling at the edge and holding out a towel.',
    'The child and Lin side by side on the bank of a clear mountain stream, watching one little yellow leaf slide around a big mossy rock; Teacher Gu sitting on top of the rock, so still that she looks like part of it.',
    'Lin gliding happily in a wide curve around the school in early morning light with her long tail swung to one side like a rudder; the child running below with arms spread; Teacher Gu watching with the very smallest hint of not frowning.',
    'High on a cloudy mountain road, Huff the enormous golden takin blowing a great swirl of wind from his nose; Rui and Wen tumbling safely head over heels down a grassy path; the child holding on to a tree; Lin small in the foreground.',
    'Lin sailing in a graceful loop around Huff’s horns on ribbons of his own wind, flaps wide, eyes bright; Huff puffed up and puzzled, turning to follow her; the child cheering with both arms around a tree.',
    'Huff sitting down heavily in the grass, ears drooping, eyes red, in the middle of an enormous yawn; tiny Lin standing beside his big soft nose, looking up kindly; the child stepping closer.',
    'Curved lines of sound bouncing between the cliffs from the far-off school in the valley; Huff with his whole head pushed into a leafy bush and only his shaggy behind showing; the child pointing down toward the school with a sudden idea; Lin with both paws on her cheeks.',
    'In the courtyard, the child and Lin hanging a patchwork quilt over the big bronze gong; Teacher Gu holding the last corner and looking bravely the other way.',
    'Huff, bright-eyed and brushed, pulling a line of tea carts up a steep mountain road, with Rui and Wen riding on top; villagers waving; Lin gliding ahead with the child walking beside her.',
    'The whole class leaping off a low wall into a giant pile of golden hay, arms and legs spread wide; the child and Lin in midair together; Teacher Gu last of all, hat flying off, trying to look grumpy; the quilted gong in the corner and Huff looking on over the wall.',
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
      ask: 'How should {name} cheer Lin up: with a ripe persimmon, or with a silly dance?',
      options: [
        {
          icon: '🍊',
          label: 'Ripe persimmon',
          line: '{name} picks a sweet orange persimmon for Lin. Munch, munch. That’s a little better.',
        },
        {
          icon: '🕺',
          label: 'Silly dance',
          line: '{name} does a silly, wobbly dance. Lin starts to giggle. That’s a little better.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'It’s time to go and find Huff! How should {name} and Lin cross the stream: on the stepping stones, or over the bamboo bridge?',
      options: [
        {
          icon: '🪨',
          label: 'Stepping stones',
          line: 'They set off up the road. Hop, hop, hop! {name} crosses the stream on the stepping stones, and Lin floats beside.',
        },
        {
          icon: '🎋',
          label: 'Bamboo bridge',
          line: 'They set off up the road. Creak, creak, creak! {name} walks over the bamboo bridge, and Lin floats beside.',
        },
      ],
    },
  ],
} satisfies StarterStory;
