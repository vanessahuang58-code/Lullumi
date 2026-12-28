import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'BABY CARROTS! “Aww, babies!” says {name}.',
  '“WE ARE NOT BABIES!”',
  '“Blanket?” “NO! We work!”',
  'Tap, tap! Ring, ring! “Hello? No!”',
  'Beep, beep! CRASH! PUFF!',
  'Splash! Bubble beards! Splash!',
  'Oh no! Big Kev’s mustache!',
  'Up, up, up! Wobble… CRASH!',
  '“WAAAH!” Ten sad carrots.',
  '“Hard day at work?” asks {name}. “Yes!”',
  '“One soft meeting. I will read!”',
  '“Once upon a time…” Yawn.',
  '“Do grown-ups nap?” “Look! Dad!”',
  'Zzz. “Good night, babies.” “We are not…”',
  'Grandma Carrot kisses each one.',
  'New bag! VERY BUSY CARROTS! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} finds a bag in the kitchen. The bag says BABY CARROTS. {name} looks inside. There are ten little orange carrots, all sleeping in a row. “Aww!” says {name}. “Hello, babies!”',
  '“WE ARE NOT BABIES!” shout the carrots. Out of the bag they march! Mr. Snap has a tie. Ms. Nibbs has a very small bag for work. Big Kev has a green mustache. “We are grown-ups,” says Mr. Snap. “We have JOBS.”',
  '“Oh! Sorry!” says {name}. “Would you like a blanket?” “NO!” say the carrots. “Blankets are for babies! We need an OFFICE.” An office is a place where grown-ups go to work. {name} looks around the kitchen for one.',
  'Now each carrot has a little space to work in. Tap, tap, tap! They type on crackers. They talk on bean phones. “Hello?” says Mr. Snap. “Yes. No. Buy more dirt. Bye.” “You work very hard,” says {name}.',
  'Next, Ms. Nibbs drives to a meeting. Her car is the butter dish! Beep, beep! She goes too fast. CRASH! She drives into the bag of flour. PUFF! Now all the carrots are white. “Everything is fine,” says Ms. Nibbs.',
  '“Would you like a bath?” asks {name}. “NO!” say the carrots. “Baths are for babies! This is a meeting. It’s a meeting in warm water.” In they jump. Splash! They make beards out of bubbles. It is a very long meeting.',
  'Then Big Kev’s mustache falls off in the water. His lip shakes. “I’m not crying,” he says. “I am just leaking.” {name} finds the mustache, dries it, and puts it back on. “There,” says {name}. “Very grown-up.” Big Kev holds on to {name}’s thumb.',
  'After the meeting, they build a tower. It is made of sugar cubes. “Higher!” says Mr. Snap. “Higher!” says Ms. Nibbs. Up, up, up it goes. It wobbles to the left. It wobbles to the right. CRASH! Down it comes!',
  'Now everybody is cross. “You pushed it!” “No, YOU pushed it!” “It’s MY tower!” “WAAAH!” All ten carrots sit down on the floor and yell. “Are you crying?” asks {name}. “NO!” cry the carrots. “This is a LOUD MEETING!”',
  '{name} knows what this is. They are very, very tired. But {name} does not say “babies.” {name} sits down next to them. “You had a long day at work,” says {name}. “Yes,” sniffs Mr. Snap. “Such a long day.”',
  '“I think you need one more meeting,” says {name}. “A quiet one.” {name} puts a soft towel in a bread pan. “Is that a BED?” asks Ms. Nibbs. “No,” says {name}. “It’s a soft office. And I will read you the big report.” A report is what grown-ups read at work.',
  '{name} tucks the towel around them and opens the report. It is really a bedtime story! “Once upon a time,” {name} reads, “business was good.” “Good,” says Mr. Snap. “The moon was high, and the work was done.” “Very good,” says Ms. Nibbs. Yaaawn.',
  '“We can’t sleep,” says Mr. Snap. “Naps are for babies.” “Are they?” says {name}. “Look.” Dad is on the couch. His eyes are shut. His mouth is open. Snnnore! “Dad naps every Sunday,” says {name}. “Grown-ups LOVE naps.”',
  '“Then we will rest our eyes,” says Mr. Snap. “Like grown-ups.” And ten little carrots go to sleep. Zzz, zzz, zzz. “Good night, babies,” {name} whispers, very, very softly. One small voice says, “We are not ba… zzz.”',
  'Then the vegetable drawer slides open. Out comes Grandma Carrot! She is big and long, with green hair. She gives each little carrot a kiss. “They are very grown-up,” she whispers to {name}. “But they will always be MY babies. Shh. Don’t tell them.”',
  'In the morning, {name} makes a new sign for the bag. It says VERY BUSY CARROTS. “At LAST!” say the carrots. Then {name} opens another box. It says CHERRY TOMATOES. “WE ARE NOT CHERRIES!” shout the tomatoes. Oh dear. Here we go again!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} finds a bag on the kitchen counter. On the front, in big letters, it says BABY CARROTS. {name} opens it, very gently, and looks inside. There are ten little carrots, short and round and orange. “Aww!” whispers {name}. “Hello, babies!” One carrot opens one eye.',
  '“WE ARE NOT BABIES!” Out of the bag they march, all ten of them. Mr. Snap comes first, straightening his tie. Ms. Nibbs has a tiny briefcase, which is a bag for important papers. Big Kev has a mustache made of parsley. “We are grown-ups,” says Mr. Snap. “We’re just short. And we’re late for work!”',
  '“Oh! I’m sorry,” says {name}. “It’s just that you look a little cold. Would anyone like a blanket?” “NO blankets!” says Ms. Nibbs. “Blankets are for babies! What we need is an OFFICE.” That’s a place where grown-ups sit at desks and look busy. {name} looks around the kitchen for something with a lot of little spaces.',
  'Now each carrot has a small, square space with a cracker to type on. Tap, tap, tap! Their phones are green beans. “Hello?” says Mr. Snap. “Yes. No. Buy more dirt. Goodbye.” “Hello?” says Ms. Nibbs. “Sell the dirt!” Nobody knows whose dirt it is. “You’re all working very hard,” says {name}. “We KNOW,” say the carrots.',
  'Next, they have to drive to a meeting. The butter dish makes a very good car. “Beep, beep!” shouts Ms. Nibbs, who can’t see over the front. “Beep, BEEP!” CRASH! They go right into the flour. PUFF! A big white cloud comes down on everybody. Ten little white ghosts sit in a butter dish. “I meant to do that,” says Ms. Nibbs.',
  '“Oh dear,” says {name}, wiping flour off a nose. “Shall we have a bath?” “BATHS are for BABIES!” says Mr. Snap. “But we WILL have a meeting. In warm water. With bubbles.” In they all jump. Splash, splosh! They make bubble beards and bubble hats. “I say this is a very good meeting,” says Mr. Snap, sailing by in a cup. Nobody wants to get out.',
  'Then Big Kev’s mustache comes off in the water and floats away. Without it, he looks very, very small. His lip begins to wobble. “I’m NOT crying,” he says. “I’m just leaking a bit.” {name} fishes out the mustache, pats it dry and sticks it back on with a dab of honey. “There. Very grown-up,” says {name}. Big Kev holds on to {name}’s thumb for a while. “It’s a handshake,” he says.',
  'After the meeting, there’s building to do. They’re making a tall, tall tower, all out of sugar cubes. “Higher!” shouts Mr. Snap. “Taller!” shouts Ms. Nibbs. Up go the cubes, one on top of another, until the tower is as tall as the teapot. Big Kev puts the last cube on top. It wobbles left. It wobbles right. Nobody breathes. CRASH!',
  'The tower is all over the floor. “You bumped it!” “I didn’t! YOU breathed on it!” “He’s looking at me!” “WAAAH!” All ten carrots sit down in the sugar and howl. Mr. Snap is lying on his tummy, kicking his feet. “Are you all right?” asks {name}. “We are NOT crying,” sobs Mr. Snap. “This is a very LOUD MEETING!”',
  '{name} knows just what this is. It’s what happens to anybody who has had a big day and no rest. But {name} doesn’t say “babies.” {name} doesn’t even say “nap.” {name} sits down on the floor beside them and says, “You’ve had a very hard day at work.” It goes quiet. “Yes,” sniffs Mr. Snap. “We really have. Thank you for noticing.”',
  '“I think there’s just one more meeting today,” says {name}. “A quiet one.” {name} takes a bread pan and lines it with a warm, soft towel. The carrots look at it. “Is that a BED?” says Ms. Nibbs. “Certainly not,” says {name}. “It’s an office. It’s just a very soft one. Climb in, and I’ll read you the big report.” Grown-ups LOVE reports. In they climb.',
  '{name} tucks the towel in around them and opens the big report. It has a lot of pictures for a report. “Once upon a time,” reads {name}, “business was very good.” “Good, good,” says Mr. Snap. “The moon came up. All the work was finished. Everybody was proud of everybody.” “Write that down,” says Ms. Nibbs. Then she gives a great big yawn, and it goes all down the row. Yaaawn, yaaawn, yaaawn.',
  '“We mustn’t fall asleep,” says Mr. Snap, holding one eye open. “Naps are for babies.” “Are they?” whispers {name}. “Listen.” Snnnork. Something is rumbling in the next room. It’s Dad, on the couch, with his mouth open and a newspaper on his tummy. “He’s having a nap,” says {name}. “He has one every Sunday. Grown-ups LOVE naps. They hardly ever get enough.”',
  '“In that case,” says Mr. Snap, “we’ll rest our eyes too. For work.” Ten pairs of eyes close. Big Kev puts his thumb in his mouth, under his mustache. Zzz. Zzz. Zzz. {name} turns the light down low. “Good night, babies,” {name} whispers, as softly as a feather. From somewhere in the towel comes a very small voice. “We are not ba… zzz.”',
  'Then the vegetable drawer slides open, all by itself. Out climbs Grandma Carrot, long and knobbly, with a big bun of green hair. She tucks in a foot. She straightens a tie. “They’re very grown-up, you know,” she whispers to {name}. “They work so hard. But they’ll always be MY babies.” She kisses each one on the head. “Don’t tell them I said so.”',
  'In the morning, {name} sticks a new label on the bag. It says VERY BUSY CARROTS. “At LAST!” says Mr. Snap, and he only cries a little. “Off to work, everyone! Nap at two!” {name} waves goodbye and opens the fridge. There, on the shelf, is a little box with a sign on it. The sign says CHERRY TOMATOES. The lid flies open. “WE ARE NOT CHERRIES!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On the kitchen counter sits a bag. On the front, in big, cheerful letters, it says BABY CARROTS. {name} opens the top, very gently, and looks inside. There are ten little carrots, short and round and orange, all in a row. “Aww!” whispers {name}. “Hello, babies!” One carrot opens one eye. It is not a sleepy eye. It is a very cross eye.',
  '“WE ARE NOT BABIES!” Out of the bag they march, all ten of them, stamp, stamp, stamp. Mr. Snap comes first, straightening his tie. Ms. Nibbs swings a tiny briefcase. Big Kev strokes his mustache, which is made of parsley and is a little bit loose. “We are grown-ups,” says Mr. Snap. “We’re just short. It’s the bag that got it wrong. And now, if you’ll excuse us, we’re late for work.”',
  '“Oh! I’m so sorry,” says {name}. “It’s just that you look a little cold. Would anyone like a blanket?” Big Kev puts up his hand. Mr. Snap pulls it down again. “NO blankets!” says Ms. Nibbs. “Blankets are for babies! What we need is an OFFICE.” An office is where grown-ups sit at desks and look busy. {name} looks around the kitchen for something with a lot of little spaces.',
  'Now each carrot has a neat little space, with a cracker to type on. Tap, tap, tappity-tap! Their phones are green beans. “Hello?” barks Mr. Snap. “Yes. No. Buy more dirt! Goodbye.” “Hello?” says Ms. Nibbs, right next to him. “Sell all the dirt!” Big Kev holds his bean the wrong way up. “Mama?” he says. Then he coughs. “I mean, hello.” “You’re all working very hard,” says {name}. “We KNOW,” say the carrots.',
  'Next, they have to drive to a meeting. The butter dish makes a very good car. “Beep, beep!” shouts Ms. Nibbs, who can’t see over the front. “Move that spoon! I’m driving here! Beep, BEEP!” CRASH! They go straight into the bag of flour. PUFF! A big white cloud goes up, and then it comes down. Ten small ghosts are sitting in a butter dish. “I meant to do that,” says Ms. Nibbs. “That was parking.”',
  '“Oh dear,” says {name}, wiping flour off a very small nose. “Would you like a bath?” “BATHS are for BABIES!” says Mr. Snap. He looks at the big blue bowl of bubbles. “However, we do have a meeting now. It’s in warm water. With bubbles.” In they all jump. Splash, splosh! They have bubble beards and bubble hats. “All those who like splashing, say ‘aye’!” calls Mr. Snap, sailing past in a teacup. “AYE!” It is the longest meeting in the world.',
  'Then Big Kev’s mustache comes loose in the water and floats away. Without it, he looks very, very small. His lip begins to wobble. “I’m NOT crying,” he says. “I’m just leaking a bit.” {name} fishes out the mustache, pats it dry, and sticks it back on with a dab of honey. “There,” says {name}. “Very smart. Very grown-up.” Big Kev holds on to {name}’s thumb, and he doesn’t let go for quite a long time. “This is a handshake,” he explains.',
  'After the meeting, there’s building to do. They are making a skyscraper, all out of sugar cubes. “Higher!” shouts Mr. Snap. “Taller!” shouts Ms. Nibbs. “I think it’s leaning a bit,” says {name}. “It’s MEANT to lean!” Up go the cubes, one on top of another, until it’s taller than the teapot. Big Kev puts the very last cube on the very top. The tower wobbles left. The tower wobbles right. Nobody breathes. CRASH!',
  'There is sugar everywhere. “You bumped it!” “I did not! YOU breathed on it!” “She’s sitting in my spot!” “He’s LOOKING at me!” “WAAAAAH!” All ten carrots sit down in the sugar and howl. Ms. Nibbs throws her briefcase. Mr. Snap lies on his tummy and kicks his feet. “Are you all right?” asks {name}. “We are NOT crying!” sobs Mr. Snap. “This is just a very LOUD MEETING!”',
  '{name} knows just what this is. {name} has had days like this, too. It’s what happens to anybody who does a lot and doesn’t stop to rest. But {name} doesn’t say “babies.” {name} doesn’t even say “nap.” {name} sits down on the floor, right in the sugar, and says, “You’ve had a very hard day at work.” The howling stops. “Yes,” sniffs Mr. Snap. “We HAVE. Thank you for noticing.” “There was so much dirt to sell,” says Ms. Nibbs.',
  '“I believe there’s one more meeting today,” says {name}. “A quiet one.” {name} takes the long bread pan and lines it with a towel, still warm from the dryer. The carrots stop sniffing and look at it. “Is that a BED?” says Ms. Nibbs. “Certainly not,” says {name}. “It’s an office. It’s just a very soft one. Everybody lies down in it so they can think better. Climb in, and I’ll read you the big report.” The carrots can’t say no to a report. In they climb.',
  '{name} tucks the towel in around them and opens the big report. It has a lot of pictures in it, for a report. “Once upon a time,” reads {name}, in a slow, low voice, “business was very good.” “Good, good,” mumbles Mr. Snap. “The moon came up over the office. All the work was finished, and everybody was proud of everybody.” “Write that down,” says Ms. Nibbs. Then she gives a great big yawn, and the yawn goes all the way down the row. Yaaawn, yaaawn, yaaawn.',
  '“We mustn’t fall asleep,” says Mr. Snap, holding one eye open. “Naps are for babies.” “Are they?” whispers {name}. “Listen.” Snnnork. Something is rumbling in the next room, like a bear with a cold. It’s Dad, flat out on the couch, with his mouth open and a newspaper on his tummy. Ten carrots stare. “He’s having a nap,” says {name}. “He has one every Sunday. Grown-ups LOVE naps. Ask anybody. They just never get enough.” “I had no idea,” says Mr. Snap.',
  '“In that case,” says Mr. Snap, “we shall rest our eyes too. For business.” Ten pairs of eyes slide shut. Big Kev puts his thumb in his mouth, just under his mustache. Zzz. Zzz. Ten tiny snores go up and down. {name} turns the light down low and tiptoes to the door. “Good night, babies,” {name} whispers, as softly as a feather. From somewhere deep in the towel comes a very small voice. “We are not ba… ba… zzz.”',
  'Then the vegetable drawer slides open, all by itself. Out climbs Grandma Carrot, long and knobbly, with a big, wild bun of green hair. She tucks in a foot. She straightens a tie. She counts them, twice. “They’re very grown-up, you know,” she whispers to {name}. “They work ever so hard. But you can be as big as you like, and somebody still thinks of you as their baby.” She kisses each one on the head. “Don’t tell them I said so.”',
  'In the morning, {name} sticks a new label on the bag. In big, important letters, it says VERY BUSY CARROTS. “At LAST!” says Mr. Snap, and he has to blow his nose on his tie. “Off to work, everyone! Meeting at noon! Nap at two!” {name} waves goodbye and opens the fridge. There, on the middle shelf, sits a small, round box. On the front, it says CHERRY TOMATOES. The lid flies open. “WE ARE NOT CHERRIES!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On the kitchen counter sits a bag. On the front, in big, cheerful letters, it says BABY CARROTS. {name} opens the top, very gently, in case anybody is asleep, and looks inside. There are ten little carrots, short and round and orange, all in a row. “Aww!” whispers {name}. “Hello, babies!” One carrot opens one eye. It is not a sleepy eye. It is the eye of somebody who has had quite enough.',
  '“WE ARE NOT BABIES!” Out of the bag they march, all ten of them, stamp, stamp, stamp. Mr. Snap comes first, straightening his tie. Ms. Nibbs swings a tiny briefcase. Big Kev, who is the smallest, strokes his mustache, which is made of parsley and is a little bit loose. “We are grown-ups,” says Mr. Snap. “We are simply short. We have written to the bag about it. And now, if you’ll excuse us, we’re extremely late for work.”',
  '“Oh! I’m so sorry,” says {name}. “It’s just that you look a little cold. Would anyone like a blanket?” Big Kev puts up his hand. Mr. Snap pulls it down again. “NO blankets!” says Ms. Nibbs. “Blankets are for babies! What we need is an OFFICE.” An office, as everyone knows, is where grown-ups sit at desks, look busy and say “Hmm.” {name} thinks about this, and looks around the kitchen for something with a lot of little spaces.',
  'Now each carrot has a neat little space, with a cracker to type on. Tap, tap, tappity-tap! Their phones are green beans. “Hello?” barks Mr. Snap. “Yes. No. Buy more dirt! Goodbye.” “Hello?” says Ms. Nibbs, right next to him. “Sell all the dirt!” They are very pleased with how this is going. Big Kev holds his bean upside down. “Mama?” he says. Then he coughs. “I mean, hello. Business.” “You’re all working very hard,” says {name}. “We KNOW,” say the carrots.',
  'Next, they have to drive to a meeting. The butter dish makes a very good car, because it already slides. “Beep, beep!” shouts Ms. Nibbs, who can’t see over the front. “Move that spoon! I’m driving here! Beep, BEEP!” CRASH! They go straight into the bag of flour. PUFF! A big white cloud goes up, hangs there for a moment, and comes down on everybody. Ten small ghosts are sitting in a butter dish. “I meant to do that,” says Ms. Nibbs. “That was parking.”',
  '“Oh dear,” says {name}, wiping flour off a very small nose. “Would anyone like a bath?” “BATHS are for BABIES!” says Mr. Snap. Then he looks at the big blue bowl of bubbles. “However,” he says, “we do have a meeting now, and it happens to be in warm water.” In they all jump. Splash, splosh! Soon everyone has a bubble beard and a bubble hat. “All those in favor of splashing, say ‘aye’!” calls Mr. Snap, sailing past in a teacup. “AYE!” It is the longest meeting in the world, and nobody wants to leave.',
  'Then Big Kev’s mustache comes loose in the water and floats away like a tiny green boat. Without it, he looks very, very small. His lip begins to wobble. “I’m NOT crying,” he says. “I’m just leaking a bit.” {name} doesn’t laugh. {name} fishes out the mustache, pats it dry, and sticks it back on with a dab of honey. “There,” says {name}. “Very smart. Very grown-up.” Big Kev holds on to {name}’s thumb, and he doesn’t let go for quite a long time. “This is a handshake,” he explains.',
  'After the meeting, there’s building to do. They are making a skyscraper, all out of sugar cubes. “Higher!” shouts Mr. Snap. “Taller!” shouts Ms. Nibbs. “I think it’s leaning a bit,” says {name}. “It’s MEANT to lean!” It’s getting late, and nobody has stopped for a rest, but up go the cubes, one on top of another, until it’s taller than the teapot. Big Kev puts the very last cube on the very top. The tower wobbles left. The tower wobbles right. Nobody breathes. CRASH!',
  'There is sugar everywhere. “You bumped it!” “I did not! YOU breathed on it!” “She’s sitting in my spot!” “He’s LOOKING at me!” “I wanted the blue cup!” “WAAAAAH!” There isn’t a blue cup. All ten carrots sit down in the sugar and howl. Ms. Nibbs throws her briefcase. Mr. Snap lies on his tummy and kicks his feet. “Are you all right?” asks {name}. “We are NOT crying!” sobs Mr. Snap. “This is just a very LOUD MEETING!”',
  '{name} knows just what this is. {name} has had days like this, too. It’s what happens to anybody, big or small, who does a lot and forgets to rest. But {name} doesn’t say “babies.” {name} is much too clever to say “nap.” {name} sits down on the floor, right in the sugar, and says, “You’ve all had a very hard day at work.” The howling stops. “Yes,” sniffs Mr. Snap. “We HAVE. Thank you for noticing.” “There was so much dirt to sell,” says Ms. Nibbs, and her chin shakes.',
  '“I believe there’s one more meeting today,” says {name}. “A quiet one.” {name} takes the long bread pan and lines it with a towel, still warm from the dryer. The carrots stop sniffing and look at it. They look at it for some time. “Is that a BED?” says Ms. Nibbs. “Certainly not,” says {name}. “It’s an office. It’s just a very soft one. People lie down in it so they can think better. Climb in, and I’ll read you the big report.” No grown-up can say no to a report. In they climb, one after another.',
  '{name} tucks the towel in around them and opens the big report. It has a lot of pictures in it, for a report. “Once upon a time,” reads {name}, in a slow, low voice, “business was very good.” “Good, good,” mumbles Mr. Snap. “The moon came up over the office. All the work was finished, and all the dirt was sold, and everybody was proud of everybody.” “Write that down,” says Ms. Nibbs. Then she gives a great big yawn, and the yawn goes all the way down the row, from carrot to carrot. Yaaawn, yaaawn, yaaawn.',
  '“We mustn’t fall asleep,” says Mr. Snap, holding one eye open. “Naps are for babies.” “Are they?” whispers {name}. “Listen.” Snnnork. Something is rumbling in the next room, like a bear with a cold. It’s Dad, flat out on the couch, with his mouth open and a newspaper on his tummy. Ten carrots stare at him with deep respect. “He’s having a nap,” says {name}. “He has one every Sunday, and he says he’s only resting his eyes. Grown-ups LOVE naps. They just never get enough.” “I had no idea,” breathes Mr. Snap.',
  '“In that case,” says Mr. Snap, “we shall rest our eyes too. For business.” Ten pairs of eyes slide shut. Ms. Nibbs is still holding her briefcase. Big Kev puts his thumb in his mouth, just under his mustache. Zzz. Zzz. Ten tiny snores go up and down, up and down. {name} turns the light down low and tiptoes to the door. “Good night, babies,” {name} whispers, as softly as a feather. From somewhere deep in the towel comes a very small voice. “We are not ba… ba… zzz.”',
  'Then the vegetable drawer slides open, all by itself. Out climbs Grandma Carrot, long and knobbly, with a big, wild bun of green hair. She tucks in a foot. She straightens a tie. She counts them, twice, the way grandmas do. “They’re very grown-up, you know,” she whispers to {name}. “They work ever so hard. But you can be as grown-up as you like, and somebody still gets to call you their baby. That’s the best part of being somebody’s.” She kisses each one on the head. “Don’t tell them I said so.”',
  'In the morning, {name} sticks a new label on the bag. In big, important letters, it says VERY BUSY CARROTS. “At LAST!” says Mr. Snap, and he has to blow his nose on his tie. “Off to work, everyone! Meeting in the bubbles at noon! Nap at two, and nobody be late!” {name} waves goodbye and opens the fridge. There, on the middle shelf, sits a small, round box. On the front, in cheerful letters, it says CHERRY TOMATOES. The box begins to shake. The lid flies open. “WE ARE NOT CHERRIES!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On the kitchen counter sits a bag. On the front, in big, cheerful letters with a teddy bear on them, it says BABY CARROTS. {name} opens the top, very gently, in case anybody is asleep, and looks inside. There are ten little carrots, short and round and orange, all in a row. “Aww!” whispers {name}. “Hello, babies! Who’s a little orange sweetie?” One carrot opens one eye. It is not a sleepy eye. It is the eye of somebody who has had quite enough of this.',
  '“WE ARE NOT BABIES!” Out of the bag they march, all ten of them, stamp, stamp, stamp. Mr. Snap comes first, straightening his tie. Ms. Nibbs swings a tiny briefcase with nothing in it. Big Kev, who is the smallest, strokes his mustache, which is made of parsley and is a little bit loose. “We are grown-ups,” says Mr. Snap. “We are simply short. We have written to the bag about it several times. And now, if you’ll excuse us, we’re extremely late for work, and the roads are terrible.”',
  '“Oh! I’m so sorry,” says {name}, who has lovely manners. “It’s just that you look a little cold. Would anyone like a blanket?” Big Kev puts up his hand. Mr. Snap pulls it down again. “NO blankets!” says Ms. Nibbs. “Blankets are for babies! What we need is an OFFICE.” An office, as everyone knows, is where grown-ups sit at desks, look busy and say “Hmm.” {name} doesn’t argue. {name} just looks around the kitchen for something with a lot of little spaces.',
  'Now each carrot has a neat little space, with a cracker to type on. Tap, tap, tappity-tap! Their phones are green beans. “Hello?” barks Mr. Snap. “Yes. No. Buy more dirt! Goodbye.” “Hello?” says Ms. Nibbs, right next to him, to the other end of the same bean. “Sell all the dirt!” They are very pleased with how this is going. Big Kev holds his bean upside down. “Mama?” he says. Then he coughs and makes his voice go low. “I mean, hello. Business.” “You’re all working very hard,” says {name}. “We KNOW,” say the carrots.',
  'Next, they have to drive to a meeting. The butter dish makes a very good car, because it already slides. “Beep, beep!” shouts Ms. Nibbs, who can’t see over the front and hasn’t mentioned it. “Move that spoon! I’m driving here! Beep, BEEP!” CRASH! They go straight into the bag of flour. PUFF! A big white cloud goes up, hangs there for a moment, and comes down on everybody. Ten small ghosts are sitting in a butter dish. Somebody sneezes. “I meant to do that,” says Ms. Nibbs. “That was parking.”',
  '“Oh dear,” says {name}, wiping flour off a very small nose. “Would anyone like a bath?” “BATHS are for BABIES!” says Mr. Snap. Then he looks at the big blue bowl of bubbles, and swallows. “However,” he says, “we do have a meeting now, and it happens to be in warm water.” In they all jump. Splash, splosh! Soon everyone has a bubble beard and a bubble hat, for business reasons. “All those in favor of splashing, say ‘aye’!” calls Mr. Snap, sailing past in a teacup. “AYE!” It is the longest meeting in the world, and nobody wants to leave.',
  'Then Big Kev’s mustache comes loose in the water and floats away like a tiny green boat. Without it, he looks very, very small. Everyone kindly looks at the ceiling. His lip begins to wobble. “I’m NOT crying,” he says. “I’m just leaking a bit.” {name} doesn’t laugh. {name} fishes out the mustache, pats it dry, and sticks it back on with a dab of honey. “There,” says {name}. “Very smart. Very grown-up.” Big Kev holds on to {name}’s thumb, and he doesn’t let go for quite a long time. “This is a handshake,” he explains. “I know,” says {name}.',
  'After the meeting, there’s building to do. They are making a skyscraper, all out of sugar cubes. “Higher!” shouts Mr. Snap. “Taller!” shouts Ms. Nibbs. “I think it’s leaning a bit,” says {name}. “It’s MEANT to lean! It’s modern!” It’s getting late, and nobody has stopped for a rest, and there has been some yawning, which everybody has blamed on somebody else. But up go the cubes, until it’s taller than the teapot. Big Kev puts the very last cube on the very top. The tower wobbles left. The tower wobbles right. Nobody breathes. CRASH!',
  'There is sugar everywhere. “You bumped it!” “I did not! YOU breathed on it!” “She’s sitting in my spot!” “He’s LOOKING at me!” “I wanted the blue cup!” “WAAAAAH!” There isn’t a blue cup. There has never been a blue cup. All ten carrots sit down in the sugar and howl. Ms. Nibbs throws her briefcase. Mr. Snap lies on his tummy and kicks his feet, and his tie goes round the wrong way. “Are you all right?” asks {name}. “We are NOT crying!” sobs Mr. Snap. “This is just a very LOUD MEETING!”',
  '{name} knows just what this is. {name} has had days like this, too. It’s what happens to anybody, big or small, who does a lot and forgets to rest. But {name} doesn’t say “babies.” {name} is much too clever to say “nap.” {name} sits down on the floor, right in the sugar, and says, “You’ve all had a very hard day at work.” The howling stops, as if somebody had turned off a tap. “Yes,” sniffs Mr. Snap. “We HAVE. Thank you for noticing. Nobody ever notices.” “There was so much dirt to sell,” says Ms. Nibbs, and her chin shakes.',
  '“I believe there’s one more meeting today,” says {name}. “A quiet one.” {name} takes the long bread pan and lines it with a towel, still warm from the dryer. The carrots stop sniffing and look at it. They look at it for some time. “Is that a BED?” says Ms. Nibbs. “Certainly not,” says {name}. “It’s an office. It’s just a very soft one. People lie down in it so they can think better. Climb in, and I’ll read you the big report.” No grown-up can say no to a report. In they climb, one after another, and nobody says anything when Mr. Snap brings his teddy. “He’s my lawyer,” says Mr. Snap.',
  '{name} tucks the towel in around them and opens the big report. It has a lot of pictures in it, for a report. “Once upon a time,” reads {name}, in a slow, low voice, “business was very good.” “Good, good,” mumbles Mr. Snap. “The moon came up over the office. All the work was finished, and all the dirt was sold, and nobody needed to answer a single bean. Everybody was proud of everybody.” “Write that down,” says Ms. Nibbs. Then she gives a great big yawn, and the yawn goes all the way down the row, from carrot to carrot, like a very slow wave. Yaaawn, yaaawn, yaaawn.',
  '“We mustn’t fall asleep,” says Mr. Snap, holding one eye open. “Naps are for babies.” “Are they?” whispers {name}. “Listen.” Snnnork. Something is rumbling in the next room, like a bear with a cold. It’s Dad, flat out on the couch, with his mouth open and a newspaper on his tummy. Ten carrots stare at him with deep respect. “He’s having a nap,” says {name}. “He has one every Sunday, and he says he’s only resting his eyes. Grown-ups LOVE naps. It’s babies who shout about them.” There’s a long silence in the bread pan. “I had no idea,” breathes Mr. Snap.',
  '“In that case,” says Mr. Snap, “we shall rest our eyes too. Purely for business.” Ten pairs of eyes slide shut. Ms. Nibbs is still holding her briefcase, and now it’s a pillow. Big Kev puts his thumb in his mouth, just under his mustache. Zzz. Zzz. Ten tiny snores go up and down, up and down, like very small waves. {name} turns the light down low and tiptoes to the door. “Good night, babies,” {name} whispers, as softly as a feather. From somewhere deep in the towel comes a very small voice. “We are not ba… ba… zzz.”',
  'Then the vegetable drawer slides open, all by itself. Out climbs Grandma Carrot, long and knobbly, with a big, wild bun of green hair and mud on her slippers. She tucks in a foot. She straightens a tie. She counts them, twice, the way grandmas do. “They’re very grown-up, you know,” she whispers to {name}. “They work ever so hard. I’ve got no idea what at. But you can be as grown-up as you like, and somebody still gets to call you their baby. That’s the best part of being somebody’s.” She kisses each one on the head. “Don’t tell them I said so.”',
  'In the morning, {name} sticks a new label on the bag. In big, important letters, it says VERY BUSY CARROTS. “At LAST!” says Mr. Snap, and he has to blow his nose on his tie. “Off to work, everyone! Meeting in the bubbles at noon! Nap at two, and nobody be late!” {name} waves goodbye and opens the fridge. There, on the middle shelf, sits a small, round box. On the front, in big, cheerful letters, it says CHERRY TOMATOES. “Aww,” says {name}. The box begins to shake. The lid flies open. “WE ARE NOT CHERRIES!”',
];

export default {
  id: 'we-are-not-babies',
  title: 'We Are Not Babies!',
  mood: 'daytime',
  genre: 'funny',
  voice: 'mischief',
  touches: ['silly-food', 'cheeky-and-patient', 'big-little-moments'],
  blurb:
    'When {name} opens a bag of baby carrots and says “Aww,” it is a big mistake. They have jobs, ties and a parsley mustache. They also really, really need a nap.',
  lesson: 'Everybody gets grumpy when they’re tired, and rest helps, even grown-ups.',
  artStyle:
    'A toy world made of soft things: plush, felt and corduroy with visible stitching, button eyes and fluffy stuffing, photographed like a cozy miniature film set in warm afternoon light. The ten carrots are short, plump, squeezable plush toys in orange fleece. Mr. Snap has a crooked felt tie, Ms. Nibbs a thumbnail-sized leather briefcase, Big Kev a bushy green yarn mustache. The kitchen is all fabric: a quilted counter, woolly flour clouds, bath bubbles made of clear beads and white fluff. Grandma Carrot is long and knobbly in worn velvet with a green yarn bun. Everything looks so soft that you want to pick it up.',
  scenes: [
    '{name} opening a bag labeled BABY CARROTS on the kitchen counter and peeking in at ten sleeping plush carrots.',
    'The ten carrots marching out of the bag, indignant: Mr. Snap in a tie, Ms. Nibbs with a tiny briefcase, Big Kev with a green mustache.',
    '{name} kindly holding out a little blanket; Ms. Nibbs with one hand up: no blankets.',
    'Each carrot at work in its own small square space, typing on crackers and talking into green-bean phones.',
    'Ms. Nibbs driving a butter dish full of carrots into a bag of flour; a huge white cloud; ten white faces.',
    'A bubble bath in the sink: carrots with bubble beards and hats holding a serious meeting; {name} with a towel.',
    'Big Kev without his mustache, looking very small, lip wobbling; {name} holding out the dried mustache.',
    'A sugar-cube tower as tall as the teapot, leaning; Big Kev on tiptoe placing the last cube.',
    'The tower in pieces; ten carrots sitting in spilled sugar, howling and kicking; {name} watching kindly.',
    '{name} sitting on the floor at carrot height, listening; Mr. Snap sniffing and nodding.',
    'A bread pan lined with a soft towel; carrots climbing in, suspicious; {name} holding a big book.',
    '{name} reading the “big report”, a picture book with a moon on it, to ten carrots tucked in a row; one big yawn going down the line.',
    'The carrots peeking around the pan at Dad, asleep on the couch with his mouth open and a newspaper on his tummy.',
    'Ten carrots fast asleep in the bread pan, Big Kev with his thumb under his mustache; {name} turning down the light.',
    'Grandma Carrot, long and knobbly, leaning over the pan to kiss each small carrot; she winks at {name}.',
    'Morning: the bag now says VERY BUSY CARROTS; the carrots march to work; in the open fridge a box of cherry tomatoes flings up its lid, outraged.',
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
      ask: 'What should {name} give the carrots for an office: a shoebox or a tea box?',
      options: [
        {
          icon: '👟',
          label: 'A shoebox',
          line: '{name} gives them a shoebox with little walls inside. One space each!',
        },
        {
          icon: '🫖',
          label: 'A tea box',
          line: '{name} gives them an old tea box with little walls inside. One space each!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Which report should {name} read: The Moon Report or The Star Report?',
      options: [
        {
          icon: '🌙',
          label: 'The Moon Report',
          line: '{name} picks The Moon Report. There is a big gold moon on the front.',
        },
        {
          icon: '⭐',
          label: 'The Star Report',
          line: '{name} picks The Star Report. There are tiny gold stars on the front.',
        },
      ],
    },
  ],
} satisfies StarterStory;
