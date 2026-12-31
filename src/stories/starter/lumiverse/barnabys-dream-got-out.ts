import type { PageTexts, StarterStory } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Zzzz. What’s coming out of his ear?',
  'It’s a river! It’s SYRUP!',
  'Dancing pancakes! Hop, flop, hop!',
  'Beds can fly! Wheee!',
  '“Shh! Nobody wake him up!”',
  'He’s too hot. He’s frowning.',
  'Oh, no. It’s a BAD dream.',
  '“WAKE UP!” He can’t wake up!',
  'In {name} goes. In the EAR!',
  'Barnaby is so small here!',
  'It’s a giant... SPOON?',
  '“Hold my hand. Breathe in. Breathe out.”',
  '“STOP!” says Barnaby. And it stops.',
  '“I’m hungry,” says the Spoon.',
  '“Mmm!” says the Spoon. “YUM!”',
  'Out comes {name}. “Good morning!”',
  'One for me. One for you, Spoon.',
  'Sleep well, Barnaby. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here’s something true about the Lumiverse. Dreams are runny. Most of us keep them in. But Barnaby the bear sleeps SO well that his dreams get too full. And tonight, one of them starts to leak out of his ear.',
  '{name} hears a glug, glug, glug. It’s outside! There’s a river, right in the street, and there never was before. {name} puts one finger in. It’s maple syrup! “Barnaby’s dreaming,” says {name}. “And it’s REAL.”',
  'Next, Barnaby dreams about pancakes. Hop, flop, hop! Here they come, down the street, and they’re DANCING. Everybody comes out in their pajamas. One pancake bows to the baker. She’s never been asked to dance by a pancake.',
  'Then the beds begin to fly! They flap over the houses like big, sleepy geese. Pillows come down like snow. “This is the best night EVER,” says everybody. {name} flies three times around the clock tower.',
  '“Shhh!” says the mayor. She’s a goose with a gold sash. “Nobody wake the bear! If he wakes up, it all goes away.” So everybody tiptoes. They tuck him in. They hum to him. They all want more, and more, and more.',
  '{name} looks at Barnaby. Barnaby isn’t smiling now. He’s hot. He’s wriggling. “Mmf,” he says. “No. No.” And what’s coming out of his ear isn’t gold anymore. It’s purple, and it’s cold.',
  'The syrup goes gray. The beds bump down on the roofs. The pancakes all hold on to each other. It’s a bad dream! And something’s coming over the hill. BOOM. BOOM. Its shadow is bigger than the clock tower.',
  '“WAKE HIM UP!” shouts everybody. They shout, and they bang on pots. But Barnaby’s the best sleeper in the world, and he can’t wake up! He’s stuck in there, with the bad dream. “Then somebody has to go IN,” says {name}.',
  'They tie a long rope to {name}, made out of pajamas. {name} takes a lantern. “Barnaby?” says {name}. “I’m coming in.” And in goes {name}, through the ear. It’s warm, and it’s furry. And then it isn’t.',
  'It’s dark, and it’s windy. And there’s Barnaby. In his dream, he’s TINY! He’s as small as a kitten. He’s running and running, but he isn’t getting anywhere. “It’s going to get me!” he cries. BOOM. BOOM. BOOM.',
  'The clouds move, and there it is. It’s as tall as a mountain. It’s got big boots on, and a very cross face. It’s a SPOON! “It wants to eat me,” whispers Barnaby. “I’ve eaten so much honey. Now it’s my turn.”',
  '{name} doesn’t laugh. {name} holds Barnaby’s paw. “It IS big,” says {name}. “But this is YOUR dream. You made it. So you can change it.” “How?” says Barnaby. “First, we stop running,” says {name}. “Breathe in. Breathe out.”',
  'Barnaby stops running. He turns around. He’s so small, and it’s SO big. “STOP!” says Barnaby. The Spoon stops, with one boot in the air. “What do you WANT?” asks Barnaby. And nobody has ever asked the Spoon that before.',
  'The Spoon sits down, BUMP. “I’ve helped you eat honey all my life,” it says. “Every day. Mmm, you say. Yum. But I’ve never had any. Not one lick!” And a big silver tear rolls down. “Oh,” says Barnaby. “Oh, Spoon.”',
  'Now Barnaby knows how the dream should end. He shuts his eyes, and he thinks. And the dark turns gold! There’s a river, and it’s honey. “Here,” says Barnaby. The Spoon has a lick. “Mmm!” says the Spoon. “YUM! So THAT’S what it’s like!”',
  'The rope pulls, and out pops {name}! Barnaby opens one eye. Then he opens the other one. The river fades away, and the pancakes wave goodbye. POP! It’s morning. “I had the FUNNIEST dream,” says Barnaby. And everybody hugs him.',
  'At breakfast, Barnaby gets out his honey, and he gets out his spoon. It’s only a small one. He looks at it. Then he gets a little plate, and he puts down one drop of honey. “That one’s yours,” he tells the spoon.',
  'That night, Barnaby goes to sleep, with only ONE blanket. If a bad dream comes, he knows what to do. Stop. Breathe. Turn around. And high up in the Lumiverse, a new star blinks on. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here’s something true about the Lumiverse: dreams are runny, like honey. Most people keep theirs in. But Barnaby is the best sleeper in the whole world. He can sleep standing up. He can sleep in the bath. And if you sleep as well as that, your dreams fill up, and up, and then they spill. Tonight, one is coming out of his ear.',
  '{name} wakes up, because of the glugging. There’s a river going down the middle of the street, and it wasn’t there at bedtime. It’s brown, and it’s slow, and it shines. {name} puts one finger in, and licks it. It’s maple syrup. Up on the hill, Barnaby smiles in his sleep, and the river gets a bit wider. “He’s DREAMING it,” says {name}. “And it’s coming true.”',
  '“Mmm,” says Barnaby, up on his hill. “Pancakes.” And here they come, around the corner, two by two. They’ve got little legs, and they’re dancing. Hop, flop, hop, flop! All the doors open, and out come the people in their pajamas. A very tall pancake bows to the baker. “I usually EAT you,” says the baker. But she dances with him anyway.',
  'Then the beds begin to flap. One after another, they float up out of the windows, with their blankets waving, and they fly around the clock tower like big, slow geese. Down comes the snow, and it’s pillows. “This is the best night of my life!” shouts the mailman, going by on a sofa. {name} flies past Barnaby’s ear, and waves to him. “Thank you, Barnaby!” Barnaby just snores.',
  '“SHHH!” says the mayor. The mayor’s a goose, with a gold sash, and she thinks of everything. “Here’s how it works. When he sleeps, it’s real. If he wakes up, POP, it’s gone. So NOBODY wakes the bear.” They tie a scarf around the clock, so that it can’t bong. They tuck him in with nineteen blankets. “Could he do cake next?” says somebody.',
  '{name} is the only one who’s looking at Barnaby, and not at the pancakes. Barnaby has stopped smiling. He’s got nineteen blankets on, and he’s hot, and he’s starting to wriggle. “Mmf,” says Barnaby. “No. Go away.” The next thing that comes out of his ear isn’t gold. It’s purple, and it’s cold when it touches your feet. “Um,” says {name}. “Everybody?”',
  'The river goes gray, and it stops. The beds come down, bump, bump, on top of the roofs, and the pancakes huddle up in a stack. It’s turned into a bad dream, and it’s just as real as the good one. And something’s coming. BOOM. BOOM. You can’t see it yet. But its shadow comes first, over the hill, and down the street, and it’s bigger than the clock tower.',
  'Now everybody wants him to wake up. “BARNABY!” they yell. They bang on pots. They pull his nightcap. They sing him the wake-up song, and it’s horrible. But Barnaby’s the best sleeper in the world, and tonight that isn’t a good thing. He’s stuck in there, all by himself, with whatever that is. “If he can’t come out,” says {name}, “then somebody will have to go in.”',
  'They make a rope, out of everybody’s pajamas, and they tie it around {name}, so that there’s a way back. {name} takes a lantern. “Barnaby?” says {name}, into the big round ear. “It’s only me. I’m coming in.” It’s warm at first, and furry, like walking into a coat. Then the fur stops. And {name} is standing in the middle of the dream.',
  'It’s dark in there, and it goes on forever. And there’s Barnaby. Outside, he’s the biggest bear there is. But in here, he’s tiny. He’s no bigger than a kitten. He’s running as fast as he can, and his feet are going around and around, and he isn’t getting anywhere, the way that it is in dreams. “{name}!” he squeaks. “RUN! It’s right behind me!” BOOM. BOOM.',
  'Then the clouds blow away, and {name} sees it. It’s as tall as a mountain, and it’s got enormous boots, and a terrible frown. And it’s a spoon. “It’s a SPOON?” says {name}. “It’s THE Spoon,” whispers Barnaby. “All my life, I’ve eaten honey. A whole jar, every day. And now the Spoon has come to eat ME.” It’s silly. But it isn’t silly to Barnaby. He’s shaking all over.',
  'So {name} doesn’t laugh. {name} takes hold of Barnaby’s paw, and it’s very small, for once. “That’s a really big spoon,” says {name}. “But, Barnaby, whose dream is this?” “Mine,” says Barnaby. “So who’s in charge of it?” Barnaby has never thought of that before. “First, we stop running,” says {name}. “Then we breathe. Then we turn around, and WE decide what happens next.”',
  'So Barnaby turns around. It’s the hardest thing that he’s ever done, awake OR asleep. He plants his little feet. “STOP!” says Barnaby. And the Spoon stops, with one enormous boot in the air. Barnaby grows a tiny bit, just up to {name}’s knee. “What do you want?” he says. The Spoon looks down. Its frown wobbles. “Nobody ever asks me that,” it says.',
  'The Spoon sits down, BUMP, and the whole dream shakes. “Every single day,” it says, “I carry the honey. I carry it all the way up to your mouth. And you say MMM. And you say YUM. And then I get washed.” A big silver tear runs down it. “I only wanted to ask you what it TASTES like.” Barnaby puts a paw over his mouth. “Oh, Spoon,” he says. “I never saved you any.”',
  '“This is my dream,” says Barnaby. “And I say that it ends like THIS.” He shuts his eyes tight, and he thinks. The purple melts away, and up comes the sun, and there’s a long gold river of honey. And Barnaby grows, and grows, until he’s as big as Barnaby. “You first,” he says. The Spoon takes a tiny lick. It goes very quiet. “Mmm,” says the Spoon. “Oh, YUM.”',
  'One tug on the pajama rope, and out slides {name}, with honey in every bit of hair. Barnaby opens one eye. POP goes the river. POP, POP go the pancakes, but they wave first. “I had the strangest dream,” says Barnaby. “You were in it. And there was a spoon.” The mayor looks at her feet. “We’re sorry, Barnaby,” she says. “We kept you asleep, because we wanted more. We never asked if YOU were all right.”',
  'At breakfast, Barnaby gets out his honey, and he gets out his spoon. It’s just an ordinary one, about as long as a toothbrush. He looks at it for a while. Then he gets down the smallest plate, and he puts one gold drop on it, and he lays the spoon beside it. “That one’s yours,” he says. {name} doesn’t think that’s silly at all. And it might only be the light, but the spoon looks very shiny.',
  'That night, Barnaby goes to bed with one blanket, and nobody asks him for cake. And if you ever have a bad dream, you can do what Barnaby does. Stop running. Breathe. Turn around, and say, “This is MY dream, and it ends like THIS.” High up in the Lumiverse, one more star blinks on. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here’s something true about the Lumiverse: dreams are runny, like honey. Most people keep theirs in. But Barnaby is a bear, and he’s the best sleeper in the whole world. He can sleep standing up. He can sleep in the bath. Once, he fell asleep in the middle of a sneeze. And if you sleep as well as that, your dreams fill up, and up, and then they spill. Tonight, one is coming out of his left ear.',
  '{name} wakes up, because of the glugging. There’s a river going down the middle of the street, and it certainly wasn’t there at bedtime. It’s brown, and it’s slow, and it shines. {name} puts one finger in, and licks it. It’s maple syrup. Up on the hill, Barnaby smiles in his sleep, and the river gets a bit wider. “He’s DREAMING it,” says {name}. “And it’s all coming true.”',
  '“Mmm,” says Barnaby, up on his hill. “Pancakes.” And here they come, around the corner, two by two. They’ve got little legs, and they’re dancing. Hop, flop, hop, flop! All the doors open, and out come the people in their pajamas. A very tall pancake bows to the baker. “I usually EAT you,” says the baker. “We won’t talk about that,” says the pancake. And they dance.',
  'Then the beds begin to flap. One after another, they float up out of the windows, with their blankets waving, and they fly around the clock tower like big, slow geese. Down comes the snow, and it’s pillows. “This is the best night of my life!” shouts the mailman, going by on a sofa. {name} flies past Barnaby’s ear, and waves to him. “Thank you, Barnaby!” Barnaby just snores.',
  '“SHHH!” says the mayor. The mayor’s a goose, with a gold sash, and she thinks of everything. “Here’s how it works. As long as he sleeps, it’s real. If he wakes up, POP, it’s gone. So NOBODY wakes the bear.” They tie a scarf around the clock, so that it can’t bong. They tuck him in with nineteen blankets. “Could he do cake next?” says somebody. Nobody asks if nineteen blankets is a bit much, for a bear.',
  '{name} is the only one who’s looking at Barnaby, and not at the pancakes. Barnaby has stopped smiling. He’s got nineteen blankets on, and he’s hot, and he’s starting to wriggle. “Mmf,” says Barnaby. “No. Go away.” The next thing that comes out of his ear isn’t gold. It’s purple, and it’s cold when it touches your feet. “Um,” says {name}. “Everybody?”',
  'The river goes gray, and it stops. The beds come down, bump, bump, on top of the roofs, and the pancakes huddle up in a stack. It’s turned into a bad dream, and it’s just as real as the good one was. And something’s coming. BOOM. BOOM. You can’t see it yet. But its shadow comes first, over the hill, and down the street, and it’s bigger than the clock tower.',
  'Now everybody wants him to wake up. “BARNABY!” they yell. They bang on pots. They pull his nightcap. They sing him the wake-up song, with all of the verses, and it’s horrible. But Barnaby’s the best sleeper in the world, and tonight that isn’t a good thing. He’s stuck in there, all by himself, with whatever that is. {name} thinks how lonely that must be. “If he can’t come out,” says {name}, “then somebody will have to go in.”',
  'They make a rope, out of everybody’s pajamas, and they tie it around {name}, so that there’s a way back. {name} takes a lantern. “Barnaby?” says {name}, into the big round ear. “It’s only me. I’m coming in.” It’s warm at first, and furry, like walking into the back of a closet full of coats. Then the coats stop. And {name} is standing in the middle of the dream.',
  'It’s dark in there, and it goes on forever. And there’s Barnaby. Outside, he’s the biggest bear there is. But in here, he’s tiny. He’s no bigger than a kitten, and his nightcap’s down to his knees. He’s running as fast as he can, and his feet are going around and around, and he isn’t getting anywhere, the way that it is in dreams. “{name}!” he squeaks. “RUN! It’s right behind me!” BOOM. BOOM.',
  'Then the clouds blow away, and {name} sees it. It’s as tall as a mountain, and it’s got enormous boots, and a terrible frown. And it’s a spoon. “It’s a SPOON?” says {name}. “It’s THE Spoon,” whispers Barnaby. “All my life, I’ve eaten honey. A whole jar, every day. And now the Spoon has come to eat ME.” It’s a silly thing to be scared of. {name} nearly says so. But Barnaby’s shaking all the way down to his nightcap, and scared is scared.',
  'So {name} doesn’t laugh. {name} takes hold of Barnaby’s paw, and it’s very small, for once. “That’s a really big spoon,” says {name}. “I’d be scared, too. But, Barnaby, whose dream is this?” “Mine,” says Barnaby. “Then who’s in charge of it?” Barnaby blinks. In all his years of sleeping, nobody has ever told him that. “First, we stop running,” says {name}. “Then we breathe. Then we turn around, and WE decide what happens next.”',
  'So Barnaby turns around. It’s the hardest thing that he’s ever done, awake OR asleep. He plants his little feet. “STOP!” says Barnaby. And the Spoon stops, with one enormous boot in the air. Barnaby grows a bit. Now he’s up to {name}’s knee. “What do you want?” he says. The Spoon looks down. Its frown wobbles. “Nobody ever asks me that,” it says, in a deep, sad, rattly voice.',
  'The Spoon sits down, BUMP, and the whole dream shakes. “Every single day,” it says, “I carry the honey. I carry it all the way up to your mouth. And you say MMM. And you say YUM. And then I get washed.” A big silver tear runs down its handle. “I didn’t want to EAT you. I only wanted to ask you what it tastes like.” Barnaby puts a paw over his mouth. “Oh, Spoon,” he says. “All those jars. And I never saved you any.”',
  '“This is my dream,” says Barnaby. “And I say that it ends like THIS.” He shuts his eyes tight, and he thinks. The purple melts away, and up comes the sun, and there’s a long gold river of honey, as far as you can see. And Barnaby grows, and grows, until he’s as big as Barnaby. “You first,” he says. The Spoon takes a tiny lick. It goes very quiet. “Mmm,” says the Spoon. “Oh, YUM.”',
  'One tug on the pajama rope, and out slides {name}, with honey in every bit of hair. Barnaby opens one eye. POP goes the river. POP, POP go the pancakes, but they wave first. “I had the strangest dream,” says Barnaby. “You were in it. And there was a spoon.” The mayor looks at her feet. They’re big orange ones, so there’s plenty to look at. “We’re sorry, Barnaby,” she says. “We kept you asleep, because we wanted more, and more. We never once asked if YOU were all right.”',
  'At breakfast, Barnaby gets out his honey, and he gets out his spoon. It’s just an ordinary one, about as long as a toothbrush. He looks at it for a while. Then he gets down the smallest plate, and he puts one gold drop on it, and he lays the spoon beside it. “That one’s yours,” he says. “Sorry it’s late.” {name} doesn’t think that’s silly at all. And it might only be the light, but the spoon looks very shiny.',
  'That night, Barnaby goes to bed with one blanket, and nobody asks him for cake. And if you ever have a bad dream, you can do what Barnaby does. Stop running. Breathe. Turn around, and say, “This is MY dream, and it ends like THIS.” High up in the Lumiverse, one more star blinks on. It’s a bit sticky. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here’s something true about the Lumiverse: dreams are runny, like honey. Most people keep theirs in. But Barnaby is a bear, and he’s the best sleeper in the whole world. He can sleep standing up. He can sleep in the bath. Once, he fell asleep in the middle of a sneeze. (It’s still in there, somewhere.) And if you sleep as well as that, your dreams fill up, and up, and then they spill. Tonight, one is coming out of his left ear.',
  '{name} wakes up, because of the glugging. There’s a river going down the middle of the street, and it certainly wasn’t there at bedtime. It’s brown, and it’s slow, and it shines. {name} puts one finger in, and licks it. It’s maple syrup. Up on the hill, Barnaby smiles in his sleep, and the river gets a bit wider. “He’s DREAMING it,” says {name}. “And it’s all coming true.”',
  '“Mmm,” says Barnaby, up on his hill. “Pancakes.” And here they come, around the corner, two by two. They’ve got little legs, and they’re dancing. Hop, flop, hop, flop! All the doors open, and out come the people in their pajamas. A very tall pancake bows to the baker. “I usually EAT you,” says the baker. “We won’t talk about that,” says the pancake. And they dance. He’s very light on his feet. She put extra baking powder in him herself.',
  'Then the beds begin to flap. One after another, they float up out of the windows, with their blankets waving, and they fly around the clock tower like big, slow geese. Down comes the snow, and it’s pillows. “This is the best night of my life!” shouts the mailman, going by on a sofa. He’s got no idea whose sofa it is. {name} flies past Barnaby’s ear, and waves to him. “Thank you, Barnaby!” Barnaby just snores.',
  '“SHHH!” says the mayor. The mayor’s a goose, with a gold sash, and she thinks of everything. “Here’s how it works. As long as he sleeps, it’s real. If he wakes up, POP, it’s gone. So NOBODY wakes the bear.” They tie a scarf around the clock, so that it can’t bong. They tuck him in with nineteen blankets. “Could he do cake next?” says somebody. “And could mine have a cherry?” says somebody else. Nobody asks if nineteen blankets is a bit much, for a bear.',
  '{name} is the only one who’s looking at Barnaby, and not at the pancakes. Barnaby has stopped smiling. He’s got nineteen blankets on, and he’s hot, and he’s starting to wriggle. “Mmf,” says Barnaby. “No. Go away.” The next thing that comes out of his ear isn’t gold. It’s purple, and it’s cold when it touches your feet. Being too hot will do that. So will too many people wanting things from you. “Um,” says {name}. “Everybody?”',
  'The river goes gray, and it stops. The beds come down, bump, bump, on top of the roofs, and the pancakes huddle up in a stack. It’s turned into a bad dream, and it’s just as real as the good one was. And something’s coming. BOOM. BOOM. The windows shake. Somewhere, a sofa hides behind another sofa. You can’t see it yet. But its shadow comes first, over the hill, and down the street, and it’s bigger than the clock tower.',
  'Now everybody wants him to wake up. “BARNABY!” they yell. They bang on pots. They pull his nightcap. They sing him the wake-up song, with all of the verses, and it’s horrible. But Barnaby’s the best sleeper in the world, and tonight that isn’t a good thing. He’s stuck in there, all by himself, with whatever that is. {name} thinks how lonely that must be. “If he can’t come out,” says {name}, “then somebody will have to go in.”',
  'They make a rope, out of everybody’s pajamas, and they tie it around {name}, so that there’s a way back. The mailman’s have got little trains on them. {name} takes a lantern. “Barnaby?” says {name}, into the big round ear. “It’s only me. I’m coming in.” It’s warm at first, and furry, like walking into the back of a closet full of coats. Then the coats stop. And {name} is standing in the middle of the dream.',
  'It’s dark in there, and it goes on forever. And there’s Barnaby. Outside, he’s the biggest bear there is. But in here, he’s tiny. He’s no bigger than a kitten, and his nightcap’s down to his knees. He’s running as fast as he can, and his feet are going around and around, and he isn’t getting anywhere, the way that it is in dreams. “{name}!” he squeaks. “RUN! It’s right behind me!” BOOM. BOOM. It turns out that even the biggest bear has a small bear inside.',
  'Then the clouds blow away, and {name} sees it. It’s as tall as a mountain, and it’s got enormous boots, and a terrible frown. And it’s a spoon. “It’s a SPOON?” says {name}. “It’s THE Spoon,” whispers Barnaby. “All my life, I’ve eaten honey. A whole jar, every day. And now the Spoon has come to eat ME.” It’s a silly thing to be scared of. {name} nearly says so. But Barnaby’s shaking all the way down to his nightcap, and scared is scared.',
  'So {name} doesn’t laugh. {name} takes hold of Barnaby’s paw, and it’s very small, for once. “That’s a really big spoon,” says {name}. “I’d be scared, too. But, Barnaby, whose dream is this?” “Mine,” says Barnaby. “Then who’s in charge of it?” Barnaby blinks. In all his years of sleeping, nobody has ever told him that. “First, we stop running,” says {name}. “Then we breathe. Then we turn around, and WE decide what happens next.” The BOOM, BOOM is very close now. It smells of honey.',
  'So Barnaby turns around. It’s the hardest thing that he’s ever done, awake OR asleep. He plants his little feet. “STOP!” says Barnaby. And the Spoon stops, with one enormous boot in the air. Barnaby grows a bit. Now he’s up to {name}’s knee. “What do you want?” he says. The Spoon looks down. Its frown wobbles. “Nobody ever asks me that,” it says, in a deep, sad, rattly voice. “They just run. I’ve been trying to catch up with you since you were a CUB.”',
  'The Spoon sits down, BUMP, and the whole dream shakes. “Every single day,” it says, “I carry the honey. I carry it all the way up to your mouth. And you say MMM. And you say YUM. And then I get washed.” A big silver tear runs down its handle. “I didn’t want to EAT you. I only wanted to ask you what it tastes like.” Barnaby puts a paw over his mouth. “Oh, Spoon,” he says. “All those jars. And I never saved you any.”',
  '“This is my dream,” says Barnaby. “And I say that it ends like THIS.” He shuts his eyes tight, and he thinks. The purple melts away, and up comes the sun, and there’s a long gold river of honey, as far as you can see. And Barnaby grows, and grows, until he’s as big as Barnaby. “You first,” he says. The Spoon takes a tiny lick. It goes very quiet. “Mmm,” says the Spoon. “Oh, YUM.” And then, “Is there any more?” And Barnaby laughs so hard that it starts to rain pancakes.',
  'One tug on the pajama rope, and out slides {name}, with honey in every bit of hair. Barnaby opens one eye. POP goes the river. POP, POP go the pancakes, but they wave first. “I had the strangest dream,” says Barnaby. “You were in it. And there was a spoon.” The mayor looks at her feet. They’re big orange ones, so there’s plenty to look at. “We’re sorry, Barnaby,” she says. “We kept you asleep, because we wanted more, and more. We never once asked if YOU were all right.”',
  'At breakfast, Barnaby gets out his honey, and he gets out his spoon. It’s just an ordinary one, about as long as a toothbrush. He looks at it for a while. Then he gets down the smallest plate, and he puts one gold drop on it, and he lays the spoon beside it. “That one’s yours,” he says. “Sorry it’s late.” {name} doesn’t think that’s silly at all. And it might only be the light, but the spoon looks very shiny. Later, when nobody’s looking, the drop of honey is gone.',
  'That night, Barnaby goes to bed with one blanket, and nobody asks him for cake. And if you ever have a bad dream, you can do what Barnaby does. Stop running. Breathe. Turn around, and say, “This is MY dream, and it ends like THIS.” High up in the Lumiverse, one more star blinks on. It’s a bit sticky. Nobody knows why. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here’s something true about the Lumiverse: dreams are runny, like honey. Most people keep theirs in. But Barnaby is a bear, and he’s the best sleeper in the whole world. He can sleep standing up. He can sleep in the bath. Once, he fell asleep in the middle of a sneeze. (It’s still in there, somewhere.) And if you sleep as well as that, your dreams fill up, and up, and then they spill. Tonight, one is coming out of his left ear.',
  '{name} wakes up, because of the glugging. There’s a river going down the middle of the street, and it certainly wasn’t there at bedtime. It’s brown, and it’s slow, and it shines. {name} puts one finger in, and licks it. It’s maple syrup. A duck goes by. She looks delighted, but she isn’t moving very fast. Up on the hill, Barnaby smiles in his sleep, and the river gets a bit wider. “He’s DREAMING it,” says {name}. “And it’s all coming true.”',
  '“Mmm,” says Barnaby, up on his hill. “Pancakes.” And here they come, around the corner, two by two. They’ve got little legs, and they’re dancing. Hop, flop, hop, flop! All the doors open, and out come the people in their pajamas. A very tall pancake bows to the baker. “I usually EAT you,” says the baker. “We won’t talk about that,” says the pancake. And they dance. He’s very light on his feet. She put extra baking powder in him herself.',
  'Then the beds begin to flap. One after another, they float up out of the windows, with their blankets waving, and they fly around the clock tower like big, slow geese. Down comes the snow, and it’s pillows. “This is the best night of my life!” shouts the mailman, going by on a sofa. He’s got no idea whose sofa it is. {name} flies past Barnaby’s ear, and waves to him. “Thank you, Barnaby!” Barnaby just snores.',
  '“SHHH!” says the mayor. The mayor’s a goose, with a gold sash, and she thinks of everything. “Here’s how it works. As long as he sleeps, it’s real. If he wakes up, POP, it’s gone. So NOBODY wakes the bear.” They tie a scarf around the clock, so that it can’t bong. They tuck him in with nineteen blankets. “Could he do cake next?” says somebody. “And could mine have a cherry?” says somebody else. Nobody asks if nineteen blankets is a bit much, for a bear.',
  '{name} is the only one who’s looking at Barnaby, and not at the pancakes. Barnaby has stopped smiling. He’s got nineteen blankets on, and he’s hot, and he’s starting to wriggle. “Mmf,” says Barnaby. “No. Go away.” The next thing that comes out of his ear isn’t gold. It’s purple, and it’s cold when it touches your feet. Being too hot will do that. So will too many people wanting things from you. “Um,” says {name}. “Everybody?”',
  'The river goes gray, and it stops. The beds come down, bump, bump, on top of the roofs, and the pancakes huddle up in a stack. It’s turned into a bad dream, and it’s just as real as the good one was. And something’s coming. BOOM. BOOM. The windows shake. Somewhere, a sofa hides behind another sofa. You can’t see it yet. But its shadow comes first, over the hill, and down the street, and it’s bigger than the clock tower.',
  'Now everybody wants him to wake up. “BARNABY!” they yell. They bang on pots. They pull his nightcap. They sing him the wake-up song, with all of the verses, and it’s horrible. But Barnaby’s the best sleeper in the world, and tonight that isn’t a good thing. He’s stuck in there, all by himself, with whatever that is. {name} thinks how lonely that must be. “If he can’t come out,” says {name}, “then somebody will have to go in.” Everybody takes one step back, very politely, so that it can be {name}.',
  'They make a rope, out of everybody’s pajamas, and they tie it around {name}, so that there’s a way back. The mailman’s have got little trains on them. {name} takes a lantern. “Barnaby?” says {name}, into the big round ear. “It’s only me. I’m coming in.” It’s warm at first, and furry, like walking into the back of a closet full of coats. Then the coats stop. And {name} is standing in the middle of the dream.',
  'It’s dark in there, and it goes on forever. And there’s Barnaby. Outside, he’s the biggest bear there is. But in here, he’s tiny. He’s no bigger than a kitten, and his nightcap’s down to his knees. He’s running as fast as he can, and his feet are going around and around, and he isn’t getting anywhere, the way that it is in dreams. “{name}!” he squeaks. “RUN! It’s right behind me!” BOOM. BOOM. It turns out that even the biggest bear has a small bear inside.',
  'Then the clouds blow away, and {name} sees it. It’s as tall as a mountain, and it’s got enormous boots, and a terrible frown. And it’s a spoon. “It’s a SPOON?” says {name}. “It’s THE Spoon,” whispers Barnaby. “All my life, I’ve eaten honey. A whole jar, every day. And now the Spoon has come to eat ME.” It’s a silly thing to be scared of. {name} nearly says so. But Barnaby’s shaking all the way down to his nightcap, and scared is scared. Nobody ever stopped being frightened because somebody laughed at them.',
  'So {name} doesn’t laugh. {name} takes hold of Barnaby’s paw, and it’s very small, for once. “That’s a really big spoon,” says {name}. “I’d be scared, too. But, Barnaby, whose dream is this?” “Mine,” says Barnaby. “Then who’s in charge of it?” Barnaby blinks. In all his years of sleeping, nobody has ever told him that. “First, we stop running,” says {name}. “Then we breathe. Then we turn around, and WE decide what happens next.” The BOOM, BOOM is very close now. It smells of honey.',
  'So Barnaby turns around. It’s the hardest thing that he’s ever done, awake OR asleep. He plants his little feet. “STOP!” says Barnaby. And the Spoon stops, with one enormous boot in the air. Barnaby grows a bit. Now he’s up to {name}’s knee. “What do you want?” he says. The Spoon looks down. Its frown wobbles. “Nobody ever asks me that,” it says, in a deep, sad, rattly voice. “They just run. I’ve been trying to catch up with you since you were a CUB.”',
  'The Spoon sits down, BUMP, and the whole dream shakes. “Every single day,” it says, “I carry the honey. I carry it all the way up to your mouth. And you say MMM. And you say YUM. And then I get washed.” A big silver tear runs down its handle. “I didn’t want to EAT you. I only wanted to ask you what it tastes like.” Barnaby puts a paw over his mouth. “Oh, Spoon,” he says. “All those jars. And I never saved you any.” It’s a funny thing about the monsters in dreams. Ask them, and a lot of them just need something.',
  '“This is my dream,” says Barnaby. “And I say that it ends like THIS.” He shuts his eyes tight, and he thinks. The purple melts away, and up comes the sun, and there’s a long gold river of honey, as far as you can see. And Barnaby grows, and grows, until he’s as big as Barnaby. “You first,” he says. The Spoon takes a tiny lick. It goes very quiet. “Mmm,” says the Spoon. “Oh, YUM.” And then, “Is there any more?” And Barnaby laughs so hard that it starts to rain pancakes.',
  'One tug on the pajama rope, and out slides {name}, with honey in every bit of hair. Barnaby opens one eye. POP goes the river. POP, POP go the pancakes, but they wave first. “I had the strangest dream,” says Barnaby. “You were in it. And there was a spoon.” The mayor looks at her feet. They’re big orange ones, so there’s plenty to look at. “We’re sorry, Barnaby,” she says. “We kept you asleep, because we wanted more, and more. We never once asked if YOU were all right.”',
  'At breakfast, Barnaby gets out his honey, and he gets out his spoon. It’s just an ordinary one, about as long as a toothbrush. He looks at it for a while. Then he gets down the smallest plate, and he puts one gold drop on it, and he lays the spoon beside it. “That one’s yours,” he says. “Sorry it’s late.” {name} doesn’t think that’s silly at all. And it might only be the light, but the spoon looks very shiny. Later, when nobody’s looking, the drop of honey is gone.',
  'That night, Barnaby goes to bed with one blanket, and nobody asks him for cake. And if you ever have a bad dream, you can do what Barnaby does. Stop running. Breathe. Turn around, and say, “This is MY dream, and it ends like THIS.” It doesn’t always work the first time. It works better with practice, and Barnaby gets a LOT of practice. High up in the Lumiverse, one more star blinks on. It’s a bit sticky. Nobody knows why. Goodnight, {name}.',
];

export default {
  id: 'barnabys-dream-got-out',
  title: 'Barnaby’s Dream Got Out',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Barnaby the bear is such a good sleeper that his dreams leak out of his ear, and whatever he dreams becomes real. First there’s a river of maple syrup. Then there are dancing pancakes. The whole village loves it. But then Barnaby starts to have a bad dream, and somebody’s got to go in and help him.',
  lesson: 'You can’t always stop a bad dream, but you can change how it ends.',
  artStyle:
    'Glowing painted clay stop-motion world with soft fingerprints in it, by warm lamplight at night; the dream things are a little brighter and see-through at the edges, like colored glass jelly. Barnaby is one huge fuzzy brown bear in a blue-and-white striped nightcap and nothing else. On pages 9 to 14 the dream is stormy purple and gray with one enormous shadow; from page 15 on it is all honey gold.',
  scenes: [
    'Barnaby the huge brown bear asleep on his back on a small green hill beside a village at night, nightcap over one eye, tummy like a second hill; a wisp of golden glowing smoke curling out of his ear.',
    'The golden glow running down the hill and turning into a wide, shining river of maple syrup between the houses; the child in pajamas kneeling at the bank with one finger in it, eyes wide.',
    'Round golden pancakes with little legs dancing down the street in pairs, a butter pat with a top hat leading them; villagers in nightgowns coming out of their doors laughing.',
    'The whole village bouncing gently: beds with wings flying over rooftops, a slide of clouds down from the hill, warm pillow-snow falling; the child riding a bed with the baker’s little dog.',
    'The village mayor, a round goose in a sash, holding a finger to her beak and hanging up a rope around the hill to keep it quiet; villagers with mugs settling to watch the sleeping bear like a show, tiptoeing.',
    'Close on Barnaby’s face under a mountain of blankets, sweating a little, eyebrows starting to frown; the child, nearby, the only one noticing; a first purple wisp curling out of his ear.',
    'The street turned purple and stormy: the syrup river gone thick and gray, pancakes huddling together scared, beds bumping down onto roofs; an enormous SHADOW of something round with a tall handle falling across the whole village.',
    'The mayor and villagers around Barnaby shaking him, shouting, one banging a pan; Barnaby fast asleep and frowning, tangled in blankets; the shadow over them all.',
    'The child, holding a small lantern, stepping into the swirling purple mist of the bear’s ear as if through a round cave door, one hand on the soft fur; the villagers behind, holding a long rope of knotted pajamas tied around the child’s waist.',
    'Inside the dream: an endless purple plain under a storm sky, one tiny Barnaby (as small as a kitten) running on the spot as in dreams, looking back over his shoulder terrified; the giant shadow behind him; the child running toward him.',
    'The monster revealed looming: a colossal, towering, angry-looking SPOON on two big boots, taller than the clouds, scowling; tiny Barnaby hiding behind the child’s legs, the child holding up the lantern with a shaking hand.',
    'The child kneeling, holding tiny Barnaby’s paws inside a small circle of warm lantern light while the storm whirls outside it; both breathing in with puffed chests.',
    'Tiny Barnaby turned around, standing with his feet apart, pointing one little paw straight up at the towering Spoon; the Spoon stopping in mid-stomp, surprised; the child just behind him.',
    'The giant Spoon sitting down with a bump, boots out in front, a big silver tear running down it; Barnaby, now child-sized, patting its handle; the storm clouds thinning.',
    'The dream turned golden: a river of honey under a sunrise sky, Barnaby back to full huge size sitting beside the Spoon on the bank, feeding it honey from his cupped paw; the Spoon’s face blissful; the child laughing with sticky hands.',
    'Outside, dawn: the village golden again, the pajama rope being pulled in and the child sliding out of Barnaby’s ear with sticky honey hair; Barnaby with one eye open, yawning hugely; the last pancakes waving goodbye and fading.',
    'Barnaby’s cozy den: breakfast table with one honey jar, Barnaby setting a small ordinary silver spoon carefully beside a tiny saucer of honey of its own, the child eating toast and grinning.',
    'Night again on the green hill: Barnaby asleep with one light blanket, a tiny friendly gold wisp coming out of his ear shaped like a small spoon with wings; the child asleep against his tummy; one new bright star above.',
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
      ask: 'Barnaby’s next dream is starting. What should {name} whisper to the sleeping bear: “Something soft,” or “Something fun”?',
      options: [
        {
          icon: '☁️',
          label: 'Something soft',
          line: '“Something soft,” whispers {name}. And Barnaby sighs, all the way down to his toes.',
        },
        {
          icon: '🎈',
          label: 'Something fun',
          line: '“Something fun,” whispers {name}. And Barnaby giggles, without waking up.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Barnaby’s knees are wobbling. How should {name} help him: squeeze his paw, or count to three with him?',
      options: [
        {
          icon: '✋',
          label: 'Squeeze his paw',
          line: '{name} squeezes his paw, and Barnaby squeezes back. He’s stronger than he looks.',
        },
        {
          icon: '🔢',
          label: 'Count to three',
          line: '“One, two, three,” says {name}. Barnaby says it, too, and his voice wobbles only on the two.',
        },
      ],
    },
  ],
  voice: 'lumiverse',
  touches: ['oops-to-wow', 'feelings-strategy'],
} satisfies StarterStory;
