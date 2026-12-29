import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. The sounds are going to bed.',
  'Ah... ahh... ahhh...',
  'CHOO! Pop, pop, POP!',
  'The cow says DING-DONG!',
  'The baby says ROAR!',
  'The mayor says SQUEEEAK.',
  '“COME BACK!” But it comes out RIBBIT!',
  'The MOUSE says... KABOOM!',
  'It’s too loud for Hazel.',
  'Hazel listens. “That moo is SAD.”',
  'Hush. Can YOU be quiet, too?',
  '“This way,” whispers Hazel. “Moooo!”',
  'Home they go! ROAR! Giggle! Choo-choo!',
  'One jar is empty. Whose is it?',
  'It was in her EARMUFF!',
  'Shhhhh. Everybody sleeps.',
  'Goodnight, Hush. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. Sounds get tired. So every night, Hazel the owl puts them to bed, in jars. In goes the moo. In goes the bang. In goes the giggle. That’s why the night is so quiet.',
  'In the morning, Hazel lets the sounds out, one by one. It has to be slow. It has to be careful. {name} is helping. But a small feather comes down. It lands on {name}’s nose. Ah... ahh... “Oh, no,” whispers Hazel. “Oh, please don’t.”',
  '...CHOO! The shelf tips over. Pop! Pop! POP! Out come the corks, and out come the sounds, all at the same time! Moo-bang-ding-quack-WHEEE! They zoom up the stairs. Then it’s very, very quiet.',
  '{name} and Hazel run outside. There’s the cow. She opens her mouth. “DING-DONG!” says the cow. She looks very surprised. A man goes to his front door, and he pushes the bell. “MOOOO,” says the doorbell. Oh, dear.',
  'It’s all mixed up! The baby opens his mouth. “ROARRR!” Off goes Mommy’s hat! The big lion opens his mouth. “Tee-hee,” says the lion. He puts his paws over his face. And the dog says, “CHOO-CHOO!”',
  'The mayor’s a goose with a gold sash, and she’s giving a speech. “SQUEEEAK,” she says. “Creak, creak, SQUEEEAK.” She’s got the sound of a rusty gate! And the rusty gate says, “Ladies and gentlemen, thank you all for coming.”',
  '{name} has an idea. “I’ll call them back!” So {name} takes a big breath, and shouts, “RIBBIT!” Oh, no! {name}’s voice has gone, too! It’s in a frog. By the pond, the frog says, “COME BACK, SOUNDS!” He looks amazed.',
  'Now everybody shouts, to try to fix it. That makes it WORSE. The sounds get scared, and they jump again! The cow goes “waah.” The baby goes “honk.” And then a very small mouse opens her mouth. She’s got the THUNDER. KABOOOOM!',
  'It’s much too loud for Hazel. Her ears can hear a leaf fall. So this HURTS. She hides under a wheelbarrow. {name} gets in, too. {name} doesn’t say ribbit. {name} doesn’t say anything. They just sit, and they breathe.',
  'Now that it’s quiet, Hazel can hear something. She lifts up one earmuff. “Listen,” she whispers. “It’s the moo. It isn’t being naughty. It’s LOST. It wants its cow. But everybody’s so noisy that it can’t hear where she is.”',
  'Now nobody makes a sound. Not the lion. Not the baby. Not even YOU. Can you do it? Shhh. Hazel takes her earmuffs all the way off. It’s so quiet that you could hear a snail change its mind.',
  '“Moo,” whispers Hazel. “Your cow’s over here. By the daisies.” And very slowly, the moo comes out of the doorbell. It floats across the road. The cow opens her mouth, and in it goes. “MOOOO,” says the cow. She’s never said it so happily.',
  'One by one, they all go home. The roar goes back to the lion. The giggle goes back to the baby. The woof goes back to the dog. And {name} says, “Rib... ribb... HELLO! Oh, that’s better!” “I’ll miss being you,” says the frog. Then, “Ribbit.”',
  'That night, they put the sounds back to bed. But one little jar’s still empty. And nobody can fall asleep! The baby can’t. The cow can’t. “Oh, no,” whispers Hazel. “We’ve lost the HUSH.”',
  '{name} thinks. Where would a very soft sound hide, on a very loud day? “Hazel,” says {name}, “can I look in your earmuffs?” And there it is! It’s tiny, and it’s asleep, in the soft pink fluff. “Shhh,” it says.',
  'They carry the Hush to the door, and they let it go. It floats out over the roofs. Shhhhhh. The cow lies down. The baby shuts his eyes. The lights go out, one, and two, and three. Can you hear it?',
  'There’s one new jar on the shelf now. It’s {name}’s sneeze! It’s got TWO corks in it, just in case. And high up in the Lumiverse, a new star blinks on. It doesn’t make a sound. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: sounds need their sleep. They’ve been shouting all day. So every night, Hazel the owl goes around, and she collects them, and she puts each one to bed in a jar. In goes the moo. In goes the ding-dong. In goes the last giggle, and that one always wriggles. Then she puts in the corks. And that’s why the night’s so quiet.',
  'In the morning, Hazel lets them out again, one at a time, very slowly, and each one flies home. {name} has come to help. “The most important thing,” whispers Hazel, who whispers everything, “is that we don’t let them out all at ONCE.” Then a small, fluffy feather comes floating down. It lands on {name}’s nose. “Ah,” says {name}. “Ahh...”',
  '...CHOO! One shelf tips, and it hits the next shelf, and that one hits the next. Pop, go the corks. Pop, pop, POPPOPPOP! Out come all the sounds, all at once, bumping into each other, moo and bang and ding and WHEEE, and they go rushing up the stairs and out of the door. Then there isn’t a sound. “Bless you,” whispers Hazel.',
  '{name} and Hazel run outside. There’s the cow, looking the way that cows always look. She opens her mouth to say good morning. “DING-DONG!” says the cow. She shuts it again, fast. Across the road, the mailman pushes a doorbell. “MOOOOO,” says the doorbell. The mailman drops all his letters. “They’ve gone into the wrong PLACES,” whispers Hazel.',
  'It’s the same everywhere. In the village, a baby opens his mouth for a little cry. “ROARRRR!” His mother’s hat goes over a wall. Behind them, a lion takes a deep breath, and he shakes his great big mane. “Tee-hee,” says the lion. He goes and stands behind a tree.',
  'In the square, the mayor’s giving a speech. She’s a goose, with a gold sash, and she’s been practicing all week. “SQUEEEEAK,” she begins. “Creak. Creeeeak.” She’s got the sound of a rusty gate. And at the back of the square, the rusty gate swings open. “Ladies and gentlemen,” says the gate, “I’ll keep this short.” Everybody claps. They say that it’s the best speech in years.',
  '“I’ll call them!” says {name}. “They’ll hear me if I’m really LOUD.” {name} climbs up on a wall, and takes the biggest breath, and shouts. “RIBBIT!” Everybody stops. {name} tries again. “Ribbit. Ribbit RIBBIT!” And down by the pond, a small green frog says, in {name}’s voice, “COME BACK, SOUNDS! Oh, my goodness. Was that ME?”',
  'So everybody tries it. They all shout, as loud as they can, for their own sounds to come back. And it makes everything worse. The noise scares the sounds, and they jump, and now they’re even MORE mixed up. The cow says “waah.” And in the middle of the road, a very small mouse yawns. She’s got the thunder. KABOOOOOM! Everybody falls over.',
  'It’s much too loud for Hazel. She’s got the best ears in the world. So all this noise hurts, even through her earmuffs, and she crawls under a wheelbarrow, and shuts her eyes. {name} crawls in after her. There’s nothing to say, and there’s only ribbit to say it with. So {name} just sits there, nice and close. And it’s quiet.',
  'And in the quiet, Hazel lifts up one side of her earmuffs. She tips her head. “Oh,” she whispers. “Listen. Under all the noise. That’s the moo, inside the doorbell. It isn’t being naughty, {name}. It’s homesick. All the sounds are. They’re trying to find their way home, but everybody’s shouting so loudly that they can’t HEAR it.”',
  'The whole village stops. The lion stops. The train stops. If you’re reading this out loud, you could stop, too, just for a second. Shhh. There. Hazel stands up on the fountain, and she takes her earmuffs all the way off. It’s so quiet that you could hear a snail change its mind.',
  '“Moo,” whispers Hazel, “she’s this way. By the daisies. Can you hear her breathing?” And out of the doorbell, very slowly, comes the moo. The cow opens her mouth, as wide as a bucket. In it goes. “Mmmm,” says the cow. “MmmmMOOOOOOO!” And she’s so pleased that she says it eleven times.',
  'One at a time, Hazel sends them all home. “Roar, he’s the big one behind the tree. Giggle, you’re with the baby. Thunder, dear, let go of that mouse.” The mouse looks sorry to see it go. And something warm flies back into {name}’s mouth, and tickles all the way down. “Ribbit,” says {name}. “Rib... HELLO! It’s ME!” And the frog says, “It was very nice being you.” Then he says, “Ribbit.”',
  'That night, they put the sounds back into their jars. But at the end of the row, there’s one tiny jar, and it’s still empty. Upstairs, nobody can sleep. The baby’s awake. The cow’s awake. “Oh, no,” whispers Hazel. “It’s the Hush. It’s the softest sound of all. It’s the one that you hear just before you fall asleep. And we never found it.”',
  '{name} thinks hard. If you were the softest sound in the world, and it was the loudest day ever, where would you go? You’d go where Hazel goes. “Hazel,” says {name}, “may I look in your earmuffs?” And there, curled up in the pink fluff, no bigger than a snowflake, is the Hush. It’s fast asleep. It’s been there since the sneeze.',
  'They carry it to the door, very carefully, and Hazel blows. Out it goes, over the garden, and over the roofs, slow and silver. Shhhhhh. The cow folds up her legs. The baby shuts his eyes. One after another, the lights go out. If you listen, you can hear it now. It’s what’s left when I stop reading.',
  'And if you go down to Hazel’s cellar, you’ll see one new jar, on a shelf all by itself. It’s got {name}’s sneeze in it. And high up in the Lumiverse, one more star blinks on. It doesn’t make a sound. Hazel hears it anyway. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: sounds need their sleep. They’ve been shouting all day. So every night, Hazel the owl goes around, and she collects them, and she puts each one to bed in a jar. In goes the moo. In goes the ding-dong. In goes the last giggle, and that one always wriggles. Then she puts in the corks. And that’s why the night’s so quiet.',
  'In the morning, Hazel lets them out again, one at a time, very slowly, and each one flies home. {name} has come to help. “The most important thing,” whispers Hazel, who whispers everything, “is that we don’t let them out all at ONCE.” Then a small, fluffy feather comes floating down. It’s one of Hazel’s. It lands on {name}’s nose. “Ah,” says {name}. “Ahh...”',
  '...CHOO! One shelf tips, and it hits the next shelf, and that one hits the next. Pop, go the corks. Pop, pop, POPPOPPOP! Out come all the sounds, all at once, bumping into each other, moo and bang and ding and WHEEE, and they go rushing up the stairs and out of the door. Then there isn’t a sound. A last cork rolls across the floor. “Bless you,” whispers Hazel.',
  '{name} and Hazel run outside. There’s the cow, looking the way that cows always look. She opens her mouth to say good morning. “DING-DONG!” says the cow. She shuts it again, fast. Across the road, the mailman pushes a doorbell. “MOOOOO,” says the doorbell. The mailman drops all his letters. “They’ve gone into the wrong PLACES,” whispers Hazel.',
  'It’s the same everywhere. In the village, a baby opens his mouth for a little cry. “ROARRRR!” His mother’s hat goes over a wall. Behind them, a lion takes a deep breath, and he shakes his great big mane. “Tee-hee,” says the lion. He goes and stands behind a tree. The dog goes “choo-choo.” The train goes “woof.” Nobody will get on it.',
  'In the square, the mayor’s giving a speech. She’s a goose, with a gold sash, and she’s been practicing all week. “SQUEEEEAK,” she begins. “Creak. Creeeeak.” She’s got the sound of a rusty gate. And at the back of the square, the rusty gate swings open. “Ladies and gentlemen,” says the gate, “I’ll keep this short.” Everybody claps. They say that it’s the best speech in years.',
  '“I’ll call them!” says {name}. “They’ll hear me if I’m really LOUD.” {name} climbs up on a wall, and takes the biggest breath, and shouts. “RIBBIT!” Everybody stops. {name} tries again. “Ribbit. Ribbit RIBBIT!” And down by the pond, a small green frog says, in {name}’s voice, “COME BACK, SOUNDS! Oh, my goodness. Was that ME?”',
  'So everybody tries it. They all shout, as loud as they can, for their own sounds to come back. And it makes everything worse. The noise scares the sounds, and they jump, and now they’re even MORE mixed up. The cow says “waah.” The lion says “honk.” And in the middle of the road, a very small mouse yawns. She’s got the thunder. KABOOOOOM! Everybody falls over.',
  'It’s much too loud for Hazel. She’s got the best ears in the world. She can hear a leaf thinking about falling. So all this noise hurts, even through her earmuffs, and she crawls under a wheelbarrow, and shuts her eyes. {name} crawls in after her. There’s nothing to say, and there’s only ribbit to say it with. So {name} just sits there, nice and close. And it’s quiet.',
  'And in the quiet, Hazel lifts up one side of her earmuffs. She tips her head. “Oh,” she whispers. “Listen. Under all the noise. That’s the moo, inside the doorbell. It isn’t being naughty, {name}. It’s homesick. All the sounds are. They’re trying to find their way home, but everybody’s shouting so loudly that they can’t HEAR it.”',
  'The whole village stops. The lion stops. The train stops. The baby puts his whole fist in his mouth. If you’re reading this out loud, you could stop, too, just for a second. Shhh. There. Hazel stands up on the fountain, and she takes her earmuffs all the way off. It’s so quiet that you could hear a snail change its mind.',
  '“Moo,” whispers Hazel, “she’s this way. By the daisies. Can you hear her breathing?” And out of the doorbell, very slowly, comes the moo. It floats across the road, a bit wobbly. The cow opens her mouth, as wide as a bucket. In it goes. “Mmmm,” says the cow. “MmmmMOOOOOOO!” And she’s so pleased that she says it eleven times.',
  'One at a time, Hazel sends them all home. “Roar, he’s the big one behind the tree. Giggle, you’re with the baby. Thunder, dear, let go of that mouse.” The mouse looks sorry to see it go. And something warm flies back into {name}’s mouth, and tickles all the way down. “Ribbit,” says {name}. “Rib... HELLO! It’s ME!” And the frog says, “It was very nice being you.” Then he says, “Ribbit.”',
  'That night, they put the sounds back into their jars. But at the end of the row, there’s one tiny jar, and it’s still empty. Upstairs, nobody can sleep. The baby’s awake. The cow’s awake. The night feels scratchy, and wrong. “Oh, no,” whispers Hazel. “It’s the Hush. It’s the softest sound of all. It’s the one that you hear just before you fall asleep. And we never found it.”',
  '{name} thinks hard. If you were the softest sound in the world, and it was the loudest day ever, where would you go? You’d go where Hazel goes. “Hazel,” says {name}, “may I look in your earmuffs?” And there, curled up in the pink fluff, no bigger than a snowflake, is the Hush. It’s fast asleep. It’s been there since the sneeze.',
  'They carry it to the door, very carefully, and Hazel blows. Out it goes, over the garden, and over the roofs, slow and silver. Shhhhhh. The cow folds up her legs. The baby shuts his eyes. Even the gate stops talking. One after another, the lights go out. If you listen, you can hear it now. It’s what’s left when I stop reading.',
  'And if you go down to Hazel’s cellar, you’ll see one new jar, on a shelf all by itself. It’s got {name}’s sneeze in it. It’s got two corks, and a brick on top. And high up in the Lumiverse, one more star blinks on. It doesn’t make a sound. Hazel hears it anyway. “Bless you,” she whispers. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: sounds need their sleep. They’ve been shouting all day. So every night, Hazel the owl goes around, and she collects them, and she puts each one to bed in a jar. In goes the moo. In goes the ding-dong. In goes the last giggle, and that one always wriggles. Then she puts in the corks. And that’s why the night’s so quiet. Did you think that it just happened? Somebody has to do it. Somebody nearly always has to do it.',
  'In the morning, Hazel lets them out again, one at a time, very slowly, and each one flies home. {name} has come to help. “The most important thing,” whispers Hazel, who whispers everything, “is that we don’t let them out all at ONCE.” Then a small, fluffy feather comes floating down. It’s one of Hazel’s. It lands on {name}’s nose. “Ah,” says {name}. “Ahh...”',
  '...CHOO! One shelf tips, and it hits the next shelf, and that one hits the next. Pop, go the corks. Pop, pop, POPPOPPOP! Out come all the sounds, all at once, bumping into each other, moo and bang and ding and WHEEE, and they go rushing up the stairs and out of the door. Then there isn’t a sound. A last cork rolls across the floor. “Bless you,” whispers Hazel. Even in the middle of a disaster, Hazel has lovely manners.',
  '{name} and Hazel run outside. There’s the cow, looking the way that cows always look. She opens her mouth to say good morning. “DING-DONG!” says the cow. She shuts it again, fast. Across the road, the mailman pushes a doorbell. “MOOOOO,” says the doorbell. The mailman drops all his letters. “They’ve gone into the wrong PLACES,” whispers Hazel. Somebody opens the front door to see who’s there. “It’s for you,” says the mailman to the cow.',
  'It’s the same everywhere. In the village, a baby opens his mouth for a little cry. “ROARRRR!” His mother’s hat goes over a wall. Behind them, a lion takes a deep breath, and he shakes his great big mane. “Tee-hee,” says the lion. He goes and stands behind a tree. The dog goes “choo-choo.” The train goes “woof.” Nobody will get on it.',
  'In the square, the mayor’s giving a speech. She’s a goose, with a gold sash, and she’s been practicing all week. “SQUEEEEAK,” she begins. “Creak. Creeeeak.” She’s got the sound of a rusty gate. And at the back of the square, the rusty gate swings open. “Ladies and gentlemen,” says the gate, “I’ll keep this short.” Everybody claps. They say that it’s the best speech in years. The mayor gives the gate a look. The gate gives it back.',
  '“I’ll call them!” says {name}. “They’ll hear me if I’m really LOUD.” {name} climbs up on a wall, and takes the biggest breath, and shouts. “RIBBIT!” Everybody stops. {name} tries again. “Ribbit. Ribbit RIBBIT!” And down by the pond, a small green frog says, in {name}’s voice, “COME BACK, SOUNDS! Oh, my goodness. Was that ME?” It is hard to explain a thing like this when all that you can say is ribbit.',
  'So everybody tries it. They all shout, as loud as they can, for their own sounds to come back. And it makes everything worse. The noise scares the sounds, and they jump, and now they’re even MORE mixed up. The cow says “waah.” The lion says “honk.” And in the middle of the road, a very small mouse yawns. She’s got the thunder. KABOOOOOM! Everybody falls over.',
  'It’s much too loud for Hazel. She’s got the best ears in the world. She can hear a leaf thinking about falling. So all this noise hurts, even through her earmuffs, and she crawls under a wheelbarrow, and shuts her eyes. {name} crawls in after her. There’s nothing to say, and there’s only ribbit to say it with. So {name} just sits there, nice and close. And it’s quiet. Sometimes that’s the most useful thing that you can do for a friend. It doesn’t look like much.',
  'And in the quiet, Hazel lifts up one side of her earmuffs. She tips her head. “Oh,” she whispers. “Listen. Under all the noise. That’s the moo, inside the doorbell. It isn’t being naughty, {name}. It’s homesick. All the sounds are. They’re trying to find their way home, but everybody’s shouting so loudly that they can’t HEAR it.” {name} thinks about being lost in a store, and hearing a hundred voices, and none of them the right one. “Ribbit,” says {name} softly. Hazel knows what that means.',
  'The whole village stops. The lion stops. The train stops. The baby puts his whole fist in his mouth. If you’re reading this out loud, you could stop, too, just for a second. Shhh. There. Hazel stands up on the fountain, and she takes her earmuffs all the way off. She hardly ever does that outdoors. It’s a big thing to do, for an owl. It’s so quiet that you could hear a snail change its mind.',
  '“Moo,” whispers Hazel, “she’s this way. By the daisies. Can you hear her breathing?” And out of the doorbell, very slowly, comes the moo. It floats across the road, a bit wobbly. The cow opens her mouth, as wide as a bucket. In it goes. “Mmmm,” says the cow. “MmmmMOOOOOOO!” And she’s so pleased that she says it eleven times.',
  'One at a time, Hazel sends them all home. “Roar, he’s the big one behind the tree. Giggle, you’re with the baby. Thunder, dear, let go of that mouse.” The mouse looks sorry to see it go. And something warm flies back into {name}’s mouth, and tickles all the way down. “Ribbit,” says {name}. “Rib... HELLO! It’s ME!” And the frog says, “It was very nice being you.” Then he says, “Ribbit.” The mayor gets her honk back. The gate is asked to keep its remarks to itself.',
  'That night, they put the sounds back into their jars. But at the end of the row, there’s one tiny jar, and it’s still empty. Upstairs, nobody can sleep. The baby’s awake. The cow’s awake. The night feels scratchy, and wrong. “Oh, no,” whispers Hazel. “It’s the Hush. It’s the softest sound of all. It’s the one that you hear just before you fall asleep. And we never found it.” You’d think that nobody would miss a sound like that. It’s always the quiet ones that you miss.',
  '{name} thinks hard. If you were the softest sound in the world, and it was the loudest day ever, where would you go? You’d go where Hazel goes. “Hazel,” says {name}, “may I look in your earmuffs?” And there, curled up in the pink fluff, no bigger than a snowflake, is the Hush. It’s fast asleep. It’s been there since the sneeze.',
  'They carry it to the door, very carefully, and Hazel blows. Out it goes, over the garden, and over the roofs, slow and silver. Shhhhhh. The cow folds up her legs. The baby shuts his eyes. Even the gate stops talking. One after another, the lights go out. If you listen, you can hear it now. It’s what’s left when I stop reading. Try it. I’ll wait.',
  'And if you go down to Hazel’s cellar, you’ll see one new jar, on a shelf all by itself. It’s got {name}’s sneeze in it. It’s got two corks, and a brick on top. And high up in the Lumiverse, one more star blinks on. It doesn’t make a sound. Hazel hears it anyway. “Bless you,” she whispers. Nobody knows if she’s talking to the star. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: sounds need their sleep. They’ve been shouting all day. So every night, Hazel the owl goes around, and she collects them, and she puts each one to bed in a jar. In goes the moo. In goes the ding-dong. In goes the last giggle, and that one always wriggles. Then she puts in the corks. And that’s why the night’s so quiet. Did you think that it just happened? Somebody has to do it. Somebody nearly always has to do it.',
  'In the morning, Hazel lets them out again, one at a time, very slowly, and each one flies home. {name} has come to help. “The most important thing,” whispers Hazel, who whispers everything, “is that we don’t let them out all at ONCE.” Then a small, fluffy feather comes floating down. It’s one of Hazel’s. It lands on {name}’s nose. “Ah,” says {name}. “Ahh...” “Think about something else,” whispers Hazel. {name} thinks about pepper. That’s no help at all.',
  '...CHOO! One shelf tips, and it hits the next shelf, and that one hits the next. Pop, go the corks. Pop, pop, POPPOPPOP! Out come all the sounds, all at once, bumping into each other, moo and bang and ding and WHEEE, and they go rushing up the stairs and out of the door. Then there isn’t a sound. A last cork rolls across the floor. “Bless you,” whispers Hazel. Even in the middle of a disaster, Hazel has lovely manners.',
  '{name} and Hazel run outside. There’s the cow, looking the way that cows always look. She opens her mouth to say good morning. “DING-DONG!” says the cow. She shuts it again, fast. Across the road, the mailman pushes a doorbell. “MOOOOO,” says the doorbell. The mailman drops all his letters. “They’ve gone into the wrong PLACES,” whispers Hazel. Somebody opens the front door to see who’s there. “It’s for you,” says the mailman to the cow.',
  'It’s the same everywhere. In the village, a baby opens his mouth for a little cry. “ROARRRR!” His mother’s hat goes over a wall. Behind them, a lion takes a deep breath, and he shakes his great big mane. “Tee-hee,” says the lion. He goes and stands behind a tree. The dog goes “choo-choo.” The train goes “woof.” Nobody will get on it. The baby’s having the best day of his life. He does it again.',
  'In the square, the mayor’s giving a speech. She’s a goose, with a gold sash, and she’s been practicing all week. “SQUEEEEAK,” she begins. “Creak. Creeeeak.” She’s got the sound of a rusty gate. And at the back of the square, the rusty gate swings open. “Ladies and gentlemen,” says the gate, “I’ll keep this short.” Everybody claps. They say that it’s the best speech in years. The mayor gives the gate a look. The gate gives it back.',
  '“I’ll call them!” says {name}. “They’ll hear me if I’m really LOUD.” {name} climbs up on a wall, and takes the biggest breath, and shouts. “RIBBIT!” Everybody stops. {name} tries again. “Ribbit. Ribbit RIBBIT!” And down by the pond, a small green frog says, in {name}’s voice, “COME BACK, SOUNDS! Oh, my goodness. Was that ME?” It is hard to explain a thing like this when all that you can say is ribbit.',
  'So everybody tries it. They all shout, as loud as they can, for their own sounds to come back. And it makes everything worse. The noise scares the sounds, and they jump, and now they’re even MORE mixed up. The cow says “waah.” The lion says “honk.” And in the middle of the road, a very small mouse yawns. She’s got the thunder. KABOOOOOM! Everybody falls over. The mouse looks around, to see who did that. Then she starts to smile.',
  'It’s much too loud for Hazel. She’s got the best ears in the world. She can hear a leaf thinking about falling. So all this noise hurts, even through her earmuffs, and she crawls under a wheelbarrow, and shuts her eyes. {name} crawls in after her. There’s nothing to say, and there’s only ribbit to say it with. So {name} just sits there, nice and close. And it’s quiet. Sometimes that’s the most useful thing that you can do for a friend. It doesn’t look like much.',
  'And in the quiet, Hazel lifts up one side of her earmuffs. She tips her head. “Oh,” she whispers. “Listen. Under all the noise. That’s the moo, inside the doorbell. It isn’t being naughty, {name}. It’s homesick. All the sounds are. They’re trying to find their way home, but everybody’s shouting so loudly that they can’t HEAR it.” {name} thinks about being lost in a store, and hearing a hundred voices, and none of them the right one. “Ribbit,” says {name} softly. Hazel knows what that means.',
  'The whole village stops. The lion stops. The train stops. The baby puts his whole fist in his mouth. If you’re reading this out loud, you could stop, too, just for a second. Shhh. There. Hazel stands up on the fountain, and she takes her earmuffs all the way off. She hardly ever does that outdoors. It’s a big thing to do, for an owl. It’s so quiet that you could hear a snail change its mind.',
  '“Moo,” whispers Hazel, “she’s this way. By the daisies. Can you hear her breathing?” And out of the doorbell, very slowly, comes the moo. It floats across the road, a bit wobbly. The cow opens her mouth, as wide as a bucket. In it goes. “Mmmm,” says the cow. “MmmmMOOOOOOO!” And she’s so pleased that she says it eleven times. You wouldn’t think that a cow could cry with happiness. But this one had been a doorbell since breakfast.',
  'One at a time, Hazel sends them all home. “Roar, he’s the big one behind the tree. Giggle, you’re with the baby. Thunder, dear, let go of that mouse.” The mouse looks sorry to see it go. And something warm flies back into {name}’s mouth, and tickles all the way down. “Ribbit,” says {name}. “Rib... HELLO! It’s ME!” And the frog says, “It was very nice being you.” Then he says, “Ribbit.” The mayor gets her honk back. The gate is asked to keep its remarks to itself.',
  'That night, they put the sounds back into their jars. But at the end of the row, there’s one tiny jar, and it’s still empty. Upstairs, nobody can sleep. The baby’s awake. The cow’s awake. The night feels scratchy, and wrong. “Oh, no,” whispers Hazel. “It’s the Hush. It’s the softest sound of all. It’s the one that you hear just before you fall asleep. And we never found it.” You’d think that nobody would miss a sound like that. It’s always the quiet ones that you miss.',
  '{name} thinks hard. If you were the softest sound in the world, and it was the loudest day ever, where would you go? You’d go where Hazel goes. “Hazel,” says {name}, “may I look in your earmuffs?” And there, curled up in the pink fluff, no bigger than a snowflake, is the Hush. It’s fast asleep. It’s been there since the sneeze. “I thought that my left ear was unusually peaceful,” whispers Hazel.',
  'They carry it to the door, very carefully, and Hazel blows. Out it goes, over the garden, and over the roofs, slow and silver. Shhhhhh. The cow folds up her legs. The baby shuts his eyes. Even the gate stops talking. One after another, the lights go out. If you listen, you can hear it now. It’s what’s left when I stop reading. Try it. I’ll wait.',
  'And if you go down to Hazel’s cellar, you’ll see one new jar, on a shelf all by itself. It’s got {name}’s sneeze in it. It’s got two corks, and a brick on top. Now and then, it rattles. And high up in the Lumiverse, one more star blinks on. It doesn’t make a sound. Hazel hears it anyway. “Bless you,” she whispers. Nobody knows if she’s talking to the star. Goodnight, {name}.',
];

export default {
  id: 'who-let-the-sounds-out',
  title: 'Who Let the Sounds Out?',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Every night, Hazel the owl puts all the sounds to bed in jars. That’s why nighttime is so quiet. But this morning, {name} sneezes, the shelf falls down, and every sound jumps into the wrong place. Now the cow says ding-dong, the baby roars, and the mayor can only quack. Well, she always did that. But now she squeaks, too.',
  lesson: 'Shouting louder doesn’t fix a mix-up. Get quiet, and really listen.',
  artStyle:
    'Bold comic-book ink with dots and bright flat color; sounds are drawn as small glowing shapes that leap about (a round golden bubble for a moo, a jagged orange spark for a roar), never as words. Hazel is one small brown owl with fluffy pink earmuffs and very big eyes. The jars are clear glass with cork lids, each with a tiny glow inside. The cow is one black-and-white cow with a daisy. No letters or numbers anywhere.',
  scenes: [
    'A round cellar under a tree at dusk lined floor to ceiling with softly glowing jars; Hazel the owl on a ladder in pink earmuffs gently corking a jar with a golden bubble asleep inside; the child holding a lamp.',
    'Early morning in the cellar: the child, sleepy, with a feather floating down onto the child’s nose, face screwed up at the start of an enormous sneeze; Hazel turning on her ladder in alarm, wings out.',
    'CHAOS: shelves toppling, a hundred jars tipping, corks flying, glowing colored shapes bursting out in every direction like fireworks and rushing up the stairs; the child mid-sneeze; Hazel under a falling cork.',
    'A sunny farmyard: the black-and-white cow with a daisy opening her mouth and a golden bell-shaped spark coming out, looking astonished; behind her a farmhouse door with a round moo bubble coming out of its doorbell; the child and Hazel staring.',
    'The village street in chaos: a baby in a stroller with an orange jagged roar blasting out, blowing his mother’s hat off; a big lion behind them opening his mouth for a tiny pink giggle shape, paws over his mouth in shame; a dog with a train-whistle puff.',
    'The mayor goose on a small stage with a sash, speaking grandly, squeaky-door shapes coming out; the audience of villagers trying to keep straight faces; beside her a rusty gate with important speech bubbles as golden scrolls.',
    'The child standing on a wall, hands cupped, face red with shouting, but out of the mouth comes a small green frog shape hopping; Hazel, wings on her earmuffs, wincing; more and more people shouting wrong sounds.',
    'The whole street shouting at once, a thunderstorm of colored sound shapes crashing into each other above, windows rattling, a tiny mouse in the middle opening its mouth and an enormous purple-black thundercloud coming out; everybody falling over.',
    'Under a big upside-down wheelbarrow, dim and cozy: Hazel curled with wings pressed over her earmuffs, eyes shut tight; the child crawling in beside her and sitting quietly, not talking; bright noise shapes only outside.',
    'Hazel slowly lifting one earmuff, head tilted, eyes opening wide; a small faint golden bubble (the moo) hovering at the wheelbarrow’s edge, drooping and trembling; the child watching her face.',
    'The whole village square frozen still and silent in lovely morning light: lion, baby, mayor, dog, cow all with fingers, paws or wings on their lips; Hazel standing on the fountain, eyes closed, both earmuffs around her neck.',
    'Hazel with one wing outstretched pointing the way, the golden moo bubble drifting slowly from the doorbell across the street toward the cow, who’s leaning forward, eyes shining, mouth open.',
    'A gentle stream of glowing shapes crossing the square to their owners: roar into the lion, giggle into the baby, train whistle to the train, a little green ribbit to the frog and a warm yellow voice shape to the child; Hazel conducting with both wings.',
    'Evening in the cellar: neat rows of glowing jars again, and one single empty jar, the smallest, on a velvet cushion, its cork beside it; Hazel looking at it with alarm; the child counting on fingers; children and animals wide awake at the window.',
    'Tender close-up: the child gently lifting one of Hazel’s pink earmuffs, and inside, curled asleep in the fluff, a tiny pearly glow like a sleeping snowflake; Hazel’s eyes enormous and soft.',
    'Hazel and the child at the cellar door letting the Hush drift out over the moonlit village like a slow silver ripple; lights going out one by one, the cow lying down, the baby asleep in the window.',
    'On the roof of the tree house: Hazel with her earmuffs around her neck, leaning on the child, one jar beside them holding a glowing orange jagged sneeze shape, asleep; a new star lit above.',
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
      ask: 'The cow is upset. What should {name} do to cheer her up: pat her nose, or say ding-dong back?',
      options: [
        {
          icon: '🐄',
          label: 'Pat her nose',
          line: '{name} pats her soft nose. “Dong,” says the cow, very quietly, and leans on {name}.',
        },
        {
          icon: '🔔',
          label: 'Say it back',
          line: '“DING-DONG!” says {name}. The cow thinks about it. It’s nice to have company.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'They have to make the whole village quiet, with no talking. How should {name} do it: a finger on the lips, or a funny sleepy face?',
      options: [
        {
          icon: '🤫',
          label: 'A finger on the lips',
          line: '{name} puts one finger up. One by one, all down the street, the fingers go up.',
        },
        {
          icon: '😴',
          label: 'A sleepy face',
          line: '{name} pretends to be fast asleep, standing up. It’s catching. Soon they’re all doing it.',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['talks-to-reader', 'shout-along'],
} satisfies StarterStory;
