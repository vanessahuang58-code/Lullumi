import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clap, clap, {name}!',
  'A sneezy lion!',
  'SLAM! Gate shut!',
  'AH-CHOO! Splash!',
  'Lion? ROAR!',
  '“Why shut him IN?”',
  'Buzz! The Champ!',
  'FREEZE!',
  'Tickle… AH-CHOO!',
  '“I WON!” Buzz!',
  'Stuck! Sticky!',
  '“Please?” Snip!',
  'Open the gate!',
  'A hanky! Sniff.',
  'Scratch, scratch. Ahh.',
  'Bye! AH-CHOO!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Clap, clap, {name}! We’re on a farm. Farmer Bigglesby loves big things. He writes them all down in a book.',
  'Here comes a very big lion! His name is Grizwald, and he has a cold. “I just want a drink,” he says.',
  '“You’re the biggest thing EVER!” says the farmer. He wants to keep him. SLAM! He shuts the gate!',
  'Now the lion can’t get out. Hay tickles his nose. AH-CHOO! He blows the pigs right into the pond! Splash!',
  'The hens hide. The cows hide. When I say “Lion,” you say “ROAR!” Ready? Lion! ROAR!',
  'Mrs. Bigglesby comes out. “Why did you shut the lion IN here with us?” she asks. “We’re all scared of him!”',
  'Buzz, buzz! Here’s Fizzwick. He’s a tiny bug. “I’m not scared of you, lion!” he says. “I’m the Champ!”',
  'Fizzwick sits right on the lion’s nose! Everybody… FREEZE! Don’t move at all!',
  'It tickles! Ah… ah… AH-CHOO! The lion tries to hit the bug. But he hits his own nose! Ow!',
  '“Okay, you win,” says the lion. “I WON! I WON!” buzzes Fizzwick. He flies round and round.',
  'But he doesn’t look where he’s going. Zoom! He flies into a spider web. Now he’s stuck!',
  '“Please let him go,” {name} asks the spider. Snip, snip! Fizzwick is free. “Thank you!” he says.',
  'The lion looks sad. “Does he even want to be here?” asks {name}. “Oh,” says the farmer. He opens the gate. Creeeak!',
  'Mrs. Bigglesby gives the lion some water. She gives him a hanky for his nose too. “Thank you,” he says.',
  'The lion has an itch by his ear, and he can’t reach it. But Fizzwick can! Scratch, scratch. “Ahhh!”',
  'The lion goes home. Wave bye, {name}! From far away, they hear… AH-CHOO!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Clap, clap, {name}! It’s Moonbarrow Farm. Farmer Bigglesby measures EVERYTHING and writes it in his Book of Biggest Things.',
  'Stomp, stomp! A huge lion wanders in, nose red and sneezy. “I only want a drink,” Grizwald grumbles.',
  '“The biggest thing EVER!” cries the farmer. SLAM! He shuts the gate. Clap, clap, shut the gate!',
  'Grizwald turns round. His tail knocks the milk cans. Hay tickles his nose. AH-CHOO! The pigs land in the pond. Splash!',
  'Hens hide on the roof. Cows hide in the trough. When I say “Lion,” you say “ROAR!” Lion! ROAR!',
  'Mrs. Bigglesby puts her hands on her hips. “Why would you shut IN a lion you’d run away FROM?”',
  'Buzz, buzz! Fizzwick the gnat zooms in, wearing a tiny sweatband. “I’m the Champ! I’m not scared of you, lion!”',
  'Fizzwick lands right on the end of the lion’s nose. Everybody, ready? FREEZE! Nobody move a whisker…',
  'Tickle, tickle… AH-CHOO! Grizwald swats his own nose, spins round and round, and the hay flies everywhere!',
  '“Fine. You win,” sighs Grizwald. “I BEAT THE LION!” Fizzwick does a victory lap, singing his own song.',
  'But he isn’t looking where he’s going. Zoom… boing! Straight into a spider web. Stuck! “Er… help?”',
  '{name} asks Madame Tangleby the spider very nicely. Snip, snip! “I beat a lion and lost to a string,” says Fizzwick.',
  '{name} notices the lion’s sad, sneezy face. “Does Grizwald even want to be here?” The farmer opens the gate. Creeeak.',
  'Mrs. Bigglesby brings a bucket of water and a big spotty hanky. “Thank you,” sniffs Grizwald. “I suppose.”',
  'Fizzwick says sorry and scratches the lion’s itchy ear, the one no paw can reach. “Ahhh,” says Grizwald.',
  'Wave bye, {name}! Far away… AH-CHOO! The farmer writes: “Biggest mistake: shutting in a lion.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Clap, clap, {name}! Welcome to Moonbarrow Farm, under the ringed planet. Farmer Bigglesby wears a yellow tape measure for a belt. He measures EVERYTHING for his Book of Biggest Things.',
  'Stomp, stomp! A huge lion wanders in, with a tangly mane and a red, sneezy nose. “I only want a drink,” grumbles Grizwald. “Then I’m going home.”',
  '“The biggest thing EVER!” cries the farmer, whipping out his tape measure. SLAM! He shuts the gate tight. Clap, clap, shut the gate! Grizwald frowns. “I’d rather you didn’t.”',
  'Grizwald turns round. His tail knocks over the milk cans. Clang! Then the hay tickles his nose. AH-CHOO! The sneeze blows three pigs into the duck pond. SPLASH!',
  'The hens hide on the roof. The cows squeeze into the trough. The farmer hides in a wheelbarrow. When I say “Lion,” you say “ROAR!” Lion! ROAR! Lion! ROAR!',
  'Mrs. Bigglesby marches out with her hands on her hips. “Bartle Bigglesby! Why would you shut IN a lion you’d run away FROM?” The farmer peeks out. “To measure him?”',
  'Buzz, buzz! Fizzwick the gnat zooms in, doing tiny push-ups in midair, with a tiny sweatband. “I’m small! I’m quick! I’m the Champ! I’m not scared of you, lion!”',
  'Fizzwick lands right on the very tip of the lion’s nose. Everybody, ready? FREEZE! Nobody move a whisker. Not a feather. Not a toe. Shhh…',
  'Tickle, tickle… AH-CHOO! Grizwald swats at his own nose, misses, and spins round and round. Hay flies everywhere, like a hay blizzard! Wiggle, wiggle, dodge the hay!',
  '“Fine. You win, tiny thing,” sighs Grizwald, flopping down. “I BEAT THE LION!” yells Fizzwick. He does a victory lap, singing his own theme song, very loudly.',
  'But Fizzwick isn’t looking where he’s going. Zoom, zoom… boing! He flies straight into a spider web in the barn door. Stuck fast! “Er… a little help for the Champ?”',
  '{name} asks Madame Tangleby the spider very nicely. Snip, snip, she frees one wing, then the other. “I beat a lion,” Fizzwick says, “and lost to a string.”',
  '{name} looks at the lion’s sad, sneezy face. “Does Grizwald even want to be here?” The farmer goes pink, rolls up his tape measure and opens the gate. Creeeak.',
  'Mrs. Bigglesby brings a bucket of cool water and her biggest spotty hanky. Grizwald blows his nose. HONK! “Thank you,” he sniffs. “I suppose.”',
  'Fizzwick buzzes over and says sorry. Then he scratches the itchy spot inside the lion’s ear, the one no big paw can reach. “Ahhh,” says Grizwald. “Fine. You can stay.”',
  'Wave bye, {name}! Grizwald walks up the hill, Fizzwick riding on his mane. Far away… AH-CHOO! The farmer writes in his book: “Biggest mistake: shutting in a lion.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Clap, clap, {name}! Welcome to Moonbarrow Farm, under the ringed planet. Farmer Bigglesby wears a yellow tape measure for a belt, and he measures EVERYTHING for his Book of Biggest Things.',
  'Stomp, stomp! A huge lion wanders in through the gate, with a tangly mane and a red, sneezy nose. “I only want a drink,” grumbles Grizwald. “Then I’m going home for a nap.”',
  '“The biggest thing EVER!” cries the farmer, whipping out his tape measure. SLAM! He shuts the gate tight behind the lion. Clap, clap, shut the gate! Grizwald frowns. “I’d rather you didn’t.”',
  'Grizwald turns round to leave. His tail knocks over the milk cans. Clang, clang! Then the hay tickles his nose. Ah… AH-CHOO! The sneeze blows three pigs into the duck pond. SPLASH!',
  'The hens hide on the roof. The cows squeeze into the water trough. The farmer hides in a wheelbarrow. Now, when I say “Lion,” you say “ROAR!” Lion! ROAR! Lion! ROAR!',
  'Mrs. Bigglesby marches out with her hands on her hips. “Bartle Bigglesby! Why would you shut IN a lion you’d run away FROM?” The farmer peeks over the wheelbarrow. “To… measure him?”',
  'Buzz, buzz! Fizzwick the gnat zooms in, doing tiny push-ups in midair, in a tiny red sweatband. “I’m small! I’m quick! I’m the Champ of the farm! I’m not scared of you, lion!”',
  'Fizzwick lands right on the very tip of the lion’s nose. Everybody, ready? FREEZE! Nobody move a whisker. Not a feather. Not a curly tail. Not a single toe. Shhh…',
  'Tickle, tickle… AH-CHOO! Grizwald swats at his own nose, misses, and spins round and round like a furry top. Hay flies everywhere, like a hay blizzard! Wiggle, wiggle, dodge the hay!',
  '“Fine. You win, tiny thing,” sighs Grizwald, flopping into the mud. “I BEAT THE LION!” yells Fizzwick. He does a victory lap round the yard, singing his own theme song, very loudly.',
  'But Fizzwick is so busy singing that he isn’t looking where he’s going. Zoom, zoom… boing! He flies straight into a spider web in the barn door. Stuck fast! “Er… a little help for the Champ?”',
  '{name} asks Madame Tangleby the spider very nicely. Snip, snip, she frees one wing, then the other. Fizzwick looks at his feet. “I beat the biggest lion,” he says, “and lost to the thinnest string.”',
  '{name} looks at the lion’s sad, sneezy face and asks, “Does Grizwald even want to be here?” The farmer goes pink to his ears, rolls up his tape measure and opens the gate. Creeeak.',
  'Mrs. Bigglesby brings a bucket of cool water and her biggest spotty hanky. Grizwald drinks, then blows his nose. HONK! “Thank you,” he sniffs, not quite smiling. “I suppose.”',
  'Fizzwick buzzes over and says sorry for showing off. Then he scratches the itchy spot deep inside the lion’s ear, the one no big paw can ever reach. “Ahhh,” says Grizwald. “Fine. You can stay.”',
  'Wave bye, {name}! Grizwald strolls up the hill with Fizzwick riding in his mane. Far, far away… AH-CHOO! The farmer opens his book and writes: “Biggest mistake: shutting in a lion.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Clap, clap, {name}! Welcome to Moonbarrow Farm, under the ringed planet. Farmer Bigglesby wears a yellow tape measure for a belt, and he measures EVERYTHING: the biggest carrot, the longest sock, the loudest moo. It all goes in his Book of Biggest Things.',
  'Stomp, stomp! A huge lion wanders in through the open gate, with a tangly mane full of burrs and a red, sneezy nose. “I only want a drink,” grumbles Grizwald. “Then I’m going straight home for a nap.”',
  '“The biggest thing EVER!” cries the farmer, whipping out his tape measure. SLAM! He shuts the gate tight behind the lion and latches it twice. Clap, clap, shut the gate! Grizwald frowns. “I’d really rather you didn’t.”',
  'Grizwald turns round to leave, but the yard is too small for him. His tail knocks over the milk cans. Clang, clang! Then the hay tickles his nose. Ah… ah… AH-CHOO! The sneeze blows three pigs into the duck pond. SPLASH!',
  'The hens hide on the roof. The cows squeeze into the water trough, which is much too small. The farmer hides in a wheelbarrow with his boots sticking out. Now, when I say “Lion,” you say “ROAR!” Lion! ROAR! Lion! ROAR!',
  'Mrs. Bigglesby marches out of the kitchen with her hands on her hips. “Bartle Bigglesby! Why on earth would you shut IN a lion you’d run away FROM?” The farmer peeks over the wheelbarrow. “To… measure him?”',
  'Buzz, buzz! Fizzwick the gnat zooms in, doing tiny push-ups in midair, wearing a tiny red sweatband. “I’m small! I’m quick! I’m the Champ of the farm!” he says. “And I am NOT scared of you, lion!”',
  'Fizzwick lands right on the very tip of the lion’s enormous nose. Everybody, ready? FREEZE! Nobody move a whisker. Not a feather. Not a curly tail. Not a single toe. Not even you. Shhh…',
  'Tickle, tickle… AH-CHOO! Grizwald swats at his own nose, misses completely, and spins round and round like a furry spinning top. Hay flies everywhere, like a golden hay blizzard! Wiggle, wiggle, dodge the hay!',
  '“Fine. You win, tiny thing,” sighs Grizwald, flopping into the mud with a squelch. “I BEAT THE LION!” yells Fizzwick. He does a victory lap round and round the yard, singing his own theme song, very, very loudly.',
  'But Fizzwick is so busy singing about himself that he isn’t looking where he’s going. Zoom, zoom… boing! He flies straight into a spider web stretched across the barn door. Stuck fast! “Er… a little help for the Champ?”',
  '{name} asks Madame Tangleby the spider very nicely. Snip, snip, she frees one wing, then the other. Fizzwick looks down at his tiny feet. “I beat the biggest lion,” he says quietly, “and then lost to the thinnest string.”',
  '{name} looks at the lion’s sad, sneezy face and asks a simple question: “Does Grizwald even want to be here?” The farmer goes pink right up to his ears, rolls up his tape measure, and opens the gate at last. Creeeak.',
  'Mrs. Bigglesby brings out a bucket of cool water and her biggest spotty hanky. Grizwald drinks every drop, then blows his nose. HONK! It rattles the windows. “Thank you,” he sniffs, not quite smiling. “I suppose.”',
  'Fizzwick buzzes over and says sorry for showing off. Then he scratches the itchy spot deep inside the lion’s ear, the one that no big paw can ever, ever reach. “Ahhh,” says Grizwald, eyes closed. “Fine. You can stay.”',
  'Wave bye, {name}! Grizwald strolls up the hill with Fizzwick riding in his mane, both humming. Far, far away… AH-CHOO! The farmer opens his book and writes in big letters: “Biggest mistake: shutting in a lion.”',
];

export default {
  id: 'farmer-bigglesby-shuts-the-gate-on-a-lion',
  title: 'Farmer Bigglesby Shuts the Gate on a Lion (AH-CHOO!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'sing-along',
  touches: ['grumpy-heart', 'shout-along', 'dance-break'],
  source: {
    tale: 'The Lion in a Farmyard + The Gnat and the Lion',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Farmer Bigglesby measures everything, so when a huge, sneezy lion strolls in for a drink, he slams the gate to keep him. Bad idea. Clap, stomp and ROAR along with {name} as the hay flies, a tiny gnat champion picks a fight, and everybody FREEZES.',
  lesson:
    'Don’t shut in a big trouble you can’t handle, and don’t boast too soon: even a champion can get stuck.',
  artStyle:
    'Loud, bouncy sing-along picture-book art in chunky crayon and wax resist over bright watercolor washes, with big hand-lettered sound words (AH-CHOO!, SLAM!, FREEZE!) and little clap-and-stomp action icons in the corners of each page. Palette: hay gold, barn red, pond teal, pig pink and a lilac sky with a big ringed planet over the hills. Grizwald is a huge, round-shouldered lion with a tangly orange mane full of burrs, droopy grumpy eyelids and a bright red sneezy nose; he is never fierce, just put out. Farmer Bartle Bigglesby is a short, round man in blue overalls with a yellow tape measure worn as a belt and a fat book labelled BOOK OF BIGGEST THINGS under one arm. Mrs. Bigglesby is tall and brisk in a flowery apron, sleeves rolled up, with a big spotty red hanky. Fizzwick is a tiny gnat drawn large enough to see, with a red sweatband, skinny flexed arms and speed lines. Madame Tangleby is a round, friendly brown spider with eight tiny knitting-needle legs. Visual gags: pigs mid-air on the sneeze page, cows wedged in a trough, the farmer’s boots sticking out of a wheelbarrow, the tape measure trying to measure the lion.',
  scenes: [
    'Moonbarrow Farm under a ringed planet: the child clapping, Farmer Bigglesby measuring a carrot with his tape-measure belt, the Book of Biggest Things open.',
    'Grizwald the huge, burr-maned lion wandering through the gate with a red, sneezy nose, looking for the water trough.',
    'The farmer slamming the gate and latching it twice, eyes shining; Grizwald frowning over his shoulder.',
    'Grizwald’s tail knocking over milk cans and a giant sneeze blowing three pigs through the air into the duck pond.',
    'Hens on the roof, cows wedged in the trough, the farmer’s boots sticking out of a wheelbarrow; big ROAR lettering.',
    'Mrs. Bigglesby in her apron, hands on hips, scolding; the farmer peeking out holding up his tape measure.',
    'Fizzwick the gnat in a red sweatband doing push-ups in midair in front of the lion’s huge face.',
    'FREEZE! Everyone frozen mid-move, the child too, Fizzwick standing on the tip of the lion’s nose.',
    'A spinning, sneezing lion in a golden blizzard of hay, swatting at his own nose.',
    'Grizwald flopped in the mud; Fizzwick doing a victory lap with musical notes trailing behind.',
    'Fizzwick stuck in a big spider web across the barn door, legs waving.',
    'The child talking kindly to Madame Tangleby, who snips Fizzwick free; Fizzwick looking sheepish.',
    'The child pointing at the lion’s sad face; the farmer, pink-eared, rolling up his tape measure and opening the gate.',
    'Mrs. Bigglesby holding a bucket while Grizwald honks into a huge spotty hanky, windows rattling.',
    'Fizzwick scratching inside the lion’s ear; Grizwald’s eyes closed in bliss, one leg thumping.',
    'Grizwald strolling up the hill with Fizzwick in his mane, a far-off AH-CHOO bending the trees; the farmer writing BIGGEST MISTAKE in his book.',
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
      ask: 'The lion is sneezing everything over! Where should {name} hide: behind the barrow or up on the hay cart?',
      options: [
        {
          icon: '🛒',
          label: 'Behind the barrow',
          line: '{name} ducks down behind the wheelbarrow, just as the kitchen door bangs open.',
        },
        {
          icon: '🌾',
          label: 'Up on the hay cart',
          line: '{name} scrambles up onto the hay cart, just as the kitchen door bangs open.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'The Champ is stuck in the web! How should {name} ask the spider for help: with a polite please or a little rhyme?',
      options: [
        {
          icon: '🙏',
          label: 'A polite please',
          line: '“Please could you let the Champ go?” asks {name}.',
        },
        {
          icon: '🎵',
          label: 'A little rhyme',
          line: '“Spider, spider, thread so slow, please, oh please, let Fizzwick go!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
