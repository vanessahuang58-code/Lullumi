import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I’m Thaxter. Bat!',
  'Flip-flop jumper.',
  'Tweet-tweet! Bird!',
  'Stomp-stomp! Beast!',
  'Flip! Flop! Flip!',
  'Flip! Beast again!',
  'Upside down… 9?',
  'Oops! Tangled!',
  'No room for me.',
  'All alone.',
  '{name} asks, “Which team?”',
  'Sorry, everyone.',
  'Fur it is!',
  'Stitch, stitch, {name}.',
  'Shh. Sleepy meadow.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Thaxter. I’m a bat! I have wings like a bird, and fur like a beast. A beast is an animal with fur.',
  'Today the birds and the beasts play games. My sweater has feathers on one side and fur on the other. So I can be on BOTH teams!',
  'The birds win a race. So I put the feathers on the outside. “Tweet-tweet!” Now I’m a bird!',
  'Then the beasts win a game. Flip! I put the fur on the outside. “Stomp-stomp!” Now I’m a beast! I always want to win.',
  'Flip, flop, flip! I change again and again. {name} writes down who wins with chalk. The Fur team is winning! No, the birds are! It’s very close!',
  'Flip! I’m a beast again. But now my head is stuck in the sleeve! The birds and the beasts both look at me.',
  'It’s the last race! I hang upside down to see the numbers. That 6 looks like a 9! So I think the birds will win.',
  'I run with the birds. But the beasts win! I flip my sweater so fast that I fall down. “Which team are you really on?” asks {name}.',
  'I don’t know what to say. Now both teams sit down to eat. But nobody saved a place for me.',
  'I hang in a willow tree, all alone. I wanted to be on every team. Now I’m not on any team.',
  '{name} comes to find me. “What if nobody was winning?” asks {name}. “Then which team would you want?”',
  'I think hard. I pick the Fur team. They’re my friends. Then I tell both teams that I’m sorry.',
  '“You’re on our team,” says Morag the badger. “Even when we lose!” Then we all share some cake.',
  '{name} helps me sew my sweater, so it can’t flip. The fur is on the outside. There’s one feather too, for my bird friends.',
  'Now it’s night. The birds are in their nests. The beasts are in their beds. Shh.',
  'I’m on the Fur team, even when we lose. Goodnight, feathers. Goodnight, fur. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Thaxter Dusklewing, a fruit bat. Wings like a bird, fur like a beast. So I can join whichever team is winning!',
  'Today is the Feathers and Fur Games on Gloaming Meadow. Here is my jumper. Feathers on one side, fur on the other.',
  'The birds win the hoop race. “Tweet-tweet, can’t be beat!” I flip my jumper. I’m a bird, obviously. Look, wings.',
  'The beasts win the log roll. Flip! “Stomp-stomp, ROMP!” I’m a beast, obviously. Look, fur. Morag the badger says, “Hmm.”',
  'Flip, flop, flip, flop! My jumper gets baggier with every flip. {name} chalks up the scores. It’s very, very close.',
  'So, flip! I’m a beast again. But now my head is stuck through a sleeve. Captain Puffbeak and Morag give each other a look.',
  'Last race: the Moon Relay! I hang upside down to read the scoreboard. That 6 looks just like a 9. Birds must be winning!',
  'Flip! I race with the birds, but the beasts win! I flip back too fast and tumble, tangled. “Thaxter, which team are you really on?” asks {name}.',
  'I don’t know what to say. Both teams spread their picnic blankets. Neither blanket has a space for me.',
  'I hang in the willow as the sun goes down. Here’s a thing nobody tells you. Be on every team, and you end up on none.',
  'Then {name} sits under my branch and asks, “If nobody was winning, which team would you pick?” I think about it upside down.',
  'Fur, I decide. Morag taught me the log roll. I say sorry to both teams. “I swapped to win, not to be your friend.”',
  '“Fur it is,” says Morag. “And you stay fur, even when we lose.” “Splendid choosing,” says Puffbeak. Then everyone shares the moon cake.',
  '{name} helps me sew my jumper so it can’t flip. Fur side out, with one blue feather patch, to remember my bird friends.',
  'The meadow gets sleepy. Birds tuck into their nests. Beasts tuck into their burrows. I hang in the willow and keep watch.',
  'I am Thaxter Dusklewing. I’m on the Fur team, even when we lose. Goodnight, feathers. Goodnight, fur. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Thaxter Dusklewing, a small fruit bat with big ears. I have wings like a bird and fur like a beast. Which means I can join whichever team is winning. Clever, eh?',
  'Today is the Feathers and Fur Games on Gloaming Meadow. {name} is keeping score on the big chalkboard. And here is my jumper. Feathers on one side. Fur on the other.',
  'The birds win the hoop race. “Tweet-tweet, can’t be beat!” I flip my jumper feather side out. I’m a bird, obviously. Look, wings. Captain Puffbeak the puffin says, “Splendid!”',
  'Then the beasts win the log roll. Flip! “Stomp-stomp, ROMP!” I’m a beast, obviously. Look, fur. Morag Stumpsworth, the badger captain, looks at me. “Hmm,” she says.',
  'Flip, flop, flip, flop! My jumper gets baggier and stretchier with every flip. {name} chalks up the scores with a squeaky chalk. It’s very, very close.',
  'So, flip! I’m a beast again. But now my head is stuck through a sleeve, and one ear is poking out of the neck hole. Puffbeak and Morag give each other a look.',
  'Last race: the Moon Relay, at sunset! I hang upside down to read the scoreboard, because I think best upside down. That 6 looks just like a 9. The birds must be miles ahead!',
  'Flip! I race with the birds. But the beasts win! I try to flip back mid-flap, get stuck in my jumper and tumble into the clover. “Thaxter,” says {name}, “which team are you really on?”',
  'I open my mouth. Nothing comes out. Both teams spread out their picnic blankets, one for feathers, one for fur. Neither blanket has a space for me.',
  'I hang in the willow tree as the sun goes down, all on my own. Here is a thing nobody tells you. If you are on every team, at the end you are on none.',
  'Then {name} sits down under my branch and asks, “If nobody was winning, which team would you pick?” I think about it upside down. Then I think about it the right way up.',
  'Fur, I decide. Morag taught me the log roll, and she laughs like a hiccuping kettle. So I fly to both teams and say sorry. “I swapped to win. Not to be your friend.”',
  '“Fur it is,” says Morag. “And you stay fur, even when we lose.” “Splendid choosing,” says Puffbeak. “Fly hoops with us anyway.” And everyone shares the big moon cake.',
  '{name} helps me sew my jumper so it can never flip again. Fur side out, for good. With one blue feather patch on the elbow, to remember my bird friends.',
  'The meadow gets sleepy and slow. Birds tuck into their nests. Beasts curl up in their burrows. I’m a bat, so I hang in the willow, wide awake, and keep watch over them all.',
  'I am Thaxter Dusklewing. I’m on the Fur team, even when we lose. That’s what being on a team means. Goodnight, feathers. Goodnight, fur. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Thaxter Dusklewing, a small fruit bat with big ears and a very good opinion of myself. I have wings like a bird and fur like a beast. Which means I can join whichever team is winning. Clever, eh?',
  'Today is the Feathers and Fur Games on Gloaming Meadow. {name} is keeping score on the big chalkboard. And here is my jumper, knitted by my auntie. Feathers on one side. Fur on the other.',
  'First, the birds win the hoop race. “Tweet-tweet, can’t be beat!” I flip my jumper feather side out and join in. I’m a bird, obviously. Look, wings. Captain Puffbeak the puffin says, “Splendid flapping!”',
  'Then the beasts win the log roll. Flip! “Stomp-stomp, ROMP!” I’m a beast, obviously. Look, fur. Morag Stumpsworth, the badger captain, looks at me for a long time. “Hmm,” she says.',
  'Flip, flop, flip, flop! Every time a team wins, I swap. My jumper gets baggier and stretchier with every flip. {name} chalks up the scores with a squeaky chalk. It’s very, very close.',
  'So, flip! I’m a beast again. But now my head is stuck through a sleeve, and one ear is poking out of the neck hole like a flag. Puffbeak and Morag give each other a look.',
  'Last race: the Moon Relay, at sunset! I hang upside down to read the scoreboard, because I always think best upside down. That 6 looks exactly like a 9. The birds must be miles ahead!',
  'Flip! I race with the birds. But the beasts win! I try to flip back mid-flap, get stuck inside my own jumper and tumble into the clover. “Thaxter,” says {name}, “which team are you really on?”',
  'I open my mouth. Nothing comes out, which has never happened before. Both teams spread out their picnic blankets, one for feathers, one for fur. Neither blanket has a space left for me.',
  'I hang in the willow tree as the sun goes down, all on my own. Here is a thing nobody tells you about being on every team. When the games are over, you are on none.',
  'Then {name} sits down under my branch and asks a question. “If nobody was winning, which team would you pick?” I think about it upside down. Then, for once, I think about it the right way up.',
  'Fur, I decide. Morag taught me the log roll, and she laughs like a hiccuping kettle. So I fly to both teams and say sorry. “I swapped sides to win. Not to be your friend. That was wrong.”',
  '“Fur it is,” says Morag. “And you stay fur, even when we lose.” “Splendid choosing,” says Puffbeak. “Fly hoops with us anyway, any time.” And everyone, feathers and fur, shares the big moon cake.',
  '{name} helps me sew my jumper so it can never flip again. Fur side out, for good. With one blue feather patch on the elbow, to remember my bird friends. It’s the best jumper I’ve ever had.',
  'The meadow gets sleepy and slow. Birds tuck their heads under their wings in their nests. Beasts curl up in their burrows. I’m a bat, so I hang in the willow, wide awake, and keep watch over them all.',
  'I am Thaxter Dusklewing. I’m on the Fur team, even when we lose. It turns out that’s what being on a team means. Goodnight, feathers. Goodnight, fur. Goodnight, {name}. Sleep tight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Thaxter Dusklewing, a small fruit bat with big ears and a very good opinion of myself. I have wings like a bird and fur like a beast. Which means, handily, I can join whichever team is winning. Clever, eh? I thought so too.',
  'Today is the Feathers and Fur Games on Gloaming Meadow, under a sky with three little moons. {name} is keeping score on the big chalkboard. And here is my jumper, knitted by my auntie. Feathers on one side. Fur on the other. Genius.',
  'First, the birds win the hoop race. “Tweet-tweet, can’t be beat!” I flip my jumper feather side out and join the cheering. I’m a bird, obviously. Look, wings. Captain Puffbeak, a puffin with a stripy beak, says, “Splendid flapping!”',
  'Then the beasts win the log roll. Flip! “Stomp-stomp, ROMP!” I’m a beast, obviously. Look, fur. Morag Stumpsworth, the badger captain, looks at me for a long, long time over her chalky stripes. “Hmm,” she says.',
  'Flip, flop, flip, flop! Every time a team wins, I swap. My poor jumper gets baggier and stretchier with every single flip. {name} chalks up the scores with a very squeaky chalk. It’s close. It’s very, very close.',
  'So, flip! I’m a beast again. But now my head is stuck through a sleeve, and one ear is poking out of the neck hole like a little flag. Puffbeak and Morag give each other a look. It is not a good look.',
  'Last race: the Moon Relay, at sunset! I hang upside down from the scoreboard to read it, because I always think best upside down. Hang on. That 6 looks exactly like a 9. The birds must be miles ahead!',
  'Flip! I race with the birds. But the beasts win! I try to flip back mid-flap, get completely stuck inside my own jumper and tumble into the clover like a sock. “Thaxter,” says {name} quietly, “which team are you really on?”',
  'I open my mouth. Nothing comes out, which has never once happened before. Both teams spread out their picnic blankets, one for feathers and one for fur. I hover between them. Neither blanket has a space left for me.',
  'I hang in the willow tree as the sun goes down, all on my own, with the moons coming up one by one. Here is a thing nobody tells you about being on every team. When the games are over, you are on none.',
  'Then {name} sits down under my branch and asks me a question. “If nobody was winning, which team would you pick?” I think about it upside down. Then, for the first time in ages, I think about it the right way up.',
  'Fur, I decide. Morag taught me the log roll, and she laughs like a hiccuping kettle. So I fly to both blankets and say sorry. “I swapped sides because I wanted to win. Not because I wanted to be your friend. That was wrong.”',
  '“Fur it is,” says Morag. “And you stay fur, even when we lose.” “Splendid choosing,” says Puffbeak. “Fly hoops with us anyway, any time you like.” And everyone, feathers and fur, shares the big moon cake together.',
  '{name} helps me sew my jumper so it can never flip again. Fur side out, for good. With one blue feather patch on the elbow, so I always remember my bird friends. It is, without a doubt, the best jumper I have ever had.',
  'The meadow grows sleepy and slow. Birds tuck their heads under their wings in their nests. Beasts curl up, nose to tail, in their burrows. I’m a bat, so I hang in the willow, wide awake, and keep a quiet watch over them all.',
  'I am Thaxter Dusklewing. I’m on the Fur team, even when we lose. It turns out that’s what being on a team actually means. Goodnight, feathers. Goodnight, fur. Goodnight, little moons. Goodnight, {name}. Sleep tight.',
];

export default {
  id: 'thaxter-dusklewing-is-on-the-winning-team',
  title: 'Thaxter Dusklewing Is on the Winning Team (Whichever One That Is)',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'wry-first-person',
  touches: ['shout-along', 'slow-down'],
  source: {
    tale: 'The Birds, the Beasts, and the Bat',
    origin: 'Aesop’s Fables (Townsend no. 247)',
  },
  blurb:
    'Thaxter the fruit bat has a jumper with feathers on one side and fur on the other, so he can join whichever team is winning. Then he reads the scoreboard upside down, and {name} asks the one question he can’t answer.',
  lesson:
    'If you keep swapping sides just to win, you end up with no side at all; real friends stick together.',
  artStyle:
    'Soft cut-paper collage with gentle watercolour washes, glowing toward dusk: Gloaming Meadow with clover, a big wooden chalkboard scoreboard, hoops on poles, a fallen log, two picnic blankets (one sky blue, one earthy brown) and a drooping willow tree, under a sky with three small moons that rise as the book goes on. Palette moves from bright meadow greens and buttercup yellows to lavender, plum and deep navy. Thaxter Dusklewing is a small cinnamon-brown fruit bat with very big pink-lined ears and a cheeky smirk, wearing a lumpy knitted jumper that is blue feather-patterned on one side and brown fur-patterned on the other, getting baggier and more stretched every page; at the end it is fur side out with one blue feather patch on the elbow. Captain Puffbeak is a round puffin with a red-orange stripy beak and a whistle; Morag Stumpsworth is a stocky badger with chalk smudges on her stripes. The child holds a stub of chalk. Funny by day, hushed and cosy by night.',
  scenes: [
    'Thaxter the fruit bat hanging upside down from a sign saying FEATHERS AND FUR GAMES, grinning out at the reader; the meadow behind.',
    'Thaxter showing off his reversible jumper, one sleeve blue feathers, one brown fur; the child at the big chalkboard scoreboard.',
    'Birds flying through hoops; Thaxter in feather-side-out jumper cheering with them; Captain Puffbeak the puffin blowing a whistle.',
    'Beasts rolling a big log; Thaxter flipped fur-side-out stomping along; Morag the badger watching him with one eyebrow raised.',
    'A blur of Thaxter flipping his jumper again and again, getting baggier; the child chalking close scores.',
    'Thaxter with his head through a sleeve and one ear out the neck hole; Puffbeak and Morag sharing a look.',
    'Sunset: Thaxter hanging upside down from the scoreboard, a 6 looking like a 9 from his view, a little thought bubble of birds winning.',
    'Thaxter tangled inside his jumper tumbling into the clover as the beasts cross the finish line; the child looking at him kindly.',
    'Two picnic blankets, blue and brown, full of animals eating; Thaxter hovering between them with nowhere to land.',
    'Thaxter hanging alone in the drooping willow, the first little moon rising, the sky turning lavender.',
    'The child sitting under the willow branch looking up; Thaxter thinking upside down, then turning the right way up.',
    'Thaxter bowing to both teams, saying sorry; Morag’s face softening into a big laugh.',
    'Everyone, feathers and fur, sharing a big round moon cake on joined-up blankets; Puffbeak handing Thaxter a slice.',
    'The child and Thaxter sewing the jumper by lantern light, fur side out, adding a blue feather patch on the elbow.',
    'The sleepy meadow at night: birds in nests, badgers and rabbits curled in burrows, three moons overhead.',
    'Thaxter hanging peacefully in the willow in his mended jumper, keeping watch; everything still and starry.',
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
      ask: 'Which game should {name} chalk up next?',
      options: [
        {
          icon: '🥄',
          label: 'Acorn-and-spoon race',
          line: '{name} chalks up the acorn-and-spoon race, and the Fur team wins it.',
        },
        {
          icon: '🎾',
          label: 'Tail-ball',
          line: '{name} chalks up tail-ball, and the Fur team wins it.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} take to lonely Thaxter in the willow?',
      options: [
        {
          icon: '🍑',
          label: 'A ripe fig',
          line: '{name} comes to the willow with a ripe fig for me.',
        },
        {
          icon: '🏮',
          label: 'A little lantern',
          line: '{name} comes to the willow with a little lantern.',
        },
      ],
    },
  ],
} satisfies StarterStory;
