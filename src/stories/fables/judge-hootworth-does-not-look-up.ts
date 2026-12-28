import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The Hall of Fairness.',
  'THUMP. FAIR.',
  'THUMP. FAIR. Head down.',
  'A nest. So safe.',
  'Peep, peep, peep.',
  'Off they fly.',
  '“Not me.”',
  'A tail? “Not me.”',
  'Fill in a form.',
  'Head down.',
  'Not fair.',
  '{name} looks up.',
  '“It’s cold.”',
  'THUMP. “Me.”',
  'Shh. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Animals come to this big hall when they have a problem. A judge tells them what’s fair.',
  'Hootworth is the judge. He’s an owl. When he picks what’s fair, he uses his stamp. THUMP.',
  'Two bugs want the same crumb. “You get half each,” he says. THUMP. That’s fair. But he never looks up!',
  'Mrs Swoopley is a bird. She makes her nest at the top of the hall. “It’s safe here,” she says.',
  'She has three loud chicks. Chicks are baby birds. “Goodnight,” she tells them. “You’re safe here.”',
  'One night, they all go out to learn to fly. Now the nest is empty. It’s warm, too.',
  'Here comes Morley the snake. He climbs up to the nest, and he gets in! “It’s not me,” he says.',
  'The birds come home. There’s a tail in their nest! “Who’s in there?” “Not me,” says Morley.',
  'Mrs Swoopley flies down to the judge. “Someone took my nest!” “Write it on this paper,” he says. He doesn’t look up.',
  'The paper says, “Where is it?” “It’s right here! It’s on top of your head!” she says. But the judge just looks down.',
  '“You’re fair to everyone else,” she says. “But you’re not fair to me. You don’t even look!”',
  '{name} looks up. {name} points at the nest. So the judge looks up too, for the first time. “Oh!” he says.',
  '“It’s not me,” says Morley. “It IS you,” says the judge. “I was cold,” says Morley.',
  'So the judge finds a fair way. THUMP. Mrs Swoopley gets her nest. And Morley gets the judge’s warm pillow!',
  'Now there’s a new sign in the hall. It says LOOK UP. Goodnight, {name}. Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is the Hall of Fairness, under a round moon. Judge Hootworth decides what is fair here.',
  'Judge Hootworth is an owl. He reads with his head down. THUMP goes his stamp. FAIR.',
  'Two beetles want one crumb. THUMP. Half each. FAIR. The judge never looks up. Not once.',
  'Mrs Swoopley the swallow builds her nest high in the rafters. “The safest place in town,” she says.',
  'Three fluffy, loud chicks live in the nest with her. “Goodnight,” says Mrs Swoopley. “You are safe here.”',
  'Off they go for flying practice. Round the moon. The nest is empty. The nest is very cosy.',
  'Morley Slithersby the snake slides up a pillar. “Not me,” he says. Nobody asked him anything.',
  'Mrs Swoopley comes home. The nest has a tail hanging out. “Is that my nest?” “Not me,” says the nest.',
  'The chicks shiver on the rafter. Mrs Swoopley flies down. “Someone took my nest!” “Fill in this form,” says the judge.',
  'WHERE WAS IT TAKEN? Here. Above your head. The judge reads with his head down. He reaches for his stamp.',
  '“This was the fairest place I knew,” says Mrs Swoopley. “But nobody here is fair to me.” The stamp stops.',
  'Then {name} does something nobody here has done. {name} looks up. And points. Slowly, the judge looks up too. “Oh.”',
  '“Not me,” says Morley. “You are in the nest,” says the judge. “It is cold downstairs,” says Morley.',
  'THUMP. The nest goes back to Mrs Swoopley. “Who would like my warm cushion?” asks the judge. “Me,” says Morley.',
  'Chicks in the nest. Morley on the cushion. A new sign: LOOK UP. Goodnight, {name}. One chick is not in the nest.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is the Hall of Fairness, on Gavel Hill, under a round moon. Small creatures bring their quarrels here. Judge Hootworth decides what is fair. Every day.',
  'This is Judge Hootworth. He is an owl. He reads with his head down. Then he stamps the paper. THUMP. FAIR. He likes stamping very much.',
  'Two beetles want one crumb. THUMP. Half each. FAIR. A snail is too slow. THUMP. Snails may be slow. FAIR. The judge never looks up.',
  'This is Mrs Swoopley. She is a swallow. Her nest is high in the rafters of the Hall of Fairness. “The safest place in town,” she says. “Everyone here is fair.”',
  'In the nest are three chicks. Fluffy. Loud. Every night, Mrs Swoopley sweeps the nest tidy with her forked tail. “Goodnight,” she says. “You are safe here.”',
  'Off they go for flying practice. Round the moon. Round the bell tower. The nest is empty. The nest is very cosy. The nest is empty for a while.',
  'This is Morley Slithersby. He is a snake. He slides up a pillar. “Not me,” he says. Nobody has asked him anything. Up he goes.',
  'Mrs Swoopley comes home. The nest looks a little fuller. It has a tail hanging out. “Is that my nest?” asks Mrs Swoopley. “Not me,” says the nest.',
  'The chicks sit on the cold rafter in a row. Mrs Swoopley flies down. “Someone took my nest,” she says. “Fill in this form,” says the judge.',
  'WHAT WAS TAKEN? A nest. WHERE? Here. In this hall. Above your head. The judge reads it with his head down. He reaches for his stamp.',
  '“This was the fairest place I knew,” says Mrs Swoopley. “And it is the one place where nobody is fair to me.” The stamp stops in the air.',
  'Then {name} does something nobody here has ever done. {name} looks up. And points. Slowly, for the very first time, the judge looks up too. “Oh.”',
  'The judge flies up. “Not me,” says Morley. “You are in the nest,” says the judge. A long quiet. “It is cold downstairs,” says Morley. “The nest is warm.”',
  'THUMP. The judge stamps something in his own hall. The nest goes back to Mrs Swoopley. “Who would like my warm cushion by the stove?” “Me,” says Morley.',
  'The chicks are asleep in their nest. Morley is asleep on the cushion. The new sign says: LOOK UP. Goodnight, {name}. One chick is not in the nest. It is fine.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is the Hall of Fairness, on top of Gavel Hill, under a round moon. Small creatures bring their small quarrels here. Judge Hootworth decides what is fair. Every single day.',
  'This is Judge Hootworth. He is an owl. He reads his papers with his head down. Then he stamps them with his big rubber stamp. THUMP. FAIR. He likes stamping very much.',
  'Two beetles want one crumb. THUMP. Half each. FAIR. An ant says a snail is too slow. THUMP. Snails may be slow. FAIR. The judge does not look up. The judge never looks up.',
  'This is Mrs Swoopley. She is a swallow. She has built her nest high in the rafters of the Hall of Fairness. “The safest place in town,” she says. “Everyone here is fair.”',
  'In the nest are three chicks. They are fluffy. They are loud. Every night, Mrs Swoopley sweeps the nest tidy with her forked tail and says, “Goodnight. You are safe here.”',
  'Off they go for flying practice. Round the moon. Round the bell tower. Round again. The nest is empty. The nest is very cosy. The nest is empty for a while.',
  'This is Morley Slithersby. He is a snake. He slides up a pillar of the Hall of Fairness. “Not me,” he says. Nobody has asked him anything. Up he goes. Toward the rafters.',
  'Mrs Swoopley and the chicks come home. The nest looks a little different. A little fuller. It has a tail hanging out. “Is that my nest?” asks Mrs Swoopley. “Not me,” says the nest.',
  'The three chicks sit on the rafter in a row. It is cold. Mrs Swoopley flies down. “Someone has taken my nest,” she says. “Please fill in this form,” says the judge.',
  'The form is long. WHAT WAS TAKEN? A nest. WHERE? Here. In this hall. Above your head. The judge reads it with his head down. He reaches for his stamp.',
  '“I came here because this was the fairest place I knew,” says Mrs Swoopley. “And it is the one place where nobody is fair to me.” The stamp stops in the air.',
  'Then {name} does something nobody in the Hall of Fairness has ever done. {name} looks up. And points. Slowly, for the very first time, the judge looks up too. “Oh,” says the judge.',
  'The judge flies up. “Not me,” says Morley. “You are in the nest,” says the judge. A long quiet. “It is cold downstairs,” says Morley. “The floor is stone. The nest is warm.”',
  'THUMP. The judge stamps something in his own hall for the first time. The nest goes back to Mrs Swoopley. “Who would like my warm cushion by the stove?” asks the judge. “Me,” says Morley.',
  'Now the chicks are asleep in their nest. Morley is asleep on the cushion. Over the judge’s desk is a new sign: LOOK UP. Goodnight, {name}. One chick is not in the nest. It is fine.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is the Hall of Fairness. It sits on top of Gavel Hill, under a round moon. Every day, small creatures bring their small quarrels here. And every day, Judge Hootworth decides what is fair.',
  'This is Judge Hootworth. He is an owl. He reads his papers very carefully, with his head down. When he decides, he stamps the paper with his big rubber stamp. THUMP. FAIR. He likes stamping very much.',
  'Two beetles both want one crumb. THUMP. Half each. FAIR. An ant says a snail is too slow on the path. THUMP. Snails may be slow. FAIR. The judge does not look up. The judge never looks up.',
  'This is Mrs Swoopley. She is a swallow. She has built her nest high up in the rafters of the Hall of Fairness. “This is the safest place in town,” she says. “Everyone here is fair.”',
  'In the nest are three chicks. They are fluffy. They are loud. Every night Mrs Swoopley sweeps the nest tidy with her forked tail, tucks in the chicks, and says, “Goodnight. You are safe here.”',
  'Off they go for flying practice. Round the moon. Round the bell tower. Round again. The nest is empty. The nest is very cosy. The nest is empty for quite a while.',
  'This is Morley Slithersby. He is a snake. He slides up a pillar of the Hall of Fairness. “Not me,” he says. Nobody has asked him anything. He keeps sliding. Up. Up. Toward the rafters.',
  'Mrs Swoopley and the chicks come home. The nest looks a little different. It is a little fuller. It has a tail hanging out of it. “Is that my nest?” asks Mrs Swoopley. “Not me,” says the nest.',
  'The three chicks sit on the rafter in a row. It is cold on the rafter. Mrs Swoopley flies down to the judge. “Someone has taken my nest,” she says. “Please fill in this form,” says the judge.',
  'The form is long. Mrs Swoopley fills it in. WHAT WAS TAKEN? A nest. WHERE? Here. In this hall. Above your head. The judge reads it with his head down. He reaches for his stamp.',
  'Mrs Swoopley puts down the pen. “I came here because this was the fairest place I knew,” she says. “And it is the one place where nobody is being fair to me.” The stamp stays in the air.',
  'Then {name} does something nobody in the Hall of Fairness has ever done. {name} looks up. And points. The judge looks at the pointing finger. Then, slowly, for the very first time, the judge looks up. “Oh,” says the judge.',
  'The judge flies up to the rafters. “Not me,” says Morley. “You are in the nest,” says the judge. Morley is quiet for a long time. “It is cold downstairs,” says Morley. “The floor is stone. The nest is warm.”',
  'THUMP. The judge stamps something in his own hall for the very first time. The nest goes back to Mrs Swoopley. Then the judge holds up his own velvet cushion. “Who would like this, by the warm stove?” Morley says, “Me.”',
  'Now the chicks are asleep in their nest. Morley is asleep on the cushion. Above the judge’s desk there is a new sign: LOOK UP. The Hall of Fairness is very quiet. Goodnight, {name}. One chick is not in the nest. It is fine.',
];

export default {
  id: 'judge-hootworth-does-not-look-up',
  title: 'Judge Hootworth Does Not Look Up',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'deadpan',
  touches: ['small-outsmarts-big', 'big-little-moments'],
  source: {
    tale: 'The Swallow, the Serpent, and the Court of Justice',
    origin: "Aesop's Fables (Townsend no. 82)",
  },
  blurb:
    'Judge Hootworth stamps everything FAIR, but he never looks up. So when a snake who keeps saying “Not me” moves into the swallow’s nest right above his desk, it takes {name} to do the one thing nobody in the Hall of Fairness has ever done.',
  lesson: 'Being fair starts right where you are, even right above your own head.',
  artStyle:
    'Quiet, flat ink-and-wash in the manner of an old woodblock, with lots of empty space and a calm, steady eye level, so the reader can see things the characters miss. Palette: dusk blue, warm stone grey, candle amber, soot black and a single accent of stamp red for every FAIR. The Hall of Fairness is a small stone courthouse on a round hill, with tall pillars, dark wooden rafters, a round window holding the moon, a high judge’s desk and a little iron stove. Judge Hootworth is a stout tawny owl with half-moon spectacles hanging on a cord (never on his head), a black robe with a white collar, and a huge wooden rubber stamp that prints FAIR in red; his head is always bent toward his papers until page twelve. Mrs Swoopley is a neat, glossy blue-black swallow with a rusty-red throat and a long forked tail she uses as a broom. Her three chicks are grey fluff balls with wide yellow beaks. Morley Slithersby is a long, mild, green-and-cream striped snake with sleepy eyes and a habit of looking away; when he is in the nest only his tail hangs out. The pictures always show what the words do not say. Still, dry, gentle and a little funny, nothing scary.',
  scenes: [
    'The small stone Hall of Fairness on a round hill, a moon in its round window.',
    'Judge Hootworth at his high desk, head bent over papers, stamping FAIR in red.',
    'Two beetles holding half a crumb each; a snail and an ant; the judge still looking down.',
    'Mrs Swoopley building her nest high in the dark rafters, right above the judge’s head.',
    'Three loud grey chicks in the nest; Mrs Swoopley sweeping it tidy with her forked tail.',
    'Mrs Swoopley and the chicks flying in a loop around the moon; the empty nest in the rafters.',
    'Morley Slithersby sliding up a pillar, looking away, saying “Not me” to nobody.',
    'The nest, much fuller, with a long striped tail hanging out; Mrs Swoopley and the chicks staring at it.',
    'Three chicks shivering in a row on a bare rafter; Mrs Swoopley at the desk, the judge handing her a long form.',
    'The long form with WHERE? Here. Above your head. The judge reading it, head down, reaching for the stamp.',
    'Mrs Swoopley with the pen put down; the stamp frozen in mid-air.',
    'The child looking up and pointing; the judge slowly tipping his head back for the first time; the tail in the rafters.',
    'The judge and Morley face to face in the rafters, Morley looking away, curled snugly in the nest.',
    'A red FAIR stamped on the form; the nest back with the swallows; the judge holding out his velvet cushion by the warm stove; Morley sliding toward it.',
    'Night in the hall: chicks asleep in the nest, Morley asleep on the cushion by the stove with one tiny chick asleep on his coils, a sign over the desk reading LOOK UP.',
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
      ask: 'What should the chicks practise tonight, {name}: loop-the-loops, or upside-down swoops?',
      options: [
        {
          icon: '🔄',
          label: 'Loop-the-loops',
          line: 'Loop-the-loops tonight. The chicks are very wobbly at them.',
        },
        {
          icon: '🙃',
          label: 'Upside-down swoops',
          line: 'Upside-down swoops tonight. The chicks are very dizzy.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What should {name} do now: listen very hard, or squint into the dark?',
      options: [
        {
          icon: '👂',
          label: 'Listen very hard',
          line: '{name} listens. From somewhere high comes a small, snaky snore.',
        },
        {
          icon: '👀',
          label: 'Squint into the dark',
          line: '{name} squints. Somewhere high, something twitches.',
        },
      ],
    },
  ],
} satisfies StarterStory;
