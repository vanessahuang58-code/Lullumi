import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Olga Onion! Olga loves hugs.',
  'Hug! Waaah! Why is Tomato crying?',
  '“Happy tears!” thinks Olga.',
  'Boo-hoo! Salty buns! Next, the barber!',
  'Snip! Sniff! Oh no, Radish’s hair!',
  'Run! Hide! Olga is coming!',
  '“It’s your onion air, Olga.”',
  'Coat shut. No hugs. Poor Olga.',
  'Knock, knock. It’s Big Potato.',
  '“Open your coat, please,” he says.',
  '“Drip, drop, let it out!” Big hug!',
  'HONK! “I feel better!”',
  'Look at the line! “Me next, please!”',
  'Olga has a shop! Hugs and hankies!',
  'Party! Goggles on! Everybody dance!',
  'Sad, {name}? Drip, drop, let it out.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Olga. She is an onion in a long, papery coat. She has just moved to a new town called Turnip Town. Olga loves three things. She loves buttons. She loves making friends. And most of all, {name}, she loves hugs.',
  'Olga meets Mr. Tomato. “Hello!” she says. She opens her coat to give him a big hug. Whoosh! Out comes some onion air. Onion air makes your eyes sting. Mr. Tomato starts to cry. “Waaah!” he says.',
  'Mr. Tomato cries and cries. But Olga doesn’t know about her onion air. She thinks he is so happy to see her! “What a kind man,” says Olga. “Those are happy tears!” She does up her buttons and goes to meet somebody else.',
  'Next, Olga goes to the bakery. Hug, hug, hug! The buns cry. The baker cries. Big tears fall in the dough. Now all the bread is salty! “Everyone here is SO friendly,” says Olga. “Next I will go to the barber shop. I should bring a present!”',
  'Leek is the barber. He cuts hair. Today he is cutting Radish’s leaves. In comes Olga. Whoosh! Leek’s eyes fill up with tears, and he can’t see! Snip, snip, SNIP! Oh no. Now Radish has a very funny haircut.',
  'Soon the whole town knows. When Olga comes, you cry! So they hide. They shut their doors. They walk on the other side of the street. The Peppers put on swimming goggles, to keep the air out of their eyes. “Are you going swimming?” asks Olga.',
  'A small Carrot comes up to Olga. “Olga,” he says kindly, “it’s your onion air. When you open your coat, it stings our eyes. That’s why we cry.” “Oh!” says Olga. “You were not happy to see me?” And she does up all her buttons, right up to her chin.',
  'Olga stays at home. She keeps her coat shut tight. If she can’t open it, she can’t hug anybody. “I only make people sad,” she says. And one big tear rolls down her own cheek. Drip.',
  'Knock, knock! It is Big Potato from across the street. His best friend, Yam, moved far away. Big Potato is very sad, but he has not cried. Not one tear! “I have a lump in here,” he says. “It’s a sad lump. It won’t come out.”',
  '“I can help you cry,” says Olga. “But I must open my coat. It will sting!” “I know,” says Big Potato. “Yes, please.” So Olga opens one button. Then two. Then all six. Whoosh! Out comes the onion air.',
  'One tear comes out. Drip. Then another. Drop. Then a LOT! Big Potato cries and cries. Olga gives him a big hug. She sings a little song: “Drip, drop, let it out. That’s what tears are all about.” And she does not let go.',
  'HONK! Big Potato blows his nose. “Oh!” he says. “The lump got small! I still miss Yam. But I feel better.” “Tell me about Yam,” says Olga. So he does, and they drink some tea. Then they write Yam a letter.',
  'The next day, there is a long line at Olga’s door. “I lost my hat,” says a Pepper. “My sister is cross with me,” says a Bean. “I don’t know why I’m sad,” says Mushroom. “I just am.” “Come in, come in!” says Olga. “Oh! We will need some hankies.”',
  'So Olga opens a shop. It is called THE GOOD CRY SHOP. You can get a hug, a hanky and some tea. The sign on the door says, “Please ask, and I will open my coat.” Now Olga only opens it when somebody asks. And lots of people ask!',
  'On Saturday, there is a big party. Olga wants to dance with her coat open. So guess what? Everybody puts on swimming goggles! Now the onion air can’t get in their eyes. They dance and dance, and they hug Olga, and nobody cries at all.',
  'So, {name}, if you ever have a sad lump inside, you know what to do. Find somebody who gives good hugs. Then sing, “Drip, drop, let it out. That’s what tears are all about.” And save a hanky for Olga. She likes the ones with buttons on.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Olga. She’s an onion in a long, papery coat with six gold buttons. Today she has moved to a brand-new town, called Turnip Town, where everybody is a vegetable or a loaf of bread. Olga loves three things: buttons, meeting people, and hugs. Hugs most of all. You’re going to like her, {name}. But you may need a hanky.',
  'First, she knocks on the door of Mr. Tomato, next door. “Hello! I’m Olga! I’m new!” she says. Olga opens her coat wide, to give him a proper hug. Whoosh! Out comes a puff of onion air. You can’t see onion air. But it gets in your eyes, and it stings, and it makes them water. “Waaah!” sobs Mr. Tomato, all down his front.',
  'Now, nobody has ever told Olga about the onion air. So she looks at Mr. Tomato, crying into his doormat, and she thinks, “He’s crying because he’s so happy to meet me!” It makes her feel warm all over. “What a lovely man,” says Olga. She does up her buttons and hurries off to make somebody else that happy.',
  'Next is the bakery. “Group hug!” calls Olga, and she opens her coat. Whoosh! The buns cry. The long loaves cry. Mrs. Crumb the baker cries so much that her tears drip into the dough, and all the bread comes out salty. “What a friendly shop!” says Olga. “Now I’ll go to the barber. It would be nice to bring a present.”',
  'At the barber shop, Leek is giving Radish a trim. Only a little bit off the top. In comes Olga with her present and her coat wide open. Whoosh! Leek’s eyes fill with tears, and he can’t see a thing. Snip? Snip! SNIP! When he wipes his eyes, Radish has one tall leaf on the left and nothing at all on the right. “I love it,” sobs Radish. “I hate it. I don’t know!”',
  'Soon the whole town has worked it out. When Olga comes, you cry. So when they see her coat coming around the corner, they hide. Doors shut. Curtains close. The Beans jump into a mailbox. The three Peppers put on their swimming goggles, to keep the onion air out of their eyes. “Oh! Are you going swimming?” asks Olga. “Yes,” say the Peppers. There’s no water for miles.',
  'At last, a very small Carrot comes up and pulls her sleeve. “Olga,” he says, “I think you’d want to know. When you open your coat, onion air comes out. It stings our eyes. That’s why everybody cries.” Olga goes very quiet. “So they weren’t happy tears?” “No,” says the small Carrot. “Sorry.” Slowly, Olga does up her buttons, all six, right up to her chin.',
  'After that, Olga stays inside. She keeps her coat shut all day, even at breakfast. No open coat means no onion air. But no open coat means no hugs, either. “I only wanted to make friends,” she tells her teapot. “All I do is make people sad.” And then something happens that has never happened to Olga before. A tear rolls down her own cheek. Drip.',
  'Knock, knock. On the step stands Big Potato, from across the street. His best friend, Yam, has moved to a house by the sea, far away. Everyone has asked Big Potato if he is sad, and every time he has said, “I’m fine.” But he isn’t fine. “I’ve got a lump,” he says, and he points to his chest. “Right here. I think it’s all the crying I didn’t do. It’s stuck.”',
  '“I could help,” says Olga slowly. “But I’d have to open my coat. It stings, you know.” “I know,” says Big Potato. “Are you sure?” “Yes, please,” he says. Nobody has ever asked for it before. Olga undoes the first button. Then the second. Three, four, five. She looks at him one more time, and he nods. Six. Whoosh!',
  'One tear comes out. Drip. Then another one. Drop. And then the whole lump comes loose, and Big Potato cries like a garden hose. He cries about Yam, and about lunch, and about the empty chair. Olga wraps her coat right around him and sings, “Drip, drop, let it out. That’s what tears are all about.” She doesn’t tell him to stop. She just holds on.',
  'HONK! Big Potato blows his nose. It sounds like a goose on a bicycle. Then he pats his chest. “The lump’s gone small,” he says. “I still miss Yam. But I can breathe around it now.” “Tell me about Yam,” says Olga, and she puts the teapot on. He tells her for two hours. Some of it is very funny. Then they write Yam a long letter.',
  'Big Potato tells everybody. The next morning, there’s a line all the way down Olga’s street. “I lost my favorite hat,” says a Pepper. “My sister won’t talk to me,” says a Bean. “I don’t know what’s wrong,” says Mushroom. “It’s just one of those days.” “That counts,” says Olga. “Come in, come in, one at a time.” Then she stops. “Goodness,” she says. “We’re going to need a lot of hankies.”',
  'So Olga opens a shop. The sign says THE GOOD CRY SHOP, and under that it says, “Hugs, hankies and tea. Just ask, and I’ll unbutton.” That’s the new rule. Olga keeps her coat shut until you say you’re ready. People come in all lumpy and go out all light. And if you’d just like some tea, and no crying at all, that’s fine, too.',
  'On Saturday, there’s a party in the square, and Olga is on the very top of the guest list. “I’d better keep my coat shut,” she says. “No, you don’t,” says the small Carrot. “Look!” Everybody is wearing swimming goggles! Even the baby Turnip. Now the onion air can’t get in their eyes. So Olga throws her coat wide open, and she spins, and she gets forty-two hugs.',
  'So, {name}, if you ever get a lump, right there, where Big Potato had his, you don’t have to say, “I’m fine.” Find somebody who gives good hugs, and tell them. You can cry a little, or a lot, or not at all. “Drip, drop, let it out. That’s what tears are all about.” Then blow your nose. It should sound like a goose on a bicycle.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Olga. She’s an onion in a long, papery coat with six gold buttons. Today she has moved to a brand-new town, called Turnip Town, where everybody is a vegetable or a loaf of bread. Olga loves three things: buttons, meeting people, and hugs. Hugs most of all. She has a list of everyone she’d like to hug, and it says “Everyone.” You’re going to like her, {name}. But you may need a hanky.',
  'First, she knocks on the door of Mr. Tomato, next door. “Hello! I’m Olga! I’m new!” she says. Then she undoes her gold buttons and opens her coat wide, to give him a proper hug. Whoosh! Out comes a puff of onion air. You can’t see onion air, but when an onion opens up, it floats out and gets in your eyes. It stings, and they fill with water. “Waaaah!” sobs Mr. Tomato, all down his nice clean front.',
  'Now, nobody has ever told Olga about the onion air. She has no idea. So she looks at Mr. Tomato, sobbing into his doormat, and she thinks, “He’s so happy to meet me that he’s crying!” It makes her feel warm all the way through, layer by layer. “What a lovely, lovely man,” says Olga. She does up her buttons and hurries off to make somebody else that happy.',
  'Next is the bakery, where there is a long line. “Group hug!” calls Olga, and she opens her coat. Whoosh! The buns cry. The long loaves cry. Two rolls hold on to each other and howl. Mrs. Crumb the baker cries so hard that her tears drip into the dough, and that day all the bread comes out salty. “I’ve never been to such a friendly shop!” says Olga. “Now for the barber’s. I think I’ll take a little present.”',
  'At the barber shop, Leek is giving Radish a trim. Just a little bit off the top. In comes Olga, with her present in her hand and her coat wide open. Whoosh! Leek’s eyes fill with tears, and he can’t see a thing. Snip? Snip! SNIP! When he wipes his eyes at last, Radish has one very tall leaf on the left, and on the right she has nothing at all. “I love it,” sobs Radish. “I hate it. I don’t know!” “They’re all so full of feelings here,” says Olga.',
  'Soon the whole town has worked it out. When Olga opens her coat, you cry. So now, when they see her coming around the corner, they hide. Doors shut. Curtains close. Six Beans climb into a mailbox. The three Peppers put on their swimming goggles, to keep the onion air out of their eyes. “Oh! Are you going swimming?” asks Olga. “Yes,” say the Peppers, who are standing in the bank. “How nice,” says Olga. But she begins to wonder.',
  'At last, one very small Carrot comes up and pulls her sleeve. “Olga,” he says, “I think you’d want somebody to tell you. When you open your coat, onion air comes out, and it stings our eyes. That’s why everybody cries.” Olga goes very quiet. She thinks about Mr. Tomato, and the buns, and Radish’s hair. “So they weren’t happy tears,” she says. “No,” says the small Carrot. “I’m sorry.” Slowly, Olga does up her buttons, one, two, three, four, five, six, right up to her chin.',
  'After that, Olga stays inside. She keeps her coat shut all day, even at breakfast, even in the bath. No open coat means no onion air. But no open coat means no hugs, either. “I only wanted to make friends,” she tells her teapot. “All I do is make people cry.” The teapot doesn’t know what to say. And then something happens that has never happened to Olga before. A tear rolls down her very own cheek. Drip. “So that’s what it’s like,” says Olga.',
  'Knock, knock. On the step stands Big Potato, from across the street, holding his hat. Last week, his best friend, Yam, moved to a house by the sea, a long way away. Everybody has asked Big Potato if he’s sad, and every time he has said, “I’m fine.” But he isn’t fine. “I’ve got a lump,” he says, and he points to his chest. “Right here. I think it’s all the crying I didn’t do. It’s got stuck, and I can’t get it out.”',
  '“I could help,” says Olga slowly. “But I’d have to open my coat, and it stings, you know.” “I know,” says Big Potato. “I saw Radish.” “And you’re sure?” “Yes, please,” he says. In her whole life, nobody has ever asked for it before. Olga undoes the first button. Then the second. Three, four, five. She stops and looks at him, just to check, and he nods. Six. Whoosh! Out comes the onion air, all around them both.',
  'One tear comes out. Drip. Then another one. Drop. And then the whole lump comes loose at once, and Big Potato cries like a garden hose. He cries about Yam, and about lunch, and about the empty chair. Olga wraps her coat right around him, rocks from side to side, and sings, “Drip, drop, let it out. That’s what tears are all about.” She doesn’t say “don’t cry.” She doesn’t say “cheer up.” She just holds on until he’s finished.',
  'HONK! Big Potato blows his nose. It sounds like a goose on a bicycle. Then he pats his chest, carefully. “The lump’s gone small,” he says, surprised. “I still miss Yam. But it doesn’t hurt the same.” “Tell me about Yam,” says Olga, and she puts the teapot on. He tells her for two whole hours. Some of it is so funny that they both cry again, and this time they really ARE happy tears. Then they write Yam a very long letter.',
  'Big Potato tells everybody. The next morning, there’s a line from Olga’s door all the way down the street and around the pump. “I lost my favorite hat,” says a Pepper. “My sister won’t talk to me,” says Radish. “She saw my hair.” “I don’t even know what’s wrong,” says Mushroom. “It’s just one of those days.” “That counts,” says Olga. “Come in, come in, one at a time.” Then she stops. “Goodness,” she says. “We’re going to need a great many hankies.”',
  'So Olga opens a shop. The sign says THE GOOD CRY SHOP. Under that, in smaller letters, it says, “Hugs, hankies and tea. Just ask, and I’ll unbutton.” That’s the new rule, and it’s a good one. Olga keeps her coat shut until you say you’re ready. All day long, people go in feeling lumpy and come out feeling light. And if you’d only like some tea, and no crying at all, then that’s fine, too.',
  'On Saturday, there’s a party in the town square, and Olga’s name is at the very top of the guest list. “I’d better keep my coat shut,” she says. “It’s hot for dancing, but I don’t mind.” “You don’t have to,” says the small Carrot. “Look!” The whole town is wearing swimming goggles! Even the baby Turnip. Now the onion air can’t get in their eyes. So Olga throws her coat wide open, and she twirls, and before the band stops she has had forty-two hugs.',
  'So, {name}, if you ever get a lump, right there, where Big Potato had his, you don’t have to say, “I’m fine.” Find somebody who gives good hugs, and tell them about it. You can cry a little, or cry a lot, or only have tea. “Drip, drop, let it out. That’s what tears are all about.” And afterward, blow your nose. If it sounds like a goose on a bicycle, then you’ve done it right.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Olga. She’s an onion in a long, papery coat with six gold buttons. Today she has moved to a brand-new town, called Turnip Town, where nearly everybody is a vegetable or a loaf of bread. Olga loves three things: buttons, meeting people, and hugs. Hugs most of all. She has made a list of everyone she’d like to hug in Turnip Town, and it just says “Everyone.” You’re going to like her, {name}. But you may need a hanky.',
  'First, she knocks on the door of Mr. Tomato, next door. “Hello! I’m Olga! I’m new!” she says. Then she undoes all six gold buttons and opens her coat wide, to give him a proper hug. Whoosh! Out comes a puff of onion air. You can’t see onion air, but whenever an onion opens up, it floats out and gets in people’s eyes. It stings, and the eyes fill up with water to wash it away. “Waaaah!” sobs Mr. Tomato, all down his nice clean front.',
  'Now, nobody has ever told Olga about the onion air. People don’t like to say. So she looks at Mr. Tomato, sobbing into his doormat, and she thinks, “He’s so happy to meet me that he’s crying!” It makes her feel warm all the way through, layer by layer by layer. “What a lovely, lovely man,” says Olga. She does up her buttons, one to six, and hurries off to make somebody else that happy.',
  'Next is the bakery, where there is a long line. “Group hug!” calls Olga, and she opens her coat. Whoosh! The buns cry. The long loaves cry. Two rolls, who have never met, hold on to each other and howl. Mrs. Crumb the baker cries so hard that her tears drip into the dough, and that day all the bread comes out salty. “I’ve never been to such a friendly shop!” says Olga. “They could hardly let me leave. Now for the barber’s. I think I’ll take a little present.”',
  'At the barber shop, Leek is giving Radish a trim. Just a little bit off the top, for her sister’s party. In comes Olga, with her present in her hand and her coat wide open. Whoosh! Leek’s eyes fill with tears, and he can’t see a thing. Snip? Snip! SNIP! When he wipes his eyes at last, Radish has one very tall leaf on the left, and on the right she has nothing at all. “I love it,” sobs Radish. “I hate it. I don’t know!” “They’re all so full of feelings here,” says Olga happily.',
  'Soon the whole town has worked it out. When Olga opens her coat, you cry. So now, when they see her coming around the corner, they hide. Doors shut. Curtains close. Six Beans climb into a mailbox and post themselves. The three Peppers put on their swimming goggles, to keep the onion air out of their eyes. “Oh! Are you going swimming?” asks Olga. “Yes,” say the Peppers, who are standing in the bank. “How nice,” says Olga. But she looks up the empty street, and down the empty street, and she begins to wonder.',
  'At last, one very small Carrot comes up and pulls her sleeve. “Olga,” he says, “if it was me, I’d want somebody to tell me. When you open your coat, onion air comes out, and it stings our eyes. That’s why everybody cries.” Olga goes very quiet. She thinks about Mr. Tomato, and the buns, and poor Radish’s hair. “So they weren’t happy tears,” she says. “No,” says the small Carrot. “I’m sorry. I do like your buttons.” Slowly, Olga does them up, one, two, three, four, five, six, right up to her chin.',
  'After that, Olga stays inside. She keeps her coat shut all day, even at breakfast, even in the bath. No open coat means no onion air. But no open coat means no hugs, either. “I only wanted to make friends,” she tells her teapot. “And all I do is make people cry.” The teapot doesn’t know what to say. And then something happens that has never happened to Olga before. A tear rolls down her very own cheek and lands on button number four. Drip. “So that’s what it’s like,” says Olga. Funnily enough, she feels a tiny bit better.',
  'Knock, knock. On the step stands Big Potato, from across the street, holding his hat. Last week, his best friend, Yam, moved to a house by the sea, a long way away. They’d had lunch together every day for eleven years. Everybody has asked Big Potato if he’s sad, and every time he has said, “I’m fine.” But he isn’t fine. “I’ve got a lump,” he says, and he points to his chest. “Right here. I think it’s all the crying I didn’t do. It’s got stuck, and I can’t get it out.”',
  '“I could help,” says Olga slowly. “But I’d have to open my coat, and it stings, you know.” “I know,” says Big Potato. “I saw Radish.” “And you’re quite sure?” “Yes, please,” he says. In her whole life, nobody has ever said “please” about it before. Olga undoes the first button. Then the second. Three, four, five. She stops and looks at him, just to check, and he nods and shuts his eyes. Six. Whoosh! Out comes the onion air, soft and stingy, all around them both.',
  'One tear comes out. Drip. Then another one. Drop. And then the whole lump comes loose at once, and Big Potato cries like a garden hose. He cries about Yam, and about lunch, and about the empty chair across from his. Olga wraps her coat right around him, rocks from side to side, and sings, “Drip, drop, let it out. That’s what tears are all about.” She doesn’t say “don’t cry.” She doesn’t say “cheer up.” She just holds on, for as long as it takes, until he’s finished.',
  'HONK! Big Potato blows his nose. It sounds like a goose on a bicycle. Then he pats his chest, carefully. “The lump’s gone small,” he says, surprised. “I still miss Yam. But it doesn’t hurt the same.” “Tell me about Yam,” says Olga, and she puts the teapot on. He tells her for two whole hours. Some of it is so funny that they both cry again, and this time they really ARE happy tears. Olga checks. Then they write Yam a very long letter, and ask him to come for lunch.',
  'Big Potato tells everybody. The next morning, there’s a line from Olga’s door all the way down the street and around the pump. “I lost my favorite hat,” says a Pepper. “My sister won’t talk to me,” says Radish. “It’s about the hair.” “I don’t even know what’s wrong,” says Mushroom, looking at his foot. “It’s just one of those days.” “That counts,” says Olga. “That counts as much as a hat. Come in, come in, one at a time.” Then she stops. “Goodness,” she says. “We’re going to need a great many hankies.”',
  'So Olga opens a shop. The sign says THE GOOD CRY SHOP. Under that, in smaller letters, it says, “Hugs, hankies and tea. Just ask, and I’ll unbutton.” That’s the new rule, and it’s a good one. Olga keeps her coat shut until you say you’re ready. All day long, people go in feeling lumpy and come out feeling light. Mr. Tomato comes every Thursday. And if you’d only like a cup of tea, and no crying at all, then that’s fine, too.',
  'On Saturday, there’s a party in the town square, and Olga’s name is at the very top of the guest list. “I’d better keep my coat shut,” she says. “It’s hot for dancing, but I don’t mind.” “You don’t have to,” says the small Carrot. “Look!” The whole town is wearing swimming goggles! Even the baby Turnip. Even Yam, who has come all the way from the sea. Now the onion air can’t get in anybody’s eyes. So Olga throws her coat wide open, and she twirls, and before the band stops she has had forty-two hugs.',
  'So, {name}, if you ever get a lump, right there, where Big Potato had his, you don’t have to say, “I’m fine.” Find somebody who gives good hugs, and tell them about it. You can cry a little, or cry a lot, or only have tea. “Drip, drop, let it out. That’s what tears are all about.” And afterward, blow your nose. If it sounds like a goose on a bicycle, then you’ve done it right. Olga would be proud of you. She might even cry.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Olga. She’s an onion in a long, papery coat with six gold buttons, which she polishes on Sundays. Today she has moved to a brand-new town, called Turnip Town, where nearly everybody is a vegetable or a loaf of bread. Olga loves three things: buttons, meeting people, and hugs. Hugs most of all. She has made a list of everyone she’d like to hug in Turnip Town, and it just says “Everyone.” You’re going to like her, {name}. People do. But you may need a hanky.',
  'First, she knocks on the door of Mr. Tomato, next door. “Hello! I’m Olga! I’m new!” she says. Then she undoes all six gold buttons and opens her coat wide, to give him a proper hug. Whoosh! Out comes a puff of onion air. You can’t see onion air, but whenever an onion opens up, it floats out and gets in people’s eyes. It stings, and the eyes fill up with water to wash it away. (This is true of all onions. You can ask any cook.) “Waaaah!” sobs Mr. Tomato, all down his nice clean front. “Lovely to m-m-meet you!”',
  'Now, nobody has ever told Olga about the onion air. It’s an awkward thing to bring up, and people don’t like to say. So she looks at Mr. Tomato, sobbing into his doormat, and she thinks, “He’s so happy to meet me that he’s crying!” It makes her feel warm all the way through, layer by layer by layer. “What a lovely, lovely man,” says Olga. She pats him on the stalk, does up her buttons, one to six, and hurries off to make somebody else that happy.',
  'Next is the bakery, where there is a long line. “Group hug!” calls Olga, and she opens her coat. Whoosh! The buns cry. The long loaves cry. Two rolls, who have never met, hold on to each other and howl. Mrs. Crumb the baker cries so hard that her tears drip into the dough, and that day all the bread comes out salty. (It takes all day to mop up.) “I’ve never been to such a friendly shop!” says Olga. “They could hardly speak when I left. Now for the barber’s. I think I’ll take a little present.”',
  'At the barber shop, Leek is giving Radish a trim. Just a little bit off the top, for her sister’s party. In comes Olga, with her present in her hand and her coat wide open. Whoosh! Leek’s eyes fill with tears, and he can’t see a thing. A careful barber would stop. Leek is not a careful barber. Snip? Snip! SNIP! When he wipes his eyes at last, Radish has one very tall leaf on the left, and on the right she has nothing at all. “I love it,” sobs Radish. “I hate it. I don’t know!” “They’re all so full of feelings here,” says Olga happily.',
  'Soon the whole town has worked it out. When Olga opens her coat, you cry. Nobody wants to hurt her feelings, so nobody tells her. They just hide. Doors shut. Curtains close. Six Beans climb into a mailbox and post themselves to the next town. The three Peppers put on their swimming goggles, to keep the onion air out of their eyes. “Oh! Are you going swimming?” asks Olga. “Yes,” say the Peppers, who are standing in the bank. “How nice,” says Olga. But she looks up the empty street, and down the empty street, and she begins to wonder.',
  'At last, one very small Carrot comes up and pulls her sleeve. “Olga,” he says, “if it was me, I’d want somebody to tell me. When you open your coat, onion air comes out, and it stings our eyes. That’s why everybody cries.” Olga goes very quiet. She thinks about Mr. Tomato, and the buns, and poor Radish’s hair. “So they weren’t happy tears,” she says. “No,” says the small Carrot. “I’m sorry. I do like your buttons.” “Thank you for telling me,” says Olga, because it was a brave thing to do. Slowly, she does them up, one, two, three, four, five, six, right up to her chin.',
  'After that, Olga stays inside. She keeps her coat shut all day, even at breakfast, even in the bath. No open coat means no onion air. But no open coat means no hugs, either. “I only wanted to make friends,” she tells her teapot. “And all I do is make people cry.” The teapot doesn’t know what to say. It isn’t that kind of teapot. And then something happens that has never happened to Olga before. A tear rolls down her very own cheek and lands on button number four. Drip. “So that’s what it’s like,” says Olga. Then, funnily enough, she feels a tiny bit better.',
  'Knock, knock. On the step stands Big Potato, from across the street, holding his hat and turning it around and around. Last week, his best friend, Yam, moved to a house by the sea, a long way away. They’d had lunch together every day for eleven years. Everybody has asked Big Potato if he’s sad, and every time he has said, “I’m fine.” But he isn’t fine. “I’ve got a lump,” he says, and he points to his chest. “Right here. I think it’s all the crying I didn’t do. It’s got stuck, and I can’t get it out, and I heard that you… well. You know.”',
  '“I could help,” says Olga slowly. “But I’d have to open my coat, and it stings, you know.” “I know,” says Big Potato. “I saw Radish.” “And you’re quite sure?” “Yes, please,” he says. In her whole life, nobody has ever said “please” about it before. Olga undoes the first button. Then the second. Three, four, five. She stops and looks at him, just to check. He puts down his hat, and he nods, and he shuts all of his eyes, which takes a moment, because he is a potato. Six. Whoosh! Out comes the onion air, soft and stingy, all around them both.',
  'One tear comes out. Drip. Then another one. Drop. And then the whole lump comes loose at once, and Big Potato cries like a garden hose. He cries about Yam, and about lunch, and about the empty chair across from his. Olga wraps her coat right around him, rocks from side to side, and sings, “Drip, drop, let it out. That’s what tears are all about.” She made it up just now, and it fits. She doesn’t say “don’t cry.” She doesn’t say “cheer up.” She just holds on, for as long as it takes, until he’s finished.',
  'HONK! Big Potato blows his nose. It sounds like a goose on a bicycle. Then he pats his chest, carefully, as if it might be a trick. “The lump’s gone small,” he says, surprised. “I still miss Yam. But it doesn’t hurt the same.” “Tell me about Yam,” says Olga, and she puts the teapot on. He tells her for two whole hours. Some of it, especially the part about the canoe, is so funny that they both cry again, and this time they really ARE happy tears. Olga checks. Then they write Yam a very long letter, and ask him to come for lunch.',
  'Big Potato tells everybody. The next morning, there’s a line from Olga’s door all the way down the street and around the pump. “I lost my favorite hat,” says a Pepper. “My sister won’t talk to me,” says Radish. “It’s about the hair. She says it ruined the photographs.” “I don’t even know what’s wrong,” says Mushroom, looking at his foot. “It’s just one of those days.” “That counts,” says Olga. “That counts exactly as much as a hat. Come in, come in, one at a time.” Then she stops. “Goodness,” she says. “We’re going to need a great many hankies.”',
  'So Olga opens a shop. The sign says THE GOOD CRY SHOP. Under that, in smaller letters, it says, “Hugs, hankies and tea. Just ask, and I’ll unbutton.” That’s the new rule, and it’s a good one. Olga keeps her coat shut until you say you’re ready. All day long, people go in feeling lumpy and come out feeling light. Mr. Tomato comes every Thursday at four. He says nothing’s the matter, he just likes to stay on top of it. And if you’d only like a cup of tea, and no crying at all, then that’s fine, too.',
  'On Saturday, there’s a party in the town square, and Olga’s name is at the very top of the guest list. “I’d better keep my coat shut,” she says. “It’s hot for dancing, but I don’t mind.” “You don’t have to,” says the small Carrot. “Look!” The whole town is wearing swimming goggles! Even the baby Turnip. Even Yam, who has come all the way from the sea and brought his own. Now the onion air can’t get in anybody’s eyes. So Olga throws her coat wide open, and she twirls, and before the band stops she has had forty-two hugs. She counts them again in bed, to be sure.',
  'So, {name}, if you ever get a lump, right there, where Big Potato had his, you don’t have to say, “I’m fine.” Find somebody who gives good hugs, and tell them about it. You can cry a little, or cry a lot, or only have tea. “Drip, drop, let it out. That’s what tears are all about.” And afterward, blow your nose. If it sounds like a goose on a bicycle, then you’ve done it right. Olga would be proud of you. She might even cry, and I think we both know what kind of tears those would be.',
];

export default {
  id: 'everyone-cries-when-olga-walks-in',
  title: 'Everyone Cries When Olga Walks In',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'feelings-song',
  touches: ['silly-food', 'feelings-strategy', 'oops-to-wow'],
  blurb:
    'Olga the onion loves hugs, but every time she opens her coat, the whole town bursts into tears. She thinks they’re happy tears. Then Big Potato comes to her door, because he can’t cry at all.',
  lesson: 'Crying is allowed, and it can make a sad lump feel smaller.',
  artStyle:
    'A whole town knitted and crocheted from chunky wool: you can see every stitch, loose ends curl, and small pills of fluff catch soft window light. Cobbled streets are rows of gray moss stitch, shop signs are embroidered, and tears are shiny glass beads that roll down the yarn. Olga is a round onion in a long coat of thin, papery gold and lilac silk with six gold buttons, warm and hopeful. Big Potato is lumpy brown wool with a mended elbow, Mr. Tomato bright red, Leek tall in stripes, the Peppers in tiny swimming goggles. Plum, mustard, sage and cream, cozy as a sweater.',
  scenes: [
    'Olga Onion in her long papery coat with six gold buttons arriving on a knitted cobbled street with a suitcase, waving at the reader.',
    'Olga opening her coat to hug Mr. Tomato on his doorstep; a pale puff of onion air; his eyes filling with glass-bead tears.',
    'Mr. Tomato sobbing into his doormat; Olga walking off, hand on her heart, delighted.',
    'A bakery full of weeping buns and long loaves, Mrs. Crumb crying into the dough; Olga in the middle of a group hug.',
    'Leek the barber with streaming eyes and scissors; Radish in the chair with one tall leaf left on one side; Olga in the doorway with a present.',
    'An empty street: doors shut, curtains closing, Beans jumping into a mailbox; three Peppers in swimming goggles facing a puzzled Olga.',
    'A very small Carrot holding Olga’s sleeve and telling her gently; Olga’s smile gone, one hand on her top button.',
    'Olga alone at her kitchen table, coat buttoned to the chin; one bead tear on her cheek; a teapot for company.',
    'Big Potato on Olga’s step, huge and quiet, pointing to the middle of his chest.',
    'Olga undoing her last button, looking up at Big Potato to be sure; he nods.',
    'Big Potato crying a river of beads, wrapped in Olga’s coat; music notes from her little song.',
    'Big Potato blowing his nose with an enormous HONK, hair blown back; then two cups of tea and a letter to Yam on the table.',
    'A long line of vegetables down Olga’s street, each with a small sad look: a Pepper with no hat, a Bean, Mushroom; Olga at the door, surprised.',
    'The front of THE GOOD CRY SHOP: a cozy window, a shelf of folded hankies, people going in lumpy and coming out light.',
    'A party in the square under strings of lights: everyone in swimming goggles dancing, Olga spinning with her coat wide open.',
    'Olga in her shop doorway at sunset holding out a hanky to the reader, one button undone, smiling.',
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
      ask: '{name}, what should Olga take to the barber as a present: flowers or a balloon?',
      options: [
        {
          icon: '💐',
          label: 'Flowers',
          line: 'Olga takes a big bunch of flowers. The flowers are crying, too.',
        },
        {
          icon: '🎈',
          label: 'A balloon',
          line: 'Olga takes a big yellow balloon. It bobs along behind her.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: '{name}, which hankies should Olga get: spotted ones or striped ones?',
      options: [
        {
          icon: '🔴',
          label: 'Spotted ones',
          line: 'Olga gets a hundred spotted hankies and folds every one.',
        },
        {
          icon: '🦓',
          label: 'Striped ones',
          line: 'Olga gets a hundred striped hankies and folds every one.',
        },
      ],
    },
  ],
} satisfies StarterStory;
