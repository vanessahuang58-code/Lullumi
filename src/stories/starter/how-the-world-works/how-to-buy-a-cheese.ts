import type { PageTexts, StarterStory } from '../types';

// What money is and how it works, told as Cheddar the mouse's own numbered
// plan for getting a cheese: swapping, shells, coins, paper, earning, the
// bank, cards, taxes, saving.
//
// Facts checked against: Bank of England, "How has money changed over time?";
// PBS NOVA, "The history of money"; American Numismatic Association Money
// Museum, "History of money" (cowrie shells in China over 3,000 years ago,
// first coins in Lydia, now Turkey, paper money in China over 1,000 years ago).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Cheddar. I want THAT cheese!',
  '“Will you swap?” “No, thank you.”',
  'We run! Umbrella for eggs!',
  'Eggs for shoes! Shoes for cheese! Oh no. Closed!',
  '“There must be an easier way,” says {name}.',
  'Long ago, shells were money. Pretty!',
  'Then came coins. Clink, clink!',
  'Then came paper money. So light!',
  'Is a leaf money? No! Is this? Yes!',
  'We work. Sweep, sweep, sweep!',
  'The bank keeps money safe.',
  'Beep! A card is money, too.',
  'A little money for the library.',
  'Three jars! Spend, save, share.',
  'Now I can buy it. My cheese!',
  'One bite for me. One for {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am Cheddar the mouse. I see a big yellow cheese in a shop window. I want it! But I don’t have any money. So I make a plan, and {name} will help me.',
  'Step one: swap! That means I give you my thing, and you give me yours. “Will you take my umbrella for the cheese?” I ask. “No, thank you,” says Mrs. Bloom. “I have an umbrella. I need new shoes.”',
  'So we run to the shoe man. He doesn’t want an umbrella. He wants eggs! So we run to the egg lady. She wants an umbrella! Hooray! She gives me ten eggs for it.',
  'We take the eggs to the shoe man. He gives us shoes. We take the shoes to Mrs. Bloom. But the shop is closed! Swapping took all day, and I still have no cheese.',
  'In the morning, Mrs. Bloom has new shoes on. Her sister gave them to her! She doesn’t need ours now. I lie down on the ground. “There must be an easier way,” says {name}. {name} is right! What if there was one thing that everybody always wants? Then you could swap it for anything.',
  'People had that idea long, long ago. In some places, they used little shiny shells. If you wanted a fish, you paid with shells. The shells were small and strong, and very hard to find.',
  'Then people made coins out of metal. They pressed a picture into each one. The picture showed that it was a real coin. Coins don’t break, and they go clink, clink in your pocket.',
  'But a big bag of coins is heavy! So in China, people made money out of paper. Paper is light, and you can fold it up. Now you could carry a lot of money in one pocket.',
  'I try to pay with a leaf. “No,” says Mrs. Bloom. “Anybody can pick up a leaf.” Real money is made in a special way, so it’s hard to copy. Everybody trusts it, and that’s why it works.',
  'Step two: get some money. “You can work for me,” says Mrs. Bloom. So I sweep the shop with my tail, and {name} washes the window. When we finish, she pays us with coins. We earned them!',
  'Next door there is a bank. A bank is a place that keeps your money safe. You can give it your coins today, and get them back another day. I ask if they keep cheese safe, too. They don’t.',
  'A lady buys some milk. She doesn’t give Mrs. Bloom any coins. Her card goes beep! The card tells the bank, “Please send my money to the shop.” So the money still gets used up.',
  'When people buy things, or get paid, a little bit of the money is for everybody. That is called tax. It helps to pay for the roads, the library and the fire truck. I like the fire truck!',
  'Now I have three jars. One jar is for spending. One jar is for saving, so I can buy something big. And one jar is for sharing. Every day we work a bit, and the coins go clink.',
  'On Friday, my saving jar is full! I count the coins out for Mrs. Bloom. One, two, three, four, five. She puts the big yellow cheese into my arms. It’s mine! I worked and I waited.',
  'We sit on the step. I cut the cheese and give some to {name}. A bird hops over with a strawberry. “Swap?” says the bird. I look at my cheese. I look at the strawberry. Oh, all right. Swap!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Cheddar. I am a mouse with a plan. In the window of Mrs. Bloom’s shop there’s a cheese as big as a wheel. It’s golden, and it has my name on it. (It doesn’t really. It says “five coins.”) I have no coins. I have an umbrella, and I have {name}.',
  'Step one: swap. You give me yours, and I give you mine. It’s the oldest way to shop. “One very good umbrella for one cheese,” I say. Mrs. Bloom shakes her head. “I’ve got an umbrella, dear. What I need is a new pair of shoes.”',
  'Shoes! We run to the shoemaker. He doesn’t want an umbrella. He wants eggs for his breakfast. We run to the egg lady. She doesn’t want shoes. She wants… an UMBRELLA! At last! She gives us ten eggs. {name} carries them, because I bounce.',
  'Now it goes backward. Eggs to the shoemaker. Shoes to Mrs. Bloom. We’ve walked across the whole town, twice. We get to the shop, and there’s a sign on the door. “Closed.” CLOSED! The cheese looks at me through the glass.',
  'In the morning, we run back with the shoes. But Mrs. Bloom has new ones on! Her sister gave them to her last night. I lie down on the sidewalk. “Swapping is hard,” says {name}. “You have to find a person who has what you want AND who wants what you have.” That’s it exactly. What if there was one thing that everyone would always say yes to?',
  'People long ago had the very same idea. More than three thousand years ago in China, they paid with cowrie shells. A cowrie is small, smooth and shiny. It doesn’t rot like a fish, and it doesn’t run away like a goat. A goat makes terrible change.',
  'Then, in a land called Lydia, where Turkey is now, people made some of the first coins. They stamped lumps of silver and gold with a picture, like a lion’s head. The stamp was a promise. It said, “This one is real.” Clink!',
  'Coins are fine until you need a lot of them. Then your pants fall down. So more than a thousand years ago, people in China began to use paper money. It was light, and you could fold it. It was much better for mice.',
  '“It’s just paper!” I say. I find a nice leaf and try to buy the cheese with that. Mrs. Bloom laughs. “Leaves are everywhere,” says {name}. “Real money is made by the country, and it’s very hard to copy. It works because everybody trusts it.”',
  'Step two: get money that isn’t a leaf. “I could use some help,” says Mrs. Bloom. So I sweep the floor with my tail, and {name} washes the window. An hour later, she puts two shiny coins in my paw. When you work for money, it’s called earning.',
  'Next door there’s a bank. “We keep your money safe,” says the lady at the desk. “And we lend some of it to other people, who pay us back with a little extra.” I ask if they could keep a cheese safe as well. She says no. I think she’s missing something there.',
  'A man buys milk, and he only holds up a card. Beep! “He didn’t pay!” I whisper. “He did,” says {name}. “The card told his bank to send the money to the shop.” So a card isn’t magic. When the money’s gone, it’s gone, beep or no beep.',
  'Mrs. Bloom writes in a book. “A little of the money goes to the town,” she says. “That’s called tax. Everybody puts in some, and together it pays for the roads, the school, the library and the fire truck.” So I own a tiny bit of a fire truck! I’d like the bell.',
  'Step three is the hardest step: wait. {name} gives me three jars. One is for spending, one is for saving and one is for sharing. I put a coin in each. Every day after that, we sweep and wash, and the saving jar gets fuller. I visit the cheese and wave.',
  'Friday! I pour out my saving jar and count. One, two, three, four, FIVE. Mrs. Bloom lifts the cheese out of the window and puts it into my arms. I fall over. I’ve never been so happy. I swept for this cheese, and I waited for this cheese.',
  'We sit on the step and eat. It tastes better than a swapped cheese, I’m sure of it. {name} gets the first slice. Then a sparrow hops up with a big red strawberry. “Swap?” she says. I look at the strawberry. I look at my cheese. Some things never go out of style. “Swap!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Cheddar. I’m a mouse with a plan. In the window of Mrs. Bloom’s shop sits a cheese as big as a wheel. It is golden. It is glowing. There’s a little card in front of it that says “five coins.” I turn out my pockets. I don’t have coins. I don’t have pockets. What I have is one good umbrella and one good friend, and that’s {name}.',
  'Step one: swap. I give you mine, and you give me yours. It’s the oldest way to shop in the world, and it’s called bartering. “One excellent umbrella for one cheese,” I say. Mrs. Bloom shakes her head. “I already have an umbrella, dear,” she says. “What I really need is a new pair of shoes.”',
  'Shoes! We run to the shoemaker. He has plenty of shoes, but he doesn’t want an umbrella. He wants eggs. We run to the egg lady. She has plenty of eggs, but she doesn’t want shoes. She wants… wait for it… an UMBRELLA! I nearly kiss her. She counts out ten eggs. {name} carries them, because I bounce when I’m happy.',
  'Now we do it all again, backward. Eggs to the shoemaker. Shoes to Mrs. Bloom. It works perfectly! It has also taken the entire day, and we’ve crossed the town four times. We skid up to the shop, and there’s a sign on the door. It says “Closed.” The cheese looks out at me through the dark glass. I look back at it.',
  'First thing in the morning, we’re back with the shoes. But Mrs. Bloom is already wearing new ones. Her sister brought them last night! I lie down flat on the sidewalk. “I see the trouble with swapping,” says {name}. “You have to find someone who has what you want, and who also wants what you have, both on the same day.” That’s it exactly! Now, if only there was one special thing that everybody would always say yes to. Then you could swap it for anything.',
  'People had that very same idea long ago. Over three thousand years ago, in China, they paid with cowrie shells, and so did people in many parts of Africa, India and the Pacific islands. A cowrie is small, smooth and tough, and hard to fake. You can count it. It doesn’t go bad like a fish. And you try cutting a goat in half to get change.',
  'Then came coins. Some of the very first were made in Lydia, a kingdom where Turkey is now, about 2,600 years ago. They were small lumps of gold and silver mixed together, stamped with a picture such as a lion’s head. The stamp was a promise from the king: “This is real, and it weighs what it should.” Now you could just count them. Clink, clink!',
  'Coins are marvelous, until you have a lot of them. Then your pants fall down. So more than a thousand years ago, merchants in China left their heavy coins somewhere safe and carried a paper note instead. The note said how many coins it was worth. It was light, and it folded. When travelers from Europe heard about it, some of them simply didn’t believe it.',
  'I don’t believe it either. “It’s only paper!” I say. I find a fine, flat leaf and try to buy the cheese with that. Mrs. Bloom laughs until she has to sit down. “Anybody can pick up a leaf,” says {name}. “Real money is made by the government, with secret threads and tiny pictures that are hard to copy. It works because everybody trusts that it will work.”',
  'Step two: get some money that isn’t a leaf. “I could use a hand around here,” says Mrs. Bloom. So I sweep the floor with my tail, and {name} washes the big window. It’s hard work, and I only stop to look at the cheese nine times. An hour later, she puts two coins in my paw. They’re warm. When you get money for your work, you’ve earned it.',
  'Next door to the shop there’s a bank. “We keep your money safe,” says the woman at the desk, “and we lend some of it to people who need it, maybe to buy a house. They pay it back, plus a little extra. That extra is called interest, and we share some of it with you.” I ask whether they would also look after a cheese. They would not.',
  'A man comes in for milk. He doesn’t count out coins. He just holds up a card. Beep! “Stop! He didn’t pay!” I whisper. “He did,” says {name}. “The card sent a message to his bank, and the bank moved his money to the shop.” Most money these days is only numbers in a computer. But a card isn’t magic. If you beep too often, your money runs out just the same.',
  'Mrs. Bloom is writing in a big book. “Some of what I earn goes to the town and the country,” she says. “That’s called tax. Nobody could buy a whole road alone. So everybody puts in a part, and together we pay for roads, schools, the library and the fire truck.” So a tiny part of that fire truck is mine? I would like it to be the bell.',
  'Step three is the hardest step in any plan: wait. {name} lines up three jars. One says SPEND, one says SAVE and one says SHARE. I put a little in each. Every afternoon, we sweep and wash, and every afternoon, the SAVE jar goes clink. I could have bought four small, dull crackers by now. I didn’t. I visit the cheese and wave.',
  'And then it’s Friday. I empty the SAVE jar on the counter and count out loud. One, two, three, four, FIVE. Mrs. Bloom lifts the great golden cheese out of the window and lowers it into my arms. I fall over backward, and I don’t mind at all. I swept for this cheese. I waited for this cheese. And what’s in the SHARE jar goes to the animal shelter down the road.',
  'We sit on the step, and I cut the first slice for {name}. It’s the best cheese in the world, and I believe that’s partly because of the sweeping. Then a sparrow hops up with a large red strawberry. She looks at my cheese. “Swap?” she says. After everything I’ve learned about shells and coins and banks! I look at the strawberry. It’s very red. “Oh, all right,” I say. “Swap.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Cheddar. I’m a mouse with a plan. In the window of Mrs. Bloom’s shop sits a cheese as big as a wheel. It is golden. It is glowing. I’m almost sure that it winked at me. In front of it there’s a little card that says “five coins.” I turn out my pockets. I don’t have any coins. Come to think of it, I don’t have any pockets. What I have is one excellent umbrella and one excellent friend, and that’s {name}.',
  'Step one: swap. I give you mine, and you give me yours. It’s the oldest way to shop in the world, and the proper word for it is bartering. “One excellent umbrella for one cheese,” I say, and I open and close it to show how well it works. Mrs. Bloom shakes her head. “I already have an umbrella, dear,” she says. “What I really need is a new pair of shoes. These ones let the rain in.”',
  'Shoes! We run to the shoemaker. He has shoes up to the ceiling, but he doesn’t want an umbrella. He wants eggs. We run to the egg lady. She has eggs in every basket, but she doesn’t want shoes. She wants… wait for it… an UMBRELLA! I nearly kiss her. She counts ten eggs into a box for us. {name} carries them, because I bounce when I’m happy, and eggs don’t like that.',
  'Now we do the whole thing again, backward. Eggs to the shoemaker. Shoes to Mrs. Bloom. It works perfectly! It has also taken the entire day, and we’ve crossed the town four times. We skid up to the shop, puffing, and there on the door hangs a sign. It says “Closed.” Behind the dark glass, the cheese looks out at me. I look in at the cheese. Neither of us says anything for quite some time.',
  'First thing in the morning, we’re back with the shoes. Mrs. Bloom looks at them sadly, and then she points at her feet. She’s wearing new ones. Her sister brought them last night! I lie down flat on the sidewalk to think. “I see the trouble with swapping,” says {name}. “You have to find someone who has what you want, and who also wants what you have, and you both have to be there on the same day.” That’s it exactly! It’s a miracle that anybody ever got a cheese at all. Now, if only there was one special thing that everybody would always say yes to. You could swap your umbrella for that, and then swap that for anything.',
  'People had the very same idea long ago, and that idea is money. Over three thousand years ago, in China, they paid with cowrie shells. So did people in many parts of Africa, India and the Pacific islands, some of them for thousands of years. A cowrie is small, smooth and tough, and it’s hard to fake. You can count it, and you can carry it. It doesn’t go bad like a fish. And it’s much better than paying with a goat, because you can’t get change from a goat.',
  'Then came coins. Some of the very first were made about 2,600 years ago in Lydia, a kingdom where Turkey is now. They were small lumps of gold and silver mixed together, stamped with a picture such as the head of a roaring lion. Before that, you had to weigh your metal every time you went shopping. The stamp was a promise from the king: “This is real, and it weighs what it should.” Now you could simply count. Clink, clink, one goat, please.',
  'Coins are marvelous, right up until you have a lot of them. Then your pants fall down. So more than a thousand years ago, merchants in China began to leave their heavy coins somewhere safe and carry a paper note instead. The note was a promise that it could be swapped for the coins. It was light, and it folded. When travelers told people in Europe about it, many simply didn’t believe them. Money made of paper? You might as well pay with a sandwich.',
  'I’m with the people who didn’t believe it. “It’s only paper!” I say. To prove my point, I pick a fine, flat leaf and try to buy the cheese with that. Mrs. Bloom laughs until she has to sit down. “Anybody can pick up a leaf,” says {name}. “Real money is made by the government, with special paper, hidden threads and tiny pictures that are very hard to copy.” And here’s the strangest part. It works because everybody trusts that it will work. Money is a sort of promise that we all keep.',
  'Step two: get some money that isn’t a leaf. “I could use a hand around here,” says Mrs. Bloom. So I sweep the floor with my tail, which is what tails are for, and {name} washes the big window until it squeaks. It’s hard work, and I only stop to gaze at the cheese nine times. An hour later, she puts two coins in my paw. They’re still warm. When you’re given money for your work, you’ve earned it, and I have to say that it feels different from finding it.',
  'Next door to the shop there’s a bank. “We keep your money safe,” says the woman at the desk. “We also lend some of it to people who need it, perhaps to buy a house or start a bakery. They pay it back bit by bit, plus a little extra. That extra is called interest, and if you leave your savings with us, you get some of it, too.” So money can have babies! I ask whether they would also look after a cheese. They would not. I leave them my card, in case they change their minds.',
  'A man comes into the shop for milk. He doesn’t count out any coins. He only holds up a card. Beep! “Stop! He didn’t pay!” I whisper. “He did,” says {name}. “The card sent a message to his bank, and the bank moved his money over to the shop.” It turns out that most of the money in the world today isn’t coins or paper at all. It’s numbers in computers. But a card isn’t magic. If you beep too often, your money runs out just the same, only more quietly.',
  'Mrs. Bloom is writing in a big book. “Some of what I earn goes to the town and the country,” she says. “That’s called tax.” I hide my coins behind my back. “Nobody could buy a whole road alone,” she says, “or a hospital. So everybody puts in a part, and together we pay for roads, schools, the library and the fire truck. Then they belong to all of us.” I bring my coins out again. So a tiny part of that fire truck is mine? I would like it to be the bell.',
  'Step three is the hardest step in any plan: wait. {name} lines up three jars on the shelf. One says SPEND, one says SAVE and one says SHARE, and I put a little in each. Every afternoon, we sweep and wash, and every afternoon, the SAVE jar goes clink. By Wednesday, I could have bought four small, dull crackers. I think about those crackers for a long time. Then I go next to the window, where the cheese is, and I wave.',
  'And then it’s Friday. I empty the SAVE jar onto the counter, and I count out loud, so that everybody can enjoy it. One, two, three, four, FIVE. Mrs. Bloom lifts the great golden cheese out of the window and lowers it into my arms. I fall over backward, and I don’t mind in the least. I swept for this cheese. I waited for this cheese. The SHARE jar goes to the animal shelter down the road, and I carry that in myself, standing up very straight.',
  'We sit on the step in the sun, and I cut the very first slice for {name}. It’s the best cheese in the world, and I believe that’s partly because of the sweeping. Then a sparrow hops up with a large red strawberry. She looks at my cheese. She looks at me. “Swap?” she says. After everything I’ve learned about shells and coins and banks and beeps! I look at the strawberry. It really is extremely red. “Oh, all right,” I say. “Swap.” Some ideas are so good that they never wear out.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Cheddar. I’m a mouse with a plan. In the window of Mrs. Bloom’s shop sits a cheese as big as a wheel. It is golden. It is glowing. I’m almost sure that it winked at me. In front of it there’s a little card that says “five coins,” which seems a small price for true happiness. I turn out my pockets. I don’t have any coins. Come to think of it, I don’t have any pockets, either. What I do have is one excellent umbrella and one excellent friend, and that’s {name}. Great plans have started with less.',
  'Step one: swap. I give you mine, and you give me yours. It’s the oldest way to shop in the world, and the proper word for it is bartering. “One excellent umbrella for one cheese,” I say, and I open and close it several times to show how beautifully it works. Mrs. Bloom shakes her head. “I already have an umbrella, dear,” she says. “What I really need is a new pair of shoes. These ones let the rain in.” I point out that an umbrella would help with that. She says that it isn’t the same.',
  'Shoes! We run to the shoemaker. He has shoes stacked up to the ceiling, but he doesn’t want an umbrella. He wants eggs. We run to the egg lady. She has eggs in every basket, but she doesn’t want shoes, because she has only just bought some. She wants… wait for it… an UMBRELLA! I nearly kiss her. She counts ten eggs into a box for us, brown ones, with a feather. {name} carries them, because I bounce when I’m happy, and eggs have never enjoyed that.',
  'Now we do the whole thing again, backward. Eggs to the shoemaker. Shoes to Mrs. Bloom. It works perfectly! I’m a genius! It has also taken the entire day, and we’ve crossed the town four times. We skid up to the shop, puffing, and there on the door hangs a sign. It says “Closed.” Behind the dark glass, the cheese looks out at me. I look in at the cheese. Neither of us says anything for quite some time. We are now the owners of a pair of size nine ladies’ shoes.',
  'First thing in the morning, we’re back with the shoes. Mrs. Bloom looks at them sadly, and then she points at her feet. She’s wearing new ones. Her sister brought them last night! I lie down flat on the sidewalk to think. “I see the trouble with swapping,” says {name}. “You have to find someone who has what you want, and who also wants what you have, and you both have to be there on the same day.” That’s it exactly! When you look at it that way, it’s a miracle that anybody ever got a cheese at all. Now, if only there was one special thing that everybody would always say yes to. You could swap your umbrella for that. Then you could keep it for as long as you liked, and swap it for anything.',
  'People had the very same idea long ago, and that idea is what we call money. Over three thousand years ago, in China, they paid with cowrie shells. So did people in many parts of Africa, India and the Pacific islands, some of them until about a hundred years ago. If you think about it, a cowrie is perfect. It’s small, smooth and tough. It’s hard to fake, and it’s easy to count and carry. It doesn’t go bad like a fish. And it’s far better than paying with a goat, because it’s very difficult to get change from a goat, and the goat resents it.',
  'Then came coins. Some of the very first were made about 2,600 years ago in Lydia, a kingdom where Turkey is now. They were small lumps of gold and silver mixed together, stamped with a picture such as the head of a roaring lion. Before that, careful people had to weigh their bits of metal every single time they went shopping. The stamp was a promise from the king: “This is real, and it weighs what it should.” Now you could simply count. Clink, clink, one goat, please. The idea was so useful that it spread from kingdom to kingdom, and it’s still jingling in pockets today.',
  'Coins are marvelous, right up until you have a lot of them. Then your pants fall down. So more than a thousand years ago, merchants in China began to leave their heavy coins somewhere safe and carry a paper note instead. The note was a promise that it could be swapped back for the coins. It was light, it folded, and you could cross a mountain with a fortune in your sleeve. When travelers told people in Europe about it, hundreds of years later, many simply didn’t believe them. Money made of paper? You might as well try to pay with a sandwich.',
  'I’m with the people who didn’t believe it. “It’s only paper!” I say. To prove my point, I pick a fine, flat leaf and try to buy the cheese with that. Mrs. Bloom laughs until she has to sit down. “Anybody can pick up a leaf,” says {name}. “Real money is made by the government, with special paper, hidden threads and tiny pictures that are very hard to copy.” But here’s the strangest part, and I had to lie down again when I heard it. It works because everybody trusts that it will work. Money isn’t really a thing, like a cheese. It’s a promise that millions of strangers all keep together.',
  'Step two: get some money that isn’t a leaf. “I could use a hand around here,” says Mrs. Bloom. So I sweep the floor with my tail, which I’ve always felt was made for greater things, and {name} washes the big window until it squeaks. It’s hard work, and I only stop to gaze at the cheese nine times. An hour later, she puts two coins in my paw. They’re still warm from her hand. When you’re given money for your work, you’ve earned it. I’ve found money before, once, under a bench. This is different. I find that I’m standing up straighter.',
  'Next door to the shop there’s a bank. “We keep your money safe,” says the woman at the desk. “We also lend some of it to people who need it, perhaps to buy a house or start a bakery. They pay it back bit by bit, plus a little extra. That extra is called interest, and if you leave your savings with us, you get some of it, too.” So money can have babies, if you leave it alone for long enough! I ask whether they would also look after a cheese. They would not. I explain that a good cheese gains interest as well, chiefly from me. They still would not.',
  'A man comes into the shop for milk. He doesn’t count out any coins. He only holds up a card. Beep! “Stop! He didn’t pay!” I whisper. “He did,” says {name}. “The card sent a message to his bank, and the bank moved his money over to the shop.” It turns out that most of the money in the world today isn’t coins or paper at all. It’s numbers in computers, zipping from one list to another. First a shell, then a coin, then a piece of paper, and now a beep! But a card isn’t magic. If you beep too often, your money runs out just the same. It just does it more quietly.',
  'Mrs. Bloom is writing in a big book. “Some of what I earn goes to the town and the country,” she says. “That’s called tax.” I hide my coins behind my back. “Nobody could buy a whole road alone,” she goes on, “or a hospital. So everybody puts in a part, and together we pay for roads, schools, the library and the fire truck. Then they belong to all of us.” People often disagree about how much tax is fair, and what to spend it on, and that’s one of the things they vote about. I bring my coins out again. So a tiny part of that fire truck is mine? I would like it to be the bell.',
  'Step three is the hardest step in any plan: wait. {name} lines up three jars on the shelf. One says SPEND, one says SAVE and one says SHARE, and I put a little in each. Every afternoon, we sweep and wash, and every afternoon, the SAVE jar goes clink. By Wednesday, I could have bought four small, dull crackers, immediately, with no waiting at all. I think about those crackers for a long time. A small thing now, or a big thing later? It’s the hardest question there is about money, and nobody can answer it for you. Then I go over to the window, where the cheese is, and I wave.',
  'And then it’s Friday. I empty the SAVE jar onto the counter, and I count out loud, slowly, so that everybody can enjoy it. One, two, three, four, FIVE. Mrs. Bloom lifts the great golden cheese out of the window and lowers it into my arms. I fall over backward, and I don’t mind in the least. I swept for this cheese. I waited for this cheese. I said no to four crackers for this cheese. The SHARE jar goes to the animal shelter down the road, and I carry that one in myself. It’s surprising how heavy a small jar can be, and how light you feel on the way back.',
  'We sit on the step in the sun, and I cut the very first slice for {name}. It’s the best cheese in the world, and I believe that’s partly because of the sweeping. Then a sparrow hops up, dragging a large red strawberry by its leaves. She looks at my cheese. She looks at me. “Swap?” she says. After everything I’ve learned about shells and coins and paper and banks and beeps! I’m practically an expert. I should explain to her about the trouble with bartering. I look at the strawberry. It really is extremely red. “Oh, all right,” I say. “Swap.” She had what I wanted, and I had what she wanted, on the very same day. It does happen.',
];

export default {
  id: 'how-to-buy-a-cheese',
  title: 'How to Buy a Cheese',
  mood: 'daytime',
  genre: 'howWorldWorks',
  voice: 'how-to',
  touches: ['silly-food', 'ask-why'],
  blurb:
    'Cheddar the mouse wants the giant cheese in the shop window, and all he has is an umbrella. With {name}’s help, his plan goes from swapping to shells, coins, banks and a very full jar.',
  lesson:
    'True facts: why people invented money, from shells to coins to paper to cards; what earning, banks and taxes are; and why waiting and saving can be worth it.',
  artStyle:
    'Funny, warm gouache with thick, creamy brush marks, like a painted shop sign: a small market town in butter yellow, cheese gold, brick and forest green, with a cream background and hand-painted labels without real words. The pages about long ago become little museum displays in frames of gold paint. Cheddar is a small round tan mouse with big pink ears and a pencil behind one ear, always a bit too excited. The cheese glows on every page where it appears.',
  scenes: [
    'Cheddar with his nose pressed to a shop window, a giant golden wheel of cheese glowing behind the glass; the child beside him holding an umbrella.',
    'Inside the shop: Cheddar opening a big umbrella in front of Mrs. Bloom, a kind gray-haired shopkeeper pointing down at her old shoes with holes.',
    'A busy picture of the town: Cheddar and the child running from a shoemaker’s shop to a market stall where an egg lady happily takes the umbrella.',
    'Evening outside the dark, closed shop: Cheddar holding a pair of ladies’ shoes and staring through the glass at the cheese.',
    'Cheddar lying flat on his back on the sidewalk; the child sitting beside him, drawing arrows between a shoe, an egg, an umbrella and a cheese with chalk.',
    'A golden frame showing ancient China: people at a riverside market paying for fish with small shiny shells; Cheddar and the child peeking in from the edge.',
    'A golden frame showing ancient Lydia: a craftsman hammering a lion’s head picture onto a small lump of gold and silver; a row of shining coins.',
    'A golden frame showing old China: a merchant on a mountain path with a folded paper note, smiling, while another merchant’s donkey sinks under heavy bags of coins.',
    'Cheddar proudly holding out a green leaf at the counter; Mrs. Bloom laughing; the child holding up a paper note to the light.',
    'Cheddar sweeping the floor with his tail in a cloud of dust; the child washing the big window; two coins waiting on the counter.',
    'A tidy little bank with a round safe door; a woman at a high desk shaking her head as Cheddar holds up a drawing of a cheese.',
    'A man with a bottle of milk holding a card over a small machine; Cheddar pointing in alarm; the child calming him down.',
    'A view of the whole town: a road being mended, a library, a school and a red fire truck; Cheddar hugging the truck’s shiny bell.',
    'Three glass jars on a shelf with coins inside, one much fuller than the others; Cheddar on tiptoe dropping a coin in; the cheese in the window behind.',
    'Cheddar tipping over backward with the giant cheese in his arms; five coins on the counter; Mrs. Bloom and the child clapping.',
    'Cheddar and the child on the shop step in the sun with slices of cheese; a sparrow offering a big red strawberry.',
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
      ask: 'What would {name} pick to use as money: smooth stones, or shiny shells?',
      options: [
        {
          icon: '🪨',
          label: 'Smooth stones',
          line: '{name} picks smooth stones. They last a long time, but they’re heavy to carry!',
        },
        {
          icon: '🐚',
          label: 'Shiny shells',
          line: '{name} picks shiny shells. They’re pretty, and they’re light!',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'We have the cheese! What should {name} and I have with it: grapes, or warm bread?',
      options: [
        {
          icon: '🍇',
          label: 'Grapes',
          line: '{name} brings a big bunch of grapes to go with the cheese. Very good idea!',
        },
        {
          icon: '🍞',
          label: 'Warm bread',
          line: '{name} brings some warm bread to go with the cheese. Very good idea!',
        },
      ],
    },
  ],
} satisfies StarterStory;
