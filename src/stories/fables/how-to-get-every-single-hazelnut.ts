import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'How to get ALL the nuts, {name}!',
  'Step one: find the jar.',
  'Step two: fill cheeks. Mmf!',
  'Step three: grab lots!',
  'Step four: pull. STUCK!',
  'Pull, {name}! Pull!',
  'Wiggle! Roll, roll!',
  'Down the hill!',
  'Another jar? PLOP!',
  '{name} says, “Let go of half!”',
  'Pop! Free!',
  'A few. Then a few more.',
  'Ducks! Nuts!',
  'New step one: a few.',
  'Sharing, {name}! Crunch!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This book is by Chomperton. He’s a chipmunk. It tells {name} how to get ALL the nuts out of a jar!',
  'Step one: find the jar. Mrs. Slowsworth the sloth wants to tell him something. “Please… only… take…” But she’s so slow! He doesn’t wait.',
  'Step two: put nuts in your cheeks first. He puts in twelve! Now his mouth is so full that he can only say “Mmf.”',
  'Step three: put your paw in the jar. Grab lots of nuts. Now grab even MORE! Hold them all very tight.',
  'Step four: pull your paw out. But it won’t come out! His paw is too full of nuts. He’s STUCK!',
  'Step five: ask {name} to hold the jar. Chomperton pulls and pulls. Heave! Ho! But he’s still stuck.',
  'Step six: wiggle. Wiggle, wiggle! Oops! The jar rolls out the door, and Chomperton rolls out with it!',
  'Roll, roll, roll! Bump, bump! They go down a big hill, all the way to a pond.',
  'Chomperton looks in the water. He sees a chipmunk with a jar! It’s just him, but he doesn’t know. “MINE!” he shouts. PLOP! The nuts fall out of his mouth!',
  '“Your paw is too full,” says {name}. “Let go of half the nuts, and it will come out.” “HALF?” says Chomperton.',
  'So he opens his paw, and some nuts fall out. Pop! His paw comes right out! He’s free!',
  'He takes out a few nuts. Then he takes a few more. “Oh! I can get them all if I take a few at a time!”',
  'The ducks go under the water, and they find the nuts he dropped. So Chomperton shares his nuts with them, and with {name} too.',
  'Now he makes a new book. Step one: take a few nuts. Step two: come back tomorrow and get a few more. Step three: share!',
  'Here comes Mrs. Slowsworth at last. “…a few… at a time… dears,” she says. That’s what she wanted to tell him! Crunch, crunch, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'How to Get Every Single Hazelnut Out of the Jar. A very good guide by Chomperton Puffcheek. You will need: one jar, one paw, and you, {name}.',
  'Step one: find the jar. It is in the Nut Nook. Mrs. Slowsworth the sloth starts to say, “Please… only… take…” Ignore her. She is very slow.',
  'Step two: fill your cheeks first, so you have room for MORE. Twelve nuts! (Note: now you can only say “Mmf.”)',
  'Step three: put your paw in the jar. Grab as many hazelnuts as you can. Then grab more. Squeeze them all tight.',
  'Step four: pull your paw out. Pull. Pull. Hmm. It will not come out. Your fist is too full. You are STUCK.',
  'Step five: ask {name} to hold the jar while you pull. Heave! Ho! Heave! Ho! Still stuck. Very, very stuck.',
  'Step six: do a wiggle. Wiggle, wiggle. Oops. The jar rolls out of the door, and you roll with it.',
  'Step seven: do not roll down Comet Hill. (Too late.) Roll, roll, roll, bump, all the way to the duck pond.',
  'Step eight: look! A chipmunk in the pond has an even bigger jar! Shout “MINE!” PLOP. Oh. Your cheek nuts fall into the water.',
  'This step is not in my guide. {name} says, “Chomperton, let go of half the nuts. Then your paw will fit.” “HALF?!”',
  'Chomperton opens his fist, just a bit. Some nuts drop back in the jar. Then, POP! His paw slides right out. Free!',
  'He takes out a few hazelnuts. Then a few more. Then a few more. “Oh,” he says. “A few at a time actually works.”',
  'Then the ducks dive down and bring back his twelve cheek nuts. So Chomperton shares with the ducks, and with {name}.',
  'Here is the new guide. Step one: take a few. Step two: come back tomorrow for a few more. Step three: share.',
  'At last, Mrs. Slowsworth arrives at the pond. “…a few… at a time… dears.” Everybody laughs. Crunch, crunch, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'How to Get Every Single Hazelnut Out of the Jar: a very good guide by Chomperton Puffcheek, a chipmunk with a striped back and enormous cheeks. You will need: one jar, one paw, and you, {name}.',
  'Step one: find the jar. It is on the counter of the Nut Nook on Comet Corner, with a sign that says TAKE A FEW. Mrs. Slowsworth the sloth begins to say, “Please… only… take…” Ignore her. She is very slow.',
  'Step two: fill your cheeks first, so there is room in your paws for MORE. One, two, three… twelve hazelnuts! (Important note: you will now only be able to say “Mmf.”)',
  'Step three: put your paw in the jar. Grab as many hazelnuts as you can. Then grab some more. Squeeze them all into one big, lumpy, nutty fist.',
  'Step four: pull your paw out of the jar. Pull. Pull harder. Hmm. It will not come out. A fist full of nuts is much fatter than an empty paw. You are STUCK.',
  'Step five: ask {name} to hold the jar while you pull. Heave! Ho! Heave! Ho! Your tail goes stiff and your cheeks go purple. Still stuck. Very, very stuck.',
  'Step six: do a wiggle to loosen it. Wiggle, wiggle, wiggle. Oops. The jar tips over, rolls out of the door, and you roll right along with it.',
  'Step seven: do not roll down Comet Hill. (Too late.) Roll, roll, roll, bump, past the baker, past the bus stop, all the way down to the edge of the duck pond.',
  'Step eight: look into the pond! There is another chipmunk with an even BIGGER jar! Shout “MINE!” PLOP, plop, plop. Oh. All twelve cheek nuts fall into the water. And the other chipmunk was you.',
  'This step is not in my guide. {name} kneels by the jar and says, “Chomperton, let go of half the nuts. Then your paw will fit through.” “HALF?!” says Chomperton. “But half is LESS!”',
  'Chomperton grumbles. Then he opens his fist, just a little bit. Some nuts drop back into the jar. Then, POP! His paw slides right out. Free at last!',
  'He takes out a few hazelnuts. Then a few more. Then a few more after that. “Oh,” he says, very surprised. “A few at a time actually works. And my paw does not even hurt.”',
  'Then the ducks dive down, bottoms up, and bring back all twelve of his cheek nuts. So Chomperton does something he has never done before. Chomperton shares, with the ducks, and with {name}.',
  'Here is my new and improved guide. Step one: take a few. Step two: come back tomorrow and take a few more. Step three: share. Step four: do not shout at ponds.',
  'And at last, Mrs. Slowsworth arrives at the pond, very slowly, to finish what she was saying. “…a few… at a time… dears.” Everybody laughs. Crunch, crunch, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'How to Get Every Single Hazelnut Out of the Jar: a very good guide by Chomperton Puffcheek, a chipmunk with a striped back, a pencil behind one ear and enormous cheeks. You will need: one jar, one paw, and you, {name}.',
  'Step one: find the jar. It is on the counter of the Nut Nook on Comet Corner, with a little sign that says TAKE A FEW. Mrs. Slowsworth the sloth begins to say, “Please… only… take…” Ignore her. She is very, very slow.',
  'Step two: fill your cheeks first, so there is room in your paws for MORE. One, two, three, all the way to twelve hazelnuts! (Important note: you will now only be able to say “Mmf.” Sorry.)',
  'Step three: put your paw deep into the jar. Grab as many hazelnuts as you possibly can. Then grab some more. Squeeze them all together into one big, lumpy, nutty fist.',
  'Step four: pull your paw out of the jar. Pull. Pull harder. Hmm. It will not come out. A fist full of nuts is much, much fatter than an empty paw. You are completely STUCK.',
  'Step five: ask {name} to hold the jar while you pull. Heave! Ho! Heave! Ho! Your tail goes stiff and your stuffed cheeks go purple. Still stuck. Very, very, extremely stuck.',
  'Step six: do a wiggle to loosen things up. Wiggle, wiggle, wiggle. Oops. The jar tips over, rolls out of the shop door, and you roll right along with it, waving.',
  'Step seven: do not roll down Comet Hill. (Too late.) Roll, roll, roll, bump, past the baker, past the bus stop, past a very surprised snail, all the way down to the edge of the duck pond.',
  'Step eight: look into the pond! There is another chipmunk down there with an even BIGGER jar! Shout “MINE!” PLOP, plop, plop. Oh. All twelve cheek nuts tumble into the water. And that other chipmunk was just you.',
  'This step is not in my guide. {name} kneels down beside the jar and says, “Chomperton, let go of half the nuts. Then your paw will fit through the top.” “HALF?!” says Chomperton. “But half is LESS!”',
  'Chomperton grumbles a very long grumble. Then he opens his fist, just a little bit. Some nuts rattle back down into the jar. Then, POP! His paw slides right out. Free at last!',
  'He takes out a few hazelnuts. Then a few more. Then a few more after that. “Oh,” he says, very surprised indeed. “A few at a time actually works. And my paw does not even ache anymore.”',
  'Then the ducks dive down, bottoms up, and bring back all twelve of his cheek nuts, a little bit soggy. So Chomperton does something he has never, ever done before. Chomperton shares, with the ducks, and with {name}.',
  'Here is my new and very improved guide. Step one: take a few. Step two: come back tomorrow and take a few more. Step three: share them. Step four: never, ever shout at ponds.',
  'And at last, Mrs. Slowsworth arrives at the pond, very slowly, to finish what she was saying back at the shop. “…a few… at a time… dears.” Everybody laughs so hard. Crunch, crunch, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'How to Get Every Single Hazelnut Out of the Jar: a very good guide by Chomperton Puffcheek, a chipmunk with a striped back, a pencil behind one ear and the most enormous cheeks in town. You will need: one jar, one paw, and you, {name}. Ready?',
  'Step one: find the jar. It is on the counter of the Nut Nook on Comet Corner, under a sign that says TAKE A FEW. Mrs. Slowsworth the sloth, who owns the shop, begins to say, “Please… only… take…” Ignore her. She is very, very slow.',
  'Step two: fill your cheeks first, so there is room in your paws for MORE. One, two, three, keep going, all the way to twelve hazelnuts! (Important note: you will now only be able to say “Mmf.” Sorry about that.)',
  'Step three: put your paw deep, deep into the jar. Grab as many hazelnuts as you possibly can. Then grab some more, just in case. Squeeze them all together into one big, lumpy, magnificent nutty fist.',
  'Step four: pull your paw out of the jar. Pull. Pull harder. Hmm. It will not come out. It turns out a fist full of nuts is much, much fatter than an empty paw. Who knew? You are completely STUCK.',
  'Step five: ask {name} to hold the jar tight while you pull. Heave! Ho! Heave! Ho! Your tail goes stiff as a broom and your stuffed cheeks go purple. Still stuck. Very, very, extremely, outrageously stuck.',
  'Step six: do a little wiggle to loosen things up. Wiggle, wiggle, wiggle. Oops. The jar tips over, rolls straight out of the shop door, and you roll right along with it, waving goodbye.',
  'Step seven: do not roll down Comet Hill. (Too late.) Roll, roll, roll, bump, past the baker, past the bus stop, past a very surprised snail on a skateboard, all the way down to the very edge of the duck pond.',
  'Step eight: look into the pond! There is another chipmunk down there, with an even BIGGER jar of nuts! Shout “MINE!” PLOP, plop, plop. Oh. All twelve cheek nuts tumble into the water. And that other chipmunk was only your own reflection.',
  'This step is definitely not in my guide. {name} kneels down beside the jar and says, “Chomperton, let go of half the nuts. Then your paw will fit through the top.” “HALF?!” says Chomperton, horrified. “But half is LESS!”',
  'Chomperton grumbles a very long, very wobbly grumble. Then he opens his fist, just a tiny bit. Some nuts rattle back down into the jar. Then, POP! His paw slides right out, like a cork from a bottle. Free at last!',
  'He takes out a few hazelnuts. Then a few more. Then a few more after that, and a few more after those. “Oh,” he says, very surprised indeed. “A few at a time actually works. And my paw does not even ache anymore.”',
  'Then the ducks dive down, bottoms up, and bring back all twelve of his cheek nuts, only a little bit soggy. So Chomperton does something he has never, ever done before in his whole stripy life. Chomperton shares, with the ducks, and with {name}.',
  'Here is my new and extremely improved guide. Step one: take a few. Step two: come back tomorrow and take a few more. Step three: share them with someone. Step four: never, ever shout at ponds. They do not shout back.',
  'And at last, Mrs. Slowsworth arrives at the pond, very slowly, to finish what she was saying back at the shop this morning. “…a few… at a time… dears.” Everybody laughs until their tummies hurt. Crunch, crunch, {name}!',
];

export default {
  id: 'how-to-get-every-single-hazelnut',
  title: 'How to Get Every Single Hazelnut Out of the Jar',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'how-to',
  touches: ['talks-to-reader', 'cheeky-and-patient'],
  source: { tale: 'The Boy and the Filberts', origin: "Aesop's Fables (Townsend no. 47)" },
  blurb:
    'Chomperton Puffcheek has written a foolproof guide to emptying the nut jar. Step two: fill your cheeks. Step four: get stuck. Step seven: do not roll down the hill. Luckily {name} knows a step that is not in the guide, and the sloth who owns the shop is still finishing her sentence.',
  lesson: 'Grab too much at once and you get stuck. Take a few at a time, and share.',
  artStyle:
    'Bright, chunky crayon and colored-pencil drawings with scribbly texture, like a kid’s instruction manual come to life: each page has a big numbered STEP label in a hand-drawn box and little dotted arrows and diagrams in the margins. Setting: Comet Corner, a steep little town street with a bakery, a bus stop and the Nut Nook shop (a round wooden shop with a comet-shaped sign), running down Comet Hill to a reedy duck pond, under a pale green sky with a small comet trail. Palette: hazelnut brown, autumn orange, pond blue and sunny yellow. Chomperton Puffcheek is a small, quick chipmunk with a striped back, a pencil behind one ear and a clipboard guide; when his cheeks are stuffed they bulge like two balloons, and from page 4 to page 11 his right paw is stuck in a big glass jar of hazelnuts. Mrs. Slowsworth is a kindly, very slow brown sloth in a flowered apron and half-moon glasses, shown a little further along on each page where she appears, slowly following. Three white ducks at the pond. Busy, funny and warm.',
  scenes: [
    'Title-page style: Chomperton holding up his clipboard guide with a YOU WILL NEED list (one jar, one paw, you); the child looking on.',
    'STEP 1: the Nut Nook counter with a huge jar of hazelnuts and a TAKE A FEW sign; Mrs. Slowsworth mid-word, one claw raised.',
    'STEP 2: Chomperton stuffing hazelnuts into his cheeks, a counting row 1 to 12 in the margin, cheeks ballooning.',
    'STEP 3: Chomperton’s paw deep in the jar, squeezing a fat fist of nuts; a diagram arrow labeled MORE.',
    'STEP 4: Chomperton pulling, the jar stuck on his paw; a diagram comparing a flat empty paw and a fat nutty fist.',
    'STEP 5: the child holding the jar, Chomperton pulling, tail stiff, cheeks purple; HEAVE HO in big letters.',
    'STEP 6: Chomperton wiggling; the jar tipping and rolling out of the shop door with Chomperton attached.',
    'STEP 7 (crossed out): jar and chipmunk rolling down Comet Hill past the baker, the bus stop and a snail on a skateboard.',
    'STEP 8: Chomperton at the pond edge glaring at his own reflection holding a bigger-looking jar; twelve nuts plopping into the water.',
    'A blank NOT IN THE GUIDE box: the child kneeling by the jar, giving the idea; Chomperton horrified.',
    'Chomperton opening his fist; nuts rattling back; his paw popping free like a cork.',
    'Chomperton taking out a few nuts at a time, small neat piles growing beside the jar.',
    'Three ducks diving bottoms up and bringing back soggy nuts; Chomperton sharing with the ducks and the child.',
    'Chomperton’s new guide on his clipboard: STEP 1 TAKE A FEW, STEP 2 COME BACK TOMORROW, STEP 3 SHARE, STEP 4 DO NOT SHOUT AT PONDS.',
    'Mrs. Slowsworth finally arriving at the pond, finishing her sentence; everyone laughing and crunching hazelnuts.',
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
      ask: 'Chomperton’s paw is stuck! How should {name} help: hold the jar, or tickle Chomperton’s toes?',
      options: [
        {
          icon: '🫙',
          label: 'Hold the jar',
          line: '{name} grabs the jar with both hands.',
        },
        {
          icon: '🪶',
          label: 'Tickle his toes',
          line: '{name} tickles Chomperton’s toes, which does not help one bit. So {name} grabs the jar instead.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'The nuts went plop! What should {name} do first: wave to the ducks, or look closely at the jar?',
      options: [
        {
          icon: '🦆',
          label: 'Wave to the ducks',
          line: '{name} waves to the ducks, then looks closely at the stuck paw.',
        },
        {
          icon: '🔍',
          label: 'Look at the jar',
          line: '{name} looks closely at the stuck paw in the jar.',
        },
      ],
    },
  ],
} satisfies StarterStory;
