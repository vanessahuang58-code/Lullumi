import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A hat! Ooh, Monty!',
  'Crunch! Uh-oh.',
  '{name} looks. “Ahem.”',
  'Under the rug. Lump!',
  'It grew! Big as a melon.',
  'Mail it away! It’s BACK.',
  'Bananas for Monty! “Why?”',
  'SO big! No room.',
  '“Who are you for?”',
  'The hat! Oh, Ellie.',
  '“Sorry, BUT...” No, no!',
  'Push! It’s STUCK.',
  '“I’m sorry.” Pfffft! So small.',
  'Monty is sad. Ellie stays.',
  'Party! A flat hat!',
  'Smash! “Ahem.” “Sorry!” Pop.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Ellie. She’s an elephant, and she never forgets anything. This is Monty. He’s got a new hat. It’s tall and yellow, with a paper parrot on top. “It’s for my party on Saturday!” he tells {name}.',
  'On Monday, Monty leaves his hat on Ellie’s chair. Ellie sits down. CRUNCH! She stands up again. The hat is as flat as a pancake. Nobody saw. So Ellie pushes it behind the sofa.',
  '{name} comes to see Ellie. There’s something on the doormat. It’s round and gray and fuzzy, and it’s as small as a pebble. It’s got two eyes. “Ahem,” it says. “What IS it?” asks {name}. “Nothing!” says Ellie, very fast.',
  'Ellie picks up the gray thing, and puts it under the rug. “There,” she says. “All gone!” But now there’s a lump in the rug. {name} looks at the lump. “Ahem,” says the lump.',
  'On Tuesday, the gray thing is as big as a melon. It’s sitting on Ellie’s toast. Monty looks in at the window. “Have you seen my hat?” he asks. “What hat?” says Ellie. And POP! The gray thing gets bigger.',
  'Ellie puts the gray thing in a box. She sticks on eleven stamps, and mails it to the North Pole. By lunchtime, it’s back. It has snow on its head, and it’s even bigger. “Ahem,” it says.',
  'On Wednesday, Ellie gives Monty some bananas. She gives him a lamp. She gives him her kettle. “Thank you!” says Monty. “But what’s it all FOR?” “No reason,” says Ellie. POP! Now the gray thing is as big as an armchair.',
  'On Thursday, it’s as big as a wardrobe. It has a bath, and there’s no water left. It gets into Ellie’s bed. So Ellie sleeps in the sink. “Ahem,” it says in the dark. “What’s for supper?”',
  'On Friday morning, {name} sits down next to it. “What ARE you?” asks {name}. “I’m a Sorry,” it says. “I’m not Ellie’s. I’m for somebody else. She just won’t give me to him.” And it holds out a paper feather.',
  '{name} looks behind the sofa. There’s the hat. It’s very flat. “Oh, Ellie,” says {name}. Ellie puts her ears over her eyes. “It was an accident,” she says. “What if Monty doesn’t want to be my friend any more?”',
  '“Let’s practice,” says {name}. “I’ll be Monty.” Ellie takes a breath. “I’m sorry, BUT you left it on my chair,” she says. The Sorry shakes its head. POP! It gets bigger. “No buts,” says {name}.',
  'They push the Sorry to the door. But it’s too big. It gets stuck! {name} pushes. Ellie pushes. All of the neighbors come out and pull. Then Monty comes to look. “What,” he says, “is THAT?”',
  'Ellie gets down low. She holds out the hat. “I sat on it,” she says. “Then I hid it. I’m sorry.” PFFFFFT! The Sorry gets small, and small, and small. Now it’s as little as a pea. It hops into Monty’s hand.',
  'Monty doesn’t smile. He strokes the parrot. “I really liked this hat,” he says. He’s sad. Ellie doesn’t run away. She sits down next to him, and so does {name}. After a while, she says, “Can I help you to mend it?”',
  'On Saturday, it’s party time! The hat isn’t tall now. It’s wide and flat, and the parrot is lying on its side. “He’s having a rest,” says Monty. Everybody wants a hat like that. So {name} asks Ellie to sit on some more. CRUNCH!',
  'After the party, Monty helps to wash up. SMASH! There goes Ellie’s best teapot. Everybody looks at the doormat. There’s something small and gray on it. “Ahem,” it says. “I broke your teapot! I’m sorry!” says Monty. And pop! It’s gone. {name} never even has to get the soup.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ellie the elephant never forgets anything. She knows what {name} had for lunch last Tuesday. Her best friend is Monty, who has a new hat. It’s tall and yellow, with a paper parrot on top. “It’s for my party on Saturday,” he says.',
  'On Monday, Monty comes for tea, and leaves his hat on a chair. Ellie sits down for a little rest. CRUNCH. She gets up, very slowly. The hat is as flat as a pancake. Ellie looks left. She looks right. Then she pushes it behind the sofa.',
  'A bit later, {name} knocks at the door. There’s something small on the doormat. It’s round, and gray, and fuzzy, and no bigger than a pebble. It has two eyes. “Ahem,” it says. “What IS that?” asks {name}. “Nothing,” says Ellie, much too fast.',
  'Ellie picks up the little gray thing, and lifts the rug, and pops it underneath. “There,” she says. “What a nice, flat rug.” It isn’t flat. There’s a lump right in the middle. {name} looks at the lump. “Ahem,” says the lump.',
  'On Tuesday, the gray thing is as big as a melon, and it’s sitting on Ellie’s toast. Monty puts his head in at the window. “Has anybody seen my hat?” “What hat?” says Ellie. POP! The gray thing gets bigger, right there on the plate. {name} sees it happen.',
  'So Ellie puts the gray thing in a box, with eleven stamps on it, and mails it to the North Pole. “That’s THAT,” she says. By lunchtime, there’s a knock. It’s back. It has snow on its head, and it’s bigger. “Ahem,” it says.',
  'On Wednesday, Ellie takes Monty a wheelbarrow full of presents. There are forty bananas, and a lamp, and her second-best kettle. “Thank you!” says Monty. “But what’s it all FOR?” “No reason,” says Ellie. POP. Now the gray thing is as big as an armchair.',
  'By Thursday, it’s as big as a wardrobe. It gets into the bath, and all of the water gets out. Then it gets into Ellie’s bed, and pulls up the covers. Ellie sleeps in the sink. “Ahem,” it says, in the dark. “Is there any supper?”',
  'On Friday morning, {name} sits down beside it. Nobody has asked it a question before. “What ARE you?” asks {name}. “I’m a Sorry,” it says. “I’m not for Ellie. I’m for somebody else. But she keeps on keeping me.” And it holds out one small, green, paper feather.',
  '{name} looks behind the sofa, and there’s the hat, as flat as a letter. “Oh, Ellie,” says {name}. Ellie puts both ears over her eyes. “I didn’t mean to,” she says. “It was an accident. But what if I tell Monty, and he isn’t my friend any more?”',
  '“Let’s practice,” says {name}. “I’ll be Monty.” Ellie takes a big breath. “I’m sorry, BUT you did leave it on my chair.” The Sorry shakes its head. POP. It’s bigger. “I’m sorry IF you’re sad.” POP. “No buts,” says {name}. “And no ifs.”',
  'Now they’ve got to take it to Monty. {name} pushes, and Ellie pushes, and the Sorry goes halfway through the door, and stops. It’s stuck. The neighbors come out and pull. Somebody fetches some butter. And then along comes Monty. “What on earth,” he says, “is THAT?”',
  'Ellie gets right down low, and she holds out the flat, flat hat. “I sat on it,” she says. “And I hid it. And I said, ‘What hat?’ I’m sorry.” PFFFFFT! The Sorry shrinks, down and down, till it’s as small as a pea. Then it hops into Monty’s hand.',
  'Monty doesn’t smile. He strokes the paper parrot. “I really liked this hat,” he says. A sorry isn’t magic. He’s still sad. But Ellie doesn’t run off. She sits next to him on the step, and {name} sits there, too. After a bit, she says, “Can I help you to mend it?”',
  'On Saturday, there’s a party. The hat isn’t tall any more. It’s wide and flat, like a plate, and the parrot is lying down. “He’s having a rest,” says Monty. By four o’clock, everybody wants one. So {name} lines up all of the hats on a bench, and asks Ellie to sit down. CRUNCH!',
  'After the party, Monty is helping with the dishes. SMASH. It was Ellie’s best teapot. Nobody moves. They all turn around, very slowly, and look at the doormat. “Ahem,” says something small. “I broke your teapot, and I’m sorry!” shouts Monty. Pop! It’s gone, before {name} can even say hello.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ellie the elephant never forgets anything. She can tell {name} what everybody had for lunch last Tuesday. (It was soup.) Her best friend is Monty the monkey, and Monty has a new hat. It’s tall and yellow, and there’s a paper parrot on top. “It’s for my party on Saturday,” he says. “I made the parrot myself.”',
  'On Monday, Monty comes for tea, and he goes home without his hat. It’s on Ellie’s chair. Ellie sits down for a little rest. CRUNCH. She gets up again, very slowly. The hat is as flat as a pancake, and the parrot is looking at her. Ellie looks left. She looks right. Then she pushes the hat behind the sofa, parrot and all.',
  'A bit later, {name} knocks at the door. There’s something sitting on the doormat. It’s round, and gray, and fuzzy, and it’s no bigger than a pebble. It has two eyes, and it’s looking up at Ellie with both of them. “Ahem,” it says. “What IS that?” asks {name}. “What’s what?” says Ellie, much too fast. “I can’t see anything.”',
  'Ellie picks up the little gray thing, and lifts the corner of the rug, and pops it underneath. Then she stands on the edge. “There,” she says. “What a lovely, flat rug.” It isn’t flat at all. There’s a lump right in the middle, and the lump is walking. “Ahem,” it says, as it goes past {name}. “It’s an old house,” says Ellie. “It creaks.”',
  'By Tuesday, the gray thing is as big as a melon, and it’s sitting on Ellie’s toast. Monty puts his head in at the window. “Has anybody seen my hat?” he says. “I’ve looked everywhere.” “What hat?” says Ellie, who never forgets anything. POP! The gray thing gets bigger, right there on the plate. {name} looks at it. Then {name} looks at Ellie. Ellie is buttering the table.',
  'So Ellie puts the gray thing in a box. She sticks on eleven stamps, and she mails it to the North Pole. “And that’s THAT,” she says, and dusts her feet. By lunchtime, there’s a knock at the door. The gray thing is back. It has snow on its head, and a penguin’s phone number, and it’s bigger than ever. “Ahem,” it says.',
  'On Wednesday, Ellie has a clever idea. She takes Monty a wheelbarrow full of presents: forty bananas, a lamp, and her second-best kettle. “Thank you!” says Monty. “But what’s it all FOR? It isn’t my birthday.” “No reason,” says Ellie, looking at a cloud. POP. Behind the fence, the gray thing is now as big as an armchair. {name} sits on it. It’s quite warm.',
  'By Thursday, it’s as big as a wardrobe. It gets into the bath, and all of the water gets out. It gets into bed, and there’s no room for anybody else. So Ellie sleeps in the kitchen sink, with a tea towel over her. She can’t stop thinking. That’s the trouble with never forgetting. “Ahem,” says a voice in the dark. “Is there any supper?”',
  'On Friday morning, {name} sits down beside it on the bed. All week, everybody has been trying to get rid of it, and nobody has asked it anything. “What ARE you?” says {name}. “I’m a Sorry,” it says. “And I’m not for Ellie. I’m meant for somebody else. She just keeps on keeping me.” Then it opens its paw. There’s a small, green, paper feather inside.',
  '{name} looks behind the sofa, and there’s the hat, as flat as a letter. “Oh, Ellie,” says {name}. Ellie pulls both of her ears down over her eyes. “It was an accident,” she says, from underneath. “I didn’t mean to do it. But then I hid it, and I DID mean that. What if I tell him, and he isn’t my friend any more?”',
  '“Let’s practice,” says {name}, and puts on a saucepan for a hat. “I’ll be Monty.” Ellie takes a big breath. “I’m sorry, BUT you did leave it on my chair.” The Sorry shakes its head. POP. Now it’s touching the ceiling. “I’m sorry IF you feel sad about it.” POP. “No buts,” says {name}. “And no ifs. Just say the thing that you did.”',
  'Now it has to go to Monty. {name} pushes, and Ellie pushes, and the Sorry goes halfway through the front door, and stops. It’s stuck fast. All of the neighbors come out to pull. Somebody fetches some butter. Everybody in the street is watching, and Ellie wishes that she’d done this on Monday, when it would have fitted in a pocket. And then along comes Monty. “What on earth,” he says, “is THAT?”',
  'Ellie gets right down until her face is level with his. She holds out the flat, flat hat. “I sat on it,” she says. “Then I hid it. Then I said, ‘What hat?’ I’m sorry, Monty.” And she stops. PFFFFFT! The Sorry shrinks, down and down and down, till it’s as small as a pea. It’s gone a lovely gold color. It hops into Monty’s hand, where it was always meant to go.',
  'Nobody claps. Monty looks at the hat, and strokes the paper parrot with one finger. “I really liked this hat,” he says. A sorry isn’t magic. It doesn’t un-crunch a thing. He’s still sad, and he’s a bit cross, too. Ellie would like to run away. But she sits down on the step beside him instead, and {name} sits on the other side. After quite a long time, she says, “Can I help you to mend it?”',
  'On Saturday, there’s a party. The hat isn’t tall any more. It’s wide and flat, like a dinner plate, and the parrot is lying on its side. “He’s having a rest,” Monty tells everybody. “It was a long week for him.” And by four o’clock, they all want one. So {name} lines up the hats along a bench, and Ellie is asked, very nicely, to take a seat. CRUNCH!',
  'After the party, Monty is drying the dishes. SMASH. That was Ellie’s very best teapot. Nobody moves. They all turn around, slowly, and look at the doormat. Something small, and gray, and fuzzy is just sitting down on it. “Ahem,” it says. “I broke your teapot, and I’m sorry!” shouts Monty, all in one go. Pop! It’s gone. It never even got its supper. “Well,” says {name}, “that was quick.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ellie the elephant has never forgotten a single thing. She can tell {name} what everybody on the street had for lunch last Tuesday, and who left their crusts. Her best friend is Monty the monkey, and Monty has a new hat. It’s tall and yellow, with a paper parrot standing on top. “It’s for my party on Saturday,” he says. “I made the parrot myself. It took me nine days.”',
  'On Monday, Monty comes for tea, and goes home without his hat. He’s left it on Ellie’s chair. Ellie has had a long day, so she sits down for a little rest. CRUNCH. It isn’t a chair sort of noise. She gets up again, very slowly. The hat is as flat as a pancake, and the parrot is looking at her sideways. Ellie looks left. She looks right. Then she pushes it all behind the sofa.',
  'A bit later, {name} knocks at the door. Somebody has got there first. There’s something sitting on the doormat, and it’s round, and gray, and fuzzy, and no bigger than a pebble. It has two eyes, and it’s looking up at Ellie with both of them. “Ahem,” it says, very politely. “What IS that?” asks {name}. “What’s what?” says Ellie, much too fast. “I can’t see anything. Is it raining?” It isn’t.',
  'Ellie picks up the little gray thing, and lifts the corner of the rug, and pops it underneath. Then she stands on the edge, in case. “There,” she says. “What a lovely, flat rug.” It isn’t flat at all. There’s a lump in the middle, and the lump is walking slowly toward the kitchen. “Ahem,” it says, as it goes past {name}. “It’s an old house,” says Ellie. “It creaks.” “It said ahem,” says {name}. “It’s a very old house,” says Ellie.',
  'By Tuesday, the gray thing is as big as a melon, and it’s sitting on Ellie’s toast. Monty puts his head in at the window. “Has anybody seen my hat?” he says. “I’ve looked everywhere. I’ve even looked in the soup.” “What hat?” says Ellie, who has never forgotten a thing in her life. POP! The gray thing gets bigger, right there on the plate. {name} looks at it. Then {name} looks at Ellie, who has started to butter the table.',
  'So Ellie puts the gray thing in a box. She sticks on eleven stamps, and writes NORTH POLE on the front, and NO RETURNS on the back. “And that’s THAT,” she says to {name}, and dusts off her feet. By lunchtime, there’s a knock at the door. The gray thing is back. It has snow on its head, and a very nice scarf that somebody has given it, and it’s bigger than ever. “Ahem,” it says.',
  'On Wednesday, Ellie has a clever idea. She’ll be so NICE to Monty that it all goes away. She takes him a wheelbarrow full of presents: forty bananas, a lamp, and her second-best kettle. “Thank you!” says Monty. “But what’s it all FOR? It isn’t my birthday.” “No reason,” says Ellie, looking hard at a cloud. POP. Behind the fence, the gray thing is now as big as an armchair. {name} tries sitting on it. It’s quite warm, and it sighs.',
  'By Thursday, it’s as big as a wardrobe. It gets into the bath, and all of the water gets out. It gets into the bed, and there’s no room for anybody else, so Ellie sleeps in the kitchen sink, with a tea towel over her knees. She doesn’t really sleep. She keeps on hearing CRUNCH. That’s the trouble with never forgetting anything. “Ahem,” says a voice from the bedroom, at midnight. “Is there any supper?”',
  'On Friday morning, {name} sits down beside it on the bed. All week long, it’s been hidden, and mailed, and sat on, and nobody has ever asked it a question. “What ARE you?” says {name}. “I’m a Sorry,” it says. “I’m not supposed to live here. I’m meant for somebody else. She just keeps on keeping me.” It looks very tired. Then it opens its paw. Inside, there’s one small, green, paper feather.',
  '{name} moves the cushion, and looks behind the sofa, and there’s the hat, as flat as a letter. “Oh, Ellie,” says {name}. Ellie pulls both of her ears down over her eyes. “The sitting was an accident,” she says, from underneath. “But the hiding wasn’t. I did that bit on purpose. What if I tell him, and he isn’t my friend any more?” It’s a real question. {name} thinks about it before saying anything.',
  '“Let’s practice,” says {name}, and puts on a saucepan for a hat. “I’ll be Monty.” Ellie takes a big breath. “I’m sorry, BUT you did leave it on my chair.” The Sorry shakes its head. POP. Now it’s touching the ceiling. “I’m sorry IF you happen to feel sad about it.” POP. There go the curtains. “No buts,” says {name}. “And no ifs. Just say the thing that you did.” Ellie thinks. “That’s a very short sorry,” she says. “They’re the best ones,” says the Sorry.',
  'Now it has to go to Monty. {name} pushes, and Ellie pushes, and the Sorry goes halfway through the front door, and stops. It’s stuck fast. All of the neighbors come out and pull. Somebody fetches some butter. Somebody else sells lemonade. The whole street is watching, and Ellie wishes very much that she’d done this on Monday, when it was only small, and nobody was looking. And then the crowd moves over, and along comes Monty. “What on earth,” he says, “is THAT?”',
  '{name} gives Ellie’s trunk a squeeze. Ellie gets right down until her face is level with Monty’s, and she holds out the flat, flat hat. “I sat on it,” she says. “Then I hid it. Then I said, ‘What hat?’ I’m sorry, Monty.” And then she stops, even though there’s a but, right there, on the tip of her tongue. PFFFFFT! The Sorry shrinks, down and down and down, till it’s as small as a pea. It’s gone a lovely gold color. It hops into Monty’s hand.',
  'Nobody claps. Monty looks at the hat, and strokes the paper parrot with one finger. “I really liked this hat,” he says. “You should have told me on Monday.” A sorry isn’t magic. It doesn’t un-crunch a thing. He’s still sad, and he’s cross, too, and he’s allowed to be. Ellie would love to run away. But she sits down on the step beside him instead, and {name} sits on the other side. After quite a long time, she says, “Could I help you to mend it?” And Monty moves over, just a bit.',
  'On Saturday, there’s a party. The hat isn’t tall any more. It’s wide and flat, like a dinner plate, and the parrot is lying on its side with one eye open. “He’s having a rest,” Monty tells everybody. “He’s had a very long week.” And by four o’clock, they all want one just like it. So {name} lines up the hats along a bench, and everybody goes quiet, and Ellie is asked, very nicely, if she would care to take a seat. CRUNCH!',
  'After the party, Monty is drying the dishes. SMASH. That was Ellie’s very best teapot. Nobody moves. Then they all turn around, slowly, and look at the doormat. Something small, and gray, and fuzzy is just making itself comfortable. “Ahem,” it says. “I broke your teapot, and I’m sorry!” shouts Monty, all in one go. Pop! It’s gone. It hadn’t even wiped its feet. “Well,” says {name}, “that was quick.” Ellie goes to find the glue. She remembers exactly where she left it.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Ellie the elephant has never forgotten a single thing in her life. She can tell {name} what everybody on the street had for lunch last Tuesday, and who left their crusts, and who said that the dog had eaten them. Her best friend is Monty the monkey, and Monty has a new hat. It’s tall and yellow, with a paper parrot standing on top. “It’s for my party on Saturday,” he says. “I made the parrot myself. It took me nine days. The beak alone took three.”',
  'On Monday, Monty comes for tea, and goes home without his hat. He’s left it on Ellie’s chair. Ellie has had a long day, so she sits down for a little rest. CRUNCH. It isn’t a chair sort of noise. She gets up again, very slowly, the way you do when you already know. The hat is as flat as a pancake, and the parrot is looking at her sideways. Ellie looks left. She looks right. Then she pushes all of it behind the sofa, and she puts a cushion in front, and she hums.',
  'A bit later, {name} knocks at the door, but somebody has got there first. There’s something sitting on the doormat. It’s round, and gray, and fuzzy, and no bigger than a pebble. It has two eyes, and it’s looking up at Ellie with both of them, like a waiter who’s brought the wrong soup and is prepared to stand there. “Ahem,” it says, very politely. “What IS that?” asks {name}. “What’s what?” says Ellie, much too fast. “I can’t see anything. Is it raining?” It isn’t.',
  'Ellie picks up the little gray thing, and lifts the corner of the rug, and pops it underneath. Then she stands on the edge, in case. “There,” she says. “What a lovely, flat rug.” It isn’t flat at all. There’s a lump in the middle, and the lump is walking slowly toward the kitchen. “Ahem,” it says, as it goes past {name}. “It’s an old house,” says Ellie. “It creaks.” “It said ahem,” says {name}. “It’s a very old house,” says Ellie. “It went to a good school.”',
  'By Tuesday, the gray thing is as big as a melon, and it’s sitting on Ellie’s toast. Monty puts his head in at the window. “Has anybody seen my hat?” he says. “I’ve looked everywhere. I’ve even looked in the soup.” “What hat?” says Ellie, who has never forgotten a thing in her life. POP! The gray thing gets bigger, right there on the plate. It doesn’t look pleased about it. {name} looks at the gray thing, and then at Ellie, who has started to butter the table. That’s two things now, {name} thinks. There’s whatever happened, and there’s “What hat?”',
  'So Ellie puts the gray thing in a box. She sticks on eleven stamps, and writes NORTH POLE on the front, and NO RETURNS on the back, twice, with underlining. “And that’s THAT,” she says to {name}, and dusts off her feet. By lunchtime, there’s a knock at the door. The gray thing is back. It has snow on its head, and a very nice scarf that somebody has given it, and it’s bigger than ever. It isn’t cross. That’s the worst part. It just wipes its feet. “Ahem,” it says.',
  'On Wednesday, Ellie has a clever idea. She’ll be so NICE to Monty that it all goes away. She takes him a wheelbarrow full of presents: forty bananas, a lamp, and her second-best kettle. “Thank you!” says Monty. “But what’s it all FOR? It isn’t my birthday.” This would be a very good moment to tell him. You can feel it go by, like a bus. “No reason,” says Ellie, looking hard at a cloud. POP. Behind the fence, the gray thing is now as big as an armchair. {name} tries sitting on it. It’s quite warm, and it sighs.',
  'By Thursday, it’s as big as a wardrobe. It gets into the bath, and all of the water gets out. It gets into the bed, and there’s no room for anybody else, so Ellie sleeps in the kitchen sink, with a tea towel over her knees. She doesn’t really sleep. She keeps on hearing CRUNCH. Other people’s mistakes get a bit fuzzy around the edges, after a day or two. Ellie’s don’t. That’s the trouble with never forgetting anything. “Ahem,” says a voice from the bedroom, at midnight. “Is there any supper?”',
  'On Friday morning, {name} sits down beside it on the bed. All week long, it’s been hidden, and mailed, and sat on, and nobody has ever thought of asking it a question. “What ARE you?” says {name}. “I’m a Sorry,” it says. “I’m not supposed to live here. I’m meant for somebody else. I should only have been here for a minute. She just keeps on keeping me.” It looks very tired. It’s hard work, being kept. Then it opens its paw, and inside, there’s one small, green, paper feather.',
  '{name} moves the cushion, and looks behind the sofa, and there’s the hat, as flat as a letter. “Oh, Ellie,” says {name}. Ellie pulls both of her ears down over her eyes. “The sitting was an accident,” she says, from underneath. “But the hiding wasn’t. I did that bit on purpose, and every day it’s got harder to undo. What if I tell him, and he isn’t my friend any more?” It’s a real question. {name} doesn’t say, “Don’t be silly.” {name} thinks about it.',
  '“Let’s practice,” says {name}, and puts on a saucepan for a hat. “I’ll be Monty.” Ellie takes a big breath. “I’m sorry, BUT you did leave it on my chair.” The Sorry shakes its head. POP. Now it’s touching the ceiling. “I’m sorry IF you happen to feel sad about it.” POP. There go the curtains. “No buts,” says {name}. “And no ifs. A but is just a little door that you can run away through. Say the thing that you did, and then stop.” Ellie thinks. “That’s a very short sorry,” she says. “They’re the best ones,” says the Sorry, squashed against the lamp.',
  'Now it has to go to Monty. {name} pushes, and Ellie pushes, and the Sorry goes halfway through the front door, and stops. It’s stuck fast. All of the neighbors come out and pull. Somebody fetches some butter. Somebody else starts selling lemonade. The whole street is watching, and Ellie wishes very much that she’d done this on Monday, when it was the size of a pebble, and she could have carried it over in one hand, before tea. And then the crowd moves over, and along comes Monty, with no hat on. “What on earth,” he says, “is THAT?”',
  '{name} gives Ellie’s trunk a squeeze. Ellie gets right down until her face is level with Monty’s, and she holds out the flat, flat hat. “I sat on it,” she says. “Then I hid it. Then I said, ‘What hat?’ I’m sorry, Monty.” And then she stops, even though there’s a but, right there, on the tip of her tongue, all ready to go. She swallows it. PFFFFFT! The Sorry shrinks, down and down and down, till it’s as small as a pea. It’s gone a lovely gold color. It hops into Monty’s hand, and it’s so light that he has to look, to be sure that it’s there.',
  'Nobody claps. Monty looks at the hat, and strokes the paper parrot with one finger. “I really liked this hat,” he says. “You should have told me on Monday. I’d have laughed, on Monday.” A sorry isn’t magic. It doesn’t un-crunch a thing. He’s still sad, and he’s cross, too, and he’s allowed to be, for as long as it takes. Ellie would love to run away. But she sits down on the step beside him instead, and {name} sits on the other side, and nobody says a word about cheering up. After quite a long time, she says, “Could I help you to mend it?” And Monty moves over, just a bit.',
  'On Saturday, there’s a party. The hat isn’t tall any more. It’s wide and flat, like a dinner plate, and the parrot is lying on its side with one eye open. “He’s having a rest,” Monty tells everybody. “He’s had a very long week.” And by four o’clock, they all want one just like it. So {name} lines up the hats along a bench, and everybody goes quiet, and Ellie is asked, very nicely, if she would care to take a seat. It’s the same noise as it was on Monday. It’s funny how different it sounds, when nobody’s hiding it. CRUNCH!',
  'After the party, Monty is drying the dishes. SMASH. That was Ellie’s very best teapot. Nobody moves. Then they all turn around, slowly, and look at the doormat. Something small, and gray, and fuzzy is just making itself comfortable. “Ahem,” it says. “I broke your teapot, and I’m sorry!” shouts Monty, all in one go. Pop! It’s gone. It hadn’t even wiped its feet. “Well,” says {name}, “that was quick.” Ellie goes to find the glue, and she remembers exactly where she left it. She’ll never forget the teapot, of course. She never forgets anything. But she does forget to be cross about it, and that’s the first time ever.',
];

export default {
  id: 'elephant-who-forgot-to-say-sorry',
  title: 'The Sorry That Wouldn’t Stay Under the Rug',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Ellie the elephant sits on her friend’s best hat, and hides it. But the sorry she didn’t say follows her home. On Monday, it’s the size of a pebble. By Thursday, it’s as big as a wardrobe, and it wants supper.',
  lesson:
    'A sorry gets heavier the longer you carry it. Say what you did, and then help to mend it.',
  artStyle:
    'Warm, funny picture-book art in gouache and colored pencil: Ellie, a big soft gray elephant with a neat round house that is slightly too small for her, Monty the small brown monkey with a tall yellow hat that has a paper parrot on top, and the Sorry, a round, fuzzy, storm-gray creature with two patient eyes and tiny feet that grows from the size of a pebble to the size of a wardrobe. Cozy furniture, sunny street, mustard yellow, soft gray and brick red. The Sorry is never scary, only very much in the way.',
  scenes: [
    'Ellie the big gray elephant at her front door, waving to the child; Monty the small monkey shows off a tall yellow hat with a paper parrot on top.',
    'Ellie alone in her sitting room on Monday, sitting on a squashed chair with a horrified face; a bit of flat yellow hat sticks out from under her.',
    'The child at Ellie’s front door, looking down at a pebble-sized fuzzy gray creature with two eyes on the doormat.',
    'Ellie standing on a rug with a round lump in the middle, pretending all is well; the child lifts one corner.',
    'Tuesday breakfast: the Sorry, now melon-sized, sitting on Ellie’s toast; Monty at the window asking about his hat.',
    'Ellie at a red mailbox pushing in a big round parcel covered in stamps, then the parcel back on the doorstep with snow on it.',
    'Wednesday: Ellie giving a puzzled Monty a wheelbarrow full of bananas, a kettle and a lamp; the Sorry, armchair-sized, watching from behind the fence.',
    'Thursday night: the wardrobe-sized Sorry in Ellie’s bed with the covers up to its chin; Ellie squashed into the kitchen sink with a pillow.',
    'Friday morning: the child sitting beside the huge, gentle Sorry on the bed; it holds out one bright paper parrot feather.',
    'The child behind the sofa holding the flat yellow hat; Ellie with her ears over her eyes.',
    'The child as a pretend Monty with a saucepan on, Ellie practicing; the Sorry shakes its head, swelling a little.',
    'The enormous Sorry stuck in the front door, half in and half out; neighbors, the child and Ellie pushing; Monty arriving.',
    'Ellie kneeling to Monty’s height, holding out the flat hat; the Sorry shrinking with a puff to a tiny glowing pea in Monty’s palm.',
    'Monty sitting on the step, sad and quiet, stroking the squashed parrot; Ellie sitting next to him, just waiting; the child beside them.',
    'Saturday’s party: Monty proudly wearing the mended hat, now wide and flat like a plate with the parrot lying on its side; friends dancing.',
    'After the party: a broken teapot on the kitchen floor, Monty with paws to mouth; on the doormat a new pebble-sized gray creature; Ellie and the child smiling.',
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
      ask: 'What should {name} do about the lump: say hello to it, or measure it?',
      options: [
        {
          icon: '👋',
          label: 'Say hello',
          line: '{name} kneels down. “Hello,” says {name}. “Hello,” says the lump. “Is she ready yet?”',
        },
        {
          icon: '📏',
          label: 'Measure it',
          line: '{name} gets a ruler. The lump is as high as a cup. It’s a bit higher than it was a minute ago.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'It’s Friday morning, and the gray thing is hungry. What should {name} bring it: some soup, or a very big sandwich?',
      options: [
        {
          icon: '🥣',
          label: 'Some soup',
          line: '{name} brings a bucket of soup. The gray thing drinks it, and says thank you. It has lovely manners.',
        },
        {
          icon: '🥪',
          label: 'A big sandwich',
          line: '{name} brings a sandwich as long as a skateboard. The gray thing eats it, and says thank you. It has lovely manners.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'How should {name} help mend the hat: with lots of glue, or with bright red string?',
      options: [
        {
          icon: '🧴',
          label: 'Lots of glue',
          line: 'They use a whole pot of glue. {name} gets some on one elbow, and sticks to Ellie for a while.',
        },
        {
          icon: '🧶',
          label: 'Red string',
          line: '{name} threads the red string in and out, in and out. Ellie ties the bow, with her trunk.',
        },
      ],
    },
  ],
  voice: 'counting-days',
  touches: ['feelings-as-colors', 'objects-with-feelings'],
} satisfies StarterStory;
