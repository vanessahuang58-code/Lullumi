import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hush, {name}. Goats!',
  'Comb, comb. Hundred!',
  'Cold chins. Brrr.',
  'Monday. One beard!',
  'Tuesday. Two beards!',
  'Wednesday. Three. Hmph!',
  'Thursday. Four! Stop!',
  'Just a beard.',
  'Friday. Five. Bells!',
  'Saturday. Six. Whoooo!',
  'One… two… sleepy.',
  '“You count best!”',
  'Sunday. Seven beards.',
  'A heron beard!',
  'Goodnight, all. Hush.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} goes to see some goats on a mountain. Only one goat has a beard. That’s Lachlan. He’s so proud of it!',
  'Every night, he combs it. He counts out loud. “One, two… one hundred!” Then his bell goes jingle!',
  'Ishbel and the other goats are girls. They have no beards, so their chins are cold. Brrr! They want warm beards too.',
  'It’s Monday. Ishbel goes to see a heron who makes beards. Snip, snip! Now Ishbel has a beard!',
  'It’s Tuesday. Now two girls have beards! “Hmph!” says Lachlan. “Only I can have a beard!”',
  'It’s Wednesday. Now there are three beards! Lachlan is mad. He counts very, very loudly.',
  'It’s Thursday. Four beards! Lachlan stomps up to the heron. “Stop it! My beard won’t be special anymore!”',
  '“It’s just a beard,” says the heron. She’s kind. “It’s not what makes you special.” “Hmph!” says Lachlan.',
  'It’s Friday. Five beards! So Lachlan puts lots of bells on his. Now it’s so heavy that he falls over!',
  'It’s Saturday. Six beards! The wind is so loud tonight. The kids can’t sleep. Kids are baby goats!',
  'Lachlan is tired. So he combs his beard, and he counts softly. “One… two… three…” The babies close their eyes!',
  '“You helped them fall asleep!” says {name}. “Nobody else can do that. That’s what makes you special!” Lachlan smiles.',
  'It’s Sunday. Seven beards! “They do look warm,” says Lachlan. “And I still have mine.” He’s not mad now.',
  '“Can I have a beard too?” asks the heron. “Yes!” says Lachlan. “Beards are for everybody!”',
  'Now Lachlan counts for everyone at bedtime. “Three… two… one…” Goodnight, goats. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At bedtime, {name} climbs Crumplecrag to visit the goats. Only one goat has a beard: Lachlan Chinwhisker.',
  'Every night Lachlan combs his long white beard a hundred times, counting out loud. “Ninety-nine… ONE HUNDRED!” Jingle goes his bell.',
  'Ishbel and the other nanny goats shiver in the mountain wind. Their chins are chilly. They gaze at his beard. It looks so cosy.',
  'On Monday night, Ishbel tiptoes up to Madame Combelle, the Night Barber, a tall heron. Snip, swish! One soft beard.',
  'On Tuesday night, two nanny goats have beards. “Hmph!” says Lachlan. “Beards are for BILLY goats. Everyone knows that.”',
  'On Wednesday night, three nanny goats have beards. Lachlan counts his combing extra loudly and rings his bell very crossly.',
  'On Thursday night, four beards! Lachlan stomps up to the Night Barber. “Make them stop! My beard won’t be special!”',
  '“A beard is just a beard,” says Madame Combelle kindly. “What makes you YOU is not on your chin.” “Hmph.”',
  'On Friday night, five beards. Lachlan plaits his beard and adds three bells and a ribbon. It’s so heavy he tips over!',
  'On Saturday night, six beards. The wind howls round the crag, and the little goat kids can’t get to sleep.',
  'Grumbling, Lachlan starts his combing. He’s tired, so he counts softly. “One… two… three…” The kids’ eyes begin to close.',
  '{name} whispers, “Lachlan, they fall asleep when you count. Nobody else can do that.” Lachlan blinks. A tiny smile.',
  'On Sunday night, seven nanny goats have beards. Lachlan looks at them. “They are cosy,” he admits. “And mine is still mine.”',
  'Then Madame Combelle drifts down. “Might a heron have a little beard too?” “Of course,” says Lachlan. “Beards are for everybody.”',
  'Lachlan counts softly down from ten for everyone. Seven nannies, one heron, the kids and {name}. “Three… two… one… goodnight.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At bedtime, {name} climbs Crumplecrag, a windy mountain under two silver moons, to visit the goats. Only one goat there has a beard: Lachlan Chinwhisker, and he is VERY proud of it.',
  'Every night Lachlan combs his long white beard exactly one hundred times, counting out loud so everyone can hear. “Ninety-nine… ONE HUNDRED!” Jingle goes the tiny silver bell on the end.',
  'The nanny goats shiver in the mountain wind. Their chins are always chilly at night. They gaze at Lachlan’s beard, swinging like a warm, woolly curtain. It looks so cosy.',
  'On Monday night, Ishbel tiptoes up to Madame Combelle, the Night Barber, a tall blue heron who trims moonbeams. Snip, swish! Ishbel comes back with one soft, silvery beard.',
  'On Tuesday night, two nanny goats have beards. “Hmph!” says Lachlan, combing harder. “Beards are for BILLY goats. Everyone knows that. It’s practically a mountain rule.”',
  'On Wednesday night, three nanny goats have beards. Lachlan counts his combing extra loudly and rings his little bell very crossly. Jingle! JINGLE! Nobody on the crag can sleep.',
  'On Thursday night, there are four beards! Lachlan stomps all the way up to the Night Barber. “Make them stop! They’re copying me! My beard won’t be special anymore!”',
  '“A beard is just a beard, Lachlan,” says Madame Combelle kindly, clicking her long beak. “What makes you YOU is not on your chin.” “Hmph,” says Lachlan, and stomps back down.',
  'On Friday night, five beards. Lachlan plaits his beard and adds three bells and a red ribbon. It’s so heavy he tips nose-first into the heather. Jangle-flump.',
  'On Saturday night, there are six beards. The wind howls round and round the crag, and the little goat kids can’t get to sleep. They wriggle and bleat.',
  'Grumbling, Lachlan sits down to do his combing. He is so tired that he counts very softly. “One… two… three… four…” And one by one, the kids’ eyes begin to close.',
  '{name} whispers, “Lachlan, look. They fall asleep when you count. Nobody else on the whole mountain can do that.” Lachlan blinks. Then, under his beard, a tiny smile.',
  'On Sunday night, all seven nanny goats have beards. Lachlan looks at them. “They are rather cosy,” he admits. “And mine is still mine.” He shows them how to comb.',
  'Then Madame Combelle drifts down on soft grey wings. “Might a heron have a little beard too?” she asks shyly. “Of course,” says Lachlan. “Beards are for everybody.”',
  'Now Lachlan counts softly down from ten for everyone: seven bearded nannies, one wispy-bearded heron, the sleepy kids and {name}. “Three… two… one… goodnight, Crumplecrag.” The bell is quiet.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At bedtime, {name} climbs Crumplecrag, a windy mountain under two silver moons, to visit the goats. Only one goat there has a beard: Lachlan Chinwhisker, and he is very, very proud of it.',
  'Every night Lachlan combs his long white beard exactly one hundred times, counting out loud so everyone can hear. “Ninety-eight… ninety-nine… ONE HUNDRED!” Jingle goes the tiny silver bell on the end.',
  'The nanny goats shiver in the mountain wind. Their chins are always chilly at night. They gaze at Lachlan’s beard, swinging like a warm, woolly curtain. “It looks so cosy,” sighs Ishbel.',
  'On Monday night, Ishbel tiptoes up to Madame Combelle, the Night Barber, a tall blue heron who trims moonbeams with her beak. Snip, swish! Ishbel comes back with one soft, silvery beard.',
  'On Tuesday night, two nanny goats have beards. “Hmph!” says Lachlan, combing harder. “Beards are for BILLY goats. Everyone knows that. It’s practically a mountain rule.” They stroke their chins.',
  'On Wednesday night, three nanny goats have beards. Lachlan counts his combing extra loudly and rings his little bell very crossly. Jingle! JINGLE! JINGLE! Nobody on the whole crag can sleep a wink.',
  'On Thursday night, there are four beards! Lachlan stomps all the way up to the Night Barber’s rock. “Make them stop!” he bleats. “They’re copying me! My beard won’t be special anymore!”',
  '“A beard is just a beard, Lachlan,” says Madame Combelle kindly, clicking her long beak. “What makes you YOU is not on your chin.” “Hmph,” says Lachlan, and he stomps all the way back down.',
  'On Friday night, there are five beards. So Lachlan plaits his beard and adds three bells and a big red ribbon. It is so heavy that he tips nose-first into the heather. Jangle-flump.',
  'On Saturday night, there are six beards. The wind howls round and round the crag, and the little goat kids can’t get to sleep. They wriggle. They bleat. They wriggle some more.',
  'Grumbling, Lachlan sits down to do his combing. He is so tired that he counts very softly. “One… two… three… four…” And one by one, the little kids’ eyes begin to close.',
  '{name} whispers, “Lachlan, look. They fall asleep when you count. Nobody else on the whole mountain can do that.” Lachlan blinks. Then, under all that beard, there is a tiny smile.',
  'On Sunday night, all seven nanny goats have beards. Lachlan looks at them for a long time. “They are rather cosy,” he admits. “And mine is still mine.” Then he shows them how to comb.',
  'Then Madame Combelle drifts down on soft grey wings. “Might a heron have a little beard too?” she asks shyly. “Of course,” says Lachlan. “Beards are for everybody.” Snip, swish!',
  'Now Lachlan counts softly down from ten for everyone: seven bearded nannies, one wispy-bearded heron, the sleepy kids and {name}. “Three… two… one… goodnight.” The little bell is still. Goodnight, Crumplecrag.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At bedtime, {name} climbs Crumplecrag, a windy mountain under two silver moons, to visit the goats who live there. Only one goat on the whole mountain has a beard: Lachlan Chinwhisker, and he is very, very proud of it.',
  'Every single night Lachlan combs his long white beard exactly one hundred times, counting out loud so everyone can hear. “Ninety-eight… ninety-nine… ONE HUNDRED!” Jingle goes the tiny silver bell tied to the very end.',
  'The nanny goats shiver in the mountain wind. Their chins are always chilly at night, and their noses too. They gaze at Lachlan’s beard, swinging like a warm, woolly curtain. “It looks so cosy,” sighs Ishbel.',
  'On Monday night, Ishbel tiptoes up the path to Madame Combelle, the Night Barber, a tall blue heron who trims moonbeams with her beak. Snip, swish, snip! Ishbel comes back down with one soft, silvery beard.',
  'On Tuesday night, two nanny goats have beards. “Hmph!” says Lachlan, combing harder. “Beards are for BILLY goats. Everyone knows that. It’s practically a mountain rule. Possibly the oldest one.” The nanny goats just stroke their chins.',
  'On Wednesday night, three nanny goats have beards. Lachlan counts his combing extra loudly and rings his little bell very crossly. Jingle! JINGLE! JINGLE! Nobody on the whole crag can sleep a wink, not even the marmots.',
  'On Thursday night, there are four beards! Lachlan stomps all the way up to the Night Barber’s rock, huffing at every step. “Make them stop!” he bleats. “They’re copying me! My beard won’t be special anymore!”',
  '“A beard is just a beard, Lachlan,” says Madame Combelle kindly, clicking her long beak. “Sharing it doesn’t make yours any smaller. What makes you YOU is not on your chin.” “Hmph,” says Lachlan, and stomps back down.',
  'On Friday night, there are five beards. So Lachlan plaits his beard into a fancy braid and adds three bells and a big red ribbon. It is so heavy that he tips nose-first into the heather. Jangle-jangle-flump.',
  'On Saturday night, there are six beards. The wind howls round and round the crag like a lost kettle, and the little goat kids can’t get to sleep. They wriggle. They bleat. They wriggle some more.',
  'Grumbling, Lachlan sits down to do his combing. He is so tired from all that stomping that he counts very softly. “One… two… three… four…” And one by one, the little kids’ eyes begin to close.',
  '{name} whispers, “Lachlan, look. They fall asleep when you count. Nobody else on the whole mountain can do that, beard or no beard.” Lachlan blinks. Then, deep under all that beard, there is a tiny smile.',
  'On Sunday night, all seven nanny goats have beards. Lachlan looks at them for a long, long time. “They are rather cosy,” he admits at last. “And mine is still mine.” Then he shows them how to comb, gently.',
  'Then Madame Combelle drifts down on soft grey wings. “Might a heron have a little beard too?” she asks, rather shyly. “Of course,” says Lachlan, and he means it. “Beards are for everybody.” Snip, swish! A wispy one.',
  'Now Lachlan counts softly down from ten for everyone: seven bearded nannies, one wispy-bearded heron, the sleepy little kids and {name}. “Three… two… one… goodnight.” The little bell is still. The two moons dim. Goodnight, Crumplecrag.',
];

export default {
  id: 'lachlan-chinwhisker-counts-the-beards',
  title: 'Lachlan Chinwhisker Counts the Beards (One… Two… Hmph)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'counting-days',
  touches: ['grumpy-heart', 'counting-along'],
  source: {
    tale: 'The She-Goats and Their Beards',
    origin: "Aesop's Fables (Townsend no. 305)",
  },
  blurb:
    'Lachlan is the only goat on Crumplecrag with a beard, and he combs it a hundred times every night, OUT LOUD. Then on Monday one nanny goat gets a beard too. On Tuesday, two… Count the beards with {name}, and find out what Lachlan has that nobody can copy.',
  lesson: 'When someone shares what you have, it doesn’t make you any less special.',
  artStyle:
    'Soft, sleepy watercolor and colored pencil on rough paper, in heather purple, slate blue, moon silver and warm cream, with a big pale night sky holding two silver moons and a few stars; each page shows a small row of tally marks scratched on a rock in the corner, one more beard each night. Crumplecrag is a craggy, heather-covered mountain with flat ledges where the goats sleep. Lachlan Chinwhisker is a stocky cream billy goat with curly grey horns, bushy eyebrows and a very long white beard that reaches his knees, a tiny silver bell tied to its tip and a wooden comb always in his mouth or hoof; on Friday his beard is plaited with three bells and a red ribbon. Ishbel is a slim brown nanny goat with a white blaze and kind amber eyes; the other six nanny goats are cream, black, grey, spotted, ginger and chocolate, each with her own neat little silvery beard once she has one. Madame Combelle, the Night Barber, is a tall, elegant blue heron with soft grey wings and a long beak that snips moonbeams into beards, and she lives on a high rock lit by a lantern; by the end she has a small wispy beard. The goat kids are tiny, round and fluffy. Calm, cosy and quietly funny.',
  scenes: [
    'The child climbing a heathery path on Crumplecrag under two silver moons; goats settling on ledges; Lachlan with his very long beard.',
    'Lachlan combing his beard with a wooden comb, counting loudly, the silver bell jingling; nanny goats covering their ears.',
    'The nanny goats shivering in the wind with chilly chins, gazing at Lachlan’s swinging, woolly beard.',
    'Monday: Ishbel tiptoeing up to the lantern-lit rock where Madame Combelle snips a moonbeam into a silvery beard. One tally mark.',
    'Tuesday: two bearded nanny goats stroking their chins while Lachlan combs harder and frowns. Two tally marks.',
    'Wednesday: three bearded nannies; Lachlan ringing his bell crossly; marmots peeking out with pillows over their heads.',
    'Thursday: Lachlan stomping up the path to the heron’s rock with four bearded nannies watching below.',
    'Madame Combelle bending kindly to Lachlan, clicking her beak; Lachlan with his nose in the air.',
    'Friday: Lachlan’s beard plaited with three bells and a red ribbon, tipping him nose-first into the heather.',
    'Saturday: wind swirling round the crag; tiny goat kids wriggling and bleating on their ledge; six bearded nannies.',
    'Lachlan, tired, combing slowly and counting softly; the kids’ eyes closing one by one.',
    'The child whispering to Lachlan; a tiny smile showing under his huge beard.',
    'Sunday: all seven bearded nannies in a row while Lachlan shows them how to comb. Seven tally marks.',
    'Madame Combelle drifting down on grey wings and getting a small wispy beard of her own; Lachlan nodding.',
    'Everyone asleep on their ledges, beards like little clouds, the bell still, two moons dimming; the child tucked in a heather nook.',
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
      ask: 'What could warm the chilly chins, {name}: woolly mittens or a cup of warm milk?',
      options: [
        {
          icon: '🧤',
          label: 'Woolly mittens',
          line: '“Mittens don’t fit chins,” says Ishbel, smiling at {name}.',
        },
        {
          icon: '🥛',
          label: 'Warm milk',
          line: '“Lovely, but it’s gone in one gulp,” says Ishbel, smiling at {name}.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What might help the little kids sleep, {name}: a story or a song?',
      options: [
        {
          icon: '📖',
          label: 'A story',
          line: '{name} starts a story, but the wind is louder.',
        },
        {
          icon: '🎵',
          label: 'A song',
          line: '{name} starts a song, but the wind is louder.',
        },
      ],
    },
  ],
} satisfies StarterStory;
