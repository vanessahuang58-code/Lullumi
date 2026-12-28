import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A new case, {name}!',
  '“Muddy water! Rule 12!”',
  'Float, float. Hmm.',
  'Water goes down!',
  '“Rule 13!”',
  '“I’m nine weeks old!”',
  '“Rule 14! Rule 15!”',
  'Ducks? Quack! No.',
  'Muddy paws! Clue!',
  '“What do you want?”',
  '“Sunny spot. Cold toes.”',
  '“Just ask!”',
  'Share the sun.',
  'Case closed, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Wavella are detectives. They find out who did it! Wavella is an otter. She floats on her back when she thinks.',
  'Mordecai the wolf is mad. He has a book of rules. “That lamb put mud in my water!” he says. “That’s against Rule 12!”',
  'The lamb is Snowdrop. She’s so little. Clue one! Mordecai drinks at the top of the stream. Snowdrop drinks at the bottom.',
  'Wavella floats down the stream. Down, down, down! Water only goes down. So Snowdrop’s mud can’t go up to Mordecai!',
  'So Mordecai writes a new rule. “Rule 13! She said something mean to me last year!” he says.',
  '“I’m only nine weeks old,” says Snowdrop. That’s clue two! Last year, she wasn’t even born!',
  '“Then it was her brother! Or her mother!” says Mordecai. He just makes up more and more rules.',
  '“Maybe the ducks did it,” says Wavella. But the ducks are down at the bottom too! So it wasn’t them.',
  '{name} looks at the top of the stream. Clue three! Look at Mordecai’s paws. They’re all muddy! HE put the mud in the water!',
  'So why is he so mad at Snowdrop? “Mr Scowlby, what do you REALLY want?” {name} asks the wolf.',
  'Mordecai sighs. “I want to sit in her sunny spot,” he says. “My toes are always so cold.”',
  '“You could just ask me!” says Snowdrop. “We can both sit there.” So Mordecai crosses out all of his rules.',
  'Now they all sit in the sun, and they warm up their toes. Mordecai is so happy!',
  'Now Mordecai has just one rule. If you want something, ask nicely! Case closed, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Case file, Willowfoot Stream. Detectives: {name} and Wavella Dribble, an otter who floats belly-up to think.',
  'The complaint: Mordecai Scowlby, a wolf with a rule book. “That lamb muddied my water! Rule 12: no muddying a wolf’s water!”',
  'The suspect: Snowdrop Tuftley, a tiny lamb. “I am nine weeks and four days old,” she says. Clue one: where is everybody standing?',
  'Mordecai drinks up the stream. Snowdrop drinks down. Wavella floats to think, and drifts down, down, down. Fact: water flows downhill!',
  'So Snowdrop’s water can’t flow back up to Mordecai. He scribbles in his book. “Rule 13! Then she was rude to me last year!”',
  'Clue two: “I am nine weeks and four days old,” says Snowdrop. Fact: lambs are born in spring. Last year, she wasn’t even born!',
  '“Rule 14! Then it was her brother!” “I haven’t got one.” “Rule 15! Her mother!” The rules are getting very wobbly.',
  'Wrong guess! “Ducks stir up mud when they dabble,” says Wavella. “Arrest those ducks!” “Quack. We’re downstream too, dear.”',
  'Then {name} spots clue three. Mordecai’s paws are brown and muddy. And wolf pawprints splash all over the stream up top.',
  'So the mud came from Mordecai! But that’s not the real puzzle. {name} asks, “Mr Scowlby, what do you REALLY want?”',
  'Mordecai’s ears droop. “Her sunny spot,” he mumbles. “It’s the only warm place on the bank. My toes are always cold.”',
  '“You could just ask,” says Snowdrop kindly. “There’s room for two.” Mordecai looks at his fifteen rules. He crosses them all out.',
  'Now wolf, lamb and otter sit in the buttercups, warming their toes in the sun. Mordecai’s toes go pink and happy.',
  'Report: when someone keeps changing their reasons, look for what they really want. Rule 1: ask nicely. Case closed, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Case file, Willowfoot Stream, under the daytime moon. Detectives: {name} and Wavella Dribble, a sleek otter with a notebook who floats belly-up for all the hardest thinking.',
  'The complaint: Mordecai Scowlby, a long grey wolf with a red rule book. “That lamb muddied my drinking water! Rule 12 says so: no muddying a wolf’s water!”',
  'The suspect: Snowdrop Tuftley, a tiny lamb with a pompom tail, sitting in the only sunny patch of buttercups. “I am nine weeks and four days old,” she says. She always says that.',
  'Clue one: Mordecai drinks up the stream. Snowdrop drinks further down. Wavella floats on her back to think, and drifts down, down, down, past the lamb. Fact: water only flows downhill!',
  'So muddy water from Snowdrop can’t flow back uphill to Mordecai. Case closed? No! Mordecai scribbles in his rule book. “Rule 13! Then she was very rude to me last year!”',
  'Clue two: “I am nine weeks and four days old,” says Snowdrop again. Fact: lambs are born in spring, and this is summer. Last year, Snowdrop wasn’t even born yet!',
  '“Rule 14! Then it was her big brother!” “I haven’t got one.” “Rule 15! Then it was her mother!” “She’s at home knitting.” The rules are getting very wobbly indeed.',
  'Wrong guess! “Ducks stir up mud when they dabble for food,” says Wavella, snapping her notebook shut. “Arrest those ducks!” “Quack. We’re downstream too, dear,” say the ducks.',
  'Then {name} spots clue three. Mordecai’s paws are brown and muddy right up to his knees. And big wolf pawprints splash all over the stream, up at the top.',
  'So the mud came from Mordecai himself! But that’s not the real puzzle. When a reason keeps changing, there’s another reason hiding. {name} asks, “Mr Scowlby, what do you REALLY want?”',
  'Mordecai’s ears droop. “Her sunny spot,” he mumbles. “It’s the only warm place on the whole bank, and my toes are always cold. I thought a rule would make her move.”',
  '“You could just ask,” says Snowdrop kindly. “There’s room for two. And an otter.” Mordecai looks at his fifteen rules. Then he crosses out every single one.',
  'Now wolf, lamb and otter sit in the buttercups together, warming their toes in the sun. Mordecai’s cold grey toes go pink and wiggly and happy. The stream runs clear.',
  'Detectives’ report: when someone keeps changing their reasons, look for what they really want, and don’t let it push you around. New rule one: ask nicely. Case closed, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Case file, Willowfoot Stream, under the pale daytime moon. Detectives: {name} and Wavella Dribble, a sleek brown otter with a soggy notebook who floats belly-up for all the hardest thinking.',
  'The complaint: Mordecai Scowlby, a long grey wolf with a red rule book he writes in all day. “That lamb muddied my drinking water! It’s against Rule 12: no muddying a wolf’s water!”',
  'The suspect: Snowdrop Tuftley, a tiny lamb with a pompom tail, sitting in the only sunny patch of buttercups on the bank. “I am nine weeks and four days old,” she says. She always says that.',
  'Clue one: Mordecai drinks at the top of the stream. Snowdrop drinks further down. Wavella floats on her back to think, and drifts down, down, down, right past the lamb. Fact: water only flows downhill!',
  'So muddy water from Snowdrop could never flow back uphill to Mordecai. Case closed? Not yet! Mordecai scribbles busily in his rule book. “Rule 13! Then she was very rude to me last year!”',
  'Clue two: “I am nine weeks and four days old,” says Snowdrop again, helpfully. Fact: lambs are born in springtime, and this is summer. Last year, Snowdrop wasn’t even born yet!',
  '“Rule 14! Then it was her big brother!” “I haven’t got one.” “Rule 15! Then it was her mother!” “She’s at home, knitting.” The rules in the rule book are getting very wobbly indeed.',
  'Wrong guess! “Ducks stir up mud when they dabble for food,” says Wavella, snapping her soggy notebook shut. “Arrest those ducks!” “Quack. We’re downstream too, dear,” say the ducks, quite offended.',
  'Then {name} spots clue three, the most important one. Mordecai’s paws are brown and muddy right up to his knees. And big wolf pawprints splash all over the stream, up at the very top.',
  'So the mud came from Mordecai himself! But that’s not the real puzzle. When a reason keeps changing, there’s always another reason hiding underneath. {name} asks, “Mr Scowlby, what do you REALLY want?”',
  'Mordecai’s ears droop. “Her sunny spot,” he mumbles at his muddy paws. “It’s the only warm place on the whole bank, and my toes are always cold. I thought a rule would make her move.”',
  '“You could just ask,” says Snowdrop kindly. “There’s plenty of room for two. And an otter.” Mordecai looks at his fifteen rules for a long time. Then he crosses out every single one.',
  'Now wolf, lamb and otter sit in the buttercups together, warming their toes in the sun. Mordecai’s cold grey toes go pink and wiggly and happy. Downstream, the ducks are still offended.',
  'Detectives’ report: when someone keeps changing their reasons, look for what they really want, and don’t let it push you around. Mordecai’s new rule one: ask nicely. Case closed, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Case file, Willowfoot Stream, under the pale daytime moon. Detectives: {name} and Wavella Dribble, a sleek brown otter with a very soggy notebook who floats belly-up for all the hardest thinking.',
  'The complaint: Mordecai Scowlby, a long grey wolf with a red rule book he writes in all day long. “That lamb has muddied my drinking water! It’s strictly against Rule 12: no muddying a wolf’s water!”',
  'The suspect: Snowdrop Tuftley, a tiny lamb with a pompom tail, sitting in the only sunny patch of buttercups on the whole bank. “I am nine weeks and four days old,” she says. She always says that.',
  'Clue one: Mordecai drinks at the top of the stream. Snowdrop drinks further down. Wavella floats on her back to think, and drifts down, down, down, right past the lamb, without paddling once. Fact: water only flows downhill!',
  'So muddy water from Snowdrop could never flow back uphill to Mordecai. Case closed? Not yet! Mordecai licks his pencil and scribbles busily in his rule book. “Rule 13! Then she was very rude to me last year!”',
  'Clue two: “I am nine weeks and four days old,” says Snowdrop again, very helpfully. Fact: lambs are born in springtime, and this is the middle of summer. Last year, Snowdrop wasn’t even born yet!',
  '“Rule 14! Then it was her big brother!” “I haven’t got one.” “Rule 15! Then it was her mother!” “She’s at home, knitting.” The rules in the rule book are getting very wobbly and very smudgy indeed.',
  'Wrong guess! “Ducks stir up mud when they dabble for food,” says Wavella, snapping her soggy notebook shut. “Arrest those ducks at once!” “Quack. We’re downstream too, dear,” say the ducks, looking quite offended.',
  'Then {name} spots clue three, the most important clue of all. Mordecai’s paws are brown and muddy right up to his knobbly knees. And big wolf pawprints splash all over the stream bed, up at the very top.',
  'So the mud came from Mordecai himself! But that’s not the real puzzle. When somebody’s reason keeps changing, there’s always another reason hiding underneath. {name} asks, “Mr Scowlby, what do you REALLY want?”',
  'Mordecai’s ears droop like wet socks. “Her sunny spot,” he mumbles at his muddy paws. “It’s the only warm place on the whole bank, and my toes are always cold. I thought if I had a rule, she’d have to move.”',
  '“You could just ask,” says Snowdrop kindly. “There’s plenty of room for two. And an otter.” Mordecai looks at his fifteen rules for a long, quiet time. Then he takes his pencil and crosses out every single one.',
  'Now wolf, lamb and otter sit in the buttercups together, warming their toes in the sunshine. Mordecai’s cold grey toes go pink and wiggly and happy. The stream runs clear again. Downstream, the ducks are still offended.',
  'Detectives’ report: when someone keeps changing their reasons, look for what they really want, and don’t let made-up rules push you around. Mordecai’s new rule one: ask nicely. Case closed, {name}! Wavella floats off to think.',
];

export default {
  id: 'the-case-of-the-wolf-with-fifteen-rules',
  title: 'The Case of the Wolf With Fifteen Rules',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'case-file',
  touches: ['animal-detectives', 'grumpy-heart'],
  source: { tale: 'The Wolf And The Lamb', origin: 'Aesop’s Fables (Townsend no. 2)' },
  blurb:
    'A wolf with a rule book says a tiny lamb muddied his water. Then that she was rude last year. Then that it was her brother. Detectives {name} and a floating otter follow the clues (and the mud) to what he really wants. Case closed!',
  lesson: 'When someone keeps changing their reasons, look for what they really want.',
  artStyle:
    'Crisp, playful ink-and-watercolour pictures laid out like a detective’s case file, with paper-clipped clue cards, little labelled arrows, magnifier circles zooming in on details, and stamped headings like CLUE ONE and WRONG GUESS. Palette: river teal, buttercup yellow, wolf grey, mud brown, and rule-book red. Willowfoot Stream winds down a gentle green hill from a rocky top to a reedy bottom, with one bright sunny patch of buttercups on the bank and willow shade everywhere else; a pale moon hangs in the blue daytime sky. Wavella Dribble is a sleek brown otter with a cream chin and a dripping notebook, often drawn floating belly-up with her paws folded, drifting with little ripple lines. Mordecai Scowlby is a long, thin grey wolf with a droopy-tipped tail, bushy eyebrows, a stubby pencil and a battered red rule book with numbered tabs; his paws are brown with mud to the knees, and his toes are pale and chilly until they turn pink at the end. Snowdrop Tuftley is a tiny round white lamb with a pompom tail and a pink nose. A row of three small brown ducks appear, looking offended.',
  scenes: [
    'A case-file title page: Willowfoot Stream winding downhill; the child with a magnifier and Wavella the otter floating belly-up with a notebook.',
    'Mordecai the grey wolf at the top of the stream waving his red rule book, open to “Rule 12”; muddy water swirling around his paws.',
    'Snowdrop the tiny lamb sitting in the one sunny patch of buttercups lower down, holding up nine fingers of hoof-counting; a clue card reading CLUE ONE.',
    'A side-view diagram of the hill: wolf at top, lamb lower down, arrows showing water flowing downhill; Wavella floating past the lamb.',
    'Mordecai licking his pencil and scribbling “Rule 13” in his book; the child raising an eyebrow.',
    'A calendar clue card: spring flowers with a baby lamb, then summer sun; Snowdrop proudly saying her age.',
    'Mordecai frantically writing Rules 14 and 15, the pages smudged and wobbly; Snowdrop shaking her head.',
    'WRONG GUESS stamp: Wavella pointing at three offended brown ducks dabbling downstream.',
    'A magnifier circle on Mordecai’s mud-brown paws and big wolf pawprints in the stream at the top; the child pointing.',
    'The child asking the wolf a gentle question; a thought bubble over Mordecai showing the sunny buttercup patch.',
    'Mordecai with droopy ears looking at his chilly pale toes; Snowdrop listening.',
    'Mordecai crossing out all fifteen rules with big lines; Snowdrop shuffling over to make room.',
    'Wolf, lamb and otter sitting in the buttercups in the sun, the wolf’s toes turning pink; the stream clear; the ducks still offended downstream.',
    'A CASE CLOSED stamp; the rule book open to one new rule: “1. Ask nicely.”; Wavella floating off downstream; the child grinning.',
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
      ask: 'What should {name} check next?',
      options: [
        {
          icon: '📕',
          label: 'The rule book',
          line: '{name} peeks at the rule book. The ink is still wet!',
        },
        {
          icon: '🐑',
          label: 'Ask the lamb',
          line: '{name} turns to ask Snowdrop, but the wolf butts in.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} look for the next clue?',
      options: [
        {
          icon: '🌊',
          label: 'In the water',
          line: '{name} looks closely at the water, up at the top.',
        },
        {
          icon: '🐾',
          label: 'On the bank',
          line: '{name} looks closely along the muddy bank.',
        },
      ],
    },
  ],
} satisfies StarterStory;
