import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Corn for supper! Luna says no.',
  'Wobble, wobble! “It is NOT wobbly.”',
  'No apple. No laughing. Paw on!',
  'Brush, brush! Not that one!',
  '“Does it hurt?” “No. I’m sad.”',
  'Look! Grandma had a gap, too!',
  'A new tooth is under there!',
  '“Not goodbye,” says {name}. “Thank you!”',
  'A little bed for a little tooth.',
  'Do we pull it? No! We wait.',
  'Ha ha! OW-OOO! Plink!',
  'There it is! So small. So white.',
  'One tear. One smile. Look! New!',
  'Good night, tooth. Thank you.',
  'Ow-ooo… wheee! It whistles!',
  'Good night, old. Good night, new.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Luna the wolf pup is staying the night with {name} and Grandma. There is corn for supper. Luna loves corn! But tonight she only looks at it. “No, thank you,” says Luna. “I will just have soup.” {name} thinks that is very strange.',
  'Luna eats her soup. {name} sees something. One of Luna’s little teeth is going this way and that way. Wobble, wobble! “Luna,” says {name}, “your tooth is wobbly!” Luna puts her paw over her mouth. “It is NOT,” she says.',
  'After supper, Luna will not bite an apple. She will not play tug with the old sock. {name} tells her a funny joke. Luna wants to laugh. But she keeps her paw over her mouth. “Mmf,” she says. “Very funny.”',
  'Now it is time to brush teeth. {name} brushes and brushes. Luna brushes, too. She brushes all her teeth but one. She goes around that one very, very softly, as if it is asleep. “Good night,” she whispers to it. {name} hears her.',
  'They sit on the soft rug in the bedroom. The lamp is low. “Does it hurt?” asks {name}. “No,” says Luna. “Are you scared?” asks {name}. Luna looks down. “I had this tooth when I was a baby,” she says. “It is my friend. I don’t want to say goodbye.”',
  '{name} gets a big book of old photos. In one photo, there is a little girl with a big gap in her smile. “Who is that?” asks Luna. “That’s Grandma!” says {name}. “Her tooth came out. And look at the next one. She has a new tooth! It is big and strong.”',
  '“There is a new tooth under your old tooth,” says {name}. “It is growing. It pushes, and that makes the old tooth wobble. Your old tooth kept the place for it. Now the new one is nearly ready.” “It is under there right now?” says Luna. Her eyes are very big.',
  '“But I still have to say goodbye,” says Luna. “Let’s say thank you,” says {name}. “That is easier.” So Luna thinks. “Thank you, tooth, for my first corn,” she says. “Thank you for apples. Thank you for the time I bit a slipper.” It feels nice to say it.',
  '“When it comes out, it will need a bed,” says {name}. So they make one. They put in soft cotton. {name} finds a scrap of blue cloth for a blanket. It is the smallest bed in the world. Luna pats it. “It looks cozy,” she says.',
  '“What do we do now?” asks Luna. “Do we pull it?” “No,” says {name}. “We don’t do anything. It will come out when it’s ready. We can read a story.” So they get under the big blanket, and {name} picks the funniest book. It is about a pig who wears a wig.',
  'The pig’s wig falls into the soup! {name} laughs. Luna giggles. She puts up her paw, but she is laughing too much. She forgets all about her tooth. She puts back her head and laughs a big wolf laugh. “Ha ha ha, OW-OOOO!” And then… plink!',
  'Something small and white is on the blanket. It is Luna’s tooth! It did not hurt at all. Luna picks it up. It is as small as a grain of rice. She feels the gap with her tongue. “It’s windy in there,” says Luna.',
  'One tear runs down Luna’s nose. But she is smiling, too. “Am I sad or happy?” she asks. “You can be both,” says {name}, and holds her paw. Then {name} gets the little mirror. “Look in the gap!” There is a tiny white dot. It is the new tooth! “Hello,” says Luna.',
  'Luna puts her old tooth into its tiny bed. She pulls up the blue blanket. {name} puts the bed by the window, so the moon can see it. “Thank you, tooth,” says Luna. “Good night.” And it is not so hard to say, after all.',
  'Before bed, Luna does one little howl for the moon. “Ow-ooo… wheeee!” Luna stops. What was that? Her howl has a whistle in it! The air goes through the gap and makes a new sound. {name} laughs. “No other wolf can do that!” says {name}.',
  '{name} turns the lamp down low. Luna curls up at the end of the bed. “Good night, old tooth,” she says. “Good night, new tooth. Good night, {name}. Thank you.” The moon shines on the tiny bed by the window. And soon, everybody is asleep. Shhh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Luna the little wolf pup has come to {name}’s house to stay the night. Grandma has made corn on the cob. Luna loves corn on the cob. But tonight she looks at it, and pushes it away with one paw. “I’ll just have soup, please,” she says. {name} thinks that’s very strange.',
  'Luna sips her soup very carefully, on one side. Then {name} sees it. At the front of Luna’s mouth, one little white tooth is tipping this way and that way. “Luna! Your tooth’s wobbly!” Luna claps a paw over her mouth. “It’s not,” she says, through the paw. “It’s just resting.”',
  'After supper, there are a lot of things that Luna won’t do. She won’t have a slice of apple. She won’t play tug with the old sock. {name} tells her the joke about the cow on the moon, and Luna’s eyes laugh, but her paw stays right over her mouth. “Mmf,” says Luna. “Very funny.”',
  'It’s time to brush teeth. {name} brushes. Luna brushes, too. She brushes every tooth but one. When she gets to that one, she goes around it on tiptoe, the way you’d go around a sleeping cat. “Stay there,” she whispers to it. She doesn’t think anybody hears. But {name} does.',
  'In the bedroom, the lamp is low, and they sit together on the soft rug. “Does your tooth hurt?” asks {name}. Luna shakes her head. “Are you scared that it will?” Luna shakes it again. “It’s been with me my whole life,” she says. “It was there for my very first howl. If it comes out, I’ll have to say goodbye. And I’m no good at goodbye.”',
  '{name} runs to fetch the big book of family photos. In one, a small girl is grinning, and there’s a gap in her grin. “Who’s that?” asks Luna. “That’s Grandma, when she was six!” says {name}. “Now look at the next page.” There’s the same girl, one year bigger, with a big, new, strong tooth right where the gap was.',
  '“Here’s what’s really happening,” says {name}. “There’s a new tooth under there, and it’s growing. It pushes up, and that’s what makes the old one wobble. Your little tooth has been keeping the place warm. Now it’s time to let the new one have a turn.” Luna’s eyes go round. “There’s somebody under there? Right NOW?”',
  '“But it’s still goodbye,” says Luna. “When goodbye is too hard,” says {name}, “you can start with thank you.” So Luna shuts her eyes. “Thank you, tooth, for my first corn on the cob,” she says. “Thank you for my first howl. Thank you for the time we bit Grandma’s slipper.” And with every thank you, she sits up a bit taller.',
  '“When it does come out,” says {name}, “it’ll need somewhere nice to sleep.” So they make a bed for a tooth. It has a mattress of soft white cotton. It has a scrap of blue cloth for a blanket, with one silver star that Luna draws on it. It’s the smallest bed in the world. “It looks cozy,” says Luna.',
  '“Now what?” asks Luna. “Do we have to pull it?” “Nope,” says {name}. “It knows when it’s ready.” Luna lets out a long breath. So they climb under the big blanket with the funniest book on the shelf. It’s about a pig who wears a wig to the opera.',
  'On page nine, the pig’s wig falls into the soup. {name} snorts. Luna giggles. And this time she forgets all about her paw. She throws back her head and laughs the biggest laugh a wolf pup can laugh. “Ha ha ha ha, OW-OOOOO!” And then… plink!',
  'On the blanket lies something small and white. It’s Luna’s tooth. It didn’t hurt one bit. Luna picks it up on the tip of her paw. “It’s so little,” she whispers. “It felt as big as a mountain.” She puts her tongue in the place where it used to be. “It’s windy in there,” says Luna.',
  'One tear rolls down Luna’s nose and drops off the end. But she’s smiling as well. “Am I sad or am I happy?” she asks. “You can be both,” says {name}, and holds her paw. Then {name} fetches the little mirror. “Look. Right in the middle of the gap.” There’s a tiny white edge, just peeking out. “Hello,” she whispers.',
  'Luna lays her old tooth in its tiny bed and tucks the blue blanket up to its chin. {name} sets the bed on the windowsill, where the moon can look in on it. “Thank you, tooth,” says Luna. “Good night.” She waits for it to feel terrible. It feels soft instead. “That was a goodbye,” she tells {name}. “I did one.”',
  'Before bed, Luna howls one small howl for the moon. “Ow-ooooo… wheeeee!” Luna stops. “It was YOU!” says {name}. “It’s the gap! Your howl has a whistle in it!” Luna tries it again, softly, so she won’t wake Grandma. “Ow-oooo… wheeee.” It’s the best howl she’s ever had. And she’ll only have it till the new tooth grows.',
  '{name} turns the lamp down low, and Luna curls up at the end of the bed. “Good night, old tooth,” she says. “Good night, new tooth. Good night, {name}. Thank you.” The moon comes in at the window and shines on the smallest bed in the world. And there’s just one more sound, now and then, as Luna breathes in her sleep. Wheee, it goes. Wheee.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The first star is out, and Luna the little wolf pup has come to {name}’s house to stay the night. Grandma has made corn on the cob. Luna loves corn on the cob. She once ate four and asked if you could eat the sticks. But tonight she looks at it for a while, and then pushes it away with one paw. “I’ll just have soup, please,” she says. {name} thinks that’s very strange.',
  'Luna sips her soup very carefully, on one side. And that’s when {name} sees it. At the front of Luna’s mouth, one little white tooth is tipping this way and that way, like a tiny boat at sea. “Luna! Your tooth’s wobbly!” Luna claps a paw over her mouth. “It’s not,” she says, through the paw. “It’s just resting.”',
  'After supper, there are a lot of things that Luna won’t do. She won’t have a slice of apple. She won’t play tug with the old sock, and it’s her best sock. {name} tells her the joke about the cow on the moon, and Luna’s eyes laugh, and her tail laughs, but her paw stays right over her mouth. “Mmf,” says Luna. “Very funny.”',
  'It’s time to brush teeth. {name} brushes, up and down and round and round. Luna stands on the stool and brushes, too. She brushes every tooth but one. When she gets to that one, she goes around it on tiptoe, the way you’d go around a sleeping cat. “Stay there,” she whispers to it. She doesn’t think anybody hears. But {name} does.',
  'In the bedroom, the lamp is low, and they sit together on the soft rug. “Does your tooth hurt?” asks {name}. Luna shakes her head. “Are you scared that it will?” Luna shakes it again, but slower. “It’s been with me my whole life,” she says, so quietly that {name} leans in. “It was there for my very first howl. If it comes out, I’ll have to say goodbye. And I’m no good at goodbye.”',
  '{name} thinks for a minute, and then runs to fetch the big book of family photos. In one, a small girl is grinning, and there’s a gap in her grin as wide as a door. “Who’s that?” asks Luna. “That’s Grandma, when she was six!” says {name}. “Now look at the next page.” There’s the same girl, one year bigger, with a big, new, strong tooth right where the gap was.',
  '“Here’s what’s really happening,” says {name}. “There’s a new tooth under there, and it’s growing. It pushes up, a tiny bit every day, and that’s what makes the old one wobble. It’s been keeping the place warm, and now it’s time to let the new one have a turn.” Luna’s eyes go round. “There’s somebody under there? Right NOW?”',
  '“But it’s still goodbye,” says Luna. {name} thinks about that. “When goodbye is too hard,” says {name}, “you can start with thank you.” So Luna shuts her eyes. “Thank you, tooth, for my first corn on the cob,” she says. “Thank you for my first howl. Thank you for the time we bit Grandma’s slipper.” And with every thank you, she sits up a bit taller.',
  '“When it does come out,” says {name}, “it’ll need somewhere nice to sleep.” So they make a bed for a tooth. It has a mattress of soft white cotton. It has a scrap of blue cloth for a blanket, with one silver star that Luna draws on it. It’s the smallest bed in the world. Luna pats it flat with one claw. “It looks cozy,” she says. She sounds a bit surprised.',
  '“Now what?” asks Luna. “Do we have to pull it?” “Nope,” says {name}. “We don’t have to do anything. It knows when it’s ready.” Luna lets out a long breath, as if she’s been holding it since supper. So they climb under the big blanket with the funniest book on the shelf. It’s about a pig who wears a wig to the opera.',
  'On page nine, the pig’s wig falls into the soup, and somebody thinks it’s a noodle. {name} snorts. Luna giggles. Her paw starts to come up to her mouth, but the pig is wearing the noodles now, and it’s just too funny. Luna forgets. She throws back her head and laughs the biggest laugh a wolf pup can laugh. “Ha ha ha ha, OW-OOOOO!” And then… plink!',
  'On the blanket, in the lamplight, lies something small and white, like a crumb of the moon. It’s Luna’s tooth. It didn’t hurt one bit. Luna picks it up on the tip of her paw. “It’s so little,” she whispers. “It felt as big as a mountain.” She puts her tongue in the place where it used to be. She breathes in. She breathes out. “It’s windy in there,” says Luna.',
  'One tear rolls down Luna’s nose and drops off the end. But she’s smiling as well. “Am I sad or am I happy?” she asks. “You can be both,” says {name}, and holds her paw until the tear is dry. Then {name} fetches the little mirror. “Look. Right in the middle of the gap.” There’s a tiny white edge, just peeking out. “Hello,” whispers Luna, right up close. “It’s you.”',
  'Luna lays her old tooth in its tiny bed and tucks the blue blanket up to its chin, or where its chin would be. {name} sets the bed on the windowsill, where the moon can look in on it. “Thank you, tooth,” says Luna. “Good night.” She waits for it to feel terrible. It feels soft instead. “That was a goodbye,” she tells {name}. “I did one.”',
  'Every night, Luna howls one small howl for the moon. She opens her mouth. “Ow-ooooo… wheeeee!” Luna stops. She looks behind her. {name} looks under the bed. “It was YOU!” says {name}. “It’s the gap! Your howl has a whistle in it!” Luna tries it again, softly, so she won’t wake Grandma. “Ow-oooo… wheeee.” It’s the best howl she’s ever had. And she’ll only have it till the new tooth grows.',
  '{name} turns the lamp down low, and Luna curls up at the end of the bed with her nose on her tail. “Good night, old tooth,” she says. “Good night, new tooth. Good night, {name}. Thank you.” The moon comes in at the window and shines on the smallest bed in the world. The house goes quiet, one room at a time. And there’s just one more sound, now and then, as Luna breathes in her sleep. Wheee, it goes, very softly. Wheee.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The first star is out, and Luna the little wolf pup has come to {name}’s house to stay the night. Grandma has made corn on the cob. Luna loves corn on the cob. She once ate four and asked if you could eat the sticks. But tonight she looks at it for a while, and then pushes it away with one paw. “I’ll just have soup, please,” she says. “Are you feeling all right?” asks Grandma. “Soup is my favorite,” says Luna. {name} thinks that’s very strange.',
  'Luna sips her soup very carefully, on one side. And that’s when {name} sees it. At the front of Luna’s mouth, one little white tooth is tipping this way and that way, like a tiny boat at sea. “Luna! Your tooth’s wobbly!” Luna claps a paw over her mouth. “It’s not,” she says, through the paw. “It’s just resting.” “It’s moving,” says {name}. “It rests like that,” says Luna.',
  'After supper, there are a lot of things that Luna won’t do. She won’t have a slice of apple. She won’t play tug with the old sock, and it’s her best sock. {name} tells her the joke about the cow on the moon, and Luna’s eyes laugh, and her tail laughs, but her paw stays right over her mouth. “Mmf,” says Luna. “Very funny.” She even yawns with her mouth shut, and it makes her ears pop.',
  'It’s time to brush teeth. {name} brushes, up and down and round and round. Luna stands on the stool and brushes, too. She brushes every tooth but one. When she gets to that one, she goes around it on tiptoe, the way you’d go around a sleeping cat. “Stay there,” she whispers to it. “Please stay there.” She doesn’t think anybody hears. But {name} does. {name} doesn’t say so. Not yet.',
  'In the bedroom, the lamp is low, and they sit together on the soft rug. “Does your tooth hurt?” asks {name}. Luna shakes her head. “Are you scared that it will?” Luna shakes it again, but slower. “It’s been with me my whole life,” she says, so quietly that {name} leans in. “It was there for my very first howl. If it comes out, I’ll have to say goodbye. And I’m no good at goodbye.” Her paw comes down. The little tooth tips over, and tips back.',
  '{name} thinks for a minute, and then runs to fetch the big book of family photos. In one, a small girl is grinning, and there’s a gap in her grin as wide as a door. “Who’s that?” asks Luna. “That’s Grandma, when she was six!” says {name}. “Now look at the next page.” There’s the same girl, one year bigger, with a big, new, strong tooth right where the gap was. “She looks happy in both of them,” says Luna slowly.',
  '“Here’s what’s really happening,” says {name}. “There’s a new tooth under there, and it’s growing. It pushes up, a tiny bit every day, and that’s what makes the old one wobble. Your little tooth isn’t leaving you. It’s been keeping the place warm, and now it’s time to let the new one have a turn.” Luna’s eyes go round. “There’s somebody under there? Right NOW?” She touches the spot with the tip of her tongue. “Hello?” she says.',
  '“But it’s still goodbye,” says Luna. {name} thinks about that. “When goodbye is too hard,” says {name}, “you can start with thank you.” So Luna shuts her eyes. “Thank you, tooth, for my first corn on the cob,” she says. “Thank you for apples. Thank you for my first howl. Thank you for the time we bit Grandma’s slipper.” “So THAT’S what happened to it!” calls Grandma from the hall. And with every thank you, she sits up a bit taller.',
  '“When it does come out,” says {name}, “it’ll need somewhere nice to sleep.” So they make a bed for a tooth. It has a mattress of soft white cotton. It has a scrap of blue cloth for a blanket, with one silver star that Luna draws on it. It’s the smallest bed in the world. Luna pats it flat with one claw. “It looks cozy,” she says. She sounds a bit surprised. “Do teeth like pillows?” she asks. They give it a pillow, to be safe.',
  '“Now what?” asks Luna. “Do we have to pull it?” “Nope,” says {name}. “We don’t have to do anything. It knows when it’s ready.” Luna lets out a long breath, as if she’s been holding it since supper. So they climb under the big blanket with the funniest book on the shelf. It’s about a pig who wears a wig to the opera. “What’s an opera?” asks Luna. “Loud singing,” says {name}. “Oh, good,” says Luna.',
  'On page nine, the pig’s wig falls into the soup, and somebody thinks it’s a noodle. {name} snorts. Luna giggles. Her paw starts to come up to her mouth, but the pig is wearing the noodles now, and it’s just too funny. Luna forgets. She throws back her head and laughs the biggest laugh a wolf pup can laugh. “Ha ha ha ha, OW-OOOOO!” It fills up the whole room and rattles the lampshade. And then… plink!',
  'On the blanket, in the lamplight, lies something small and white, like a crumb of the moon. It’s Luna’s tooth. It didn’t hurt one bit. Luna picks it up on the tip of her paw. “It’s so little,” she whispers. “It felt as big as a mountain.” She puts her tongue in the place where it used to be. She breathes in. She breathes out. “It’s windy in there,” says Luna. {name} waits to see what kind of windy it is.',
  'One tear rolls down Luna’s nose and drops off the end. But she’s smiling as well. “Am I sad or am I happy?” she asks. “You can be both,” says {name}, and holds her paw until the tear is dry. Then {name} fetches the little mirror. “Look. Right in the middle of the gap.” There’s a tiny white edge, just peeking out. “Hello,” whispers Luna, right up close. “It’s you.” Her breath makes a small cloud on the glass, and she wipes it off so she can look again.',
  'Luna lays her old tooth in its tiny bed and tucks the blue blanket up to its chin, or where its chin would be. {name} sets the bed on the windowsill, where the moon can look in on it. “Thank you, tooth,” says Luna. “You did a very good job. Good night.” She waits for it to feel terrible. It feels soft instead. “That was a goodbye,” she tells {name}. “I did one.” “You did a really good one,” says {name}.',
  'Every night, Luna howls one small howl for the moon. She opens her mouth. “Ow-ooooo… wheeeee!” Luna stops. She looks behind her. {name} looks under the bed. “It was YOU!” says {name}. “It’s the gap! Your howl has a whistle in it!” Luna tries it again, softly, so she won’t wake Grandma. “Ow-oooo… wheeee.” It’s the best howl she’s ever had. And she’ll only have it till the new tooth grows. “Then I’d better use it a lot,” says Luna.',
  '{name} turns the lamp down low, and Luna curls up at the end of the bed with her nose on her tail. “Good night, old tooth,” she says. “Good night, new tooth. Good night, {name}. Thank you.” She yawns, a great big open yawn, with no paw in the way at all. The moon comes in at the window and shines on the smallest bed in the world. The house goes quiet, one room at a time. And there’s just one more sound, now and then, as Luna breathes in her sleep. Wheee, it goes, very softly. Wheee.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'The first star is out, and Luna the little wolf pup has come to {name}’s house to stay the night. Grandma has made corn on the cob. Luna loves corn on the cob. She once ate four and asked if you could eat the sticks. But tonight she looks at it for a while, and then pushes it away with one paw. “I’ll just have soup, please,” she says. “Are you feeling all right?” asks Grandma. “Soup is my favorite,” says Luna. {name} thinks that’s very strange. Soup has never been Luna’s favorite. She has called it “wet dinner.”',
  'Luna sips her soup very carefully, on one side. And that’s when {name} sees it. At the front of Luna’s mouth, one little white tooth is tipping this way and that way, like a tiny boat at sea. “Luna! Your tooth’s wobbly!” Luna claps a paw over her mouth. “It’s not,” she says, through the paw. “It’s just resting.” “It’s moving,” says {name}. “It rests like that,” says Luna. Grandma turns away to look for a spoon. It takes her a while to stop smiling.',
  'After supper, there are a lot of things that Luna won’t do. She won’t have a slice of apple. She won’t play tug with the old sock, and it’s her best sock. {name} tells her the joke about the cow on the moon, and Luna’s eyes laugh, and her tail laughs, but her paw stays right over her mouth. “Mmf,” says Luna. “Very funny.” She even yawns with her mouth shut, and it makes her ears pop. It’s hard work, not having a wobbly tooth.',
  'It’s time to brush teeth. {name} brushes, up and down and round and round. Luna stands on the stool and brushes, too. She brushes every tooth but one. When she gets to that one, she goes around it on tiptoe, the way you’d go around a sleeping cat. “Stay there,” she whispers to it. “Please stay there.” She doesn’t think anybody hears. But {name} does. {name} doesn’t say so. Not yet. Some whispers need a soft place to land, and a bathroom is all tiles.',
  'In the bedroom, the lamp is low, and they sit together on the soft rug. “Does your tooth hurt?” asks {name}. Luna shakes her head. “Are you scared that it will?” Luna shakes it again, but slower. “It’s been with me my whole life,” she says, so quietly that {name} leans in. “It was there for my very first howl. If it comes out, I’ll have to say goodbye. And I’m no good at goodbye.” Her paw comes down. The little tooth tips over, and tips back. {name} could say, “It’s only a tooth.” But it isn’t only a tooth, to Luna. So {name} doesn’t.',
  '{name} thinks for a minute, and then runs to fetch the big book of family photos. In one, a small girl is grinning, and there’s a gap in her grin as wide as a door. “Who’s that?” asks Luna. “That’s Grandma, when she was six!” says {name}. “Now look at the next page.” There’s the same girl, one year bigger, with a big, new, strong tooth right where the gap was. “She looks happy in both of them,” says Luna slowly. She turns the page back, and forward, and back. Gap. Tooth. Gap. Tooth.',
  '“Here’s what’s really happening,” says {name}. “There’s a new tooth under there, and it’s growing. It pushes up, a tiny bit every day, and that’s what makes the old one wobble. Your little tooth isn’t leaving you. It’s been keeping the place warm, and now it’s time to let the new one have a turn.” Luna’s eyes go round. “There’s somebody under there? Right NOW?” She touches the spot with the tip of her tongue. “Hello?” she says. (It’s true for wolf pups, too. They start with twenty-eight little teeth, and grow up to have forty-two big ones.)',
  '“But it’s still goodbye,” says Luna. {name} thinks about that. “When goodbye is too hard,” says {name}, “you can start with thank you.” So Luna shuts her eyes. “Thank you, tooth, for my first corn on the cob,” she says. “Thank you for apples. Thank you for my first howl. Thank you for the time we bit Grandma’s slipper.” “So THAT’S what happened to it!” calls Grandma from the hall. And with every thank you, she sits up a bit taller. It turns out there’s a lot to thank a small tooth for.',
  '“When it does come out,” says {name}, “it’ll need somewhere nice to sleep.” So they make a bed for a tooth. It has a mattress of soft white cotton. It has a scrap of blue cloth for a blanket, with one silver star that Luna draws on it. It’s the smallest bed in the world. Luna pats it flat with one claw. “It looks cozy,” she says. She sounds a bit surprised. “Do teeth like pillows?” she asks. They give it a pillow, to be safe. The pillow is a single feather, folded once.',
  '“Now what?” asks Luna. “Do we have to pull it?” “Nope,” says {name}. “We don’t have to do anything. It knows when it’s ready.” Luna lets out a long breath, as if she’s been holding it since supper. So they climb under the big blanket with the funniest book on the shelf. It’s about a pig who wears a wig to the opera. “What’s an opera?” asks Luna. “Loud singing,” says {name}. “Oh, good,” says Luna. Under the blanket it’s warm, and it smells of toothpaste and a little bit of wolf.',
  'On page nine, the pig’s wig falls into the soup, and somebody thinks it’s a noodle. {name} snorts. Luna giggles. Her paw starts to come up to her mouth, but the pig is wearing the noodles now, and it’s just too funny. Luna forgets. She throws back her head and laughs the biggest laugh a wolf pup can laugh. “Ha ha ha ha, OW-OOOOO!” It fills up the whole room and rattles the lampshade. And then… plink! It’s such a small sound that a grown-up would miss it.',
  'On the blanket, in the lamplight, lies something small and white, like a crumb of the moon. It’s Luna’s tooth. It didn’t hurt one bit. Luna picks it up on the tip of her paw. “It’s so little,” she whispers. “It felt as big as a mountain.” She puts her tongue in the place where it used to be. She breathes in. She breathes out. “It’s windy in there,” says Luna. {name} waits to see what kind of windy it is. Luna isn’t sure yet. She breathes in and out a few more times.',
  'One tear rolls down Luna’s nose and drops off the end. But she’s smiling as well. “Am I sad or am I happy?” she asks. “You can be both,” says {name}, and holds her paw until the tear is dry. Then {name} fetches the little mirror. “Look. Right in the middle of the gap.” There’s a tiny white edge, just peeking out. “Hello,” whispers Luna, right up close. “It’s you.” Her breath makes a small cloud on the glass, and she wipes it off so she can look again. “I’ve heard so much about you,” she adds, because Luna has nice manners.',
  'Luna lays her old tooth in its tiny bed and tucks the blue blanket up to its chin, or where its chin would be. {name} sets the bed on the windowsill, where the moon can look in on it. “Thank you, tooth,” says Luna. “You did a very good job. Good night.” She waits for it to feel terrible. It feels soft instead. “That was a goodbye,” she tells {name}. “I did one.” “You did a really good one,” says {name}. Outside, one star blinks, the way you might if you had something in your eye.',
  'Every night, Luna howls one small howl for the moon. She opens her mouth. “Ow-ooooo… wheeeee!” Luna stops. She looks behind her. {name} looks under the bed. “It was YOU!” says {name}. “It’s the gap! Your howl has a whistle in it!” Luna tries it again, softly, so she won’t wake Grandma. “Ow-oooo… wheeee.” It’s the best howl she’s ever had. And she’ll only have it till the new tooth grows. “Then I’d better use it a lot,” says Luna. Far away in the hills, somebody whistles back. It might only be the wind.',
  '{name} turns the lamp down low, and Luna curls up at the end of the bed with her nose on her tail. “Good night, old tooth,” she says. “Good night, new tooth. Good night, {name}. Thank you.” She yawns, a great big open yawn, with no paw in the way at all. The moon comes in at the window and shines on the smallest bed in the world. The house goes quiet, one room at a time. The stairs stop creaking. The stars settle down. And there’s just one more sound, now and then, as Luna breathes in her sleep. Wheee, it goes, very softly. Wheee.',
];

export default {
  id: 'lunas-tooth-is-not-wobbly',
  title: 'Luna’s Tooth Is Not Wobbly',
  mood: 'bedtime',
  genre: 'feelings',
  voice: 'tender-lyrical',
  touches: ['big-little-moments', 'feelings-strategy'],
  blurb:
    'Luna the wolf pup won’t touch her corn, won’t laugh, and won’t take her paw off her mouth. Then {name} finds out that she isn’t afraid it will hurt. She just doesn’t want to say goodbye to her first little tooth.',
  lesson:
    'When a goodbye feels too hard, start with thank you. You can be sad and happy at the same time.',
  artStyle:
    'Layered cut-paper art lit softly from behind, like a paper lantern or a little shadow theater: many thin sheets of paper in deep blue, violet, plum and warm amber, with real soft shadows between them, tiny cut-out stars and patterned blankets, and golden lamplight glowing through the edges. Quiet, warm and dim, for bedtime, with very little bright blue. Luna is a small lavender-gray wolf pup with a cream face and chest, big violet eyes, a fluffy cream-tipped tail and a gold star on her forehead. The child is in moon-pattern pajamas from page 4 on. Grandma has silver hair in a bun, round cheeks and a plum shawl. The wobbly tooth is one small white tooth at the front of Luna’s mouth. The tooth’s bed is always drawn as a heap of white cotton and a scrap of blue cloth with one silver star draped down over its sides, so we never see what the bed is made from. Feelings are gentle but clear: worried eyes, one tear, a real openmouthed laugh.',
  scenes: [
    'Supper in a warm kitchen, the first star in the window. Grandma sets down a dish of golden corn on the cob. Luna, at the table, looks at the corn with longing and worry, one paw pushing it away. The child looks at her, puzzled.',
    'Close up at the table. Luna, a soup bowl in front of her, claps a paw to her mouth, eyes wide, caught; one tiny tilted tooth just shows beside her paw. The child points, excited and surprised. Grandma hides a smile behind her hand.',
    'The living room rug. The child, in the middle of a joke, arms wide, is laughing. Luna’s eyes are squeezed up with laughter, but her paw is tight over her mouth. An old striped sock and an apple slice lie untouched beside her.',
    'The bathroom, both on stools at the mirror. Luna brushes very, very gently around one tooth, whispering to it, with a tender, anxious face. In the mirror, the child, toothbrush in mouth, has heard and looks at her thoughtfully.',
    'The bedroom rug in a small pool of lamplight. Luna, paw lowered at last, looks down, sad and honest, the little tooth tilting. The child sits close, leaning in, listening with a soft and serious face.',
    'The child and Luna lie on their tummies on the rug with a big open photo album. In one photo a small girl grins with a wide gap in her teeth; in the next, the same girl has a big new tooth. Luna looks from one to the other, wondering; the child points, eager.',
    'Luna in front of us, eyes round with amazement, touching her tooth with the tip of her tongue. Beside her, like a little cut-paper picture, a small tooth with a bigger new tooth growing up just beneath it. The child explains, hands cupped one under the other.',
    'Luna sits with her eyes shut and a small smile, saying her thank yous. Around her, like paper cut-outs on threads, float the things she remembers: a cob of corn, an apple, a howling baby wolf, a chewed slipper. The child watches her, warm and proud.',
    'The child and Luna, heads together, make the smallest bed in the world: white cotton, a scrap of blue cloth with a silver star draped over the sides. Luna pats it with one claw, careful and a bit surprised to like it.',
    'The two of them under one big patchwork blanket, propped on pillows, sharing a picture book with a pig in a curly wig on its cover. Luna has just let out a big breath; her shoulders are down, her face at ease for the first time tonight.',
    'Luna with her head thrown back in an enormous, joyful howl of laughter, mouth wide open, eyes shut, no paw in the way. The child, helpless with laughter, clutches the book. One tiny white tooth flies through the lamplight.',
    'The blanket in golden lamplight, one tiny white tooth resting on the tip of Luna’s paw. She looks at it with wonder, mouth a little open, showing a small gap. The child, close beside her, holds still and waits, watching her face.',
    'Luna looks into a small round hand mirror that the child holds. One tear runs down her nose, and she is smiling. In the mirror, in the gap, there is a tiny white edge of new tooth. The child holds her paw with the other hand.',
    'The windowsill in moonlight. Luna tucks the tooth into its tiny bed, under the blue cloth with the silver star. Her face is tender and calm, no longer afraid. The child, elbows on the sill, looks on. A big soft moon outside.',
    'The window, with a patch of moonlight on the bare floor. Luna, nose up, in the middle of a howl, with a curl of cut-paper air whistling through her gap; her eyes are wide with delight and surprise. The child, half way to looking under the bed, turns around, laughing.',
    'The dark, quiet bedroom, lamp very low. The child asleep in bed with a peaceful face; Luna curled at the foot, nose on her tail, asleep and smiling with a small gap. On the windowsill, the moon shines on the smallest bed in the world.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: '{name}, what will you use to make the tooth’s bed: half a walnut shell or a tiny gift box?',
      options: [
        {
          icon: '🌰',
          label: 'Half a walnut shell',
          line: '{name} finds half a walnut shell. It is just the right size.',
        },
        {
          icon: '🎁',
          label: 'A tiny gift box',
          line: '{name} finds a tiny gift box. It is just the right size.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: '{name}, where will you and Luna sit to look at the moon: on the soft rug or on a big pillow?',
      options: [
        {
          icon: '🟣',
          label: 'On the soft rug',
          line: '{name} and Luna sit on the soft rug and look up at the moon.',
        },
        {
          icon: '🛏️',
          label: 'On a big pillow',
          line: '{name} and Luna sit on a big pillow and look up at the moon.',
        },
      ],
    },
  ],
} satisfies StarterStory;
