import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ring, ring! {name} picks up. Hello?',
  'A rainbow at four! Uh-oh.',
  'A zebra! Stripes! Hmm.',
  'A traffic light! STOP!',
  'Pink! ONLY pink!',
  'Soup for Rainbow.',
  'Poor Rainbow! Achoo!',
  '“What if they’re SAD?”',
  'Seven colors... Everybody!',
  '“Rainbow is sick! Help!”',
  'Red! Orange! Yellow! Run!',
  'Up the hill! Left! No, LEFT!',
  'Four o’clock! WOW!',
  '“For ME?” Yes! For you!',
  'Sleep, Rainbow. Shhh.',
  'She’s BACK! Ring, ring... Uh-oh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'RING! RING! {name} is helping at the Weather Office, up in the clouds. Lumi’s there, too. The phone rings. “Hello?” says {name}. “It’s Rainbow,” says a tiny voice. “I’b dot very well.”',
  '{name} looks at the list on the wall. RAIN, it says. Then SUN. Then RAINBOW, FOUR O’CLOCK. “Four o’clock TODAY?” says Lumi. It’s one o’clock now. The town is waiting. They’ll have to find somebody else!',
  'First comes a zebra. “I’ve got stripes,” says the zebra. “What color are they?” asks {name}. “Black,” says the zebra. “And white. And black. And white.” He bends over. It isn’t quite right. “Next!” says Lumi.',
  'Next comes a traffic light. “I do red,” it says. “I do yellow. I do green.” “And blue?” asks {name}. “No,” says the traffic light. “And they come one at a time. Now STOP!” Everybody stops. They have to wait for ages.',
  'Next comes a flamingo. She’s brought her own light. “I’m PINK,” she says. “Can you do anything else?” asks {name}. “Why would I?” says the flamingo. She sits down, and won’t go home. It’s three o’clock!',
  '“We need to ask Rainbow what to do,” says {name}. So they get on a cloud, and take her some soup. There are tissues all up the path. There’s a red one, and a blue one, and a green one. Achoo!',
  'Rainbow is in bed. She’s so long that she comes out of the other end. She’s gone pale all over. “I’ll get up,” she says. “I’ve got to. They’re waiting.” She sits up, and falls down again. Flop.',
  '“You can’t come today,” says {name}. “You’re sick.” A tear rolls down Rainbow’s nose. It’s indigo. “But I come after the rain,” she says. “That’s what I’m FOR. If I don’t come, they’ll be sad. They’ll be cross with me.”',
  '{name} looks at the tissues. Red. Orange. Yellow. Green. Blue. Indigo. Violet. There isn’t anybody who’s got them all. “But EVERYBODY has got one,” says {name}. “Lumi! Where’s the loudspeaker?”',
  'They fly down over the town. “HELLO!” shouts {name}. “Rainbow’s got a cold. She can’t come today.” “Ohhh,” says the town. “So she needs some help,” says {name}. “Have you got anything RED?”',
  'Doors open, all over town! Out come red umbrellas, and orange blankets, and yellow raincoats. Out come green hats, and blue sheets, and violet socks. Even the zebra comes, and he’s holding a grape.',
  'They all run up the hill. “Reds at the back!” shouts {name}. “Violets at the front!” But the line’s all wiggly. It looks like a snake. Then the zebra bends over. “Like THIS,” he says. It’s a very good arch!',
  'BONG! It’s four o’clock. The rain stops, and the sun comes out. And there, on the hill, is a RAINBOW! It’s made of umbrellas, and blankets, and hats, and socks. It’s a bit wonky. It waves.',
  '{name} takes Rainbow to the window. She looks down. The whole hill is waving. GET WELL SOON! they shout. “Is that... for ME?” says Rainbow. She’s never seen a rainbow before. She’s only ever BEEN one.',
  'So Rainbow sleeps. She sleeps all of Wednesday. She sleeps all of Thursday. People leave soup on the step. {name} and Lumi turn the clock around, so that she can’t see it. Slowly, slowly, her colors come back.',
  'On Saturday, it rains. Then out comes the sun, and there she is! She’s the biggest, brightest rainbow ever. And the town waves back. “What a good week,” says {name}. RING! RING! Lumi picks up the phone. “It’s the Sun,” says Lumi. “He’s lost his voice.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'RING! RING! {name} and Lumi are helping out at the Weather Office, up in the clouds. It’s only for the day. {name} picks up the phone. “Hello? Weather!” “It’s Raidbow,” says a tiny, stuffy voice. “I’b dot cubbing id today.”',
  '{name} looks at the list on the wall. TODAY, it says. RAIN. THEN SUN. THEN RAINBOW, FOUR O’CLOCK. Down below, there’s a whole town, in the rain, looking up. “They’re expecting one,” says Lumi. It’s one o’clock already. “Then we’ll have to find somebody else to do it,” says {name}.',
  'First in line is a zebra. “I’ve already got the stripes,” he says. “What colors do you do?” asks {name}. “Black,” says the zebra. “And white. And black. And then I do a bit more white.” He bends himself into an arch. It’s a good arch. But it’s not a rainbow. “We’ll let you know,” says Lumi.',
  'Next, there’s a traffic light. “Red, yellow, green,” it says. “Three. I’ve got nearly half of them.” “Could you do all three at once?” asks {name}. The traffic light is shocked. “There’d be ACCIDENTS,” it says. Then it turns red, and nobody can move for quite some time.',
  'Next, there’s a flamingo, and she’s brought her own spotlight. “I’m PINK,” she says. “There isn’t any pink in a rainbow,” says {name}. “Then I’m just in time,” says the flamingo. She does a twirl. She does another one. She won’t get off the stage. And now it’s three o’clock!',
  '“Nobody can do it,” says Lumi. “Then we’ll have to ask Rainbow how SHE does it,” says {name}. So they take the small cloud, and a big pot of soup. All up the path to her house, there are tissues: a red one, a blue one, a violet one. ACHOO, goes the house.',
  'Rainbow is in bed. She’s so long that her feet are in the kitchen. All of her colors have gone pale, like old socks. “I’m getting up,” she says. “It’s nearly four. They’re all waiting for me.” She lifts up one end. Then she lifts up the other end, and the first one goes down. Flop.',
  '“You’re sick,” says {name}. “You can’t come today, and that’s okay.” A big, indigo tear rolls down Rainbow’s nose. “But I ALWAYS come after the rain,” she says. “It’s what I’m for. If I don’t turn up, everybody will be sad, and it’ll be all my fault.”',
  '{name} picks up the tissues, and holds them in a row. Red, orange, yellow, green, blue, indigo, violet. Nobody in the line had all seven. That was the trouble. “But everybody’s got ONE,” says {name}, very slowly. “Lumi! Have we got something loud?”',
  'They fly down low, over the town. “HELLO, EVERYBODY!” shouts {name}. “Rainbow’s in bed, with a cold. She can’t come today.” “Ohhh,” says the town. It’s a sad noise. But nobody’s cross. “Is she all right?” shouts a man in a hat. “She needs some help!” shouts {name}. “Has anybody got something RED?”',
  'Doors bang open, all over town. Out come the red umbrellas, and the orange blankets, and the yellow raincoats. Out come green hats, and blue sheets, and indigo jeans, and somebody’s violet underpants. The traffic light comes. The flamingo comes. “I suppose that I could stand NEAR the red,” she says.',
  'They all climb the round hill, behind the town. “Reds on the outside!” shouts {name}. “Violets in the middle!” But the rows are all wobbly. It looks like a plate of spaghetti. Then the zebra steps out in front, and he bends. It’s a perfect arch. “Copy ME,” says the zebra.',
  'BONG! It’s four o’clock. The rain stops, right on time. Out comes the sun. And there, all over the hill, is a RAINBOW. It’s made of umbrellas, and raincoats, and laundry, and people. It’s a bit wonky at one end. One bit of it is eating a sandwich. It’s enormous.',
  '{name} helps Rainbow to the window, blankets and all. She looks down at the hill. It waves at her. “GET WELL SOON!” shouts the rainbow. Rainbow puts her hands over her mouth. “Is that what I look like?” she says. She’s never seen a rainbow before. She’s only ever been one.',
  'So Rainbow goes back to bed, and she stays there. She sleeps through Wednesday, and Thursday, and most of Friday. Forty-one jars of soup turn up on the step. {name} turns her clock to the wall. And slowly, her colors come back, one by one. Violet is last. It’s always slow in the mornings.',
  'On Saturday, it rains. Then the sun comes out, and there she is, right over the town, brighter than she’s been for years. Down on the hill, they all hold up their umbrellas, just to say hello. “That’s that, then,” says {name}. RING! RING! Lumi picks up the phone, and listens. “It’s the Moon,” says Lumi. “She’d like to know what a day off is.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'RING! RING! {name} and Lumi are looking after the Weather Office, up in the clouds. It’s only for one day, and nothing ever happens on a Tuesday. {name} picks up the phone. “Hello? Weather!” “It’s Raidbow,” says a tiny, stuffy voice. “I’b dot cubbing id today. I’ve got a code id by dose.”',
  '{name} looks at the list on the wall. TODAY, it says. RAIN ALL MORNING. THEN SUN. THEN RAINBOW, FOUR O’CLOCK, DON’T BE LATE. Down below, there’s a whole town, in the rain, looking up. It’s been a gray sort of week. “They’re expecting one,” says Lumi. It’s one o’clock already. “Then we’ll have to find somebody else to do it,” says {name}, and writes out a sign.',
  'First in line is a zebra. “I think that you’ll find I’ve already got the stripes,” he says. “And what colors do you do?” asks {name}. “Black,” says the zebra. “White. Black. White. Then it gets exciting. Black.” He bends himself into an arch, and holds it, and shakes a bit. It’s a very good arch. But it’s not a rainbow. “We’ll let you know,” says Lumi.',
  'Next, there’s a traffic light, in a very clean pole. “Red, yellow, green,” it says. “That’s three. I’ve got nearly half of the job done already.” “Could you do them all at the same time?” asks {name}. The traffic light is deeply shocked. “At the same TIME?” it says. “There’d be ACCIDENTS.” Then it turns red, and nobody can leave the room.',
  'Next, there’s a flamingo, and she’s brought her own spotlight. “I’m PINK,” she says. {name} looks at the list. “There isn’t any pink in a rainbow,” says {name}. “Then I’ve come just in time,” says the flamingo. She does a twirl. She does a longer one. She thinks that the sky could be moved back a bit. And now it’s three o’clock!',
  '“Nobody can do it,” says Lumi. “Then we’ll have to go and ask Rainbow how SHE does it,” says {name}. So they take the small cloud, and a big pot of soup, with a lid. You can tell which house is hers. All up the path, there are used tissues: a red one, a blue one, a violet one. ACHOO! goes the house, and its windows turn yellow.',
  'Rainbow is in bed, and she’s so long that her other end is in the kitchen. All of her colors have gone pale, like old socks. “I’m getting up,” she says. “It’s nearly four. They’re all waiting for me.” She lifts up one end. Then she lifts up the other end, and the first one goes down. Flop. “You’re not going anywhere,” says {name}, and tucks her in. It takes nine blankets.',
  '“You’re sick,” says {name}. “You can’t come today, and that’s okay.” “It ISN’T,” says Rainbow. A big, indigo tear rolls down her nose. “I always come after the rain. It’s what I’m FOR. I’m the one who cheers them up. If I don’t turn up, they’ll all be sad, and it’ll be my fault.” She blows her nose. “Who cheers YOU up?” asks {name}. Rainbow stops blowing.',
  'It’s a quarter to four. {name} picks up the tissues, by the corners, and holds them in a row. Red, orange, yellow, green, blue, indigo, violet. They’d been looking for one somebody who could do it all. That was the trouble. There isn’t one. There’s only Rainbow. “But everybody’s got a BIT of it,” says {name}, very slowly. “Lumi! Have we got something loud?”',
  'They fly down low, over the wet, gray town. HONK! goes the foghorn. “HELLO, EVERYBODY!” shouts {name}. “Rainbow’s in bed, with a cold. She can’t come today.” “Ohhh,” says the town. It’s a sad sort of noise. But nobody’s cross. Nobody’s even a bit cross. “Is she all right?” shouts a man in a hat. “Has she got soup?” shouts somebody else. “She needs some help!” shouts {name}. “Has anybody got something RED?”',
  'Doors bang open, all over town. Out come the red umbrellas, and the orange blankets, and the yellow raincoats. Out come green hats, and blue sheets, and indigo jeans, and one very large pair of violet underpants. “They were a present,” says the man in the hat. The traffic light comes, to keep everybody in line. The flamingo comes. “I suppose that I could stand NEAR the red,” she says.',
  'They all climb the big round hill, behind the town. “Reds on the outside!” shouts {name}, from the cloud. “Violets in the middle! No, your OTHER left!” But the rows go wobbly. From up here, it looks like a plate of spaghetti. Then the zebra steps out in front, and he bends himself over. It’s a perfect arch. “Copy ME,” he says. And row by row, they do.',
  'BONG! It’s four o’clock. The rain stops, right on time, and out comes the sun. And there, all over the hill, is a RAINBOW. It’s made of umbrellas, and raincoats, and laundry, and people. It’s a bit wonky at one end, and part of the green is eating a sandwich. But it’s enormous. {name} has never seen one that giggled before.',
  '{name} helps Rainbow to the window, with all nine blankets. She looks down at the hill, and the hill waves back. “GET WELL SOON!” shouts the rainbow. She doesn’t say anything for a moment. “Is that what I look like?” she says. She’s never seen a rainbow before. She’s only ever BEEN one. “Yes,” says {name}. “That’s what it’s like, when you come.” “Oh,” says Rainbow. “It’s NICE.”',
  'So Rainbow goes back to bed, and this time, she stays there. She sleeps through Wednesday, and Thursday, and most of Friday. Forty-one jars of soup turn up on the step, with labels. {name} turns her clock around to face the wall. It rains, down below, and then it stops, and everybody manages. And slowly, her colors come back, one by one. Violet is last. It’s never been good at mornings.',
  'On Saturday, it rains. Then the sun comes out, and there she is, right over the town, brighter than she’s been for years. Down on the hill, a small, wonky rainbow is waving back at her. It’s got quite good at it. “That’s that, then,” says {name}, and puts both feet up on the desk. RING! RING! Lumi picks up the phone, and listens for a bit. “It’s the Moon,” says Lumi. “She’d like to know what a day off is.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'RING! RING! {name} and Lumi are looking after the Weather Office, up in the clouds. It’s only for one day, and nothing ever happens on a Tuesday. {name} picks up the phone. “Hello? Weather!” “It’s Raidbow,” says a tiny, stuffy voice. “I’b dot cubbing id today. I’ve got a code id by dose. By orange has gone all drippy.” There’s a sneeze, and the phone turns green.',
  '{name} looks at the list on the wall. TODAY, it says. RAIN ALL MORNING. THEN SUN. THEN RAINBOW, FOUR O’CLOCK, DON’T BE LATE. Down below, there’s a whole town, in the rain, looking up. It’s been a gray sort of week, and they’ve been promised. “They’re expecting one,” says Lumi. It’s one o’clock already. “Then we’ll have to find somebody else to do it,” says {name}, and writes out a sign. WANTED, it says. ONE RAINBOW. MUST BE BENDY.',
  'First in line is a zebra. “I think that you’ll find I’ve already got the stripes,” he says. “And what colors do you do?” asks {name}. “Black,” says the zebra. “White. Black. White. Then it gets exciting. Black.” He bends himself into an arch, and holds it, and shakes a bit. It’s a very good arch. But it’s not a rainbow. It’s a crosswalk. “Thank you,” says Lumi, writing something down. “We’ll let you know.”',
  'Next, there’s a traffic light, with a very straight back. “Red, yellow, green,” it says. “That’s three. I’ve got nearly half of the job done already.” “Could you do them all at the same time?” asks {name}. The traffic light is deeply shocked. “At the same TIME?” it says. “There’d be ACCIDENTS.” Then it turns red, and nobody can leave the room. They all stand there. Lumi needs the bathroom. It’s a very long red.',
  'Next, there’s a flamingo, and she’s brought her own spotlight. “I’m PINK,” she says. {name} looks at the list. “There isn’t any pink in a rainbow,” says {name}. “Then I’ve come just in time,” says the flamingo. She does a twirl. She does a longer one. She’d like the sky to be moved back a bit, and she doesn’t work with clouds. “Thank you,” says Lumi. “I’m not finished,” says the flamingo. And now it’s three o’clock!',
  '“Nobody can do it,” says Lumi. “Then we’ll have to go and ask Rainbow how SHE does it,” says {name}. So they take the small cloud, and a big pot of soup, with a lid. It comes to {name} on the way that nobody has ever been to see her before. People only ever wave. All up the path, there are used tissues: a red one, a blue one, a violet one. ACHOO! goes the house, and its windows turn yellow.',
  'Rainbow is in bed, and she’s so long that her other end is in the kitchen. All of her colors have gone pale, like old socks. “I’m getting up,” she says. “It’s nearly four. They’re all waiting for me.” She lifts up one end. Then she lifts up the other end, and the first one goes down. Flop. “When did you last have a day off?” asks {name}. Rainbow has to think. “What’s a day off?” she says. {name} tucks her in. It takes nine blankets.',
  '“You’re sick,” says {name}. “You can’t come today, and that’s okay.” “It ISN’T,” says Rainbow. A big, indigo tear rolls down her nose. “I always come after the rain. It’s what I’m FOR. I’m the one who cheers them up. If I don’t turn up, they’ll all be sad, and it’ll be my fault.” She blows her nose. “Who cheers YOU up?” asks {name}. Rainbow stops blowing. Nobody has ever asked. “Well,” she says, slowly, “somebody did bring me soup, once. Just now.”',
  'It’s a quarter to four. {name} picks up the tissues, by the corners, and holds them in a row. Red, orange, yellow, green, blue, indigo, violet. They’d been looking for one somebody who could do it all. That was the trouble. There isn’t one. There’s only Rainbow, and look what it’s done to her. “But everybody’s got a BIT of it,” says {name}, very slowly. “The whole town’s got a bit. Lumi! Have we got something loud?” Lumi has got a foghorn. It’s never been the right day for it before.',
  'They fly down low, over the wet, gray town. HONK! goes the foghorn. “HELLO, EVERYBODY!” shouts {name}. “Rainbow’s in bed, with a cold. She can’t come today.” “Ohhh,” says the town. It’s a sad sort of noise. {name} waits for them to be cross. Nobody is. “Is she all right?” shouts a man in a hat. “Has she got soup? Is it chicken?” “She needs some help!” shouts {name}. “Go home, and look in your drawers! Has anybody got something RED?”',
  'Doors bang open, all over town. Out come the red umbrellas, and the orange blankets, and the yellow raincoats. Out come green hats, and blue sheets, and indigo jeans, and one very large pair of violet underpants. “They were a present,” says the man in the hat. The traffic light comes, to keep everybody in line, and for once, they really need it. The flamingo comes. “I suppose that I could stand NEAR the red,” she says. “It’ll look better by me.”',
  'They all climb the big round hill, behind the town. “Reds on the outside!” shouts {name}, from the cloud. “Violets in the middle! No, your OTHER left!” But the rows go wobbly. From up here, it looks like a plate of spaghetti, and it’s five to four. Then the zebra steps out in front, and he bends himself over. It’s a perfect arch. “I’m not a rainbow,” he says. “But I do know about stripes. Copy ME.” And row by row, they do.',
  'BONG! It’s four o’clock. The rain stops, right on time, and out comes the sun. And there, all over the hill, is a RAINBOW. It’s made of umbrellas, and raincoats, and laundry, and people. It’s a bit wonky at one end, and part of the green is eating a sandwich. But it’s enormous. {name} has never seen one that giggled before. Usually, you can’t get anywhere near a rainbow. This one, you can go and stand in.',
  '{name} helps Rainbow to the window, with all nine blankets. She looks down at the hill, and the hill waves back. “GET WELL SOON!” shouts the rainbow. She doesn’t say anything for a moment. “Is that what I look like?” she says. All those years, and she’s never seen a rainbow before. She’s only ever BEEN one. “Yes,” says {name}. “That’s what it’s like, when you come.” “Oh,” says Rainbow. “It’s NICE.” And a tiny bit of pink comes back into her red.',
  'So Rainbow goes back to bed, and this time, she stays there. She sleeps through Wednesday, and Thursday, and most of Friday. Forty-one jars of soup turn up on the step, with labels. {name} turns her clock around to face the wall. Down below, it rains, and then it stops, and everybody manages. They miss her. That isn’t the same as being cross. And slowly, her colors come back, one by one. Violet is last. It’s never been good at mornings.',
  'On Saturday, it rains. Then the sun comes out, and there she is, right over the town, brighter than she’s been for years. Down on the hill, a small, wonky rainbow is waving back at her. They do it every Saturday now, and the underpants are always in the front row. “That’s that, then,” says {name}, and puts both feet up on the desk. RING! RING! Lumi picks up the phone, which is still green, and listens for a bit. “It’s the Moon,” says Lumi. “She’s heard about it. She’d like to know what a day off is.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'RING! RING! {name} and Lumi are looking after the Weather Office, up in the clouds. It’s only for one day, and nothing ever happens on a Tuesday. They said so. They said, “You’ll be bored.” {name} picks up the phone. “Hello? Weather!” “It’s Raidbow,” says a tiny, stuffy voice. “I’b dot cubbing id today. I’ve got a code id by dose. By orange has gone all drippy.” There’s an enormous sneeze, and the phone turns green, and stays that way.',
  '{name} looks at the list on the wall. TODAY, it says. RAIN ALL MORNING. THEN SUN. THEN RAINBOW, FOUR O’CLOCK, DON’T BE LATE. Down below, there’s a whole town, in the rain, looking up. It’s been a gray sort of week, and they’ve been promised. Somebody’s even brought a chair. “They’re expecting one,” says Lumi. It’s one o’clock already. “Then we’ll have to find somebody else to do it,” says {name}, and writes out a sign. WANTED, it says. ONE RAINBOW. MUST BE BENDY. NO TIME-WASTERS.',
  'First in line is a zebra. “I think that you’ll find I’ve already got the stripes,” he says. “And what colors do you do?” asks {name}. “Black,” says the zebra. “White. Black. White. Then it gets exciting. Black.” He bends himself into an arch, and holds it, and shakes a bit. It’s a very good arch. But it’s not a rainbow. It’s a crosswalk. “Thank you,” says Lumi, writing something down. “We’ll let you know.” “They always say that,” says the zebra, to his hooves.',
  'Next, there’s a traffic light, with a very straight back. “Red, yellow, green,” it says. “That’s three. I’ve got nearly half of the job done already.” “Could you do them all at the same time?” asks {name}. The traffic light is deeply shocked. “At the same TIME?” it says. “There’d be ACCIDENTS.” Then it turns red, and nobody can leave the room. They all stand there. Lumi needs the bathroom. It’s a very long red. “I don’t make the rules,” says the traffic light. “Well, I do. But I don’t enjoy them.” It enjoys them a lot.',
  'Next, there’s a flamingo, and she’s brought her own spotlight. “I’m PINK,” she says. {name} looks at the list. “There isn’t any pink in a rainbow,” says {name}. “Then I’ve come just in time,” says the flamingo. She does a twirl. She does a longer one. She’d like the sky to be moved back a bit, and she doesn’t work with clouds. “Thank you,” says Lumi. “I’m not finished,” says the flamingo. After her, there’s a worm with a pot of paint, who says that he could do it, but he’d need about a year. And now it’s three o’clock!',
  '“Nobody can do it,” says Lumi. “Then we’ll have to go and ask Rainbow how SHE does it,” says {name}. So they take the small cloud, and a big pot of soup, with a lid. It comes to {name} on the way that nobody at the Weather Office knows where she lives. They have to look it up. People point at her, and they wave, and then she’s gone, and they never ask where. All up the path, there are used tissues: a red one, a blue one, a violet one. ACHOO! goes the house, and its windows turn yellow.',
  'Rainbow is in bed, and she’s so long that her other end is in the kitchen. All of her colors have gone pale, like old socks. “I’m getting up,” she says. “It’s nearly four. They’re all waiting for me.” She lifts up one end. Then she lifts up the other end, and the first one goes down. Flop. “When did you last have a day off?” asks {name}. Rainbow has to think. She thinks right back to the dinosaurs. “What’s a day off?” she says. {name} tucks her in. It takes nine blankets, and a rug.',
  '“You’re sick,” says {name}. “You can’t come today, and that’s okay.” “It ISN’T,” says Rainbow. A big, indigo tear rolls down her nose. “I always come after the rain. It’s what I’m FOR. I’m the one who cheers them up. If I don’t turn up, they’ll all be sad, and it’ll be my fault.” It’s a lot, for one person to hold up. No wonder she’s bent. She blows her nose. “Who cheers YOU up?” asks {name}. Rainbow stops blowing. Nobody has ever asked. “Well,” she says, slowly, “somebody did bring me soup, once. Just now.”',
  'It’s a quarter to four. {name} picks up the tissues, by the corners, and holds them in a row. Red, orange, yellow, green, blue, indigo, violet. They’d been looking for one somebody who could do it all. That was the trouble. There isn’t one. There’s only Rainbow, and look what it’s done to her. “But everybody’s got a BIT of it,” says {name}, very slowly. “The whole town’s got a bit, in a drawer. Lumi! Have we got something loud?” Lumi has got a foghorn. Lumi has been carrying it all day, and hoping.',
  'They fly down low, over the wet, gray town. HONK! goes the foghorn. “HELLO, EVERYBODY!” shouts {name}. “Rainbow’s in bed, with a cold. She can’t come today.” “Ohhh,” says the town. It’s a sad sort of noise. {name} waits for them to be cross. Nobody is. “Is she all right?” shouts a man in a hat. “Has she got soup? Is it chicken?” “I did wonder,” says a lady with a stroller. “She looked tired last week, around the green.” “She needs some help!” shouts {name}. “Go home, and look in your drawers! Has anybody got something RED?”',
  'Doors bang open, all over town. Out come the red umbrellas, and the orange blankets, and the yellow raincoats. Out come green hats, and blue sheets, and indigo jeans, and one very large pair of violet underpants. “They were a present,” says the man in the hat. The traffic light comes, to keep everybody in line, and for once, they really need it. The flamingo comes. “I suppose that I could stand NEAR the red,” she says. “It’ll look better by me.” The worm has painted one brick. It’s a lovely blue, and he’s put it where it can be seen.',
  'They all climb the big round hill, behind the town. “Reds on the outside!” shouts {name}, from the cloud. “Violets in the middle! No, your OTHER left!” But the rows go wobbly. From up here, it looks like a plate of spaghetti, and it’s five to four. Then the zebra steps out in front, and he bends himself over. It’s a perfect arch. “I’m not a rainbow,” he says. “But I do know about stripes. Copy ME.” And row by row, they do. Lumi finds the clipboard, and writes something next to his name. YES, it says.',
  'BONG! It’s four o’clock. The rain stops, right on time, and out comes the sun. And there, all over the hill, is a RAINBOW. It’s made of umbrellas, and raincoats, and laundry, and people. It’s a bit wonky at one end, and part of the green is eating a sandwich. But it’s enormous. {name} has never seen one that giggled before. The trouble with a rainbow is that you can walk toward it all day, and never get any closer. This one, you can go and stand in. So everybody who wasn’t in it goes and gets in it.',
  '{name} helps Rainbow to the window, with all nine blankets. She looks down at the hill, and the hill waves back. “GET WELL SOON!” shouts the rainbow. She doesn’t say anything for a moment. “Is that what I look like?” she says. All those years, and she’s never seen a rainbow before. She’s only ever BEEN one, and you can’t see it from the inside. “Yes,” says {name}. “That’s what it’s like, when you come.” “Oh,” says Rainbow. “It’s NICE.” And she’s cheered up. That’s what they’re for. A tiny bit of glow comes back into her red.',
  'So Rainbow goes back to bed, and this time, she stays there. She sleeps through Wednesday, and Thursday, and most of Friday. Forty-one jars of soup turn up on the step, with labels. {name} turns her clock around to face the wall. Down below, it rains, and then it stops, and everybody manages. They miss her. That isn’t the same as being cross, though she’d never been able to tell the difference. And slowly, her colors come back, one by one. Violet is last. It’s never been good at mornings.',
  'On Saturday, it rains. Then the sun comes out, and there she is, right over the town, brighter than she’s been for years. Down on the hill, a small, wonky rainbow is waving back at her. They do it every Saturday now, and the underpants are always in the front row. “That’s that, then,” says {name}, and puts both feet up on the desk. RING! RING! Lumi picks up the phone, which is still green, and listens for a bit. “It’s the Moon,” says Lumi. “She’s heard about it. She’d like to know what a day off is.” {name} looks at the line outside the door. The zebra is already lying down, and trying to look round.',
];

export default {
  id: 'rainbow-who-lost-her-colors',
  title: 'The Rainbow Called In Sick',
  mood: 'daytime',
  genre: 'magic',
  blurb:
    'Rainbow has a cold, and there’s a rainbow due at four o’clock. {name} has to find somebody to do the job, and fast. The zebra has the wrong stripes. The traffic light only does three. The flamingo has brought her own spotlight.',
  lesson:
    'Everybody needs a day off sometimes. The people who love you can hold things up for a while.',
  artStyle:
    'Bright, funny picture-book art in gouache and cut paper: Rainbow at home in bed, a long, floppy, pale rainbow draped over the pillows with a red nose, a hot-water bottle and seven pairs of slippers, a busy weather office in the clouds with a big clock, and a line of hopeful animals and objects waiting to audition. Mostly soft gray rain and white cloud, so that every bit of real color sings; the last pages burst with color from umbrellas, scarves, laundry and kites.',
  scenes: [
    'A cloud office with a huge clock and a ringing telephone; the child at a desk in a badge; Lumi the fox leaping at the noise.',
    'A wall chart reading RAIN then SUN then RAINBOW 4:00; the clock at one; the child and Lumi staring; gray rain on a town below.',
    'Audition room in the clouds: a zebra on a small stage, bent hopefully into an arch; Lumi with a clipboard.',
    'A traffic light with a proud face on the stage, holding up its red arm; a line of stopped birds behind it.',
    'A flamingo in a spotlight she holds herself, one leg up, sequins; behind her a worm holding a tiny paint pot.',
    'The child and Lumi on a small cloud bobbing toward a cottage on a far-off cloud, a trail of soggy tissues in seven colors on the path.',
    'Rainbow long and pale in bed, draped over pillows and out over the foot, a hot-water bottle on her, seven pairs of slippers below; Lumi holding the soup.',
    'Rainbow looking at the child with wet eyes over the soup bowl; through the window, tiny gray town far below.',
    'The clock at quarter to four; the child, an idea arriving, holding seven colored tissues in a fan; Lumi’s tail straight up.',
    'The child and Lumi leaning from a low cloud above a gray wet square with a megaphone; people below in raincoats looking up.',
    'People pouring out of doors with red umbrellas, orange blankets, yellow raincoats, green frying pans, blue bedsheets, violet hats; the audition line arriving too.',
    'A steep round hill: hundreds of people arranged in seven curved rows, wobbling, the zebra as the arch-shaped guide; the child directing from the cloud.',
    'Four o’clock, sun breaking through: the hillside a huge, glorious, slightly wonky rainbow made of people, laundry and umbrellas.',
    'Rainbow at her window in blankets, looking down at the hill where the people-rainbow waves up at her; happy tears in seven colors.',
    'Rainbow asleep, snoring softly, colors deepening, the clock on her wall turned to face the wall; the child and Lumi tiptoeing out past jars of soup.',
    'A blazing full-width rainbow over the town, with one tiny violet sock hung on its end; the people below holding up a wobbly one back; Lumi answering another ringing phone.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Only one hour left! Who should {name} call next: a parrot, or a box of crayons?',
      options: [
        {
          icon: '🦜',
          label: 'A parrot',
          line: 'A parrot flies in. He’s got ALL of the colors! But he won’t hold still, and he keeps on saying, “Next!”',
        },
        {
          icon: '🖍️',
          label: 'A box of crayons',
          line: 'The crayons all come. But they can’t agree about who goes on top, and Yellow walks out.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'The town is running to find things. What should {name} hold up: a red scarf, or a yellow rain boot?',
      options: [
        {
          icon: '🧣',
          label: 'A red scarf',
          line: '{name} waves a long red scarf. “RED people, over here!” shouts {name}, and they come running.',
        },
        {
          icon: '🥾',
          label: 'A yellow boot',
          line: '{name} waves a yellow boot. “YELLOW people, over here!” shouts {name}. A bit of rain falls out.',
        },
      ],
    },
  ],
  voice: 'family-talk',
  touches: ['silly-future', 'feelings-as-colors'],
} satisfies StarterStory;
