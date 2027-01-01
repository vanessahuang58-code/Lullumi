import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Nibble, nibble, {name}!',
  'Sniff! Rumble.',
  '“PSST! Come down!” “Nope!”',
  'Bleh! Plop!',
  'Swing? Nibble. TWANG!',
  'BOING! Bonk!',
  '“He wants our lunch!”',
  'Boing, boing… stuck!',
  '“MAMA!”',
  '“Rabbits?” “Hmph!”',
  '“Sheep? Ducks?” “Hmph!”',
  'Droop. “Oh.”',
  '“Sorry, everybody.”',
  'Hop! Nibble! Pop!',
  '“Thank you!” Bleh!',
  'Picnic! Munch, munch.',
  '“Come up!” “Nope!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Bibi have a picnic up on a cliff. Bibi is a little goat. She eats everything!',
  'Down below is Wystan the wolf. Sniff, sniff. He smells the sandwiches! He’s so hungry.',
  '“PSST! Bibi!” he says. “Come down! The grass is greener down here!” “Nope!” says Bibi.',
  '“THEN I’LL GET THE SANDWICHES,” he whispers. But he whispers so loud that they can hear him!',
  'Next he puts up a swing. “Come and swing!” But Bibi bites the rope. TWANG! It falls down.',
  'Next he gets a trampoline. “Jump down!” But Bibi just drops an apple on it. Boing… bonk! It hits his nose!',
  '“Why won’t you go down?” asks {name}. “He just wants our lunch,” says Bibi.',
  'Wystan tries to bounce up to them. Boing! Boing! Oh no! He lands in a bush, and he’s stuck!',
  '“MAMA!” he yells. Here comes his mama, with her knitting.',
  '“Get help, Mama!” “From the rabbits?” she asks. “You took their carrots.” “Hmph!” say the rabbits.',
  '“From the sheep? From the ducks? You took their food too.” “Hmph!” they all say.',
  '“Oh,” says Wystan. His ears go down. Now he’s so sad that he really does whisper.',
  '“Sorry, rabbits. Sorry, sheep. Sorry, ducks. And sorry, Bibi. I tried to trick you.”',
  'Bibi hops down to him! She eats the bush. Nibble, nibble. Pop! Now Wystan is free!',
  '“You came down!” he says. “You needed help,” says Bibi. “I didn’t come for the grass!”',
  'Now they all have a picnic. {name} gives everyone a sandwich. “THANK YOU!” says Wystan, very loud.',
  'Bibi goes back up. “Wystan! The grass is greener up here!” “Nope!” says Wystan. They laugh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'High up on Fiddlecliff, {name} and Bibi the goat kid have a picnic. Bibi nibbles everything. Nibble, nibble!',
  'Down below, Wystan Howlbottom the wolf lifts his big nose. Sniff, sniff. Sandwiches! His tummy rumbles.',
  '“PSST! Bibi!” he calls. “Come down! The grass is much greener down here!” Bibi shakes her head. “Nope!”',
  'Wystan cannot whisper. “THEN I’LL GET THE SANDWICHES,” he whispers, very loudly. Bibi blows a raspberry. Bleh! Plop!',
  'Next, Wystan hangs a swing from a tree. “Come and swing!” Bibi leans over and nibbles the rope. TWANG!',
  'Next, he drags out a trampoline. “Jump down, Bibi!” Bibi drops an apple core. Boing, boing… bonk! Right on his nose.',
  '{name} asks, “Why won’t you go down?” Bibi munches. “He doesn’t care about my grass. He cares about our lunch.”',
  'Wystan tries a pogo stick. “I’ll bounce UP!” Boing! Boing! BOING! Into the bramble bush. Stuck!',
  '“MAMA!” Owooo! Mama Howlbottom trots over with her knitting bag. Clickety-click.',
  '“Fetch help, Mama!” Mama looks at the rabbits. “Ask them? You took their carrots.” The rabbits fold their arms. “Hmph!”',
  '“The sheep? You took their sandwiches. The ducks? You took their bread.” Sheep and ducks: “Hmph!”',
  'Wystan’s ears go flat. “Oh,” he says. And for the very first time, it is a real, quiet whisper.',
  '“Sorry, rabbits. Sorry, sheep. Sorry, ducks,” says Wystan. “And sorry, Bibi. I tricked you all.”',
  'Hop, skip, clatter! Bibi skips down the cliff path. Nibble, nibble, nibble go the brambles. POP! Wystan is free!',
  '“You came down!” says Wystan. “Because you needed help,” says Bibi. “Not because the grass is greener.” Bleh!',
  'Then everybody has a big picnic at the bottom. {name} shares the sandwiches. Wystan says thank you, very loudly.',
  'Bibi climbs back up. “Wystan! The grass is greener up here!” Wystan grins. “Nope!” Nibble. There goes your shoelace, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High up on Fiddlecliff, {name} and Bibi Skitterhoof the goat kid are having a picnic on a sunny ledge. Bibi nibbles everything: grass, the basket handle, a shoelace. Nibble, nibble!',
  'Down below, Wystan Howlbottom the wolf lifts his big grey nose. Sniff, sniff. Jam sandwiches! His tummy rumbles like thunder. Wystan cannot climb cliffs. But Wystan has plans.',
  '“PSST! Bibi!” he calls up, smiling his widest smile. “Come down! The grass is much greener and sweeter down here!” Bibi peeks over the edge and shakes her head. “Nope!”',
  'Here is the trouble: Wystan cannot whisper. “THEN SHE’LL LEAVE THE SANDWICHES FOR ME,” he whispers, so loudly the whole cliff hears. Bibi blows a raspberry. Bleh! Plop! A pine cone.',
  'Next, Wystan hangs a swing from a tree by the cliff. “Come and swing, Bibi!” Bibi leans over and nibbles the rope. Nibble, nibble… TWANG! The swing drops right on his head.',
  'Next, he drags out a big bouncy trampoline. “Jump down, Bibi! It’s soft!” Bibi drops an apple core instead. Boing, boing… bonk! Right on his nose.',
  '{name} asks, “Bibi, why won’t you go down?” Bibi munches a daisy. “Because he doesn’t care about my grass,” she says. “He only cares about our lunch.”',
  'Wystan tries a pogo stick. “Fine! I’ll bounce UP!” Boing! Boing! BOING! He bounces sideways, straight into the bramble bush. His tail is stuck. His bottom is stuck. “Owooo!”',
  '“MAMA!” howls Wystan. Mama Howlbottom trots over with her knitting bag, clickety-click, and looks at her son upside down in the brambles. She sighs a very long sigh.',
  '“Fetch help, Mama!” Mama looks at the rabbits. “Shall I ask them? You took their carrots last week.” The rabbits fold their little arms. “Hmph!”',
  '“Shall I ask the sheep? You took their sandwiches. The ducks? You took their bread.” The sheep fold their arms. The ducks fold their wings. “Hmph!”',
  'Wystan’s ears go flat. “Oh,” he says. “I tricked everybody, and now nobody wants to help me.” And for the very first time, it is a real, quiet whisper.',
  '“Sorry, rabbits. Sorry, sheep. Sorry, ducks,” says Wystan. “And sorry, Bibi. Telling you to come down was never for you. It was for me.”',
  'Hop, skip, clatter! Bibi skips down the zigzag cliff path. Nibble, nibble, nibble go the brambles, because Bibi nibbles everything. POP! Out comes Wystan!',
  '“You came down!” says Wystan. “Because you needed help,” says Bibi. “Not because you said the grass was greener. It isn’t, by the way.” Bleh!',
  'Then everybody has a big picnic at the bottom of the cliff. {name} shares the jam sandwiches. The rabbits get carrots back. Wystan whispers thank you. Everybody hears.',
  'Then Bibi climbs back up. “Wystan! The grass is MUCH greener up here!” Wystan grins. “Nope!” Nibble, nibble. Oh, Bibi. That was your shoelace, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High up on Fiddlecliff, {name} and Bibi Skitterhoof the goat kid are having a picnic on a sunny ledge. Bibi nibbles absolutely everything: grass, the basket handle, a napkin, a shoelace. Nibble, nibble, nibble!',
  'Down below, Wystan Howlbottom the wolf lifts his big grey nose. Sniff, sniff, sniff. Jam sandwiches! His tummy rumbles like faraway thunder. Wystan cannot climb cliffs. But Wystan has plans. Lots of plans.',
  '“PSST! Bibi!” he calls up, smiling his widest, toothiest smile. “Come down! The grass is much greener and sweeter down here!” Bibi peeks over the edge, chewing, and shakes her head. “Nope!”',
  'Here is the trouble: Wystan cannot whisper. “THEN SHE’LL LEAVE THE SANDWICHES FOR ME,” he whispers, so loudly the whole cliff hears it. Bibi blows a big raspberry. Bleh! Plop! A pine cone lands on him.',
  'Next, Wystan hangs a swing from a tree right beside the cliff. “Come and swing, Bibi! Wheee!” Bibi leans over and nibbles the rope. Nibble, nibble… TWANG! The swing drops right on his head.',
  'Next, he drags out a big, bouncy trampoline. “Jump down, Bibi! It’s soft as a cloud!” Bibi drops an apple core instead. Boing, boing, boing… bonk! It lands right on the end of his nose.',
  '{name} asks, “Bibi, why won’t you go down?” Bibi munches a daisy, slowly. “Because he doesn’t care about my grass,” she says. “He only cares about our lunch. His ideas are all for him.”',
  'Wystan tries a pogo stick. “Fine! I’ll bounce UP to you!” Boing! Boing! BOING! He bounces sideways, wobbles, and lands straight in the bramble bush. His tail is stuck. His bottom is stuck. “Owooo!”',
  '“MAMA!” howls Wystan. Mama Howlbottom trots over with her knitting bag, clickety-click, and looks at her son hanging upside down in the brambles. She puts down her needles and sighs a very long sigh.',
  '“Fetch help, Mama!” Mama looks over at the rabbits. “Shall I ask them? You took their carrots last week.” The rabbits fold their little arms and turn their fluffy tails. “Hmph!”',
  '“Shall I ask the sheep? You took their sandwiches. The ducks? You took their bread, too.” The sheep fold their arms. The ducks fold their wings. Everybody says it together: “Hmph!”',
  'Wystan’s ears go flat. “Oh,” he says. “I tricked everybody, and now nobody wants to help me.” And for the very first time in his whole life, it is a real, quiet whisper.',
  '“Sorry, rabbits. Sorry, sheep. Sorry, ducks,” says Wystan, still upside down. “And sorry, Bibi. Telling you to come down was never for you. It was only ever for me.”',
  'Hop, skip, clatter, clatter! Bibi skips down the zigzag cliff path. Nibble, nibble, nibble go the brambles, because Bibi nibbles absolutely everything. POP! Out tumbles Wystan, onto the grass!',
  '“You came down!” says Wystan. “Because you needed help,” says Bibi. “Not because you said the grass was greener down here. It isn’t, by the way. I checked.” Bleh!',
  'Then everybody has a big picnic at the bottom of the cliff. {name} shares the jam sandwiches. The rabbits get their carrots back. Wystan whispers thank you. Everybody hears it, of course.',
  'Then Bibi climbs back up to her ledge. “Wystan! The grass is MUCH greener up here!” Wystan grins a big grin. “Nope!” Nibble, nibble. Oh, Bibi. That was your other shoelace, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High up on Fiddlecliff, where the rocks are striped like a layer cake, {name} and Bibi Skitterhoof the goat kid are having a picnic on a sunny ledge. Bibi nibbles absolutely everything: grass, the basket handle, a napkin, a shoelace. Nibble, nibble, nibble!',
  'Down below, Wystan Howlbottom the wolf lifts his big grey nose. Sniff, sniff, sniff. Strawberry jam sandwiches! His tummy rumbles like faraway thunder. Wystan cannot climb cliffs, not even a little bit. But Wystan has plans. Lots of plans.',
  '“PSST! Bibi!” he calls up, smiling his widest, toothiest, most helpful smile. “Come down! The grass is much greener and sweeter down here, honestly!” Bibi peeks over the edge, still chewing, and shakes her head. “Nope!”',
  'Here is the trouble: Wystan cannot whisper. He has never been able to. “THEN SHE’LL LEAVE THE SANDWICHES FOR ME,” he whispers, so loudly the whole cliff hears it. Bibi blows a big, wet raspberry. Bleh! Plop! A pine cone lands on him.',
  'Next, Wystan hangs a swing from a tree right beside the cliff and pushes it gently. “Come and swing, Bibi! Wheee!” Bibi leans over and nibbles the rope, thoughtfully. Nibble, nibble… TWANG! The swing drops right on his head.',
  'Next, he drags out a big, bouncy trampoline, puffing and panting. “Jump down, Bibi! It’s soft as a cloud!” Bibi drops an apple core instead. Boing, boing, boing… bonk! It lands right on the very end of his nose.',
  '{name} asks, “Bibi, why won’t you go down?” Bibi munches a daisy, slowly. “Because he doesn’t care about my grass one bit,” she says. “He only cares about our lunch. When someone’s good idea is all for them, think twice.”',
  'Wystan tries a pogo stick. “Fine! I’ll bounce UP to you!” Boing! Boing! BOING! He bounces sideways, wobbles, spins, and lands straight in the bramble bush. His tail is stuck. His bottom is stuck. Even one ear is stuck. “Owooo!”',
  '“MAMA!” howls Wystan. Mama Howlbottom trots over with her knitting bag, clickety-click, and looks at her son hanging upside down in the brambles like a fuzzy grey bat. She puts down her needles and sighs a very long sigh.',
  '“Fetch help, Mama!” Mama looks over at the rabbits. “Shall I ask them, dear? You took their carrots last week, while they were napping.” The rabbits fold their little arms and turn their fluffy tails. “Hmph!”',
  '“Shall I ask the sheep? You took their cucumber sandwiches. The ducks? You took their bread, too, and the crusts.” The sheep fold their arms. The ducks fold their wings. Everybody says it together: “Hmph!”',
  'Wystan’s ears go flat against his head. “Oh,” he says. “I tricked everybody, and now nobody wants to help me.” And for the very first time in his whole long life, it comes out as a real, small, quiet whisper.',
  '“Sorry, rabbits. Sorry, sheep. Sorry, ducks,” says Wystan, still upside down and swaying. “And sorry, Bibi. Telling you to come down was never for you at all. It was only ever for me and my tummy.”',
  'Hop, skip, clatter, clatter! Bibi skips down the zigzag cliff path, quick as a sneeze. Nibble, nibble, nibble go the brambles, because Bibi nibbles absolutely everything. POP! Out tumbles Wystan, onto the soft grass!',
  '“You came down!” says Wystan, amazed. “Because you needed help,” says Bibi. “Not because you said the grass was greener down here. It isn’t, by the way. I checked. It’s exactly the same grass.” Bleh!',
  'Then everybody has a big picnic at the bottom of the cliff. {name} shares the jam sandwiches. The rabbits get their carrots back, with extra. Wystan whispers thank you to every single one. Everybody hears it, of course.',
  'Then Bibi climbs back up to her sunny ledge. “Wystan! The grass is MUCH greener up here!” Wystan grins a big, wolfy grin. “Nope!” Nibble, nibble. Oh, Bibi. That was the other shoelace, {name}. Now there are none.',
];

export default {
  id: 'wystan-howlbottom-cannot-whisper',
  title: 'Wystan Howlbottom Cannot Whisper (PSST! Nope!)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'small-outsmarts-big', 'grumpy-heart'],
  source: { tale: 'The Wolf and the Goat', origin: 'Aesop’s Fables (Townsend no. 226)' },
  blurb:
    'Wystan the wolf really, truly thinks Bibi the goat should come down off the cliff and leave the picnic behind. Unfortunately his whisper is louder than his shout. A cheeky, noisy romp for {name}, with a sticky surprise in the brambles.',
  lesson:
    'When someone’s advice is really all for them, think twice, and be kind to others, because one day you may need their help.',
  artStyle:
    'Playful plasticine-clay models photographed in bright daylight, with thumbprint textures and chunky shapes, in strawberry red, sky blue, sunny yellow, grass green and soft grey; lots of big hand-lettered sound words (PSST! NOPE! TWANG! BOING!) bouncing across the pages. Fiddlecliff is a tall cliff striped like a layer cake, with a sunny grassy ledge at the top, a zigzag path down one side, a lone tree beside it and a round prickly bramble bush at the bottom. Bibi Skitterhoof is a tiny white goat kid with stubby horns, one black front leg like a sock, a pink nose and a mouth that is always chewing something. Wystan Howlbottom is a big, shaggy grey wolf in patched blue dungarees, with an enormous nose, a wide hopeful smile and a mouth drawn huge whenever he whispers. Mama Howlbottom is a smaller grey wolf in a flowery apron with a knitting bag and long needles. Fluffy rabbits, round woolly sheep and three ducks fold their arms or wings together. The child sits on the ledge beside Bibi with a red picnic basket.',
  scenes: [
    'The sunny ledge on top of striped Fiddlecliff: the child and Bibi with a red picnic basket, Bibi nibbling a shoelace.',
    'Wystan at the bottom of the cliff, nose in the air, smell lines rising from the jam sandwiches above.',
    'Wystan calling up with a huge smile; Bibi peeking over the edge, shaking her head: NOPE.',
    'Wystan’s giant “whisper” in enormous letters floating up the cliff; Bibi blowing a raspberry, a pine cone falling.',
    'Bibi nibbling the swing rope; TWANG, the swing dropping onto Wystan’s head.',
    'Wystan beside a big trampoline, an apple core boinging off his nose.',
    'The child and Bibi sitting on the ledge, Bibi munching a daisy and explaining.',
    'Wystan on a pogo stick bouncing sideways into the bramble bush, tail and bottom stuck.',
    'Mama Howlbottom with her knitting bag looking at Wystan hanging upside down in the brambles.',
    'A row of rabbits with folded arms and turned tails, all saying Hmph.',
    'Sheep folding their arms and ducks folding their wings, all saying Hmph.',
    'Close-up of Wystan upside down, ears flat, a tiny whisper bubble for once.',
    'Wystan saying sorry to the rabbits, sheep, ducks and Bibi, everyone looking at each other.',
    'Bibi clattering down the zigzag path and nibbling the brambles; POP, Wystan tumbling free.',
    'Bibi and Wystan on the grass, Bibi blowing a cheeky raspberry.',
    'A big picnic at the bottom of the cliff: the child sharing sandwiches, rabbits with carrots, Wystan whispering a giant THANK YOU.',
    'Bibi back up on the ledge calling down, Wystan grinning NOPE, Bibi nibbling the child’s other shoelace.',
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
      ask: 'Wystan has another plan. What should {name} drop down to him: a feather, or a daisy?',
      options: [
        { icon: '🪶', label: 'A feather', line: '{name} drops a feather. Float, float… tickle!' },
        { icon: '🌼', label: 'A daisy', line: '{name} drops a daisy. Float, float… plop!' },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should Wystan say sorry? Should {name} tell him to say it quietly, or nice and loud?',
      options: [
        {
          icon: '🤫',
          label: 'Quietly',
          line: '{name} says, “Quietly, Wystan.” So Wystan tries.',
        },
        {
          icon: '📣',
          label: 'Nice and loud',
          line: '{name} says, “Loud, Wystan!” So Wystan tries.',
        },
      ],
    },
  ],
} satisfies StarterStory;
