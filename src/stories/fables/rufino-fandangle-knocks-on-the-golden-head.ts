import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shiny! Fine, {name}!',
  'Big gold head!',
  'Plain little toad.',
  'Pull! FLUMP!',
  'Bang! BONG!',
  'Squeak! No King!',
  '{name}, listen!',
  'Knot! Handle! Yes!',
  'Knock, knock… nobody!',
  'Oh dear. DING!',
  'Pobble inside!',
  'I am the King!',
  'AH-CHOO! Bless me!',
  'Hooray, Pobble!',
  'If it thinks, it’s fine!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps with a play. The big day is here! The fox, Rufino, shines his gold buttons, my dear!',
  'He finds a gold mask. It’s a head, big and wide. It’s shiny outside. But who’s thinking inside?',
  'And here is a toad. She is Pobble. She’s brown. He walks right on by her. He looks with a frown.',
  '“Mask, help! This curtain,” says Rufino, “is stuck!” Masks can’t talk. FLUMP! The curtain falls. What bad luck!',
  '“Mask, what do I do? The lamp doesn’t glow!” Rufino hits the lamp. BONG! The mask doesn’t know.',
  'The goose is the King, but she just can’t speak! “Then this mask is the King! It’s so shiny and sleek!”',
  'But {name} hears something. It’s down by the wall. It’s Pobble! She whispers the answers to all!',
  '“Untie that big knot!” Now up the thing goes! “Turn that small handle!” And look, the lamp glows!',
  '“Now knock on the mask,” {name} says. BONG! It’s wide. It’s shiny. But nobody’s thinking inside!',
  'DING! Time for the show! But they don’t have a King! The mask is no help. It can’t say a thing!',
  'But {name} has a plan. “Rufino wears it! And Pobble goes in there with him. She’ll fit!”',
  'She whispers the words. He says them out loud. “I am the King!” Now clap, clap goes the crowd!',
  'AH-CHOO! Pobble sneezed! Oh, what can he do? “The King has a cold!” says the fox. “So, achoo!”',
  'Then off comes the mask, so that they can all see. “Pobble’s the smart one,” says Rufino. “Not me!”',
  'He cleans Pobble’s boots, till they’re all nice and bright. “It’s not how you shine. It’s how you think, right?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A theatre wagon rolls in at noon. Rufino the fox hums a shiny tune. “If it shines, it’s fine, {name}!”',
  'In the prop trunk is a mask with a golden face. Big gold head, so shiny and wide, who’s thinking inside?',
  'Pobble Plodfoot, the toad, is plain and brown. She whispers softly. Rufino walks past her with a frown.',
  'The curtain is stuck! The mask says nothing, so Rufino pulls. FLUMP! It falls on his head. “Untie the knot,” Pobble whispers instead.',
  'The moon-lamp won’t glow. The mask says nothing at all. Rufino bangs it. BONG! “Turn the handle,” whispers Pobble by the wall.',
  'The goose who plays the King can only squeak. “Then the mask will be King! It’s so wise and sleek!”',
  'But {name} notices the toad by the wall, whispering answers, the cleverest of all.',
  '“Untie the knot!” Up flies the curtain. “Turn the handle!” The lamp glows, for certain!',
  '{name} says, “Knock on the mask!” Knock, knock, knock! BONG! It’s hollow and wide. A fine head, but nobody’s inside!',
  'Rufino goes pink. “I picked shine over brains!” Then DING! Show time! And still no King remains.',
  '{name} has a plan: Rufino wears the mask, and Pobble hops inside. Big gold head, so shiny and wide, who’s thinking inside? POBBLE!',
  'Pobble whispers each line, soft as a moth. Rufino booms it out, rich as velvet cloth. “I am the King!”',
  '“AH-CHOO!” Pobble sneezes! Rufino thinks fast with his very own head: “The King has a cold!” is what he said.',
  'Off comes the mask. There’s Pobble, small and brown. “Here’s the real clever head!” Cheers fill the town.',
  'Rufino polishes Pobble’s muddy boots with a grin. “If it THINKS, it’s fine! It’s what’s within!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The Starlight Wagon Theatre rolls in by noon, with a curtain as blue as the moon. Rufino Fandangle, a fox with forty-two buttons, polishes each one. “If it shines, it’s fine, {name}!”',
  'Deep in the prop trunk, Rufino finds a golden face, with ruby eyebrows and a beard of gold lace. “So wise!” Big gold head, so shiny and wide, knock, knock, knock! Who’s thinking inside?',
  'In the corner sits Pobble Plodfoot, a toad plain and brown, in muddy old boots, with a book of every line. She whispers. Rufino walks by with a frown.',
  'The curtain is stuck! “Wise head, should I pull?” No answer. So Rufino pulls. FLUMP! Down it comes on his head, a velvet heap. “Untie the knot,” Pobble whispers. Nobody hears a peep.',
  'The moon-lamp won’t glow, and the stage is all grey. “Wise head?” No answer. So Rufino bangs it. BONG! It spins away. “Turn the handle,” whispers Pobble. Nobody hears her say.',
  'The goose who plays the King can only squeak. “Then the mask will be King!” cries Rufino. “It’s so shiny and sleek!” He props it up on a mop.',
  'But {name} notices something small. Each time things go wrong, the toad by the wall whispers the answer, quick as a blink, while the golden head just stares. What does Pobble think?',
  '“Untie the knot, then turn the handle round.” Up flies the curtain without a sound! The moon-lamp glows. Rufino blinks. “You fixed it? But you don’t even shine!” “I think,” says Pobble. “That works just fine.”',
  '“But the mask has the grandest head of all!” {name} says, “Then knock on it!” Knock, knock, knock! BONG! It’s hollow and wide. “A fine head,” says Rufino, “but nobody’s inside!”',
  'Rufino goes pink. “I picked shine over brains!” Then DING! Show time! And no King remains. Pobble knows every line, but she’s tiny and shy. Rufino is loud, but he can’t learn a line. Oh my!',
  '{name} has a plan: “Rufino, wear the mask, and Pobble, hop inside!” Big gold head, so shiny and wide, knock, knock, knock! Who’s thinking inside? POBBLE!',
  'Up swings the curtain. The moon-lamp glows. Out strides the King with a golden nose. Pobble whispers each line, soft as a moth, and Rufino booms it out, rich as velvet cloth.',
  'Then Pobble sneezes: “AH-CHOO!” The mask wobbles. Rufino must think with his very own head: “The King has a cold! Bless me!” is what he said. The meadow roars with laughter.',
  'At the end, the meadow claps and cheers. Rufino lifts off the mask, grinning ear to ear. There’s Pobble, small and brown. “Here’s the real clever head!” Cheers fill the town.',
  'Now Rufino polishes Pobble’s muddy boots instead of his buttons, with a grin. “New rule, {name}!” says Rufino. “If it THINKS, it’s fine. It’s what’s inside that wins!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The Starlight Wagon Theatre rolls into the meadow by noon, with a stage like a flower and a curtain as blue as the moon. Rufino the fox has forty-two buttons to shine. “Remember, {name}: if it shines, it’s fine!”',
  'Deep in the prop trunk, Rufino discovers a grand golden face, with ruby-red eyebrows and a beard of gold lace. “So wise!” Big gold head, so shiny and wide, knock, knock, knock! Who’s thinking inside?',
  'In the corner sits Pobble Plodfoot, the prompter, a toad plain and brown, in muddy old boots, with a book of every line. She whispers. Rufino walks by with a frown. “No sparkle? Not clever.”',
  'The curtain is stuck, and the show starts at eight. “Wise head, should I pull?” No answer. “Great!” Rufino PULLS. FLUMP! Down it comes on his head, a velvet heap. “Untie the knot,” whispers Pobble. Nobody hears a peep.',
  'Now the moon-lamp won’t glow, and the stage is all grey. “Wise head?” No answer. “That means bang it!” BONG! It spins away. “Turn the handle,” whispers Pobble. Nobody hears her say.',
  'Then Duchess Honkington, the goose who plays the King, opens her beak, and can’t sing a thing. “Squeeeak!” “Then the mask will be King!” cries Rufino. “It’s the wisest of all!”',
  'But {name} notices something small. Each time things go wrong, the toad by the wall whispers the answer, quick as a blink, while the golden head just stares. “Pobble,” asks {name}, “what do you think?”',
  '“Untie the knot, then turn the handle round.” Up flies the curtain without a sound! The moon-lamp glows silver. Rufino blinks at the toad. “You fixed it? But you don’t even shine!” “I think,” says Pobble. “That works just fine.”',
  '“But the mask has the grandest head of all!” {name} says, “Then knock on it, and give it a call!” Knock, knock, knock! BONG! It’s hollow and wide. “A fine head,” says Rufino slowly, “but there’s nobody inside!”',
  'Rufino goes pink to the tips of his ears. “I picked shine over brains!” Then DING! Show time! But no King remains. Pobble knows every line, but she’s tiny and shy. Rufino is loud, but he can’t learn a line. Oh my!',
  '{name} has a plan that is clever and new: “Rufino, wear the mask! Pobble, hop inside it too!” Big gold head, so shiny and wide, knock, knock, knock! Who’s thinking inside? POBBLE!',
  'Up swings the curtain. The moon-lamp glows. Out strides the King with a golden nose. Pobble whispers each line, soft as a moth, and Rufino booms it out, rich as velvet cloth.',
  'Then a speck of gold dust tickles Pobble’s nose. “AH-CHOO!” The mask wobbles from ears to toes. Rufino thinks fast, with his very own head: “The King has a cold! Bless me!” is what he said. The meadow roars.',
  'At the end, the whole meadow claps, stomps and cheers. Rufino lifts off the mask, grinning from ear to ear. There sits Pobble, blinking, small and brown. “Here is the real clever head of this town!”',
  'Now Rufino polishes Pobble’s muddy boots, not his buttons, with a grin. “New rule, {name}!” says Rufino. “If it THINKS, it’s fine. It’s what’s inside that wins!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The Starlight Wagon Theatre rolls into the meadow by noon, with a stage that unfolds like a flower and a curtain as blue as the moon. Rufino Fandangle, the fox, has forty-two buttons to shine. “Remember, {name}: if it shines, it’s fine!”',
  'Deep in the prop trunk, under feathers and lace, Rufino discovers a grand golden face, with ruby-red eyebrows and a trumpet nose. “How wise!” Big gold head, so shiny and wide, knock, knock, knock! Who’s thinking inside?',
  'In the corner sits Pobble Plodfoot, the prompter, a toad plain and brown, in muddy old boots, with a book of every line in every play. She whispers so softly. Rufino walks past with a frown. “Not one sparkle? Then she can’t be clever.”',
  'The curtain is stuck, and the show starts at eight. “Wise head,” asks Rufino, “should I pull it, or wait?” No answer. “Aha! That means PULL!” FLUMP! Down comes the curtain on his head. “Untie the knot,” whispers Pobble. Nobody hears a word she said.',
  'Now the moon-lamp won’t glow, and the whole stage is grey. “Wise head?” No answer. “That means BANG it!” BONG! It spins away. “Turn the little handle,” whispers Pobble. Nobody hears her say. Big gold head, so shiny and wide, knock, knock, knock! Who’s thinking inside?',
  'Then Duchess Honkington, the goose who plays the King, opens her beak, and can’t sing a thing. “Squeeeak!” “No King?” cries Rufino. “Then the mask must go on! The wisest head for the wisest part!”',
  'But {name} notices something small. Each time things go wrong, the toad by the wall whispers the answer, quick as a blink, while the golden head just stares. So {name} asks, “Pobble, what did you say?” Nobody has asked Pobble that all day.',
  '“Untie the knot, then turn the handle round.” Up flies the curtain without a sound! The moon-lamp glows silver. Rufino blinks. “You fixed it? But you don’t even shine!” “I think,” says Pobble. “That works just fine.”',
  '“But the mask has the grandest head of them all!” {name} says, “Then knock on it, and give it a call!” Knock, knock, knock! BONG, echoes the gold. Rufino peeks in. It’s empty and cold. “A wonderful head… but there’s nobody, NOBODY inside!”',
  'Rufino goes pink to the tips of his ears. “I picked shine over brains,” he says, close to tears. Then DING! Show time! And still no King. Pobble knows every word, but she’s tiny and shy. Rufino is loud, but he can’t learn a line. Oh my!',
  '{name} has a plan that is clever and new: “Rufino, wear the mask! Pobble, hop inside it too!” So Pobble climbs into the hollow gold head. Big gold head, so shiny and wide, knock, knock, knock! Who’s thinking inside? POBBLE!',
  'Up swings the curtain. The moon-lamp glows. Out strides the King with his golden nose. Pobble whispers each line, soft as a moth, and Rufino booms it out, rich as velvet cloth. “I am the King of the Sky!” A beetle gasps, “Oh my!”',
  'Then a speck of gold dust tickles Pobble’s nose. “AH-CHOO!” The mask wobbles from ears to toes. So Rufino thinks fast, with his very own head: “The King has a cold! Bless me!” is what he said. The meadow roars.',
  'At the end, the whole meadow claps, stomps and cheers. Rufino lifts off the mask, grinning from ear to ear. There sits Pobble, blinking, small and brown. “Here is the real clever head of this town!” The goose honks a squeaky honk.',
  'Now Rufino polishes Pobble’s muddy boots instead of his buttons, with a grin. “New rule, {name}!” says Rufino. “If it THINKS, it’s fine. It’s what’s inside that wins!” Big gold head, who’s inside? Nobody. And that’s fine.',
];

export default {
  id: 'rufino-fandangle-knocks-on-the-golden-head',
  title: 'Rufino Fandangle Knocks on the Golden Head (BONG!)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'star-on-stage', 'small-outsmarts-big'],
  source: { tale: 'The Fox and the Mask', origin: 'Aesop’s Fables (Townsend no. 221)' },
  blurb:
    'Rufino the fox thinks anything shiny must be clever, so he asks a golden mask to run the show. It never answers, the curtain lands on his head, and only {name} notices the plain little toad whispering every right answer. Shout along: “Who’s thinking inside?”',
  lesson: 'A shiny outside is nice, but what’s inside counts the most.',
  artStyle:
    'Bold, cheerful risograph-style prints in layered spot colours (tomato red, teal, mustard gold and plum) with visible grain and slightly off-register edges, like an old theatre poster come to life. The Starlight Wagon Theatre is a painted travelling wagon whose side folds down into a stage, with a midnight-blue curtain, a big crank-handled moon-lamp on a pole and a meadow audience of rabbits, beetles, hedgehogs and mice on hay bales. Rufino Fandangle is a long, skinny red fox in a plum velvet waistcoat with forty-two round gold buttons, always holding a polishing hanky; he leans in close to shiny things. Pobble Plodfoot is a small, plain brown toad with a kind, sleepy face in muddy green boots, clutching a fat battered book of every line, with tiny whisper-lines drawn by her mouth. The Golden Mask is a huge hollow gold theatre mask with ruby-red eyebrows, a curly gold beard, a trumpet-shaped nose and empty eye holes, open at the back. Duchess Honkington is a stately white goose in a red ruff with a scarf of lemon slices pinned on for her sore throat. The child wears a stagehand’s tool belt.',
  scenes: [
    'The painted theatre wagon rolling into a sunny meadow; its side folding into a stage; Rufino polishing a gleaming button and winking at the child.',
    'Rufino lifting the huge golden mask out of a trunk of feathers and lace, eyes wide in awe; the mask’s empty eye holes staring blankly.',
    'Pobble in the corner on an upturned bucket, tiny whisper-lines by her mouth, big book open; Rufino striding past, nose in the air.',
    'Rufino tugging the curtain rope, then buried under a heap of blue velvet; one ear poking out; Pobble pointing at a knot in the rope.',
    'Rufino banging the moon-lamp, which spins round with a BONG; Pobble pointing at a little crank handle; the golden mask watching silently.',
    'Duchess Honkington with her beak open and a tiny squeak bubble; Rufino propping the golden mask on a mop like a scarecrow king.',
    'The child kneeling beside Pobble by the wall, noticing the whisper; the mask on its mop in the background, staring at nothing.',
    'The curtain flying up as the knot comes loose; the moon-lamp glowing silver as the handle turns; Rufino blinking at Pobble in amazement.',
    'The child knocking on the mask, a big BONG with echo lines; Rufino peering in through the eye hole at a completely empty inside.',
    'Rufino pink to the ears; a bell going DING; hay bales filling up with animals; Pobble shy, Rufino panicking.',
    'The child holding up the mask while Pobble climbs inside through the open back; Rufino ready to wear it.',
    'The show: Rufino as the King in the golden mask, arms wide, Pobble’s little face visible through an eye hole; the audience spellbound; a beetle gasping.',
    'Gold dust swirling; the mask jolting with an AH-CHOO; Rufino making up a funny line, pretending to blow his nose; the audience laughing.',
    'Curtain call: Rufino lifting off the mask to reveal Pobble taking a bow; the meadow cheering; Duchess Honkington honking.',
    'Afterwards: Rufino kneeling to polish Pobble’s muddy boots with his hanky; the empty golden mask hanging on a hook; the child laughing.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'Which button should Rufino polish first, {name}: the biggest gold one or the tiniest one?',
      options: [
        {
          icon: '🟡',
          label: 'The biggest one',
          line: 'Rufino polishes the biggest button till it gleams. Then he opens the prop trunk.',
        },
        {
          icon: '🔘',
          label: 'The tiniest one',
          line: 'Rufino polishes the tiniest button till it twinkles. Then he opens the prop trunk.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} listen to Pobble’s tiny whisper: lean in close, or sit down right beside Pobble?',
      options: [
        {
          icon: '👂',
          label: 'Lean in close',
          line: 'Leaning in close, {name} can hear every word.',
        },
        {
          icon: '🪑',
          label: 'Sit down beside',
          line: '{name} sits down beside Pobble and hears every word.',
        },
      ],
    },
  ],
} satisfies StarterStory;
