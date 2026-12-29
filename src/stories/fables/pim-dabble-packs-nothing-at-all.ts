import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'All aboard, {name}!',
  'A clock. Bong.',
  'Pim packs nothing.',
  'A cheese story.',
  'Uh-oh. Glug.',
  'Wade, wade. Bong.',
  'Too heavy. Bye, hats.',
  'Hum, hum. No sock.',
  'No supper. Hm.',
  '“Tell it!” says {name}.',
  'Soup. A bed.',
  'Soggy friends.',
  'Sing for soup!',
  '“It is in here.”',
  'Plenty. Blub.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A boat was going to an island. Everyone took lots of things with them. {name} got on last.',
  'The Admiral was a walrus with a very big clock. Madame Fifi was a flamingo with forty hats. The pig had a bank full of coins. It was bigger than the pig!',
  'Pim the wombat had nothing. “Where are your things?” asked {name}. “In here,” said Pim. She pointed to her head. “I lose all the rest.”',
  'On the way, Pim told {name} a story. It was about a cheese that rolled all the way to the moon! {name} loved it.',
  'Then the boat got stuck, and it began to sink. It went down very slowly. It took all day. So everyone was safe.',
  'They walked through the water to the beach. The walrus carried the clock. Bong! It was so heavy. Pim had nothing to carry.',
  'It was a long way to town. The walrus had to leave the clock. The wind took the hats. The bank got stuck in the sand.',
  'Pim just walked and hummed. She lost a sock. That was all she had to lose! So that was fine.',
  'They got to the town. Pim and {name} were hungry, but they had no money. “Tell them the cheese story!” said {name}.',
  'So Pim told it. The baker stopped to listen. Even a goat stopped to listen!',
  '“That was such a good story!” said the baker. “I’ll give you supper for it.” They got soup, and bread, and a bed!',
  'The others got there when it was dark. They were wet and hungry. All they had left was one hat.',
  '“Sit down,” said Pim. “I’ll teach you a song about soup. You can sing it to the baker.” So they all got soup too!',
  '“All my things are gone,” said the walrus. “Mine aren’t,” said Pim. “They’re in my head. You can’t lose a story or a song in the sea!”',
  '{name} went home with one story and one song. That was a lot! And the clock? A crab lives in it now.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The ferry Soggy Crumpet was leaving for Moonpenny Island. Everyone brought luggage. {name} got on last.',
  'The Admiral, a walrus, brought a grandfather clock. Bong. Madame Fifi, a flamingo, brought forty hats. The pig brought a piggy bank bigger than a pig.',
  'Pim Dabble the wombat brought nothing. “Where is your luggage?” asked {name}. Pim tapped her own head. “In here. I lose everything else.”',
  'On the way, Pim told {name} a story about a cheese that rolled to the moon. It was a good story. {name} kept it.',
  'Then the Soggy Crumpet sat on a sandbank and sank. Slowly. It took all afternoon. “Everybody off,” said the captain. It was so slow that nobody got hurt.',
  'Everyone waded to the beach with their things. The walrus carried the clock. Bong. Pim carried nothing. She waved at a crab.',
  'It was a long walk to town. The walrus put the clock down. The wind took the hats. The piggy bank sank in the sand.',
  'Pim walked. She hummed. She lost her one sock. That was all she had to lose. That was fine. She had nothing heavy, and nothing to worry about.',
  'In the town, nobody knew Pim. Pim had no coins for supper. “Tell the cheese one,” said {name}.',
  'So Pim stood on a bucket and told the cheese one. The baker stopped. A goat stopped chewing.',
  '“A story like that is worth a supper,” said the baker. Soon Pim and {name} had soup, bread and a bed.',
  'After dark, the others came. They were soggy. They had no clock and no piggy bank. They had one hat. They looked at the soup. They had nothing left to pay for supper with.',
  '“Sit down,” said Pim. “I will teach you a song about soup. Then you can sing for yours.” Everyone got soup.',
  '“All my things are gone,” said the walrus. “Mine cannot go,” said Pim. “They are in here. What you know does not sink.”',
  '{name} went home with no luggage. Just one story and one song. That was plenty. A crab moved into the clock. Blub.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The ferry Soggy Crumpet was leaving for Moonpenny Island. It was a small ferry. Everyone brought luggage. It was a lot of luggage. {name} got on last.',
  'Admiral Blubberthwaite, a walrus, brought a grandfather clock. Bong. Madame Fifi, a flamingo, brought forty hats. Mr. Trotter, a pig, brought a piggy bank. It was bigger than Mr. Trotter.',
  'Pim Dabble brought nothing. Pim was a small, round wombat with one sock. “Where is your luggage?” asked {name}. Pim tapped her own head. “In here. I lose everything else.”',
  'On the way, Pim told {name} a story. It was about a cheese that rolled all the way to the moon. It was a very good story. {name} kept it.',
  'Then the Soggy Crumpet sat down on a sandbank. Then it sank. Slowly. It took all afternoon. The water came up to everyone’s knees. “Everybody off,” said the captain.',
  'Everyone waded to the beach with their things. The Admiral carried the clock. Bong. Madame Fifi carried forty hats. Pim carried nothing. She waved at a crab. {name} waved too.',
  'It was a long walk to town. The clock was heavy. The Admiral put it down “just for a moment.” The wind took the hats, one at a time. The piggy bank sank into the sand.',
  'Pim walked. She hummed. Somewhere on the beach she lost her one sock. That was all she had to lose. That was fine. {name} learned the tune.',
  'The town was called Scramblebury. Nobody there knew Pim. Pim had no coins for supper. Pim had no coins for anything. “Tell the cheese one,” said {name}.',
  'So Pim stood on a bucket and told the cheese one. A lamplighter stopped. A goat stopped chewing. The baker stopped with a tray of buns in the air.',
  '“A story like that is worth a supper,” said the baker. Soon Pim and {name} had soup, bread, a bed by the oven and a new sock. One sock.',
  'After dark, the others arrived. They were soggy. They had no clock. They had no piggy bank. They had one hat. They had nothing to pay for supper. They looked at the soup.',
  '“Sit down,” said Pim. “I will teach you a song. It is about soup. Then you can sing for yours.” The Admiral sang low. Madame Fifi sang high. Everyone got soup.',
  '“All my things are gone,” said the Admiral. “Mine cannot go,” said Pim. “They are in here. What you know goes where you go. It does not sink.”',
  '{name} went home with no luggage at all. Just one story about a cheese and one song about soup. That was plenty. A crab moved into the clock. Blub, it said.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The ferry Soggy Crumpet was leaving for Moonpenny Island. It was a small ferry. Everyone brought luggage. It was a lot of luggage. The captain, who was a duck, looked at it. {name} got on last.',
  'Admiral Horatio Blubberthwaite, a walrus, brought a grandfather clock. Bong. Madame Fifi Flamant, a flamingo, brought forty hats in forty boxes. Mr. Crispin Trotter, a pig, brought a piggy bank. It was bigger than Mr. Trotter.',
  'Pim Dabble brought nothing. Pim was a small, round wombat in a waistcoat with no buttons and one sock. “Where is your luggage?” asked {name}. Pim tapped her own head. “In here. I lose everything else.”',
  'On the way, Pim told {name} a story. It was about a cheese that rolled all the way to the moon and was not sorry. It was a very good story. It did not weigh anything. {name} kept it.',
  'Then the Soggy Crumpet sat down on a sandbank. Then it sank. Slowly. It took all afternoon. The water came up to everyone’s knees. “Everybody off,” said the captain. He did not seem surprised.',
  'Everyone waded to the beach with their things. The Admiral carried the clock on his back. Bong. Madame Fifi wore nine hats and carried the rest. Pim carried nothing. She waved at a crab. {name} waved too.',
  'It was a long walk to town. The clock was heavy. The Admiral put it down “just for a moment.” A wind came for the hats. It took them one at a time. The piggy bank sank into the sand and stayed there.',
  'Pim walked. She hummed. Somewhere along the beach she lost her one sock. That was all she had to lose. That was fine. {name} walked beside Pim and learned the tune.',
  'The town was called Scramblebury. It was market night, under both moons. Nobody there knew Pim. Pim had no coins for supper. Pim had no coins for anything. “Tell the cheese one,” said {name}.',
  'So Pim stood on an upturned bucket and told the cheese one. A lamplighter stopped. A goat stopped chewing. Mrs. Bunella Crust, the baker, stopped with a tray of buns in the air.',
  '“A story like that is worth a supper,” said Mrs. Crust. Soon Pim and {name} had soup, bread, a bed by the oven and a new sock. One sock. Pim said one was the right number.',
  'After dark, the others arrived. They were soggy. They had no clock. They had no piggy bank. They had one hat, and it was not a good one. They had nothing to pay for supper. They looked at the soup.',
  '“Sit down,” said Pim. “I will teach you a song. It is about soup. Then you can sing for yours.” The Admiral sang low. Madame Fifi sang high. Mr. Trotter hummed. Everyone got soup.',
  '“All my things are gone,” said the Admiral. “Mine cannot go,” said Pim. “They are in here. What you know goes where you go. It does not sink.” The Admiral thought about that for some time.',
  '{name} went home with no luggage at all. Just one story about a cheese and one song about soup. That was plenty. The hats were found later, on thirty-nine gulls. A crab moved into the clock. Blub, it said, on the hour.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The ferry Soggy Crumpet was leaving for Moonpenny Island. It was a small ferry. Everyone brought luggage. It was a lot of luggage. The captain, who was a duck, looked at it for a long time. He did not say anything. {name} got on last.',
  'Admiral Horatio Blubberthwaite, a walrus, brought a grandfather clock. Bong. Madame Fifi Flamant, a flamingo, brought forty hats in forty boxes. Mr. Crispin Trotter, a pig, brought a piggy bank. It was bigger than Mr. Trotter. He would not say what was in it.',
  'Pim Dabble brought nothing. Pim was a small, round wombat in a waistcoat with no buttons and one sock. “Where is your luggage?” asked {name}. Pim tapped her own head. “In here. I lose everything else.” She had once owned a suitcase. She did not know where.',
  'On the way, Pim told {name} a story. It was about a cheese that rolled all the way to the moon and was not sorry. It was a very good story. It did not weigh anything. It did not need a box. {name} kept it.',
  'Then the Soggy Crumpet sat down on a sandbank. Then it sank. Slowly. It took all afternoon. The water came up to everyone’s knees, except the flamingo’s. “Everybody off,” said the captain. He did not seem surprised. It was that sort of ferry.',
  'Everyone waded to the beach with their things. The Admiral carried the clock on his back. Bong. Madame Fifi wore nine hats and carried the rest. Mr. Trotter pushed the piggy bank. Pim carried nothing. She waved at a crab. {name} waved too.',
  'It was a long walk to town. The clock was heavy. The Admiral put it down “just for a moment.” A wind came for the hats. It took them one at a time, politely. The piggy bank sank into the sand and stayed there. Nobody said that was fine.',
  'Pim walked. She hummed. Somewhere along the beach she lost her one sock. That was all she had to lose. That was fine. {name} walked beside Pim and learned the tune. It was a tune about soup.',
  'The town was called Scramblebury. It was market night, under both moons, and everything smelled of buns. Nobody there knew Pim. Pim had no coins for supper. Pim had no coins for anything. “Tell the cheese one,” said {name}.',
  'So Pim stood on an upturned bucket and told the cheese one. A lamplighter stopped. A goat stopped chewing. Mrs. Bunella Crust, the baker, stopped with a tray of buns in the air. She held it there until the very end.',
  '“A story like that is worth a supper,” said Mrs. Crust. Soon Pim and {name} had soup, bread, a bed by the warm oven and a new sock. One sock. Pim said one was the right number. Mrs. Crust asked for the cheese one again.',
  'After dark, the others arrived. They were soggy. They had no clock. They had no piggy bank. They had one hat, and it was not a good one. They had nothing to pay for supper. They stood in a row and looked at the soup.',
  '“Sit down,” said Pim. “I will teach you a song. It is about soup. Then you can sing for yours.” The Admiral sang low. Madame Fifi sang high. Mr. Trotter hummed, because of the words. Everyone got soup. Some got seconds.',
  '“All my things are gone,” said the Admiral. “Mine cannot go,” said Pim. “They are in here. What you know goes where you go. It does not sink.” The Admiral thought about that for some time. Then he asked to learn the cheese one.',
  '{name} went home with no luggage at all. Just one story about a cheese and one song about soup. That was plenty. The hats were found later, on thirty-nine gulls. The gulls kept them. A crab moved into the clock. Blub, it said, on the hour. Pim lost the new sock by Tuesday.',
];

export default {
  id: 'pim-dabble-packs-nothing-at-all',
  title: 'Pim Dabble Packs Nothing At All',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'deadpan',
  touches: ['pile-up', 'small-outsmarts-big'],
  source: { tale: 'Simonides and the Shipwreck', origin: 'Phaedrus' },
  blurb:
    'A walrus packs a grandfather clock. A flamingo packs forty hats. Pim the wombat packs nothing, because Pim loses everything. Then the ferry sinks (slowly), and {name} finds out whose luggage was the best.',
  lesson:
    'The best treasure is what you know and can do, because nobody can take it and it never sinks.',
  artStyle:
    'Dry, understated picture-book art in flat gouache and cut-paper shapes with a little pencil line, wide calm compositions and tiny funny details. Palette of sea-glass green, sand, biscuit brown and tomato red, turning to lantern gold and deep teal for the market night under two small moons. Pim Dabble is a small, round, sandy-brown wombat in a patched mustard waistcoat with no buttons, wearing exactly one stripy sock (none after the beach walk, one new spotted sock at the end), always empty-handed and mildly pleased. Admiral Horatio Blubberthwaite is a huge walrus with a silver moustache and a tiny navy cap, carrying a tall grandfather clock. Madame Fifi Flamant is a tall pink flamingo with a tower of hatboxes and several hats on at once. Mr. Crispin Trotter is a neat pig in a bow tie pushing a pink piggy bank bigger than himself. The captain is a small unbothered duck in a peaked cap. Mrs. Bunella Crust the baker is a tall goose in a floury apron. The ferry is a stubby red boat named SOGGY CRUMPET. The child carries nothing but a jumper tied round the waist. Faces stay calm while the pictures show the trouble.',
  scenes: [
    'A stubby red ferry named SOGGY CRUMPET at a little dock, sitting very low under a mountain of luggage; a small duck captain staring at it; the child stepping aboard last.',
    'A walrus holding a grandfather clock, a flamingo beside a wobbling tower of forty hatboxes, and a pig standing next to a piggy bank bigger than he is.',
    'A small round wombat in a buttonless waistcoat and one stripy sock, empty-handed, tapping her head while the child looks around for her luggage.',
    'On deck, the wombat telling a story with her paws; above them a thought-picture of a round cheese rolling up a moonbeam; the child listening hard.',
    'The ferry sitting on a sandbank and sinking very gently, water at knee height; the duck captain calmly pointing to shore; the flamingo perfectly dry on her long legs.',
    'Everyone wading ashore: walrus with the clock on his back, flamingo wearing nine hats, pig pushing the piggy bank; wombat and child waving at a small crab.',
    'A long beach: the clock left standing alone in the sand, hats sailing off one by one on the wind, the piggy bank half sunk with the pig tugging at it.',
    'The wombat strolling and humming with the child beside her; far behind them one stripy sock lies on the sand.',
    'A lantern-lit market square under two moons, signpost reading SCRAMBLEBURY; busy stalls of buns; nobody looking at the small barefoot wombat; the child whispering to her.',
    'The wombat on an upturned bucket telling her story; a lamplighter frozen on his ladder, a goat frozen mid-chew, a goose baker frozen with a bun tray in the air.',
    'Beside a warm bread oven: bowls of soup, a loaf, a little bed, and the goose baker handing over one new spotted sock.',
    'In the doorway, a dripping walrus, flamingo and pig in a row, the flamingo wearing one squashed hat, all staring at the soup pot.',
    'Everyone singing round the table: walrus mouth wide and low, flamingo neck stretched high, pig humming with eyes shut; soup bowls arriving.',
    'The walrus looking at his empty flippers; the wombat tapping her head; behind them the child teaching the goat the soup tune.',
    'The child waving goodbye, empty-handed and happy; on the far beach thirty-nine gulls in fancy hats and a crab peeking from the door of the grandfather clock.',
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
      ask: 'Where should {name} keep the cheese story so it never gets lost: in the head, or in the heart?',
      options: [
        {
          icon: '🧠',
          label: 'In the head',
          line: '{name} tucks the story safely away in the head, next to the alphabet.',
        },
        {
          icon: '💛',
          label: 'In the heart',
          line: '{name} tucks the story safely away in the heart, next to a favourite song.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The soggy travellers are hungry. Who should {name} offer a seat to first: the Admiral, or Madame Fifi?',
      options: [
        {
          icon: '🦭',
          label: 'The Admiral',
          line: '{name} pulls out the biggest chair for the Admiral. It creaks.',
        },
        {
          icon: '🦩',
          label: 'Madame Fifi',
          line: '{name} pulls out the tallest chair for Madame Fifi. It wobbles.',
        },
      ],
    },
  ],
} satisfies StarterStory;
