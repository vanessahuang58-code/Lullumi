import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The Rescue Race is coming!',
  'Practice, practice, {name}!',
  'Turbo just naps. Zzz.',
  'Go! Zoom goes Turbo!',
  'Wobble, wobble. Balance!',
  'Climb, climb! Save the kitten!',
  'A puzzle door. Think!',
  '{name} wins! Hooray!',
  'Turbo stomps. Hmph!',
  '“Want to practice together?”',
  '“Sorry,” says Turbo. Shake!',
  'Friends! Practice time!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s going to be a big race in one week! Turbo the rabbit has jet boots that make him go fast. “I’ll win. It’s easy!” he says.',
  '{name} wants to be in the race, too. “Then let’s practice every day,” says Coach Luna. So they do, even in the rain.',
  'But Turbo doesn’t practice. He lies in the sun and takes a nap. “I don’t need to practice!” he laughs.',
  'It’s the day of the race. Ready, set, go! Turbo’s jet boots turn on. Whoosh! He’s way out in front.',
  'First, they have to go over a bridge that wobbles. {name} goes slowly and doesn’t fall. All that practice helped!',
  'Next, they have to climb a ladder and save a toy kitten. But Turbo’s boots stop working! {name} climbs up fast and gets the kitten.',
  'Last, they come to a door. It won’t open until they fix a puzzle. {name} thinks very hard. Click! The door opens!',
  '{name} gets to the end first! {name} wins! Everyone cheers, and Coach Luna howls. Awooo!',
  'But Turbo is mad. “It’s not fair! My boots stopped working!” He walks away all by himself.',
  '{name} runs after him. “Turbo, you’re really fast! Do you want to practice with us? We can help each other.”',
  'Turbo looks down. “I’m sorry I got mad,” he says. “You worked hard, and you won. Good job!”',
  'Now Turbo comes to practice every day. And the next time there’s a race, he and {name} are on the same team!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A big poster goes up in Star City: THE RESCUE RACE, ONE WEEK! Turbo the rabbit puffs out his chest. “I’ll win easy. I don’t need to practice.”',
  '{name} wants to try too. Coach Luna the wolf pup says, “Then let’s practice, every single day.” So they do, even in the rain.',
  'Turbo doesn’t practice at all. He naps in the sun and laughs. “Practice is for slowpokes!”',
  'Race day! Bang goes the starter. Turbo zooms ahead on his jet boots. Whoosh! He’s a long way in front.',
  'First, the wobbly bridge. Turbo zooms over it. {name} remembers practice and goes slow and steady, wobble, wobble, across.',
  'Next, the tall ladder to rescue a toy kitten. Turbo’s jet boots sputter. He forgot to charge them! He has never climbed before. {name} climbs up fast.',
  'Last, the puzzle door. Turbo bangs on it. {name} stays calm, thinks hard, and finds the answer. Click!',
  '{name} crosses the finish line first! The whole crowd cheers, and Coach Luna does a happy howl.',
  'But Turbo stomps his foot. “Not fair! My boots ran out!” And he walks off all by himself.',
  '{name} runs after him. “Turbo, you were really fast. Do you want to practice with us? Coach Luna is the best.”',
  'Turbo looks at his feet. “I’m sorry I was a bad sport,” he says. “Well done, {name}. You worked really hard.” They shake hands.',
  'The next morning, Turbo is the first one at practice. And next year, Turbo and {name} run the Rescue Race as a team.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A big poster goes up in Star City: THE RESCUE RACE, ONE WEEK FROM TODAY! Turbo the rabbit, who has jet boots and very fast feet, puffs out his chest. “I’ll win easy. I don’t need to practice.”',
  '{name} wants to try too. Coach Luna the wolf pup says, “Then let’s practice, every single day.” So they do. {name} falls off the balance beam and gets back on. {name} practices in the rain, and in the wind.',
  'Turbo doesn’t practice at all. He naps in the sun with his paws behind his head and laughs. “Practice is for slowpokes!”',
  'Race day! BANG goes the starter. Turbo zooms ahead on his jet boots. Whoosh! In two seconds, he’s a long, long way in front.',
  'First obstacle: the wobbly bridge. Turbo zooms over it. {name} remembers practice and goes slow and steady, arms out wide, wobble, wobble, across, without falling once.',
  'Next obstacle: climb the tall ladder and rescue a toy kitten. Turbo’s jet boots sputter and stop. He forgot to charge them! And he has never climbed a ladder before. {name} climbs up, quick and sure, and saves the kitten.',
  'Last obstacle: the puzzle door, which only opens if you fit the shapes in the right order. Turbo bangs on it. {name} stays calm, thinks hard, and finds the answer. Click!',
  '{name} crosses the finish line first! The whole crowd cheers, Lumi jumps up and down, and Coach Luna does a long, happy howl.',
  'But Turbo stomps his foot so hard that dust flies up. “Not fair! My boots ran out!” And he walks off all by himself, with his ears drooping.',
  '{name} doesn’t show off or say “I told you so.” Instead, {name} runs after him. “Turbo, you were really fast. Do you want to practice with us? Coach Luna is the best.”',
  'Turbo looks at his feet for a long time. “I’m sorry I was a bad sport,” he says quietly. “Well done, {name}. You worked really hard, and you deserved to win.” And they shake hands.',
  'The very next morning, Turbo is the first one at practice, boots fully charged. And next year, Turbo and {name} run the Rescue Race together, as a team, and have the best time ever.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A big poster goes up in Star City: THE RESCUE RACE, ONE WEEK FROM TODAY! Turbo the rabbit, who has jet boots and very fast feet, puffs out his chest. “I’ll win easy. I don’t even need to practice.”',
  '{name} wants to try too. Coach Luna the wolf pup says, “Then let’s practice, every single day.” So they do. {name} falls off the balance beam and gets right back on. {name} practices in the rain, and in the wind, and when it’s boring too.',
  'Turbo doesn’t practice at all. He naps in the sun with his paws behind his head and laughs at them. “Practice is for slowpokes!”',
  'Race day! BANG goes the starter. Turbo zooms ahead on his jet boots. Whoosh! In two seconds, he’s a long, long way in front, waving back at everyone.',
  'First obstacle: the wobbly bridge. Turbo zooms over it. {name} remembers practice and goes slow and steady, arms out wide, wobble, wobble, all the way across, without falling once.',
  'Next obstacle: climb the tall ladder and rescue a toy kitten. Turbo’s jet boots sputter and stop. He forgot to charge them! And he has never climbed a ladder before. {name} climbs up, quick and sure, and saves the kitten.',
  'Last obstacle: the puzzle door, which only opens if you fit the shapes in the right order. Turbo bangs on it and gets cross. {name} stays calm, thinks hard, and finds the answer. Click!',
  '{name} crosses the finish line first! The whole crowd cheers, Lumi jumps up and down, and Coach Luna does a long, happy howl that echoes all over Star City.',
  'But Turbo stomps his foot so hard that dust flies up. “Not fair! My boots ran out!” And he walks off all by himself, with his long ears drooping.',
  '{name} doesn’t show off or say “I told you so.” Instead, {name} runs after him. “Turbo, you were really, really fast. Do you want to practice with us? Coach Luna is the best.”',
  'Turbo looks at his feet for a long time. “I’m sorry I was a bad sport,” he says quietly. “Well done, {name}. You worked really hard, and you deserved to win.” And they shake hands, then hug.',
  'The very next morning, Turbo is the first one at practice, boots fully charged. And next year, Turbo and {name} run the Rescue Race together, as a team, and have the best time ever.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A big poster goes up in Star City: THE RESCUE RACE, ONE WEEK FROM TODAY! Turbo the rabbit, who has shiny jet boots and very fast feet, puffs out his chest. “I’ll win easy. I don’t even need to practice.”',
  '{name} wants to try too. Coach Luna the wolf pup says, “Then let’s practice, every single day.” So they do. {name} falls off the balance beam and gets right back on. {name} practices in the rain, and in the wind, and even when it’s boring.',
  'Turbo doesn’t practice at all. He naps in the sun with his paws behind his head and laughs at them from his deckchair. “Practice is for slowpokes!”',
  'Race day! BANG goes the starter. Turbo zooms ahead on his jet boots. Whoosh! In two seconds, he’s a long, long way in front, waving back at everyone over his shoulder.',
  'First obstacle: the wobbly bridge. Turbo zooms straight over it. {name} remembers practice and goes slow and steady, arms out wide, wobble, wobble, all the way across, without falling once.',
  'Next obstacle: climb the tall ladder and rescue a toy kitten from the top. Turbo’s jet boots sputter, cough and stop. He forgot to charge them! And he has never climbed a ladder before. {name} climbs up, quick and sure, and saves the kitten.',
  'Last obstacle: the puzzle door, which only opens if you fit the shapes in exactly the right order. Turbo bangs on it and gets cross. {name} stays calm, thinks hard, and finds the answer. Click!',
  '{name} crosses the finish line first! The whole crowd cheers, Lumi jumps up and down, and Coach Luna does a long, happy howl that echoes all over Star City.',
  'But Turbo stomps his foot so hard that dust flies up in a cloud. “Not fair! My boots ran out!” And he walks off all by himself, with his long ears drooping.',
  '{name} doesn’t show off or say “I told you so.” Instead, {name} runs after him. “Turbo, you were really, really fast. Do you want to practice with us? Coach Luna is the best coach in the galaxy.”',
  'Turbo looks at his feet for a long time. “I’m sorry I was a bad sport,” he says quietly. “Well done, {name}. You worked really hard, and you deserved to win.” And they shake hands, and then they hug.',
  'The very next morning, Turbo is the first one at practice, boots fully charged and a water bottle ready. And next year, Turbo and {name} run the Rescue Race together, as a team, and have the best time ever.',
];

export default {
  id: 'great-rescue-race',
  title: 'The Great Rescue Race',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'Speedy Turbo says practice is for slowpokes, but {name} trains every day for the Rescue Race, and learns how to be a kind winner too.',
  lesson: 'Hard work pays off; win kindly, lose bravely, and always offer a hand to your rival.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: a Star City obstacle course under a purple sky with a wobbly bridge, a tall ladder with a toy kitten, a colorful shape-puzzle door and a finish line with bunting, a cheering crowd, motion lines and sparkles, energetic and joyful. Turbo is a white rabbit with shiny jet boots. Luna is a small grey wolf pup with a glowing gold star on her head, with a coach’s whistle; Lumi a small orange fox with a softly glowing tail. The child wears a hero cape and sneakers.',
  scenes: [
    'A RESCUE RACE poster in Star City; Turbo the rabbit in jet boots puffing out his chest.',
    'The child practicing on a balance beam in the rain with Coach Luna and her whistle.',
    'Turbo napping in a deckchair in the sun, laughing.',
    'The starting line; Turbo zooming ahead in a whoosh of jet smoke.',
    'The child crossing a wobbly bridge with arms out, slow and steady.',
    'Turbo’s jet boots sputtering at the bottom of a tall ladder; the child climbing to rescue a toy kitten.',
    'The child calmly fitting shapes into a puzzle door; Turbo banging on it.',
    'The child crossing the finish line; the crowd cheering; Luna howling happily; Lumi jumping.',
    'Turbo stomping off with drooping ears.',
    'The child running after Turbo, holding out a hand.',
    'Turbo saying sorry; the two shaking hands.',
    'Turbo first at practice the next morning; next year, Turbo and the child racing side by side.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} practice extra hard: climbing the tall ladder, or walking the wobbly beam?',
      options: [
        {
          icon: '🪜',
          label: 'The ladder',
          line: '{name} climbs the ladder again and again, up and down, until it feels easy.',
        },
        {
          icon: '🤸',
          label: 'The wobbly beam',
          line: '{name} walks the wobbly beam again and again, until wobbling feels easy.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} celebrate: a happy victory dance, or a big thank-you hug for Coach Luna?',
      options: [
        {
          icon: '💃',
          label: 'Victory dance',
          line: '{name} does a little happy dance, and the crowd claps along.',
        },
        {
          icon: '🤗',
          label: 'Hug Coach Luna',
          line: '{name} gives Coach Luna a big thank-you hug. “We did it together!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
