import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The Giggle Festival! Hee hee!',
  'WHOOSH! A giggle vacuum!',
  'One tiny giggle hides!',
  'No more laughs. Shh.',
  'A banana slip? No laugh.',
  'Who did it? Professor Grumbleton!',
  'Fly, Hero {name}! Fly!',
  'The Professor is alone. Aww.',
  'Jars and jars of giggles.',
  '“Nobody laughs with me.”',
  'His mustache twitches!',
  'A silly show! Wiggle, wiggle!',
  'The tiny giggle! Hee!',
  'HA HA HA! Pop, pop, pop!',
  'One old jar. His giggle!',
  '“Come and laugh with us!”',
  'The vacuum blows confetti! Whee!',
  'Giggles for everyone!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tomorrow is the Giggle Festival, a big party where everyone tells jokes. {name}, Lumi and Dream are superheroes. They are telling jokes to get ready.',
  'WHOOSH! A giant vacuum flies over the town. It sucks up all the giggles! They float up like little bubbles, and then they are gone!',
  'But one tiny giggle gets away. Hee! It hides in Lumi’s cape. Nobody knows it’s there. Shh!',
  'Now nobody can laugh! A clown does a funny trick. Nobody laughs. Dream tells her best joke. Nobody laughs.',
  '{name} tickles everyone with a feather. Dream slips on a banana. But there are no giggles left, so nobody can laugh!',
  '{name} looks up at the vacuum. It says Professor Grumbleton on the side. He took the giggles up to his tower in the clouds!',
  '{name}, Lumi and Dream fly up to his house. It’s a tall tower on a gray cloud.',
  'They go in. There are pictures on the wall. The Professor is all alone in every one. “Oh,” says {name}. “He must be sad.”',
  'Then they see jars and jars of giggles! The lids are on tight. The giggles wiggle and try to get out.',
  '“They’re mine!” says the Professor. “Nobody ever laughs with me. They just laugh at my mustache. So now nobody can laugh!”',
  'Then Lumi’s tail tickles Lumi’s own nose. {name} sees the Professor’s mustache move a little. “Look! He wants to laugh too!”',
  'So they put on a very silly show, just for him. Lumi sneezes and dances. Dream ties her long ears in a bow. The Professor tries hard not to laugh.',
  'Hee! The tiny giggle pops out of Lumi’s cape. It lands on the Professor’s mustache, and it tickles!',
  'The Professor can’t hold it in. HA HA HA! He laughs so hard that the whole tower shakes. All the lids pop off the jars, and the giggles fly out!',
  'One little old jar is still shut. The Professor opens it. It’s his very own giggle! He put it away long ago.',
  'The giggles all fly home, and everyone can laugh again. “I’m sorry,” says the Professor. “Come to our party and laugh with us!” says {name}.',
  'They all ride home together. {name} turns the giant vacuum around, so it blows out and doesn’t suck in. Whoosh! Out comes confetti!',
  'Now the Professor tells the best jokes at the Giggle Festival. Everyone laughs with him, and he isn’t alone anymore!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Star City is getting ready for the Giggle Festival. Hero {name}, Lumi the fox and Dream the bunny are practicing their funniest jokes.',
  'Suddenly, WHOOSH! A giant vacuum on a blimp flies over the town and sucks up every single giggle, like little bubbles.',
  'But one tiny giggle gets away. Hee! It hides in Lumi’s cape. Shh! Nobody knows it’s there.',
  'Now nobody can laugh. The clown juggles, but nobody laughs. Dream tells her best joke. Nothing. Even the ducks look serious.',
  'Hero {name} tries a feather. No giggles. Dream slips on a banana. No giggles. “How interesting,” says the baker, not laughing at all.',
  'Painted on the side of the blimp is a name: PROFESSOR GRUMBLETON. “We need superheroes,” says Lumi. “That’s us!”',
  'Hero {name}, Lumi and Dream zoom up to a tower on a grey cloud. There’s a doormat that says GO AWAY.',
  'The door creaks open. There are pictures all up the stairs. The Professor is alone in every one. “Oh,” says {name}. “Poor him.”',
  'Inside are jars and jars of giggles, all shut up tight, wiggling to get out. A small man with an enormous mustache guards them.',
  '“Mine!” says Professor Grumbleton. “Nobody ever laughs with me. They only laugh at my mustache. So now nobody gets to laugh at all!”',
  'Then {name} notices something. When Lumi’s tail tickles Lumi’s own nose, the Professor’s mustache twitches. “He wants to laugh too! Let’s give him a show!”',
  'So they put on the silliest show ever. Lumi does a sneezy dance. Dream ties her ears in a bow. The Professor tries so hard not to laugh.',
  'Then out of Lumi’s cape pops the tiny giggle! Hee! It lands on the Professor’s mustache. His cheeks go red…',
  'Snort! Then, HA HA HA! The Professor laughs so hard that the tower shakes and all the jars pop open. Giggles fly everywhere!',
  'One little jar is still shut. It’s very old and dusty. The Professor opens it. Out comes his very own giggle!',
  'The giggles fly home, and the whole town laughs again. “Come to the festival and laugh with us,” says {name}. The Professor says, “I’m sorry. Yes, please!”',
  'They ride home in the blimp. {name} flips the vacuum’s switch from IN to OUT. WHOOSH! Out come rubber chickens. Party time!',
  'Now the Professor tells the best jokes at the Giggle Festival, and he does tricks with his mustache. Everyone laughs with him. Hooray!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Star City is getting ready for the Giggle Festival, the silliest day of the year. Hero {name}, Lumi the fox and Dream the bunny are practicing their funniest jokes in their capes.',
  'Suddenly, WHOOSH! A giant vacuum cleaner on a blimp flies over the town. SHLUUURP! It sucks up every single giggle, and they float up like little rainbow bubbles.',
  'But one tiny giggle gets away. Hee! It zips past the nozzle and hides in Lumi’s cape. Shh! Nobody knows it’s there.',
  'Now nobody can laugh. The clown juggles pies, but nobody laughs. Dream tells her best knock-knock joke. Nothing. Even the ducks in the park stop quacking and look very serious.',
  'Hero {name} tries a feather. No giggles. Dream slips on a banana. No giggles. Lumi wears a rubber chicken. “How interesting,” says the baker, not laughing at all.',
  'Painted on the side of the blimp is a name in big grumpy letters: PROFESSOR GRUMBLETON. Lumi stands tall. “This looks like a job for superheroes. And that’s us!”',
  'Hero {name}, Lumi and Dream zoom up into the sky, all the way to a tower on a gloomy grey cloud. There’s a doormat outside that says GO AWAY. They knock politely anyway.',
  'The door creaks open. There are pictures all up the stairs. The Professor on a seesaw, all alone. The Professor with a cake, all alone. “Oh,” says {name}. “Poor him.”',
  'Inside are shelves full of jars, and every jar is full of giggles, wiggling and bouncing to get out. A small man with an enormous curly mustache stands guard.',
  '“Mine!” says Professor Grumbleton. “Nobody ever laughs with me. They only laugh at my silly mustache. So now nobody gets to laugh at all, not one little chuckle!”',
  'Then {name} notices something small. When Lumi’s fluffy tail accidentally tickles Lumi’s own nose, the Professor’s mustache twitches. “He wants to laugh too! Let’s put on a show, just for him!”',
  'So they put on the silliest show ever. Lumi does a sneezy-wheezy dance. Dream ties her long ears in a bow on top of her head. The Professor squeezes his lips together and tries so, so hard not to laugh.',
  'Then out of Lumi’s cape pops the tiny giggle! Hee! It lands right on the Professor’s mustache. It wiggles. The Professor’s eyes water. His cheeks go red…',
  'Snort! Then, HA HA HA HA! The Professor laughs so hard that the whole tower shakes. Pop, pop, pop! All the jar lids fly off, and giggles whoosh out everywhere.',
  'One little jar is still shut. It’s very old and dusty. The label says, “MINE. AGE 6.” The Professor opens it. Out comes his very own giggle!',
  'The giggles fly home, and down below, the whole town bursts out laughing. {name} holds out a hand. “Come to the festival and laugh with us, not at anyone.” The Professor wipes his eyes. “I’m sorry I took the giggles. Yes, please!”',
  'They ride home in the blimp. {name} flips the vacuum’s switch from IN to OUT. WHOOSH! Out come streamers and rubber chickens. Party time for everyone!',
  'Now the Professor tells the best jokes at the Giggle Festival every year, and he can twirl his mustache into the shape of a duck. Everyone laughs with him, and he laughs loudest of all. Hooray!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Star City is getting ready for the Giggle Festival, the silliest day of the whole year. Hero {name}, Lumi the fox and Dream the bunny are practicing their funniest jokes in their capes and masks.',
  'Suddenly, WHOOSH! A giant vacuum cleaner on a blimp flies over the town. SHLUUURP! It sucks up every single giggle, chuckle and chortle, and they float up like little rainbow bubbles.',
  'But the vacuum misses one. It’s the smallest giggle in the whole city, no bigger than a pea. Hee! It zips under the nozzle and dives into the fold of Lumi’s cape. It’s going to be important.',
  'Now nobody can laugh. The clown juggles custard pies, but nobody laughs. Dream tells her very best knock-knock joke. Nothing. Even the ducks in the park stop quacking and look very serious indeed.',
  'The heroes try everything. {name} tickles the mayor with a feather duster. “Thank you,” says the mayor. “I was dusty.” Dream slips on a banana peel, twice. Lumi wears a rubber chicken. “That’s a chicken,” says the baker.',
  'Painted on the side of the blimp is a name in big grumpy letters: PROFESSOR GRUMBLETON. Lumi stands tall, cape flapping. “This looks like a job for superheroes. And that’s us!”',
  'Hero {name}, Lumi and Dream zoom up into the sky, all the way to a tall tower on a gloomy grey cloud. There’s a doormat outside that says GO AWAY. They knock politely anyway.',
  'Behind the door, a curly staircase goes up and up, with pictures along the wall. Here’s the Professor at a picnic, alone. Here he is on a seesaw, alone. Hero {name} looks at each one. “I don’t think he’s a villain.”',
  'Inside are shelves full of jars, and every jar is full of giggles, wiggling and bouncing and trying to get out. A small man with an enormous curly mustache stands guard with his arms folded.',
  '“Mine!” says Professor Grumbleton. “Nobody ever laughs with me. They only laugh at my silly mustache. So now nobody gets to laugh at all, not even one tiny little chuckle!”',
  'Then {name} notices something small. When Lumi’s fluffy tail accidentally tickles Lumi’s own nose, the Professor’s mustache twitches, just a bit. “He wants to laugh too! Let’s put on a show, just for him!”',
  'So they put on the silliest show ever. Lumi does a sneezy-wheezy dance. Dream ties her long ears in a bow on top of her head and walks like a penguin. The Professor squeezes his lips together and tries so, so hard not to laugh.',
  'Then out of Lumi’s cape pops the smallest giggle in the world. Hee! It bounces off Lumi’s nose and lands right in that enormous mustache. The Professor goes cross-eyed. His cheeks puff out. Here it comes…',
  'Snort! Then, HA HA HA HA! The Professor laughs so hard that the whole tower shakes like a jelly. Pop, pop, pop! All the jar lids fly off, and giggles whoosh out of every window.',
  'There’s one small, dusty jar left at the back of the shelf. The label says, “MINE. AGE 6.” “Somebody said it was a silly giggle,” says the Professor quietly. “Silly is the best kind,” says {name}. Hee-hic! It still fits.',
  'The giggles fly home, and down below, the whole town bursts out laughing. {name} holds out a hand. “Come to the festival and laugh with us, not at anyone.” The Professor wipes his eyes. “I’m sorry I took the giggles. Yes, please!”',
  'They all fly home in the blimp. “What does this switch do?” asks {name}. It says IN at one end and OUT at the other. Click. FWOOOSH! Out come confetti, streamers and a rubber chicken.',
  'Now the Professor tells the best jokes at the Giggle Festival every year, and he can twirl his mustache into the shape of a duck. Everyone laughs with him, and he laughs loudest of all. His new doormat says COME IN. Hooray!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Star City is getting ready for the Giggle Festival, the silliest day of the whole year. Hero {name}, Lumi the fox and Dream the bunny are practicing their funniest jokes in their capes and masks, and hanging up rubber-chicken bunting.',
  'Suddenly, WHOOSH! A giant vacuum cleaner on a blimp flies over the town. SHLUUURP! It sucks up every single giggle, chuckle, chortle and snicker, and they float up into its nozzle like little rainbow bubbles.',
  'But the vacuum misses one. It’s the smallest giggle in the whole city, no bigger than a pea. Hee! It zips under the nozzle and dives into the fold of Lumi’s cape. Remember it. It’s going to be important.',
  'Now nobody can laugh. The clown juggles custard pies, but nobody laughs. Dream tells her very best knock-knock joke. Nothing. Even the ducks in the park stop quacking and look very serious indeed, like tiny judges.',
  'The heroes try everything. {name} tickles the mayor with a feather duster. “Thank you,” says the mayor. “I was dusty.” Dream slips on a banana peel, twice. Lumi wears a rubber chicken. “That’s a chicken,” says the baker, nodding seriously.',
  'Painted on the side of the blimp is a name in big grumpy letters: PROFESSOR GRUMBLETON. Lumi stands tall, cape flapping in the breeze. “This looks like a job for superheroes. And that’s us!”',
  'Hero {name}, Lumi and Dream zoom up into the sky, all the way to a tall, crooked tower on a gloomy grey cloud. There’s a doormat outside that says GO AWAY. They knock politely anyway, three times.',
  'Behind the door, a curly staircase goes up and up, with pictures along the wall. Here’s the Professor at a picnic, alone. Here he is on a seesaw, alone. Hero {name} looks at each one. “I don’t think he’s a villain,” says {name} slowly. “I think he’s lonely.”',
  'Inside are shelves full of jars, and every jar is full of giggles, wiggling and bouncing and trying their best to get out. A small man with an enormous curly mustache stands guard with his arms folded.',
  '“Mine!” says Professor Grumbleton. “Nobody ever laughs with me. They only laugh at my silly mustache. So now nobody gets to laugh at all, not even one tiny little chuckle, ever again!”',
  'Then {name} notices something small. When Lumi’s fluffy tail accidentally tickles Lumi’s own nose, the Professor’s mustache twitches, just a tiny bit. “He wants to laugh too! He just needs friends to laugh with. Let’s put on a show, just for him!”',
  'So they put on the silliest show ever. Lumi does a sneezy-wheezy dance. Dream ties her long ears in a bow on top of her head and walks like a penguin. The Professor squeezes his lips together and tries so, so hard not to laugh.',
  'Then out of Lumi’s cape pops the smallest giggle in the world. Hee! It bounces off Lumi’s nose and lands right in that enormous mustache. The Professor goes cross-eyed. His cheeks puff out. His ears go pink. Here it comes…',
  'Snort! Then, HA HA HA HA! The Professor laughs so hard that the whole tower wobbles like a jelly. Pop, pop, pop! All the jar lids fly off, and giggles whoosh out of every window and chimney.',
  'There’s one small, dusty jar left at the back of the shelf. The label says, “MINE. AGE 6.” “Somebody said it was a silly giggle,” says the Professor quietly. “Silly is the best kind,” says {name}. He takes off the lid. Hee-hic! It still fits.',
  'The giggles fly home, and down below, the whole town bursts out laughing at once. {name} holds out a hand. “Come to the festival and laugh with us, not at anyone.” The Professor wipes his happy tears. “I’m sorry I took the giggles. Yes, please!”',
  'They all fly home in the blimp. “What does this switch do?” asks {name}. It says IN at one end and OUT at the other. Click. FWOOOSH! Out come confetti, streamers and a rubber chicken. “That’s MY chicken!” laughs the baker down below.',
  'Now the Professor tells the best jokes at the Giggle Festival every year, and he can twirl his mustache into the shape of a duck. Everyone laughs with him, and he laughs loudest of all. His new doormat says COME IN, AND BRING A JOKE. Hooray!',
];

export default {
  id: 'villain-who-stole-the-giggles',
  title: 'The Villain Who Stole the Giggles',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'Professor Grumbleton’s giant vacuum sucks every giggle out of Star City, so Hero {name}, Lumi and Dream fly to his cloud tower to win them back the silliest way possible.',
  lesson:
    'Laugh with people, never at them, and sometimes the grumpiest person just needs a friend.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: a friendly Star City of rounded towers under a purple sky, a festival with rubber-chicken bunting, a silly blimp with a giant vacuum nozzle, giggles drawn as little rainbow bubbles, a crooked tower on a grey cloud full of jars, motion lines and sparkles, warm and joyful, never scary. Lumi is a small orange fox with a softly glowing tail and a tiny cape; Dream a white bunny with long ears and a mask. Professor Grumbleton is small and round with an enormous curly mustache, grumpy-sad, never mean-looking. The child wears a hero cape and mask.',
  scenes: [
    'Star City decorated for the Giggle Festival; the child, Lumi and Dream in capes practicing jokes.',
    'A blimp with a giant vacuum nozzle sucking up rainbow giggle-bubbles from the town.',
    'One tiny rainbow giggle-bubble darting away from the vacuum nozzle and hiding in the fold of Lumi’s little cape; the child and Dream looking the other way.',
    'A silent town: a clown juggling pies to no laughs; Dream mid-joke; serious ducks.',
    'The child, Lumi and Dream in hero capes trying to make the town laugh: Dream slipping on a banana peel, Lumi with a rubber chicken on the head, the child holding a tickly feather duster; a row of straight-faced townspeople.',
    'PROFESSOR GRUMBLETON painted on the blimp; Lumi standing tall in a cape.',
    'The heroes flying up to a crooked tower on a grey cloud with a GO AWAY doormat.',
    'A curling staircase lined with framed pictures of the Professor alone: alone at a picnic, alone on a seesaw, alone with a birthday cake for one; the child, Lumi and Dream in capes looking closely at them.',
    'Shelves of jars full of wiggling giggle-bubbles; a small man with a huge mustache on guard.',
    'Professor Grumbleton with folded arms, looking grumpy and a bit sad.',
    'Lumi’s tail tickling Lumi’s nose; the Professor’s mustache twitching; the child noticing.',
    'The silly show: Lumi’s sneezy dance, Dream’s ears in a bow; the Professor holding in a laugh.',
    'The tiny rainbow giggle popping out of Lumi’s cape and landing right in the middle of the Professor’s curly mustache; the Professor going cross-eyed to look at it.',
    'The Professor laughing; jar lids popping; giggles bursting out of the windows.',
    'The Professor holding a small dusty jar with a faded label showing a drawing of a boy with a tiny mustache; one old golden giggle glowing inside, the child kneeling beside him.',
    'The child holding out a hand to the Professor; the town laughing below.',
    'The blimp flying over Star City with the vacuum running backwards, blowing out confetti, streamers and rubber chickens; the Professor steering with the child, Lumi and Dream beside him.',
    'The Professor at the festival twirling his mustache into a duck; everyone laughing together.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'How should Hero {name} fly up to the cloud tower: with rocket boots, or holding a giant bouncy umbrella?',
      options: [
        {
          icon: '🚀',
          label: 'Rocket boots',
          line: 'Hero {name} pulls on rocket boots. Fwoosh! Up, up and away!',
        },
        {
          icon: '☂️',
          label: 'Bouncy umbrella',
          line: 'Hero {name} opens a giant bouncy umbrella, and a puff of wind carries everyone up, up, up.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What silly thing should Hero {name} do in the show: a wobbly jelly dance, or wear spaghetti for hair?',
      options: [
        {
          icon: '🍮',
          label: 'Jelly dance',
          line: 'Hero {name} does a wobbly jelly dance, wiggling from head to toe.',
        },
        {
          icon: '🍝',
          label: 'Spaghetti hair',
          line: 'Hero {name} pops a bowl of spaghetti on top like a wig. Very fancy.',
        },
      ],
    },
  ],
} satisfies StarterStory;
