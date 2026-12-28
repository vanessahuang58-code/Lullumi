import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Green, green, green. Perfect!',
  'POP! Yellow! “Hello!”',
  '“STOP!” says {name}.',
  'Bang! Judge Mole is here.',
  '“Green! Not YELLOW!”',
  '“Bzzz. I was SO hungry.”',
  'Bird! Rabbit! Worm! “Me too!”',
  '“But it’s MY lawn!”',
  '“Who visits you?” “Nobody.”',
  'The snails think. Slowly.',
  '“Half and half!”',
  'A circle! Pat, pat, pat.',
  'More flowers! Buzz, buzz!',
  'Dandy is white! Puffy!',
  'One, two, three... PUFF!',
  'POP! “Hello!” Come in!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mr. Prout has a perfect lawn. It’s green, and it’s flat, and he cuts it with nail scissors. Nobody’s allowed to walk on it. {name} looks over the fence. It’s very, very quiet in there.',
  'One spring morning, there’s a POP. Right in the middle of the lawn, there’s a dandelion! It’s bright yellow. “Hello!” it says. “I’m Dandy.” Mr. Prout drops his tea. “OUT!” he shouts.',
  '“STOP!” says {name}. Mr. Prout stops. “It didn’t ask if it could live here,” he says. “You didn’t ask if I could stay,” says Dandy. “I want a lawyer.” And Dandy looks at {name}.',
  'So they go to court, behind the shed. Judge Mole has a curly wig. Twelve snails sit in a row to listen. BANG! goes the trowel. “This is Prout against Dandelion,” says the judge. “Who’ll go first?”',
  'Mr. Prout goes first. He’s made a picture. It’s a big green square, with one yellow dot. “Look at it!” he says. “It spoils EVERYTHING. It’s no use to anybody!” The snails all look at the dot. It’s a nice dot.',
  '“I’d like to ask a bee,” says {name}. In comes a bee. She looks tired. “What did you eat this spring?” asks {name}. “Nothing,” says the bee. “There weren’t any flowers yet. Then there was Dandy.”',
  'Next comes a finch. “I eat the seeds,” she says. Next comes a rabbit. “I eat the leaves,” he says. Next comes a worm. “The long root makes the hard ground soft,” he says. “I can get in!”',
  '“But it’s MY lawn!” says Mr. Prout. “I look after it all by myself. It’s all that I’ve GOT!” Everybody goes quiet. Mr. Prout looks surprised. He hadn’t meant to say that.',
  '“Mr. Prout,” says {name}, “who comes to your garden?” “Nobody,” says Mr. Prout. “There’s a sign.” “And who came this morning?” says {name}. Mr. Prout looks at the bee, and the finch, and the rabbit. “Oh,” he says.',
  'Now the snails have to decide. They put their shells together, and whisper. It takes a long time. They’re snails. Judge Mole has a nap. {name} holds Dandy’s teacup. At last, a snail puts up one eye. “We’ve decided,” she says.',
  '“Mr. Prout can keep his lawn,” says the snail. “And Dandy can stay. There’ll be a circle in the middle for flowers. The rest is grass.” BANG! goes the trowel. “And take down the sign,” says the judge.',
  '{name} gets a stick and some string, and draws a circle. Mr. Prout digs a little hole, and he puts Dandy back. Pat, pat, pat. “Mind my root,” says Dandy. “I AM minding it,” says Mr. Prout.',
  'Then there’s a daisy. Then there’s some clover. The bee brings her sisters. Now there’s a buzz, and a chirp, and a munch. “Eleven bees,” says Mr. Prout. He writes it down in a book. He sounds quite proud.',
  'One day, Dandy isn’t yellow. Dandy’s white, and round, and fluffy. “Are you ILL?” cries Mr. Prout. “No,” says Dandy. “I’m ready. These are my seeds. Somebody has to blow. Then they all fly off, and find a new place.”',
  '“You do it,” says {name}. “No, both of us,” says Mr. Prout. One, two, three. PUFF! Up they go! There are hundreds of them, like little white stars. They float over the fence, and over the roofs, and over the town.',
  'It’s Earth Day again. There’s a new sign on the lawn. BEES WELCOME, it says. YOU TOO. {name} is there for tea. Then the lady at number nine comes running. “There’s a yellow thing on my lawn!” she says. “It’s asking for a LAWYER!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mr. Prout, next door, has a perfect lawn. It’s perfectly square, and it’s perfectly green, and he trims it with nail scissors. Nobody is allowed to walk on it. Nothing else lives there. {name} looks over the fence. It’s very quiet.',
  'Then, one morning in spring, there’s a POP. There, in the exact middle of the lawn, is a dandelion, as yellow as an egg. “Good morning!” it says. “I’m Dandy. Lovely spot.” Mr. Prout drops his tea. “OUT!” he says.',
  '“STOP!” says {name}. The spade stops. “It never asked if it could move in,” says Mr. Prout. “YOU never asked why I came,” says Dandy, and folds both leaves. “I’d like a lawyer, please.” Everybody looks at {name}.',
  'So there’s a court, on Earth Day, behind the shed. Judge Mole sits on a flowerpot, in a curly wig. Twelve snails have come to listen, and to decide. Dandy stands in a teacup. BANG! goes the trowel. “Prout against Dandelion,” says the judge. “Who’s first?”',
  'Mr. Prout goes first. He’s made a chart. It’s a big green square, with one yellow dot in the middle. “There!” he says. “It spoils the whole thing. And what’s it FOR? It’s no use to anybody.” The snails look at the chart. One of them nods. {name} gulps.',
  '“I’d like to call a bee,” says {name}. A bee comes in, with an empty lunchbox. “I woke up in March,” says the bee. “I was so hungry. There weren’t any roses. There weren’t any beans. I flew over nine gardens, and there wasn’t one flower.” “And then?” says {name}. “Then there was Dandy,” says the bee.',
  'Next comes a finch. “I have the seeds for lunch,” she says. Next comes a rabbit. “I have the leaves,” he says. “Quite nice with dew.” And then there’s a worm, in a tiny hard hat. “It’s the root,” says the worm. “It’s a long one. It goes right down, and it makes hard ground soft.”',
  '“That’s all very well,” says Mr. Prout, “but it’s MY lawn! I water it. I trim it. I talk to it. It’s all that I’ve GOT!” And then it’s very quiet. Mr. Prout looks as surprised as anybody. He hadn’t meant to say that bit.',
  '“Mr. Prout,” says {name}, “who comes to see you in your garden?” “Nobody,” says Mr. Prout. “There’s a sign.” “And who came today?” says {name}. Mr. Prout looks around. There’s the bee, and the finch, and the rabbit, and the worm, and {name}. “Oh,” says Mr. Prout.',
  'Now the jury has to decide. The snails put their shells together, and whisper. It takes them a long time. They’re snails. The judge has a nap. The sun goes down a bit. {name} holds the teacup, and waters Dandy. Then, at last, one snail puts up an eye. “We’ve decided,” she says.',
  '“It IS Mr. Prout’s lawn,” says the snail, “so he keeps it. But the middle bit’s for Dandy. A circle, about so big. No scissors in the circle.” BANG! goes the trowel. “That’s fair,” says the judge. “And that sign’s got to go.” Everybody looks at Mr. Prout.',
  '{name} ties some string to a stick, and draws a perfect circle. Mr. Prout is on his hands and knees in the middle of his own lawn. He digs a hole, and he puts Dandy in. Pat, pat, pat. “Mind my root,” says Dandy. “I AM minding it,” says Mr. Prout. “Do hold still.”',
  'By May, there’s a daisy in the circle, and then some clover. The bee brings all of her sisters. It isn’t quiet any more. There’s a buzz, and a chirp, and a munch. “Eleven bees today,” Mr. Prout tells {name}, over the fence. He’s got a special notebook for them.',
  'One morning, Dandy isn’t yellow any more. Dandy’s white, and as round as a moon. “Are you ILL?” cries Mr. Prout. “I’ll get a blanket!” “I’m not ill,” says Dandy. “I’m ready. Every one of these is a seed, with its own little parachute. All that I need is a good puff.”',
  '“You do it,” says {name}. “We’ll both do it,” says Mr. Prout. They kneel down, and take a big breath. One. Two. Three. PUFF! Up go the seeds, hundreds of them, like tiny white stars. They sail over the fence, and the roofs, and all of the other green gardens.',
  'When Earth Day comes around again, there’s a new sign on the lawn. BEES WELCOME, it says. THAT MEANS YOU. {name} has come for tea, and so has the mole. Then the gate bangs. It’s the lady from number nine. “There’s something YELLOW on my lawn!” she says. “And it wants a LAWYER!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mr. Prout, next door, has a perfect lawn. It’s perfectly square, and it’s perfectly green, and he trims it with nail scissors, one blade at a time. There’s a sign that says KEEP OFF, and there’s another sign that says THAT MEANS YOU. {name} looks over the fence. It’s a very quiet sort of garden.',
  'Then, one morning in spring, there’s a very small POP. There, in the exact middle of the perfect lawn, is a dandelion, as yellow as an egg. “Good morning!” it says. “I’m Dandy. Lovely spot you’ve got here. A bit green.” Mr. Prout drops his tea. “OUT!” he shouts. “Out, out, OUT!”',
  '“STOP!” says {name}. The spade stops, just above the ground. “It never even asked if it could move in,” says Mr. Prout. “Well, YOU never asked why I came,” says Dandy, folding both leaves. “I know my rights. I’d like a lawyer, please.” Nobody else is there. So they both look at {name}.',
  'So there’s a court, on Earth Day, in the yard behind the shed. Judge Mole sits up on a flowerpot, in a curly wig. Twelve snails are the jury, and they’re the ones who’ll decide. They started coming on Sunday. Dandy stands in a teacup, roots and all. BANG! goes the trowel. “Prout against Dandelion,” says the judge. “Who’s first?”',
  'Mr. Prout goes first. He’s brought a chart. It’s a big green square, with one yellow dot in the middle. “There!” he says. “I ask you! It spoils the whole thing. And what is it FOR? It’s no use to anybody at all.” He’s very good at this. The snails look at the chart, and some of them nod, slowly. Dandy droops. {name} gulps.',
  '“I’d like to call a bee,” says {name}. A bee comes in, with an empty lunchbox. “I woke up in March,” says the bee. “I hadn’t eaten since the fall. But it’s too early for roses, in March, and it’s too early for beans. I flew over nine gardens, all of them green, and there was nothing to eat.” “And then what?” says {name}. “And then,” says the bee, and she wipes her nose, “there was Dandy.”',
  'Next comes a finch. “I have the seeds for lunch,” she says. Next comes a rabbit. “I have the leaves,” he says. “They’re very good with a bit of dew.” And then there’s a worm, in a tiny hard hat. “It’s the ROOT that you want to look at,” says the worm. “It goes straight down, as long as your arm. It breaks up the hard ground, and that lets the rain in. And me.”',
  '“That’s all very well,” says Mr. Prout, going red, “but it’s MY lawn! I water it. I trim it. I say goodnight to it. It’s all that I’ve GOT!” And then it’s very quiet. Mr. Prout looks as surprised as anybody. He hadn’t meant to say that bit out loud. {name} puts down the leaf, and looks at him properly.',
  '“Mr. Prout,” says {name}, “who comes to see you in your garden?” “Nobody,” says Mr. Prout. “There’s a sign.” “And who came today?” says {name}. Mr. Prout looks around the court. There’s a bee, and a finch. There’s a rabbit, and a worm, and twelve snails, and a mole. There’s {name}. He counts them, twice. “Oh,” says Mr. Prout.',
  'Now the jury has to decide. The snails put all of their shells together, and whisper. It takes a very long time, as they’re snails. The judge has a nap. The shadows get longer. Mr. Prout gives Dandy some water, and hopes that nobody saw him. {name} saw him. Then, at last, one snail puts up an eye. “We’ve decided,” she says.',
  '“It IS Mr. Prout’s lawn,” says the snail, “and he looks after it nicely. So he keeps it. But the middle bit is for Dandy. It’s a circle, about so big, and there are no scissors allowed in it.” BANG! goes the trowel. “That’s fair,” says Judge Mole. “And that sign has got to go.” Everybody looks at Mr. Prout. He looks at Dandy. “A circle?” he says. “I do like a circle.”',
  '{name} ties some string to a stick, and draws a perfect circle. And Mr. Prout gets down on his hands and knees, in the middle of his own lawn, in his good trousers. He digs a hole, and he puts Dandy in, and he fills it up with his fingers. Pat, pat, pat. “Mind my root,” says Dandy. “I AM minding it,” says Mr. Prout. “Do hold still.” It’s the longest talk that he’s had all year.',
  'By May, there’s a daisy in the circle, and then there’s some clover. The bee brings all of her sisters. It isn’t quiet any more. There’s a buzz, and a chirp, and a munch, munch, munch. “Eleven bees today,” Mr. Prout tells {name}, over the fence. He’s got a notebook for them, with a ruler line under each day. “It was only nine on Tuesday. I think that word’s getting around.”',
  'One morning, Dandy isn’t yellow any more. Dandy’s gone white, and as round as a moon. “Are you ILL?” cries Mr. Prout, running out in his slippers. “I’ll get a blanket!” “I’m not ill,” says Dandy. “I’m READY. Every one of these is a seed, and it’s got its own little parachute. I just need somebody to give me a good puff.” Mr. Prout sits down on the grass. “And then you’ll be gone,” he says.',
  '“You do it,” says {name}. “We’ll both do it,” says Mr. Prout. So they kneel down, nose to nose, and take a big breath. One. Two. Three. PUFF! Up go the seeds, hundreds of them, like tiny white stars. They sail over the fence, and over the rooftops, and over nine other perfect, green gardens. “Oh, dear,” says Mr. Prout, very happily.',
  'When Earth Day comes around again, there’s a new sign on the lawn. COME IN, it says, and there’s another one that says THAT MEANS YOU. {name} has come for tea, and so has the mole. There aren’t enough cups. Then the gate bangs. It’s the lady from number nine, all out of breath. “There’s something YELLOW on my lawn!” she says. “And it says that it wants a LAWYER!” {name} puts down the cake.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mr. Prout, next door, has a perfect lawn. It’s perfectly square, and it’s perfectly green, and he trims it with nail scissors, one blade at a time. There’s a sign that says KEEP OFF, and there’s another one that says THAT MEANS YOU. Even the worms go around. {name} looks over the fence. It’s a very quiet sort of garden. You can’t hear one single thing.',
  'Then, one morning in spring, there’s a very small POP. There, in the exact middle of the perfect lawn, is a dandelion, as yellow as an egg. “Good morning!” it says. “I’m Dandy. Lovely spot you’ve got here. It’s a bit green, but we can fix that.” Mr. Prout drops his tea. “OUT!” he shouts. “Out, out, OUT!” And he goes to get the big spade.',
  '“STOP!” says {name}. The spade stops, just above the ground. “It never even asked if it could move in,” says Mr. Prout. “Well, YOU never asked why I came,” says Dandy, folding both leaves. “I know my rights. I’d like a lawyer, please.” A lawyer is somebody who speaks up for you, when there’s an argument. Nobody else is there. So they both look at {name}.',
  'So there’s a court, on Earth Day, in the yard behind the shed. Judge Mole sits up on a flowerpot, in a curly wig. Twelve snails are the jury, and they’re the ones who’ll decide. They started coming on Sunday, to be on time. Dandy stands in a teacup, roots and all, looking brave. BANG! goes the trowel. “Prout against Dandelion,” says the judge. “No chewing in the jury. Who’s first?”',
  'Mr. Prout goes first. He’s brought a chart. It’s a big green square, with one yellow dot in the middle. “There!” he says. “I ask you! It spoils the whole thing. And what is it FOR? A rose has a nice smell. A bean is a bean. But THAT is no use to anybody at all.” He’s very good at this. The snails look at the chart, and some of them nod, slowly. Dandy droops over the edge of the teacup. {name} gulps.',
  '“I’d like to call a bee,” says {name}. A bee comes in, with an empty lunchbox. “I woke up in March,” says the bee. “I hadn’t eaten since the fall. But it’s too early for roses, in March, and it’s too early for beans. I flew over nine gardens, all of them green, and all of them perfect. Have you ever tried to eat perfect?” “And then what?” says {name}. “And then,” says the bee, and she wipes her nose, “there was Dandy, with the light on.”',
  'Next comes a finch. “I have the seeds for lunch,” she says. Next comes a rabbit. “I have the leaves,” he says. “They’re very good with a bit of dew.” And then there’s a worm, in a tiny hard hat. “It’s the ROOT that you want to look at,” says the worm. “It goes straight down, as long as your arm. It breaks up the hard ground, and that lets the rain in. And me. I couldn’t get into that lawn with a hammer.” {name} is running out of leaf to write on.',
  '“That’s all very well,” says Mr. Prout, going red, “but it’s MY lawn! I water it. I trim it. I say goodnight to it. It’s all that I’ve GOT!” And then it’s very quiet. Mr. Prout looks as surprised as anybody. He hadn’t meant to say that bit out loud. {name} was just about to win. But {name} puts down the leaf, and looks at him properly, for the first time all day.',
  '“Mr. Prout,” says {name}, “who comes to see you in your garden?” “Nobody,” says Mr. Prout. “There’s a sign.” “And who came today?” says {name}. Mr. Prout looks around the court. There’s a bee, and a finch. There’s a rabbit, and a worm, and twelve snails, and a mole in a wig. There’s {name}, in the wrong size of clothes. He counts them, twice. “Oh,” says Mr. Prout. “They came about the dandelion,” says {name}. “But they came.”',
  'Now the jury has to decide. The snails put all of their shells together, and whisper. It takes a very long time, as they’re snails. The judge has a nap. The shadows get longer. Dandy’s going a bit yellow around the leaves. So Mr. Prout gives the teacup some water, and hopes that nobody saw him. {name} saw him, and doesn’t say so. Then, at last, one snail puts up an eye. “We’ve decided,” she says. “We think.”',
  '“It IS Mr. Prout’s lawn,” says the snail, “and he looks after it nicely. So he keeps it. But the middle bit is for Dandy. It’s a circle, about so big, and there are no scissors allowed in it.” BANG! goes the trowel. “That’s fair,” says Judge Mole, waking up. “And that sign has got to go.” Everybody looks at Mr. Prout. He looks at Dandy, and Dandy looks at him. “A circle?” says Mr. Prout. “Well. It would have to be a very neat circle.”',
  '{name} ties some string to a stick, and draws a perfect circle. And Mr. Prout gets down on his hands and knees, in the middle of his own lawn, in his good trousers. He digs a hole, and he puts Dandy in, and he fills it up with his fingers. Pat, pat, pat. “Mind my root,” says Dandy. “I AM minding it,” says Mr. Prout. “Do hold still.” “You’ve got nice cold hands,” says Dandy. It’s the longest talk that he’s had all year.',
  'By May, there’s a daisy in the circle, and then there’s some clover. The bee brings all of her sisters. It isn’t quiet any more. There’s a buzz, and a chirp, and a munch, munch, munch. “Eleven bees today,” Mr. Prout tells {name}, over the fence. He’s got a notebook for them, with a ruler line under each day. “It was only nine on Tuesday. I think that word’s getting around. The one with the bad wing had seconds.” The lawn’s still perfect. It’s just got something in it to look at.',
  'One morning, Dandy isn’t yellow any more. Dandy’s gone white, and as round as a moon. “Are you ILL?” cries Mr. Prout, running out in his slippers. “I’ll get a blanket!” “I’m not ill,” says Dandy. “I’m READY. Every one of these is a seed, and it’s got its own little parachute. I just need somebody to give me a good puff.” Mr. Prout sits down on the grass. He’s never sat on it before. “And then you’ll be gone,” he says. “Oh, no,” says Dandy. “I’ve got that root.”',
  '“You do it,” says {name}. “We’ll both do it,” says Mr. Prout. So they kneel down, nose to nose, and take a big breath. One. Two. Three. PUFF! Up go the seeds, hundreds of them, like tiny white stars. They sail over the fence, and over the rooftops, and over nine other perfect, green gardens. Everybody comes out to see. “Oh, dear,” says Mr. Prout, very happily. “There’ll be some letters about this.”',
  'When Earth Day comes around again, there’s a new sign on the lawn. COME IN, it says, and there’s another one that says THAT MEANS YOU. {name} has come for tea, and so has the mole, and there aren’t enough cups. Mr. Prout has had to buy some. Then the gate bangs. It’s the lady from number nine, all out of breath. “There’s something YELLOW on my lawn!” she says. “It just went POP! And it says that it wants a LAWYER!” {name} puts down the cake. “I’ll get my coat,” says Mr. Prout.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Mr. Prout, next door, has a perfect lawn. It’s perfectly square, and it’s perfectly green, and he trims it with nail scissors, one blade at a time, and then he says goodnight to it. There’s a sign that says KEEP OFF, and there’s another one that says THAT MEANS YOU. Even the worms go around. {name} looks over the fence. It’s a very quiet sort of garden. You can’t hear one single thing, and after a while, you notice yourself listening for it.',
  'Then, one morning in spring, there’s a very small POP. There, in the exact middle of the perfect lawn, is a dandelion, as yellow as an egg. “Good morning!” it says. “I’m Dandy. Lovely spot you’ve got here. It’s a bit green, but we can fix that.” Mr. Prout drops his tea. “OUT!” he shouts. “Out, out, OUT!” He hasn’t shouted so much in years. It frightens a pigeon. Then he goes to get the big spade.',
  '“STOP!” says {name}. The spade stops, just above the ground. “It never even asked if it could move in,” says Mr. Prout. “Well, YOU never asked why I came,” says Dandy, folding both leaves. “I know my rights. I’d like a lawyer, please.” A lawyer is somebody who speaks up for you, when there’s an argument, and knows where to stand while they do it. {name} doesn’t know where to stand. But nobody else is there. So they both look at {name}.',
  'So there’s a court, on Earth Day, in the yard behind the shed. Judge Mole sits up on a flowerpot, in a curly wig. Twelve snails are the jury, and they’re the ones who’ll decide. They started coming on Sunday, to be on time, and one of them is still on his way. Dandy stands in a teacup, roots and all, looking brave, and a bit limp. BANG! goes the trowel. “Prout against Dandelion,” says the judge. “No chewing in the jury. Who’s first?”',
  'Mr. Prout goes first. He’s brought a chart. It’s a big green square, with one yellow dot in the middle. “There!” he says. “I ask you! It spoils the whole thing. And what is it FOR? A rose has a nice smell. A bean is a bean. But THAT is no use to anybody at all.” He’s very good at this. The snails look at the chart, and some of them nod, which takes them about a minute. Dandy droops over the edge of the teacup. {name} gulps. No use to anybody, writes {name}, on a leaf. Is that true?',
  '“I’d like to call a bee,” says {name}. A bee comes in, with an empty lunchbox. “I woke up in March,” says the bee. “I hadn’t eaten since the fall. But it’s too early for roses, in March, and it’s too early for beans. I flew over nine gardens, all of them green, and all of them perfect. Have you ever tried to eat perfect?” Somebody in the jury sniffs. “And then what?” says {name}. “And then,” says the bee, and she wipes her nose, “there was Dandy, with the light on. Like a cafe.”',
  'Next comes a finch. “I have the seeds for lunch,” she says. Next comes a rabbit. “I have the leaves,” he says. “They’re very good with a bit of dew.” And then there’s a worm, in a tiny hard hat. “It’s the ROOT that you want to look at,” says the worm. “It goes straight down, as long as your arm. It breaks up the hard ground, and that lets the rain in. And me. I couldn’t get into that lawn with a hammer.” “Is this true?” says the judge. “I’m a worm,” says the worm. “I don’t make things up. I haven’t got the time.” {name} is running out of leaf to write on.',
  '“That’s all very well,” says Mr. Prout, going red, “but it’s MY lawn! I water it. I trim it. I say goodnight to it. It’s all that I’ve GOT!” And then it’s very quiet. Mr. Prout looks as surprised as anybody. He hadn’t meant to say that bit out loud. {name} was just about to win. You can feel it, when you’re about to win. But {name} puts down the leaf, and looks at him properly, for the first time all day. He’s got one teacup. He’s lent it to the dandelion.',
  '“Mr. Prout,” says {name}, “who comes to see you in your garden?” “Nobody,” says Mr. Prout. “There’s a sign.” “And who came today?” says {name}. Mr. Prout looks around the court. There’s a bee, and a finch. There’s a rabbit, and a worm, and twelve snails (the last one’s just got in), and a mole in a wig. There’s {name}. He counts them, twice. He can’t remember when he last had to count. “Oh,” says Mr. Prout. “They came about the dandelion,” says {name}. “But they came.”',
  'Now the jury has to decide. The snails put all of their shells together, and whisper. It takes a very long time, as they’re snails, and one of them wants to start again from the beginning. The judge has a nap. The shadows get longer. Dandy’s leaves are starting to hang down. So Mr. Prout gives the teacup some water, not too much, and hopes that nobody saw him. {name} saw him, and doesn’t say so. Then, at last, one snail puts up an eye. “We’ve decided,” she says. “We think.”',
  '“It IS Mr. Prout’s lawn,” says the snail, “and he looks after it nicely, and nobody ever told him so, and we thought that somebody should. So he keeps it. But the middle bit is for Dandy. It’s a circle, about so big, and there are no scissors allowed in it.” BANG! goes the trowel. “That’s fair,” says Judge Mole, waking up. “And that sign has got to go.” Everybody looks at Mr. Prout. He looks at Dandy, and Dandy looks at him. “A circle?” says Mr. Prout. “Well. It would have to be a very neat circle.”',
  '{name} ties some string to a stick, and draws a perfect circle. And Mr. Prout gets down on his hands and knees, in the middle of his own lawn, in his good trousers. He digs a hole, and he puts Dandy in, and he fills it up with his fingers. Pat, pat, pat. “Mind my root,” says Dandy. “I AM minding it,” says Mr. Prout. “Do hold still.” “You’ve got nice cold hands,” says Dandy. “Thank you,” says Mr. Prout. “It’s the scissors.” It’s the longest talk that he’s had all year, and he has a good deal more to say.',
  'By May, there’s a daisy in the circle, and then there’s some clover. The bee brings all of her sisters. It isn’t quiet any more. There’s a buzz, and a chirp, and a munch, munch, munch. “Eleven bees today,” Mr. Prout tells {name}, over the fence. He’s got a notebook for them, with a ruler line under each day. “It was only nine on Tuesday. I think that word’s getting around. The one with the bad wing had seconds.” The lawn’s still perfect, all around the edge. It’s just got something in it to look at. It’s like a plate, when somebody’s finally put the food on.',
  'One morning, Dandy isn’t yellow any more. Dandy’s gone white, and as round as a moon. “Are you ILL?” cries Mr. Prout, running out in his slippers. “I’ll get a blanket!” “I’m not ill,” says Dandy. “I’m READY. Every one of these is a seed, and it’s got its own little parachute. I just need somebody to give me a good puff.” Mr. Prout sits down on the grass. He’s never sat on it before. It’s quite comfortable. “And then you’ll be gone,” he says. “Oh, no,” says Dandy. “I’ve got that root. You couldn’t get rid of me with a spade.” They both think about that, and they both laugh.',
  '“You do it,” says {name}. “We’ll both do it,” says Mr. Prout. So they kneel down, nose to nose, and take a big breath. One. Two. Three. PUFF! Up go the seeds, hundreds of them, like tiny white stars. They sail over the fence, and over the rooftops, and over nine other perfect, green gardens, where nobody has seen a bee in years. Doors open. Everybody comes out to look. “Oh, dear,” says Mr. Prout, very happily. “There’ll be some letters about this.”',
  'When Earth Day comes around again, there’s a new sign on the lawn. COME IN, it says, and there’s another one that says THAT MEANS YOU. {name} has come for tea, and so has the mole, and there aren’t enough cups. Mr. Prout has had to buy some. Then the gate bangs. It’s the lady from number nine, all out of breath, and she’s got a spade. “There’s something YELLOW on my lawn!” she says. “It just went POP! And it says that it wants a LAWYER!” {name} puts down the cake. Mr. Prout puts down the spade for her, very gently. “Tell it that we’re coming,” he says. “And somebody had better go and wake the snails.”',
];

export default {
  id: 'earth-day-garden',
  title: 'The Dandelion Goes to Court',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'For Earth Day. Mr. Prout has a perfect lawn, and a dandelion right in the middle of it. He wants it gone. The dandelion wants a lawyer. {name} takes the case, and the first witness is a bee.',
  lesson:
    'Something that looks like a nuisance to one person can be breakfast, medicine or home to somebody else.',
  artStyle:
    'Crisp, comic picture-book art in ink line and bright spring watercolor: a perfectly square, perfectly green lawn trimmed with nail scissors, Mr. Prout, a thin man in a green cardigan with a tiny pair of scissors in his pocket, Judge Mole in a curly white wig on an upturned flowerpot, and Dandy, one bright yellow dandelion with a stubborn little face, sitting on a teacup in the dock. A courtroom made of garden things: a wheelbarrow bench, a row of snail jurors. Fresh greens, butter yellow, sky blue.',
  scenes: [
    'A perfectly square green lawn with not one flower; Mr. Prout measuring it with a ruler, the child looking over the fence.',
    'One bright yellow dandelion with a stubborn face in the exact center of the lawn; Mr. Prout frozen in horror with his teacup.',
    'The child leaping between the spade and the dandelion, one hand up; Dandy with leaf arms folded.',
    'A garden courtroom: Judge Mole in a white wig on a flowerpot banging a trowel, twelve snails in a row, Dandy standing in a teacup.',
    'Mr. Prout before the judge pointing at a big chart that is only a green square with a tiny yellow dot; snails squinting.',
    'A tired, fuzzy bee on a cotton-reel witness stand, holding a tiny empty lunchbox; the child asking questions.',
    'A goldfinch holding a dandelion clock seed, a rabbit chewing, a worm in a hard hat pointing at a drawing of a long root.',
    'Mr. Prout standing, red in the face, arms wide; the snails and animals looking shocked; Dandy small in the teacup.',
    'The child kneeling beside Mr. Prout on the wheelbarrow bench, asking gently; the animals leaning in.',
    'The snail jury in a huddle, shells together; Judge Mole asleep with the wig over his nose; long shadows showing time has passed.',
    'The head snail holding a cabbage leaf with a drawn plan: a square lawn with a round patch in the center; everyone craning to see.',
    'Mr. Prout on his knees planting Dandy back in the lawn center, the child drawing a perfect circle with string and a stick.',
    'A few weeks later: the circle full of dandelions, daisies and clover buzzing with bees and a finch, the lawn around still neat; Mr. Prout with a notebook.',
    'Dandy’s yellow head now a round white puff; Mr. Prout alarmed with a magnifying glass, the child calm.',
    'Mr. Prout and the child on their knees, cheeks puffed, blowing; hundreds of tiny parachutes sailing over the fence and rooftops into a blue sky.',
    'Next spring: the old KEEP OFF sign repainted BEES WELCOME, YOU TOO; animals, neighbors and the child having tea on the lawn; a neighbor running up in alarm holding a teacup.',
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
      ask: 'A lawyer has to look like a lawyer. What should {name} put on: a big coat, or a very serious tie?',
      options: [
        {
          icon: '🧥',
          label: 'A big coat',
          line: '{name} puts on Dad’s coat. The sleeves go down to the ground, and it looks very important.',
        },
        {
          icon: '👔',
          label: 'A serious tie',
          line: '{name} puts on a tie. It has ducks on it, but they’re serious ducks.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: '{name} has one more question. Who should {name} ask first: Mr. Prout, or Dandy?',
      options: [
        {
          icon: '🧓',
          label: 'Mr. Prout',
          line: '{name} walks up to Mr. Prout, and says it softly, because it isn’t that sort of question.',
        },
        {
          icon: '🌼',
          label: 'Dandy',
          line: '{name} looks at Dandy. “Ask HIM,” says Dandy. “Go on. Be nice about it.”',
        },
      ],
    },
  ],
  voice: 'case-file',
  touches: ['grumpy-heart', 'small-outsmarts-big'],
} satisfies StarterStory;
