import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ta-da! It’s Toastini! A toast in a cape!',
  'Butter UP is good. Butter DOWN goes splat!',
  'Jump! Up or down? What do you think?',
  'SPLAT! Butter side down.',
  'Boing! Boing! Up or down?',
  'SPLAT! Down! On the newspaper!',
  'Float… float… float… Up or down?',
  'Splat! Down! On Nova the cat!',
  'Toastini is sad. No more tricks.',
  'Nova jumps! Pad, pad. On her feet!',
  'Feet down! So back UP! Idea!',
  'Cape on! Up they climb!',
  'JUMP! Up or down? What do you think?',
  'Pad! Butter side UP! HOORAY!',
  'He bows. Oops! SPLAT!',
  'UP: one! DOWN: lots! Show again, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Welcome to the Kitchen Circus! {name} bangs a pot with a spoon. Bong, bong! Out comes the Great Toastini. He is a piece of toast in a red cape. He has butter on one side. “I will do a trick!” he says.',
  'Do you know what happens when toast falls? It turns over, and it lands on the butter. SPLAT! It always does. “But not me!” says Toastini. “Today I will jump, and I will land with my butter side UP!”',
  'Trick number one! Toastini climbs up on a big cereal box. {name} plays the drums. Drrrrrum! Toastini jumps! He turns in the air. Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down. “Ta-da!” says Toastini, with his face on the table. {name} peels him off and gives him some more butter. “That was only a warm-up,” says Toastini. “Next, I need something bouncy!”',
  'Trick number two! Toastini jumps on something soft and bouncy. Boing! He goes up. Boing! He goes higher! BOING! He turns over and over in the air. Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down. This time he lands on Grandpa’s newspaper. “Ta-da!” says Toastini. Now there is a big buttery spot on the paper. It looks just like a piece of toast. “Next,” says Toastini, “I will go down slowly.”',
  'Trick number three! {name} ties a napkin to Toastini. It is a parachute! A parachute helps you fall slowly. Off he jumps. He floats down… and down… and down. Butter side up, or butter side down? What do you think?',
  'Splat. Butter side down. And this time, he lands on something warm and furry. It is Nova the cat! She was having a nap. Now she has toast on her back. She opens one eye. “Excuse me,” says Nova. “Ta-da,” says Toastini, very quietly.',
  'Toastini does not get up. He takes off his cape. “I can’t do it,” he says. “I always fall butter side down. I am not great. I am just toast.” The Peas stop clapping. {name} sits down next to him.',
  'Nova stretches. She jumps down from her chair. Pad! She lands on her feet. She jumps up on the shelf, and down again. Pad! On her feet! “Nova!” says {name}. “Do you ALWAYS land on your feet?” “Yes,” says Nova. “I’m a cat.”',
  '“I have an idea!” says {name}. “Nova’s feet always go down. So her back is always UP! What if Toastini rides on Nova’s back?” Everybody looks at Nova. “Will there be butter?” asks Nova. “Lots,” says {name}. “Then yes,” says Nova. {name} goes to get a ribbon.',
  'Toastini puts his cape back on. {name} helps him sit on the little saddle. His butter side is up. Nova climbs onto the stool. Drrrrrum! “Are you scared?” asks Nova. “Yes,” says Toastini. “Good,” says Nova. “Hold on.”',
  'Nova jumps! Toastini holds on. His cape flies! The whole kitchen is quiet. Even the clock stops to look. Butter side up? Butter side down? What do you think?',
  'Pad, pad, pad, pad. Nova lands on her four feet. No splat! Toastini opens his eyes. He can see the ceiling. His butter side is UP! “UP! UP! UP!” shouts everybody. “You did it!” shouts {name}. “TA-DA!” shouts Toastini.',
  '“Thank you! Thank you!” says Toastini. “Thank you, Nova! Thank you, {name}!” He takes a bow. He bows very, very low. Too low! He slips off Nova’s back. SPLAT! Butter side down. Everybody looks. Then a small voice says, “Ta-da!”',
  '{name} makes a sign for the wall. It says: “BUTTER SIDE DOWN: 4. BUTTER SIDE UP: 1!” Toastini loves it. Nova gets her butter and goes back to sleep. “Same time tomorrow?” asks Toastini. “Yes!” says {name}. And everybody claps.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Welcome to the Kitchen Circus! {name} bangs a pot with a wooden spoon. Bong, bong, bong! In the front row sit the Jam, an Egg in a cup, and three excited Peas. And here comes the star of the show, a slice of toast in a red napkin cape. “I am the GREAT TOASTINI!” he cries.',
  'Here is something you should know about toast. When toast slides off a table, it starts to turn over. There is only time for half a turn. So it nearly always lands butter side down. Splat! “But not today!” says Toastini. “Today, I will be the first toast to land butter side UP!” “Ooooh!” say the Peas.',
  'Trick number one! Toastini climbs all the way to the top of the cereal box. {name} plays the drum on a pot. Drrrrrrum! “Watch and be amazed!” shouts Toastini. He jumps! His cape flies out behind him. Over he goes in the air. Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down. It’s very quiet. “Ta-da!” says a small voice, flat against the table. The Peas clap anyway. {name} peels Toastini off, wipes the table and gives him some fresh butter. “That was only my warm-up,” says Toastini. “For my next trick, I need something soft and bouncy!”',
  'Trick number two! Now there is something soft and bouncy in the middle of the ring. {name} plays the drum. Drrrrrum! Toastini jumps on. Boing! Up he goes. Boing! Even higher! BOING! He turns over once. He turns over twice. “I can see the top of the fridge!” he shouts. Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down, right in the middle of Grandpa’s newspaper. “Ta-da!” says the squashed voice. {name} peels him off. Now the paper has a big, shiny, buttery spot on it, just the shape of a slice of toast. “I’m in the news!” says Toastini. “But that was much too fast. Next time, I’ll come down slowly.”',
  'Trick number three! {name} ties a big napkin to Toastini with some string, to make a parachute. A parachute catches the air, so you come down slowly. He jumps. Whup! It opens! He floats past the clock. He floats past the calendar. “This is more like it,” says Toastini. Butter side up, or butter side down? What do you think?',
  'Splat. It’s a soft one, but it’s butter side down. And this time, he has landed on something warm and furry. The warm and furry thing opens one yellow eye. It is Nova the cat, and she was asleep on her chair. “There is toast on me,” says Nova. “Ta-da,” says Toastini, very quietly. {name} says sorry and brushes the butter out of her fur.',
  'Toastini doesn’t jump up this time. He takes off his cape and folds it into a small square. “Three tricks, three splats,” he says. “I’m not the Great Toastini. I’m just toast that falls down.” The Peas stop clapping. The Jam cries, but not the proud kind. {name} sits down beside him and says, “I liked every single jump.”',
  'Nova is awake now, so she has a long stretch. She hops down from her chair. Pad. She lands on her feet. She hops up on the shelf, looks around, and hops down again. Pad. On her feet again! {name} stares. “Nova,” says {name} slowly, “do you ALWAYS land on your feet?” “Of course,” says Nova. “I turn myself around in the air. All cats do it.”',
  '“I’ve got it!” shouts {name}. “Nova’s feet always land at the bottom. So her back is always at the TOP! What if Toastini sat on her back, with his butter side up?” Everybody turns to look at Nova. {name} asks her nicely. Nova thinks about it. “Will there be butter for me?” “Lots,” says {name}. “Then yes.” So {name} makes a tiny saddle from a folded sock, and goes to find a ribbon to hold it on.',
  'On goes the cape again. {name} sets Toastini on the little saddle, butter side up, and ties the ribbon in a bow. Nova steps up onto the kitchen stool, as calm as a queen. “I’ve never done this with anyone before,” whispers Toastini. “I’ve always jumped alone.” “I’ve never done it with toast,” says Nova. “Hold on to my fur.” Drrrrrum!',
  'Nova jumps! Out over the kitchen floor they fly, cat and toast together. The cape streams out behind them. Nobody claps. Nobody breathes. The tap stops dripping to watch. Is it going to be a splat? Butter side up, or butter side down? What do you think? Say it out loud!',
  'Pad, pad, pad, pad. Four soft feet land on the floor. There is no splat. Toastini opens one eye. He can see the ceiling. He has never seen it from here before! “Am I…?” “You’re butter side UP!” shouts {name}. “UP! UP! UP!” shout the Peas, jumping on their chair. “Now you may say it,” says Nova. “TA-DAAAA!” says Toastini.',
  '“Thank you! Thank you!” cries Toastini. “I couldn’t do it alone! Thank you, Nova! Thank you, {name}!” Then he takes a bow, right there on Nova’s back. He bows low. He bows lower. He bows much too low. Whoops! SPLAT. Butter side down. Nobody says a word. Then, from the floor, comes a small, squashed, happy voice. “Ta-da!”',
  '{name} hangs up a big new sign. It says: “BUTTER SIDE DOWN: 4. BUTTER SIDE UP: 1!” “One!” says Toastini. “That’s one more than any toast I know!” Nova gets a whole dish of butter, just as {name} promised, and goes back to her chair. “Same time tomorrow?” asks Toastini. “I’ve got an idea about a skateboard.” {name} goes to get more napkins.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Welcome to the Kitchen Circus! {name} bangs a pot with a wooden spoon. Bong, bong, bong! In the front row sit the Jam, an Egg in a cup, and three very excited Peas. And here comes the star of the show, a slice of toast in a red napkin cape, with fresh butter on one side. He bows so low that his crust creaks. “I am the GREAT TOASTINI!” he cries.',
  'Here is something you should know about toast. When toast slides off a table, it starts to turn over in the air. But a table isn’t very high, so there is only time for half a turn. That’s why it nearly always lands butter side down. Splat! It’s not bad luck. It’s just how falling works. “But not today!” says Toastini, swirling his cape. “Today, I will be the first toast in history to land butter side UP!” “Ooooh!” say the Peas.',
  'Trick number one: the Mighty Leap! Toastini climbs all the way to the top of the cereal box. It takes him some time, because he has no knees. {name} plays a drum roll on the pot. Drrrrrrum! “Watch and be amazed!” shouts Toastini. He jumps! His cape flies out behind him, and over he goes in the air. Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down. It’s very quiet in the Kitchen Circus. “Ta-da!” says a small, squashed voice, flat against the table. The Peas clap anyway. {name} peels Toastini off, very carefully, wipes the table and gives him some fresh butter. “That was only my warm-up,” says Toastini, fixing his cape. “For my next trick, I need something soft and bouncy!”',
  'Trick number two: the Flying Flip! Now there is something soft and bouncy in the middle of the ring. {name} plays the drum roll. Drrrrrrum! Toastini hops on. Boing! Up he goes. Boing! Even higher! BOING! Over he turns, once, twice, three times. “I can see the top of the fridge!” he shouts. “It’s very dusty!” Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down, right in the middle of Grandpa’s newspaper. “Ta-da!” says the squashed voice. {name} peels him off. There on the front page is a big, shiny, buttery spot, exactly the shape of a slice of toast. “Look! I’m in the news!” says Toastini. The Jam bursts into proud tears. “But I see my mistake,” says Toastini. “I was much too fast. Next time, I’ll come down slowly.”',
  'Trick number three: the Gentle Glide! {name} ties a big napkin to Toastini with string, to make a parachute. A parachute catches the air underneath it, so you come down slowly. Drrrrrrum! He jumps. Whup! It opens! He drifts past the clock. He drifts past the calendar. “Ah, this is more like it,” says Toastini. But a little wind comes in at the window, and slowly, slowly, he begins to tip. Butter side up, or butter side down? What do you think?',
  'Splat. It’s a soft and gentle splat, but it’s butter side down. And this time, he has landed on something warm and furry. The warm and furry thing opens one yellow eye. It is Nova the cat, who was asleep on her chair and wasn’t even watching the circus. “There is toast on me,” says Nova. “Ta-da,” says Toastini, very quietly. {name} says sorry for everybody and brushes the butter out of her fur. “Leave a bit,” says Nova.',
  'Toastini doesn’t leap up this time. He takes off his cape and folds it into a small, sad square. “Three tricks and three splats,” he says. “I’m not the Great Toastini. I’m just some toast that falls down a lot.” The Peas stop clapping. The Jam cries, and it’s not the proud kind. {name} sits down beside him. “Falling down isn’t the only thing you did,” says {name}. “You jumped three times. I couldn’t stop watching.”',
  'Nova is awake now, and she isn’t pleased about it, so she has a long, slow stretch. She hops down from her chair. Pad. She lands on her feet. She hops up on the shelf, looks at nothing, and hops down again. Pad. On her feet again! {name} stops and stares. “Nova,” says {name} slowly, “do you ALWAYS land on your feet?” “Of course,” says Nova. “I twist around in the air until my feet are at the bottom. All cats can do it. Can’t you?”',
  '“I’ve got it!” shouts {name}. “When Nova lands, her feet are always at the bottom. So her back is always at the TOP! What if Toastini rode on her back, with his butter side up?” It’s very quiet. Everybody turns to look at Nova. You must always ask a cat first, so {name} asks. Nova thinks about it. “Would there be butter for me?” “Lots,” says {name}. “Then yes.” So {name} makes a tiny saddle from a folded sock, and runs to find a ribbon to hold it on.',
  'On goes the cape again. {name} sets Toastini on the little saddle, butter side up, and ties the ribbon in a neat bow, not too tight. Nova steps up onto the kitchen stool, as calm as a queen. The Egg hides in its cup. “I’ve never done this with anybody before,” whispers Toastini. “I’ve always jumped alone.” “I’ve never done it with toast,” says Nova. “Hold on to my fur, and don’t wiggle.” {name} starts the biggest drum roll yet. Drrrrrrrrum!',
  'Nova leaps! Out over the kitchen floor they fly, cat and toast together, with the red cape streaming out behind them. Nobody claps. Nobody breathes. Even the tap stops dripping so it can watch. All of Toastini’s life, this is where the turning over begins. He shuts his eyes and holds on tight. Butter side up, or butter side down? What do you think? Say it out loud!',
  'Pad, pad, pad, pad. Four soft feet land on the floor. There is no splat. Nobody makes a sound. Toastini opens one eye. There’s the ceiling, right where he has never seen it before. “Am I…?” he whispers. “You’re butter side UP!” shouts {name}. “UP! UP! UP!” roar the Peas, bouncing so hard that one falls off the chair. The Jam cries the proud kind again. “Now you may say it,” says Nova. “TA-DAAAAAA!” cries the Great Toastini.',
  '“Thank you! Thank you!” cries Toastini. “I could never have done it alone! Thank you to Nova! Thank you to {name}, who had the idea!” Then he takes a bow, right there on Nova’s back. He bows low. He bows lower. He bows much, much too low. Whoops! SPLAT. Butter side down. Nobody says a word. Is he sad? Then, from the floor, comes a small, squashed voice, and it’s laughing. “Ta-da!”',
  '{name} hangs a big new sign on the fridge. It says: “BUTTER SIDE DOWN: 4. BUTTER SIDE UP: 1!” “ONE!” says Toastini, looking at it from the left and then from the right. “That’s one more than any toast I know!” Nova gets a whole dish of butter, just as {name} promised, and goes back to her chair to forget all about it. “Same time tomorrow?” asks Toastini. “I’ve had an idea about a skateboard.” {name} goes to get more napkins.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Welcome to the Kitchen Circus, the smallest show on Earth! {name} bangs a pot with a wooden spoon. Bong, bong, bong! In the front row sit the Jam, an Egg in a cup, and three very excited Peas. And here comes the star of the show, a slice of toast in a red napkin cape, with fresh butter on one side. He bows so low that his crust creaks. “I am the GREAT TOASTINI!” he cries. “Please hold your applause. No, don’t. Clap now.”',
  'Here is something you should know about toast. When toast slides off a table, it starts to turn over in the air. But a table isn’t very high, so there is only time for about half a turn before the floor arrives. That’s why toast nearly always lands butter side down. Splat! It isn’t bad luck. It’s science. “Science has never met ME!” says Toastini, swirling his cape. “Today, I will be the first toast in history to land butter side UP!” “Ooooh!” say the Peas.',
  'Trick number one: the Mighty Leap! Toastini climbs all the way to the top of the cereal box. It takes him quite some time, because he has no knees. {name} plays a drum roll on the pot. Drrrrrrum! The Jam can’t look. “Watch and be amazed!” shouts Toastini. He jumps! His cape flies out behind him, and over he goes in the air. Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down. It’s very quiet in the Kitchen Circus. “Ta-da!” says a small, squashed voice, flat against the table. The Peas clap anyway, because they are that sort of peas. {name} peels Toastini off, very carefully, wipes the table and gives him some fresh butter. “That was only my warm-up,” says Toastini, fixing his cape. “For my next trick, I shall need something soft and bouncy!”',
  'Trick number two: the Flying Flip! Now there is something soft and bouncy in the middle of the ring. {name} plays the drum roll. Drrrrrrum! Toastini hops on. Boing! Up he goes. Boing! Even higher! BOING! If half a turn is the problem, he will simply do more turns. Over he goes, once, twice, three times. “I can see the top of the fridge!” he shouts. “It’s very dusty!” Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down, right in the middle of Grandpa’s newspaper. “Ta-da!” says the squashed voice. {name} peels him off and butters him again. There on the front page is a big, shiny, buttery spot, exactly the shape of a slice of toast. “Look! I’m in the news!” says Toastini. The Jam bursts into proud tears. “But I see my mistake now,” says Toastini. “I was much too fast. Next time, I shall come down slowly.”',
  'Trick number three: the Gentle Glide! {name} ties a big napkin to Toastini with string, to make a parachute. A parachute catches the air underneath it, so you come down slowly. Drrrrrrum! He jumps. Whup! It opens! He drifts past the clock. He drifts past the calendar. “Ah, this is more like it,” says Toastini, waving to his fans. But a little wind comes in at the window, and slowly, slowly, slowly, he begins to tip. Butter side up, or butter side down? What do you think?',
  'Splat. It’s a soft and gentle splat, but it’s butter side down. And this time, he has landed on something warm and furry. The warm and furry thing opens one yellow eye. It is Nova the cat, who was asleep on her chair and wasn’t even watching the circus. “There is toast on me,” says Nova. She doesn’t sound angry. She sounds like somebody reading a sign. “Ta-da,” says Toastini, very quietly. {name} says sorry for everybody and brushes the butter out of her fur. “Leave a bit,” says Nova.',
  'Toastini doesn’t leap up this time. He takes off his cape and folds it into a small, sad square. “Three tricks and three splats,” he says. “I’m not the Great Toastini. I’m just some toast that falls down a lot.” The Peas stop clapping. The Jam cries, and it’s not the proud kind. {name} sits down beside him on the table edge. “Falling down isn’t the only thing you did,” says {name}. “You got back up and jumped again. Twice. I couldn’t stop watching.” Toastini sniffs. A crumb falls off.',
  'Nova is awake now, and she isn’t pleased about it, so she has a long, slow stretch, first the front half and then the back half. She hops down from her chair. Pad. She lands on her feet. She hops up on the shelf, looks at nothing, and hops down again. Pad. On her feet again! {name} stops and stares. “Nova,” says {name} slowly, “do you ALWAYS land on your feet?” “Naturally,” says Nova. “I twist around in the air until my feet are at the bottom. All cats can do it. Can’t you?”',
  '“I’ve got it!” shouts {name}. “When Nova lands, her feet are always at the bottom. So her back is always at the TOP! What if Toastini rode on her back, with his butter side up?” It’s very quiet. Everybody turns to look at Nova. You must always ask a cat first, and most cats would say no, so {name} asks very politely. Nova thinks about it. “Would there be butter for me?” “Lots,” says {name}. “Then yes.” So {name} makes a tiny saddle from a folded sock, and runs to find a ribbon to hold it on.',
  'On goes the cape again. {name} sets Toastini on the little saddle, butter side up, and ties the ribbon in a neat bow, not too tight. Nova steps up onto the kitchen stool, as calm as a queen getting onto a bus. The Egg hides in its cup. “I’ve never done this with anybody before,” whispers Toastini. “I’ve always jumped alone.” “I’ve never done it with toast,” says Nova. “Hold on to my fur, and don’t wiggle.” {name} starts the biggest drum roll yet. Drrrrrrrrum!',
  'Nova leaps! Out over the kitchen floor they fly, cat and toast together, with the red cape streaming out behind them. Nobody claps. Nobody breathes. Even the tap stops dripping so it can watch. All of Toastini’s life, this has been the part where he starts to turn over. He shuts his eyes, holds on tight and waits for the splat. Butter side up, or butter side down? What do you think? Say it out loud!',
  'Pad, pad, pad, pad. Four soft feet land on the floor. There is no splat. For a moment, nobody makes a sound. Toastini opens one eye. There’s the ceiling, right where he has never seen it before. “Am I…?” he whispers. “You’re butter side UP!” shouts {name}. “UP! UP! UP!” roar the Peas, bouncing so hard that one of them falls off the chair. The Jam cries, and it’s the proud kind. “Now you may say it,” says Nova. “TA-DAAAAAA!” cries the Great Toastini.',
  '“Thank you! Thank you!” cries Toastini. “I could never have done it alone! Thank you to Nova! Thank you to {name}, who had the idea! Thank you to my butter!” Then he takes a bow, right there on Nova’s back. He bows low. He bows lower. He bows much, much too low. Whoops! SPLAT. Butter side down. Nobody says a word. Is he sad? Is he going to fold up his cape? Then, from the floor, comes a small, squashed voice, and it’s laughing. “Ta-da!”',
  '{name} hangs a big new sign on the fridge. It says: “BUTTER SIDE DOWN: 4. BUTTER SIDE UP: 1!” “ONE!” says Toastini, admiring it from the left and then from the right. “That’s one more than any toast I know! And the four were pretty good, too.” Nova gets a whole dish of butter, just as {name} promised, and goes back to her chair to forget all about it. “Same time tomorrow?” asks Toastini. “I’ve had an idea about a skateboard.” {name} looks at the floor, and goes to get more napkins.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Welcome to the Kitchen Circus, the smallest show on Earth! {name} bangs a pot with a wooden spoon. Bong, bong, bong! In the front row sit the Jam, who cries at everything, an Egg in a cup, and three very excited Peas on one chair. And here comes the star of the show, a slice of toast in a red napkin cape, with fresh butter on one side. He bows so low that his crust creaks. “I am the GREAT TOASTINI!” he cries. “Please hold your applause. No, don’t. Clap now.”',
  'Here is something you should know about toast. When toast slides off a table, it starts to turn over in the air. But a table isn’t very high, so there is only time for about half a turn before the floor arrives. That’s why toast nearly always lands butter side down. Splat! It isn’t bad luck. It’s science, and real scientists have tested it. “Science has never met ME!” says Toastini, swirling his cape. “Today, I will be the first toast in history to land butter side UP!” “Ooooh!” say the Peas, who are easily impressed.',
  'Trick number one: the Mighty Leap! Toastini climbs all the way to the top of the cereal box. It takes him quite some time, because he has no knees, and he stops halfway to wave. {name} plays a drum roll on the pot. Drrrrrrum! The Jam can’t look. “Watch and be amazed!” shouts Toastini. He jumps! His cape flies out behind him, and over he goes in the air. Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down. It’s very quiet in the Kitchen Circus. “Ta-da!” says a small, squashed voice, flat against the table. The Peas clap anyway, because they are that sort of peas. {name} peels Toastini off, very carefully, starting at one corner, wipes the table and gives him some fresh butter. “That was only my warm-up,” says Toastini, fixing his cape. “I was testing the table. The table is fine. For my next trick, I shall need something soft and bouncy!”',
  'Trick number two: the Flying Flip! Now there is something soft and bouncy in the middle of the ring. {name} plays the drum roll. Drrrrrrum! Toastini hops on. Boing! Up he goes. Boing! Even higher! BOING! His plan is a clever one. If half a turn is the problem, he will simply do more turns. Over he goes, once, twice, three times, and a bit. “I can see the top of the fridge!” he shouts. “It’s very dusty!” Butter side up, or butter side down? What do you think?',
  'SPLAT! Butter side down, right in the middle of Grandpa’s newspaper. “Ta-da!” says the squashed voice. {name} peels him off and butters him again. The butter dish is starting to look worried. There on the front page is a big, shiny, buttery spot, exactly the shape of a slice of toast. “Look! I’m in the news!” says Toastini. The Jam bursts into proud tears. “But I see my mistake now,” says Toastini. “I was much too fast. Next time, I shall come down slowly, like a gentleman.”',
  'Trick number three: the Gentle Glide! {name} ties a big napkin to Toastini with string, to make a parachute. A parachute catches the air underneath it, so you come down slowly. Drrrrrrum! He jumps. Whup! It opens! He drifts past the clock. He drifts past the calendar, where today has a star on it. “Ah, this is more like it,” says Toastini, waving to his fans. But a little wind comes in at the window, and slowly, slowly, slowly, he begins to tip. “Oh, crumbs,” says Toastini. Butter side up, or butter side down? What do you think?',
  'Splat. It’s a soft and gentle splat, but it’s butter side down. And this time, he has landed on something warm and furry. The warm and furry thing opens one yellow eye. It is Nova the cat, who was asleep on her chair and hadn’t even bought a ticket. “There is toast on me,” says Nova. She doesn’t sound angry. She sounds like somebody reading a sign. “Ta-da,” says Toastini, very quietly. {name} says sorry for everybody and brushes the butter out of her fur. “Leave a bit,” says Nova. “For later.”',
  'Toastini doesn’t leap up this time. He takes off his cape and folds it into a small, sad square. “Three tricks and three splats,” he says. “I’m not the Great Toastini. I’m just some toast that falls down a lot in a napkin.” The Peas stop clapping. The Jam cries, and it’s not the proud kind. {name} sits down beside him. “Falling down isn’t the only thing you did,” says {name}. “You got back up and jumped again. Twice. I couldn’t stop watching.” Toastini sniffs. A crumb falls off. Nobody mentions it.',
  'Nova is awake now, and she isn’t pleased about it, so she has a long, slow stretch, first the front half and then the back half. She hops down from her chair. Pad. She lands on her feet. She hops up on the shelf, looks at nothing, and hops down again. Pad. On her feet again! {name} stops and stares. “Nova,” says {name} slowly, “do you ALWAYS land on your feet?” “Naturally,” says Nova. “I twist around in the air until my feet are at the bottom. All cats can do it.” She looks at {name}’s feet with some pity. “Can’t you?”',
  '“I’ve got it!” shouts {name}. “When Nova lands, her feet are always at the bottom. So her back is always at the TOP! What if Toastini rode on her back, with his butter side up?” It’s very quiet. Everybody turns to look at Nova. You must always ask a cat first, and most cats would say no, and then you must leave them alone. So {name} asks very politely. Nova thinks about it. “Would there be butter for me?” “Lots,” says {name}. “Then yes.” So {name} makes a tiny saddle from a folded sock, and runs to find a ribbon to hold it on.',
  'On goes the cape again. {name} sets Toastini on the little saddle, butter side up, and ties the ribbon in a neat bow, not too tight. Nova steps up onto the kitchen stool, as calm as a queen getting onto a bus. The Egg hides in its cup. The Peas hold hands. “I’ve never done this with anybody before,” whispers Toastini. “I’ve always jumped alone.” “I’ve never done it with toast,” says Nova. “Hold on to my fur, don’t wiggle, and don’t say ‘ta-da’ until I tell you.” {name} starts the biggest drum roll yet. Drrrrrrrrum!',
  'Nova leaps! Out over the kitchen floor they fly, cat and toast together, with the red cape streaming out behind them. Nobody claps. Nobody breathes. Even the tap stops dripping so it can watch. All of Toastini’s life, this has been the part where he starts to turn over, and the ceiling goes away, and the floor comes up to say hello. He shuts his eyes, holds on tight and waits for the splat. Butter side up, or butter side down? What do you think? Say it out loud!',
  'Pad, pad, pad, pad. Four soft feet land on the floor. There is no splat. For a moment, nobody makes a sound. Toastini opens one eye. There’s the ceiling, right where he has never seen it after a jump. It’s a nice ceiling. “Am I…?” he whispers. “You’re butter side UP!” shouts {name}. “UP! UP! UP!” roar the Peas, bouncing so hard that one of them falls off the chair. The Jam cries, and it’s the proud kind. “Now you may say it,” says Nova. “TA-DAAAAAA!” cries the Great Toastini.',
  '“Thank you! Thank you!” cries Toastini. “I could never have done it alone! Thank you to Nova! Thank you to {name}, who had the idea! Thank you to my butter, and to the bakery that raised me!” Then he takes a bow, right there on Nova’s back. He bows low. He bows lower. He bows much, much too low. Whoops! SPLAT. Butter side down. Nobody says a word. Is he sad? Is he going to fold up his cape? Then, from the floor, comes a small, squashed voice, and it’s laughing. “Ta-da!”',
  '{name} hangs a big new sign on the fridge. It says: “BUTTER SIDE DOWN: 4. BUTTER SIDE UP: 1!” “ONE!” says Toastini, admiring it from the left and then from the right. “That’s one more than any toast I know! And the four were pretty good, too.” Nova gets a whole dish of butter, just as {name} promised, and goes back to her chair to forget all about it. Her tail is still wagging the drum roll. “Same time tomorrow?” asks Toastini. “I’ve had an idea about a skateboard.” {name} looks at the floor, and goes to get more napkins.',
];

export default {
  id: 'great-toastini',
  title: 'The Great Toastini (Always Lands Butter Side Down)',
  mood: 'daytime',
  genre: 'funny',
  voice: 'repeat-predict',
  touches: ['silly-food', 'star-on-stage', 'shout-along'],
  blurb:
    'Toastini, a slice of toast in a red cape, promises to be the first toast ever to land butter side up. This time, {name} runs the show, and everyone guesses before each splat.',
  lesson: 'Trying again counts, and some tricks need a friend.',
  artStyle:
    'An old-time circus poster come to life: bold hand-printed shapes in tomato red, mustard gold, cream and deep navy, with slightly off-register ink, worn paper creases, swirly borders, star bursts and big circus lettering. Strong spotlights and long shadows turn a kitchen table into a grand ring. Toastini is a golden slice of toast with a pat of shiny butter on his front, a red napkin cape and a twirly waxed mustache. The Peas sit in a tiny front row, Jam is a tearful red jar, Egg wears a cup like an armchair. Nova the cat is sleek purple with yellow eyes, perfectly calm. {name} wears a ringmaster’s paper hat.',
  scenes: [
    'A kitchen table lit like a circus ring; {name} banging a pot with a spoon; Toastini sweeping in with his red cape; Peas, Jam and Egg in the front row.',
    'A poster-style diagram showing toast tipping off a table and turning over: splat; Toastini in front, one finger up: not today.',
    'Toastini leaping from the top of a tall cereal box, cape out, {name} drumming on a pot.',
    'SPLAT: Toastini face down on the table; {name} peeling him up by a corner; the Peas clapping politely.',
    'Toastini bouncing high, turning over and over near the top of the fridge, the audience’s heads all tipped back.',
    'Toastini flat on Grandpa’s newspaper with a big shiny butter print shaped like a slice of toast.',
    'Toastini floating down under a napkin parachute past the clock and the calendar.',
    'Toastini landed butter side down on Nova the cat, asleep on her chair; one yellow eye has opened.',
    'Toastini sitting with his cape folded in front of him, the spotlight off; {name} sitting down beside him.',
    'Nova hopping down from a shelf, shown in several poses as she turns in the air and lands on her feet; {name} staring with an idea dawning.',
    '{name} explaining the plan with a drawing: feet down, back up; everyone turns to look at Nova.',
    'Toastini on a tiny sock saddle on Nova’s back, butter side up, a ribbon tied in a bow; Nova calm as a queen on the kitchen stool.',
    'Nova and Toastini flying through the air over the kitchen floor, cape streaming; everyone holding their breath.',
    'Nova landed on four soft feet, Toastini butter side UP on her back, stars and confetti, everyone cheering.',
    'Toastini bowing far too low and sliding off Nova’s back; splat; one happy squashed “Ta-da!”',
    '{name} hanging a score poster: BUTTER SIDE DOWN: 4. BUTTER SIDE UP: 1; Nova with a dish of butter; Toastini eyeing a skateboard.',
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
      ask: 'What should {name} get for Toastini to bounce on: a big sponge or a sofa cushion?',
      options: [
        {
          icon: '🧽',
          label: 'A big sponge',
          line: '{name} puts a big, dry sponge in the middle of the ring.',
        },
        {
          icon: '🛋️',
          label: 'A sofa cushion',
          line: '{name} puts a sofa cushion in the middle of the ring.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Which ribbon should {name} use for the saddle: red or gold?',
      options: [
        {
          icon: '❤️',
          label: 'The red one',
          line: '{name} finds a long red ribbon. It matches the cape.',
        },
        {
          icon: '⭐',
          label: 'The gold one',
          line: '{name} finds a long gold ribbon. It shines like a star.',
        },
      ],
    },
  ],
} satisfies StarterStory;
