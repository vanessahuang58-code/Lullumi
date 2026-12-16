import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The Giggle Festival! Hee hee!',
  'WHOOSH! A giggle vacuum!',
  'No more laughs. Shh.',
  'Who did it? Professor Grumbleton!',
  'Fly, Hero {name}! Fly!',
  'Jars and jars of giggles.',
  '“Nobody laughs with me.”',
  'His mustache twitches!',
  'A silly show! Wiggle, wiggle!',
  'HA HA HA! Pop, pop, pop!',
  '“Come and laugh with us!”',
  'Giggles for everyone!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Star City is getting ready for the Giggle Festival. Hero {name} and Lumi tell jokes.',
  'WHOOSH! A giant vacuum flies over town and sucks up every giggle!',
  'Now nobody can laugh. Not the clown. Not the ducks. Not even Dream.',
  'On the vacuum is a name: Professor Grumbleton. Hmm!',
  'Hero {name}, Lumi and Dream fly up to his cloud tower.',
  'Inside are jars and jars of giggles, all shut up tight.',
  '“Mine!” says the Professor. “Nobody ever laughs with me.”',
  '{name} sees his big mustache twitch. “He wants to laugh too!”',
  'So they put on a silly show. Lumi sneezes. Dream wobbles her ears.',
  'HA HA HA! The Professor laughs so hard that all the jars pop open!',
  'The giggles fly home. “Come and laugh with us,” says {name}.',
  'Now the Professor tells the best jokes at the Giggle Festival!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Star City is getting ready for the Giggle Festival. Hero {name}, Lumi the fox and Dream the bunny are practicing their funniest jokes.',
  'Suddenly, WHOOSH! A giant vacuum on a blimp flies over the town and sucks up every single giggle, like little bubbles.',
  'Now nobody can laugh. The clown juggles, but nobody laughs. Dream tells her best joke. Nothing. Even the ducks look serious.',
  'Painted on the side of the blimp is a name: PROFESSOR GRUMBLETON. “We need superheroes,” says Lumi. “That’s us!”',
  'Hero {name}, Lumi and Dream zoom up to a tower on a grey cloud. There’s a doormat that says GO AWAY.',
  'Inside are jars and jars of giggles, all shut up tight, wiggling to get out. A small man with an enormous mustache guards them.',
  '“Mine!” says Professor Grumbleton. “Nobody ever laughs with me. They only laugh at my mustache. So now nobody gets to laugh at all!”',
  'Then {name} notices something. When Lumi’s tail tickles Lumi’s own nose, the Professor’s mustache twitches. “He wants to laugh too! Let’s give him a show!”',
  'So they put on the silliest show ever. Lumi does a sneezy dance. Dream ties her ears in a bow. The Professor tries so hard not to laugh.',
  'Snort! Then, HA HA HA! The Professor laughs so hard that the tower shakes and all the jars pop open. Giggles fly everywhere!',
  'The giggles fly home, and the whole town laughs again. “Come to the festival and laugh with us,” says {name}. The Professor says, “I’m sorry. Yes, please!”',
  'Now the Professor tells the best jokes at the Giggle Festival, and he does tricks with his mustache. Everyone laughs with him. Hooray!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Star City is getting ready for the Giggle Festival, the silliest day of the year. Hero {name}, Lumi the fox and Dream the bunny are practicing their funniest jokes in their capes.',
  'Suddenly, WHOOSH! A giant vacuum cleaner on a blimp flies over the town. SHLUUURP! It sucks up every single giggle, and they float up like little rainbow bubbles.',
  'Now nobody can laugh. The clown juggles pies, but nobody laughs. Dream tells her best knock-knock joke. Nothing. Even the ducks in the park stop quacking and look very serious.',
  'Painted on the side of the blimp is a name in big grumpy letters: PROFESSOR GRUMBLETON. Lumi stands tall. “This looks like a job for superheroes. And that’s us!”',
  'Hero {name}, Lumi and Dream zoom up into the sky, all the way to a tower on a gloomy grey cloud. There’s a doormat outside that says GO AWAY. They knock politely anyway.',
  'Inside are shelves full of jars, and every jar is full of giggles, wiggling and bouncing to get out. A small man with an enormous curly mustache stands guard.',
  '“Mine!” says Professor Grumbleton. “Nobody ever laughs with me. They only laugh at my silly mustache. So now nobody gets to laugh at all, not one little chuckle!”',
  'Then {name} notices something small. When Lumi’s fluffy tail accidentally tickles Lumi’s own nose, the Professor’s mustache twitches. “He wants to laugh too! Let’s put on a show, just for him!”',
  'So they put on the silliest show ever. Lumi does a sneezy-wheezy dance. Dream ties her long ears in a bow on top of her head. The Professor squeezes his lips together and tries so, so hard not to laugh.',
  'Snort! Then, HA HA HA HA! The Professor laughs so hard that the whole tower shakes. Pop, pop, pop! All the jar lids fly off, and giggles whoosh out everywhere.',
  'The giggles fly home, and down below, the whole town bursts out laughing. {name} holds out a hand. “Come to the festival and laugh with us, not at anyone.” The Professor wipes his eyes. “I’m sorry I took the giggles. Yes, please!”',
  'Now the Professor tells the best jokes at the Giggle Festival every year, and he can twirl his mustache into the shape of a duck. Everyone laughs with him, and he laughs loudest of all. Hooray!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Star City is getting ready for the Giggle Festival, the silliest day of the whole year. Hero {name}, Lumi the fox and Dream the bunny are practicing their funniest jokes in their capes and masks.',
  'Suddenly, WHOOSH! A giant vacuum cleaner on a blimp flies over the town. SHLUUURP! It sucks up every single giggle, chuckle and chortle, and they float up like little rainbow bubbles.',
  'Now nobody can laugh. The clown juggles custard pies, but nobody laughs. Dream tells her very best knock-knock joke. Nothing. Even the ducks in the park stop quacking and look very serious indeed.',
  'Painted on the side of the blimp is a name in big grumpy letters: PROFESSOR GRUMBLETON. Lumi stands tall, cape flapping. “This looks like a job for superheroes. And that’s us!”',
  'Hero {name}, Lumi and Dream zoom up into the sky, all the way to a tall tower on a gloomy grey cloud. There’s a doormat outside that says GO AWAY. They knock politely anyway.',
  'Inside are shelves full of jars, and every jar is full of giggles, wiggling and bouncing and trying to get out. A small man with an enormous curly mustache stands guard with his arms folded.',
  '“Mine!” says Professor Grumbleton. “Nobody ever laughs with me. They only laugh at my silly mustache. So now nobody gets to laugh at all, not even one tiny little chuckle!”',
  'Then {name} notices something small. When Lumi’s fluffy tail accidentally tickles Lumi’s own nose, the Professor’s mustache twitches, just a bit. “He wants to laugh too! Let’s put on a show, just for him!”',
  'So they put on the silliest show ever. Lumi does a sneezy-wheezy dance. Dream ties her long ears in a bow on top of her head and walks like a penguin. The Professor squeezes his lips together and tries so, so hard not to laugh.',
  'Snort! Then, HA HA HA HA! The Professor laughs so hard that the whole tower shakes like a jelly. Pop, pop, pop! All the jar lids fly off, and giggles whoosh out of every window.',
  'The giggles fly home, and down below, the whole town bursts out laughing. {name} holds out a hand. “Come to the festival and laugh with us, not at anyone.” The Professor wipes his eyes. “I’m sorry I took the giggles. Yes, please!”',
  'Now the Professor tells the best jokes at the Giggle Festival every year, and he can twirl his mustache into the shape of a duck. Everyone laughs with him, and he laughs loudest of all. His new doormat says COME IN. Hooray!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Star City is getting ready for the Giggle Festival, the silliest day of the whole year. Hero {name}, Lumi the fox and Dream the bunny are practicing their funniest jokes in their capes and masks, and hanging up rubber-chicken bunting.',
  'Suddenly, WHOOSH! A giant vacuum cleaner on a blimp flies over the town. SHLUUURP! It sucks up every single giggle, chuckle, chortle and snicker, and they float up into its nozzle like little rainbow bubbles.',
  'Now nobody can laugh. The clown juggles custard pies, but nobody laughs. Dream tells her very best knock-knock joke. Nothing. Even the ducks in the park stop quacking and look very serious indeed, like tiny judges.',
  'Painted on the side of the blimp is a name in big grumpy letters: PROFESSOR GRUMBLETON. Lumi stands tall, cape flapping in the breeze. “This looks like a job for superheroes. And that’s us!”',
  'Hero {name}, Lumi and Dream zoom up into the sky, all the way to a tall, crooked tower on a gloomy grey cloud. There’s a doormat outside that says GO AWAY. They knock politely anyway, three times.',
  'Inside are shelves full of jars, and every jar is full of giggles, wiggling and bouncing and trying their best to get out. A small man with an enormous curly mustache stands guard with his arms folded.',
  '“Mine!” says Professor Grumbleton. “Nobody ever laughs with me. They only laugh at my silly mustache. So now nobody gets to laugh at all, not even one tiny little chuckle, ever again!”',
  'Then {name} notices something small. When Lumi’s fluffy tail accidentally tickles Lumi’s own nose, the Professor’s mustache twitches, just a tiny bit. “He wants to laugh too! He just needs friends to laugh with. Let’s put on a show, just for him!”',
  'So they put on the silliest show ever. Lumi does a sneezy-wheezy dance. Dream ties her long ears in a bow on top of her head and walks like a penguin. The Professor squeezes his lips together and tries so, so hard not to laugh.',
  'Snort! Then, HA HA HA HA! The Professor laughs so hard that the whole tower wobbles like a jelly. Pop, pop, pop! All the jar lids fly off, and giggles whoosh out of every window and chimney.',
  'The giggles fly home, and down below, the whole town bursts out laughing at once. {name} holds out a hand. “Come to the festival and laugh with us, not at anyone.” The Professor wipes his happy tears. “I’m sorry I took the giggles. Yes, please!”',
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
    'A silent town: a clown juggling pies to no laughs; Dream mid-joke; serious ducks.',
    'PROFESSOR GRUMBLETON painted on the blimp; Lumi standing tall in a cape.',
    'The heroes flying up to a crooked tower on a grey cloud with a GO AWAY doormat.',
    'Shelves of jars full of wiggling giggle-bubbles; a small man with a huge mustache on guard.',
    'Professor Grumbleton with folded arms, looking grumpy and a bit sad.',
    'Lumi’s tail tickling Lumi’s nose; the Professor’s mustache twitching; the child noticing.',
    'The silly show: Lumi’s sneezy dance, Dream’s ears in a bow; the Professor holding in a laugh.',
    'The Professor laughing; jar lids popping; giggles bursting out of the windows.',
    'The child holding out a hand to the Professor; the town laughing below.',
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
      afterPage: 4,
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
      afterPage: 8,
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
