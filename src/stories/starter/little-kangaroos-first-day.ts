import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'School! Kip’s first day!',
  '“Bye, Mum!” Hop, hop!',
  'A bush? With FEET?',
  '“Kip’s mum?” “No. Bush.”',
  'The coat rack? HONK!',
  '“I am Kevin.”',
  'Wobble... LEAP! Oh no.',
  '“MUM?” Oh, Kip.',
  'Mum sits. {name} sits.',
  '“What if he’s FINE?”',
  '“Three o’clock. See?”',
  'Mum’s own sandwich. Yum!',
  'No bush. Kip looks.',
  'Three o’clock! WHUMP!',
  '“How was YOUR day?”',
  'One wave. Who’s THAT bush?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s the first day at Bush School. {name} is the Welcome Helper. Here comes Kip, the little kangaroo. And here comes his mum. She’s got ten sandwiches, and three hats.',
  '“Now, don’t be sad,” says Mum. “I’m not!” says Kip. “Bye, Mum!” Hop, hop, hop! In he goes. He doesn’t look back. Mum looks into her pouch. It’s empty.',
  'It’s circle time. Miss Prickle the echidna says hello to everybody. {name} looks at the window. There’s a bush next to it. It wasn’t there before. It has two very big feet. Sniff, goes the bush.',
  '{name} goes over to the bush. “Are you Kip’s mum?” whispers {name}. “No,” says the bush. “I’m a bush.” A big tear runs down one of the leaves.',
  'Next, it’s painting time. Kip paints a big orange sun. Now the bush has gone. But there’s a new coat rack at the back. It has big feet. It blows its nose on a scarf. HONK!',
  'At snack time, there’s a new boy. He’s very, very tall. He has a cap, and a moustache. “I’m Kevin,” he says. “I’m six.” Then Kevin cuts up Kip’s apple for him. “That new boy is weird,” says Kip.',
  'Out in the yard, Kip walks along a log. It’s a low one. He wobbles a little. “I’VE GOT YOU!” shouts Kevin, and he LEAPS. Off comes the cap. Off comes the moustache. It lands on Miss Prickle.',
  '“MUM?” says Kip. His ears go down. He isn’t on the log any more. “I was doing it by MYSELF,” he says. Mum looks at the log. She looks at Kip. “Oh,” she says.',
  'Mum goes and sits outside the gate. {name} is the Welcome Helper. So {name} goes and sits there, too. “He didn’t look back,” says Mum. “And my pouch is cold.”',
  '“Are you scared that he’ll get hurt?” asks {name}. “No,” says Mum. “I’m scared that he won’t. I’m scared that he’ll be just FINE.” She sniffs. “And then what am I for?”',
  '{name} knows what to do on a first day. “You get a sash that says NEW,” says {name}. “And you keep something from home. And you know when it’s over.” {name} draws a clock. It says three.',
  'So Mum goes for a walk. She sits on a bench, and she eats a sandwich. It’s a whole one. Nobody asks for a bite. Nobody sits on it. “Goodness,” says Mum. “There’s CHEESE in these.”',
  'It’s rest time at school. Kip sits up. He looks at the window. There isn’t a bush. He looks at the back. There isn’t a new coat rack. His ears go down a bit. “She’ll be back at three,” whispers {name}.',
  'It’s three o’clock! The door opens. There’s Mum, right at the gate. Kip runs, and he JUMPS. WHUMP! He goes into the pouch headfirst. He has paint on his ears, and he’s lost a shoe. He talks and talks.',
  'Kip’s head pops out. He sees the sash. It says NEW. “Was it your first day, too?” he asks. “It was,” says Mum. “I cried in a bush.” Kip pats her. “That’s okay,” he says. “You’ll be better at it tomorrow.”',
  'The next morning, there’s one hug, and there’s one wave. Kip hops in. Then he stops. He looks back! Mum waves. And that’s all. Well done, Mum! But {name} looks over the fence. There’s a bush, and it’s wearing a tie. “Dad?” says {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s the first day at Bush School, and {name} is the Welcome Helper. That means helping anybody who’s new. Here comes Kip, a very small kangaroo. Here comes his mum, with fourteen sandwiches and three hats.',
  '“Now, you mustn’t be sad,” says Mum. “Okay,” says Kip. “Bye!” And in he hops. He doesn’t look back once. Mum stands at the gate. She looks into her pouch. There’s nothing in it but a crumb.',
  'It’s circle time. Miss Prickle, who’s an echidna, says good morning to everybody, one at a time. {name} looks over at the window. There’s a bush. There wasn’t a bush before. It has very big feet. “Sniff,” says the bush.',
  '{name} goes over, very quietly. “Excuse me,” whispers {name}. “Are you Kip’s mum?” “No,” says the bush. “I’m a bush.” There’s a bit of a silence. A tear rolls down a leaf. “It’s raining,” says the bush.',
  'Next, it’s painting time. Kip paints a big orange sun. {name} looks around. The bush has gone. But there’s a new coat rack at the back of the room. It has very big feet. It takes one of the scarves, and blows its nose. HONK!',
  'At snack time, there’s a new boy at the table. He’s extremely tall. He’s wearing a school cap, and a moustache. “Hello,” says the new boy. “I’m Kevin. I’m six.” Then Kevin leans over, and cuts up Kip’s apple. “That new kid’s a bit weird,” Kip tells {name}.',
  'Out in the yard, Kip is walking along a log. It’s only as high as your ankle. He wobbles, just a bit. “I’VE GOT YOU, MY BABY!” shouts Kevin, and leaps. Off comes the cap. Off comes the moustache. It lands on Miss Prickle. It suits her.',
  '“MUM?” says Kip. Everybody has gone quiet. Kip’s ears go all the way down. “I was nearly at the end,” he says. “I was doing it by MYSELF.” Mum looks at the log. It’s a very small log. “Oh,” she says. “You were.”',
  'Mum goes out, and sits by the gate. {name} thinks about it. The Welcome Helper looks after anybody who’s new, and a bit wobbly. So {name} sits down, too. “He didn’t look back,” says Mum. “Not once. And my pouch is cold. There’s a draft.”',
  '“Are you scared that he’ll fall?” asks {name}. “No,” says Mum. She thinks. “I’m scared that he won’t. What if he’s just FINE in there, all day, without me? What am I for, then?” It’s a hard question. {name} doesn’t laugh.',
  '{name} knows just what to do. “It’s your first day, too,” says {name}, and gives Mum a sash that says NEW. “You can keep one thing from home. And you’ve got to know when it ends.” {name} draws a clock in the dust. It says three.',
  'So Mum goes for a walk, all alone. She sits down on a bench, and she eats a sandwich. She eats the whole thing. Nobody asks for a bite. Nobody drops it in a pond. “Goodness,” says Mum. “There’s CHEESE in these.”',
  'Back at school, it’s rest time. Kip can’t lie still. He looks over at the window. There isn’t a bush. He looks at the back of the room. There’s no big coat rack. His ears droop, just a bit. “She’ll be back at three,” whispers {name}. “I KNOW,” says Kip.',
  'Ding! It’s three o’clock. The door opens, and there’s Mum, right by the gate. Kip hops, and he hops faster, and then he JUMPS. WHUMP! He goes into the pouch headfirst. Only his feet stick out. He has paint on his ears, and he’s lost a shoe. He’s telling her all of it, upside down.',
  'Kip’s head pops out again. He looks up at the sash. NEW, it says. “How was YOUR first day?” he asks. “I cried in a bush,” says Mum. “And after that, I had a sandwich.” Kip pats her on the arm. “That’s okay,” he says. “It’s easier on the second day. {name} told me.”',
  'The next morning, there’s one hug, and one wave. In hops Kip. Then he stops at the door, and he looks back. Mum waves, just once. She goes off, humming. “Well done,” says {name}. But there’s something behind the fence. It’s a bush. It’s a big one, and it’s wearing a tie. “Dad?” says {name}. “Sniff,” says the bush.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s the first day at Bush School, and {name} is the Welcome Helper. It’s a big job. You have to look after anybody who’s new, and a bit wobbly. Here comes Kip, a very small kangaroo with a red backpack. Here comes his mum. She’s got fourteen sandwiches, three hats, and a spare hat, in case of the other hats.',
  '“Now, you mustn’t be sad,” says Mum. “It’s all right to cry. We could go home, if you like. We could go home NOW.” “Okay, bye!” says Kip, and in he hops. He doesn’t look back once. Mum stands at the gate for quite a while. She looks into her pouch. There’s nothing in there but a crumb.',
  'It’s circle time. Miss Prickle, who’s an echidna, and very careful about hugs, says good morning to everybody in turn. {name} looks over at the window. There’s a bush there. There wasn’t a bush there yesterday. It has two very big feet, and it’s leaning. “Sniff,” says the bush.',
  '{name} goes over, very quietly, and kneels down. “Excuse me,” whispers {name}. “Are you Kip’s mum?” “No,” says the bush. “I’m a bush.” There’s a bit of a silence. A large tear rolls down one of the leaves, and lands on a foot. “It’s only dew,” says the bush.',
  'Next, it’s painting time. Kip paints an orange sun, and gives it legs. {name} looks around. The bush has gone, and that ought to be good news. But there’s a new coat rack at the back of the room, and it has very big feet. It picks out a scarf, and blows its nose. HONK! “Whose scarf was that?” says {name}. “Mine,” says a wombat, sadly.',
  'At snack time, there’s a new boy at the table. He’s extremely tall. He’s wearing a school cap, and a moustache, and his knees are up by his ears. “Hello, fellow children,” says the new boy. “I’m Kevin. I’m six.” Then Kevin leans over, and cuts Kip’s apple into very small pieces. “That new kid’s a bit weird,” Kip tells {name}.',
  'Out in the yard, Kip is walking along a log. It’s about as high as your ankle. He’s nearly at the end, all by himself, when he wobbles, just a bit. “I’VE GOT YOU, MY BABY!” shouts Kevin, and takes off. It’s a wonderful leap. Everybody says so later. Off comes the cap. Off comes the moustache. It lands on Miss Prickle, and it rather suits her.',
  '“MUM?” says Kip. Nobody moves. Kip isn’t on the log any more. He’s been picked up, and put down safely, next to it. His ears go all the way down. “I was nearly at the end,” he says. “I was doing it by MYSELF.” Mum looks at the log. It’s really a very small log. “Oh,” she says, in a very small voice. “You were.”',
  'Mum goes out, and sits down by the gate. {name} thinks about it. The Welcome Helper looks after anybody who’s new, and a bit wobbly. It doesn’t say how old they’ve got to be. So {name} goes and sits down, too. “He didn’t look back,” says Mum, after a while. “Not once. And my pouch is cold. There’s a draft in it.”',
  '“Are you scared that he’ll fall off something?” asks {name}. “No,” says Mum. Then she’s quiet for a bit. “I’m scared that he won’t. What if he’s perfectly FINE in there, all day long, without me? Then what am I for?” It’s a hard question, and {name} doesn’t laugh. “He wouldn’t be fine if he didn’t have a you,” says {name}.',
  '{name} knows just what to do. “It’s your first day, too,” says {name}, and gives Mum the sash that says NEW. “First, you keep one little thing from home.” Mum finds one of Kip’s socks, and puts it into her pouch. “And then you’ve got to know when it’s over.” {name} draws a clock in the dust. It says three.',
  'So Mum goes for a walk, all by herself. It feels like going out without a coat. She sits down on a bench, and she eats a sandwich. She eats the whole thing, right to the end. Nobody asks for a bite. Nobody drops it in a pond. “Goodness,” says Mum. “There’s CHEESE in these.” She’s been making them for years.',
  'Back at school, it’s rest time, and everybody’s lying on a mat. Kip sits up. He looks over at the window. There isn’t a bush. He looks at the back of the room. There’s no big coat rack, either. His ears droop, only a little. “She’ll be back at three,” whispers {name}, from the next mat. “I KNOW,” says Kip. “I was only looking for the bush.”',
  'Ding! It’s three o’clock. The door opens, and there’s Mum, right by the gate. (She’s been there since two.) Kip hops, and he hops faster, and then he JUMPS. WHUMP! He goes into the pouch headfirst, till only his feet stick out. He has paint on his ears, and he’s lost a shoe. {name} can hear him in there, telling her all of it at once.',
  'Kip’s head pops out again, the right way up. He looks at the sash. NEW, it says. “How was YOUR first day?” he asks. Mum thinks about it. “I cried in a bush,” she says. “And then I had a very good sandwich.” Kip pats her on the arm. “That’s okay,” he says. “Everybody cries on the first day. It’s easier on the second one. {name} told me.”',
  'The next morning, there’s one hug, and one wave, and that’s it. In hops Kip. Then he stops at the door, and he looks back. Mum waves again. She doesn’t cry. She goes off to find a bench. “Well done,” says {name}. And then {name} sees something behind the fence. It’s a bush, a very big one, and it’s wearing a tie. “Are you Kip’s dad?” says {name}. “No,” says the bush. “Sniff.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s the first day at Bush School, and {name} is the Welcome Helper. It’s a big job. You have to look after anybody who’s new, and feeling a bit wobbly. Here comes Kip, a very small kangaroo with a red backpack. Here comes his mum. She’s carrying fourteen sandwiches, three hats, a spare hat in case anything happens to the other hats, and a bandage, unwrapped, just to save time.',
  '“Now, you mustn’t be sad,” says Mum. “It’s perfectly all right to cry. We could go home, if you like. We could go home NOW.” “Okay, bye!” says Kip, who hasn’t heard any of it, and in he hops. He doesn’t look back once. Mum stands at the gate for quite a while. She looks down into her pouch. There’s nothing in there but a crumb.',
  'It’s circle time. Miss Prickle, who’s an echidna, and very careful about hugs, says good morning to everybody in turn. {name} happens to look over at the window. There’s a bush there. There wasn’t a bush there yesterday, and most bushes stay outside. This one has two very big feet, and it’s leaning toward the red backpack. “Sniff,” says the bush.',
  '{name} goes over, very quietly, and kneels down beside it. “Excuse me,” whispers {name}. “Are you Kip’s mum?” “No,” says the bush. “I’m a bush.” There’s a bit of a silence. A large tear rolls down one of the leaves, and lands on a foot. “That’s dew,” says the bush. “We get a lot of it. Is he drinking his water?”',
  'Next, it’s painting time. Kip paints an orange sun, and gives it legs. {name} looks around. The bush has gone, and that ought to be good news. But there’s a new coat rack at the back of the room. It’s wearing eleven coats, and it has very big feet. It chooses a scarf, and blows its nose on it. HONK! “Whose scarf was that?” says {name}. “Mine,” says a wombat, sadly.',
  'At snack time, there’s a new boy at the table. He’s extremely tall. He’s wearing a school cap, and a moustache, and his knees are up by his ears. “Hello, fellow children,” says the new boy. “I’m Kevin. I’m six. I enjoy mud.” Then Kevin leans over, and cuts Kip’s apple into very small pieces, and wipes Kip’s chin. “That new kid’s a bit weird,” Kip tells {name}. “I think he likes me, though.”',
  'Out in the yard, Kip is walking along a log. It’s about as high as your ankle. He’s nearly at the end, all by himself, with his tongue out, when he wobbles, just a bit. “I’VE GOT YOU, MY BABY!” shouts Kevin, and takes off. It’s a wonderful leap. Everybody says so later. It goes right over the slide. Off comes the cap. Off comes the moustache. It lands on Miss Prickle, and it rather suits her.',
  '“MUM?” says Kip. Nobody moves. Kip isn’t on the log any more. He’s been picked up, and put down safely, right next to it. His ears go all the way down. “I was nearly at the end,” he says. “I was doing it by MYSELF.” He isn’t shouting. It would be easier if he were shouting. Mum looks at the log. It’s really a very small log. “Oh,” she says, in a very small voice. “You were.”',
  'Mum goes out, and sits down by the gate, with her cap in her lap. {name} looks at the sash. The Welcome Helper looks after anybody who’s new, and a bit wobbly. It doesn’t say how old they’ve got to be. So {name} goes and sits down beside her. “He didn’t look back,” says Mum, after a while. “Not once. I had a wave all ready. And my pouch is cold. There’s a draft in it.”',
  '“Are you scared that he’ll fall off something?” asks {name}. “No,” says Mum. Then she’s quiet for a bit. “I’m scared that he won’t. What if he’s perfectly FINE in there, all day long, without me? Then what am I for?” It’s a hard question, and {name} doesn’t laugh. {name} thinks about Kip hopping in like that, with his ears up. “I think he’s only fine because he’s got you,” says {name}. “He didn’t look back, because he knew that you were there.”',
  '{name} knows just what to do. “It’s YOUR first day, too,” says {name}, and gives Mum the spare sash, the one that says NEW. “First, you keep one little thing from home.” Mum finds one of Kip’s socks, and puts it into her pouch. That’s better. “And then you’ve got to know when it’s over.” {name} draws a big clock in the dust, and it says three. “He’ll come out of that door, there. He’ll have paint on him.”',
  'So Mum goes for a walk, all by herself. It feels a bit like going out without a coat. She sits down on a bench in the sun, and she eats a sandwich. She eats the whole thing, right to the end. Nobody asks for a bite. Nobody drops it in a pond, or gives it to a beetle. “Goodness,” says Mum. “There’s CHEESE in these.” She’s been making them for years. She has another one, to be sure. Then she looks at a clock. It’s ten to eleven.',
  'Back at school, it’s rest time, and everybody’s lying on a mat. Kip sits up. He looks over at the window. There isn’t a bush. He looks at the back of the room. There’s no big coat rack, either. It all looks very tidy. His ears droop, only a little. “She’ll be back at three,” whispers {name}, from the next mat. “I KNOW,” says Kip. “I was only looking for the bush.” He lies down again. “It was a nice bush,” he says.',
  'Ding! It’s three o’clock. The door opens, and there’s Mum, right by the gate. (She’s been there since two.) Kip hops, and he hops faster, and then he JUMPS. WHUMP! He goes into the pouch headfirst, till only his feet stick out. He has paint on his ears, and he’s lost a shoe, just as {name} said that he would. You can hear him in there, telling her all of it at once. “And I went back on the log,” says the pouch. “And I got to the END.”',
  'Kip’s head pops out again, the right way up. He looks at the sash. NEW, it says. “How was YOUR first day?” he asks. Nobody else has asked her. Mum thinks about it. “I cried in a bush,” she says. “And then I had a very good sandwich.” Kip pats her on the arm, the way that she always pats him. “That’s okay,” he says. “Lots of people cry on the first day. It’s easier on the second one. {name} told me.”',
  'The next morning, there’s one hug, and one wave, and that’s it. In hops Kip. Then he stops at the door, all by himself, and he looks back. Mum waves. She doesn’t cry, or not so that you’d notice. She goes off to find her bench. “Well done,” says {name}. And then {name} sees something behind the fence. It’s a bush, a very big one, and it’s wearing a tie. “Excuse me,” says {name}. “Are you Kip’s dad?” “No,” says the bush. “I’m a bush. Did he look back?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s the first day at Bush School, and {name} is the Welcome Helper. It’s a big job. You have to look after anybody who’s new, and feeling a bit wobbly, and you can always tell who it is by their knees. Here comes Kip, a very small kangaroo with a red backpack. His knees are fine. Here comes his mum. She’s carrying fourteen sandwiches, three hats, a spare hat in case anything happens to the other hats, and a bandage, unwrapped, just to save time.',
  '“Now, you mustn’t be sad,” says Mum. “It’s perfectly all right to cry. We could go home, if you like. We could go home NOW.” “Okay, bye!” says Kip, who has seen a sandpit, and hasn’t heard any of it. In he hops. He doesn’t look back once. Mum stands at the gate for quite a while. The bell goes. A leaf falls off the gum tree. She looks down into her pouch, and there’s nothing in there but a crumb. She leaves the crumb where it is.',
  'It’s circle time. Miss Prickle, who’s an echidna, and very careful about hugs, says good morning to everybody in turn. {name} happens to look over at the window. There’s a bush there. There wasn’t a bush there yesterday, and on the whole, bushes stay outside. This one has two very big feet, and it’s leaning toward the red backpack. “And what did we all have for breakfast?” says Miss Prickle. “Toast,” says Kip. “He left the crusts,” says the bush.',
  '{name} goes over, very quietly, and kneels down beside it. “Excuse me,” whispers {name}. “Are you Kip’s mum?” “No,” says the bush. “I’m a bush.” There’s a bit of a silence. A large tear rolls down one of the leaves, and lands on a foot. “That’s dew,” says the bush. “We get a lot of it, in my family. Is he drinking his water? I’m only asking as a bush.”',
  'Next, it’s painting time. Kip paints an orange sun, and gives it legs. {name} looks around. The bush has gone, and that ought to be good news. But there’s a new coat rack at the back of the room. It’s wearing eleven coats, and it has very big feet, and when Kip holds up his painting, it claps. Then it chooses a scarf, and blows its nose on it. HONK! “Whose scarf was that?” says {name}. “Mine,” says a wombat, sadly. “It was my good one.”',
  'At snack time, there’s a new boy at the table. He’s extremely tall. He’s wearing a school cap, and a moustache, and his knees are up by his ears. “Hello, fellow children,” says the new boy. “I’m Kevin. I’m six. I enjoy mud, and staying up late.” Then Kevin leans over, and cuts Kip’s apple into very small pieces, and wipes Kip’s chin. Miss Prickle looks at her list. There isn’t a Kevin on it. She looks at Kevin. She’s been a teacher for thirty years, and she puts the list away. “That new kid’s a bit weird,” Kip tells {name}. “I think he likes me, though.”',
  'Out in the yard, Kip is walking along a log. It’s about as high as your ankle. He’s nearly at the end, all by himself, with his tongue out, and he’s never got so far before. Then he wobbles, just a bit. “I’VE GOT YOU, MY BABY!” shouts Kevin, and takes off. It’s a wonderful leap. Everybody says so later. It goes right over the slide, and the wombat. Off comes the cap. Off comes the moustache. It lands on Miss Prickle, and it rather suits her. And then it’s very, very quiet.',
  '“MUM?” says Kip. Nobody moves. Kip isn’t on the log any more. He’s been picked up, and put down safely, right next to it, which is the one place that he didn’t want to be. His ears go all the way down. “I was nearly at the end,” he says. “I was doing it by MYSELF.” He isn’t shouting. It would be easier if he were shouting. Mum looks at the log. From up in the air, it had looked so high. It’s really a very small log. “Oh,” she says, in a very small voice. “You were.”',
  'Mum goes out, and sits down by the gate, with her cap in her lap. {name} looks at the sash. The Welcome Helper looks after anybody who’s new, and a bit wobbly. It doesn’t say how old they’ve got to be. So {name} goes and sits down beside her, on the curb. They watch an ant. “He didn’t look back,” says Mum, after a while. “Not once. I had a wave all ready. And my pouch is cold. I never knew that there was a draft in it. There’s always been somebody in the way.”',
  '“Are you scared that he’ll fall off something?” asks {name}. “No,” says Mum. Then she’s quiet for a bit. “I’m scared that he won’t. What if he’s perfectly FINE in there, all day long, without me? Then what am I for?” It’s a hard question, and {name} doesn’t laugh. {name} thinks about Kip hopping in like that, with his ears up. Some people have to keep checking. Kip never even wondered. “I think he’s only fine because he’s got you,” says {name}. “He didn’t look back, because he already knew that you were there.”',
  '{name} knows just what to do. “It’s YOUR first day, too,” says {name}, and gives Mum the spare sash, the one that says NEW. “First, you keep one little thing from home.” Mum finds one of Kip’s socks, and puts it into her pouch, and that’s one end of the draft sorted out. “And then you’ve got to know when it’s over.” {name} draws a big clock in the dust, and it says three. “He’ll come out of that door, there. He’ll have paint on him. He’ll have lost a shoe. They always do.” “Three,” says Mum. “I can do three.”',
  'So Mum goes for a walk, all by herself. It feels a bit like going out without a coat. She sits down on a bench in the sun, and she eats a sandwich. She eats the whole thing, right to the end. Nobody asks for a bite. Nobody drops it in a pond, or gives it to a beetle that looked hungry. “Goodness,” says Mum. “There’s CHEESE in these.” She’s been making them for years. She has another one, to be sure. She hums a bit. She used to like humming. Then she looks at a clock, and it’s ten to eleven.',
  'Back at school, it’s rest time, and everybody’s lying on a mat. Kip sits up. He looks over at the window. There isn’t a bush. He looks at the back of the room. There’s no big coat rack, either. It all looks very tidy, and very big. His ears droop, only a little. So he’d known the whole time, thinks {name}. “She’ll be back at three,” whispers {name}, from the next mat. “I KNOW,” says Kip. “I was only looking for the bush.” He lies down again. “It was a nice bush,” he says. “It had good feet.”',
  'Ding! It’s three o’clock. The door opens, and there’s Mum, right by the gate. (She’s been there since two. That’s not bad. She’d wanted to be there since noon.) Kip hops, and he hops faster, and then he JUMPS. WHUMP! He goes into the pouch headfirst, till only his feet stick out. He has paint on his ears, and he’s lost a shoe, just as {name} said that he would. You can hear him in there, telling her all of it at once. “And I went back on the log,” says the pouch. “And I got to the END.” “By yourself,” says Mum. “By MYSELF,” says the pouch.',
  'Kip’s head pops out again, the right way up. He looks at the sash. NEW, it says. “How was YOUR first day?” he asks. Nobody else has asked her. Mum thinks about it. “I cried in a bush,” she says. “And then I had a very good sandwich. I’d say that it was about half and half.” Kip pats her on the arm, the way that she always pats him. “That’s normal,” he says. “Lots of people cry on the first day. It’s easier on the second one. {name} told me.” And he finds the crumb, in the bottom of the pouch, and eats it.',
  'The next morning, there’s one hug, and one wave, and that’s it. In hops Kip. Then he stops at the door, all by himself, and he looks back. Mum’s got a wave all ready. She doesn’t cry, or not so that you’d notice. She goes off to find her bench, humming. “Well done,” says {name}, and starts to put the sash away. And then {name} sees something behind the fence. It’s a bush, a very big one, and it’s wearing a tie. “Excuse me,” says {name}. “Are you Kip’s dad?” “No,” says the bush. “I’m a bush.” There’s a bit of a silence. “Did he look back?” says the bush. {name} gets the sash out again.',
];

export default {
  id: 'little-kangaroos-first-day',
  title: 'Mum’s First Day',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Kip the little kangaroo loves his first day at Bush School. It’s his mum who can’t manage. There’s a new bush in the classroom, and it’s crying. There’s a new boy called Kevin, and he’s six feet tall.',
  lesson:
    'Grown-ups have first days, too. Missing somebody is part of loving them, and three o’clock always comes.',
  artStyle:
    'Dry, funny picture-book art in loose ink and warm watercolor: a sunny Australian bush school with a big gum tree and a low wooden fence, Kip, a small bouncy joey with a red backpack, and his mum, a tall gray kangaroo in terrible disguises (a bush with big feet, a coat rack, a very tall schoolboy with a stuck-on moustache). Miss Prickle the echidna teaches in round glasses. Plenty of white space, golden light, dusty greens and terracotta. The joke is always in the picture: everybody can see her feet.',
  scenes: [
    'The school gate in morning sun: Kip bouncing, his mum loaded with bags, sandwiches and hats; the child wearing a WELCOME HELPER sash.',
    'Kip hopping through the school door without a backward look; Mum at the gate, looking down into her empty pouch.',
    'Circle time: Miss Prickle the echidna and small animals on a rug; by the window, a leafy bush with two enormous gray feet.',
    'The child crouching beside the bush, whispering; a wet eye peeping out through the leaves.',
    'Painting time: small animals at easels; behind them a coat rack wearing coats, scarves and a pouch, blowing its nose on a scarf.',
    'Snack time: a six-foot kangaroo squashed on a tiny chair in a school cap and crooked stuck-on moustache, cutting up Kip’s apple.',
    'The playground: Kip wobbling on a low log, arms out; Kevin leaping through the air, cap and moustache flying off.',
    'Kip standing on the grass beside the log with drooping ears, Mum holding her cap; the whole class silent.',
    'Outside the gate: Mum sitting on the curb with her empty pouch, the child sitting next to her; dusty road and gum leaves.',
    'Close on Mum and the child on the curb, Mum looking at the crumb in her palm.',
    'The child tying the WELCOME HELPER’s spare NEW sash on Mum, and drawing a big clock face with the hands at three.',
    'Mum on a sunny bench in town with a NEW sash, eating a whole sandwich by herself, amazed.',
    'Rest time in a dim classroom: small animals on mats; Kip sitting up, looking at the empty space by the window; the child on the next mat.',
    'Three o’clock: Kip flying headfirst into Mum’s pouch at the gate, feet sticking out, one shoe missing, paint everywhere.',
    'Walking home: Kip’s face popping out of the pouch, looking up at Mum’s NEW sash; the child waving at the gate.',
    'The next morning at the gate: Kip looking back and waving, Mum waving once; behind the fence, a second, much bigger bush in a necktie.',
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
      ask: 'The bush looks very sad. What should {name} do: pass it a tissue, or pat one of its leaves?',
      options: [
        {
          icon: '🤧',
          label: 'Pass a tissue',
          line: '{name} holds out a tissue. It goes into the leaves. There’s a very loud HONK, and it doesn’t come back out.',
        },
        {
          icon: '🍃',
          label: 'Pat a leaf',
          line: '{name} pats a leaf, gently. “Thank you,” says the bush. “That’s my ear.”',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Mum is having a hard first day. What should {name} share: half a cookie, or a hand to hold?',
      options: [
        {
          icon: '🍪',
          label: 'Half a cookie',
          line: '{name} breaks a cookie in two. Mum gets the bigger half. She doesn’t cut it up.',
        },
        {
          icon: '🤝',
          label: 'A hand to hold',
          line: '{name} holds out a hand. Mum’s paw is very big, and quite soggy.',
        },
      ],
    },
  ],
  voice: 'deadpan',
  touches: ['big-little-moments', 'slow-down'],
} satisfies StarterStory;
