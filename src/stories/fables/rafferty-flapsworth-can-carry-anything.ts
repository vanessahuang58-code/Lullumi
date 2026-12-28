import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Up, up, {name}!',
  '“The cake!” Float…',
  '“And the kettle!”',
  '“And the cushions!”',
  '“And the telescope!”',
  '“And the tuba!”',
  '“And the hippo! And the MOON!”',
  'Cake, kettle, cushions…',
  'Tuba, hippo… wobble!',
  'TOPPLE! SPLASH!',
  '“Really?” asks {name}.',
  '“One blueberry.” Down!',
  'One thing each!',
  'Blueberry, cake, kettle…',
  'Blueberry on top!',
  '“Two next year!” Float…',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Imelda the eagle are planning a picnic. It’s at the top of a cliff. But all the things are down at the bottom!',
  'Rafferty flies in. He’s a bird who likes to brag. “I can carry the cake!” And when he brags, he floats up!',
  '“I can carry the cake AND the kettle!” he says. Now he floats a little higher.',
  '“I can carry the cake, the kettle AND the cushions!” Now he’s even higher!',
  '“I can carry the cake, the kettle, the cushions AND the telescope!” He’s so high now!',
  '“I can carry the cake, the kettle, the cushions, the telescope AND the tuba!” Up, up, up!',
  '“I can carry a hippo too! And the MOON!” Now he looks so tiny. “You can do it!” says Imelda. {name} isn’t so sure.',
  'Rafferty comes down, and he puts it all in a big pile. There’s the cake, the kettle and the cushions…',
  '…the telescope and the tuba! “And a hippo!” he says. So a hippo gets on top. That’s too much! Wobble, wobble…',
  'CRASH! It all falls into the pond. Splash! The hippo loves it.',
  '“I could still carry the moon!” says Rafferty. He floats up a little. “Really?” asks {name}.',
  'Rafferty is quiet. “No,” he whispers. “I can carry one blueberry.” That’s the truth! So he floats back down.',
  '{name} has a plan. “We’ll each carry something we really CAN carry!” Imelda takes the kettle. The hippo takes the cushions and the tuba.',
  'Up they all go, with the cake and everything else. And Rafferty carries one blueberry!',
  'At the top, he puts his blueberry on the cake. It’s just what it needed! Look, shooting stars!',
  '“Next year, I’ll carry TWO blueberries!” says Rafferty. And he floats up, just a tiny bit.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'High on Tiptop Crag, {name} helps Imelda Craggleton the eagle plan the Shooting-Star Picnic. But everything is down at the bottom!',
  'Rafferty Flapsworth the kite swoops in. “I can carry the cake!” When Rafferty boasts, he puffs up and floats like a kite.',
  '“I can carry the cake AND the kettle!” He floats a little higher. Imelda writes it all down on her clipboard.',
  '“I can carry the cake, the kettle AND the cushions!” Rafferty floats higher still. The clipboard list gets longer.',
  '“I can carry the cake, the kettle, the cushions AND the telescope!” Now Rafferty is as high as the cliff.',
  '“I can carry the cake, the kettle, the cushions, the telescope AND the tuba!” The list unrolls down the cliff.',
  '“And the hippo in the hammock! And the MOON!” Rafferty is a tiny dot. “Hired!” says Imelda. But {name} is frowning.',
  'At the bottom, Rafferty piles it all up to show off: the cake, on the kettle, on the cushions, on the telescope…',
  '…on the tuba, and Mrs. Mudsworth the hippo climbs on top in her hammock. Wobble. Wobble. WOBBLE.',
  'TOPPLE! The cake, the kettle, the cushions, the telescope, the tuba and the hippo all splash into Plumstone Pond.',
  'Rafferty bobs up, dripping. “Just a warm-up! I could carry the moon!” He floats up a bit. “Really?” asks {name}.',
  'Rafferty is quiet. “Just one blueberry,” he whispers. And as he tells the truth, he floats gently down and lands.',
  '{name} has a plan: everyone carries one true thing. Imelda takes the kettle. Mrs. Mudsworth takes the cushions and tuba.',
  'Up they go: one blueberry, one cake, one kettle, the cushions, the telescope and the tuba. Mrs. Mudsworth takes the stairs.',
  'At the top, Rafferty puts his blueberry on the cake. It is exactly what the cake needed. Shooting stars fizz overhead.',
  'Imelda writes: “Rafferty: one blueberry. Promised. Delivered.” “Next year, TWO blueberries!” says Rafferty. He floats up one inch.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High on Tiptop Crag, {name} is helping Imelda Craggleton the eagle plan tonight’s Shooting-Star Picnic. Imelda has a clipboard and a plan. But everything for the picnic is down at the bottom of the cliff!',
  'Rafferty Flapsworth the kite swoops in, ribbons fluttering from his tail. “I can carry the cake!” Now, when Rafferty boasts, he puffs up and floats, just like a kite on a string.',
  '“I can carry the cake AND the kettle!” says Rafferty, floating a little higher. Imelda writes it all down on her clipboard. She loves a list. “Splendid,” she says. “Continue.”',
  '“I can carry the cake, the kettle AND the cushions!” Rafferty puffs up and floats higher still. Imelda keeps writing. The clipboard list gets longer and longer.',
  '“I can carry the cake, the kettle, the cushions AND the telescope!” Now Rafferty is floating as high as the top of the cliff, and his voice sounds very far away.',
  '“I can carry the cake, the kettle, the cushions, the telescope AND the tuba!” The list on the clipboard unrolls, tumbles over the edge, and dangles all the way down the cliff.',
  '“And the hippo in the hammock! And the MOON!” Rafferty is just a tiny dot in the sky. “Hired!” calls Imelda. But {name} has noticed something: the bigger the boast, the higher Rafferty floats.',
  'Down at the bottom, Rafferty piles everything up to show off. The cake goes on the kettle, the kettle on the cushions, the cushions on the telescope, the telescope on the tuba…',
  '…and Mrs. Mudsworth the hippo climbs on top in her stripy hammock, because she heard there was a ride. The cake, the kettle, the cushions, the telescope, the tuba, the hippo. Wobble. WOBBLE.',
  'TOPPLE! The cake, the kettle, the cushions, the telescope, the tuba and the hippo all splash into Plumstone Pond. The tuba goes glug-PARP. Mrs. Mudsworth says, “Ooh, lovely and cool.”',
  'Rafferty bobs up, dripping pondweed. “That was just a warm-up! I could carry the moon!” He puffs and floats up a little. “Rafferty,” asks {name}, “what can you really carry?”',
  'Rafferty is quiet for a long time. “Just… one blueberry,” he whispers. And as he tells the truth, he floats gently down and lands. “A small true promise beats a big pretend one,” says Imelda.',
  '{name} has a plan: everyone carries one true thing. {name} takes the cake tin. Imelda takes the kettle and the telescope. Mrs. Mudsworth takes the cushions, and the tuba.',
  'Up they go: one blueberry, one cake, one kettle, the cushions, the telescope and the tuba. Parp, parp! Mrs. Mudsworth plays it all the way. She takes the stairs.',
  'At the top, Rafferty carefully puts his one blueberry on the middle of the cake. It is exactly what the cake needed. Everyone cheers as the shooting stars fizz overhead.',
  'Imelda writes a new list: “Rafferty: one blueberry. Promised. Delivered.” Rafferty fluffs up. “Next year, I’ll carry TWO blueberries!” He floats up exactly one inch. That seems fair.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High on Tiptop Crag, {name} is helping Imelda Craggleton the eagle plan tonight’s Shooting-Star Picnic. Imelda has a clipboard, three pencils and a plan. But everything for the picnic is down at the bottom of the cliff!',
  'Rafferty Flapsworth the kite swoops in, ribbons fluttering from his forked tail. “I can carry the cake!” he says. Now, when Rafferty boasts, he puffs up and floats, just like a kite on a string.',
  '“I can carry the cake AND the kettle!” says Rafferty, floating a little higher. Imelda writes it all down on her clipboard. She loves a list more than anything. “Splendid,” she says. “Continue.”',
  '“I can carry the cake, the kettle AND the cushions!” Rafferty puffs up his chest and floats higher still. Imelda keeps writing. The clipboard list gets longer, and longer, and longer.',
  '“I can carry the cake, the kettle, the cushions AND the telescope!” Now Rafferty is floating as high as the very top of the cliff, and his voice sounds very small and very far away.',
  '“I can carry the cake, the kettle, the cushions, the telescope AND the tuba!” The list on the clipboard unrolls, tumbles over the edge, and dangles all the way down the cliff like a ribbon.',
  '“And the hippo in the hammock! And the MOON!” Rafferty is just a tiny dot in the sky. “Hired!” calls Imelda. But {name} has noticed something: the bigger the boast, the higher Rafferty floats.',
  'Down at the bottom, Rafferty piles everything up to show off. The cake goes on the kettle, the kettle on the cushions, the cushions on the telescope, the telescope on the tuba… “Easy!” he says.',
  '…and Mrs. Mudsworth the hippo climbs on top in her stripy hammock, because she heard there was a ride. The cake, the kettle, the cushions, the telescope, the tuba, the hippo. Wobble. Wobble. WOBBLE.',
  'TOPPLE! The cake, the kettle, the cushions, the telescope, the tuba and the hippo all splash into Plumstone Pond. The tuba goes glug-PARP. Mrs. Mudsworth floats on her back. “Ooh, lovely and cool.”',
  'Rafferty bobs up, dripping with pondweed. “That was just a warm-up! I could carry the moon!” He puffs up and floats a little, dripping on everyone. “Rafferty,” asks {name}, “what can you really carry?”',
  'Rafferty is quiet for a long time. “Just… one blueberry,” he whispers. And as he tells the truth, he floats gently down and lands on his own two feet. “A small true promise beats a big pretend one,” says Imelda.',
  '{name} has a plan: everyone carries one true thing. {name} takes the cake, safe in its tin. Imelda takes the kettle and the telescope. Mrs. Mudsworth takes the cushions, and the tuba, of course.',
  'Up they go: one blueberry, one cake, one kettle, the cushions, the telescope and the tuba. Parp, parp! Mrs. Mudsworth plays the tuba all the way up. She takes the stairs, all four hundred of them.',
  'At the top, Rafferty very carefully puts his one blueberry in the middle of the cake. It is exactly what the cake needed. Everyone cheers as the shooting stars fizz and sparkle overhead.',
  'Imelda writes a brand-new list: “Rafferty: one blueberry. Promised. Delivered.” Rafferty fluffs up. “Next year, I’ll carry TWO blueberries!” He floats up exactly one inch. Everyone agrees that seems fair.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High on Tiptop Crag, {name} is helping Imelda Craggleton the eagle plan tonight’s Shooting-Star Picnic. Imelda has a clipboard, three sharp pencils and a very detailed plan. But everything for the picnic is down at the bottom of the cliff, and nobody can carry it up!',
  'Rafferty Flapsworth the kite swoops in, ribbons fluttering from his forked tail. “I can carry the cake!” he announces. Now, here is the thing about Rafferty: when he boasts, he puffs up and floats, just like a kite on a string.',
  '“I can carry the cake AND the kettle!” says Rafferty, floating a little higher. Imelda writes it all down on her clipboard in neat capitals. She loves a list more than anything in the world. “Splendid,” she says. “Continue.”',
  '“I can carry the cake, the kettle AND the cushions!” Rafferty puffs up his speckled chest and floats higher still, his ribbons dangling. Imelda keeps writing. The clipboard list gets longer, and longer, and longer.',
  '“I can carry the cake, the kettle, the cushions AND the telescope!” Now Rafferty is floating as high as the very top of the cliff, bobbing on the breeze, and his voice sounds very small and very far away.',
  '“I can carry the cake, the kettle, the cushions, the telescope AND the tuba!” The list on the clipboard unrolls, tumbles over the edge of the crag, and dangles all the way down the cliff like a long paper ribbon.',
  '“And the hippo in the hammock! And the MOON!” Rafferty is just a tiny dot in the sky. “Hired!” calls Imelda, delighted. But {name} has noticed something important: the bigger the boast, the higher Rafferty floats.',
  'Down at the bottom, Rafferty piles everything up to show off. The cake goes on the kettle, the kettle on the cushions, the cushions on the telescope, the telescope on the tuba… “Easy-peasy,” he says, a bit too loudly.',
  '…and Mrs. Mudsworth the hippo climbs on top in her stripy hammock, because she heard there was a ride going. The cake, the kettle, the cushions, the telescope, the tuba, the hippo. Wobble. Wobble. WOBBLE. Rafferty’s knees knock.',
  'TOPPLE! The cake, the kettle, the cushions, the telescope, the tuba and the hippo all splash into Plumstone Pond. The tuba goes glug-PARP. Mrs. Mudsworth floats happily on her back. “Ooh, lovely and cool,” she says.',
  'Rafferty bobs up, dripping with pondweed. “That was just a warm-up! I could carry the moon with one claw!” He puffs up and floats a little, dripping on everyone below. “Rafferty,” asks {name} kindly, “what can you really carry?”',
  'Rafferty is quiet for a long, long time. “Just… one blueberry,” he whispers. “I promised everything because I wanted to be picked.” And as he tells the truth, he floats gently down. “A small true promise beats a big pretend one,” says Imelda.',
  '{name} has a plan: everyone carries one true thing that they really can carry. {name} takes the cake, safe in its tin. Imelda takes the kettle and the telescope. Mrs. Mudsworth takes the cushions, and the tuba, of course.',
  'Up they go: one blueberry, one cake, one kettle, the cushions, the telescope and the tuba. Parp, parp! Mrs. Mudsworth plays the tuba all the way up. She takes the stairs, all four hundred of them, and only stops twice.',
  'At the top, Rafferty very carefully places his one blueberry in the middle of the cake. It is exactly what the cake needed. Everyone cheers, and the first shooting stars fizz and sparkle across the purple sky overhead.',
  'Imelda writes a brand-new list: “Rafferty: one blueberry. Promised. Delivered.” Rafferty fluffs up proudly. “Next year, I’ll carry TWO blueberries!” He floats up exactly one inch. Everyone, including {name}, agrees that seems fair.',
];

export default {
  id: 'rafferty-flapsworth-can-carry-anything',
  title: 'Rafferty Flapsworth Can Carry Anything (Probably)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'cumulative',
  touches: ['pile-up', 'oops-to-wow', 'shout-along'],
  source: { tale: 'The Eagle and the Kite', origin: "Aesop's Fables (Townsend no. 300)" },
  blurb:
    'Imelda the eagle needs a helper to carry the picnic up the cliff, and Rafferty the kite can carry the cake, the kettle, the cushions, the telescope, the tuba, a hippo in a hammock AND the moon. The trouble is, every boast makes him float a little higher. {name} asks the one question that brings him down.',
  lesson:
    'Don’t promise more than you can do. A small true promise is worth more than a big boast.',
  artStyle:
    'Breezy watercolor with loose ink outlines and lots of sky, painted on rough paper so the washes bloom at the edges; pages get taller and more vertical as Rafferty floats higher. Palette of cliff-rock ochre, pond green, sky blue and kite red, turning to a deep purple dusk with fizzing white shooting stars on the last pages. Tiptop Crag is a tall, crooked cliff with a picnic ledge at the top and a zigzag stair of four hundred steps up its side; Plumstone Pond sits at the bottom, round and lily-padded. Imelda Craggleton is a tall, serious golden eagle with a white head, a pencil tucked behind her cheek feathers and a wooden clipboard whose paper list grows long enough to unroll down the whole cliff. Rafferty Flapsworth is a slim, rusty-red kite bird with a speckled chest, a deeply forked tail tied with three colorful ribbons, and a cheeky grin; whenever he boasts he puffs up round and floats on the breeze like a paper kite, ribbons trailing, and the bigger the boast the smaller he gets in the sky. Mrs. Wallowina Mudsworth is a large, cheerful lilac-grey hippo in a red-and-white striped hammock, later carrying a shiny brass tuba. The picnic things are a round cake in a tin, a blue spotted kettle, a stack of plump cushions, a brass telescope and the tuba. The child wears a little satchel of pencils for Imelda. Silly and sunny; the topple is a big soft splash with no one hurt.',
  scenes: [
    'Tiptop Crag at golden afternoon: Imelda the eagle with her clipboard and the child at the top; far below, a pile of picnic things beside Plumstone Pond.',
    'Rafferty the red kite swooping in with ribbons on his tail, puffing up and lifting off the ledge as he boasts “The cake!”',
    'Rafferty floating a little higher; Imelda writing on the clipboard; the child watching his feet leave the rock.',
    'Rafferty higher still, chest puffed round; the clipboard list getting longer.',
    'Rafferty floating level with the top of the cliff, tiny now; the list starting to curl over the edge.',
    'The clipboard list unrolling over the edge and dangling all the way down the cliff like a ribbon.',
    'Rafferty a tiny red dot beside the pale daytime moon; Imelda calling “Hired!”; the child frowning thoughtfully at the sky.',
    'At the bottom of the cliff, Rafferty stacking the cake tin on the kettle, on the cushions, on the telescope, on the tuba.',
    'Mrs. Mudsworth the hippo in her striped hammock climbing on top of the tottering pile; Rafferty’s knees knocking underneath.',
    'The great TOPPLE: everything splashing into Plumstone Pond; the cake tin bobbing like a duck; the tuba blowing bubbles; the hippo floating happily on her back.',
    'Rafferty dripping pondweed, still boasting and floating a little; the child looking up and asking the question.',
    'Rafferty landing gently on his own two feet, holding one blueberry, ribbons drooping; Imelda nodding kindly.',
    'Everyone sorting the picnic: the child with the cake tin, Imelda with kettle and telescope, Mrs. Mudsworth with cushions on her head and the tuba, Rafferty with one blueberry.',
    'The procession climbing the zigzag stairs; Mrs. Mudsworth parping the tuba; Rafferty proudly holding his blueberry up.',
    'The picnic ledge at dusk: Rafferty placing the blueberry in the middle of the cake; shooting stars fizzing across a purple sky.',
    'Imelda’s new short list on the clipboard; Rafferty floating exactly one inch off the ground, grinning; the child laughing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Rafferty is floating away! What should {name} do: grab a ribbon on his tail, or call “Come down, please!”?',
      options: [
        {
          icon: '🎀',
          label: 'Grab a ribbon',
          line: '{name} grabs a ribbon on the end of the tail, and down comes Rafferty.',
        },
        {
          icon: '📣',
          label: 'Call him down',
          line: '“Come down, please!” calls {name}, and down drifts Rafferty.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Rafferty can carry one blueberry. What should {name} tell Rafferty: “That’s a great start!” or “One is plenty!”?',
      options: [
        {
          icon: '🫐',
          label: 'A great start!',
          line: '“One blueberry is a great start!” says {name}.',
        },
        {
          icon: '👍',
          label: 'One is plenty!',
          line: '“One blueberry is plenty!” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
