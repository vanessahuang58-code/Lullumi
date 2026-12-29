import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'CRASH! Oops. The cup is broken.',
  '“That’s Grandma’s cup!” says Rascal.',
  'Clank! Bang! He makes a machine.',
  'It works! It’s a cup again!',
  'Everybody comes! Fix, fix, fix!',
  'In goes a cake. Out come EGGS!',
  'In goes a sweater. BAA! Sheep!',
  'Oh, no! Not the CUP!',
  'The mayor is a BABY!',
  '“Eat YOURSELF!” HONK! BOOM!',
  'It stopped. But now it’s all JUNK.',
  '“I quit,” says Rascal. “Don’t,” says {name}.',
  'Turn it around! Go BACKWARD!',
  'In goes a sheep. Out comes a sweater!',
  'In goes the baby. “AHEM!”',
  'One lump of clay. “No machine,” says Rascal.',
  '“It’s wobbly,” says Rascal. “It’s PERFECT,” says Grandma.',
  'Look, a new star! Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. A thing remembers what it used to be. A chair remembers that it was a tree. And this cup remembers that it was a cup. CRASH! But now it’s nine bits of cup, all over Rascal’s floor.',
  'Rascal’s a raccoon, and he builds things. “That’s my grandma’s best cup,” he says. “She’s had it all her life. And she’s coming for tea TODAY!” “We could glue it,” says {name}. “Glue takes too LONG,” says Rascal.',
  'Clank! Bang! Boing! Rascal makes a big machine. “It puts things BACK,” he says. “You put it in at the round end. It goes along the belt. And it comes out at the square end, the way it used to be.” That’s clever!',
  'In go the nine bits. Rattle, rattle, HONK! And out comes the cup! It’s whole! There isn’t even a crack. “I’m a GENIUS!” shouts Rascal. He does a little dance. But he doesn’t turn the machine off.',
  'Soon there’s a long line. In goes a broken umbrella. HONK! It’s mended! In goes a teddy with one arm. HONK! Two arms! “Next!” says Rascal. “Keep it moving!” Everybody claps.',
  'The baker has a cake, with one squashed bit. “Can you fix the corner?” he says. In it goes. HONK! And out come some flour, some milk, and three eggs. That’s what a cake was BEFORE. “My cake!” says the baker. A hen comes to get her eggs.',
  'Now it’s going too fast! It’s pulling things in. In goes a sweater. BAA! Out comes a sheep. In goes a book. Out comes a TREE. In goes a wooden chair, with a man still on it. “I seem to be in a bush,” he says.',
  'And the cup is still on the edge of the belt! It starts to slide. “NO!” shouts Rascal. He jumps. He’s too late. In goes Grandma’s cup. HONK! And out comes a wet, gray lump. It’s clay. That’s what a cup is, before it’s a cup.',
  '“Stop this at ONCE!” says the mayor. She’s a goose with a gold sash. She steps on the belt. That’s a mistake. HONK! And out comes a tiny, fluffy, yellow BABY goose. “Peep,” says the mayor. Somebody has to hold her.',
  '“I know!” shouts Rascal. “I’ll put the machine in the MACHINE!” He pushes the belt into the round end. Gulp! It eats its own belt. It eats its own wheels. HONK! BOOM! And then it’s very, very quiet.',
  'The machine has stopped. It’s a bathtub, and two bicycles, and a tuba. That’s what it was BEFORE. But the sheep are still sheep. The mayor’s still a baby. And now there’s nothing to change them back. “Oh,” says Rascal.',
  'Rascal gets in the bathtub, and he hides. “I’m no good at this,” he says. “I break everything.” {name} finds one little screw on the floor. “How did you build it?” asks {name}. “One bit at a time,” says Rascal. “Well,” says {name}. “Here’s one bit.”',
  'They build it again, slowly. This time, Rascal listens. “It went in at the ROUND end,” says {name}, “and it came out OLD. What if we go in at the SQUARE end?” Rascal’s eyes get big. “It’d go FORWARD!” he says.',
  'Going forward is harder. Everybody has to turn the big handle, all together. Push! In go the sheep, and out come the sweaters. Push! In go the trees, and out come the books. Push! And here’s Mr. Finch, back on his chair.',
  'Last of all, they put in the baby. “Be good,” says the baker. Everybody pushes. HONK! And there’s the mayor, all grown up. “AHEM!” she says. “As I was SAYING.” The tip of her wing is still in her mouth. Nobody tells her.',
  'Now there’s only the lump of clay. Rascal holds it over the belt. Then he stops. “No,” he says. “I want to do this one myself. With my own paws.” “It’ll take a long time,” says {name}. “I know,” says Rascal.',
  'At tea time, Grandma comes. Rascal gives her the new cup. It’s wobbly. You can see his paw prints in it. “I broke the old one,” he says. “I’m sorry. I made you this.” Grandma holds it in both paws. “Now THIS one,” she says, “I’ll keep forever.”',
  'Rascal still breaks things. He’s Rascal. But now, he picks up the bits, and he gets out the glue, and he puts the kettle on. And high up in the Lumiverse, a new star blinks on. Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: everything remembers what it used to be. A table remembers being a tree. And the nine blue bits on Rascal’s floor remember being a cup. They were a cup until four seconds ago. CRASH.',
  'Rascal is a raccoon, and he’s an inventor. “It’s my grandma’s,” he says. “She got it from HER grandma. And she’s coming for tea at four o’clock.” He tries to push two of the bits together. They fall apart. “We could mend it with glue,” says {name}. “Glue takes HOURS,” says Rascal. “And you’d see the cracks. No. I’ll build something.”',
  'Clank! Bang! Boing! “I call it the Putter-Backer,” says Rascal. “Everything remembers what it used to be. So my machine just REMINDS it. In at the round end, along the belt, and out at the square end. And whatever it was before, that’s what it is again.”',
  'In go the nine blue bits. Rattle, rattle, bing, HONK! And out of the square end comes Grandma’s cup, as good as new. There isn’t one crack. “I’m a GENIUS!” shouts Rascal, and he dances all around the room, and he kisses the tuba. “Everybody has to see this!” And he throws open the workshop doors. He’s so pleased that he forgets to turn it off.',
  'By lunchtime, there’s a line all the way down the lane. In goes a broken umbrella, and out comes a good one. In goes a teddy with one arm. HONK! It’s got two. “Who’s next?” says Rascal, in a very big voice. And the machine gets warmer, and it goes a bit faster. Nobody notices. {name} notices.',
  'Then the baker comes, with a big white cake. “It’s only the corner,” he says. “Somebody sat on it.” In goes the cake. HONK! And out of the square end come a bag of flour, a jug of milk, and three eggs. “Well,” says {name} slowly, “that IS what it was before.” A hen walks in, and she sits down on the eggs, as if she’d like a word with somebody.',
  'And now the machine doesn’t wait for people to put things in. It HELPS itself. The belt gets longer, and it reaches out. It gets a wool sweater. HONK! Baa! It’s a sheep. It gets a shelf of books, and out comes a small forest, because paper’s made from trees. It gets the chair that old Mr. Finch is sitting on. “I seem to be in a bush,” says Mr. Finch.',
  'And then {name} sees the cup. It’s still in its very safe place, on the edge of the belt, and it’s sliding. “The CUP!” shouts {name}. Rascal jumps for it. Then it’s gone. Rattle, rattle, HONK. And out of the square end comes a small, wet, gray lump of clay. It goes splat. Nobody says anything. Even the sheep are quiet.',
  '“What’s going on here?” says a very important voice. It’s the mayor. She’s a goose, with a gold sash, and she marches right in, and she steps right onto the belt. “I DEMAND that you stop this ma...” HONK! And out of the square end comes a small, yellow, fluffy thing, in a very big sash. “Peep,” says the mayor. The baker picks her up.',
  '“I know how to stop it!” shouts Rascal. “I’ll put the machine in the MACHINE!” “Wait,” says {name}. “Won’t that...” But Rascal doesn’t wait. He stuffs the end of the belt into the round end, and he pushes. Gulp. It eats its belt. It eats its wheels. It goes around in a circle, and it gets smaller and smaller, and it gives one last, sad HONK. BOOM.',
  'Well, it’s stopped. There’s a bathtub, and two bicycles, and most of a tuba. But the sweaters are still sheep. The books are still trees. The mayor is still a baby, and she’s just thrown up on the baker. And now there’s no machine to put any of it right. Rascal looks around. “I’ve made it worse,” he says. “I keep making it WORSE.”',
  'Rascal climbs into the bathtub, and he puts his tail over his face. “I quit,” he says. “I’m only good at breaking things.” {name} leans on the side of the tub, and doesn’t say anything for a while. “How did you build it, the first time?” asks {name}. “One bit at a time.” {name} holds out a small, bent screw. “Here’s one bit,” says {name}.',
  'So they build it again, and everybody helps, and it takes all night. This time, Rascal checks things twice. And this time, when {name} asks something, he stops. “It goes in at the round end,” says {name}, “and it comes out how it was before. So what if we run it the other way? What if we put things in at the SQUARE end?” Rascal puts down his hammer. “Then it won’t remember what it was,” he says. “It’ll remember what it’s GOING to be.”',
  'It turns out that forward is a lot harder than back. It won’t go by itself. It needs a handle, a big one, and everybody has to push. So they push, all together. Hnnnngh! In go the sheep at the square end, and out come the sweaters. In goes the forest, and out come the books. In goes Mr. Finch, bush and all, and out he comes on his chair. “I’d just gotten comfortable,” says Mr. Finch.',
  'Last of all, there’s the baby. The baker doesn’t want to let go. “She’s only just fallen asleep,” he says. But he puts her down on the belt, very gently. Push! HONK! And there stands the mayor, with her gold sash, as big as ever. “...chine at ONCE!” she says. Then she looks around. “Why’s everybody smiling?” She’s got the tip of one wing in her mouth. Nobody says a word about it.',
  'That leaves one thing. Rascal picks up the lump of clay, and he holds it over the belt. Everybody gets hold of the handle, ready to push. But Rascal doesn’t let go. “I think,” he says, “I’d like to do this one by hand.” “That’ll take hours,” says {name}. “And you might see the cracks.” “I know,” says Rascal. He puts down his goggles, and he rolls up his sleeves.',
  'And here’s Grandma, one day late for tea. “I broke your cup,” says Rascal, straight away. “I’m sorry. Then I made you this.” It leans to the left. You can see his paw prints, all the way around. “Do you know,” she says, “my grandma made the old one? The very first one that she made was a lump, too.” And she drinks three cups of tea out of it, and it only leaks a bit.',
  'Rascal still breaks things. It’s how you know that he’s in. But these days he picks up the bits, and he gets out the glue, and he asks a friend to come and hold the other end. And high up in the Lumiverse, one more star blinks on. It’s a little bit wonky. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: everything remembers what it used to be. A table remembers being a tree. A raisin remembers being a grape, and it doesn’t like to talk about it. And the nine blue bits on Rascal’s floor remember being a cup. They were a cup until four seconds ago. CRASH.',
  'Rascal is a raccoon, and he’s an inventor. “It’s my grandma’s,” he says. “She got it from HER grandma. And she’s coming for tea at four o’clock.” He tries to push two of the bits together. They fall apart. “We could mend it with glue,” says {name}. “Glue takes HOURS,” says Rascal. “And you’d see the cracks. No. I’ll build something.” And he pulls down his goggles.',
  'Clank! Bang! Boing! It’s got a bathtub in it, and two bicycles, and most of a tuba. “I call it the Putter-Backer,” says Rascal. “Everything remembers what it used to be. So my machine just REMINDS it. In at the round end, along the belt, and out at the square end. And whatever it was before, that’s what it is again.” “How far before?” asks {name}. “What?” says Rascal, who’s already pulling the lever.',
  'In go the nine blue bits. Rattle, rattle, bing, HONK! And out of the square end comes Grandma’s cup, as good as new. There isn’t one crack. “I’m a GENIUS!” shouts Rascal, and he dances all around the room, and he kisses the tuba. “Everybody has to see this!” And he throws open the workshop doors. He’s so pleased that he forgets to turn it off.',
  'By lunchtime, there’s a line all the way down the lane. In goes a broken umbrella, and out comes a good one. In goes a teddy with one arm. HONK! It’s got two. “Who’s next?” says Rascal, in a very big voice. “No waiting! No glue!” And the machine gets warmer, and it goes a bit faster. Nobody notices. {name} notices.',
  'Then the baker comes, with a big white cake. “It’s only the corner,” he says. “Somebody sat on it.” In goes the cake. HONK! And out of the square end come a bag of flour, a jug of milk, and three eggs. Everybody looks at them. “Well,” says {name} slowly, “that IS what it was before.” A hen walks in, and she sits down on the eggs, as if she’d like a word with somebody.',
  'And now the machine doesn’t wait for people to put things in. It HELPS itself. The belt gets longer, and it reaches out. It gets a wool sweater. HONK! Baa! It’s a sheep. It gets a shelf of books, and out comes a small forest, because paper’s made from trees. It gets the chair that old Mr. Finch is sitting on. “I seem to be in a bush,” says Mr. Finch.',
  'And then {name} sees the cup. It’s still in its very safe place, on the edge of the belt, and it’s sliding. “The CUP!” shouts {name}. Rascal jumps for it. He gets one finger on the handle. Then it’s gone. Rattle, rattle, HONK. And out of the square end comes a small, wet, gray lump of clay. It goes splat. Nobody says anything. Even the sheep are quiet.',
  '“What’s going on here?” says a very important voice. It’s the mayor. She’s a goose, with a gold sash, and she marches right in, and she steps right onto the belt. “I DEMAND that you stop this ma...” HONK! And out of the square end comes a small, yellow, fluffy thing, in a very big sash. “Peep,” says the mayor. And she bursts into tears. The baker picks her up.',
  '“I know how to stop it!” shouts Rascal. “I’ll put the machine in the MACHINE!” “Wait,” says {name}. “Won’t that...” But Rascal doesn’t wait. He stuffs the end of the belt into the round end, and he pushes. Gulp. It eats its belt. It eats its wheels. It goes around in a circle, and it gets smaller and smaller, and it gives one last, sad HONK. BOOM.',
  'Well, it’s stopped. There’s a bathtub, and two bicycles, and most of a tuba. That’s what the machine used to be. But the sweaters are still sheep. The books are still trees. The mayor is still a baby, and she’s just thrown up on the baker. And now there’s no machine to put any of it right. Rascal looks around. “I’ve made it worse,” he says. “I keep making it WORSE.” And he takes off his goggles, and he drops them on the floor.',
  'Rascal climbs into the bathtub, and he puts his tail over his face. “I quit,” he says. “I’m only good at breaking things.” {name} leans on the side of the tub, and doesn’t say anything for a while. That’s a help, sometimes. “How did you build it, the first time?” asks {name}. “The usual way,” says the tail. “One bit at a time.” {name} holds out a small, bent screw. “Here’s one bit,” says {name}.',
  'So they build it again, and everybody helps, and it takes all night. This time, Rascal checks things twice. And this time, when {name} asks something, he stops. “It goes in at the round end,” says {name}, “and it comes out how it was before. So what if we run it the other way? What if we put things in at the SQUARE end?” Rascal puts down his hammer. “Then it won’t remember what it was,” he says. “It’ll remember what it’s GOING to be.”',
  'It turns out that forward is a lot harder than back. It won’t go by itself. It needs a handle, a big one, and everybody has to push. So they push, all together. Hnnnngh! In go the sheep at the square end, and out come the sweaters. In goes the forest, and out come the books. In goes Mr. Finch, bush and all, and out he comes on his chair. “I’d just gotten comfortable,” says Mr. Finch.',
  'Last of all, there’s the baby. The baker doesn’t want to let go. “She’s only just fallen asleep,” he says. But he puts her down on the belt, very gently. Push! HONK! And there stands the mayor, with her gold sash, as big as ever. “...chine at ONCE!” she says. Then she looks around. “Why’s everybody smiling?” She’s got the tip of one wing in her mouth. Nobody says a word about it.',
  'That leaves one thing. Rascal picks up the lump of clay, and he holds it over the belt. Everybody gets hold of the handle, ready to push. But Rascal doesn’t let go. “I think,” he says, “I’d like to do this one by hand.” “That’ll take hours,” says {name}. “And it won’t be perfect.” “I know,” says Rascal. He doesn’t pull down his goggles. He pushes them up, so that he can see.',
  'And here’s Grandma, one day late for tea. “I broke your cup,” says Rascal, straight away. “I’m sorry. Then I made you this.” It leans to the left. You can see his paw prints, all the way around. Grandma turns it over, and she looks at every one. “Do you know,” she says, “my grandma made the old one with her own paws? She said that the first one she made looked like a hat.” And she drinks three cups of tea out of it, and it only leaks a bit.',
  'Rascal still breaks things. It’s how you know that he’s in. But these days he picks up the bits, and he gets out the glue, and he asks a friend to come and hold the other end. And the sheep sleeps in the bathtub. High up in the Lumiverse, one more star blinks on. It’s a little bit wonky. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: everything remembers what it used to be. A table remembers being a tree. A raisin remembers being a grape, and it doesn’t like to talk about it. And the nine blue bits on Rascal’s floor remember being a cup. They were a cup until four seconds ago. CRASH. “It was like that when I found it,” says Rascal, to nobody.',
  'Rascal is a raccoon, and he’s an inventor. “It’s my grandma’s,” he says. “She got it from HER grandma. And she’s coming for tea at four o’clock.” He tries to push two of the bits together. They fall apart. “We could mend it with glue,” says {name}. “Glue takes HOURS,” says Rascal. “And you’d see the cracks. No. I’ll build something.” And he pulls down his goggles.',
  'Clank! Bang! Boing! It’s got a bathtub in it, and two bicycles, and most of a tuba. “I call it the Putter-Backer,” says Rascal. “Everything remembers what it used to be. So my machine just REMINDS it. In at the round end, along the belt, and out at the square end. And whatever it was before, that’s what it is again.” “How far before?” asks {name}. “What?” says Rascal, who’s already pulling the lever. That was a very good question. Everybody’s going to wish that he’d heard it.',
  'In go the nine blue bits. Rattle, rattle, bing, HONK! And out of the square end comes Grandma’s cup, as good as new. There isn’t one crack. “I’m a GENIUS!” shouts Rascal, and he dances all around the room, and he kisses the tuba. “Everybody has to see this!” And he throws open the workshop doors. He’s so pleased that he forgets to turn it off. He puts the cup down in a very safe place, right at the edge of the belt.',
  'By lunchtime, there’s a line all the way down the lane. In goes a broken umbrella, and out comes a good one. In goes a teddy with one arm. HONK! It’s got two. “Who’s next?” says Rascal, in a very big voice. “No waiting! No glue!” And the machine gets warmer, and it goes a bit faster. Nobody notices. {name} notices.',
  'Then the baker comes, with a big white cake. “It’s only the corner,” he says. “Somebody sat on it.” In goes the cake. HONK! And out of the square end come a bag of flour, a jug of milk, and three eggs. Everybody looks at them. “Well,” says {name} slowly, “that IS what it was before.” A hen walks in, and she sits down on the eggs, as if she’d like a word with somebody. “It took me all MORNING,” says the baker, in a small voice.',
  'And now the machine doesn’t wait for people to put things in. It HELPS itself. The belt gets longer, and it reaches out. It gets a wool sweater. HONK! Baa! It’s a sheep. It gets a shelf of books, and out comes a small forest, because paper’s made from trees. It gets the chair that old Mr. Finch is sitting on. “I seem to be in a bush,” says Mr. Finch. “Turn it OFF!” shouts {name}. “I’m TRYING!” shouts Rascal. The lever used to be a spoon. Now it’s a spoon again.',
  'And then {name} sees the cup. It’s still in its very safe place, on the edge of the belt, and it’s sliding. “The CUP!” shouts {name}. Rascal jumps for it. He gets one finger on the handle. Then it’s gone. Rattle, rattle, HONK. And out of the square end comes a small, wet, gray lump of clay. It goes splat. Nobody says anything. Even the sheep are quiet.',
  '“What’s going on here?” says a very important voice. It’s the mayor. She’s a goose, with a gold sash, and she marches right in, and she steps right onto the belt. “I DEMAND that you stop this ma...” HONK! And out of the square end comes a small, yellow, fluffy thing, in a very big sash. “Peep,” says the mayor. And she bursts into tears. The baker picks her up. “She does look like her mother,” says Mr. Finch, from his bush.',
  '“I know how to stop it!” shouts Rascal. “I’ll put the machine in the MACHINE!” “Wait,” says {name}. “Won’t that...” But Rascal doesn’t wait. He stuffs the end of the belt into the round end, and he pushes. Gulp. It eats its belt. It eats its wheels. It goes around in a circle, and it gets smaller and smaller, and it gives one last, sad HONK. BOOM. “Fixed it,” says Rascal, in the smoke. Then the smoke clears.',
  'Well, it’s stopped. There’s a bathtub, and two bicycles, and most of a tuba. That’s what the machine used to be. But the sweaters are still sheep. The books are still trees. The mayor is still a baby, and she’s just thrown up on the baker. And now there’s no machine to put any of it right. Rascal looks around. “I’ve made it worse,” he says. “I keep making it WORSE.” And he takes off his goggles, and he drops them on the floor.',
  'Rascal climbs into the bathtub, and he puts his tail over his face. “I quit,” he says. “I’m only good at breaking things.” {name} leans on the side of the tub, and doesn’t say anything for a while. That’s a help, sometimes. “How did you build it, the first time?” asks {name}. “The usual way,” says the tail. “One bit at a time.” {name} holds out a small, bent screw. “Here’s one bit,” says {name}. A gray paw comes out from under the tail, and takes it.',
  'So they build it again, and everybody helps, and it takes all night. This time, Rascal checks things twice. And this time, when {name} asks something, he stops. “It goes in at the round end,” says {name}, “and it comes out how it was before. So what if we run it the other way? What if we put things in at the SQUARE end?” Rascal puts down his hammer. “Then it won’t remember what it was,” he says. “It’ll remember what it’s GOING to be.”',
  'It turns out that forward is a lot harder than back. It won’t go by itself. It needs a handle, a big one, and everybody has to push. So they push, all together. Hnnnngh! In go the sheep at the square end, and out come the sweaters. In goes the forest, and out come the books. In goes Mr. Finch, bush and all, and out he comes on his chair. “I’d just gotten comfortable,” says Mr. Finch. One of the sheep says that it would rather stay a sheep. So they let it. It’s a very nice sheep.',
  'Last of all, there’s the baby. The baker doesn’t want to let go. “She’s only just fallen asleep,” he says. But he puts her down on the belt, very gently. Push! HONK! And there stands the mayor, with her gold sash, as big as ever. “...chine at ONCE!” she says. Then she looks around. “Why’s everybody smiling?” She’s got the tip of one wing in her mouth. Nobody says a word about it.',
  'That leaves one thing. Rascal picks up the lump of clay, and he holds it over the belt. Everybody gets hold of the handle, ready to push. But Rascal doesn’t let go. “I think,” he says, “I’d like to do this one by hand.” “That’ll take hours,” says {name}. “And it won’t be perfect.” “I know,” says Rascal. He doesn’t pull down his goggles. He pushes them up, so that he can see. His first try looks like a hat. His second try looks like somebody sat on the hat. But he doesn’t stop.',
  'And here’s Grandma, one day late for tea. “I broke your cup,” says Rascal, straight away. “I’m sorry. Then I made you this.” It leans to the left. You can see his paw prints, all the way around. Grandma turns it over, and she looks at every one. “Do you know,” she says, “my grandma made the old one with her own paws? She said that the first one she made looked like a hat.” And she drinks three cups of tea out of it, and it only leaks a bit.',
  'Rascal still breaks things. It’s how you know that he’s in. But these days he picks up the bits, and he gets out the glue, and he asks a friend to come and hold the other end. And the sheep sleeps in the bathtub. In the spring, they made it into two more sweaters, and it was still a sheep. That’s the good thing about wool. High up in the Lumiverse, one more star blinks on. It’s a little bit wonky. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: everything remembers what it used to be. A table remembers being a tree. A raisin remembers being a grape, and it doesn’t like to talk about it. And the nine blue bits on Rascal’s floor remember being a cup. They were a cup until four seconds ago. CRASH. “It was like that when I found it,” says Rascal, to nobody.',
  'Rascal is a raccoon, and he’s an inventor. “It’s my grandma’s,” he says. “She got it from HER grandma. And she’s coming for tea at four o’clock.” He tries to push two of the bits together. They fall apart. “We could mend it with glue,” says {name}. “Glue takes HOURS,” says Rascal. “And you’d see the cracks. No. I’ll build something.” And he pulls down his goggles. When Rascal pulls down his goggles, sensible people move their furniture.',
  'Clank! Bang! Boing! It’s got a bathtub in it, and two bicycles, and most of a tuba. “I call it the Putter-Backer,” says Rascal. “Everything remembers what it used to be. So my machine just REMINDS it. In at the round end, along the belt, and out at the square end. And whatever it was before, that’s what it is again.” “How far before?” asks {name}. “What?” says Rascal, who’s already pulling the lever. That was a very good question. Everybody’s going to wish that he’d heard it.',
  'In go the nine blue bits. Rattle, rattle, bing, HONK! And out of the square end comes Grandma’s cup, as good as new. There isn’t one crack. “I’m a GENIUS!” shouts Rascal, and he dances all around the room, and he kisses the tuba. “Everybody has to see this!” And he throws open the workshop doors. He’s so pleased that he forgets to turn it off. He puts the cup down in a very safe place, right at the edge of the belt.',
  'By lunchtime, there’s a line all the way down the lane. In goes a broken umbrella, and out comes a good one. In goes a teddy with one arm. HONK! It’s got two. “Who’s next?” says Rascal, in a very big voice. “No waiting! No glue!” And the machine gets warmer, and it goes a bit faster. Nobody notices. {name} notices. “Is it supposed to hum?” says {name}. “It’s happy,” says Rascal. It doesn’t sound happy. It sounds like it’s looking for something.',
  'Then the baker comes, with a big white cake. “It’s only the corner,” he says. “Somebody sat on it.” In goes the cake. HONK! And out of the square end come a bag of flour, a jug of milk, and three eggs. Everybody looks at them. “Well,” says {name} slowly, “that IS what it was before.” A hen walks in, and she sits down on the eggs, as if she’d like a word with somebody. “It took me all MORNING,” says the baker, in a small voice.',
  'And now the machine doesn’t wait for people to put things in. It HELPS itself. The belt gets longer, and it reaches out. It gets a wool sweater. HONK! Baa! It’s a sheep. It gets a shelf of books, and out comes a small forest, because paper’s made from trees. It gets the chair that old Mr. Finch is sitting on. “I seem to be in a bush,” says Mr. Finch. “Turn it OFF!” shouts {name}. “I’m TRYING!” shouts Rascal. The lever used to be a spoon. Now it’s a spoon again.',
  'And then {name} sees the cup. It’s still in its very safe place, on the edge of the belt, and it’s sliding. “The CUP!” shouts {name}. Rascal jumps for it. He gets one finger on the handle. Then it’s gone. Rattle, rattle, HONK. And out of the square end comes a small, wet, gray lump of clay. It goes splat. Nobody says anything. Even the sheep are quiet. It used to be in nine bits. Rascal would give anything to have those nine bits.',
  '“What’s going on here?” says a very important voice. It’s the mayor. She’s a goose, with a gold sash, and she marches right in, and she steps right onto the belt. “I DEMAND that you stop this ma...” HONK! And out of the square end comes a small, yellow, fluffy thing, in a very big sash. “Peep,” says the mayor. And she bursts into tears. The baker picks her up. “She does look like her mother,” says Mr. Finch, from his bush.',
  '“I know how to stop it!” shouts Rascal. “I’ll put the machine in the MACHINE!” “Wait,” says {name}. “Won’t that...” But Rascal doesn’t wait. He stuffs the end of the belt into the round end, and he pushes. Gulp. It eats its belt. It eats its wheels. It goes around in a circle, and it gets smaller and smaller, and it gives one last, sad HONK. BOOM. “Fixed it,” says Rascal, in the smoke. Then the smoke clears.',
  'Well, it’s stopped. There’s a bathtub, and two bicycles, and most of a tuba. That’s what the machine used to be. But the sweaters are still sheep. The books are still trees. The mayor is still a baby, and she’s just thrown up on the baker. And now there’s no machine to put any of it right. Rascal looks around. “I’ve made it worse,” he says. “I keep making it WORSE.” And he takes off his goggles, and he drops them on the floor. {name} has never seen him do that before.',
  'Rascal climbs into the bathtub, and he puts his tail over his face. “I quit,” he says. “I’m only good at breaking things.” {name} leans on the side of the tub, and doesn’t say anything for a while. That’s a help, sometimes. “How did you build it, the first time?” asks {name}. “The usual way,” says the tail. “One bit at a time.” {name} holds out a small, bent screw. “Here’s one bit,” says {name}. A gray paw comes out from under the tail, and takes it.',
  'So they build it again, and everybody helps, and it takes all night. This time, Rascal checks things twice. And this time, when {name} asks something, he stops. “It goes in at the round end,” says {name}, “and it comes out how it was before. So what if we run it the other way? What if we put things in at the SQUARE end?” Rascal puts down his hammer. “Then it won’t remember what it was,” he says. “It’ll remember what it’s GOING to be.” “Is that possible?” says the baker. “I don’t know,” says Rascal happily. It’s his favorite thing to not know.',
  'It turns out that forward is a lot harder than back. It won’t go by itself. It needs a handle, a big one, and everybody has to push. So they push, all together. Hnnnngh! In go the sheep at the square end, and out come the sweaters. In goes the forest, and out come the books. In goes Mr. Finch, bush and all, and out he comes on his chair. “I’d just gotten comfortable,” says Mr. Finch. One of the sheep says that it would rather stay a sheep. So they let it. It’s a very nice sheep.',
  'Last of all, there’s the baby. The baker doesn’t want to let go. “She’s only just fallen asleep,” he says. But he puts her down on the belt, very gently. Push! HONK! And there stands the mayor, with her gold sash, as big as ever. “...chine at ONCE!” she says. Then she looks around. “Why’s everybody smiling?” She’s got the tip of one wing in her mouth. Nobody says a word about it. From then on, though, whenever she’s upset, she finds that she wants to go and stand near the baker. She never knows why.',
  'That leaves one thing. Rascal picks up the lump of clay, and he holds it over the belt. Everybody gets hold of the handle, ready to push. But Rascal doesn’t let go. “I think,” he says, “I’d like to do this one by hand.” “That’ll take hours,” says {name}. “And it won’t be perfect.” “I know,” says Rascal. He doesn’t pull down his goggles. He pushes them up, so that he can see. His first try looks like a hat. His second try looks like somebody sat on the hat. But he doesn’t stop.',
  'And here’s Grandma, one day late for tea. “I broke your cup,” says Rascal, straight away. “I’m sorry. Then I made you this.” It leans to the left. You can see his paw prints, all the way around. Grandma turns it over, and she looks at every one. “Do you know,” she says, “my grandma made the old one with her own paws? She said that the first one she made looked like a hat.” And she drinks three cups of tea out of it, and it only leaks a bit. “This one remembers who made it,” says Grandma. “That’s the best thing for a cup to remember.”',
  'Rascal still breaks things. It’s how you know that he’s in. But these days he picks up the bits, and he gets out the glue, and he asks a friend to come and hold the other end. And the sheep sleeps in the bathtub. In the spring, they made it into two more sweaters, and it was still a sheep. That’s the good thing about wool. High up in the Lumiverse, one more star blinks on. It’s a little bit wonky. Goodnight, {name}.',
];

export default {
  id: 'machine-that-put-things-back',
  title: 'The Machine That Put Things Back',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Rascal the raccoon has broken Grandma’s best cup, so he builds a machine that puts things back to how they were before. It works! It works a bit too well. The cake goes back to being flour and eggs. The sweaters go back to being sheep. And now the mayor is a baby, and somebody has to hold her.',
  lesson:
    'Breaking is quick and mending is slow, but slow is fine, and you don’t have to do it on your own.',
  artStyle:
    'Busy, warm vintage ink-and-watercolor full of springs, pipes, brass horns and funny little details to find, in teal, rust and butter yellow. Rascal is one scruffy gray raccoon with a black mask, a striped tail and goggles pushed up on his head. The machine is a patchwork of bathtub, bicycle wheels, tuba and conveyor belt, with a round mouth at one end (IN) and a square one at the other end (OUT), always the same way around. The mayor is one round white goose with a gold sash; from page 9 to page 15 she’s one fluffy yellow gosling in an enormous gold sash. No letters or numbers anywhere.',
  scenes: [
    'Rascal the raccoon in his cluttered workshop frozen in mid-air at the moment of dropping a beautiful blue teacup, the cup in pieces on the floor under his horrified face; the child in the doorway.',
    'Rascal on his knees holding two bits of blue cup, ears down; the child with a dustpan; on the shelf above, a photo of a sweet old grandmother raccoon drinking from that very cup.',
    'The machine finished: a wonderful tangle of bathtub, bicycle wheels, tuba and conveyor belt with a round opening at one end and a square one at the other, a big lever; Rascal proudly presenting with a flourish; the child walking around it.',
    'Out of the square end rolls the blue cup, whole and shining; Rascal leaping in the air, arms up, the child clapping; the belt still rolling, the lever quivering.',
    'A line of villagers stretching down the lane with broken things: umbrella, teddy with one arm, bent spoon, one-wheeled cart; happy people leaving with mended things; Rascal in his glory, the child collecting from the square end.',
    'The baker putting a tall frosted cake with one squashed corner on the belt; at the square end: a sack of flour, a jug of milk, sugar, and three eggs, with an indignant hen just arrived to sit on them.',
    'Chaos building: three surprised sheep standing on the belt’s end wearing knitting labels as pictures, a woman in just her undershirt shivering, a small forest sprouting out of a bookshelf, a wooden chair growing leaves under a sitting old man.',
    'Rascal lunging too late as Grandma’s blue cup slides off its “safe place” into the round end; at the square end a small gray lump of wet clay plops out; his face falling completely.',
    'The mayor goose, mid-speech with finger up, being carried off by the belt; at the square end a tiny fluffy yellow gosling in a huge gold sash looking up and starting to cry; the baker catching her.',
    'Rascal shoving his own machine’s back end into its round mouth with both feet braced; the machine swallowing its own belt in a cloud of nuts and bolts, folding in on itself.',
    'The smoke clearing on a heap of junk (bathtub, two bicycles, a tuba) with the villagers standing around among sheep and saplings, holding eggs; Rascal in the middle, very small, everybody looking at him.',
    'Rascal curled up inside the empty bathtub with his tail over his face; the child leaning on the edge of the tub, chin on arms, speaking softly, holding out one small bolt.',
    'Night in the workshop: everyone helping rebuild; the child drawing the plan on the floor in chalk with an arrow curving the opposite way, pointing from the square end to the round end; Rascal staring at it with dawning joy; Mr. Finch handing over screws from a bush.',
    'Morning: villagers all turning a big hand crank together; sheep trotting in at the square end, sweaters hopping out of the round end; the little forest turning back to books that drop into arms; Mr. Finch, back on his chair.',
    'The baker gently setting the yellow gosling on the belt with a kiss; at the round end the mayor, full size again, dignified, with her sash on, holding the tip of one wing and not noticing; everyone trying not to laugh.',
    'Rascal alone at the square end holding the small gray lump of clay over the belt, hesitating, then turning and looking at the workbench with a little potter’s wheel; the child beside him.',
    'Teatime in lamplight: a tiny old grandmother raccoon holding a lopsided blue cup with paw prints pressed in it, beaming; Rascal anxious and hopeful; the child with cake; the leftover sheep under the table.',
    'Evening workshop: the machine turned into a bed for the one leftover sheep, Rascal and the child on the roof with mugs, looking up at one new bright star; the tuba planted with flowers.',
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
      ask: 'Rascal is ready to turn it on. What should {name} do: count down, or hold his tail?',
      options: [
        {
          icon: '🚀',
          label: 'Count down',
          line: '“Three, two, one,” says {name}. And Rascal pulls on the word two.',
        },
        {
          icon: '🦝',
          label: 'Hold his tail',
          line: '{name} holds on to Rascal’s stripy tail, just in case. It’s a good idea to hold something.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Rascal is ready to try again, but he’s still wobbly. What should {name} say: “We’ll go slowly,” or “I’ll help you”?',
      options: [
        {
          icon: '🐢',
          label: 'We’ll go slowly',
          line: '“We’ll go slowly,” says {name}. Rascal makes a face. But he nods.',
        },
        {
          icon: '🔧',
          label: 'I’ll help you',
          line: '“I’ll help you,” says {name}. “And I’ll ask you questions.” “Good,” says Rascal. “This time, I’ll hear them.”',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['oops-to-wow', 'pile-up'],
} satisfies StarterStory;
