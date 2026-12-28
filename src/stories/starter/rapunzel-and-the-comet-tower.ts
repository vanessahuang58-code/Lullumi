import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A tall tower. No door!',
  'Let down your hair!',
  'Pillows on the table!',
  'Rapunzel wants friends.',
  'Hello, {name}! Hello, Lumi!',
  'Prince Aldo says hi.',
  'Look! A meadow! The sea!',
  'A ribbon ladder!',
  'Oh no! Moonwick is scared.',
  'She is only scared.',
  'A big, kind hug.',
  'Hold hands. Down we go.',
  'Too many bags! Ha, ha!',
  'Real flowers! Sniff!',
  'Oops! Bump! Ha, ha!',
  'A daisy for the window!',
  'Now the tower has a door.',
  'Goodnight, Rapunzel!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Far up in the sky is a comet, a ball of ice that flies in space. A tall tower sits on it. The tower has no door, just one window at the top.',
  'A girl named Rapunzel lives there with Mother Moonwick. How do you get in with no door? “Rapunzel, let down your hair!” Her hair is so long that Mother Moonwick can climb up it!',
  'Mother Moonwick worries a lot. She ties pillows on the table so Rapunzel won’t bump into it. “Just in case!” she says.',
  'Mother Moonwick loves Rapunzel. But she is scared to let her go outside. Rapunzel wishes she had friends and real flowers.',
  'One day, {name} and Lumi float up in a balloon and stop at the window. “Hello!” says Rapunzel. “Come in!”',
  'Then Prince Aldo calls from down below, “Rapunzel, let down your hair!” He climbs up to play too.',
  'Aldo has a telescope. It makes things that are far away look close. Rapunzel looks in it. She sees a meadow and the sea! She wants to go there.',
  'How can she get down? They have a plan! Each time the friends visit, they bring a ribbon. Rapunzel ties the ribbons together to make a long ladder.',
  'Then Mother Moonwick finds the ladder. “No!” she cries. “The world is too big!”',
  '“Why are you so scared?” asks {name}. “I got lost once, when I was little,” says Mother Moonwick. “Nobody held my hand.”',
  'Rapunzel hugs her. “I love you,” she says. “I want to see the world. But I will always come home.”',
  '{name} has an idea. “You can come with us! We will hold your hands, so you won’t get lost.” Mother Moonwick thinks about it. She nods.',
  'Mother Moonwick packs a bag. She puts in three pillows and a frying pan. “Just in case!”',
  'They all climb down the ribbon ladder. Down, down, down! Rapunzel smells a real flower at last. Mmm!',
  'Whoops! Mother Moonwick trips and falls in the grass. Is she okay? She starts to laugh. “It was only a bump!” Now she isn’t so scared.',
  'They dig up a little daisy and put it in a pot. Now Rapunzel can have a real flower in her window.',
  'They all go home and build a big round door in the tower. Mother Moonwick helps, and she smiles.',
  'Now friends can come in, and Rapunzel can go out. Nobody has to climb her hair! Goodnight, Rapunzel!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Far out in space flies a comet, a tiny ball of ice. On it stands a very tall tower. It has no stairs and no door, just one window at the very top.',
  '“Rapunzel, Rapunzel, let down your hair!” calls Mother Moonwick. Down falls long, glowing hair. It’s so long and strong that she climbs up it like a rope.',
  'Mother Moonwick worries. She ties pillows on the table corners so that Rapunzel won’t bump into them. “Just in case,” she says.',
  'Mother Moonwick loves Rapunzel, but she is scared of the big world. Rapunzel wishes for friends and real flowers.',
  'One day, {name} and Lumi the fox float by in a balloon. “Hello up there!” Rapunzel laughs. “Visitors!”',
  'Then Prince Aldo, who loves stars, calls out, “Rapunzel, let down your hair!” He climbs up to play too.',
  'Aldo has a telescope, which makes faraway things look close. Rapunzel looks through it and sees a meadow, a market and the sea! {name} writes a list of places to go.',
  'How can Rapunzel get down? The friends have a plan. Every visit, they bring a ribbon, and Rapunzel ties them all together into a long ladder.',
  'But Mother Moonwick finds the ladder. “No! The world is too big. You might get hurt, or forget me!”',
  'Bandages fall out of her pocket. {name} picks them up. “I got lost once,” says Mother Moonwick. “I was small. Nobody held my hand.”',
  'Rapunzel holds her hands. “I love you. I will always come home. But I need to see the world.”',
  '{name} has an idea. “Come with us! We’ll hold your hands the whole way, so you can’t get lost.” Mother Moonwick nods slowly.',
  'Mother Moonwick packs three pillows, an umbrella and a frying pan. “Just in case!” But they are much too heavy. In the end, she takes one bandage.',
  'Down the ribbon ladder they go, together. Rapunzel sniffs a real flower. Mother Moonwick smiles. “It’s lovely.”',
  'Whoops! Mother Moonwick trips and lands in the grass. Everyone stops. Then she laughs. “It was only a bump!” The world isn’t so scary after all.',
  'Rapunzel has an empty flowerpot. Lumi finds a little daisy. In it goes, with real soil! Now the pot isn’t empty.',
  'Everyone helps build a big, round door in the tower, with a bell and a welcome mat. Even Mother Moonwick helps.',
  'Now friends can come in, Rapunzel can go out, and nobody has to climb her hair! Goodnight, Rapunzel!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a tiny comet that sails slowly through the stars, there stands a very tall tower. It has no stairs and no door, just one little window at the very top.',
  '“Rapunzel, Rapunzel, let down your hair!” calls Mother Moonwick every morning. Down tumbles long, golden hair that glows like a comet’s tail, and up she climbs with a basket of bread.',
  'Mother Moonwick worries. She puts pillows on the table corners. She blows on the soup, and then on the cold milk. “Just in case,” she says.',
  'Mother Moonwick loves Rapunzel very much, but she is scared of the big world. So Rapunzel stays in the tower, wishing she could smell real flowers and have friends to play with.',
  'One day, {name} and Lumi the fox float past in a little balloon and land on the windowsill. “Hello up there!” Rapunzel laughs and claps. “Real visitors! Come in, come in!”',
  'Later, a young prince called Aldo walks by with his telescope, looking at the stars. He has heard the rhyme, so he calls, “Rapunzel, Rapunzel, let down your hair!” and climbs up to say hello.',
  'Aldo lets Rapunzel look through his telescope. She sees a meadow, a market and the sea! {name} helps her write a list of places to go. It’s a very long list.',
  'Soon the friends have a plan. Every time they visit, they bring one long ribbon, and Rapunzel ties them together, knot by knot, into a ribbon ladder.',
  'But one morning, Mother Moonwick finds the ribbon ladder under the bed. “No!” she cries. “The world is too big. You might get hurt. You might forget all about me!”',
  'Bandages fall out of her pocket. {name} picks them up. “Did you get hurt once?” asks {name}. “I got lost once,” says Mother Moonwick. “I was very small. Nobody held my hand.”',
  'Rapunzel takes her hands gently. “I love you, Mother Moonwick. I will always come home to you. But I need to see the world, just a little bit.”',
  '{name} has an idea. “Why don’t you come with us? We’ll hold your hands the whole way down.” Mother Moonwick takes a big breath, and nods.',
  'Mother Moonwick packs three pillows, an umbrella and a frying pan. “Do we need the pan?” asks Rapunzel. “Just in case!” In the end, she takes one bandage.',
  'So down the ribbon ladder they all go, slowly and together. At the bottom, Rapunzel sniffs her very first real flower. Mother Moonwick looks around and smiles. “Oh. It’s lovely.”',
  'Whoops! Mother Moonwick trips and lands in the grass. Everyone stops. It’s the thing she has always been scared of. Then she laughs. “It was only a bump!”',
  'Rapunzel has a flowerpot that has always been empty. She fills it with real soil. {name} and Lumi find a little daisy that wants a new home. In it goes!',
  'Then everybody helps to build a big, round door at the bottom of the tower, with a jingly bell and a welcome mat that says COME IN.',
  'Now friends can come and go whenever they like, and nobody ever has to shout about hair again. Rapunzel and Mother Moonwick wave from their new door. Goodnight!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a tiny comet that sails slowly through the stars, there stands a very tall tower made of moonstone. It has no stairs and no door, just one little window at the very top.',
  '“Rapunzel, Rapunzel, let down your hair!” calls Mother Moonwick every morning. Down tumbles long, golden hair that glows like a comet’s tail, and up she climbs with a basket of warm bread and honey.',
  'Mother Moonwick is a very careful person. She ties pillows to the corners of the table. She blows on the soup, and then on the salad. “Just in case,” she says, giving Rapunzel a second scarf.',
  'Mother Moonwick loves Rapunzel very much, but she is scared of the big world and all its bumps and bruises. So Rapunzel stays in the tower, wishing she could smell real flowers and have friends to play with.',
  'One day, {name} and Lumi the fox float past in a little striped balloon and land on the windowsill. “Hello up there!” Rapunzel laughs and claps. “Real visitors! Come in, come in!”',
  'Later, a young prince called Aldo walks by with his telescope, looking at the stars. He has heard the rhyme, so he calls, “Rapunzel, Rapunzel, let down your hair!” and climbs up, a little out of breath, to say hello.',
  'Aldo sets up his telescope at the window, and Rapunzel looks. She sees a meadow, all yellow and pink. She sees a market, and the sea, and a dog chasing its tail. {name} writes a list for her.',
  'Soon the friends have a plan. Every time they visit, they bring one long ribbon, and Rapunzel ties them together, knot by careful knot, into a rainbow ribbon ladder.',
  'But one morning, Mother Moonwick finds the ribbon ladder hidden under the bed. “No!” she cries. “The world is too big. You might get hurt. You might forget all about me!”',
  'Bandages tumble out of her pockets, dozens of them. {name} helps to pick them up. “Did something happen once?” It’s quiet for a bit. “I got lost,” says Mother Moonwick. “I was smaller than you, and nobody was holding my hand.”',
  'Rapunzel takes her hands gently. “I love you, Mother Moonwick, and I always will. I will always come home to you. But I need to see the world, just a little bit.”',
  '{name} has an idea. “Why don’t you come with us? Then you can see it too. We’ll hold your hands the whole way down.” Mother Moonwick takes a big, wobbly breath, and nods.',
  'First, Mother Moonwick has to pack. She packs three pillows, two umbrellas and a frying pan. One by one, Rapunzel gently puts the things back. In the end, Mother Moonwick takes just one bandage.',
  'So down the ribbon ladder they all go, slowly and together, one step at a time. At the bottom, Rapunzel sniffs her very first real flower. Mother Moonwick looks around and smiles. “Oh. It’s lovely.”',
  'Then Mother Moonwick steps on her own scarf. Whoops! Down she goes, bump, into the long grass. Nobody moves. She looks at the small scrape on her knee. “Is that all it is?” she says. “A BUMP?”',
  'Rapunzel has brought down her flowerpot, which has never had a flower in it. {name} fills it with real, crumbly soil, and Lumi digs up a small daisy, roots and all. “It’ll need plenty of sun,” says Mother Moonwick.',
  'Then everybody helps to build a big, round door at the bottom of the tower, with a jingly bell, a little round window and a welcome mat that says COME IN.',
  'Now friends can come and go whenever they like, and nobody ever has to shout about hair again. Rapunzel and Mother Moonwick wave from their new door as the comet sails on. Goodnight!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a tiny comet that sails slowly through the stars, there stands a very tall tower made of moonstone. It has no stairs and no door, just one little window at the very top, with a flowerpot that has never grown a flower.',
  '“Rapunzel, Rapunzel, let down your hair!” calls Mother Moonwick every morning. Down tumbles long, golden hair that glows like a comet’s tail, and up she climbs with a basket of warm bread and honey.',
  'Mother Moonwick is a very careful person. She ties pillows to the corners of the table. She blows on the soup, and then on the salad. “Just in case,” she says, giving Rapunzel a second scarf, indoors, in the summer.',
  'Mother Moonwick loves Rapunzel very much, but she is scared of the big world and all its bumps and bruises and strangers. So Rapunzel stays in the tower, wishing she could smell real flowers and have friends to play with.',
  'One day, {name} and Lumi the fox float past in a little striped balloon and bump gently onto the windowsill. “Hello up there!” Rapunzel laughs and claps. “Real visitors! Come in, come in!”',
  'Later, a young prince called Aldo walks by with his telescope, looking at the stars. He has heard the rhyme, so he calls, “Rapunzel, Rapunzel, let down your hair!” and climbs up, a little out of breath, to say hello.',
  'Aldo sets up his telescope at the window, and Rapunzel looks. She sees a meadow, all yellow and pink. She sees a market, and the sea, and a dog chasing its tail. {name} writes a list for her: things to smell, things to climb, dogs to meet.',
  'Soon the friends have a plan. Every time they visit, they bring one long ribbon, and Rapunzel ties them together, knot by careful knot, into a rainbow ribbon ladder that grows a little longer every day.',
  'But one morning, Mother Moonwick finds the ribbon ladder hidden under the bed. “No!” she cries, her hands shaking. “The world is too big. You might get hurt. You might forget all about me!”',
  'Bandages tumble out of her pockets, dozens of them. {name} helps to pick them up. “Did something happen once?” It’s quiet for a bit. “I got lost,” says Mother Moonwick. “I was smaller than you, and nobody was holding my hand.” She has never told anyone before.',
  'Rapunzel takes her hands gently. “I love you, Mother Moonwick, and I always will. I will always come home to you. But I need to see the world, just a little bit, with my own eyes.”',
  '{name} has an idea. “Why don’t you come with us? Then you can see it too, and you won’t have to worry. We’ll hold your hands the whole way down.” Mother Moonwick takes a big, wobbly breath, and nods.',
  'First, Mother Moonwick has to pack. She packs three pillows, two umbrellas and a frying pan. One by one, Rapunzel gently puts the things back. In the end, Mother Moonwick takes just one bandage, and Rapunzel’s hand.',
  'So down the ribbon ladder they all go, slowly and together, one step at a time. At the bottom, Rapunzel sniffs her very first real flower and sneezes with joy. Mother Moonwick looks around and smiles. “Oh. It’s lovely.”',
  'Then Mother Moonwick steps on her own scarf. Whoops! Down she goes, bump, into the long grass. Nobody moves. She looks at the small scrape on her knee. “Is that all it is?” she says. “A BUMP?” And she laughs, and laughs.',
  'Rapunzel has brought her old flowerpot down with her. {name} fills it with real, crumbly soil, and Lumi digs up a small daisy, roots and all. Mother Moonwick pats it down. “It’ll need sun,” she says, “and a bit of wind, too, to make it strong.”',
  'Then everybody helps to build a big, round door at the bottom of the tower, with a jingly bell, a little round window and a welcome mat that says COME IN, in Rapunzel’s best curly writing.',
  'Now friends can come and go whenever they like, and nobody ever has to shout about hair again. Rapunzel and Mother Moonwick wave from their new door as the comet sails gently on through the stars. Goodnight!',
];

export default {
  id: 'rapunzel-and-the-comet-tower',
  title: 'Rapunzel and the Comet Tower',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'Rapunzel', origin: 'The Brothers Grimm, Germany, 1812' },
  blurb:
    'Rapunzel lives at the top of a doorless tower on a comet, and {name} and Lumi help her build a ribbon ladder and a brave plan to see the world.',
  lesson:
    'Loving someone means helping them grow, and big worries feel smaller when you face them holding hands.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: deep indigo and violet skies, a pale moonstone tower on a small sailing comet, warm golden light from Rapunzel’s glowing hair, rainbow ribbons, rounded friendly shapes and a calm, cozy mood. Lumi is a small orange fox with a softly glowing tail. Mother Moonwick is a round, worried, kindly old woman, never a witch.',
  scenes: [
    'A tall moonstone tower with no door on a tiny comet sailing through the stars; one window at the top.',
    'Mother Moonwick at the bottom calling up; long glowing golden hair tumbling down from the window.',
    'Mother Moonwick in the round tower room, wrapping pillows around the corners of a table and testing soup with a tiny spoon; Rapunzel with a scarf, a second scarf and a cushion tied on.',
    'Rapunzel at the window, gazing out wistfully at the stars and an empty flowerpot.',
    'The child and Lumi in a little striped balloon, landing on the windowsill; Rapunzel clapping.',
    'Prince Aldo with a telescope, climbing up the glowing hair.',
    'Rapunzel looking through Aldo’s telescope at the window, a circle of view showing a flowery meadow, a market and the sea; the child writing a list on a long strip of paper.',
    'Rapunzel tying rainbow ribbons into a ladder while the child and Lumi hand her more.',
    'Mother Moonwick holding up the ribbon ladder, looking frightened.',
    'Mother Moonwick sitting on the edge of the bed with bandages spilling from her pocket, the child gently picking them up; the ribbon ladder in her lap.',
    'Rapunzel gently holding Mother Moonwick’s hands.',
    'Everyone climbing down the ribbon ladder together, the child and Rapunzel holding Mother Moonwick’s hands.',
    'Mother Moonwick at the window with a mountain of luggage: an umbrella, a frying pan, three pillows and a bathtub plug; the child, Rapunzel and Lumi gently putting things back.',
    'Rapunzel sniffing a real flower in a starry meadow; Mother Moonwick smiling.',
    'Mother Moonwick sitting in the long grass where she has tripped, a small scrape on her knee, laughing in surprise; Rapunzel putting the one bandage on, the child and Lumi close by.',
    'Rapunzel, the child and Mother Moonwick potting a small wild daisy into the old empty flowerpot from the window; petals and sunlight, Lumi holding a little trowel.',
    'Everyone building a round door with a bell and a COME IN welcome mat.',
    'Rapunzel and Mother Moonwick waving from the new door as the comet sails on; the child yawning.',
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
      ask: 'What should {name} and Rapunzel do first: braid her long glowing hair, or play hide-and-seek in the tower?',
      options: [
        {
          icon: '💇',
          label: 'Braid her hair',
          line: '{name} helps braid Rapunzel’s long glowing hair. It takes ages, and they giggle the whole time.',
        },
        {
          icon: '🙈',
          label: 'Hide-and-seek',
          line: '{name} hides under Rapunzel’s hair. It’s the best hiding place ever, until Lumi’s tail pokes out.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What ribbon should {name} bring for the ladder: a sparkly gold one, or a sky blue one?',
      options: [
        {
          icon: '✨',
          label: 'Sparkly gold',
          line: '{name} brings a sparkly gold ribbon, and Rapunzel ties it on with a big bow.',
        },
        {
          icon: '🎀',
          label: 'Sky blue',
          line: '{name} brings a ribbon as blue as the sky, and Rapunzel ties it on with a big bow.',
        },
      ],
    },
  ],
} satisfies StarterStory;
