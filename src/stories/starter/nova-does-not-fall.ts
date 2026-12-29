import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Nova is a cool, cool cat.',
  'Skates on! One, two, three, four.',
  'Whoosh! FLUMP! “That was a trick.”',
  'FLUMP! Now she is upside down.',
  'Slide… FLUMP! Tail up in the snow.',
  'Nova sits. Wet cat. Sad cat.',
  '“Was it a trick?” “…No.”',
  '“I fall, too!” says {name}.',
  'Down soft. Roll. Paw, paw, UP!',
  'Tiny steps. Like a penguin!',
  'Step, step… glide! “I did it!”',
  'Night! Lanterns! Nova can skate!',
  'Uh-oh. Wobble, wobble… FLUMP!',
  '“I fell,” says Nova. Up she gets!',
  'Plop! Duckling falls. Nova helps.',
  '“I got up!” Good night, Nova.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Nova is a very cool cat. She can walk on a thin fence. She can jump off a roof. She always lands on her feet. Today she is going ice skating with {name}. Nova has never been skating before.',
  'At the pond, a green flag is up. That means the ice is thick and safe. {name} puts on two skates and a helmet. Nova puts on four little skates and a very small helmet. “Do you know how to skate?” asks {name}. “I have seen ice,” says Nova. “It was in a glass.”',
  'Nova steps onto the ice. One paw goes this way. One paw goes that way. All four paws go away from Nova! FLUMP! She lands flat on her tummy. Everybody looks. Nova lifts her chin. “That was a trick,” she says. “It is called the Pancake.”',
  'Nova gets up. She slides. She spins. FLUMP! Now she is on her back, with four skates up in the air. “That one is called the Upside-Down Table,” says Nova. Some little ducklings are watching. “Ooooh!” they say. They think it really is a trick!',
  'Next, Nova slides right into a pile of snow. FLUMP! Only her tail is sticking out. “That is called the Broom,” says a voice from inside the snow. “Again! Again!” shout the ducklings. But Nova is not smiling. {name} sees that.',
  'Nova sits down on the bench. “I am resting,” she says. Her fur is wet. Her whiskers droop. She watches the skaters go round and round, so smooth, like birds. She does not say anything at all. {name} stops skating and goes over to her.',
  '“Nova,” says {name}, very softly, “was the Pancake really a trick?” Nova looks at her paws. “No,” she says. “It was a fall. They were all falls.” Then she says, “But cats land on their feet! Everybody knows that. If I fall down, what kind of cat am I?”',
  '“You are a cat who is learning,” says {name}. “I fell down lots of times when I was learning. One time, I slid into the cocoa table! There were marshmallows in my boots.” Nova’s ears go up. “In your boots?” she says. “In both boots,” says {name}.',
  '“First, I will teach you how to fall,” says {name}. “I am good at that part,” says Nova. “No, how to fall SOFT,” says {name}. They try it in the deep snow. Bend your knees. Sit down soft. Roll over. Then paw, paw, UP! They do it again and again.',
  '“Now we go,” says {name}. “Take tiny steps, like a penguin. Hold your tail out. And don’t look at your feet. Look where you want to go!” “Cats do not walk like penguins,” says Nova. Then she walks just like a penguin.',
  'Nova looks up. Step. Step. Step. And then her skates begin to slide, all by themselves. Nova is gliding! It is only a very little glide. It is as long as a loaf of bread. “Did you see me?” shouts Nova. She forgets to be cool.',
  'When it gets dark, the Lantern Skate begins. Everybody holds a paper lantern and skates in a big ring. Red, gold and blue lights shine on the ice. And there is Nova, next to {name}! Her tail is out. Her eyes are up. She is gliding.',
  'Then Nova’s skate hits a little bump. Wobble. Wobble. Oh, no. FLUMP! She is flat on her tummy, in front of everybody. The music stops. It is very quiet. “It’s the Pancake!” say the ducklings. {name} looks at Nova. What will she say?',
  '“No,” says Nova. “That was not a trick. I fell down.” Nobody laughs. Then Nova sings, “Down soft, roll over, paw, paw, UP!” And up she gets! “THAT is the trick,” says Nova. “Getting up!” And everybody cheers and cheers.',
  'Then the littlest duckling falls down. Plop! His lip shakes. “That was a trick,” he says in a tiny voice. Nova skates over. She gets down low on the ice next to him. “I fall, too,” she says. “Do you want to see how to get up?” And Nova teaches him, just like {name} taught her.',
  'On the way home, Nova asks, “How many times did I fall?” “Fourteen,” says {name}. Nova thinks. “Then I got UP fourteen times,” she says. She hops onto the thin fence. She slips. FLUMP! Into the snow she goes. “Was that a trick?” asks {name}. “That was a fall,” says Nova. And they laugh all the way home.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Nova is the coolest cat in Lantern Town. She can walk along a fence as thin as a pencil. She can hop off a roof and land on all four feet, every single time. Today, for the very first time, she is going ice skating with {name}. “It will be easy,” says Nova.',
  'At Snowflake Pond, the green flag is up. The pond keeper tests the ice every morning, and green means it is thick and safe. {name} puts on two skates and a helmet. Nova puts on four little skates. “Do you know how to skate?” asks {name}. “I know about ice,” says Nova. “I once saw some in a glass.”',
  'Nova steps onto the ice. One paw goes left. One paw goes right. The back two go somewhere else to see what it’s like there. FLUMP! Nova is flat on her tummy, with a leg in every corner. Everybody turns to look. Nova lifts her chin off the ice. “That,” she says, “was a trick. It’s called the Pancake.”',
  'Nova gets up. She slides forward, then backward, then around, and none of it is her idea. FLUMP! Now she’s on her back with all four skates in the air. “The Upside-Down Table,” she says, to the sky. A row of little ducklings has stopped to watch. “Ooooh!” they say.',
  'Next, Nova slides all the way across the pond and into a pile of snow. FLUMP! There’s nothing left of her but a purple tail, standing straight up. “The Broom,” says a voice from inside the snow. “Again! Again!” shout the ducklings. But Nova isn’t smiling, and {name} is the only one who sees it.',
  'Nova goes and sits on the bench. “I’m resting,” she says. Her fur is wet and her whiskers droop. Out on the pond, the skaters go round and round, as smooth as birds. Nova watches them and says nothing. {name} glides over to the bench.',
  '“Nova,” says {name}, softly enough that the ducklings can’t hear, “was the Pancake really a trick?” Nova looks at her paws for a long time. “It was a fall,” she says at last. “They were all falls.” Her ears go flat. “But cats land on their feet. So if I fall down, what kind of cat am I?”',
  '“The kind who’s learning,” says {name}. “I fell over all the time when I was learning. Once I slid right into the cocoa stand. The pond keeper found me next to the table. There were marshmallows in my boots.” Nova’s ears come up a little. “In your boots?” “In both boots,” says {name}. And Nova nearly smiles.',
  '“First, I’ll teach you how to fall,” says {name}. “I believe I’ve got that part,” says Nova. “How to fall soft,” says {name}, “and how to get back up.” They practice in the deep snow, where it doesn’t hurt. Bend your knees. Sit down soft. Roll over. Then paw, paw, UP!',
  '“Next, how to go,” says {name}. “Take tiny steps, like a penguin. And don’t look at your feet. Look at the place you want to get to.” “Cats,” says Nova, “do not walk like penguins.” And she sets off across the ice, walking exactly like a penguin.',
  'Nova keeps her eyes up. Step. Step. Step. And then her skates start to slide, all four of them, all the same way. Nova is gliding! It’s about as long as a loaf of bread. “Did you SEE that?” yells Nova. “I went! I went, and I stayed up!” She has completely forgotten to be cool.',
  'When the sky gets dark, it’s time for the Lantern Skate. Everybody carries a paper lantern, and they all go round the pond in one big ring. The ice turns red and gold and blue. And there, next to {name}, is Nova, with her tail out and her eyes up and a little gold lantern of her own.',
  'Then Nova’s skate hits a bump. She wobbles left. She wobbles right. FLUMP! She’s flat on her tummy, in front of the whole town. The music stops. “It’s the Pancake!” cheer the ducklings. {name} looks at Nova. Nova opens her mouth.',
  '“No,” says Nova, loudly enough for everybody. “That wasn’t a trick. That was a fall.” Nobody laughs. Then she says the steps out loud. “Down soft, roll over, paw, paw, UP!” And there she is, on all four skates. “THAT’S the trick,” says Nova. The cheer is so loud that snow falls off the trees.',
  'A bit later, there’s a small plop. It’s the littlest duckling. “That was a trick,” he says, and his voice wobbles. Nova skates over and gets down low on the ice beside him. “I fall, too,” she says. “Shall I show you the best part?” And Nova teaches him how to get up, just the way {name} taught her.',
  'On the way home, Nova asks, “How many times did I fall today?” “Do you want the real number?” asks {name}. “Yes.” “Fourteen.” “Then I got UP fourteen times,” says Nova proudly, and she hops onto the fence. The fence is icy. FLUMP! {name} looks down at the hole in the snow. “Trick?” “Fall,” says the hole. And they laugh all the way home.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Nova is the coolest cat in Lantern Town. She can walk along a fence as thin as a pencil. She can hop off a roof and land on all four feet, every single time, without spilling her milk. Today, for the very first time, she is going ice skating with {name}. “It will be easy,” says Nova.',
  'At Snowflake Pond, the green flag is up. The pond keeper tests the ice every morning, and green means it is thick and safe. {name} laces up two skates and clicks on a helmet. Nova laces up four little skates and a helmet the size of an orange. “Have you skated before?” asks {name}. “I know all about ice,” says Nova. “I once saw some in a glass.”',
  'Nova steps onto the ice. One paw goes left. One paw goes right. The back two go off together to see what it’s like over there. FLUMP! Nova is flat on her tummy, with a leg in every corner. The whole pond turns to look. Slowly, Nova lifts her chin off the ice. “That,” she says, “was a trick. It’s called the Pancake.”',
  'Nova gets up. She slides forward, then backward, then around in a circle, and none of it is her idea. FLUMP! Now she’s flat on her back with all four skates in the air. “The Upside-Down Table,” she tells the sky. A row of little ducklings has stopped to watch. “Ooooh!” they say.',
  'Next, Nova slides all the way across the pond, past the bench, past the snowman, and into a pile of snow. FLUMP! There’s nothing left of her but a purple tail, standing straight up. “The Broom,” says a voice from inside the snow. “Again! Again! Do the Pancake!” shout the ducklings. Everybody is having a lovely time. Everybody but Nova. {name} is the only one who sees it.',
  'Nova goes and sits on the bench. “I’m resting,” she says. “Tricks are very tiring.” Her tummy is wet, her whiskers droop, and one of her laces has come undone. Out on the pond, the skaters go round and round, as smooth as birds. {name} glides over to the bench. Nova moves over.',
  '“Nova,” says {name}, softly enough that the ducklings can’t hear, “was the Pancake really a trick?” “It was a small fall,” says Nova. {name} waits. “A medium fall,” says Nova. {name} waits some more. “They were all falls,” says Nova, very quietly, and her ears go flat. “But cats land on their feet. So if I fall down, what kind of cat am I?”',
  '“The kind who’s learning,” says {name}. “I fell over all the time when I was learning. Once I couldn’t stop, and I slid right into the cocoa stand. The pond keeper found me next to the table with marshmallows in my boots.” Nova’s ears come up, one at a time. “In your boots?” “In both boots,” says {name}. Nova makes a small noise that is very nearly a laugh.',
  '“First, I’ll teach you how to fall,” says {name}. “I believe I’ve got that part,” says Nova. “How to fall soft,” says {name}, “and how to get back up again. That’s the bit nobody tells you.” They practice in the deep snow, where it doesn’t hurt. Bend your knees. Sit down soft. Roll over. Then paw, paw, UP!',
  '“Next, how to go,” says {name}. “Take tiny steps, like a penguin. Put your tail out, so you don’t tip. And don’t look down at your feet. Look at the place you want to get to.” “Cats,” says Nova firmly, “do not walk like penguins.” And she sets off across the ice, waddle, waddle, waddle, walking exactly like a penguin.',
  'Nova keeps her eyes up. Step. Step. Step. And then her skates start to slide, all four of them, and all in the same direction, which is new. Nova is gliding! It’s a very short glide, about as long as a loaf of bread. “Did you SEE that?” yells Nova. “I went! I went, and I stayed up!” She has completely forgotten to be cool.',
  'When the sky gets dark, it’s time for the Lantern Skate. Everybody carries a paper lantern, and they all go round the pond together in one big, slow, shining ring. The ice turns red and gold and blue. And there, next to {name}, is Nova, with her tail out and her eyes up and a little gold lantern of her own.',
  'Then Nova’s skate hits a bump. It’s a tiny bump, no bigger than a pea. She wobbles left. She wobbles right. FLUMP! She’s flat on her tummy, with a leg in every corner, in front of the whole town. The music stops. “It’s the Pancake!” cheer the ducklings. It would be so easy to say yes. Nova opens her mouth.',
  '“No,” says Nova, loudly enough for everybody. “That wasn’t a trick. That was a fall. I’m learning to skate.” Nobody laughs. A few people nod, because they do, too. Then Nova takes a breath and sings, “Down soft, roll over, paw, paw, UP!” And there she is, on all four skates. “THAT’S the trick,” says Nova. The cheer is so loud that snow falls off the trees.',
  'A bit later, there’s a very small plop. It’s the littlest duckling. He looks around to see who saw. “That was a trick,” he says, and his voice wobbles. Nova knows all about that. So she skates over and gets down low on the ice beside him, until they are nearly nose to beak. “I fall, too,” she says. “Shall I show you the best part?” And Nova teaches him the song, just the way {name} taught her.',
  'On the way home, Nova asks, “How many times did I fall today?” “Do you want the real number?” asks {name}. “Yes,” she says. “Fourteen.” “Then I got UP fourteen times,” says Nova proudly, and she hops onto the fence, as cool as ever. The fence is icy. FLUMP! {name} looks down at the cat-shaped hole in the snow. “Trick?” asks {name}. There’s a long pause. “Fall,” says the hole. And they laugh all the way home.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Nova is the coolest cat in Lantern Town. She can walk along a fence as thin as a pencil. She can hop off a roof and land on all four feet, every single time, without spilling her milk. Today, for the very first time, she is going ice skating with {name}. She isn’t nervous. She has mentioned that twice. “It will be easy,” says Nova.',
  'At Snowflake Pond, the green flag is up. The pond keeper tests the ice every morning, and green means it is thick and safe. {name} laces up two skates and clicks on a helmet. Nova laces up four little skates and a helmet the size of an orange. “Have you skated before?” asks {name}. “I know all about ice,” says Nova. “I once saw some in a glass.” “That’s not really the same,” says {name}. “It was a big glass,” says Nova.',
  'Nova steps onto the ice. One paw goes left. One paw goes right. The back two go off together to see what it’s like over there. FLUMP! Nova is flat on her tummy, with a leg in every corner. The whole pond turns to look. Slowly, Nova lifts her chin off the ice. “That,” she says, “was a trick. It’s called the Pancake.” {name} looks at Nova. Nova looks at a cloud.',
  'Nova gets up. She slides forward, then backward, then around in a circle, and none of it is her idea. FLUMP! Now she’s flat on her back with all four skates in the air. “The Upside-Down Table,” she tells the sky. A row of little ducklings has stopped to watch. “Ooooh!” they say. They think it’s all part of the show. The smallest one claps so hard that he sits down.',
  'Next, Nova slides all the way across the pond, past the bench, past the snowman, and into a pile of snow. FLUMP! There’s nothing left of her but a purple tail, standing straight up. “The Broom,” says a voice from inside the snow. “Again! Again! Do the Pancake!” shout the ducklings. Everybody is having a lovely time. Everybody but Nova. When she comes out, there is snow on her whiskers, and she isn’t smiling. {name} is the only one who sees it.',
  'Nova goes and sits on the bench. “I’m resting,” she says. “Tricks are very tiring.” Her tummy is wet, her whiskers droop, and one of her laces has come undone. Out on the pond, the skaters go round and round, as smooth as birds. Nova watches them, and for once she has nothing clever to say. {name} glides over to the bench. “May I sit here?” asks {name}, because Nova likes to be asked. Nova moves over.',
  '“Nova,” says {name}, softly enough that the ducklings can’t hear, “was the Pancake really a trick?” “It was a small fall,” says Nova. {name} waits. “A medium fall,” says Nova. {name} waits some more. “They were all falls,” says Nova, very quietly, and her ears go flat. “But cats land on their feet. Everybody knows that. It’s the main thing people know about us. So if I fall down, what kind of cat am I?”',
  '“The kind who’s learning,” says {name}. “I fell over all the time when I was learning. Once I couldn’t stop, and I slid right into the cocoa stand. The pond keeper found me next to the table with marshmallows in my boots.” Nova’s ears come up, one at a time. “In your boots?” “In both boots,” says {name}. “They squished when I walked.” Nova makes a small noise that is very nearly a laugh.',
  '“First, I’ll teach you how to fall,” says {name}. “I believe I’ve got that part,” says Nova. “How to fall soft,” says {name}, “and how to get back up again. That’s the bit nobody tells you.” They practice in the deep snow, where it doesn’t hurt. Bend your knees. Sit down soft. Roll over. Then paw, paw, UP! They make a song of it: “Down soft, roll over, paw, paw, UP!” By the tenth time, Nova is singing the loudest.',
  '“Next, how to go,” says {name}. “Take tiny steps, like a penguin. Put your tail out, so you don’t tip. And don’t look down at your feet. They’ll come along. Look at the place you want to get to.” “Cats,” says Nova firmly, “do not walk like penguins.” And she sets off across the ice, waddle, waddle, waddle, walking exactly like a penguin. “Very cool,” says {name}, and means it.',
  'Nova keeps her eyes up. Step. Step. Step. And then her skates start to slide, all four of them, and all in the same direction, which is new. Nova is gliding! It’s a very short glide, about as long as a loaf of bread. “Did you SEE that?” yells Nova. “I went! I went, and I stayed up!” She has completely forgotten to be cool. She falls over right after that. Paw, paw, UP! She goes again.',
  'When the sky gets dark, it’s time for the Lantern Skate. Everybody carries a paper lantern, and they all go round the pond together in one big, slow, shining ring. The ice turns red and gold and blue. And there, next to {name}, is Nova, with her tail out and her eyes up and a little gold lantern of her own. She’s gliding. It feels like walking on the thinnest fence in the world, only the fence is made of light.',
  'Then Nova’s skate hits a bump. It’s a tiny bump, no bigger than a pea. She wobbles left. She wobbles right. FLUMP! She’s flat on her tummy, with a leg in every corner, in front of the whole town. The music stops. “It’s the Pancake!” cheer the ducklings. “She did the Pancake!” It would be so easy to say yes. {name} doesn’t rush over, and doesn’t say a word. {name} just nods at Nova, a small nod, the kind that means “I’m here.” Nova opens her mouth.',
  '“No,” says Nova, loudly enough for everybody. “That wasn’t a trick. That was a fall. I’m learning to skate.” And she adds, “I fall over quite a lot.” Nobody laughs. A few people nod, because they do, too. Then Nova takes a breath and sings, “Down soft, roll over, paw, paw, UP!” And there she is, on all four skates. “THAT’S the trick,” says Nova. And she looks straight at {name}, who taught it to her. The cheer is so loud that snow falls off the trees.',
  'A bit later, there’s a very small plop. It’s the littlest duckling. He looks around to see who saw. “That was a trick,” he says, and his voice wobbles. Nova knows all about that. So she skates over and gets down low on the ice beside him, until they are nearly nose to beak. “I fall, too,” she says. “Shall I show you the best part?” And Nova teaches him the song, just the way {name} taught her. “Down soft, roll over, foot, foot, UP!” peeps the duckling.',
  'On the way home, Nova asks, “How many times did I fall today?” “Do you want the real number?” asks {name}. Nova thinks about it. “Yes,” she says. “Fourteen.” “Then I got UP fourteen times,” says Nova proudly, and she hops onto the fence, as cool as ever. The fence is icy. FLUMP! {name} looks down at the cat-shaped hole in the snow. “Trick?” asks {name}. There’s a long pause. “Fall,” says the hole. “Do you need a paw?” “Yes, please,” says the hole. And they laugh all the way home.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Nova is the coolest cat in Lantern Town. She can walk along a fence as thin as a pencil. She can hop off a roof and land on all four feet, every single time, without spilling her milk. Today, for the very first time, she is going ice skating with {name}. She isn’t nervous. She has mentioned that twice. “It will be easy,” says Nova. That makes three times, if you count the way her tail is twitching.',
  'At Snowflake Pond, the green flag is up. The pond keeper tests the ice every morning, and green means it is thick and safe. {name} laces up two skates and clicks on a helmet. Nova laces up four little skates and a helmet the size of an orange. “Have you skated before?” asks {name}. “I know all about ice,” says Nova. “I once saw some in a glass.” “That’s not really the same,” says {name}. “It was a big glass,” says Nova. And she steps toward the pond with her nose in the air.',
  'Nova steps onto the ice. One paw goes left. One paw goes right. The back two go off together to see what it’s like over there. FLUMP! Nova is flat on her tummy, with a leg in every corner. The whole pond turns to look. Slowly, Nova lifts her chin off the ice. “That,” she says, “was a trick. It’s called the Pancake.” {name} looks at Nova. Nova looks at a cloud. “It’s quite advanced,” she tells the cloud.',
  'Nova gets up. She slides forward, then backward, then around in a circle, and none of it is her idea. FLUMP! Now she’s flat on her back with all four skates in the air. “The Upside-Down Table,” she tells the sky. A row of little ducklings has stopped to watch. “Ooooh!” they say. They think it’s all part of the show. The smallest one claps so hard that he sits down. “Please hold your applause until the end,” says Nova. She does not seem to know when the end will be.',
  'Next, Nova slides all the way across the pond, past the bench, past the snowman, and into a pile of snow. FLUMP! There’s nothing left of her but a purple tail, standing straight up. “The Broom,” says a voice from inside the snow. “Again! Again! Do the Pancake!” shout the ducklings. Everybody is having a lovely time. Everybody but Nova. When she comes out, there is snow on her whiskers, and she isn’t smiling. {name} is the only one who sees it. It is easy to miss, when somebody is being very funny, that they aren’t having any fun.',
  'Nova goes and sits on the bench. “I’m resting,” she says. “Tricks are very tiring.” Her tummy is wet, her whiskers droop, and one of her laces has come undone. Out on the pond, the skaters go round and round, as smooth as birds. Nova watches them, and for once she has nothing clever to say. {name} glides over to the bench. “May I sit here?” asks {name}, because Nova likes to be asked. Nova moves over. She moves over exactly one person’s worth.',
  '“Nova,” says {name}, softly enough that the ducklings can’t hear, “was the Pancake really a trick?” “It was a small fall,” says Nova. {name} waits. “A medium fall,” says Nova. {name} waits some more. “They were all falls,” says Nova, very quietly, and her ears go flat. “But cats land on their feet. Everybody knows that. It’s the main thing people know about us. So if I fall down, what kind of cat am I?” {name} can tell that this isn’t a joke. It’s a real question.',
  '“The kind who’s learning,” says {name}. “I fell over all the time when I was learning. Once I couldn’t stop, and I slid right into the cocoa stand. The pond keeper found me next to the table with marshmallows in my boots.” Nova’s ears come up, one at a time. “In your boots?” “In both boots,” says {name}. “They squished when I walked.” Nova makes a small noise that is very nearly a laugh. “Did you say it was a trick?” she asks. “I said it was a snack,” says {name}.',
  '“First, I’ll teach you how to fall,” says {name}. “I believe I’ve got that part,” says Nova. “How to fall soft,” says {name}, “and how to get back up again. That’s the bit nobody tells you.” They practice in the deep snow, where it doesn’t hurt. Bend your knees. Sit down soft. Roll over. Then paw, paw, UP! They make a song of it: “Down soft, roll over, paw, paw, UP!” By the tenth time, Nova is singing the loudest. By the twelfth, there’s a row of Nova-shaped holes in the snow, and every one of them has footprints walking away from it.',
  '“Next, how to go,” says {name}. “Take tiny steps, like a penguin. Put your tail out, so you don’t tip. And don’t look down at your feet. They’ll come along. Look at the place you want to get to.” “Cats,” says Nova firmly, “do not walk like penguins.” And she sets off across the ice, waddle, waddle, waddle, walking exactly like a penguin. “Very cool,” says {name}, and means it. A real penguin on the far side of the pond nods to her politely.',
  'Nova keeps her eyes up. Step. Step. Step. And then her skates start to slide, all four of them, and all in the same direction, which is new. Nova is gliding! It’s a very short glide, about as long as a loaf of bread. “Did you SEE that?” yells Nova. “I went! I went, and I stayed up!” She has completely forgotten to be cool. She falls over right after that. Paw, paw, UP! She goes again. The next glide is two loaves long. The one after that is nearly a whole bakery.',
  'When the sky gets dark, it’s time for the Lantern Skate. Everybody carries a paper lantern, and they all go round the pond together in one big, slow, shining ring. The ice turns red and gold and blue. And there, next to {name}, is Nova, with her tail out and her eyes up and a little gold lantern of her own. She’s gliding. It feels like walking on the thinnest fence in the world, only the fence is made of light. “Don’t say anything,” she whispers. “I’m being a bird.”',
  'Then Nova’s skate hits a bump. It’s a tiny bump, no bigger than a pea. She wobbles left. She wobbles right. FLUMP! She’s flat on her tummy, with a leg in every corner, in front of the whole town. The music stops. “It’s the Pancake!” cheer the ducklings. “She did the Pancake!” It would be so easy to say yes. {name} doesn’t rush over, and doesn’t say a word. {name} just nods at Nova, a small nod, the kind that means “I’m here.” Nova opens her mouth. She closes it. She opens it again.',
  '“No,” says Nova, loudly enough for everybody. “That wasn’t a trick. That was a fall. I’m learning to skate.” And she adds, “I fall over quite a lot.” Nobody laughs. A few people nod, because they do, too. Then Nova takes a breath and sings, “Down soft, roll over, paw, paw, UP!” And there she is, on all four skates. “THAT’S the trick,” says Nova. And she looks straight at {name}, who taught it to her. The cheer is so loud that snow falls off the trees. Nova takes a bow. She does it very, very carefully.',
  'A bit later, there’s a very small plop. It’s the littlest duckling. He looks around to see who saw. “That was a trick,” he says, and his voice wobbles. Nova knows all about that. So she skates over and gets down low on the ice beside him, until they are nearly nose to beak. “I fall, too,” she says. “Shall I show you the best part?” And Nova teaches him the song, just the way {name} taught her. “Down soft, roll over, foot, foot, UP!” peeps the duckling. He has to do it four times before his bottom will come with him. Nobody minds. Nova claps every time.',
  'On the way home, Nova asks, “How many times did I fall today?” “Do you want the real number?” asks {name}. Nova thinks about it. “Yes,” she says. “Fourteen.” “Then I got UP fourteen times,” says Nova proudly, and she hops onto the fence, as cool as ever. The fence is icy. FLUMP! {name} looks down at the cat-shaped hole in the snow. “Trick?” asks {name}. There’s a long pause. “Fall,” says the hole. “Do you need a paw?” “Yes, please,” says the hole. And they laugh all the way home. That makes fifteen. And fifteen times up.',
];

export default {
  id: 'nova-does-not-fall',
  title: 'Nova Does Not Fall',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'cool-and-calm',
  touches: ['feelings-strategy', 'shout-along'],
  blurb:
    'Nova the cat always lands on her feet, so every time she tumbles on the ice, she says it was a trick. Only {name} sees that she isn’t having any fun, and teaches her the best trick of all: getting up.',
  lesson:
    'Everybody falls when they are learning. It’s brave to say so, and what counts is getting back up.',
  artStyle:
    'Everything looks like a fluffy handmade toy world: thick, soft plush and fuzzy wool, with fine fur you want to stroke, little stitched seams, button and bead details, and snow made of heaps of white cotton fluff. The pond is a sheet of pale blue satin with a soft shine. Winter light, first pale gold, then deep violet dusk with glowing paper lanterns. Nova is a fluffy violet-purple plush cat with a cream chest and muzzle, a cream stripe up her nose, tall ears with pink insides, big purple eyes and a long curly tail; she always wears a tiny mint-green helmet and four little silver skates. The child wears a helmet, a puffy coat and mittens on every page. Mrs. Penny is a kind, round grandmotherly lady in a long mustard coat. The ducklings are five yellow pom-pom ducklings in tiny scarves; the littlest has a blue scarf. Faces are big and clear: Nova’s proud chin, her droopy whiskers and her real, surprised joy must each look different.',
  scenes: [
    'Lantern Town in fresh snow. Nova walks along the top of a very thin fence, eyes half closed, chin high, extremely pleased with herself; the child walks beside the fence carrying a small bag of skates, looking up at Nova with a fond smile.',
    'A bench beside the pond, a green flag on a pole. The child, laced into two skates and a helmet, smiles kindly; Nova, in four tiny skates and a tiny helmet, looks away with her nose in the air, but her tail is puffed up with nerves. Mrs. Penny stands by the flag.',
    'Nova flat on her tummy on the ice with one leg pointing to each corner, like a purple rug. Her eyes are wide with shock while her mouth tries to look proud. Skaters behind her have turned to look, surprised, not laughing. The child looks concerned.',
    'Nova flat on her back, four skates straight up in the air like table legs, her face very serious and dignified. Five pom-pom ducklings at the edge of the ice with open beaks, amazed and delighted.',
    'A big heap of snow with only a purple tail sticking straight up out of it. The ducklings jump and cheer. The child, a little apart from them, isn’t cheering: eyebrows drawn together, looking at the tail, worried.',
    'Nova alone on the bench, wet fur in clumps, whiskers and ears drooping, one skate lace undone, staring sadly at the skaters gliding by, who are small and blurry behind. The child comes gliding toward her with a gentle face.',
    'Close up on the bench: Nova looks down at her paws, ears flat, eyes shiny, ashamed. The child sits beside her, leaning in to listen, with a soft and serious face, not smiling. The ducklings are far away.',
    'What the child remembers, shown as a soft puff of memory above the bench: the child sitting on the ice next to a wobbly cocoa table, marshmallows in both boots, looking astonished. Below, Nova looks at the child, her ears lifting and a smile just starting; the child is grinning at the memory.',
    'Deep, soft snow beside the pond. The child sits back in the snow, laughing, showing how; Nova is half way through rolling over, front paws pushing up, frowning with concentration. Several Nova-shaped dents in the snow behind them.',
    'Nova out on the ice in the middle of a tiny penguin waddle, tail held straight out, paws turned out, eyes looking far ahead, her face stern and determined. The child beside her does the same waddle with arms out, encouraging her. No lantern and no snowman in view.',
    'Nova glides for the first time, all four skates pointing the same way, mouth wide open in pure surprised joy, no trace of cool left. The child throws both arms up, thrilled for her. A thin curved line shows on the ice behind Nova.',
    'Dusk. A slow ring of skaters around the pond, each with a glowing paper lantern in red, gold or blue, light shining on the ice. In front, the child and Nova glide side by side; Nova holds a little gold lantern, her eyes up, her face peaceful and proud.',
    'Nova flat on her tummy again in the middle of the ring, one leg to each corner, her gold lantern beside her. Everybody has stopped, lanterns still, faces surprised. The ducklings cheer. Nova’s face is full of worry, mouth just opening; the child, close by, gives her a small calm nod.',
    'Nova up on all four skates, chest out, singing, her smile open and real. All around, the skaters cheer with their lanterns held high, and snow slides off a tree. The child is the happiest of all, both hands pressed together.',
    'The littlest duckling, in the blue scarf, sits on the ice with a wobbly lip and wet eyes. Nova bends down low right beside him, nearly nose to beak, her face kind, one paw helping him. The child watches from behind, proud.',
    'The snowy lane at night, lantern light, a thin icy fence, and below it a cat-shaped hole in deep snow with just two purple ear tips showing. The child bends over the hole, laughing hard, one mitten held out to help. Pawprints and boot prints lead back to the pond.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 10,
      ask: '{name}, what should Nova look at while she skates: the big red lantern or the tall snowman?',
      options: [
        {
          icon: '🏮',
          label: 'The big red lantern',
          line: 'Nova looks at the big red lantern, all the way across the ice.',
        },
        {
          icon: '⛄',
          label: 'The tall snowman',
          line: 'Nova looks at the tall snowman, all the way across the ice.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: '{name}, what should warm you and Nova up before you go home: hot cocoa or tomato soup?',
      options: [
        {
          icon: '☕',
          label: 'Hot cocoa',
          line: '{name} and Nova share a cup of hot cocoa. It warms them down to their toes.',
        },
        {
          icon: '🍅',
          label: 'Tomato soup',
          line: '{name} and Nova share a cup of tomato soup. It warms them down to their toes.',
        },
      ],
    },
  ],
} satisfies StarterStory;
