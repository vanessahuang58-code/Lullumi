import type { PageTexts, StarterStory } from '../types';

// What a cold is, how the body fights it, and what helps on a sick day, told
// in the postcards of Gus, a cold germ whose vacation goes wrong. Everything
// that spoils his trip is a real tip. No medicine is named: a grown-up helps
// with that.
//
// Facts checked against: CDC, "About Handwashing" (the five steps, 20 seconds);
// American Academy of Pediatrics, HealthyChildren.org, "Caring for Your Child's
// Cold or Flu" (rest, drinks) and "Fever" (a sign that the body is fighting);
// Nemours KidsHealth, "Fighting Germs" and "Immune System" (coughs and sneezes,
// white blood cells, antibodies that stay); Stanford Medicine Children's
// Health, "Common Cold in Children" (over 200 viruses, about a week, warm
// soup); AboutKidsHealth, "Colds" (cold air doesn't cause them); Cleveland
// Clinic, "Mucus" (it traps germs).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Gus. I am a tiny, tiny germ!',
  'Ah-choo! I land on a blue crayon.',
  '{name}’s nose is itchy. Rub, rub! In I go!',
  'So warm! Now there are lots of me.',
  'Uh-oh. It’s sticky in here!',
  'AH-CHOO! Out go my friends. Bye-bye!',
  '{name} feels hot. Now I feel hot, too!',
  'Here come the guards! Munch, munch, munch.',
  '{name} sleeps and sleeps. Shh, Lumi.',
  'Glug, glug! Water. Slurp, slurp! Soup.',
  'Let’s ride on this hand!',
  'Oh no! Soap! Rub, rub, rub, rub!',
  'Pop! Swish! Down, down, down we go!',
  'Now the guards know my face.',
  '{name} feels better! {name} wants toast!',
  'Bye-bye, {name}. You are very strong!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dear Dot, it’s me, Gus! I am a germ, just like you. A germ is a very, very tiny thing that can make people sick. I am so small that nobody can see me. And today I am going on a trip!',
  'On Monday, a boy at school had a big sneeze. Ah-choo! He did not cover his nose, so I flew out. I went up, up, up, and then I came down on a blue crayon. Love, Gus.',
  'Dear Dot, then {name} picked up the crayon. I jumped onto a finger. The finger rubbed a nose, and in I went! {name} didn’t do anything bad. Nobody can see a germ, so nobody knew I was there.',
  'Dear Dot, I love it in this nose! It is warm and dark and wet. On Tuesday, I made another Gus. Then we made two more. Now there are so many of us that we are having a party!',
  'Dear Dot, on Wednesday the floor got sticky. There is wet, gooey stuff all over. People call it snot. {name}’s nose makes it to catch germs. It works! My foot is stuck. Now the nose is starting to shake.',
  'AH-CHOO! Dear Dot, what a wind! It blew my friends right out of the nose. But {name} caught that sneeze, so they can’t get to anybody else. You can use a tissue, or the inside of your arm.',
  'Dear Dot, on Thursday it got hot in here. {name}’s body is making heat, because it is fighting us. {name} feels tired and hot, and tells a grown-up. That is just the right thing to do. The grown-up will help.',
  'Dear Dot, there are guards in here! They are too small to see, just like us. They live inside {name}’s body, and their job is to look for germs. When they find one, they gobble it up. One of them ate my hat!',
  'Dear Dot, on Friday, {name} is staying in bed. Lumi the fox is keeping {name}’s feet warm. I want {name} to jump and run and get very tired. But no! {name} sleeps, and that helps the guards work.',
  'Dear Dot, now it is raining! {name} drinks a big cup of water. Then {name} has some warm soup. All this drinking helps {name} feel better. It does not help me. The sticky stuff gets wet, and we slide around.',
  'Dear Dot, on Saturday my friends make a plan. “Let’s find a new nose!” they say. {name} wipes that runny nose, so they climb onto {name}’s hand. Next they will ride to the door, and then to somebody else.',
  'Dear Dot, oh no! {name} goes to the sink first. {name} gets both hands wet and puts on soap. Then {name} rubs the tops, the bottoms, and in between the fingers. {name} sings a long song and doesn’t stop.',
  'Dear Dot, soap is so slippery! My friends can’t hold on. The bubbles pick them up, and the water takes them down, down, down the drain. {name} dries both hands. They are clean, so my friends can’t get to anybody else.',
  'Dear Dot, on Sunday I saw a picture on the wall. It was a picture of ME! The guards made it. Now they know just what I look like. If I ever come back, they will find me right away.',
  'Dear Dot, today is Monday again. {name} got up and asked for toast! {name} laughed at Lumi, and the nose is not so runny now. {name} feels better. There is only one germ left in here, and it’s me.',
  'Dear Dot, I am in a tissue now. One last sneeze, and out I went. This was a very bad trip for a germ! Don’t come here. {name} rests, drinks and washes with soap. {name}’s body is too strong for us! Love, Gus.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dear Cousin Dot, guess what? I’m going on vacation! Remember, we germs are so tiny that nobody can see us. Thousands of us could sit on the dot at the end of this sentence. So I packed a very small suitcase and a very small hat. Love, your cousin Gus.',
  'Dear Dot, getting here was easy. On Monday, a boy at school had a cold, and he sneezed. Ah-choo! He forgot to cover it, so I went flying across the classroom. What a view! I landed on a blue crayon, and I waited for a ride.',
  'Dear Dot, my ride is here! It’s called {name}. {name} picked up the crayon and drew a whale. Then {name} rubbed an itchy nose, and that’s our front door. In I walked! It wasn’t anybody’s fault. You can’t watch out for something you can’t see.',
  'Dear Dot, this nose is the best hotel in the world. It’s warm, it’s dark, and the walls are nice and wet. On Tuesday, I made a copy of myself, which is what cold germs do. The copy made copies, too. Now there are hundreds of us, and we’re dancing!',
  'Dear Dot, something is wrong with the carpet. It’s Wednesday, and there’s sticky goo all over the floor. It’s called mucus, or snot, and {name}’s nose makes more of it to catch germs like me. I’ve lost both my shoes in it. And now the whole room is starting to tickle and shake.',
  'AH-CHOO! Dear Dot, that was a sneeze. It’s how a nose throws germs out. Half of the party blew away! But {name} caught the sneeze, so they won’t land on anybody’s crayon. A tissue is good for that, and so is the inside of your elbow. Hands are not, because hands touch everything.',
  'Dear Dot, on Thursday, somebody turned up the heat! It’s called a fever. {name}’s body gets hotter when it’s fighting germs. {name} felt hot and achy, and told a grown-up right away. Smart! The grown-up felt {name}’s forehead and knew how to help. I had to take off my sweater.',
  'Dear Dot, this hotel has guards! They’re called white blood cells. They live in {name}’s blood, they’re too small to see, and they go everywhere, looking for germs. When they find one, they wrap around it and gobble it up. They’re very polite about it. One of them ate my suitcase.',
  'Dear Dot, on Friday, I hoped {name} would run around and get tired out. But {name} stayed in bed all day, with Lumi the fox curled up on the blanket. How boring! And how clever. When {name} rests, {name}’s body can use its energy to fight us.',
  'Dear Dot, now there’s a flood. First came a big glass of water. Then came another. Then came chicken soup, nice and warm. Drinks help a sick body, and they make the sticky goo thin and runny. My bed floated away. I waved to it.',
  'Dear Dot, it’s Saturday, and my friends Bip and Bop have had enough. “We’ll find a new nose,” they said. When {name} wiped that runny nose, they hopped onto {name}’s fingers. From there they’ll ride to the doorknob, and from the doorknob to the next person. It’s a good plan!',
  'Dear Dot, it was not a good plan. {name} went straight to the sink. Water on! Then came SOAP. {name} rubbed the front, the back, between the fingers and under the nails, for as long as it takes to sing a song. That’s twenty whole seconds. We germs hate that song.',
  'Dear Dot, you can’t hold on when there’s soap. It’s too slippery! Bip and Bop slid off, the bubbles carried them away, and the water washed them down the drain. “Wheeeee!” they said. Then {name} dried both hands on a clean towel. The doorknob never saw a single germ.',
  'Dear Dot, on Sunday, I saw a poster with my face on it. It said, “Have you seen this germ?” {name}’s body has learned what I look like! It makes tiny helpers called antibodies, and they stick to me, so the guards can find me fast. I tried a mustache. It didn’t work.',
  'Dear Dot, it’s Monday again. {name} woke up and said, “I’m hungry!” {name} ate two pieces of toast and laughed at Lumi, who had jam on one ear. Most colds are over in about a week, and this one nearly is. It’s very quiet in here now. The party is just me.',
  'Dear Dot, I’m writing this inside a tissue. One last sneeze, and here I am, on my way to the trash. Don’t come here on vacation! They rest, they drink, they wash, and the guards are excellent. P.S. for {name}: you were sick, and your body knew what to do. Well done, body! Your friend (sort of), Gus.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dear Cousin Dot, great news! I’m going on vacation. I know what you’ll say: “Gus, you’re a cold germ. Germs don’t take vacations.” But I need a change. I’ve packed my hat, my sweater and my smallest suitcase, and it’s very small, because so am I. Thousands of us could stand on the dot at the end of this sentence. Love, your cousin Gus.',
  'Dear Dot, the trip was fast. On Monday, a boy at school had a cold, and he felt a sneeze coming. He didn’t have time to cover it. AH-CHOO! Out I shot, in a spray of tiny drops, right across the classroom. What a view! I came down on a blue crayon in the art corner. Germs can wait on things like that for hours. So I sat on my suitcase and waited.',
  'Dear Dot, I’ve got a ride! The ride is called {name}. {name} chose the blue crayon to draw a whale, and I hopped onto a finger. Then {name} rubbed an itchy nose. That’s our front door, Dot, along with the mouth and the eyes. In I strolled. It wasn’t anybody’s fault, not the boy’s and not {name}’s. Nobody can dodge what nobody can see.',
  'Dear Dot, this nose is a five-star hotel. It’s warm, it’s dark, and the walls are lovely and damp. I’m the kind of germ called a virus, and we do just one thing: we get inside a body and make copies of ourselves. By Tuesday night, there were hundreds of me. Hundreds! We’re having a dance. Everybody knows my moves.',
  'Dear Dot, I’d like to complain about the carpet. It’s Wednesday, and the floor is covered in sticky goo. It’s called mucus, though people say snot. A nose always has some, to trap dust and germs, but now {name}’s nose is making buckets of it. I’ve lost both shoes. Also, the walls are starting to tickle. Dot, why would the walls tickle?',
  'AH-CHOO! Dear Dot, now I know why. A sneeze is how a nose throws out its guests. Half the dance is gone! And they won’t be landing on any crayons, because {name} caught the whole thing. A tissue will do it, if it goes in the trash afterward. So will the inside of an elbow. Bare hands are no good, because hands go on to touch everything else.',
  'Dear Dot, it’s Thursday, and somebody has turned up the heat. That’s called a fever. {name}’s body is warming up because it’s busy fighting us. {name} felt hot and achy, and didn’t keep it a secret, but told a grown-up. The grown-up put a cool hand on {name}’s forehead and knew what to do next. I’ve taken off my sweater. I’m still too hot.',
  'Dear Dot, nobody told me about the guards! They’re called white blood cells. They travel around in {name}’s blood, thousands and thousands of them, looking for anybody who doesn’t belong. When one finds a germ, it wraps itself around it like a pillow and gobbles it up. I said I was only a visitor. The guard was very polite. Then it ate my suitcase.',
  'Dear Dot, on Friday, I was hoping for a busy day. If {name} had run around and stayed up late, the guards would have had less help. But no. {name} lay in bed, listened to a story and slept, and then slept some more, with Lumi the fox curled up like a warm, orange pillow. Resting looks like doing nothing. Believe me, it isn’t. {name}’s body has never worked so hard.',
  'Dear Dot, please send a boat. There’s been a flood! First came a glass of water, then another one, then a bowl of warm chicken soup. A body with a cold needs plenty to drink. It also makes the goo thin and runny, so it’s easier to blow out. My bed has floated past me twice. The soup did smell nice, I’ll admit.',
  'Dear Dot, it’s Saturday, and my friends Bip and Bop are moving out. “There must be a better nose than this one,” they said. When {name} wiped that runny nose, they jumped onto {name}’s fingers with their bags. Here’s their plan: fingers to doorknob, doorknob to somebody else’s hand, hand to nose. That’s how most of us get around. I waved them off.',
  'Dear Dot, the plan met a sink. {name} turned on the water, got both hands wet and reached for the SOAP. Then came the rubbing: palms, backs, between the fingers and even under the nails. And {name} kept on going for twenty seconds, as long as it takes to sing “Happy Birthday” twice. Bip and Bop said it was the longest song of their lives.',
  'Dear Dot, here’s the trouble with soap. You can’t hold on! Rubbing makes a slippery foam, and the foam lifts germs and dirt right off the skin. Bip and Bop lost their grip, sailed off on a bubble and went swirling down the drain. I could hear them shouting “Wheeeee!” Then {name} dried off with a clean towel. The doorknob is still waiting for them.',
  'Dear Dot, on Sunday, I saw my own face on a poster. “HAVE YOU SEEN THIS GERM?” it said. {name}’s body has worked out exactly what I look like. Now it’s making tiny helpers called antibodies. They fit me like a key fits a lock, and they stick to me until the guards arrive. I put on a fake mustache. They knew it was me.',
  'Dear Dot, it’s Monday again. Most colds last about a week, and this one is nearly done. This morning, {name} sat up and said, “I’m hungry!” I heard two pieces of toast go by. I heard laughing, because Lumi had jam on one ear. The heat is off, the goo is drying up, and nobody comes to my dances now. There’s nobody left but me.',
  'Dear Dot, I’m writing from the inside of a tissue. One last sneeze, and that was the end of my stay. Tell the others not to book this place! They sleep, they drink, they wash with soap, and the guards never forget a face. P.S. for {name}: being sick is no fun, but look what you did. Your body beat hundreds of me! From your not-so-good friend, Gus.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dear Cousin Dot, great news! I’m going on vacation. I know exactly what you’ll say: “Gus, you’re a cold germ. Germs don’t take vacations.” Well, this one does. I’ve packed my hat, my good sweater and my smallest suitcase. It has to be small, because so am I. Thousands of us could stand on the dot at the end of this sentence and still have room for a band. I’ll write to you every day. Love, your cousin Gus.',
  'Dear Dot, what a journey! On Monday, a boy at school had a cold, and a sneeze sneaked up on him before he could cover it. AH-CHOO! Out I shot in a spray of tiny drops, faster than a bicycle, right over the heads of the whole class. I came down on a blue crayon in the art corner. We can wait on things like that for hours, you know, on toys and tables and doorknobs. So I sat on my suitcase and admired the glue.',
  'Dear Dot, I’ve got a ride! The ride is called {name}. {name} chose the blue crayon to draw a whale, and I hopped aboard a finger. Then {name} rubbed an itchy nose. That’s our front door, Dot. The eyes and the mouth are the side doors. In I strolled, and nobody noticed. It wasn’t anybody’s fault, not the boy’s and not {name}’s. Nobody can dodge something that’s too small to see.',
  'Dear Dot, this nose is a five-star hotel. It’s warm, it’s dark, and the walls are beautifully damp. Now, you and I are the kind of germ called a virus, and a virus has only one talent. We slip inside a body’s cells, which are the tiny blocks that it’s built from, and use them to make copies of ourselves. By Tuesday night, there were hundreds of me. We held a dance. It went very well, since everybody already knew my moves.',
  'Dear Dot, I wish to complain about the carpet. It’s Wednesday, and the floor is covered with sticky goo. The proper name is mucus, although I’ve heard it called snot. A nose always keeps some around, to trap dust and germs before they get any farther. But now that {name}’s body knows we’re here, it’s making buckets of the stuff! I’ve lost both of my shoes. And the walls have begun to tickle. Dot, why would walls tickle?',
  'AH-CHOO! Dear Dot, I’ve found out why. A sneeze is how a nose throws out its guests, and it isn’t gentle. Half of the dance is gone! And they won’t be landing on any crayons, because {name} caught the lot. A tissue does the job, as long as it goes straight into the trash. So does the inside of an elbow. Bare hands are what we germs hope for, because hands go on to touch everything and everybody. No luck this time.',
  'Dear Dot, it’s Thursday, and somebody has turned up the heat. It’s called a fever, and it’s a sign that {name}’s body is fighting us. {name} felt hot and achy and a bit sorry for the whole world. But {name} didn’t keep it a secret. {name} told a grown-up, and a grown-up is the one who knows what a sick person needs, and when it’s time to call the doctor. I’ve taken off my good sweater, and I’m fanning myself with a postcard. This one, in fact.',
  'Dear Dot, nobody told me that this hotel has guards! They’re called white blood cells, and they travel around in {name}’s blood day and night, looking for anybody who doesn’t belong. When one of them finds a germ, it doesn’t shout. It just wraps itself around you like a big, soft pillow, and gulp, that’s that. I explained that I was only visiting. The guard listened very politely. Then it ate my suitcase.',
  'Dear Dot, I had high hopes for Friday. If {name} had raced around all day and stayed up late, that body would have had less strength left for us. But no! {name} lay in bed, listened to a story, slept, woke up, and slept some more, with Lumi the fox curled up like a warm, orange pillow. From the outside, resting looks like doing nothing. From in here, I can tell you that it’s the busiest I’ve ever seen the place.',
  'Dear Dot, please send a boat. There’s been a flood! First came a glass of water, and then another, and then an entire bowl of warm chicken soup, noodles and all. It turns out that a body with a cold needs plenty to drink. It also turns our lovely thick goo thin and runny, which makes it easier to blow out, along with anybody who’s stuck in it. My bed has floated past me twice. I must admit that the soup smelled wonderful.',
  'Dear Dot, it’s Saturday, and my friends Bip and Bop are moving out. “There must be a better nose than this one,” they said. So when {name} wiped that runny nose, they jumped onto {name}’s fingers with all their bags. The plan was simple: from the fingers to the doorknob, from the doorknob to somebody else’s hand, and from that hand to a brand-new nose. It’s how our family has always traveled. I waved until they were out of sight.',
  'Dear Dot, the plan went wrong at the sink. {name} got both hands wet, turned off the water and reached for the SOAP. Then came the rubbing: the palms, the backs, between the fingers and under the nails, where Bip was hiding. It went on for twenty whole seconds, as long as it takes to sing “Happy Birthday” twice. Bop says he has never been so tired of a birthday, and it wasn’t even his.',
  'Dear Dot, let me explain the trouble with soap. You can’t hold on! When you rub it, it turns into slippery foam, and the foam lifts dirt and germs right off the skin. A quick splash of water would have left plenty of us behind. But soap and twenty seconds? Bip and Bop lost their grip, sailed off on a bubble and went swirling down the drain, shouting “Wheeeee!” {name} dried both hands on a clean towel. The doorknob is still waiting.',
  'Dear Dot, on Sunday, I turned a corner and saw my own face on a poster. “HAVE YOU SEEN THIS GERM?” it said. {name}’s body has worked out exactly what I look like, and it’s making tiny helpers called antibodies. They fit onto me the way a key fits a lock, and they hang on until the guards arrive. I tried a fake mustache. I tried two. And here’s the worst part: some of those helpers stay for a long time, in case I ever come back.',
  'Dear Dot, it’s Monday again. Most colds are over in about a week, though a cough can hang around for longer, and this one is packing up. This morning, {name} sat up in bed and announced, “I’m hungry!” I heard two pieces of toast go by. Then I heard laughing, because Lumi had jam on one ear and hadn’t noticed. The heat is off. The carpet is drying. I gave a dance last night, and I was the only one who came.',
  'Dear Dot, I’m writing to you from the inside of a tissue. One last sneeze, and that was the end of my stay. Tell the family not to book this place! The guests are made to leave, the staff never forget a face, and they’re always, always washing. P.S. for {name}: I know that being sick is no fun at all. But you rested, you drank your water, you asked for help, and your body beat hundreds of me. I’m almost proud of you. Your not-very-good friend, Gus.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dear Cousin Dot, great news! I’m going on vacation. I know exactly what you’ll say: “Gus, you’re a cold germ. Germs don’t take vacations.” Well, this one does. I’ve packed my hat, my good sweater and my smallest suitcase. It has to be small, because so am I. Thousands of us could stand on the dot at the end of this sentence and still have room for a band and a snack table. I’ll write to you every day, so that you can be jealous. Love, your cousin Gus.',
  'Dear Dot, what a journey! On Monday, a boy at school had a cold, and a sneeze sneaked up on him before he could cover it. AH-CHOO! Out I shot in a spray of tiny drops, faster than a bicycle, right over the heads of the entire class. Nobody even looked up. I came down on a blue crayon in the art corner. We can wait on things like that for hours, you know, on toys and tables and doorknobs, just as long as somebody touches them in the end. So I sat on my suitcase and admired the glue.',
  'Dear Dot, I’ve got a ride! The ride is called {name}. {name} chose the blue crayon to draw a whale, and I hopped aboard a finger. Then {name} rubbed an itchy nose, and that, Dot, is our front door. The eyes and the mouth are the side doors. In I strolled, and nobody noticed. People will tell you that a cold comes from cold weather, or from going out with wet hair. It doesn’t. It comes from me! And it wasn’t anybody’s fault, not the boy’s and not {name}’s. Nobody can dodge something that’s too small to see.',
  'Dear Dot, this nose is a five-star hotel. It’s warm, it’s dark, and the walls are beautifully damp. As you know, you and I are the kind of germ called a virus, and a virus has only one talent. We can’t build, cook or whistle. What we do is slip inside a body’s cells, the tiny living blocks that it’s built from, and use them to make copies of ourselves. By Tuesday night, there were hundreds of me. We held a dance, and it was a tremendous success, since everybody already knew my moves. It was hard to tell who was winning.',
  'Dear Dot, I wish to complain about the carpet. It’s Wednesday, and the floor is covered with sticky goo. The proper name is mucus, although I’ve heard it called snot. A nose always keeps a little around, to trap dust and germs before they can get any farther in. But now that {name}’s body knows we’re here, it’s making buckets of the stuff! I’ve lost both of my shoes. My neighbor has lost his trousers. And the walls have begun to tickle, which wasn’t mentioned in the brochure. Dot, why would walls tickle?',
  'AH-CHOO! Dear Dot, I’ve found out why. A sneeze is how a nose throws out its guests, and it isn’t gentle about it. Half of the dance is gone, including the band! And they won’t be landing on any crayons, because {name} caught the lot. A tissue does the job, as long as it goes straight into the trash. So does the inside of an elbow, since hardly anybody opens a door with that. Bare hands are what we germs hope for, because hands go on to touch everything and everybody. No such luck this time.',
  'Dear Dot, it’s Thursday, and somebody has turned up the heat. It’s called a fever. It isn’t the sickness itself. It’s a sign that {name}’s body has noticed us and is fighting back. {name} felt hot and achy and a bit sorry for the whole world, which is perfectly normal. But {name} didn’t keep it a secret. {name} told a grown-up, and a grown-up is the one who knows what a sick person needs, and when it’s time to call the doctor. I’ve taken off my good sweater, and I’m fanning myself with a postcard. This one, in fact. Sorry about the creases.',
  'Dear Dot, nobody told me that this hotel has guards! They’re called white blood cells, and they travel around in {name}’s blood day and night, looking for anybody who doesn’t belong. There are millions of them, and not one takes a lunch break. When a guard finds a germ, it doesn’t shout or chase. It just wraps itself around you like a big, soft pillow, and gulp, that’s that. I explained that I was only visiting. I showed it my hat. The guard listened very politely, all the way to the end. Then it ate my suitcase.',
  'Dear Dot, I had high hopes for Friday. If {name} had raced around all day and stayed up late, that body would have had less strength left over for us. I was rooting for a trampoline. But no! {name} lay in bed, listened to a story, slept, woke up, and slept some more, with Lumi the fox curled up like a warm, orange pillow. From the outside, resting looks exactly like doing nothing, and I expect it’s boring. From in here, I can tell you that it’s the busiest I’ve ever seen the place. The guards have never been in better shape.',
  'Dear Dot, please send a boat. There’s been a flood! First came a glass of water, and then another, and then an entire bowl of warm chicken soup, noodles and all. It turns out that a body with a cold needs plenty to drink. It also turns our lovely thick goo thin and runny, which makes it easier to blow out, along with anybody who happens to be stuck in it. My bed has floated past me twice, once with somebody else asleep in it. I must admit that the soup smelled wonderful. If I weren’t on the other side, I’d have asked for the recipe.',
  'Dear Dot, it’s Saturday, and my friends Bip and Bop are moving out. “There must be a better nose than this one,” they said, and I couldn’t really argue. So when {name} wiped that runny nose, they jumped onto {name}’s fingers with all their bags. The plan was simple: from the fingers to the doorknob, from the doorknob to somebody else’s hand, and from that hand to a brand-new nose. It’s how our family has traveled for thousands of years, and it nearly always works. I waved my hat until they were out of sight.',
  'Dear Dot, the plan went wrong at the sink. {name} got both hands wet, turned off the water and reached for the SOAP. I can hardly write the word. Then came the rubbing: the palms, the backs, between the fingers and under the nails, where Bip was hiding. And it didn’t stop after a second or two, the way we always hope it will. It went on for twenty whole seconds, as long as it takes to sing “Happy Birthday” twice from start to finish. Bop says he has never been so tired of a birthday, and it wasn’t even his.',
  'Dear Dot, let me explain the trouble with soap, in case you ever meet some. You can’t hold on! When you rub it, it turns into slippery foam, and the foam lifts dirt and germs right off the skin. A quick splash of water would have left plenty of us behind. But soap and twenty seconds? Hopeless. Bip and Bop lost their grip, sailed off on a bubble and went swirling down the drain, shouting “Wheeeee!” They always did look on the bright side. {name} dried both hands on a clean towel. The doorknob is still waiting, and so is everybody else’s nose.',
  'Dear Dot, on Sunday, I turned a corner and saw my own face on a poster. “HAVE YOU SEEN THIS GERM?” it said. It wasn’t even my good side. {name}’s body has worked out exactly what I look like, and it’s making tiny helpers called antibodies. They fit onto me the way a key fits a lock, and they hang on until the guards arrive. I tried a fake mustache. I tried two. And here’s the worst part: some of those helpers stay for a long time, in case I ever come back. Luckily for our family, there are more than two hundred kinds of cold virus, and they only have a poster of me.',
  'Dear Dot, it’s Monday again. Most colds are over in about a week, though a cough can hang around for longer, and this one is packing its bags. This morning, {name} sat up in bed and announced, “I’m hungry!” It’s the most terrible sentence a germ can hear. Two pieces of toast went by. Then I heard laughing, because Lumi had jam on one ear and hadn’t noticed. The heat is off. The carpet is drying. I gave a dance last night, and I was the only one who came. I danced anyway, but it isn’t the same.',
  'Dear Dot, I’m writing to you from the inside of a tissue. One last sneeze, and that was the end of my stay. Tell the family not to book this place! The guests are thrown out, the staff never forget a face, and somebody is always, always washing. One star. P.S. for {name}: I know that being sick is no fun at all, and that a week feels like a year. But you rested, you drank your water, you asked for help when you needed it, and your body beat hundreds and hundreds of me. I’m almost proud of you. Get well, and stay well. Your not-very-good friend, Gus.',
];

export default {
  id: 'gus-the-germ-goes-on-vacation',
  title: 'Gus the Germ Goes on Vacation',
  mood: 'daytime',
  genre: 'howWorldWorks',
  voice: 'letters',
  touches: ['tiny-world', 'big-little-moments'],
  blurb:
    'Gus the cold germ is on vacation in a lovely warm nose, and he writes home every day. But {name} rests, drinks soup and washes with soap, so it’s turning into the worst trip ever. A funny book for a sick day.',
  lesson:
    'True facts: what germs are, how a cold spreads and how the body fights it. Tips for a sick day: rest, drink, tell a grown-up how you feel, catch sneezes in a tissue or elbow, and wash with soap for 20 seconds. Being sick is nobody’s fault.',
  artStyle:
    'Vacation postcards made of modeling clay: soft, rounded clay figures with thumbprints, photographed like a tiny film set, each picture with a scalloped white postcard edge and a little stamp in the corner. Inside the nose everything is cozy coral, peach and rose, like a silly old seaside hotel; the child’s bedroom is calm sky blue and butter yellow. Gus is a small round lime-green clay germ with short bumpy knobs, a straw sun hat and a worried smile. The guards are big, soft, white pillow shapes with kind faces and tiny caps. Funny and cute, never gross or scary.',
  scenes: [
    'Gus, a tiny round green clay germ in a straw sun hat, closing a very small suitcase beside a giant pencil dot; a map with a big nose circled on it.',
    'A classroom seen from above: a boy sneezing, Gus flying through the air holding on to his hat, a blue crayon waiting below on the art table.',
    'The child at the art table with a drawing of a blue whale, rubbing an itchy nose with one finger; tiny Gus on the fingertip, waving, seen in a round magnifying circle.',
    'Inside the nose, drawn as a cozy coral-pink hotel ballroom: lots of Guses in the same hat dancing under a string of lights.',
    'The hotel floor covered with shiny, see-through goo; Gus with both shoes stuck in it, looking up at walls that wobble.',
    'A giant whoosh of wind carrying a crowd of Guses out through the round hotel doors toward a soft white cloud; Gus holding on to a curtain.',
    'The child on a sofa with pink cheeks and a blanket, a grown-up’s hand resting on the child’s forehead; a small circle shows Gus fanning himself with a postcard.',
    'Big soft white guards shaped like pillows with kind faces and tiny caps; one of them politely swallowing Gus’s suitcase, its corners showing in the round tummy.',
    'The child asleep in bed in a calm blue room with an open storybook, Lumi the fox curled up on the blanket; a small circle shows the guards hard at work.',
    'Gus floating past in an upside-down umbrella on a golden soup river with a few noodles; above, the child in bed holding a big bowl of soup and smiling a little.',
    'Bip and Bop, two small germs with bags, climbing onto the child’s fingertip; a shiny doorknob far away like a mountain; Gus waving his hat from the nose.',
    'The child at the bathroom sink rubbing two very soapy hands together and singing, with music notes in the air; Lumi watching from the bath mat.',
    'Close view of the sink: Bip and Bop riding a big rainbow bubble toward the drain with their arms up, cheering; the child’s clean hands in a yellow towel.',
    'A hotel corridor with a poster of Gus’s face; Gus wearing a fake mustache, two guards and a few small Y-shaped helpers looking right at him.',
    'The child sitting up in bed in morning sun, laughing, with toast on a tray; Lumi with a dab of red jam on one ear; Gus alone in a tiny empty ballroom.',
    'Gus sitting in a soft white tissue in a wastebasket, writing his last postcard; behind him the child, well again, and Lumi running outside into the sun.',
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
      ask: 'Uh-oh, a big sneeze is coming! What should {name} catch it with: a tissue, or an elbow?',
      options: [
        {
          icon: '🤧',
          label: 'A tissue',
          line: '{name} grabs a tissue just in time. Hold on to your hat, Gus!',
        },
        {
          icon: '💪',
          label: 'An elbow',
          line: '{name} sneezes into an elbow, just in time. Hold on to your hat, Gus!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Time to wash hands! What should {name} sing for twenty seconds: “Happy Birthday” twice, or the ABC song nice and slowly?',
      options: [
        {
          icon: '🎂',
          label: '“Happy Birthday” twice',
          line: '{name} sings “Happy Birthday” two times. That’s long enough to surprise every germ!',
        },
        {
          icon: '🔤',
          label: 'The ABC song',
          line: '{name} sings the ABC song, nice and slowly. That’s long enough to surprise every germ!',
        },
      ],
    },
  ],
} satisfies StarterStory;
