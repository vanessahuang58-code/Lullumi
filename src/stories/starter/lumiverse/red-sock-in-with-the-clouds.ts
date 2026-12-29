import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'It’s cloud-washing day!',
  'Ting! Dream has a plan.',
  'Scrub, scrub! Splash, splash!',
  'Oh! That cloud is PINK!',
  'A red sock! Whose is it?',
  'Hee, hee! Up they go!',
  'It’s raining LEMONADE!',
  'More soap! Oh, no. Bubbles!',
  'Add blue! Oh, no. Now they’re SPOTTY!',
  'Dream is sad. {name} feels bad.',
  '“It’s my sock. I’m sorry.”',
  'Uh-oh. Here comes the sun.',
  '“What’s all THIS?” says the sun.',
  'WOW! Look at the SKY!',
  'Everybody comes out to look.',
  'Dream puts it on her list.',
  'One tub for white. One for pink!',
  'Goodnight, sun. Goodnight, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. Clouds get dirty. They sit on chimneys. Birds wipe their feet on them. So every Monday, they come down the hill to have a wash.',
  'Dream the bunny is in charge. She’s got a bell, and she’s got a list. She loves a list. Ting! “First, we wash. Then we rinse. Then we hang them up to dry,” she says. “And NOTHING will go wrong.”',
  'In go the clouds! {name} scrubs, and Dream adds the soap. The clouds giggle, because they’re ticklish. Around and around they go. Swish, swosh. Nobody sees a little bit of red go by.',
  'Dream pulls out the first cloud. It’s clean! It’s soft! And it’s PINK! Out comes the next one. Pink. And the next one. Pink, pink, PINK! Dream’s ears go straight up. “Pink isn’t on the LIST,” she says.',
  'Dream looks in the tub, and she finds a small, wet, red sock. “One red sock will turn a whole wash pink!” she says. “WHO put this in here?” {name} hides one bare foot behind the other one. “I can’t think,” says {name}.',
  'Then the clouds start to giggle. Pink clouds are SILLY clouds. “We’re strawberry!” they say. The wind blows. And up they go, before Dream can catch them, with clothespins still on. “Come BACK!” shouts Dream. “You’re not DONE!”',
  'The farmers need rain for the beans. But the silly clouds don’t rain rain. They rain pink LEMONADE! It gets on the washing. It gets on the mayor. She’s a goose, and she likes to look smart. “I’m STICKY!” says the mayor.',
  '“I’ll fix it,” says Dream. “They need more SOAP!” She throws up a whole box. But now the clouds are pink AND bubbly. ACHOO! They sneeze big bubbles. A bubble goes over the baker, and off he floats.',
  '“Then we’ll add BLUE,” says Dream. “Blue will cancel it.” In go blue hats, and blueberries. SPLOSH! But now the clouds aren’t white. They’ve got purple spots, and stripes! And they’re even SILLIER. And Dream has a purple ear.',
  'Dream sits down. Her ears droop. “I must have done it wrong,” she says. “It was MY list. It’s all my fault.” A tear runs down her nose. {name} looks at Dream. Then {name} looks at one bare foot.',
  '“It wasn’t you,” says {name}. “It’s MY sock. I lost it, and I didn’t say. I’m sorry.” Dream looks at the sock. She looks at the foot. “Oh,” she says. “I thought that it was ME.” And her ears come up, just a bit.',
  'But look! The day’s nearly over. Here comes the old sun, on his way to bed. In those days, sunsets were GRAY. It was just light, and then gray, and then dark. And the silly clouds are right in his way.',
  '“What’s all THIS?” says the sun. Everybody goes quiet. “It was an accident!” calls {name}. “They’re only pink because of me!” The sun bends down. He looks at the pink. He touches it with one finger.',
  'And the whole sky lights UP! The sun shines THROUGH the clouds. There’s pink, and there’s gold. There’s orange, and there’s purple. It goes on for miles. Nobody has ever seen it before. It’s the very first sunset!',
  'All the doors open. Everybody comes outside, and they all look up. The baker sees it from his bubble. The mayor’s still sticky, but she doesn’t mind now. “Can we have it again tomorrow?” says somebody small.',
  '“I’d like it EVERY night, please,” says the sun. So Dream gets out her list. She thinks. Then she draws one more thing on the end. It’s a small, red sock. Ting! “NOW it’s on the list,” she says.',
  'So now there are two tubs. Most of the clouds stay white, and they rain on the beans. But the silly ones line up for the other tub. In goes the red sock! {name} wears odd socks on Mondays now. It’s a kind of uniform.',
  'So the next time that you see a pink sky, wave. Somebody has put a sock in it. And look, right there, above the pink! High up in the Lumiverse, a new star has blinked on. Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: clouds get dirty. Of course they do. They sit on chimneys all day, and birds wipe their feet on them. So every Monday, the clouds come down to the top of the hill, and they get in line, and they have a wash. {name} is here to help. {name} has got one red sock on. That will be important.',
  'Dream the bunny is in charge, because Dream has a plan for everything. She’s got a silver bell, and a very long list. Ting! “First we wash them,” she says. “Then we rinse them. Then we clip them to the line, and when they’re dry, they float back up. I’ve done it a hundred times. Nothing can possibly go wrong.”',
  'In go the clouds, and up come the bubbles. {name} scrubs their backs. The clouds squeak, because most of a cloud is ticklish. Then Dream takes the big wooden paddle, and she stirs. Swish, swosh, swish, swosh. Around go the clouds. Around goes the soap. And around goes something small, and red, that isn’t on the list.',
  '“And here’s the first one, as white as snow!” says Dream, and she pulls it out. It isn’t as white as snow. It’s PINK. It’s as pink as a strawberry milkshake. She pulls out another, and another. They’re all pink, every single one. Dream looks at the clouds. She looks at her list.',
  'Dream feels around in the bottom of the tub, and she brings up a sock. It’s small, and it’s red. “THERE’S the trouble,” she says. “The color comes out of it in the water, and it gets into everything else. Now, who puts a red sock in with the clouds?” {name} has gone very red, too. “It could be anybody’s,” says {name}, and hides one bare foot behind the other leg.',
  'Now, a white cloud is sensible, and a gray cloud is serious. But nobody had ever made a pink cloud before, so nobody knew. Pink clouds are SILLY. They start to giggle. They start to wobble. “We’re STRAWBERRY!” they shout. Then a big wind comes, and up they all go, with the clothespins still on them. “Come back!” shouts Dream. “You’re not DONE!”',
  'Down in the valley, the farmers are waiting for rain. “Rain!” shout the clouds. “We know that one!” But what comes down isn’t water. It’s pink lemonade. It rains on the beans. It rains on the mayor, who’s a goose, and who’s in the middle of a speech. “I’m STICKY!” says the mayor. The clouds laugh so much that they rain harder.',
  '“I can fix this,” says Dream. “They just need more soap.” And she throws a whole box up into the sky. That’s a mistake. Now the clouds are still pink, but they’re foaming. It’s gone up their noses. “Ah, ah, CHOO!” Out come bubbles as big as cows. One comes down over the baker, bloop, and off he floats, still holding a pie.',
  '“Then we’ll use something blue,” says Dream. “Blue will cancel out the red.” She gets a blue scarf, and a blue hat, and nine pies’ worth of blueberries, and she throws the whole lot up. It doesn’t cancel anything. Now there are clouds with stripes. There are clouds with purple spots. They’ve all got the hiccups. And Dream has got one purple ear.',
  'Dream sits down in the wet grass, and her ears go right down flat. “I must have missed something,” she says. “I should have checked the tub. I’m supposed to be the one with the plan. It’s all my fault.” And a big tear rolls down her nose. {name} feels something heavy.',
  '“It isn’t your fault,” says {name}. “It’s my sock. It must have come off in the tub, and then I was too embarrassed to say so. I’m sorry, Dream.” Dream looks at the sock, and she looks at the bare foot. She thinks about it for a while. “I’m still a bit cross,” she says. “But I’m much less sad.” And one ear comes up.',
  'And now it’s getting late, and here comes the old sun, on his way down to bed. You need to know something about those days. Sunsets weren’t like they are now. They were gray. It was day, and then it was a bit gray, and then it was dark, and nobody ever went outside to look. The sun comes along in his old gray coat. And there are the clouds, all over his path, hiccupping.',
  '“What,” says the sun, “is all THIS?” Everybody goes quiet. “It was an accident!” {name} calls up. “It was my sock! Please don’t be cross with the clouds!” The sun bends down to look, and he’s very big. The littlest cloud is shaking. It’s as pink as anything. And very slowly, the sun puts out one finger, and he touches it.',
  'And the light goes in. It goes right through the pink, and it comes out of the other side as gold. It jumps to the next cloud, and the next. Pink, and orange, and purple, and gold, all the way across, from one end of the sky to the other. Nobody says a word. Nobody in the whole Lumiverse has ever seen a thing like it. “Oh, MY,” says the sun.',
  'One by one, all over the valley, the doors open. People come out with their soup spoons still in their hands. The baker floats by in his bubble. “It’s better from up here!” he shouts, with his mouth full of pie. Even the mayor has taken off her hat. “Could we,” she says, “have it again tomorrow?”',
  '“I’ll want this every night,” says the sun. “If it isn’t too much trouble.” Dream gets out her list. It’s wet, and it’s torn, and it’s got lemonade on it. She looks at it for a long time. She’s never put a mistake on a list before. Then she draws one small, red sock, right at the end. Ting! “There,” she says. “NOW it’s part of the plan.”',
  'So now, on Mondays, there are two tubs. Most of the clouds go in the plain one, and they come out white, and they rain proper rain on the beans. But the silliest ones run for the other tub. {name} goes home in odd socks every week. “It’s for work,” says {name}.',
  'So the next time that the sky goes pink, go outside and have a look. It isn’t an accident. Well, it WAS. But it isn’t now. And just over the last bit of gold, high up in the Lumiverse, one more star blinks on. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: clouds get dirty. Of course they do. They sit on chimneys all day, and birds wipe their feet on them. So every Monday, the clouds come down to the top of the hill, and they get in line, and they have a wash. {name} is here to help. {name} has got one red sock on, and one foot with nothing on it at all. That sock is going to be important.',
  'Dream the bunny is in charge, because Dream has a plan for everything. She’s got a silver bell, and a very long list. Ting! “First we wash them,” she says. “Then we rinse them. Then we clip them to the line, and when they’re dry, they float back up. I’ve done it a hundred times. Nothing can possibly go wrong.”',
  'In go the clouds, and up come the bubbles. {name} scrubs their backs. The clouds squeak, because most of a cloud is ticklish. Then Dream takes the big wooden paddle, and she stirs. Swish, swosh, swish, swosh. Around go the clouds. Around goes the soap. And around goes something small, and red, that isn’t on the list.',
  '“And here’s the first one, as white as snow!” says Dream, and she pulls it out. It isn’t as white as snow. It’s PINK. It’s as pink as a strawberry milkshake. She pulls out another, and another. They’re all pink, every single one. Dream looks at the clouds. She looks at her list. She turns the list over, in case it says pink on the back.',
  'Dream feels around in the bottom of the tub, and she brings up a sock. It’s small, and it’s red. “THERE’S the trouble,” she says. “The color comes out of it in the water, and it gets into everything else. Now, WHO puts a red sock in with the clouds?” {name} has gone very red, too. “It could be anybody’s,” says {name}, and hides one bare foot behind the other leg.',
  'Now, a white cloud is sensible, and a gray cloud is serious. But nobody had ever made a pink cloud before, so nobody knew. Pink clouds are SILLY. They start to giggle. They start to wobble. “We’re STRAWBERRY!” they shout. Then a big wind comes, and up they all go, with the clothespins still on them. “Come back!” shouts Dream. “You’re not DONE!”',
  'Down in the valley, the farmers are waiting for rain. “Rain!” shout the clouds. “We know that one!” But what comes down isn’t water. It’s pink lemonade. It rains on the beans. It rains on the clean washing. It rains on the mayor, who’s a goose, and who’s in the middle of a speech about hats. “I’m STICKY!” says the mayor. The clouds laugh so much that they rain harder.',
  '“I can fix this,” says Dream. “They just need more soap.” And she throws a whole box up into the sky. That’s a mistake. Now the clouds are still pink, but they’re foaming. It’s gone up their noses. “Ah, ah, CHOO!” Out come bubbles as big as cows. One comes down over the baker, bloop, and off he floats, still holding a pie.',
  '“Then we’ll use something blue,” says Dream. “Blue will cancel out the red.” She gets a blue scarf, and a blue hat, and nine pies’ worth of blueberries, and she throws the whole lot up. It doesn’t cancel anything. Now there are clouds with stripes. There are clouds with purple spots. There’s one that’s plaid. They’ve all got the hiccups. And Dream has got one purple ear.',
  'Dream sits down in the wet grass, and her ears go right down flat. “I must have missed something,” she says. “I should have checked the tub. I’m supposed to be the one with the plan. It’s all my fault.” And a big tear rolls down her nose. {name} feels something heavy. It starts at the bare foot, and it goes all the way up.',
  '“It isn’t your fault,” says {name}. “It’s my sock. It must have come off in the tub, and then I was too embarrassed to say so. I’m sorry, Dream.” Dream looks at the sock, and she looks at the bare foot. She thinks about it for a while. “I’m still a bit cross,” she says. “But I’m much less sad.” And one ear comes up. It’s the purple one.',
  'And now it’s getting late, and here comes the old sun, on his way down to bed. You need to know something about those days. Sunsets weren’t like they are now. They were gray. It was day, and then it was a bit gray, and then it was dark, and nobody ever went outside to look. The sun comes along in his old gray coat. And there are the clouds, all over his path, hiccupping.',
  '“What,” says the sun, “is all THIS?” Everybody goes quiet. Even the hiccups stop. “It was an accident!” {name} calls up. “It was my sock! Please don’t be cross with the clouds!” The sun bends down to look, and he’s very big. The littlest cloud is shaking. It’s as pink as anything. And very slowly, the sun puts out one finger, and he touches it.',
  'And the light goes in. It goes right through the pink, and it comes out of the other side as gold. It jumps to the next cloud, and the next. Pink, and orange, and purple, and gold, all the way across, from one end of the sky to the other. Nobody says a word. Nobody in the whole Lumiverse has ever seen a thing like it. “Oh, MY,” says the sun.',
  'One by one, all over the valley, the doors open. People come out with their soup spoons still in their hands. They climb up on the walls. They sit on the roofs. The baker floats by in his bubble. “It’s even better from up here!” he shouts, with his mouth full of pie. Even the mayor has taken off her hat. “Could we,” she says, “have it again tomorrow?”',
  '“I’ll want this every night,” says the sun. “If it isn’t too much trouble.” Dream gets out her list. It’s wet, and it’s torn, and it’s got lemonade on it. She looks at it for a long time. She’s never put a mistake on a list before. Then she draws one small, red sock, right at the end. Ting! “There,” she says. “NOW it’s part of the plan.”',
  'So now, on Mondays, there are two tubs. Most of the clouds go in the plain one, and they come out white, and they rain proper rain on the beans. But the silliest ones run for the other tub. They get one red sock, and a handful of blueberries for the edges. {name} goes home in odd socks every week. “It’s for work,” says {name}.',
  'So the next time that the sky goes pink, go outside and have a look. It isn’t an accident. Well, it WAS. But it isn’t now. And if you can’t find one of your socks tomorrow, don’t worry too much. Just over the last bit of gold, high up in the Lumiverse, one more star blinks on. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: clouds get dirty. Of course they do. They sit on chimneys all day, and birds wipe their feet on them. So every Monday, the clouds come down to the top of the hill, and they get in line, and they have a wash. {name} is here to help. {name} has got one red sock on, and one foot with nothing on it at all. “Where’s your other sock?” asks a cloud. “It’ll turn up,” says {name}. That sock is going to be important.',
  'Dream the bunny is in charge, because Dream has a plan for everything. She’s got a silver bell, and a very long list. Ting! “First we wash them,” she says. “Then we rinse them. Then we clip them to the line, and when they’re dry, they float back up. I’ve done it a hundred times. Nothing can possibly go wrong.” You should never say that. Things can hear you.',
  'In go the clouds, and up come the bubbles. {name} scrubs their backs. The clouds squeak, because most of a cloud is ticklish. Then Dream takes the big wooden paddle, and she stirs. Swish, swosh, swish, swosh. Around go the clouds. Around goes the soap. And around goes something small, and red, that isn’t on the list.',
  '“And here’s the first one, as white as snow!” says Dream, and she pulls it out. It isn’t as white as snow. It’s PINK. It’s as pink as a strawberry milkshake. She pulls out another, and another. They’re all pink, every single one. Dream looks at the clouds. She looks at her list. She turns the list over, in case it says pink on the back. “Do we look different?” says a cloud. “No,” says {name}, a bit too fast.',
  'Dream feels around in the bottom of the tub, and she brings up a sock. It’s small, and it’s red. “THERE’S the trouble,” she says. “The color comes out of it in the water, and it gets into everything else. Now, WHO puts a red sock in with the clouds?” {name} has gone very red, too. “It could be anybody’s,” says {name}, and hides one bare foot behind the other leg. “It’s just your size,” says a cloud, who’s trying to help.',
  'Now, a white cloud is sensible, and a gray cloud is serious. But nobody had ever made a pink cloud before, so nobody knew. Pink clouds are SILLY. They start to giggle. They start to wobble. “We’re STRAWBERRY!” they shout. Then a big wind comes, and up they all go, with the clothespins still on them. “Come back!” shouts Dream. “You’re not DONE!”',
  'Down in the valley, the farmers are waiting for rain. “Rain!” shout the clouds. “We know that one!” But what comes down isn’t water. It’s pink lemonade. It rains on the beans. It rains on the clean washing. It rains on the mayor, who’s a goose, and who’s in the middle of a speech about hats. “I’m STICKY!” says the mayor. The clouds laugh so much that they rain harder. The children think that this is the best weather there’s ever been. The ants do, too.',
  '“I can fix this,” says Dream. “They just need more soap.” And she throws a whole box up into the sky. That’s a mistake. Now the clouds are still pink, but they’re foaming. It’s gone up their noses. “Ah, ah, CHOO!” Out come bubbles as big as cows. One comes down over the baker, bloop, and off he floats, still holding a pie. “I’m quite all right!” he calls. “Could somebody turn my oven off?”',
  '“Then we’ll use something blue,” says Dream. “Blue will cancel out the red.” She gets a blue scarf, and a blue hat, and nine pies’ worth of blueberries, and she throws the whole lot up. It doesn’t cancel anything. Now there are clouds with stripes. There are clouds with purple spots. There’s one that’s plaid. They’ve all got the hiccups. And Dream has got one purple ear.',
  'Dream sits down in the wet grass, and her ears go right down flat. “I must have missed something,” she says. “I should have checked the tub. I’m supposed to be the one with the plan. It’s all my fault.” And a big tear rolls down her nose. {name} feels something heavy. It starts at the bare foot, and it goes all the way up. It’s one thing when a secret’s only about a sock. It’s another thing when somebody’s crying about it.',
  '“It isn’t your fault,” says {name}. “It’s my sock. It must have come off in the tub, and then I was too embarrassed to say so. I’m sorry, Dream.” Dream looks at the sock, and she looks at the bare foot. She thinks about it for a while. “I’m still a bit cross,” she says. “But I’m much less sad.” And one ear comes up. It’s the purple one. “I KNEW it was just your size,” says the cloud.',
  'And now it’s getting late, and here comes the old sun, on his way down to bed. You need to know something about those days. Sunsets weren’t like they are now. They were gray. It was day, and then it was a bit gray, and then it was dark, and nobody ever went outside to look. The sun comes along in his old gray coat. He’s had it for a very long time. It’s got soup on it. And there are the clouds, all over his path, hiccupping.',
  '“What,” says the sun, “is all THIS?” Everybody goes quiet. Even the hiccups stop. “It was an accident!” {name} calls up. “It was my sock! Please don’t be cross with the clouds!” The sun bends down to look, and he’s very big. The littlest cloud is shaking. It’s as pink as anything. And very slowly, the sun puts out one finger, and he touches it.',
  'And the light goes in. It goes right through the pink, and it comes out of the other side as gold. It jumps to the next cloud, and the next. Pink, and orange, and purple, and gold, all the way across, from one end of the sky to the other. Nobody says a word. Nobody in the whole Lumiverse has ever seen a thing like it. “Oh, MY,” says the sun. And he takes off that old gray coat, and he drops it behind a hill, and he never puts it on again.',
  'One by one, all over the valley, the doors open. People come out with their soup spoons still in their hands. They climb up on the walls. They sit on the roofs. The baker floats by in his bubble. “It’s even better from up here!” he shouts, with his mouth full of pie. Even the mayor has taken off her hat. “Could we,” she says, “have it again tomorrow?” “I think that I said that first,” says somebody small, “but all right.”',
  '“I’ll want this every night,” says the sun. “If it isn’t too much trouble.” Dream gets out her list. It’s wet, and it’s torn, and it’s got lemonade on it. She looks at it for a long time. She’s never put a mistake on a list before. Then she draws one small, red sock, right at the end. Ting! “There,” she says. “NOW it’s part of the plan.”',
  'So now, on Mondays, there are two tubs. Most of the clouds go in the plain one, and they come out white, and they rain proper rain on the beans. But the silliest ones run for the other tub. They get one red sock, and a handful of blueberries for the edges. {name} goes home in odd socks every week. “It’s for work,” says {name}. Once a year, on the mayor’s birthday, they let it rain lemonade. She wears an old hat.',
  'So the next time that the sky goes pink, go outside and have a look. It isn’t an accident. Well, it WAS. But it isn’t now. And if you can’t find one of your socks tomorrow, don’t worry too much. It may have gone into show business. Just over the last bit of gold, high up in the Lumiverse, one more star blinks on. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: clouds get dirty. Of course they do. They sit on chimneys all day, and birds wipe their feet on them. So every Monday, the clouds come down to the top of the hill, and they get in line, and they have a wash. {name} is here to help. {name} has got one red sock on, and one foot with nothing on it at all. “Where’s your other sock?” asks a cloud. “It’ll turn up,” says {name}. That sock is going to be important.',
  'Dream the bunny is in charge, because Dream has a plan for everything. She’s got a silver bell, and a very long list. Ting! “First we wash them,” she says. “Then we rinse them. Then we clip them to the line, and when they’re dry, they float back up. I’ve done it a hundred times. Nothing can possibly go wrong.” You should never say that. Things can hear you.',
  'In go the clouds, and up come the bubbles. {name} scrubs their backs. The clouds squeak, because most of a cloud is ticklish. Then Dream takes the big wooden paddle, and she stirs. Swish, swosh, swish, swosh. Around go the clouds. Around goes the soap. And around goes something small, and red, that isn’t on the list. It goes around four times. Nobody notices it. It isn’t the sort of thing that says excuse me.',
  '“And here’s the first one, as white as snow!” says Dream, and she pulls it out. It isn’t as white as snow. It’s PINK. It’s as pink as a strawberry milkshake. She pulls out another, and another. They’re all pink, every single one. Dream looks at the clouds. She looks at her list. She turns the list over, in case it says pink on the back. “Do we look different?” says a cloud. “No,” says {name}, a bit too fast.',
  'Dream feels around in the bottom of the tub, and she brings up a sock. It’s small, and it’s red. “THERE’S the trouble,” she says. “The color comes out of it in the water, and it gets into everything else. Now, WHO puts a red sock in with the clouds?” {name} has gone very red, too. “It could be anybody’s,” says {name}, and hides one bare foot behind the other leg. “It’s just your size,” says a cloud, who’s trying to help.',
  'Now, a white cloud is sensible, and a gray cloud is serious. But nobody had ever made a pink cloud before, so nobody knew. Pink clouds are SILLY. They start to giggle. They start to wobble. “We’re STRAWBERRY!” they shout. Then a big wind comes, and up they all go, with the clothespins still on them. “Come back!” shouts Dream. “You’re not DONE!” She rings the bell. It’s never not worked before.',
  'Down in the valley, the farmers are waiting for rain. “Rain!” shout the clouds. “We know that one!” But what comes down isn’t water. It’s pink lemonade. It rains on the beans. It rains on the clean washing. It rains on the mayor, who’s a goose, and who’s in the middle of a speech about hats. “I’m STICKY!” says the mayor. The clouds laugh so much that they rain harder. The children think that this is the best weather there’s ever been. The ants do, too.',
  '“I can fix this,” says Dream. “They just need more soap.” And she throws a whole box up into the sky. That’s a mistake. Now the clouds are still pink, but they’re foaming. It’s gone up their noses. “Ah, ah, CHOO!” Out come bubbles as big as cows. One comes down over the baker, bloop, and off he floats, still holding a pie. “I’m quite all right!” he calls. “Could somebody turn my oven off?”',
  '“Then we’ll use something blue,” says Dream. “Blue will cancel out the red.” She gets a blue scarf, and a blue hat, and nine pies’ worth of blueberries, and she throws the whole lot up. It doesn’t cancel anything. Now there are clouds with stripes. There are clouds with purple spots. There’s one that’s plaid. They’ve all got the hiccups. And Dream has got one purple ear. “Don’t say anything,” says Dream. Nobody says anything. It’s quite hard.',
  'Dream sits down in the wet grass, and her ears go right down flat. “I must have missed something,” she says. “I should have checked the tub. I’m supposed to be the one with the plan. It’s all my fault.” And a big tear rolls down her nose. {name} feels something heavy. It starts at the bare foot, and it goes all the way up. It’s one thing when a secret’s only about a sock. It’s another thing when somebody’s crying about it.',
  '“It isn’t your fault,” says {name}. “It’s my sock. It must have come off in the tub, and then I was too embarrassed to say so. I’m sorry, Dream.” Dream looks at the sock, and she looks at the bare foot. She thinks about it for a while. “I’m still a bit cross,” she says. “But I’m much less sad.” And one ear comes up. It’s the purple one. “I KNEW it was just your size,” says the cloud.',
  'And now it’s getting late, and here comes the old sun, on his way down to bed. You need to know something about those days. Sunsets weren’t like they are now. They were gray. It was day, and then it was a bit gray, and then it was dark, and nobody ever went outside to look. The sun comes along in his old gray coat. He’s had it for a very long time. It’s got soup on it. And there are the clouds, all over his path, hiccupping.',
  '“What,” says the sun, “is all THIS?” Everybody goes quiet. Even the hiccups stop. “It was an accident!” {name} calls up. “It was my sock! Please don’t be cross with the clouds!” The sun bends down to look, and he’s very big. The littlest cloud is shaking. It’s as pink as anything. “I’m only strawberry,” it whispers. And very slowly, the sun puts out one finger, and he touches it.',
  'And the light goes in. It goes right through the pink, and it comes out of the other side as gold. It jumps to the next cloud, and the next. Pink, and orange, and purple, and gold, all the way across, from one end of the sky to the other. Nobody says a word. Nobody in the whole Lumiverse has ever seen a thing like it. “Oh, MY,” says the sun. And he takes off that old gray coat, and he drops it behind a hill, and he never puts it on again.',
  'One by one, all over the valley, the doors open. People come out with their soup spoons still in their hands. They climb up on the walls. They sit on the roofs. The baker floats by in his bubble. “It’s even better from up here!” he shouts, with his mouth full of pie. Even the mayor has taken off her hat. “Could we,” she says, “have it again tomorrow?” “I think that I said that first,” says somebody small, “but all right.”',
  '“I’ll want this every night,” says the sun. “If it isn’t too much trouble.” Dream gets out her list. It’s wet, and it’s torn, and it’s got lemonade on it. She looks at it for a long time. She’s never put a mistake on a list before. Then she draws one small, red sock, right at the end. Ting! “There,” she says. “NOW it’s part of the plan.” And she feels something in her loosen, like a shoelace that’s been too tight.',
  'So now, on Mondays, there are two tubs. Most of the clouds go in the plain one, and they come out white, and they rain proper rain on the beans. But the silliest ones run for the other tub. They get one red sock, and a handful of blueberries for the edges. {name} goes home in odd socks every week. “It’s for work,” says {name}. Once a year, on the mayor’s birthday, they let it rain lemonade. She wears an old hat.',
  'So the next time that the sky goes pink, go outside and have a look. It isn’t an accident. Well, it WAS. But it isn’t now. And if you can’t find one of your socks tomorrow, don’t worry too much. It may have gone into show business. Just over the last bit of gold, high up in the Lumiverse, one more star blinks on. Goodnight, {name}.',
];

export default {
  id: 'red-sock-in-with-the-clouds',
  title: 'Who Put a Red Sock in with the Clouds?',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Every Monday, the clouds come down to be washed. Dream the bunny has a list, a bell and a perfect plan. But somebody’s red sock has got into the tub, and now every cloud in the sky is pink, giggling, and raining lemonade on the mayor. Whose sock was it? {name} has only one sock on, and doesn’t want to talk about it.',
  lesson: 'Own up to your mistakes. Some of them turn out to be the start of something beautiful.',
  artStyle:
    'Cheerful cut-paper collage in layered painted papers with visible torn edges, breezy blues and soft whites that turn to pink, peach and gold. Dream is one small round snow-white bunny with two upright ears and a silver bell on a ribbon at her neck. The clouds are plump lamb-sized puffs with sleepy faces. The mayor is one round white goose with a gold sash. The child wears a red sock on one foot and nothing on the other from page 1. No letters or numbers anywhere; Dream’s list shows small drawings.',
  scenes: [
    'A bright windy hilltop laundry yard: a giant wooden tub full of suds, long clotheslines, and a flock of plump grubby clouds drifting down out of the sky and queuing by the tub; the child arriving with one red sock on and one bare foot.',
    'Dream the white bunny on an upturned bucket, ringing her silver bell, a long scroll of little drawings in one paw; clouds lined up like schoolchildren; the child saluting with a scrubbing brush.',
    'The child scrubbing a laughing cloud’s back in the giant tub, foam everywhere; Dream pouring soap; a small red sock-shaped flash of red just visible among the suds behind the child’s elbow, unnoticed.',
    'Dream hauling the first cloud out of the tub, and it’s bright PINK; her ears shot straight up, her mouth a tiny o; the child staring; more pink rising through the suds behind.',
    'Dream holding up a dripping small red sock with a wooden clothespin, very stern; the clouds leaning in to look; the child behind her hiding one bare foot behind the other leg, looking at the sky, cheeks red.',
    'The pink clouds, dry, slipping off the line and bobbing up into the blue sky, giggling, rolling over and tickling each other; Dream jumping to catch one by its corner; the clothespins flying.',
    'The village square under giggling pink clouds, pink lemonade raining down; the mayor goose under a broken umbrella, drenched and pink; children with mouths open and cups held out.',
    'Dream on top of the hill shooting a huge fountain of soap flakes at the pink clouds from a bellows; foam piling up in the sky like a second set of bubbles; the clouds sneezing big bubbles; the child ducking.',
    'Dream and the child at the tub throwing in armfuls of blue things (scarves, blueberries, a blue hat), and above, the clouds now in wild pink-and-purple stripes and spots, hiccupping lightning-shaped sparkles; Dream’s fur splashed purple.',
    'Dream sitting on the ground with her long list torn and soggy in her lap, ears drooping low, a tear on her cheek; the child watching her from behind the tub, looking down at one bare foot.',
    'The child standing in front of Dream holding out one bare foot next to the wet red sock, a perfect match; Dream looking up, surprised, wiping her nose with her purple ear.',
    'Evening coming: the sun as a tired old gentleman in a flat gray coat and gray hat with a small suitcase arriving at the edge of the sky, everything below him going gray; the silly clouds blocking his way and giggling.',
    'The child and Dream on the hilltop with hands and paws cupped to call up; the sun frowning down at the pink and purple clouds; one tiny pink cloud creeping up to his sleeve.',
    'The instant of glory: gold light bursting out from the sun’s fingertip through the pink and purple clouds, the whole sky blazing pink, peach, gold and violet for the first time; the child and Dream lit up, mouths open.',
    'Villagers coming out of every door and standing on roofs and walls, all faces turned up and golden; the mayor goose, still sticky, holding her hat to her chest; the baker in his bubble, floating past with his pie, crying happily.',
    'Dream ringing her bell on the bucket, both ears up, adding a small drawing of a red sock to her list with a crayon; the sun beaming and shaking the child’s hand with one enormous warm finger.',
    'Another Monday: a small separate tub marked with a picture of a sunset, a few volunteer clouds jumping in with a red sock, Dream and the child scrubbing; ordinary white clouds beside them being washed properly and raining proper rain on beans.',
    'The last pink and gold of a sunset over the hill, the child and Dream sitting side by side with their backs to us, the child’s two bare feet and one hanging red sock on the line; the first star lit above, brand new.',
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
      ask: 'The littlest cloud doesn’t like soap in its eyes. What should {name} do: sing to it, or cover its eyes?',
      options: [
        {
          icon: '🎵',
          label: 'Sing to it',
          line: '{name} sings a washing song, and the cloud hums the wrong tune, very happily.',
        },
        {
          icon: '🙈',
          label: 'Cover its eyes',
          line: '{name} covers the cloud’s eyes, and says “All done!” The cloud says it wasn’t scared anyway.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Telling the truth feels hard. How should {name} begin: with a deep breath, or with a hug?',
      options: [
        {
          icon: '🌬️',
          label: 'A deep breath',
          line: '{name} takes a deep breath, all the way down to that bare foot.',
        },
        {
          icon: '🤗',
          label: 'A hug',
          line: '{name} gives Dream a hug first. It makes the next bit easier.',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['oops-to-wow'],
} satisfies StarterStory;
