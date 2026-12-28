import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bartrum, {name}! ROAR!',
  'The bravest lion!',
  'NEVER a rooster!',
  'Hmm, hmm, hmm. A worm?',
  'Cock-a-doodle-doo! EEP!',
  'To the Mayor!',
  'Go see Gustavia.',
  'Big, big elephant!',
  'Bzzz! Go away!',
  'Scared of THAT?',
  'Everyone gets scared.',
  '{name} has an idea!',
  'Swish! Bye, gnat.',
  'TOOOT! Mane flat.',
  'Rooster’s scared too!',
  'Soft crow. Soft roar.',
  'No humming. Listen!',
  'A tiny eep. Friends!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, this is Bartrum the lion. Here are some rules. Rule one. Lions love to roar in the morning!',
  'Rule two. Lions are very brave. Bartrum tells everybody that. He says it very loudly!',
  'Rule three. A lion must NEVER hear a rooster! Bartrum is scared of the sound they make. It makes his mane stick straight up!',
  'So Bartrum hums all day long. Hmm, hmm, hmm! Then he can’t hear any roosters. But he can’t hear anything else either!',
  'One day, a rooster moves in next door. His name is Dunwiddy. “COCK-A-DOODLE-DOO!” Boing! Up goes Bartrum’s mane. “EEP!” he says.',
  'A big lion is scared of a rooster! He goes to talk to the Cloud Mayor. That’s a big, kind cloud.',
  '“You’re big, and you have a loud roar,” says the Cloud Mayor. “But go and see Gustavia. I think she can help you.”',
  'Gustavia is an elephant. She’s the biggest animal of all! “I bet SHE’S not scared of anything,” says Bartrum.',
  'But Gustavia is stamping her feet and flapping her ears. “Go away!” she cries. She’s scared of a gnat! That’s a teeny tiny bug.',
  '“You’re scared of THAT?” asks Bartrum. “Yes!” says Gustavia. “It gets in my ear, and it buzzes all night!”',
  'Bartrum stops humming, and he thinks. Here’s a new rule. Everyone is scared of something. Even elephants! Even lions!',
  '“You can help each other!” says {name}. “Bartrum has a long tail. It can chase the gnat away. And Gustavia has a very loud trunk!”',
  'Swish, swish goes Bartrum’s tail. The gnat flies away! “Oh, thank you!” says Gustavia.',
  'The next morning, Dunwiddy starts to crow. “COCK-A…” TOOOOT! Gustavia blows her trunk so loud that Bartrum can’t hear him! His mane stays flat!',
  'They find Dunwiddy behind the hay. He’s shaking! “I’m scared of your ROAR!” he tells Bartrum. “That’s why I crow so loud!”',
  'So they were scared of each other! Now they make a deal. Dunwiddy will crow softly, and Bartrum will roar softly.',
  'Bartrum doesn’t need to hum now. He can hear the birds sing. He can hear his friends say, “Good morning!”',
  'Here’s the last rule. A lion CAN hear a rooster, if his friends are with him! His mane only goes up a little. “Eep.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, this is Bartrum Hushmane. Here is everything you need to know. Rule one: lions love big morning roars.',
  'Rule two: lions are the bravest animals on the whole plain. Everybody says so. Bartrum says so the loudest.',
  'Rule three: a lion must NEVER hear a rooster crow. Not ever. Bartrum is terribly scared of that sound. If he hears it, his mane boings straight up.',
  'So Bartrum hums all day long, to keep the sound out. Hmm, hmm, hmm. Rule four: a humming lion mishears everything. “Morning!” “A WORM? Where?”',
  'Then a rooster called Dunwiddy moves to the farm next door. “COCK-A-DOODLE-DOO!” Boing! goes the mane. “EEP!” squeaks Bartrum.',
  '“The king of the plain, scared of a ROOSTER!” Bartrum stomps off to grumble to Mayor Billowby, the kindly Cloud Mayor.',
  '“You have big teeth and the biggest roar,” rumbles the Mayor. “A bigger snore?” says Bartrum. “No. Go and see Gustavia.”',
  'Gustavia Thumpleby is the biggest elephant on the plain, as big as a hill. Surely SHE is scared of nothing at all.',
  'But Gustavia is flapping her ears and stamping in circles. “Go away! Go AWAY!” she cries. She’s shouting at a gnat. That’s a teeny, tiny fly.',
  '“YOU? Scared of THAT?” says Bartrum. “If it gets in my ear,” says Gustavia, “it buzzes all night long.”',
  'Bartrum stops humming. He thinks hard. Rule six: everyone is scared of something. Even elephants. Even lions.',
  '{name} notices two things: Bartrum’s long, swishy tail and Gustavia’s enormous trumpet. “His tail can shoo the gnat. Her trumpet can hide the crow. You two could help each other!”',
  'Swish, swish goes Bartrum’s tail. The gnat floats politely away. Gustavia stops stamping. “Oh, thank you!” she sighs.',
  'Next morning: “COCK-A-…” “TOOOOT!” Gustavia trumpets right over the crow. Bartrum’s mane stays flat. Well, nearly flat.',
  'Then they find Dunwiddy hiding behind a haystack, shaking. “I crow so loud because your morning roar scares ME!”',
  'So they make a deal. Dunwiddy will crow softly, and Bartrum will roar softly. Everybody shakes paws, wings and trunks.',
  'Bartrum stops humming for good. Now he hears the birds, the breeze, and friends saying “Good morning!” And he answers.',
  'New rule: a lion CAN hear a rooster, when friends are close by. His mane only boings a little. “Eep.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, this is Bartrum Hushmane, a big golden lion with a big golden mane. Here is everything you need to know about him. Rule one: lions LOVE a big morning roar.',
  'Rule two: lions are the bravest animals on the whole plain. Everybody says so. Bartrum says so the loudest, usually from the top of his favorite warm rock.',
  'Rule three: a lion must NEVER, EVER hear a rooster crow. Not even a little one. If he does, his mane boings straight up like a dandelion, and he squeaks.',
  'So Bartrum hums all day long, to block out any crowing. Hmm, hmm, hmm. Rule four: a humming lion mishears everything. “Good morning, Bartrum!” “A WORM? Where?”',
  'Then one day a rooster called Dunwiddy moves to the farm at the edge of the plain. “COCK-A-DOODLE-DOO!” Boing! goes the golden mane. “EEP!” squeaks Bartrum.',
  '“The king of the plain, scared of a ROOSTER!” groans Bartrum. He stomps off to grumble to Mayor Billowby, a huge, kindly cloud who looks after the plain.',
  '“You have big teeth, big paws and the biggest roar,” rumbles the Mayor. “A bigger snore?” says Bartrum, still humming. “No. Go and talk to Gustavia.”',
  'Gustavia Thumpleby is the biggest elephant on the plain. She is as big as a hill, with ears like sails. Surely SHE is scared of nothing at all.',
  'But when they find her, Gustavia is flapping her ears and stamping round in circles. “Go away! Go AWAY!” she cries. At a gnat. A very, very tiny one.',
  '“YOU? Scared of THAT?” says Bartrum. “If it flies into my ear,” whispers Gustavia, “it buzzes and tickles all night long. I can’t bear it.”',
  'Bartrum stops humming. He thinks very hard. Rule six: everyone is scared of something. Even elephants as big as hills. Even lions with golden manes.',
  '{name} notices two things: Bartrum’s long, swishy tail with a tuft on the end, and Gustavia’s enormous trumpet of a trunk. “You two could help each other!”',
  'Swish, swish goes Bartrum’s tail, like a fluffy broom. The gnat floats politely away to bother some reeds. Gustavia stops stamping. “Oh, thank you!” she sighs.',
  'Next morning: “COCK-A-…” “TOOOOOT!” Gustavia trumpets right over the top of the crow. Bartrum’s mane stays flat. Well, nearly flat. One curl wobbles a little.',
  'Then they find Dunwiddy hiding behind a haystack, shaking. “I only crow so loud,” he says, “because your morning roar scares ME! I’m trying to be brave!”',
  'So everyone makes a deal. Dunwiddy will crow softly, and Bartrum will roar softly, and Gustavia will keep her ears gently flapping. They shake paws, wings and a trunk.',
  'Bartrum stops humming for good. Now he can hear the birds, the breeze in the grass, and his friends saying “Good morning, Bartrum!” And he says it back.',
  'So here is the newest rule: a lion CAN hear a rooster, if friends are close by. His mane only boings a little bit. “Eep,” says Bartrum. Then he grins.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, this is Bartrum Hushmane, a big golden lion with a big golden mane and a tufty tail. Here is everything you need to know about him. Rule one: lions LOVE a big morning roar.',
  'Rule two: lions are the bravest animals on the whole plain. Everybody says so. Bartrum says so the loudest, usually from the top of his favorite warm rock, with his chest puffed out.',
  'Rule three: a lion must NEVER, EVER hear a rooster crow. Not even a small one, far away. If he does, his mane boings straight up like a dandelion clock, and he squeaks.',
  'So Bartrum hums all day long, to block out any crowing. Hmm, hmm, hmm. Rule four: a humming lion mishears absolutely everything. “Good morning, Bartrum!” “A WORM? Where? I don’t want a worm!”',
  'Then one day a rooster called Dunwiddy moves to the farm at the edge of the plain. At sunrise: “COCK-A-DOODLE-DOO!” Boing! goes the golden mane. “EEP!” squeaks Bartrum, very small.',
  '“The king of the plain, scared of a ROOSTER!” groans Bartrum. He stomps off to grumble to Mayor Billowby, a huge, kindly cloud with a gold chain who looks after the plain.',
  '“You have big teeth, big paws and the biggest roar on the plain,” rumbles the Mayor. “A bigger snore?” says Bartrum, still humming. “No, no. Go and talk to Gustavia.”',
  'Gustavia Thumpleby is the biggest elephant on the plain. She is as big as a hill, with ears like sails and feet like tree stumps. Surely SHE is scared of nothing at all.',
  'But when they find her, Gustavia is flapping her ears and stamping round and round in circles. “Go away! Go AWAY!” she cries. At a gnat. A very, very, very tiny one.',
  '“YOU? Scared of THAT?” says Bartrum, amazed. “If it flies into my ear,” whispers Gustavia, “it buzzes and tickles all night long. I can’t bear it. I never get any sleep.”',
  'Bartrum stops humming. He thinks very, very hard. Rule six: everyone is scared of something. Even elephants as big as hills. Even lions with golden manes. Probably even Mayors. He feels better already.',
  '{name} notices two things at once: Bartrum’s long, swishy tail with a tuft on the end, and Gustavia’s enormous trumpet of a trunk. “You two,” says {name}, “could help each other!”',
  'Swish, swish goes Bartrum’s tail, like a fluffy broom. The gnat floats politely away to bother some reeds instead. Gustavia stops stamping at last. “Oh, thank you, Bartrum!” she sighs.',
  'Next morning, at sunrise: “COCK-A-…” “TOOOOOT!” Gustavia trumpets right over the top of the crow. Bartrum’s mane stays flat. Well, nearly flat. One curl wobbles. Bartrum pretends it doesn’t.',
  'Then they find Dunwiddy hiding behind a haystack, shaking all over. “I only crow so loud,” he says, “because your morning roar scares ME! I’m just trying to sound brave!”',
  'So everyone makes a deal. Dunwiddy will crow softly, and Bartrum will roar softly, and Gustavia will keep her ears gently flapping. They shake paws, wings and one very big trunk.',
  'Bartrum stops humming for good. Now he can hear the birds, the breeze in the long grass, and his friends saying “Good morning, Bartrum!” And, for the first time, he says it back.',
  'So here is the newest rule: a lion CAN hear a rooster, if friends are close by. His mane only boings a little bit. “Eep,” says Bartrum. Then he grins a big golden grin.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, this is Bartrum Hushmane, a big golden lion with a big golden mane and a tufty tail. Here is everything you need to know about him. Rule one: lions LOVE a big morning roar, the louder the better.',
  'Rule two: lions are the bravest animals on the whole plain. Everybody says so. Bartrum says so the loudest, usually from the top of his favorite warm rock, with his chest puffed out and his chin in the air.',
  'Rule three: a lion must NEVER, EVER hear a rooster crow. Not even a small one, far, far away. If he does, his mane boings straight up like a dandelion clock, and he squeaks like a squeaky toy.',
  'So Bartrum hums all day long, to block out any crowing. Hmm, hmm, hmm. Rule four: a humming lion mishears absolutely everything. “Good morning, Bartrum!” calls a zebra. “A WORM?” says Bartrum. “Where? I don’t want a worm!”',
  'Then one day a rooster called Dunwiddy moves to the farm at the edge of the plain. At sunrise, he hops onto the fence: “COCK-A-DOODLE-DOO!” Boing! goes the golden mane. “EEP!” squeaks Bartrum, very small.',
  '“The king of the plain, scared of a ROOSTER!” groans Bartrum, patting his mane flat. He stomps off to grumble to Mayor Billowby, a huge, kindly cloud with a gold chain who looks after the plain and its weather.',
  '“You have big teeth, big paws and the biggest roar on the plain,” rumbles the Mayor gently. “A bigger snore?” says Bartrum, still humming. “I don’t need a bigger snore.” “No, no. Go and talk to Gustavia.”',
  'Gustavia Thumpleby is the biggest elephant on the plain. She is as big as a hill, with ears like sails and feet like tree stumps. When she walks, the puddles jump. Surely SHE is scared of nothing at all.',
  'But when they find her, Gustavia is flapping her ears and stamping round and round in circles, puddles jumping everywhere. “Go away! Go AWAY!” she cries. At a gnat. A very, very, very tiny one.',
  '“YOU? Scared of THAT?” says Bartrum, amazed. “If it flies into my ear,” whispers Gustavia, “it buzzes and tickles all night long. I can’t bear it. I never get a wink of sleep. Please don’t tell anyone.”',
  'Bartrum stops humming. He thinks very, very hard, which makes his whiskers twitch. Rule six: everyone is scared of something. Even elephants as big as hills. Even lions with golden manes. Probably even Mayors. He feels better already.',
  '{name} notices two things at once: Bartrum’s long, swishy tail with a tuft on the end, and Gustavia’s enormous trumpet of a trunk. “You two,” says {name}, “could help each other. A swish for a trumpet!”',
  'Swish, swish goes Bartrum’s tail, like a fluffy broom. The gnat floats politely away to bother some reeds instead. Gustavia stops stamping at last, and the puddles settle down. “Oh, thank you, Bartrum!” she sighs.',
  'Next morning, at sunrise: “COCK-A-…” “TOOOOOT!” Gustavia trumpets right over the top of the crow. Bartrum’s mane stays flat. Well, nearly flat. One curl wobbles a little. Bartrum pretends very hard that it doesn’t.',
  'Then they find Dunwiddy hiding behind a haystack, shaking from comb to claws. “I only crow so loud,” he says, “because your big morning roar scares ME! I’m just trying to sound brave! Every single morning!”',
  'So everyone makes a deal. Dunwiddy will crow softly, and Bartrum will roar softly, and Gustavia will keep her ears gently flapping, just in case of gnats. They shake paws, wings and one very big trunk.',
  'Bartrum stops humming for good. Now he can hear the birds, the breeze in the long grass, the zebras chatting, and his friends saying “Good morning, Bartrum!” And, for the very first time, he says it back.',
  'So here is the newest rule, and it is the best one: a lion CAN hear a rooster, if friends are close by. His mane only boings a little bit. “Eep,” says Bartrum. Then he grins a big golden grin.',
];

export default {
  id: 'bartrum-hushmane-must-never-hear-a-rooster',
  title: 'Bartrum Hushmane Must NEVER Hear a Rooster (Hmm-hmm-HMMM)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'silly-rules',
  touches: ['grumpy-heart', 'big-little-moments'],
  source: {
    tale: 'The Lion, Jupiter, and the Elephant',
    origin: "Aesop's Fables (Townsend no. 289)",
  },
  blurb:
    'Rule one: lions love a big morning roar. Rule three: a lion must NEVER hear a rooster, or his mane boings straight up. So Bartrum hums all day and mishears everything, until {name} meets an elephant the size of a hill who is hiding from a gnat.',
  lesson:
    'Everybody is scared of something, even the biggest, so you don’t need to feel bad about yours.',
  artStyle:
    'Warm, sun-baked gouache with chunky crayon texture and big flat shapes, in savannah gold, terracotta, acacia green and pale morning pink; each rule appears as a hand-lettered numbered sign stuck in the grass, and humming is drawn as wavy music lines around Bartrum’s head that vanish once he stops. Bartrum Hushmane is a big golden lion with an enormous fluffy golden mane that boings straight up like a dandelion clock when he hears a crow, a long tail with a dark tuft, and a very proud chin. Mayor Billowby is a huge, round, kindly white cloud with a soft face and a gold chain of office. Gustavia Thumpleby is a vast grey elephant as big as a hill, with ears like ship’s sails, a long trumpet of a trunk and feet like tree stumps; puddles jump when she walks. Dunwiddy is a small, skinny red-and-bronze rooster with a floppy comb and knobbly knees who lives on the fence of a little farm at the edge of the plain. The gnat is a single tiny dot with wings, always drawn with a polite expression. Bright, funny and big-hearted.',
  scenes: [
    'Sunrise on the plain: Bartrum roaring proudly from a warm rock while the child watches; a sign in the grass reads RULE 1.',
    'Bartrum on top of his rock, chest out, chin up, telling everyone how brave he is; RULE 2 sign.',
    'RULE 3 sign with a crossed-out rooster drawn on it; a small picture of Bartrum’s mane boinging straight up.',
    'Bartrum humming with wavy music lines around his head, looking baffled while a zebra waves good morning.',
    'Dunwiddy on a farm fence crowing at sunrise; Bartrum’s mane boinging up like a dandelion clock; “EEP!”',
    'Bartrum stomping across the grass to a huge kindly cloud wearing a gold chain.',
    'Mayor Billowby rumbling gently down at Bartrum, who is still humming with music lines; the child giggling.',
    'Gustavia, as big as a hill, standing in the distance with ears like sails; puddles jumping round her feet.',
    'Gustavia flapping and stamping in circles, puddles flying, at one tiny polite gnat.',
    'Gustavia whispering her secret behind her trunk; Bartrum’s jaw dropping.',
    'Bartrum thinking hard with twitching whiskers, the humming lines fading away; RULE 6 sign.',
    'The child pointing from Bartrum’s tufted tail to Gustavia’s huge trunk, an idea lightbulb overhead.',
    'Bartrum swishing his tail like a fluffy broom; the gnat drifting politely off toward some reeds; Gustavia relieved.',
    'Sunrise: Gustavia trumpeting a huge TOOOT over Dunwiddy’s crow; Bartrum’s mane flat except for one wobbling curl.',
    'Behind a haystack: little Dunwiddy shaking from comb to claws, confessing; Bartrum surprised.',
    'Lion paw, rooster wing and elephant trunk all shaking on a deal; the child clapping.',
    'Bartrum listening with closed eyes to birds, grass and zebras chatting; no music lines at all.',
    'The newest rule sign, decorated with flowers; Dunwiddy crowing softly, Bartrum’s mane giving one tiny boing, and a big golden grin.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Which way should {name} and Bartrum go to find Gustavia: the river path or the tall-grass path?',
      options: [
        {
          icon: '🏞️',
          label: 'The river path',
          line: '{name} and Bartrum take the river path.',
        },
        {
          icon: '🌾',
          label: 'The tall-grass path',
          line: '{name} and Bartrum take the tall-grass path, which tickles.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'How should {name} say hello to the rooster: with a sunflower seed or a big wave?',
      options: [
        {
          icon: '🌻',
          label: 'A sunflower seed',
          line: '{name} takes a sunflower seed over to the farm.',
        },
        {
          icon: '👋',
          label: 'A big wave',
          line: '{name} goes over to the farm with a big wave.',
        },
      ],
    },
  ],
} satisfies StarterStory;
