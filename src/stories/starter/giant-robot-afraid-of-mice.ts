import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mega-Max is a giant robot!',
  'Squeak! EEK! Up he jumps!',
  'Nibbles waves. EEEK!',
  'Max is stuck up high.',
  'The mouse village is wet!',
  '“I might squash them.”',
  'Meet slowly, says {name}.',
  'A tiny bow tie! Cute!',
  'Lift the village. Gently!',
  'Creak! Max’s arm is stuck!',
  'Nibbles fixes it! Click!',
  'Best friends! Beep, squeak!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mega-Max is a giant robot. He builds bridges and lifts boats.',
  'But Max is scared of mice. Squeak! EEK! He jumps onto the clock tower.',
  'One day, a mouse named Nibbles waves up at Max. “Excuse me!” he squeaks. EEEK! Max climbs to the top of a tall building.',
  'Now Max is up high, and he is too scared to come down. But he has work to do! The new bridge isn’t finished!',
  '{name} and Lumi ask Nibbles what he wants. “I need Max’s help!” he says. “The rain is filling our mouse village with water!”',
  '{name} climbs up to Max. “Why are you scared of mice?” Max whispers, “They are so tiny, and I am so big. I might step on one!”',
  '{name} says, “Let’s meet slowly. Nibbles can sit in my hand.”',
  'Max looks closely. Nibbles has a tiny bow tie. “Oh! He’s cute!”',
  'Now Max isn’t scared, so he can help. He gently lifts the whole mouse village out of the water and carries it to dry land.',
  'Creak! Now Max’s arm is stuck! There is a tiny wheel inside that won’t turn. Max’s fingers are too big to reach it.',
  'But Nibbles is small! He crawls inside Max’s arm and turns the wheel. Click! It’s fixed! “Thank you, Nibbles!”',
  'Now Nibbles rides on Max’s shoulder everywhere. Best friends!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mega-Max is a giant robot, as tall as ten houses. He builds bridges, lifts boats and is very gentle with everyone.',
  'But Mega-Max has a secret. He is scared of mice! Whenever he hears a squeak, EEK! He jumps right up onto the clock tower.',
  'One day, a tiny mouse called Nibbles waves up at him. “Excuse me, Mr. Max!” EEEK! Max climbs to the top of the tallest building.',
  'Now Max is stuck up there, shaking. The new bridge is only half built, and the boats are waiting. What a muddle!',
  '{name} and Lumi the fox talk to Nibbles. “I need help,” he squeaks. “The rain is flooding our little mouse village by the river!”',
  '{name} climbs up to Max. “Why are you scared of mice?” Max whispers, “They’re so tiny. I’m scared I might squash one by mistake.”',
  '{name} smiles. “Then let’s meet very slowly. Nibbles can sit in my hand, and you can just look.”',
  'Max peers down. Nibbles has a tiny bow tie and a friendly wave. Max lets out a big, rumbly giggle. “Oh! He’s cute!”',
  'Max climbs down. Very, very gently, he scoops up the whole mouse village with his giant hands and carries it to dry land.',
  'Then, CREAK! Max’s elbow gets stuck. A tiny gear inside is jammed, and his giant fingers can’t reach it.',
  '“I can fit!” squeaks Nibbles. He crawls inside Max’s elbow, gives the gear a twist, and click! Max’s arm works again.',
  'Now Nibbles rides on Max’s shoulder everywhere he goes, as his co-pilot. Beep and squeak, the best of friends.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mega-Max is a giant robot, as tall as ten houses stacked on top of each other. He builds bridges, lifts boats out of the harbor and gives the best rides on his shoulders. He’s gentle with everyone.',
  'But Mega-Max has a secret. He is terrified of mice! Whenever he hears even the tiniest squeak, EEK! He leaps right up onto the clock tower and hugs it, shaking from head to toe.',
  'One morning, a tiny mouse called Nibbles runs up and waves. “Excuse me, Mr. Max, could you—” EEEEK! Max scrambles all the way to the top of the tallest building in Star City.',
  'Now Max is stuck up there, wobbling and shaking. The new bridge is only half built, the boats are waiting in the harbor, and nobody can get anything done. What a muddle!',
  '{name} and Lumi the fox kneel down to talk to Nibbles. “I only wanted to ask for help,” he squeaks sadly. “All this rain is flooding our little mouse village down by the river!”',
  '{name} climbs up the building to Max. “Max, why are you so scared of mice?” Max whispers, “They’re so tiny and fast. I’m scared I might squash one by mistake, and I’d never forgive myself.”',
  '{name} smiles. “So you’re not mean, you’re just careful. Let’s meet very slowly, then. Nibbles can sit in my hand, and you can just look.”',
  'Max peers down, very carefully. Nibbles has a tiny red bow tie and a friendly little wave. Max lets out a big, rumbly giggle that shakes the windows. “Oh! He’s actually… cute!”',
  'Max climbs down. Very, very gently, slower than a snail, he scoops up the whole mouse village with his giant hands, houses, gardens and all, and carries it up to dry land.',
  'Then, CREEEAK! Max’s elbow gets stuck halfway. A tiny gear deep inside is jammed with river mud, and his giant fingers are much too big to reach it.',
  '“I can fit in there!” squeaks Nibbles. He crawls right inside Max’s elbow, wiggles past the wires, gives the gear a twist, and click! Max’s arm swings free again.',
  '“Thank you, Nibbles,” says Max softly. Now Nibbles rides on Max’s shoulder wherever he goes, as his very own co-pilot. Beep and squeak, the biggest and smallest best friends in Star City.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mega-Max is a giant robot, as tall as ten houses stacked on top of each other. He builds bridges, lifts boats out of the harbor and gives the best rides on his shoulders. He’s gentle with everyone, even the pigeons.',
  'But Mega-Max has a secret. He is terrified of mice! Whenever he hears even the tiniest squeak, EEK! He leaps right up onto the clock tower and hugs it, shaking from his head to his giant metal toes.',
  'One morning, a tiny mouse called Nibbles runs up and waves both paws. “Excuse me, Mr. Max, could you—” EEEEK! Max scrambles all the way to the top of the tallest building in Star City.',
  'Now Max is stuck up there, wobbling and shaking. The new bridge is only half built, the boats are waiting in the harbor, and nobody can get anything done. What a muddle!',
  '{name} and Lumi the fox kneel down to talk to Nibbles. “I only wanted to ask for help,” he squeaks sadly. “All this rain is flooding our little mouse village down by the river!”',
  '{name} climbs up the building to Max. “Max, why are you so scared of mice?” Max whispers, “They’re so tiny and fast. I’m scared I might squash one by mistake, and I’d never forgive myself.”',
  '{name} smiles. “So you’re not mean, you’re just careful. That’s kind. Let’s meet very slowly, then. Nibbles can sit in my hand, and you can just look.”',
  'Max peers down, very carefully. Nibbles has a tiny red bow tie and a friendly little wave. Max lets out a big, rumbly giggle that rattles all the windows. “Oh! He’s actually… really cute!”',
  'Max climbs down. Very, very gently, slower than a snail, he scoops up the whole mouse village with his giant hands, houses, gardens and washing lines and all, and carries it up to dry land.',
  'Then, CREEEAK! Max’s elbow gets stuck halfway. A tiny gear deep inside is jammed with river mud, and his giant fingers are much too big to reach it. Max can’t move his arm at all.',
  '“I can fit in there!” squeaks Nibbles. He crawls right inside Max’s elbow, wiggles past the wires, gives the gear a strong twist, and click! Max’s arm swings free again.',
  '“Thank you, Nibbles,” says Max softly. Now Nibbles rides on Max’s shoulder wherever he goes, as his very own co-pilot. Beep and squeak, the biggest and smallest best friends in all of Star City.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Mega-Max is a giant robot, as tall as ten houses stacked on top of each other. He builds bridges, lifts boats out of the harbor and gives the best rides on his shoulders. He’s gentle with everyone, even the pigeons who nest on his head.',
  'But Mega-Max has a secret. He is terrified of mice! Whenever he hears even the tiniest squeak, EEK! He leaps right up onto the clock tower and hugs it, shaking from his head to his giant metal toes.',
  'One morning, a tiny mouse called Nibbles runs up and waves both paws. “Excuse me, Mr. Max, could you possibly—” EEEEK! Max scrambles all the way to the top of the tallest building in Star City.',
  'Now Max is stuck up there, wobbling and shaking. The new bridge is only half built, the boats are waiting in the harbor, and nobody can get anything done. What a muddle!',
  '{name} and Lumi the fox kneel down to talk to Nibbles. “I only wanted to ask for help,” he squeaks sadly, twisting his tail. “All this rain is flooding our little mouse village down by the river!”',
  '{name} climbs up the building to Max. “Max, why are you so scared of mice?” Max whispers, “They’re so tiny and fast. I’m scared I might squash one by mistake, and I’d never, ever forgive myself.”',
  '{name} smiles. “So you’re not mean, you’re just careful. That’s actually really kind. Let’s meet very slowly, then. Nibbles can sit in my hand, and you can just look.”',
  'Max peers down, very carefully. Nibbles has a tiny red bow tie and a friendly little wave. Max lets out a big, rumbly giggle that rattles all the windows in the street. “Oh! He’s actually… really cute!”',
  'Max climbs down. Very, very gently, slower than a snail on a Sunday, he scoops up the whole mouse village with his giant hands, houses, gardens and washing lines and all, and carries it up to dry land.',
  'Then, CREEEAK! Max’s elbow gets stuck halfway. A tiny gear deep inside is jammed with river mud, and his giant fingers are much too big to reach it. Max can’t move his arm at all.',
  '“I can fit in there!” squeaks Nibbles. He crawls right inside Max’s elbow, wiggles past the humming wires, gives the gear a strong twist, and click! Max’s arm swings free again.',
  '“Thank you, Nibbles,” says Max softly. “You were brave, and I was silly to be scared.” Now Nibbles rides on Max’s shoulder wherever he goes, as his very own co-pilot. Beep and squeak, the biggest and smallest best friends in Star City.',
];

export default {
  id: 'giant-robot-afraid-of-mice',
  title: 'The Giant Robot Who Was Afraid of Mice',
  mood: 'daytime',
  genre: 'robots',
  blurb:
    'Mega-Max is as tall as ten houses, but one squeak sends him leaping onto the clock tower. Then a tiny mouse needs his help, and {name} helps them meet properly.',
  lesson: 'Getting to know someone can melt a fear, and big and small friends can help each other.',
  artStyle:
    'Bright, playful galaxy picture-book art in glowing gouache: Star City by a river under a soft purple sky, a giant friendly robot as tall as ten houses with round eyes and big gentle hands, a clock tower and tall buildings, a half-built bridge, a tiny mouse village with little houses and washing lines in the rain, a tiny mouse with a red bow tie, motion lines and sparkles, funny and warm. Lumi is a small orange fox with a softly glowing tail. The child wears a raincoat.',
  scenes: [
    'Mega-Max the giant robot lifting a boat out of the harbor beside a half-built bridge.',
    'Max leaping onto the clock tower in fright at a tiny squeak.',
    'Nibbles the mouse in a red bow tie waving; Max scrambling up the tallest building.',
    'Max stuck on top of the building; the bridge half built; boats waiting.',
    'The child and Lumi kneeling to listen to Nibbles in the rain.',
    'The child up high talking to worried Max.',
    'The child holding Nibbles in an open hand; Max peering down.',
    'Max giggling at Nibbles’ tiny bow tie.',
    'Max gently carrying the whole mouse village up to dry land.',
    'Max’s elbow creaking and stuck; mud in a tiny gear.',
    'Nibbles crawling inside Max’s elbow and twisting the gear.',
    'Nibbles riding on Max’s shoulder as co-pilot; the child and Lumi waving.',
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
      ask: 'How should {name} help Max feel less scared: hold Max’s giant finger, or count to ten together?',
      options: [
        {
          icon: '☝️',
          label: 'Hold his finger',
          line: '{name} holds one of Max’s giant fingers. Max stops shaking, just a little.',
        },
        {
          icon: '🔟',
          label: 'Count to ten',
          line: '{name} and Max count to ten together, slowly. Max stops shaking, just a little.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} tell Max to put the mouse village: on the sunny hill, or under the big apple tree?',
      options: [
        {
          icon: '☀️',
          label: 'Sunny hill',
          line: '“Put it on the sunny hill!” says {name}. The mice cheer as their houses dry in the sun.',
        },
        {
          icon: '🍎',
          label: 'Apple tree',
          line: '“Put it under the apple tree!” says {name}. The mice cheer. Free apples forever!',
        },
      ],
    },
  ],
} satisfies StarterStory;
