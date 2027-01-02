import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear Harriet: MORE CAKE! Love, Monty, your tooth.',
  'Dear Monty: YES! Love, Harriet.',
  'Dear Harriet: NO carrots! Love, Monty.',
  'Dear Toothbrush: Go away! I’m asleep!',
  'Dear Monty: You are sticky. Love, Moira.',
  'Dear Harriet: Look! A little hole! Love, Monty.',
  'Dear Monty: We live here now! Love, Bugs.',
  'Dear Bugs: Stop digging! Love, Monty.',
  'Dear Harriet: OW! Love, Monty.',
  'Dear Monty: We can help! Love, {name}.',
  'Open wide! Hello, Monty!',
  'Whoosh! Bye-bye, bugs!',
  'Dear {name}: No more OW! Love, Monty.',
  'Dear Monty: Yes! Then brush! Love, {name}.',
  'Dear Toothbrush: Me! Pick me! Love, Monty.',
  'Dear Harriet: One carrot, please! Love, Monty.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Harriet is a hippo. She has a lot of teeth. One of them, Monty, writes letters! He writes them on candy wrappers, and Harriet’s tongue rolls them out. The first one says: “Dear Harriet, MORE CAKE, PLEASE. Love, Monty, your tooth.”',
  'Harriet reads the letter. She likes cake, too! So she writes back: “Dear Monty, OKAY! Here comes some cake. And some candy. And some chips! Love, Harriet.” Monty is so happy that he wiggles.',
  'The next day, there is a new letter. “Dear Harriet, There was a CARROT in here today. I think it was a mistake. Please send candy, so I can forget about it. Love, Monty.” Harriet laughs. And she sends more candy.',
  'At bedtime, along comes the toothbrush. Scrub, scrub, scrub! But there is a letter for it. “Dear Toothbrush, I am asleep. Please don’t brush me. Come back next year. Love, Monty.” So the toothbrush skips him. He is still all sticky.',
  'Moira is the tooth next door. She is very clean. She writes to Monty: “Dear Monty, You have toffee on your head. It has been there since Tuesday. Please let the toothbrush help. Love, Moira.” Monty writes back: “Dear Moira, It is a HAT.”',
  'Then Monty finds something new. “Dear Harriet, Good news! I have a CUPBOARD! It’s a little hole in my side. It’s just the right size to keep cake in. Please send more cake for my cupboard. Love, Monty.” Uh-oh. A hole in a tooth is not a cupboard.',
  'Then a letter comes for Monty. “Dear Monty, We like your hole. So we moved in! Love, the Sugar Bugs.” Sugar bugs are germs. They are so small that you can’t see them. They eat the sugar on your teeth, and then they make holes.',
  'The Sugar Bugs are bad guests. They have a party every night. They make the hole bigger and bigger. “Dear Bugs, Please stop digging! Love, Monty.” “Dear Monty, NO! We want a pool. Love, the Bugs.”',
  'The next letter is very short. “Dear Harriet, OW! Love, Monty.” Harriet’s mouth hurts. She holds her cheek. Then one more letter comes out. “Please don’t send cake today. I need help.”',
  'Harriet calls the dentist. A dentist is a doctor for teeth. The dentist is Dr. Plover, a very small bird. {name} is her helper! {name} writes to Monty: “Dear Monty, Don’t be scared. We can fix it. See you soon. Love, {name}.”',
  '“Open wide!” says Dr. Plover. Harriet opens her big, big mouth. Dr. Plover hops in. {name} holds up a bright light. “There you are, Monty!” says {name}. First, Dr. Plover makes Monty go to sleep a little bit, so that nothing will hurt.',
  'Whoosh! {name} squirts some water. All the Sugar Bugs wash out! “Hey!” they shout. “This place is too clean! We’re leaving!” Then Dr. Plover fills up the hole. It is all fixed. “You were so brave, Harriet,” says {name}. “You get a sticker!”',
  'The next day, a letter comes for {name}. “Dear {name}, It does not hurt anymore! I am shiny and white. Thank you! But I have a question. Can I still have cake? Love, Monty.”',
  '{name} writes back: “Dear Monty, YES! Cake is yummy. Have it sometimes, like at a party. But not all day long. And brush two times every day, in the morning and at bedtime. Then the bugs can’t move in. Love, {name}.”',
  'At bedtime, there is a new sign at the back of Harriet’s mouth. “Dear Toothbrush, I am AWAKE! Please do me first! Love, Monty.” Scrub, scrub, scrub! It tickles! Monty laughs and laughs. “Do my other side!” he says.',
  'In the morning, there is a new letter. “Dear Harriet, Please send ONE CARROT. I want to try it again. And on Saturday, one small piece of cake, please. Then the toothbrush! Love, Monty.” Crunch! “Hmm,” says Monty. “I like it!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Harriet is a hippo with a very big mouth and a lot of teeth. One of them is called Monty. He lives at the back, on the left, and he likes to write letters. He writes them on old candy wrappers, and Harriet’s tongue rolls them out like a red carpet. This is the first one. “Dear Harriet, MORE CAKE, PLEASE. Love, Monty (your tooth).”',
  'Harriet is surprised to get a letter from a tooth. But she likes cake very much, so it seems like a good idea. She writes back: “Dear Monty, OKAY! Cake is on the way. So is some toffee, and a bag of chips, and a fizzy drink to wash it all down. Love, Harriet.” Then she opens wide, and in it all goes.',
  'The next day, there’s a new letter on the tongue. “Dear Harriet, A CARROT came by this morning. It was crunchy, and it wasn’t sweet at all. I think you must have dropped it in by mistake. Please send toffee, so that I can forget about it. Love, Monty.” So Harriet sends toffee. Then he asks for more. And more. And more.',
  'At bedtime, along comes the toothbrush. Scrub, scrub, scrub, it goes, all around Harriet’s mouth. But at the back, there’s a sign. “Dear Toothbrush, I’m asleep. Please don’t brush me. Come back next year. Yours, Monty.” It’s hard to reach that far back anyway. So Harriet skips him. And Monty sits in the dark, not asleep at all, with toffee stuck to his head.',
  'Moira is the tooth next door. She’s so clean that she squeaks. One day, she passes Monty a note. “Dear Monty, You have toffee on your head. It has been there since Tuesday. Please let the toothbrush help you. From your friend, Moira.” Monty writes back at once. “Dear Moira, That isn’t toffee. It’s a HAT. Love, Monty.”',
  'Then one morning, Monty finds something new. “Dear Harriet, Wonderful news! I’ve got a CUPBOARD! It’s a small, dark hole in my side, and it’s just the right size for keeping cake in. None of the other teeth has one. Please send some cake to go in it. Love, Monty.” Oh dear, {name}. A hole in a tooth isn’t a cupboard. It’s called a cavity.',
  'That night, a letter comes for Monty. It’s in very, very small writing. “Dear Monty, We saw your cupboard. We LOVE it. We have moved in. Love, the Sugar Bugs. P.S. There are nine hundred of us.” Sugar bugs are germs, too small to see. They live in everybody’s mouth. When they eat the sugar on a tooth, they make a sour stuff, and the sour stuff makes holes.',
  'The Sugar Bugs are terrible guests. They have a party every single night, and they never clean up. Worst of all, they keep digging. “Dear Bugs, Please stop making my cupboard bigger. I only need a small one. Love, Monty.” “Dear Monty, No, thank you. We’re putting in a pool. Send more cake. Love, the Bugs.” Monty is starting not to like his cupboard.',
  'In the morning, there’s a very short letter on the tongue. “Dear Harriet, OW. Love, Monty.” Harriet doesn’t need a letter to tell her. Her whole cheek is sore. She can’t eat her breakfast. Then another wrapper rolls out, a bit damp. “Dear Harriet, No cake today, please. I’ve been a silly tooth, and I don’t know what to do. Can you help me? Love, Monty.”',
  'Harriet calls Dr. Plover, the dentist, who is a small, quick bird with a tiny bag. And who is Dr. Plover’s helper? {name}! {name} writes a letter right away. “Dear Monty, Please don’t be scared. You aren’t a bad tooth. You’re a good tooth with a hole in it, and we know how to fix those. We do it all the time. See you at two o’clock. Love, {name}.”',
  '“Open wide!” says Dr. Plover. Harriet’s mouth opens like a garage door. In hops Dr. Plover, and {name} stands at the front and shines a big, bright light. “Hello, Monty!” calls {name}. “Hello, Moira!” First, Dr. Plover rubs on something to make Monty go numb. That means he can’t feel anything. “I can’t feel my hat,” says Monty. “Good,” says Dr. Plover.',
  'Bzzz! Dr. Plover cleans out the hole. Whoosh! {name} squirts the water, and out wash the Sugar Bugs, the party, the pool and all. A tiny note floats by. “Dear Monty, It’s too CLEAN in here now. We’re leaving. From, the Bugs.” Then Dr. Plover fills the hole with something white and strong, called a filling. “All done!” says {name}. “That was brave, Harriet. You get to have a sticker.”',
  'The next day, a letter comes for {name}, on a nice clean piece of paper. “Dear {name}, It doesn’t hurt anymore! The cupboard is gone. The toffee is gone, too. It turns out that it wasn’t a hat. Moira says I look very smart. Thank you for being so kind. I have one question. It’s a big one. Can I still have cake? Love, Monty.”',
  '{name} writes back at once. “Dear Monty, YES! Cake isn’t bad. It’s just a sometimes food, like for a party. The bugs only get busy when sugar sits on you all day and all night. So here’s the trick. Have it, enjoy it, and then don’t let it stay. Brush two times a day, in the morning and before bed, for two whole minutes. Love, {name}.”',
  'At bedtime, there’s a new sign at the back, on the left. “Dear Toothbrush, I’m AWAKE! I’m over HERE! Please do me first! Your friend, Monty.” Harriet opens extra wide, so the brush can get all the way to the back. Scrub, scrub, scrub! “It DOES tickle!” shouts Monty. “I told you so,” says Moira, and she squeaks.',
  'In the morning, there’s one more letter on the tongue. Harriet unrolls it. “Dear Harriet, Please send ONE CARROT. I’ve been thinking about it, and I may have been wrong about carrots. Also, on Saturday, one small slice of cake, please, with the toothbrush for afters. Love, Monty.” Harriet sends down a carrot. CRUNCH! There’s a long silence. Then a wrapper rolls out. “Dear Harriet, MORE CARROT, PLEASE.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Harriet is a hippo with a very big mouth and a great many teeth. One of them is called Monty. He lives at the back, on the left, third from the end, and he likes to write letters. He writes them on old candy wrappers, and Harriet’s tongue rolls them out like a red carpet. This is the first one. “Dear Harriet, It’s dark back here, and nobody has sent any cake since lunch. MORE CAKE, PLEASE. Love, Monty (your tooth).”',
  'Harriet is rather surprised to get a letter from a tooth. But she likes cake very much herself, so it sounds like a good idea to her. She writes back: “Dear Monty, WHAT A GOOD IDEA! Cake is on the way. So are some toffees, a bag of chips and a fizzy drink to wash it all down. Love, Harriet.” Then she opens wide, and in it all goes. “Bullseye!” shouts Monty.',
  'The next day, there’s a new letter on the tongue. “Dear Harriet, I don’t want to upset you, but A CARROT came by this morning. It was crunchy, and it wasn’t sweet at all. I think you must have dropped it in by mistake. These things happen. Please send toffee, so that I can forget all about it. Love, Monty.” So Harriet sends toffee. The next day, he asks for more. The next day, he asks for more again.',
  'At bedtime, along comes the toothbrush. Scrub, scrub, scrub, it goes, all around Harriet’s big mouth. But when it gets to the back, on the left, there’s a sign up. “Dear Toothbrush, I’m asleep. Please don’t brush me. Come back next year. Yours, Monty.” It’s hard to reach that far back, and Harriet is tired. So she skips him, just this once. She skips him the next night, too. And Monty sits in the dark, not asleep at all, with toffee stuck to his head.',
  'Moira is the tooth next door. She’s so clean that she squeaks when she laughs. One day, she passes Monty a note. “Dear Monty, I don’t like to say this, but you have toffee on your head. It has been there since Tuesday. Why don’t you let the toothbrush help you? It only tickles. From your friend, Moira.” Monty writes back at once. “Dear Moira, That isn’t toffee. It’s a HAT. Love, Monty.”',
  'Then one morning, Monty finds something new. “Dear Harriet, Wonderful news! I’ve got a CUPBOARD! It’s a small, dark hole in my side, and it’s exactly the right size for keeping cake in. None of the other teeth has one. I think they’re jealous. Please send some cake to go in it. Love, Monty.” Oh dear, {name}. A hole in a tooth isn’t a cupboard. The proper word for it is a cavity.',
  'That night, a letter comes for Monty. It’s in very, very small writing. “Dear Monty, We saw your cupboard, and we LOVE it. We have moved in. Love, the Sugar Bugs. P.S. There are nine hundred of us.” Sugar bugs is a funny name for germs. They’re too small to see, and everybody’s mouth has some. They eat the sugar that gets left on teeth, and then they make a sour stuff called acid. The acid is what makes the holes. A toothbrush sweeps them away. But nobody has swept Monty for weeks.',
  'The Sugar Bugs are terrible guests. They have a party every single night, and they never clean up. Worst of all, they keep on digging. “Dear Bugs, Please stop making my cupboard bigger. It’s a very nice size already. Also, this is my only head. Yours, Monty.” “Dear Monty, No, thank you. We’re putting in a pool. Please send more cake. Love, the Bugs.” For the first time in his life, Monty doesn’t feel like cake.',
  'In the morning, there’s a very short letter on the tongue. “Dear Harriet, OW. Love, Monty.” Harriet doesn’t need a letter to tell her. Her whole cheek is sore, and she can’t even manage soup. Then another wrapper rolls out, rather damp. “Dear Harriet, No cake today, please. It isn’t a cupboard. I should have listened to Moira, and I’m scared. Can you help me? Love, Monty.” Harriet has never had a letter like that before. She goes straight to the phone.',
  'Harriet calls Dr. Plover, the dentist, who is a small, quick bird with a tiny bag. And who is Dr. Plover’s best helper? {name}! {name} sits down and writes a letter right away. “Dear Monty, Please don’t be scared. You aren’t a bad tooth. You’re a good tooth with a hole in it, and lots of good teeth get those. We know just how to fix them. See you at two o’clock. Love, {name}.” Monty reads it nine times.',
  '“Open wide!” says Dr. Plover. Harriet’s mouth opens like a garage door. In hops Dr. Plover, and {name} stands at the front and shines a big, bright light, all the way to the back. “Hello, Monty!” calls {name}. “Hello, Moira!” First, Dr. Plover gives Monty some medicine to make him go numb, which means he can’t feel anything for a while. “I can’t feel my hat,” says Monty. “Good,” says Dr. Plover. “Then we can start. Tell me if you need a break.”',
  'Bzzzz! Dr. Plover cleans out the hole with a tiny, buzzy brush. Whoosh! {name} squirts the water, and out wash the Sugar Bugs, the party, the pool and all. A very small, very wet note floats by. “Dear Monty, It’s too CLEAN in here now. We’re leaving. From, the Bugs.” Then Dr. Plover fills up the hole with something soft and white, and a blue light makes it go hard. That’s called a filling. “All done!” says {name}. “That was brave, both of you. Harriet, you get to have a sticker.”',
  'The next day, a letter comes for {name}, on a nice, clean piece of paper. “Dear {name}, It doesn’t hurt anymore! The cupboard has gone, and so has the toffee. It turns out that it wasn’t a hat. Moira says that I look very smart. Thank you for being so kind, and for telling me everything before you did it. I have just one question, and it’s a big one. I’m a bit scared to ask. Can I still have cake? Love, Monty.”',
  '{name} writes back at once. “Dear Monty, YES! Cake isn’t bad, and you aren’t bad for liking it. It’s a sometimes food, like for a party. The trouble only starts when sugar sits on you all day and all night. So have your cake, enjoy it, and then don’t let it move in. Brush two times a day, in the morning and before bed, for two whole minutes each time. That’s about as long as one song. Love, {name}.”',
  'At bedtime, there’s a new sign up at the back, on the left. “Dear Toothbrush, I’m AWAKE! I’m over HERE! Please do me first! Your friend, Monty.” Harriet opens extra wide, so that the brush can get all the way to the back. Scrub, scrub, scrub! “Left a bit!” shouts Monty. “Down a bit! Ooh, there! It DOES tickle!” “I did tell you,” says Moira, and she laughs until she squeaks.',
  'In the morning, there’s one more letter on the tongue. Harriet unrolls it with great care. “Dear Harriet, Please send ONE CARROT. I’ve been thinking about it, and I may have been wrong about carrots. Also, on Saturday, one small slice of cake, please, with the toothbrush for afters. Love, Monty.” Harriet has missed carrots. Down it goes. CRUNCH! There’s a long silence. Then a little piece of paper rolls out. “Dear Harriet, MORE CARROT, PLEASE.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Harriet is a hippo with a very big mouth and a great many teeth. Most of them are quiet. But the one at the back, on the left, third from the end, is called Monty, and he likes to write letters. He writes them on old candy wrappers, and Harriet’s tongue rolls them out like a red carpet. This is the first one. “Dear Harriet, It’s dark back here, and nobody has sent any cake since lunch. MORE CAKE, PLEASE. Love, Monty (your tooth).”',
  'Harriet is rather surprised to get a letter from a tooth. But she likes cake very much herself, so it sounds like a good idea to her. She writes back: “Dear Monty, WHAT A GOOD IDEA! Cake is on the way. So are some toffees, a bag of chips and a fizzy drink to wash it all down. Love, Harriet. P.S. Which one are you?” Then she opens wide, and in it all goes. “Bullseye!” shouts Monty, from the back.',
  'The next day, there’s a new letter on the tongue. “Dear Harriet, I don’t want to upset you, but A CARROT came by this morning. It was crunchy, and it wasn’t sweet at all. I think you must have dropped it in by mistake. These things happen. Please send toffee, so that I can forget all about it. Love, Monty.” So Harriet sends toffee. She rather misses carrots, but a letter is a letter. The next day, he asks for more. The day after that, he asks for more again.',
  'At bedtime, along comes the toothbrush. Scrub, scrub, scrub, it goes, all around Harriet’s big mouth. But when it gets to the back, on the left, there’s a sign up. “Dear Toothbrush, I’m asleep. Please don’t brush me. Come back next year. Yours, Monty.” It’s hard to reach that far back, and Harriet is tired. So she skips him, just this once. The next night, the sign is still up, and she skips him again. And Monty sits in the dark, not asleep at all, with toffee stuck to his head.',
  'Moira is the tooth next door. She’s so clean that she squeaks when she laughs. One day, she passes Monty a note. “Dear Monty, I don’t like to say this, but you have toffee on your head. It has been there since Tuesday. Why don’t you let the toothbrush help you? It only tickles. From your friend, Moira.” Monty writes back at once. “Dear Moira, How funny! That isn’t toffee. It’s a HAT. Everyone is wearing them this year. Love, Monty.”',
  'Then one morning, Monty finds something new. “Dear Harriet, Wonderful news! I’ve got a CUPBOARD! It’s a small, dark hole in my side, and it’s exactly the right size for keeping cake in. It wasn’t there last week. None of the other teeth has one. I think they’re jealous. Please send some cake to go in it. Love, Monty.” Oh dear, {name}. A hole in a tooth isn’t a cupboard. The proper word for it is a cavity.',
  'That night, a letter comes for Monty. It’s in very, very small writing. “Dear Monty, We saw your cupboard, and we LOVE it. We have moved in. Love, the Sugar Bugs. P.S. There are nine hundred of us. P.P.S. We’ve told our friends.” Sugar bugs is a funny name for germs. They’re too small to see, and everybody’s mouth has some. They eat the sugar that gets left on teeth, and then they make a sour stuff called acid. The acid is what makes the holes. A toothbrush sweeps them away every day. But nobody has swept Monty for weeks.',
  'The Sugar Bugs are terrible guests. They have a party every single night, they sing, and they never clean up. Worst of all, they keep on digging. “Dear Bugs, Please stop making my cupboard bigger. It’s a very nice size already. Also, this is my only head. Yours, Monty.” “Dear Monty, No, thank you. We’re putting in a pool. Please send more cake. Love, the Bugs.” For the first time in his whole life, Monty reads the word “cake” and doesn’t feel hungry.',
  'In the morning, there’s a very short letter on the tongue. “Dear Harriet, OW. Love, Monty.” Harriet doesn’t need a letter to tell her. Her whole cheek is sore, and she can’t even manage soup. Then another wrapper rolls out, rather damp. “Dear Harriet, No cake today, please. It isn’t a cupboard, is it? I should have listened to Moira, and now I’m scared. Can you help me? Love, Monty.” Harriet has never had a letter like that before. She goes straight to the phone.',
  'Harriet calls Dr. Plover, the dentist, who is a small, quick bird with a tiny bag. And who is Dr. Plover’s best helper? {name}! {name} sits down and writes a letter right away. “Dear Monty, Please don’t be scared. You aren’t a bad tooth. You’re a good tooth with a hole in it, and lots of good teeth get those. We know just how to fix them. See you at two o’clock. Love, {name}. P.S. I like your handwriting.” Monty reads it nine times, and holds on to it.',
  '“Open wide!” says Dr. Plover. Harriet’s mouth opens like a garage door. In hops Dr. Plover, and {name} stands at the front and shines a big, bright light, all the way to the back. “Hello, Monty!” calls {name}. “Hello, Moira!” First, Dr. Plover gives Monty some medicine to make him go numb, which means he can’t feel anything for a while. “I can’t feel my hat,” says Monty. “Good,” says Dr. Plover. “Then we can start. If you need a break, Harriet can put up a foot.” Harriet practices. The lamp falls over.',
  'Bzzzz! Dr. Plover cleans out the hole with a tiny, buzzy tool. Whoosh! {name} squirts the water, and out wash the Sugar Bugs, the party, the pool and all. A very small, very wet note floats by. “Dear Monty, It’s too CLEAN in here now. We’re leaving. It was a bad pool anyway. From, the Bugs.” Then Dr. Plover fills up the hole with something soft and white, and a blue light makes it go hard. That’s called a filling. “All done!” says {name}. “That was brave, both of you. Harriet, you get to have a sticker.”',
  'The next day, a letter comes for {name}, on a nice, clean piece of paper. “Dear {name}, It doesn’t hurt anymore! The cupboard has gone, and so has the toffee. It turns out that it wasn’t a hat. Moira says that I look very smart. Thank you for being so kind, and for not laughing. I have just one question, and it’s a big one, and I’m a bit scared to ask. Can I still have cake? Love, Monty. P.S. Please say yes.”',
  '{name} writes back at once. “Dear Monty, YES! Cake isn’t bad, and you aren’t bad for liking it. It’s a sometimes food, like for a party. The trouble only starts when sugar sits on you all day and all night, because then the bugs never stop eating. So have your cake, enjoy it, and then don’t let it move in. Brush two times a day, in the morning and before bed, for two whole minutes each time. That’s about as long as one song. Love, {name}.”',
  'At bedtime, there’s a new sign up at the back, on the left. It has arrows on it. “Dear Toothbrush, I’m AWAKE! I’m over HERE! Please do me first! Your friend, Monty.” Harriet opens extra wide, so that the brush can get all the way to the back, and hums a song for two whole minutes. Scrub, scrub, scrub! “Left a bit!” shouts Monty. “Down a bit! Ooh, there! It DOES tickle!” “I did tell you,” says Moira, and she laughs until she squeaks.',
  'In the morning, there’s one more letter on the tongue. Harriet unrolls it with great care. “Dear Harriet, Please send ONE CARROT. I’ve been thinking about it, and I may have been wrong about carrots. Also, on Saturday, one small slice of cake, please, with the toothbrush for afters. Love, Monty.” Harriet has missed carrots very much. Down it goes. CRUNCH! There’s a long silence. Harriet waits. Moira waits. Then a little piece of paper rolls slowly out. “Dear Harriet, MORE CARROT, PLEASE. Love, Monty (your tooth).”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Harriet is a hippo with a very big mouth and a great many teeth. Most of them are quiet, sensible teeth who keep themselves to themselves. But the one at the back, on the left, third from the end, is called Monty, and he likes to write letters. He writes them on old candy wrappers, and Harriet’s tongue rolls them out like a red carpet. This is the first one. “Dear Harriet, It’s dark back here, and nobody has sent any cake since lunch. MORE CAKE, PLEASE. Love, Monty (your tooth). P.S. Lunch was AGES ago.”',
  'Harriet is rather surprised to get a letter from a tooth. In thirty years, not one of them has written. But she likes cake very much herself, so it sounds like a good idea to her. She writes back: “Dear Monty, WHAT A GOOD IDEA! Cake is on the way. So are some toffees, a bag of chips and a fizzy drink to wash it all down. Love, Harriet. P.S. Which one are you?” Then she opens wide, and in it all goes. “Bullseye!” shouts Monty, from the back.',
  'The next day, there’s a new letter on the tongue. “Dear Harriet, I don’t want to upset you, but A CARROT came by this morning. It was crunchy, and it wasn’t sweet at all. I think you must have dropped it in by mistake. These things happen. Please send toffee, so that I can forget all about it. Love, Monty.” So Harriet sends toffee. She rather misses carrots, but a letter is a letter. The next day, he asks for more. The day after that, he asks for more again.',
  'At bedtime, along comes the toothbrush. Scrub, scrub, scrub, it goes, all around Harriet’s big mouth. But when it gets to the back, on the left, there’s a sign up. “Dear Toothbrush, I’m asleep. Please don’t brush me. Come back next year. Yours, Monty. P.S. Zzzzz.” It’s hard to reach that far back, and Harriet is tired. So she skips him, just this once. The next night, the sign is still up, and she skips him again. And Monty sits in the dark, not asleep at all, with toffee stuck to his head.',
  'Moira is the tooth next door. She’s so clean that she squeaks when she laughs. One day, she passes Monty a note. “Dear Monty, I don’t like to say this, but you have toffee on your head. It has been there since Tuesday, and a peanut has moved in. Why don’t you let the toothbrush help you? It only tickles. From your friend, Moira.” Monty writes back at once. “Dear Moira, How funny! That isn’t toffee. It’s a HAT. Everyone is wearing them this year. The peanut is a decoration. Love, Monty.”',
  'Then one morning, Monty finds something new. “Dear Harriet, Wonderful news! I’ve got a CUPBOARD! It’s a small, dark hole in my side, and it’s exactly the right size for keeping cake in. It wasn’t there last week. It must be a prize. None of the other teeth has one, and I think they’re jealous. Please send some cake to go in it. Love, Monty.” Oh dear, {name}. A hole in a tooth isn’t a cupboard, and it certainly isn’t a prize. The proper word for it is a cavity.',
  'That night, a letter comes for Monty. It’s in very, very small writing. “Dear Monty, We saw your cupboard, and we LOVE it. So roomy! So much toffee! We have moved in. Love, the Sugar Bugs. P.S. There are nine hundred of us. P.P.S. We’ve told our friends.” Sugar bugs is a funny name for germs. They’re too small to see, and everybody’s mouth has some. They eat the sugar that gets left on teeth, and then they make a sour stuff called acid. The acid is what makes the holes. A toothbrush sweeps them away every day. But nobody has swept Monty for weeks.',
  'The Sugar Bugs are terrible guests. They have a party every single night, they only know one song, and they never clean up. Worst of all, they keep on digging. “Dear Bugs, Please stop making my cupboard bigger. It’s a very nice size already. Also, this is my only head. Yours, Monty.” “Dear Monty, No, thank you. We’re putting in a pool. There may be a slide. Please send more cake. Love, the Bugs.” For the first time in his whole life, Monty reads the word “cake” and doesn’t feel hungry.',
  'In the morning, there’s a very short letter on the tongue. “Dear Harriet, OW. Love, Monty.” Harriet doesn’t need a letter to tell her. Her whole cheek is sore, and she can’t even manage soup. Then another wrapper rolls out, rather damp. “Dear Harriet, No cake today, please. It isn’t a cupboard, is it? I should have listened to Moira, and now I’m scared. Can you help me? Love, Monty. P.S. Sorry about the soup.” Harriet has never had a letter like that before. She goes straight to the phone.',
  'Harriet calls Dr. Plover, the dentist, who is a small, quick bird with a tiny bag. And who is Dr. Plover’s best helper? {name}! {name} sits down and writes a letter right away. “Dear Monty, Please don’t be scared. You aren’t a bad tooth. You’re a good tooth with a hole in it, and lots of good teeth get those. We know just how to fix them, and we’ll tell you about every single thing before we do it. See you at two o’clock. Love, {name}. P.S. I like your handwriting.” Monty reads it nine times, and holds on to it.',
  '“Open wide!” says Dr. Plover. Harriet’s mouth opens like a garage door. In hops Dr. Plover, wiping her feet first, and {name} stands at the front and shines a big, bright light, all the way to the back. “Hello, Monty!” calls {name}. “Hello, Moira!” First, Dr. Plover gives Monty some medicine to make him go numb, which means he can’t feel anything for a while. “I can’t feel my hat,” says Monty. “Good,” says Dr. Plover. “Then we can start. If you need a break, Harriet can put up a foot.” Harriet practices. The lamp falls over. {name} picks it up.',
  'Bzzzz! Dr. Plover cleans out the hole with a tiny, buzzy tool. It sounds like a bee with a job to do. Whoosh! {name} squirts the water, and out wash the Sugar Bugs, the party, the pool and all. A very small, very wet note floats by. “Dear Monty, It’s too CLEAN in here now. We’re leaving. It was a bad pool anyway. From, the Bugs.” Then Dr. Plover fills up the hole with something soft and white, and a blue light makes it go hard. That’s called a filling. “All done!” says {name}. “That was brave, both of you. Harriet, you get to have a sticker.”',
  'The next day, a letter comes for {name}, on a nice, clean piece of paper. “Dear {name}, It doesn’t hurt anymore! The cupboard has gone, and so has the toffee. It turns out that it wasn’t a hat. Moira says that I look very smart, and she doesn’t say that sort of thing just to be nice. Thank you for being so kind, and for not laughing. I have just one question, and it’s a big one, and I’m a bit scared to ask. Can I still have cake? Love, Monty. P.S. Please say yes.”',
  '{name} writes back at once. “Dear Monty, YES! Cake isn’t bad, and you aren’t bad for liking it. I like it, too. It’s a sometimes food, like for a party. The trouble only starts when sugar sits on you all day and all night, because then the bugs never stop eating. So have your cake, enjoy it, and then don’t let it move in. Brush two times a day, in the morning and before bed, for two whole minutes each time. That’s about as long as one song. (Not the bugs’ song. A good one.) Love, {name}.”',
  'At bedtime, there’s a new sign up at the back, on the left. It has arrows on it. “Dear Toothbrush, I’m AWAKE! I’m over HERE! Please do me first! Your friend, Monty. P.S. I’m sorry about ‘next year.’” Harriet opens extra wide, so that the brush can get all the way to the back, and hums a song for two whole minutes. Scrub, scrub, scrub! “Left a bit!” shouts Monty. “Down a bit! Ooh, there! It DOES tickle!” “I did tell you,” says Moira, and she laughs until she squeaks.',
  'In the morning, there’s one more letter on the tongue. Harriet unrolls it with great care. “Dear Harriet, Please send ONE CARROT. I’ve been thinking about it, and I may have been wrong about carrots. Also, on Saturday, one small slice of cake, please, with the toothbrush for afters. Love, Monty.” Harriet has missed carrots very much. Down it goes. CRUNCH! There’s a long silence. Harriet waits. Moira waits. Then a little piece of paper rolls slowly out. “Dear Harriet, MORE CARROT, PLEASE. Love, Monty (your tooth).”',
];

export default {
  id: 'more-cake-please-love-your-tooth',
  title: 'More Cake, Please! Love, Your Tooth',
  mood: 'daytime',
  genre: 'funny',
  voice: 'letters',
  touches: ['objects-with-feelings', 'silly-food'],
  blurb:
    'Harriet the hippo gets a letter from her own tooth, and all he wants is cake, toffee and candy. Then Monty gets a little hole, and nine hundred Sugar Bugs move in.',
  lesson: 'Sweets are fine sometimes; brushing twice a day keeps teeth from hurting.',
  artStyle:
    'A child’s scrapbook in thick waxy crayon: bold scribbled color with paper showing through, wobbly outlines, and real-looking candy wrappers, ticket stubs, tape and torn notepaper stuck on top for the letters. Inside Harriet’s mouth is a big, cozy pink cave with teeth standing like little white houses. Monty is a stubby, cheerful molar with a mop of golden toffee on his head that he calls a hat; Moira next door is spotless with a sparkle. Harriet is a round lavender hippo in a yellow sundress. The Sugar Bugs are tiny scribbles with party hats, more cheeky than scary. Each letter has its own handwriting. Lavender, bubblegum pink, lemon and mint.',
  scenes: [
    'Harriet the hippo looking cross-eyed at her own tongue, rolled out like a red carpet with a letter on a candy wrapper; Monty the tooth waving from the back of her mouth.',
    'Harriet at a table writing back beside a huge cake, toffee and candy; Monty wiggling with joy.',
    'Monty turning his back on one small orange carrot, writing a very offended letter.',
    'A toothbrush at bedtime scrubbing the other teeth; at the back Monty pretending to sleep beside a sign, DO NOT BRUSH.',
    'Moira, sparkling clean, passing a note to Monty, who wears a great lump of toffee as if it were a hat.',
    'Monty proudly showing off a small dark hole in his side like a cupboard, with a slice of cake drawn inside it.',
    'A tiny crowd of Sugar Bugs with suitcases marching in at Monty’s little hole.',
    'The Sugar Bugs’ party: streamers, a tiny digger, plans for a pool; Monty with his hands over his ears.',
    'Harriet holding her sore cheek; on her tongue, one very short letter: OW.',
    'Dr. Plover, a small quick bird with a tiny bag, and {name}, her helper, writing a kind letter to Monty.',
    'Harriet’s mouth wide open like a garage door; Dr. Plover hopping in; {name} shining a bright lamp; Monty waving back.',
    '{name} squirting water; Sugar Bugs, party hats and pool all washing away; Dr. Plover filling the hole with something white.',
    'Monty, shining, writing a neat thank-you letter; no hat; Moira nodding with approval.',
    '{name} at a desk writing back with a drawing of a party cake and a toothbrush shaking hands.',
    'Bedtime: a big sign at the back, PICK ME; the toothbrush scrubbing Monty, who is giggling.',
    'Morning: Harriet lowering one carrot into her mouth; Monty taking a brave crunch, eyes wide with surprise.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: '{name}, which cake should Harriet send to Monty: chocolate or strawberry?',
      options: [
        {
          icon: '🍫',
          label: 'Chocolate',
          line: 'Down goes a big chocolate cake. Monty writes “YUM” on the wrapper.',
        },
        {
          icon: '🍓',
          label: 'Strawberry',
          line: 'Down goes a big strawberry cake. Monty writes “YUM” on the wrapper.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Which sticker should {name} give Harriet: a star or a moon?',
      options: [
        {
          icon: '⭐',
          label: 'A star',
          line: '{name} gives Harriet a gold star. She wears it on her nose.',
        },
        {
          icon: '🌙',
          label: 'A moon',
          line: '{name} gives Harriet a silver moon. She wears it on her nose.',
        },
      ],
    },
  ],
} satisfies StarterStory;
