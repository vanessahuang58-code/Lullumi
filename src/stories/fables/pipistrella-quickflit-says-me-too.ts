import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Wings out! Paws out!',
  'Hi, Pipistrella!',
  'Wings? Me too!',
  'Fur? Me too!',
  'No birds! Fur!',
  'No fur! Wings!',
  'Help! Little Morsel!',
  'Too dark! Too high!',
  'Not on our team!',
  'I am a bat.',
  'One team, {name}!',
  'Ping, ping, PING!',
  'Rope! Lanterns!',
  'Wheee! Safe!',
  'Just a bat.',
  'Me too? You too!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is by the sea. Two teams on a rock save people. The birds shout, “Wings out!” The furry animals shout, “Paws out!”',
  'Pipistrella is a tiny bat with very big ears. She wants to be on a team so much! So she says “Me too!” to everything.',
  '“Our team is just for wings,” say the birds. “I have wings! Me too!” says Pipistrella. They give her a feather badge.',
  '“Our team is just for fur,” say the furry animals. “I have fur! Me too!” says Pipistrella. They give her a paw badge.',
  'Now she’s on both teams! But a weasel is at the door of the fur team. “No birds in here!” So she hides her wings. “Look at my fur!”',
  'Another weasel is at the door of the bird team. “No fur in here!” So she shows him her wings. “Look, I can fly!”',
  'Ring, ring! Help! A baby puffin named Morsel is lost in Hollerby Cave! And the sea is coming in.',
  'It’s dark in the cave, and the birds can’t see. It’s high up, and the furry animals can’t get in. They all start to fight.',
  '“I can fly, AND I can find my way in the dark!” says Pipistrella. “But you’re not on our team,” they say. “You’re on theirs!”',
  '“What are you really?” asks {name}. Pipistrella takes off both badges. “I’m a bat,” she says. “I’m not a bird, and I’m not like them. I’m just me.”',
  '“Then let’s make ONE team, for everybody!” says {name}. “Wings, paws, everybody, GO!”',
  'Pipistrella flies into the dark cave. Ping, ping! Her big ears help her find the way. PING! There’s Morsel!',
  'The birds fly up with a rope. The furry animals hold the end of it. The weasels hold up some lights.',
  'Morsel gets in a basket, and slides down the rope. Wheee! Morsel is safe! They all cheer.',
  '“So you’re a bat,” say the weasels. “Yes, just a bat,” says Pipistrella. “We need a bat!” they say. “You’re on our team.”',
  'Now there’s just one team, and there’s room for everyone! “Me too?” asks Pipistrella. “You too!” they all shout.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Gannet Rock has two rescue teams. The Feather Patrol shouts, “Wings out!” The Fur Force shouts, “Paws out!” They never work together.',
  'Pipistrella Quickflit is a tiny bat with enormous ears. She wants a team badge so much that she says “Me too!” to everything.',
  '“Feather Patrol is only for wings,” says Commander Vane the gannet. “Wings? Me too!” says Pipistrella, and gets a feather badge.',
  '“Fur Force is only for fur,” says Sergeant Merrow the otter. “Fur? Me too!” says Pipistrella, and gets a paw badge.',
  'Corwen the weasel guards the Fur Force door. “No birds!” Pipistrella hides her wings. “Bird? Look at my fur!”',
  'Pudsey the weasel guards the Feather Patrol tower. “No furry things!” Pipistrella spreads her wings. “Furry? Look at my wings!”',
  'Then the alarm rings. Morsel the baby puffin has gone exploring in Hollerby Cave, and the tide is coming in!',
  'At the cave, the birds bump about in the dark. The beasts can’t reach the high cave mouth. Both teams argue. Neither team can save Morsel alone!',
  '“I can fly AND find things in the dark!” says Pipistrella. But everyone says, “You’re not on our team. You’re on theirs!”',
  '{name} asks, “Pipistrella, what are you really?” She takes off both badges. “I’m a bat. Not a bird, not a beast. Just me.”',
  '“Then let’s make one team for everyone,” says {name}. Roll call! Bat, gannets, otters, weasels. “Wings, paws, everybody, GO!”',
  'Pipistrella flies into the dark cave. Ping… ping… PING! Her ears find Morsel on a rocky ledge. “Hello. I’m exploring.” Bats make a little sound, and listen for it to bounce back. That’s how she found Morsel in the dark!',
  'The gannets fly a rope up to the cave. The otters hold the other end. The weasels hold up lanterns.',
  'Morsel climbs into a basket and slides down the rope over the water. Wheee! Everyone cheers. Morsel is safe.',
  'Corwen and Pudsey look at Pipistrella. “So you’re a bat.” “Just a bat,” she says. “Then welcome to the team.”',
  'Now Gannet Rock has one team with one bat badge. “No job too small, there’s room for all!” “Me too?” “You too!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Gannet Rock has two rescue teams. The Feather Patrol has binoculars and shouts, “Wings out!” The Fur Force has spades and shouts, “Paws out!” They never, ever work together.',
  'Pipistrella Quickflit is a tiny bat with enormous ears. She wants a team badge so badly that she says “Me too!” to whatever anybody says. Even “I like worms.”',
  '“Feather Patrol is only for wings,” says Commander Vane the gannet. “Wings? Me too!” says Pipistrella, flapping hard. She gets a shiny feather badge.',
  '“Fur Force is only for fur,” says Sergeant Merrow the otter. “Fur? Me too!” says Pipistrella, fluffing up. She gets a shiny paw badge too.',
  'Corwen the weasel guards the Fur Force den. “No birds allowed!” Pipistrella quickly folds her wings away. “Bird? Me? Look at all my lovely fur!” Corwen lets her in.',
  'Pudsey the weasel guards the Feather Patrol tower. “No furry things allowed!” Pipistrella spreads her wings wide. “Furry? Me? Look at my wings!” Pudsey lets her in.',
  'Then the alarm bell rings. CLANG! Morsel the baby puffin has gone exploring in Hollerby Cave, and the tide is coming in! Both teams race to the beach.',
  'At the cave, the Feather Patrol flies in and bumps about in the dark. Bonk! The Fur Force can’t reach the cave mouth, high above the water. Both teams start to argue.',
  '“I can help! I can fly AND find things in the dark!” says Pipistrella. But Vane says, “You’re Fur Force!” Merrow says, “You’re Feather Patrol!” Nobody wants her.',
  'Then {name} asks, “Pipistrella, what are you really?” It goes very quiet. She takes off both badges. “I’m a bat. Not a bird, not a beast. I just wanted a team.”',
  '“Then let’s make one team, for everyone,” says {name}. Roll call! Pipistrella, finder. Gannets, rope carriers. Otters, rope holders. Weasels, lantern holders. “Wings, paws, everybody, GO!”',
  'Pipistrella zooms into the dark cave. Ping… ping… PING! Her big ears hear the echoes and find Morsel on a rocky ledge, holding a crab. “Hello. I’m exploring.”',
  'The gannets fly a long rope up to the cave mouth. The otters swim the other end to the beach and hold tight. The weasels hold the lanterns high.',
  'Pipistrella helps Morsel into a basket on the rope. Wheee! Down slides Morsel, over the waves, onto the sand. Everybody cheers, wings and paws together.',
  'Corwen and Pudsey look at Pipistrella. “So you’re not a mouse,” says Corwen. “And not a bird,” says Pudsey. “Just a bat,” she says. “Then welcome to the team.”',
  'Now Gannet Rock has one big team, and Pipistrella has one badge shaped like a bat. “No job too small, there’s room for all!” “Me too?” asks Pipistrella. “You too!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Gannet Rock has two rescue teams. The Feather Patrol has binoculars and shouts, “Wings out!” The Fur Force has spades and shouts, “Paws out!” They never, ever work together, not even on Tuesdays.',
  'Pipistrella Quickflit is a tiny bat with enormous ears. She wants a team badge so badly that she says “Me too!” to whatever anybody says. Even “I like worms.” Even “I’m scared of puddles.”',
  '“Feather Patrol is only for wings,” says Commander Vane the gannet. “Wings? Me too!” says Pipistrella, flapping as hard as she can. She gets a shiny feather badge.',
  '“Fur Force is only for fur,” says Sergeant Merrow the otter. “Fur? Me too!” says Pipistrella, fluffing herself up. She gets a shiny paw badge too, and pins it on the other side.',
  'Corwen the weasel guards the Fur Force den. “No birds allowed!” Pipistrella quickly folds her wings away. “Bird? Me? Look at all my lovely fur!” Corwen sniffs, then lets her in.',
  'Pudsey the weasel guards the Feather Patrol tower. “No furry things allowed!” Pipistrella spreads her wings wide. “Furry? Me? Just look at these wings!” Pudsey squints, then lets her in.',
  'Then the alarm bell rings. CLANG! CLANG! Morsel the baby puffin has gone exploring in Hollerby Cave, and the tide is coming in! Both teams race to the beach.',
  'At the cave, the Feather Patrol flies in and bumps about in the dark. Bonk! Ouch! The Fur Force can’t reach the cave mouth, high above the water. Both teams start to argue.',
  '“I can help! I can fly AND find things in the dark!” says Pipistrella. But Vane says, “You’re Fur Force!” Merrow says, “You’re Feather Patrol!” And the weasels say, “She fibbed to us both!”',
  'Then {name} asks, “Pipistrella, what are you really?” It goes very quiet. She takes off both badges. “I’m a bat. Not a bird, not a beast. I just wanted a team so much.”',
  '“Then let’s make one team, for everyone,” says {name}. Roll call! Pipistrella, finder. Gannets, rope carriers. Otters, rope holders. Weasels, lantern holders. “Wings, paws, everybody, GO!”',
  'Pipistrella zooms into the dark cave. Ping… ping… PING! Her big ears catch the echoes and find Morsel on a rocky ledge, cuddling a crab. “Hello,” says Morsel. “I’m exploring.”',
  'The gannets fly a long rope up to the cave mouth. The otters swim the other end to the beach and hold on tight. The weasels hold the lanterns high so everyone can see.',
  'Pipistrella helps Morsel into a basket on the rope. Wheee! Down slides Morsel, over the waves, onto the soft sand. Everybody cheers, wings and paws, all together.',
  'Corwen and Pudsey look hard at Pipistrella. “So you’re not a mouse,” says Corwen. “And not a bird,” says Pudsey. “Just a bat,” she says. They grin. “Then welcome to the team.”',
  'Now Gannet Rock has one big team, and Pipistrella has one badge, shaped exactly like a bat. “No job too small, there’s room for all!” “Me too?” asks Pipistrella. “You too!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Gannet Rock has two rescue teams. The Feather Patrol has binoculars and a lookout tower, and shouts, “Wings out!” The Fur Force has spades and a rowing boat, and shouts, “Paws out!” They never, ever work together.',
  'Pipistrella Quickflit is a tiny bat with enormous ears that hear everything. She wants a team badge so badly that she says “Me too!” to whatever anybody says. Even “I like worms.” Even “I’m scared of puddles.”',
  '“Feather Patrol is only for wings,” says Commander Vane the gannet, very sternly. “Wings? Me too!” says Pipistrella, flapping as hard as she possibly can. She gets a shiny feather badge.',
  '“Fur Force is only for fur,” says Sergeant Merrow the otter, polishing his spade. “Fur? Me too!” says Pipistrella, fluffing herself up. She gets a shiny paw badge too, and pins it on her other side.',
  'Corwen the weasel guards the Fur Force den, and he does not like birds. “No birds allowed!” Pipistrella quickly folds her wings away. “Bird? Me? Look at all my lovely fur!” Corwen sniffs, then lets her in.',
  'Pudsey the weasel guards the Feather Patrol tower, and she does not like furry things. “No fur allowed!” Pipistrella spreads her wings wide. “Furry? Me? Just look at these wings!” Pudsey squints, then lets her in.',
  'Then the alarm bell rings. CLANG! CLANG! Morsel the baby puffin has gone exploring in Hollerby Cave, and the tide is creeping in! Both teams race down to the beach, elbowing each other the whole way.',
  'At the cave, the Feather Patrol flies inside and bumps about in the dark. Bonk! Ouch! Sorry! The Fur Force can’t reach the cave mouth, high above the water. So both teams stand on the sand and argue.',
  '“I can help! I can fly AND find things in the dark!” says Pipistrella. But Vane says, “You’re Fur Force!” Merrow says, “You’re Feather Patrol!” And the weasels say, “She fibbed to both of us!”',
  'Then {name} asks, “Pipistrella, what are you really?” It goes very quiet, except for the waves. She takes off both badges. “I’m a bat. Not a bird, not a beast. I just wanted a team so much.”',
  '“Then let’s make one team, for everyone,” says {name}. Roll call! Pipistrella, finder. Gannets, rope carriers. Otters, rope holders. Weasels, lantern holders. Everyone together: “Wings, paws, everybody, GO!”',
  'Pipistrella zooms into the dark cave. Ping… ping… PING! Her big ears catch the echoes bouncing off the rocks, and find Morsel on a high ledge, cuddling a crab. “Hello,” says Morsel. “I’m exploring.”',
  'The gannets fly a long rope up to the cave mouth. The otters swim the other end to the beach and hold on tight. The weasels hold the lanterns high, so the whole rope glows in the dusk.',
  'Pipistrella helps Morsel into a basket hooked on the rope. Wheee! Down slides Morsel, over the splashing waves, onto the soft sand. Everybody cheers, wings and paws, all mixed up together.',
  'Corwen and Pudsey look hard at Pipistrella. “So you’re not a mouse,” says Corwen. “And you’re not a bird,” says Pudsey. “Just a bat,” she says honestly. They grin. “Then welcome to the team.”',
  'Now Gannet Rock has one big team, and Pipistrella has one badge, shaped exactly like a bat, which is exactly what she is. “No job too small, there’s room for all!” “Me too?” asks Pipistrella. “You too!”',
];

export default {
  id: 'pipistrella-quickflit-says-me-too',
  title: 'Pipistrella Quickflit Says Me Too',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes', 'shout-along'],
  source: {
    tale: 'The Birds, the Beasts, and the Bat + The Bat And The Weasels',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Pipistrella the bat says “Me too!” to the Feather Patrol and “Me too!” to the Fur Force, and fibs her way past two grumpy weasel guards. Then a puffin chick is lost in a dark cave, and {name} asks the question that turns two squabbling squads into one.',
  lesson:
    'Switching sides to fit in leaves you with no friends; be honestly you, and there is room for everyone.',
  artStyle:
    'Bold, bright cut-paper collage with torn-paper waves and printed textures, like an action-packed rescue comic: Gannet Rock, a craggy island with a striped lookout tower, a grassy den with a round wooden door, a red rowing boat, a sandy beach and Hollerby Cave, a dark arch high above teal water. Palette of sea teal, tomato red, sunshine yellow, slate grey and inky black for the cave. Pipistrella Quickflit is a tiny brown bat with enormous pink-lined ears and leathery wings, wearing a feather badge on one side and a paw badge on the other until she takes them off; at the end she wears one small round badge shaped like a bat. Commander Vane is a white gannet with yellow head and binoculars; Sergeant Merrow is a sleek otter with a tiny spade and a whistle; Corwen is a slim grey weasel in a doorman’s cap, Pudsey a ginger weasel with a clipboard; Morsel is a fluffy grey puffin chick in a too-big orange life vest, always holding a small red crab.',
  scenes: [
    'Gannet Rock: the Feather Patrol by their lookout tower, the Fur Force by their den, both shouting their catchphrases; the child with a whistle.',
    'Pipistrella the tiny bat saying “Me too!” to everyone, including a worm-loving mole.',
    'Commander Vane handing Pipistrella a feather badge while she flaps very hard.',
    'Sergeant Merrow handing Pipistrella a paw badge while she fluffs up.',
    'Corwen the weasel at the den door, squinting; Pipistrella hiding her wings and showing her fur.',
    'Pudsey the weasel at the tower door; Pipistrella spreading her wings wide.',
    'The alarm bell clanging; both teams racing to the beach; tiny Morsel far off in a cave mouth.',
    'Birds bumping in the dark cave; otters and rabbits staring up at the high cave mouth; both teams arguing.',
    'Pipistrella offering to help; both leaders and both weasels pointing at her badges.',
    'The child asking a quiet question; Pipistrella holding both badges in her wings.',
    'A roll call line-up: bat, gannets, otters, weasels and the child, everyone with their job.',
    'Pipistrella in the dark cave, echo rings drawn around her ears, finding Morsel with a crab.',
    'Gannets flying a rope up; otters holding it at the beach; weasels holding glowing lanterns.',
    'Morsel sliding down the rope in a basket over the waves; everyone cheering.',
    'Corwen and Pudsey grinning at Pipistrella, who simply says “Just a bat.”',
    'One big team photo on the beach, Pipistrella wearing a little bat badge, everyone shouting “You too!”',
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
      ask: 'How should {name} get to Hollerby Cave fast?',
      options: [
        {
          icon: '🚣',
          label: 'Hop in the boat',
          line: '{name} hops into the rowing boat. Splash, splash!',
        },
        {
          icon: '🏃',
          label: 'Run along the sand',
          line: '{name} runs along the sand. Thud, thud!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What job should {name} do on the new team?',
      options: [
        {
          icon: '📣',
          label: 'Blow the whistle',
          line: '{name} blows the whistle. PHWEEE! Off they go!',
        },
        {
          icon: '🪢',
          label: 'Hold the rope',
          line: '{name} grabs the end of the rope. Off they go!',
        },
      ],
    },
  ],
} satisfies StarterStory;
