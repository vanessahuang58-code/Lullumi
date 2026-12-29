import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lord Sitwell sits.',
  'Plums! Up high.',
  'A team? Hm.',
  'Climb. Catch. Sit.',
  'So many plums!',
  'Pile one. Mine.',
  'Two, three. Mine.',
  'Pile four? Sit.',
  'One plum each.',
  'Idea, {name}!',
  'New rule.',
  'Very even piles.',
  'We choose first!',
  'Plums for all, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Lord Sitwell. He’s a lion. He likes to sit on things. Even your chair, {name}!',
  'A cow, a goat and a sheep want plums. But they’re at the top of the tree. They need a ladder!',
  '“I’ll help you,” says Lord Sitwell. “We’ll be a team!” They all look at {name}. Is that a good idea?',
  'The goat climbs up. The sheep catches the plums. The cow carries them. Lord Sitwell just sits. “I’m helping,” he says.',
  'Soon there’s a big pile of plums. They’re purple and shiny. Yum!',
  'There are four of them. So Lord Sitwell makes four piles. “This pile is mine,” he says, “because I’m the lion.”',
  '“This pile is mine too, because I’m the biggest. And this one is mine, because I helped.” But he just sat!',
  '“Take the last pile,” he says. Then he sits on it! Nobody wants to push a lion off.',
  'So he has all four! The cow, the sheep and Gobbet the goat find just three more plums. One is squashed!',
  '{name} has an idea. “Here’s a new rule! If you make the piles, you have to pick last.” The cow writes it on a sign.',
  'The next day, Lord Sitwell wants to be a team again. “Yes,” says the cow. “But look at our new rule!”',
  'So he makes four piles. He’ll get the last one. It might be too small! So he makes them all the same.',
  'The cow picks a pile. The goat picks one. So does the sheep. Lord Sitwell gets the last pile. It’s just as big!',
  'They all eat plums, and {name} does too. It’s fair! Lord Sitwell sits on a rock.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Lord Sitwell. He is a lion. He likes to sit on things. Benches. Rocks. Your chair, {name}.',
  'Mrs Cudworth the cow, Gobbet the goat and Wooliam the sheep want the plums at the top of the tall tree.',
  '“Let’s be a team,” says Lord Sitwell. The cow looks at the goat. The goat looks at the sheep. Everyone looks at {name}.',
  'Gobbet climbs. Wooliam catches plums in his knitting. Mrs Cudworth carries the basket. Lord Sitwell sits. “I am helping,” he says.',
  'Soon there is a big heap of plums. It is purple and shiny. Gobbet eats a leaf. Then a twig.',
  'Lord Sitwell makes four piles. He points to the first one. “This one is mine, because I am the lion.”',
  '“This one is mine, because I am the biggest. And this one is mine, because I helped.” He did sit nicely.',
  '“And this one,” he says, “is for anyone who would like to take it from me.” He sits on it.',
  'Nobody takes it. The cow, the goat and the sheep get one plum each. One plum is a bit squashed.',
  '{name} has an idea. “Next time, the one who shares out chooses last.” Mrs Cudworth writes it on a sign.',
  'The next day, Lord Sitwell wants to team up again. “All right,” says Mrs Cudworth. She points at the sign.',
  'Lord Sitwell makes four piles. Very slowly. Very carefully. He counts every plum. He weighs them, too.',
  'The cow chooses. The goat chooses. The sheep chooses. Lord Sitwell gets the last pile. It is exactly the same.',
  'Everyone eats plums, and {name} too. Lord Sitwell sits on a rock. It is a very fair rock.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Lord Sitwell. He is a lion. He likes to sit on things. Benches. Rocks. Haystacks. Other people’s chairs. That one is yours, {name}.',
  'This is Mrs Cudworth the cow, who carries a little set of scales. This is Gobbet the goat, who eats things. This is Wooliam the sheep, who knits.',
  'They want the plums at the top of the tallest tree on Plumtumble Hill. “Let’s be a team,” says Lord Sitwell. The cow looks at the goat. Everyone looks at {name}.',
  'Gobbet climbs. Wooliam catches the plums in his long knitting. Mrs Cudworth carries the basket up and down the hill. Lord Sitwell sits in the shade. “I am helping,” he says.',
  'Soon there is a big heap of plums. It is purple and shiny and smells of summer. Gobbet eats a leaf. Then a twig. Then a bit of the basket.',
  'Lord Sitwell makes four piles. The piles are not the same size. He points to the first pile. “This one is mine,” he says, “because I am the lion.”',
  '“This one is mine, because I am the biggest. And this one is mine, because I helped.” He did sit very nicely. Wooliam knits a little faster.',
  '“And this one,” says Lord Sitwell, “is for anyone who would like to take it from me.” He sits on it. He looks comfortable. Nobody moves.',
  'Nobody takes it. Under the tree, the cow, the goat and the sheep find three plums. One each. One plum is a bit squashed. Mrs Cudworth weighs it anyway.',
  '{name} has an idea. “Next time, the one who shares out chooses last.” Mrs Cudworth writes it on a sign, in big letters. Gobbet looks at the sign hungrily.',
  'The next day, Lord Sitwell wants to team up again, for the next plum tree. “All right,” says Mrs Cudworth. She points at the sign. Gobbet eats the corner.',
  'They pick the plums together. This time Lord Sitwell holds the basket. Then he makes four piles. Very slowly. Very carefully. He uses the little scales. Twice.',
  'The cow chooses first. Then the goat. Then the sheep. Lord Sitwell gets the last pile. It is exactly the same as the others. He sits next to it.',
  'Everyone eats plums, and {name} gets some too. Lord Sitwell sits on a rock. It is a fair rock. Gobbet eats the rest of the sign. It does not matter now.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Lord Sitwell. He is a lion with a fluffy brown mane. He likes to sit on things. Benches. Rocks. Haystacks. Other people’s chairs. That one is yours, {name}.',
  'This is Mrs Cudworth the cow, who carries a little set of scales everywhere. This is Gobbet the goat, who eats things. This is Wooliam the sheep, who knits when he is nervous.',
  'They want the plums at the top of the tallest tree on Plumtumble Hill. “Let’s be a team,” says Lord Sitwell. The cow looks at the goat. The goat looks at the sheep. Everyone looks at {name}.',
  'Gobbet climbs. Wooliam catches the plums in his long, stripy knitting. Mrs Cudworth carries the basket up and down the hill. Lord Sitwell sits in the shade. “I am helping,” he says.',
  'Soon there is a big heap of plums. It is purple and shiny and smells of summer. Everyone is very pleased. Gobbet eats a leaf. Then a twig. Then a bit of the basket.',
  'Lord Sitwell makes four piles. The piles are not the same size. Not even close. He points to the first pile. “This one is mine,” he says, “because I am the lion.”',
  '“This one is mine, because I am the biggest. And this one is mine, because I helped.” He did sit very nicely. Wooliam’s knitting gets a little longer. He knits a little faster.',
  '“And this one,” says Lord Sitwell, “is for anyone who would like to take it from me.” He sits on it. He looks very comfortable. Nobody moves. A bee buzzes past.',
  'Nobody takes it. Under the tree, the cow, the goat and the sheep find three plums. One each. One plum is a bit squashed. Mrs Cudworth weighs it anyway. It weighs very little.',
  '{name} has an idea. “Next time, the one who shares out chooses last.” Mrs Cudworth writes it on a sign, in big, careful letters. Gobbet looks at the sign. Gobbet looks hungry.',
  'The next day, Lord Sitwell wants to team up again, for the next plum tree. “All right,” says Mrs Cudworth. She does not say anything else. She points at the sign. Gobbet eats the corner.',
  'They pick the plums together. This time Lord Sitwell holds the basket. Then he makes four piles. Very slowly. Very carefully. He counts every plum. He uses the little scales. Twice.',
  'The cow chooses first. Then the goat. Then the sheep. Lord Sitwell gets the last pile. It is exactly the same as all the others. He looks at it. He sits next to it.',
  'Everyone eats plums, and {name} gets some too. Lord Sitwell sits on a rock. It is a fair rock. Wooliam knits him a cushion. Gobbet eats the rest of the sign. It does not matter now.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Lord Sitwell. He is a lion with a fluffy brown mane and a very satisfied face. He likes to sit on things. Benches. Rocks. Haystacks. Other people’s chairs. That one is yours, {name}. He is not sorry.',
  'This is Mrs Cudworth the cow, who carries a little brass set of scales everywhere she goes. This is Gobbet the goat, who eats things. Most things. This is Wooliam the sheep, who knits when he is nervous.',
  'They want the plums at the very top of the tallest tree on Plumtumble Hill. “Let’s be a team,” says Lord Sitwell. The cow looks at the goat. The goat looks at the sheep. Everyone looks at {name}. Nobody says no.',
  'Gobbet climbs, all the way up. Wooliam catches the falling plums in his long, stripy knitting. Mrs Cudworth carries the heavy basket up and down the hill. Lord Sitwell sits in the shade. “I am helping,” he says.',
  'Soon there is a big heap of plums. It is purple and shiny and smells of summer. Everyone is very pleased with their teamwork. Gobbet eats a leaf. Then a twig. Then a bit of the basket. Then another bit.',
  'Lord Sitwell makes four piles. The piles are not the same size. They are not even close. One is very small. He points to the first big pile. “This one is mine,” he says, “because I am the lion.”',
  '“This one is mine, because I am the biggest. And this one is mine, because I helped.” He did sit very nicely, it is true. Wooliam’s knitting gets a little longer. He is knitting a little faster now.',
  '“And this one,” says Lord Sitwell, “is for anyone who would like to take it from me.” He sits on it. He looks very comfortable. Nobody moves. A bee buzzes past. The bee does not take it either.',
  'Nobody takes it. Under the tree, the cow, the goat and the sheep find three plums that rolled away. One each. One plum is a bit squashed. Mrs Cudworth weighs it anyway. It weighs very, very little.',
  '{name} has an idea. “Next time, the one who shares out chooses last.” Mrs Cudworth nods slowly. She writes it on a sign, in big, careful letters, and hammers it into the grass. Gobbet looks at the sign. Gobbet looks hungry.',
  'The next day, Lord Sitwell wants to team up again, for the next plum tree along. “All right,” says Mrs Cudworth. She does not say anything else. She just points at the sign. Lord Sitwell reads it. Gobbet eats the corner.',
  'They pick the plums together. This time Lord Sitwell holds the basket, which is new for him. Then he makes four piles. Very slowly. Very carefully. He counts every single plum. He uses the little brass scales. Twice.',
  'The cow chooses first. Then the goat. Then the sheep. Lord Sitwell gets the last pile, the one nobody picked. It is exactly the same as all the others. He looks at it for a long time. He sits next to it.',
  'Everyone eats plums, and {name} gets some too. Lord Sitwell sits on a rock. It is a fair rock. Wooliam knits him a cushion for it. Gobbet eats the rest of the sign. It does not matter now. Everyone remembers the rule.',
];

export default {
  id: 'lord-sitwell-makes-four-piles',
  title: 'Lord Sitwell Makes Four Piles (He Is Sitting on One)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'small-outsmarts-big'],
  source: {
    tale: "The Cow, the Goat, the Sheep and the Lion (the lion's share)",
    origin: 'Phaedrus',
  },
  blurb:
    'A cow, a goat and a sheep team up with Lord Sitwell the lion to pick plums. He does a lot of sitting. Then he shares out the plums, very fairly, for a lion. Luckily {name} knows a rule that makes even lions careful.',
  lesson:
    'Be careful who you team up with: if someone takes the biggest share, make a fair rule before you start.',
  artStyle:
    'Flat, quiet risograph-style print in three inks, plum purple, leaf green and a soft mustard yellow, on creamy paper with a little grainy misprint texture, lots of empty space and a low, straight horizon line on Plumtumble Hill, one very tall plum tree per spread. Characters face the reader with small, calm dot eyes and say very little; the jokes are in the pictures. Lord Sitwell is a large mustard-yellow lion with a round, fluffy brown mane and half-closed, satisfied eyes, always sitting on something. Mrs Cudworth is a square black-and-white cow with a tiny brass set of weighing scales on a string round her neck. Gobbet is a small, scruffy grey goat with one bent horn and a bit of something always in his mouth (a leaf, a twig, a corner of the sign). Wooliam is a fluffy cream sheep with knitting needles and a green-and-purple striped knitted strip that gets longer whenever he is nervous.',
  scenes: [
    'Lord Sitwell the lion calmly sitting on a chair, a bench and a haystack in three small panels; the child standing, chairless.',
    'Mrs Cudworth with her scales, Gobbet chewing, Wooliam knitting, all looking up at plums high in a tall tree.',
    'Lord Sitwell proposing a team; the cow, goat and sheep looking at each other, then at the child.',
    'Gobbet up the tree, Wooliam catching plums in his knitting, Mrs Cudworth hauling the basket, Lord Sitwell sitting in the shade.',
    'A big shiny heap of plums; Gobbet eating a bit of the basket.',
    'Four piles: three enormous and one tiny; Lord Sitwell pointing at the first.',
    'Lord Sitwell pointing at piles two and three; Wooliam’s knitting now trailing on the ground.',
    'Lord Sitwell sitting comfortably on top of the fourth pile; everyone very still; one bee.',
    'The cow, goat and sheep each holding one plum; Mrs Cudworth weighing a squashed one.',
    'The child explaining the rule; Mrs Cudworth writing a big sign; Gobbet eyeing it.',
    'The next plum tree; Mrs Cudworth pointing at the sign; Lord Sitwell reading it; Gobbet nibbling the corner.',
    'Lord Sitwell carefully weighing plums on the tiny brass scales, tongue out in concentration.',
    'Four exactly equal piles; the cow, goat and sheep choosing; Lord Sitwell left with the last, sitting beside it.',
    'Everyone eating plums together with the child; Lord Sitwell on a rock with a knitted cushion; Gobbet finishing the sign.',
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
      ask: 'What job should {name} take on the team: count the plums, or hold the ladder?',
      options: [
        {
          icon: '🔢',
          label: 'Count the plums',
          line: '{name} counts the plums. One. Two. Lots.',
        },
        {
          icon: '🪜',
          label: 'Hold the ladder',
          line: '{name} holds the ladder. Very steady.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} do with the squashed plum: share it, or give it to Gobbet?',
      options: [
        {
          icon: '🤲',
          label: 'Share it',
          line: '{name} shares the squashed plum. It is a very small share.',
        },
        {
          icon: '🐐',
          label: 'Give it to Gobbet',
          line: '{name} gives the squashed plum to Gobbet. Gone.',
        },
      ],
    },
  ],
} satisfies StarterStory;
