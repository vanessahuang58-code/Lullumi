import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Story time! The red book.',
  'A small bear. A dark wood.',
  'Home! The end. “Wait...”',
  'No jam. Three clothespins!',
  '“What’s on it?” “A CHAIR.”',
  '“Ahem. My turn?”',
  '“I was little. I was scared.”',
  'One pin. Ping!',
  'Two pins. Ping! Long arms...',
  'Ping! It’s... a lantern.',
  '“Would you like a light?”',
  '“Did I do it right?”',
  'Long arms! Up high. Light!',
  '“Me too,” says Grandma Hoo.',
  '“AGAIN!” Long, long arms!',
  'A little light. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Every night, Grandma Hoo reads to the little ones in the old oak tree. There’s a mouse, a hedgehog and two squirrels. Tonight, there’s {name}, too. “The red book!” they all say. It’s always the red book.',
  'It’s about a small bear who’s walking home. He goes over the hill. He goes over the bridge. Then he comes to a wood, and it’s dark, dark, dark. Everybody holds on to their blankets.',
  '“And then he was home, and there was toast. The end!” says Grandma Hoo. Wait. {name} counts. Seven, eight... TEN? “You skipped page nine,” says {name}. “Did I?” says Grandma Hoo. “It’s stuck. It’s jam.”',
  'The next night, she skips it again. So {name} has a look at the red book. There isn’t any jam. There are three clothespins, holding the page shut. One. Two. Three.',
  '“What’s on page nine?” asks {name}. All of Grandma Hoo’s feathers stick out. Now she’s twice as big. “Nothing!” she says. “It’s only a picture of a chair.” Her wings are shaking.',
  'It’s late. Everybody’s asleep but {name}. There’s a noise from the shelf. It’s a very small cough. Then a voice comes from inside the red book. It’s deep, and it’s polite. “Excuse me,” it says. “Is it my turn yet?”',
  '{name} takes the book to Grandma Hoo. She looks at it for a long time. “When I was little, I saw page nine,” she says. “There’s a Thing on it. It has long, long arms. I shut the book, and I’ve never opened it since.” “But you’re a grown-up,” says {name}. “I know,” says Grandma Hoo.',
  '“We could look together,” says {name}. “One pin at a time. We can stop whenever you like.” Grandma Hoo puts her wing around {name}. They take off one clothespin. PING!',
  'They take off the next pin. PING! The page lifts up, just a bit. There’s a shadow on it. It has long, long arms. {name} peeps through {name}’s fingers. Grandma Hoo peeps through her feathers. “Stop?” says {name}. “...No,” says Grandma Hoo. “Go on.”',
  'PING! The page falls open. There’s the dark wood. There’s the small bear. And there’s the Thing! It’s tall, and it’s shaggy, with long, long arms. And it’s holding up a little gold lantern.',
  '“You’ve got to read it out,” whispers {name}. So Grandma Hoo reads. She does the voice. “‘Excuse me,’ said the Thing. ‘Would you like a light? It’s very dark. And I’m going your way.’”',
  'The Thing looks up out of the page. “Was that all right?” he asks. “It’s my only line. I’ve been practicing for sixty years.” “It was perfect,” says {name}. “I’m so sorry that I shut you in,” says Grandma Hoo.',
  'Now {name} sees how the small bear got home in the dark. Somebody lit up the path! “That’s why I’ve got long arms,” says the Thing. “You’ve got to hold a light up HIGH.”',
  'The next night, she stops at page eight. “There’s a page nine,” says Grandma Hoo. The squirrels hide! “I was scared of it, too,” she tells them. “For a very long time. So we’ll all hold on to each other.” And she turns the page.',
  '“‘Would you like a light?’” reads Grandma Hoo. It’s very quiet. Then the mouse says, “AGAIN!” Now they ALL want to be the Thing! They make their arms long. {name} does, too. And page nine goes a little bit pink.',
  'Now it’s bedtime. Grandma Hoo blows out the candle. But it isn’t dark. The red book is open on the shelf, at page nine. There’s a little gold light. “Goodnight, {name},” says somebody, very deep, and very polite.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Every night, up in the old oak tree, Grandma Hoo reads a story to the forest babies. There’s a mouse, and a hedgehog, and two small squirrels. Tonight, {name} is there, too, under the best blanket. “Which book?” she says. “The RED one!” It’s always the red one.',
  'The red book is about a small bear who’s walking home. On page seven, he goes over the bridge. On page eight, he comes to the wood, and it’s dark, and it’s getting darker. Everybody pulls up their blankets. Grandma Hoo turns the page.',
  '“And there was his own front door, and there was toast. The end!” says Grandma Hoo, and she shuts the book. {name} counts up. Seven. Eight. TEN. “You skipped page nine,” says {name}. “Did I?” says Grandma Hoo. “Oh, that one’s stuck. It’s jam.”',
  'The next night, she skips it again. Seven, eight, ten. So when nobody’s looking, {name} goes to see the red book on its shelf. There isn’t any jam. There are three clothespins, all in a row, and they’re holding page nine shut.',
  '“Grandma Hoo,” says {name}, “what’s on page nine?” Every one of her feathers stands straight up. Now she’s as wide as the door. “Nothing at all,” she says. “It’s a drawing of a chair. It’s a very dull chair.” But the tip of her wing is shaking.',
  'In the middle of the night, {name} wakes up. Everybody else is asleep. There’s a thin line of gold light on the shelf, and it’s coming out of the red book. Somebody coughs. “Excuse me,” says a voice, very deep, and very polite. “Is it my turn yet?”',
  '{name} carries the book to Grandma Hoo. She looks at it for a long time. “I was only an owlet,” she says. “I turned the page, and there was a Thing, with long, long arms. So I shut it up tight. And I’ve never looked again.” “But you’re a grown-up,” says {name}. “Yes,” says Grandma Hoo. “It turns out that you can be both.”',
  '“We could look at it together,” says {name}. “We’ll do one pin at a time. And you can say stop.” Grandma Hoo thinks about it. She lifts up her shawl, and {name} gets underneath. They take hold of the first clothespin. PING!',
  'Then it’s the second pin. PING! The page lifts up, all by itself, just at the corner. A shadow slides out across the paper. It has long, long arms, and long, long fingers. {name}’s heart goes thump. “Shall we stop?” whispers {name}. Grandma Hoo peeps out between her feathers. “...No,” she says. “One more.”',
  'PING! Page nine falls open. There’s the wood, as black as black. There’s the small bear, looking up. And there’s the Thing, as tall as the trees, all shaggy, with long, long arms. In its hand, there’s a little gold lantern. Its mouth is open. It’s just about to say something.',
  'Nothing moves. “I think that it needs you to read it,” whispers {name}. So Grandma Hoo puts on her glasses, and she does the voice. “‘Excuse me,’ said the Thing. ‘Would you like a light? It’s very dark in here, and I’m going your way.’” And that’s the end of the page.',
  'The Thing looks up out of the page. He’s gone rather pink. “Was that all right?” he asks. “I’ve only got the one line. I practice it every night.” “It was perfect,” says {name}. “Sixty years,” says Grandma Hoo. “I’m so sorry. I thought that you were coming to get me.” “I was,” says the Thing. “I’d got a light.”',
  '“So THAT’S how he got home,” says {name}. All this time, the bear went into a dark wood on page eight, and came out on page ten, and nobody had ever asked how. “It’s what the arms are for,” says the Thing. “You have to hold a light up high, or it’s no use to anybody small.”',
  'The next night, she gets to the end of page eight, and she stops. “I’ve got something to tell you,” says Grandma Hoo. “There IS a page nine.” The squirrels go under the blanket. “I was scared of it, too,” she says. “I was scared until last night. {name} helped me. So let’s all hold on to somebody.” And she turns the page.',
  '“‘Would you like a light?’” reads Grandma Hoo. Nobody says a word. Then the mouse shouts, “AGAIN!” She reads it four times. Soon, they all want to be the Thing. They stand on cushions, and make their arms as long as they’ll go. {name} holds up a spoon for a lantern. And page nine goes a little bit pink.',
  'Then it’s bedtime, and Grandma Hoo blows out the candle. But it isn’t quite dark. She’s left the red book on the shelf, and it’s open at page nine. A little gold light comes out, just enough to see by. The babies sleep. Grandma Hoo sleeps. “Goodnight, {name},” says a voice, very deep, and very polite.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every night, up in the old oak tree, Grandma Hoo reads a bedtime story to the forest babies. There’s a mouse, and a hedgehog, and two small squirrels who share one blanket, badly. Tonight, {name} is there, too. “Now, which book shall we have?” she says, as if she didn’t know. “The RED one!” It’s always the red one.',
  'The red book is about a small bear who’s walking home by himself. Grandma Hoo does all of the voices. On page seven, the bear goes over the bridge. On page eight, he comes to the wood, and the wood is dark, and it’s getting darker. The squirrels hold hands. Grandma Hoo turns the page.',
  '“And there was his very own front door, and there was toast for supper. The end!” says Grandma Hoo, and she shuts the book. {name} counts up. Seven. Eight. TEN. “You skipped page nine,” says {name}. “Did I?” says Grandma Hoo. She’s suddenly very busy with the candle. “Oh, that one’s stuck, dear. It’s jam.”',
  'The next night, she does it again. Seven, eight, ten. So while everybody’s having their milk, {name} goes to look at the red book on its shelf. There isn’t any jam, not even a crumb. There are three wooden clothespins, all in a row, and they’re holding page nine tight shut.',
  '“Grandma Hoo,” says {name}, “what’s on page nine?” Every one of her feathers stands straight up, till she’s as wide as the door. “Nothing whatever,” she says. “It’s a drawing of a chair. It’s an extremely dull chair, and it’s past your bedtime.” But {name} sees that the tip of her wing is shaking.',
  'In the middle of the night, {name} wakes up. Everybody else is fast asleep. But up on the shelf, there’s a thin line of gold light, and it’s coming out of the side of the red book. Somebody inside it gives a little cough. “Excuse me,” says a voice. It’s a very deep voice, and it’s very polite. “I don’t like to ask. But is it my turn yet?”',
  '{name} carries the book to Grandma Hoo, who’s awake, too. She looks at it for a long time. “I was only an owlet,” she says. “I turned over the page, and there was a Thing in the wood, with long, long arms. So I shut it up tight. I’ve never looked at it since.” “But you’re a grown-up,” says {name}. “I am,” says Grandma Hoo. “And I’m scared of page nine. It turns out that you can be both.”',
  '“We could look at it together,” says {name}. “We’ll do one pin at a time. You can say stop, and we’ll stop.” “And you won’t tell the squirrels?” says Grandma Hoo. “Only if you want me to,” says {name}. She lifts up one side of her shawl, and {name} gets underneath, where it’s warm. They take hold of the first clothespin. PING!',
  'Then it’s the second pin. PING! The page lifts up, all by itself, just at the corner. A shadow slides out across the paper, and it has long, long arms, and long, long fingers. {name}’s heart goes thump, thump. “Shall we stop?” whispers {name}. They could. The pins are right there. Grandma Hoo peeps out between two feathers. “...No,” she says. “One more.”',
  'PING! And page nine falls open. There’s the wood, as black as black. There’s the small bear, looking up. And there’s the Thing, as tall as the trees, and shaggy all over, with long, long arms. It’s got a very shy face. In one hand, it’s holding up a little gold lantern. And its mouth is open, as if it’s just about to say something.',
  'Nothing moves. “I think that somebody has to read it,” whispers {name}. So Grandma Hoo straightens her glasses. Her voice wobbles, and then it stops wobbling. “‘Excuse me,’ said the Thing. ‘Would you like a light? It’s very dark in here, and I’m going your way.’” She turns it over, and she turns it back. That’s all that there is. That’s the whole of page nine.',
  'The Thing looks up out of the page. He’s gone rather pink. “Was that all right?” he asks. “I’ve only got the one line, you see. I practice it every night, in case.” “It was perfect,” says {name}. “Sixty years,” says Grandma Hoo. “I’m so very sorry. I thought that you were coming to get me.” “Well, I was,” says the Thing. “It was dark. I’d brought a light.”',
  '“So THAT’S how he got home,” says {name}. For sixty years, the bear had gone into a dark wood on page eight, and come out on page ten, and nobody had ever asked how he did it. “It’s what the arms are for,” says the Thing, holding them out. “You have to hold a light up good and high, or it’s no use to anybody small.”',
  'The next night, she gets to the end of page eight, and she stops. “I’ve got something to tell you all,” says Grandma Hoo. “There IS a page nine. It was never jam.” Both of the squirrels go under the blanket. “I know,” she says. “I was scared of it, too, right up until last night. {name} sat with me. So let’s all hold on to somebody.” And everybody does. And she turns the page.',
  '“‘Would you like a light?’” reads Grandma Hoo. For a moment, nobody says a word. Then the mouse shouts, “AGAIN!” So she reads it again, and then twice more. Nobody wants to be the bear now. They all want to be the Thing. They stand on the cushions, and make their arms as long as they’ll go, and {name} holds up a spoon for a lantern. And page nine goes a little bit pink, around the edges.',
  'Then it’s bedtime, and Grandma Hoo blows out the candle. But it isn’t quite dark. She’s left the red book on the shelf, propped open at page nine, and a little gold light comes out of it, just enough to see by. The squirrels are asleep. The hedgehog’s asleep. Grandma Hoo is snoring. {name}’s eyes are closing. “Excuse me,” says a voice, very deep, and very polite. “Goodnight.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every night, up in the old oak tree, Grandma Hoo reads a bedtime story to the forest babies. There’s a mouse, and a hedgehog, and two small squirrels who share one blanket, badly. Tonight, {name} has come to stay, and gets the cushion by the lamp. “Now, which book shall we have?” says Grandma Hoo, as if she didn’t know. “The RED one!” It’s always the red one. The corners have gone soft from being loved.',
  'The red book is about a small bear who’s walking home by himself. Grandma Hoo does all of the voices, even the bridge. On page seven, the bear goes over it. Creak, creak. On page eight, he comes to the edge of the wood, and the wood is dark, and it’s getting darker, and he can’t see the path. The squirrels hold hands. Grandma Hoo turns the page.',
  '“And there was his very own front door, and there was toast for supper. The end!” says Grandma Hoo, and she shuts the book. Everybody sighs. But {name} is counting. Seven. Eight. TEN. “You skipped page nine,” says {name}. “Did I?” says Grandma Hoo. She’s suddenly very busy with the candle. “Oh, that one’s stuck, dear. It’s jam.” It’s quite a short walk, thinks {name}, for a wood as dark as that.',
  'The next night, she does it again. Seven, eight, ten. So while everybody’s having their warm milk, {name} goes to look at the red book on its shelf. There isn’t any jam, not even a crumb. There are three wooden clothespins, all in a row, and they’re holding page nine tight shut. They’re very old ones. Somebody put them there a long, long time ago.',
  '“Grandma Hoo,” says {name}, “what’s on page nine?” Every one of her feathers stands straight up, till she’s as wide as the door. “Nothing whatever,” she says. “It’s a drawing of a chair. It’s an extremely dull chair, and it’s past your bedtime.” You don’t need three clothespins for a chair. And {name} sees that the tip of her wing is shaking, just a little, the way that leaves do.',
  'In the middle of the night, {name} wakes up. Everybody else is fast asleep. But up on the shelf, there’s a thin line of gold light, as thin as a hair, and it’s coming out of the side of the red book. Somebody inside it gives a little cough. “Excuse me,” says a voice. It’s a very deep voice, and it’s very polite. “I don’t like to ask. It’s only that I heard page eight. Is it my turn yet?”',
  '{name} carries the book to Grandma Hoo, who isn’t asleep, either. She looks at it for a long time. “I was only an owlet,” she says. “I turned over the page, and there was a Thing in the wood, with long, long arms. So I shut it up tight, and I’ve never looked at it since. That’s sixty years.” “But you’re a grown-up,” says {name}. “I am,” says Grandma Hoo. “And I’m scared of page nine. It turns out that you can be both.”',
  '“We could look at it together,” says {name}. “We’ll do one pin at a time. You can say stop, and we’ll stop.” It’s what she always says to the babies about splinters. “And you won’t tell the squirrels?” says Grandma Hoo. “Only if you want me to,” says {name}. She lifts up one side of her shawl, and {name} gets underneath, where it’s warm. They take hold of the first clothespin. PING!',
  'Then it’s the second pin. PING! The page lifts up, all by itself, just at the corner. A shadow slides out across the paper, and it has long, long arms, and long, long fingers, and it’s holding something. {name}’s heart goes thump, thump. “Shall we stop?” whispers {name}. They could. The pins are right there. Grandma Hoo peeps out between two feathers. Her eyes are very round. “...No,” she says. “One more.”',
  'PING! And page nine falls open. There’s the wood, as black as black. There’s the small bear, looking up. And there’s the Thing, as tall as the trees, and shaggy all over, with long, long arms. Nobody could call it handsome. But it’s got a very shy face, and its hair has been combed. In one hand, it’s holding up a little gold lantern. And its mouth is open, as if it’s just about to say something.',
  'Nothing moves. “I think that somebody has to read it,” whispers {name}. So Grandma Hoo straightens her glasses. Her voice wobbles, and then, somewhere in the middle, it stops wobbling. “‘Excuse me,’ said the Thing. ‘Would you like a light? It’s very dark in here, and I’m going your way.’” She turns it over, and she turns it back. That’s all that there is. That’s the whole of page nine. “Oh,” says Grandma Hoo. “Oh, my dear.”',
  'The Thing looks up out of the page. He’s gone rather pink. “Was that all right?” he asks. “I’ve only got the one line, you see. I practice it every night, just in case. I wasn’t sure about ‘excuse me.’” “It was perfect,” says {name}. “Sixty years,” says Grandma Hoo. “I’m so very sorry. I thought that you were coming to get me.” “Well, I was,” says the Thing. “It was dark. I’d brought a light.”',
  '“So THAT’S how he got home,” says {name}. For sixty years, the bear had gone into a dark wood on page eight, and come out on page ten, and nobody had ever wondered how he did it. “It’s what the arms are for,” says the Thing, and he holds them out to show her. “You have to hold a light up good and high, or it’s no use to anybody small.” Grandma Hoo looks at the arms. They’re exactly as long as she remembered. They’re just not doing what she’d thought.',
  'The next night, she gets to the end of page eight, and she stops. “I’ve got something to tell you all,” says Grandma Hoo. “There IS a page nine. It was never jam.” Both of the squirrels go under the blanket. “I know,” she says. “I was scared of it, too, right up until last night, and {name} sat with me.” The babies stare at her. Nobody old had ever told them that before. “So let’s all hold on to somebody,” she says. And everybody does. And she turns the page.',
  '“‘Would you like a light?’” reads Grandma Hoo. For a moment, nobody says a word. Then the mouse shouts, “AGAIN!” So she reads it again, and then twice more. Nobody wants to be the bear now. They all want to be the Thing. They stand on the cushions, and make their arms as long as they’ll go, and offer lights to the furniture. {name} holds up a spoon for a lantern. And page nine goes a little bit pink, around the edges, as if somebody has just been clapped.',
  'Then it’s bedtime, and Grandma Hoo blows out the candle. But it isn’t quite dark. She’s left the red book on the shelf, propped open at page nine, and a little gold light comes out of it, just enough to see by. The squirrels are asleep, and they’ve got half of the blanket each. The hedgehog’s asleep. Grandma Hoo is snoring. {name}’s eyes are closing. Somebody holds the light up a bit higher. “Excuse me,” says a voice, very deep, and very polite. “Goodnight.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Every night, up in the old oak tree, Grandma Hoo reads a bedtime story to the forest babies. There’s a mouse, and a hedgehog, and two small squirrels who share one blanket, badly. Tonight, {name} has come to stay, and gets the cushion by the lamp. “Now, which book shall we have?” says Grandma Hoo, as if she didn’t know. “The RED one!” It’s always the red one. It was hers when she was little. The corners have gone soft from being loved, and it falls open by itself at the page with the soup.',
  'The red book is about a small bear who’s walking home by himself. Grandma Hoo does all of the voices, even the bridge. On page seven, the bear goes over it. Creak, creak. On page eight, he comes to the edge of the wood, and the wood is dark, and it’s getting darker, and he can’t see the path, or his feet. The squirrels hold hands. The hedgehog has gone very round. Grandma Hoo licks the tip of one feather, and she turns the page.',
  '“And there was his very own front door, and there was toast for supper. The end!” says Grandma Hoo, and she shuts the book. Everybody sighs. But {name} is counting. Seven. Eight. TEN. “You skipped page nine,” says {name}. “Did I?” says Grandma Hoo. She’s suddenly very busy with the candle. “Oh, that one’s stuck, dear. It’s jam.” The others don’t look surprised. They’ve only ever heard it with a hole in it, and they think that it goes like that. It’s quite a short walk, thinks {name}, for a wood as dark as that.',
  'The next night, she does it again. Seven, eight, ten. So while everybody’s having their warm milk, {name} goes to look at the red book on its shelf. There isn’t any jam, not even a crumb. There are three wooden clothespins, all in a row, and they’re holding page nine tight shut. They’re very old ones, and they’ve left little dents in the paper. Somebody put them there a long, long time ago, and somebody has never once taken them off.',
  '“Grandma Hoo,” says {name}, “what’s on page nine?” Every one of her feathers stands straight up, till she’s as wide as the door. “Nothing whatever,” she says. “It’s a drawing of a chair. It’s an extremely dull chair, and it’s past your bedtime.” You don’t need three clothespins for a chair. {name} is about to say so. Then {name} sees that the tip of her wing is shaking, just a little, the way that leaves do, and doesn’t say it.',
  'In the middle of the night, {name} wakes up. Everybody else is fast asleep. But up on the shelf, there’s a thin line of gold light, as thin as a hair, and it’s coming out of the side of the red book. Somebody inside it gives a little cough, the sort that you do when you’ve been standing in a doorway for some time. “Excuse me,” says a voice. It’s a very deep voice, and it’s very polite. “I don’t like to ask. It’s only that I heard page eight. Is it my turn yet?”',
  '{name} carries the book to Grandma Hoo, who isn’t asleep, either. She looks at it for a long time. “I was only an owlet,” she says. “I turned over the page, and there was a Thing in the wood, with long, long arms. So I shut it up tight, and I’ve never looked at it since. That’s sixty years. And the trouble is, it’s grown. Every night that I don’t look, I think of it a bit taller.” “But you’re a grown-up,” says {name}. “I am,” says Grandma Hoo. “And I’m scared of page nine. It turns out that you can be both.”',
  '“We could look at it together,” says {name}. “We’ll do one pin at a time. You can say stop, and we’ll stop.” It’s exactly what she says to the babies about splinters, and she knows it. “And you won’t tell the squirrels?” says Grandma Hoo. “Only if you want me to,” says {name}. She lifts up one side of her shawl, and {name} gets underneath, where it’s warm, and smells of candles. They take hold of the first clothespin, both at once. PING!',
  'Then it’s the second pin. PING! The page lifts up, all by itself, just at the corner. A shadow slides out across the paper, and it has long, long arms, and long, long fingers, and it’s holding something. She’d never told anybody that. She’d never looked for long enough to see. {name}’s heart goes thump, thump. “Shall we stop?” whispers {name}. They could. The pins are right there. Grandma Hoo peeps out between two feathers. Her eyes are very round. “...No,” she says. “One more.”',
  'PING! And page nine falls open. There’s the wood, as black as black. There’s the small bear, looking up. And there’s the Thing, as tall as the trees, and shaggy all over, with long, long arms. Nobody could call it handsome. But it’s got a very shy face, and it’s combed its hair, and you can see that it did that specially. In one hand, it’s holding up a little gold lantern. And its mouth is open, as if it’s just about to say something, and has been for sixty years.',
  'Nothing moves. “I think that somebody has to read it,” whispers {name}. So Grandma Hoo straightens her glasses. Her voice wobbles, and then, somewhere in the middle, it stops wobbling. “‘Excuse me,’ said the Thing. ‘Would you like a light? It’s very dark in here, and I’m going your way.’” She turns it over, and she turns it back. That’s all that there is. That’s the whole of page nine. “Oh,” says Grandma Hoo. It isn’t clear which of them she’s talking to. “Oh, my dear.”',
  'The Thing looks up out of the page. He’s gone rather pink. “Was that all right?” he asks. “I’ve only got the one line, you see. I practice it every night, just in case. I wasn’t sure about ‘excuse me.’” “I wouldn’t change a word,” says {name}. “Sixty years,” says Grandma Hoo. “I’m so very sorry. I thought that you were coming to get me.” “Well, I was,” says the Thing. “You’d stopped on page eight, in the dark, all by yourself. I’d brought a light.”',
  '“So THAT’S how he got home,” says {name}. For sixty years, the bear had gone into a dark wood on page eight, and come out on page ten, and nobody had ever wondered how he did it. “It’s what the arms are for,” says the Thing, and he holds them out to show her. “You have to hold a light up good and high, or it’s no use to anybody small.” Grandma Hoo looks at the arms. They’re exactly as long as she remembered. She’d got that part right. They’re just not doing what she’d thought.',
  'The next night, she gets to the end of page eight, and she stops. “I’ve got something to tell you all,” says Grandma Hoo. “There IS a page nine. It was never jam.” Both of the squirrels go under the blanket. “I know,” she says. “I was scared of it, too, right up until last night, and {name} sat with me.” The babies stare at her. Nobody old had ever told them that before, and it’s funny, but it makes them feel braver, not less. “So let’s all hold on to somebody,” she says. And everybody does. And she turns the page.',
  '“‘Would you like a light?’” reads Grandma Hoo. For a moment, nobody says a word. Then the mouse shouts, “AGAIN!” So she reads it again, and then twice more. It’s the best bit. It had always been the best bit, and nobody knew. Now nobody wants to be the bear. They all want to be the Thing. They stand on the cushions, and make their arms as long as they’ll go, and offer lights to the furniture. {name} holds up a spoon for a lantern. And page nine goes a little bit pink, around the edges, as if somebody has just been clapped.',
  'Then it’s bedtime, and Grandma Hoo blows out the candle. But it isn’t quite dark. She’s left the red book on the shelf, propped open at page nine, and a little gold light comes out of it, just enough to see by. The squirrels are asleep, and they’ve got half of the blanket each. The hedgehog’s asleep. Grandma Hoo is snoring, for the first good night in sixty years. {name}’s eyes are closing. Somebody holds the light up a bit higher. “Excuse me,” says a voice, very deep, and very polite. “Goodnight.” It’s only a small line. But he’s got two now.',
];

export default {
  id: 'owl-who-read-bedtime-stories',
  title: 'The Owl Who Always Skipped Page Nine',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'Every night, Grandma Hoo reads the same red book, and every night, she skips a page. She says it’s stuck. It isn’t. It’s held shut with three clothespins, and somebody on page nine has been waiting sixty years to say his only line.',
  lesson:
    'Grown-ups get scared, too. A scary thing often gets smaller when you look at it together.',
  artStyle:
    'Hushed, glowing bedtime picture-book art in soft watercolor and colored pencil: the hollow of a huge old oak at night, lit by one candle lantern, Grandma Hoo, a round gray owl with a crocheted shawl and half-moon glasses, a mouse, a hedgehog and two baby squirrels in blankets, and a worn red storybook. The pictures inside the storybook look different, like old ink drawings in brown and gold. The Thing is tall, shaggy and long-armed, with a kind, shy face and a small gold lantern. Deep blue, amber and russet; shadows are soft, never sharp.',
  scenes: [
    'The lamplit hollow of an oak: Grandma Hoo with an old red book, a mouse, a hedgehog, two baby squirrels and the child in blankets.',
    'Grandma Hoo reading with one wing spread; above her, the story appears like a dream: a small bear walking over a bridge into a dark wood.',
    'Grandma Hoo closing the book with a quick smile; the child counting on fingers, puzzled.',
    'The next night: the child looking closely at the closed book on the shelf; three wooden clothespins grip two of its pages.',
    'Grandma Hoo with every feather puffed out, twice her size, glasses crooked; the child holding the book.',
    'Late night: everyone asleep; the child sitting up in the moonlight, staring at the red book on the shelf, a thin gold light leaking from its edge.',
    'Grandma Hoo in her nightcap by the candle, showing how small she once was; the child leaning on her shawl, the closed book between them.',
    'The child and Grandma Hoo side by side under one shawl, the first clothespin flying off with a ping.',
    'The page lifting a little; the shadow of very long fingers falling across the paper; the child and Grandma Hoo peeping between fingers and feathers.',
    'Page nine wide open, an old ink drawing in brown and gold: a tall shaggy Thing among black trees, holding up a small bright lantern, his mouth just open to speak; the small bear looking up.',
    'Grandma Hoo reading page nine aloud, very close to the paper, her glasses shining gold in the light from the page.',
    'The Thing leaning a little way out of the page, blushing, twisting his long fingers; Grandma Hoo patting his hand with a wing tip.',
    'Close view of the storybook spread: the Thing holding the lantern high on a long arm, lighting a path for the small bear toward a tiny warm house.',
    'The next evening: Grandma Hoo showing the red book to the wide-eyed babies, two wings spread round them; three clothespins in a teacup.',
    'The babies standing on cushions, arms stretched long, being the Thing, wearing the shawl and holding up spoons and the candle lantern; the page glowing pink.',
    'The dark hollow, everyone asleep; the red book propped open at page nine on the shelf, its tiny gold lantern lighting the sleepers; the child nearly asleep.',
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
      ask: 'What does {name} think is really on page nine: a dragon, or somebody very lonely?',
      options: [
        {
          icon: '🐉',
          label: 'A dragon',
          line: 'A dragon, thinks {name}. A small one. It would have to be flat.',
        },
        {
          icon: '🫂',
          label: 'Somebody lonely',
          line: 'Somebody lonely, thinks {name}. Anybody would be, after all that time.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} be brave for the next one: hold on to Grandma Hoo, or take a big, slow breath?',
      options: [
        {
          icon: '🪶',
          label: 'Hold on',
          line: '{name} holds on to Grandma Hoo’s wing. Grandma Hoo holds on to {name}’s hand. That’s two of them.',
        },
        {
          icon: '🌬️',
          label: 'A big, slow breath',
          line: '{name} breathes in, and Grandma Hoo breathes in. Then they both blow out, and the candle wobbles.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['feelings-strategy', 'slow-down'],
} satisfies StarterStory;
