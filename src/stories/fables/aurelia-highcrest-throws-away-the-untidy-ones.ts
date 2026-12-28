import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Hoo. Bedtime yet?”',
  '“Untidy!” Flick.',
  'Flick, flick, flick!',
  '“Free feathers!”',
  '“Hoo. Where to?”',
  'Wobble, wobble…',
  'ZIP! Ding!',
  '“Who made THAT?”',
  '“Yours!” says {name}.',
  '“…Oh.”',
  '“Thank you!” “Hmph.”',
  '“Ha! Let’s share!”',
  'A pillow for {name}.',
  'Goodnight. “Hoo.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on top of a mountain with two friends. Aurelia is a fancy eagle. Hooberry is a sleepy owl. “Is it bedtime?” asks Hooberry. “Not yet.”',
  'Aurelia looks in her little mirror. “This feather is messy!” she says. She pulls it out and throws it away. It lands on Hooberry’s head!',
  '“This one is messy too! And this one!” Flick, flick! “They look fine to me,” says Hooberry. “Fine isn’t good enough,” says Aurelia. “I want to be PERFECT!”',
  'The feathers float down the mountain. A magpie named Nettie is down there with a bag. She picks them all up! “Free feathers! How lovely!”',
  '“Where do your feathers go?” asks Hooberry. “I don’t know,” says Aurelia. “I don’t care. I just throw them away.”',
  'Every night, Aurelia flies up to wake the first star. But tonight she wobbles! She threw away too many feathers. Birds need feathers to fly!',
  'ZIP! Something gold goes by, very fast. It’s Nettie! She made wings out of feathers. She gets to the star first and taps it. Ding! It lights up.',
  'Aurelia comes down with a bump. “Nettie beat me!” she cries. “And her feathers are so pretty! Where did she get them?”',
  '{name} looks at Nettie’s wings. The feathers are gold with silver tips. “Aurelia, those are YOUR feathers!”',
  '“Oh,” says Aurelia. “I threw them away, and Nettie used them to beat me.” So they weren’t bad feathers at all!',
  '“Thank you for the feathers!” says Nettie. “You’re welcome,” says Aurelia. “Next time, I’ll think before I throw things away.”',
  'Then Aurelia laughs. “Shall we take turns with the star?” she asks. “Yes!” says Nettie. Now they’re a team! They need a name for it.',
  'Hooberry takes off his hat. He kept all the feathers that fell on his head! He used them to make a soft pillow. “This is for you, {name},” he says.',
  'The star shines. Goodnight, Nettie. Goodnight, Aurelia. “Now it’s bedtime,” says Hooberry. “Finally!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Evening on Featherfall Peak. {name} sits between two friends: Aurelia, a grand silver eagle, and Hooberry, a round, sleepy owl. “Is it bedtime?” “Not yet.”',
  'Aurelia peers into her little hand mirror. “Untidy!” Flick! A golden feather floats down onto Hooberry’s head. “…Thank you?” says Hooberry.',
  '“Untidy! Untidy!” Flick, flick, flick! “Aurelia, those looked fine.” “Fine,” says Aurelia, “is not PERFECT.” Feathers drift down the mountain.',
  'Far below, a magpie with a big sack is picking the feathers up, one by one. “Free feathers!” she whispers. “I can make something with these. Lovely, lovely, lovely.”',
  '“Where do all your feathers go?” asks Hooberry. “Away,” says Aurelia. “That is the point of throwing.” “I keep everything,” says Hooberry.',
  'The moon rises. Every night, Aurelia flies up to wake the Evening Star. She leaps into the sky… and wobbles. “Why am I wobbling?” “Birds need their feathers,” says Hooberry.',
  'ZIP! A golden glider made of feathers zooms right past. The magpie, Nettie Snatchett, is flying it! She taps the Evening Star first. Ding! It lights up.',
  'Aurelia lands with a bump. “WHO made that thing? And where did she get such beautiful golden feathers?” Hooberry coughs. “Hoo. Hmm.”',
  '{name} looks closely at the glider. Every feather is gold, with a silver tip. “Aurelia,” says {name}, “those are YOUR feathers!”',
  'A long pause. “…Oh,” says Aurelia. “I threw away the very feathers that beat me. They were good feathers after all.” “They were,” says Hooberry. “Lots of them.”',
  '“Thank you for the free feathers!” chirps Nettie. “You’re… welcome,” says Aurelia. “Next time, I’ll be careful what I toss away.”',
  'Then Aurelia does something new. She laughs. “Ha! Shall we take turns waking the star?” “Yes!” says Nettie. “Tuesdays are mine!”',
  'Hooberry lifts his nightcap. Underneath are all the feathers that fell on him. “I keep everything,” says Hooberry. “Here, {name}. A pillow.”',
  'The Evening Star twinkles. Aurelia keeps one untidy feather. Goodnight, Nettie. Goodnight, Aurelia. “Hoo,” says Hooberry. “Finally. Bedtime.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Evening on Featherfall Peak, the tallest mountain on the Moonward Side. {name} sits between two friends: Aurelia, a grand silver eagle, and Hooberry, a round, sleepy owl in a nightcap. “Is it bedtime?” “Not yet, Hooberry.”',
  'Aurelia peers into her little hand mirror, turning this way and that. “Untidy!” Flick! A golden feather floats down and lands on Hooberry’s head. “…Thank you?” says Hooberry.',
  '“Untidy! Untidy! UNTIDY!” Flick, flick, flick! “Aurelia, those looked perfectly fine.” “Fine,” says Aurelia, smoothing her chest, “is not PERFECT.” Golden feathers drift away down the mountain.',
  'Far below, a magpie with a big sack is picking them up, one by one, and humming. “Free feathers!” she whispers. “Lovely, lovely, lovely. Just what I needed.”',
  '“Where do all your feathers go?” asks Hooberry. “Away,” says Aurelia. “That is the whole point of throwing.” “I keep everything,” says Hooberry. “I still have a raisin from my birthday.”',
  'The moon rises. It is time to wake the Evening Star, like every night. Aurelia leaps grandly into the sky… and wobbles. Left. Right. “Why am I wobbling?” Hooberry says nothing.',
  'ZIP! A golden glider made all of feathers zooms right past Aurelia’s beak. On top is the magpie, Nettie Snatchett. She reaches the Evening Star first and taps it awake. Ding!',
  'Aurelia lands on the peak with a bump. “WHO made that thing? And where did she get such beautiful golden feathers?” Hooberry coughs and looks at the stars. “Hoo. Hmm.”',
  '{name} looks closely at the glider as it sails past. Every single feather is gold, with a little silver tip. “Aurelia,” says {name}, “those are YOUR feathers!”',
  'A long pause. “…Oh,” says Aurelia. “I threw away the very feathers that beat me. And I’m wobbly because I threw them.” “Lots of them,” says Hooberry. “All afternoon.”',
  '“Thank you for all the free feathers!” chirps Nettie, landing. “You’re… welcome,” says Aurelia, slowly. “From now on, I shall be careful what I toss away. It might come flying back.”',
  'Then Aurelia does something nobody has seen before. She laughs. “Ha! Shall we take turns waking the star?” “Yes, please!” says Nettie. “I’ll do Tuesdays. And Fridays.” “Don’t push it.”',
  'Hooberry lifts his nightcap. Underneath is a whole heap of golden feathers, all the ones that landed on him. “I keep everything,” says Hooberry. “Here, {name}. A pillow. It’s very soft.”',
  'The Evening Star twinkles over Featherfall Peak. Aurelia keeps one untidy feather, just one, sticking up. Goodnight, Nettie. Goodnight, Aurelia. “Hoo,” says Hooberry, closing his eyes. “Finally. Bedtime.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Evening on Featherfall Peak, the tallest mountain on the Moonward Side. {name} sits between two old friends: Aurelia, a grand silver eagle with golden wingtips, and Hooberry, a round, sleepy owl in a striped nightcap. “Is it bedtime?” “Not yet, Hooberry.”',
  'Aurelia peers into her little hand mirror, turning this way and that, chin up, chin down. “Untidy!” Flick! A golden feather floats down and lands on Hooberry’s head. “…Thank you?” says Hooberry.',
  '“Untidy! Untidy! UNTIDY!” Flick, flick, flick! “Aurelia, those looked perfectly fine to me.” “Fine,” says Aurelia, smoothing her chest feathers, “is not PERFECT.” Golden feathers drift away down the mountain.',
  'Far below, on a rocky ledge, a magpie with a big sack is picking them up, one by one, and humming to herself. “Free feathers!” she whispers. “Lovely, lovely, lovely. Just what I needed.”',
  '“Where do all your feathers go?” asks Hooberry. “Away,” says Aurelia. “That is the whole point of throwing things.” “I keep everything,” says Hooberry proudly. “I still have a raisin from my birthday.”',
  'The moon rises, round and pale. It is time to wake the Evening Star, as Aurelia does every night. She leaps grandly into the sky… and wobbles. Left. Right. Left. “Why am I wobbling?” Hooberry says nothing.',
  'ZIP! A golden glider made entirely of feathers zooms right past Aurelia’s beak. Riding on top is the magpie, Nettie Snatchett. She reaches the Evening Star first and taps it awake. Ding!',
  'Aurelia lands on the peak with a wobbly bump. “WHO made that ridiculous thing? And where did she get such beautiful golden feathers?” Hooberry coughs and studies the stars very hard. “Hoo. Hmm.”',
  '{name} looks closely at the glider as it sails slowly past the moon. Every single feather is gold, with a little silver tip, exactly like Aurelia’s wingtips. “Aurelia,” says {name}, “those are YOUR feathers!”',
  'A long, long pause. “…Oh,” says Aurelia. “I threw away the very feathers that beat me. And I’m wobbly because I threw them.” “Lots of them,” says Hooberry gently. “All afternoon.”',
  '“Thank you for all the free feathers!” chirps Nettie, landing beside them. “You’re… welcome,” says Aurelia, slowly. “From now on, I shall be careful what I toss away. It might come flying right back.”',
  'Then Aurelia does something nobody on Featherfall Peak has seen before. She laughs. “Ha! Shall we take turns waking the star?” “Yes, please!” says Nettie. “I’ll do Tuesdays. And Fridays.” “Don’t push it.”',
  'Hooberry lifts his striped nightcap. Underneath is a whole heap of golden feathers, every one that landed on his head. “I keep everything,” says Hooberry. “Here, {name}. A pillow. It’s very, very soft.”',
  'The Evening Star twinkles over Featherfall Peak. Aurelia keeps one untidy feather, just one, sticking up at the back. Goodnight, Nettie. Goodnight, Aurelia. “Hoo,” says Hooberry, closing his big eyes. “Finally. Bedtime.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Evening on Featherfall Peak, the tallest mountain on the Moonward Side, where the sky turns plum and then navy. {name} sits between two old friends: Aurelia, a grand silver eagle with golden wingtips, and Hooberry, a round, sleepy owl in a striped nightcap. “Is it bedtime?” “Not yet, Hooberry.”',
  'Aurelia peers into her little hand mirror, turning this way and that, chin up, chin down, one eyebrow raised. “Untidy!” Flick! A golden feather floats down and lands softly on Hooberry’s head. “…Thank you?” says Hooberry.',
  '“Untidy! Untidy! UNTIDY!” Flick, flick, flick! “Aurelia, those looked perfectly fine to me.” “Fine,” says Aurelia, smoothing her chest feathers with great dignity, “is not PERFECT.” Golden feathers drift away down the mountain like autumn leaves.',
  'Far below, on a rocky ledge, a magpie with a big patched sack is picking them up, one by one, and humming to herself. “Free feathers!” she whispers. “Lovely, lovely, lovely. Exactly what I needed for my plan.”',
  '“Where do all your feathers go?” asks Hooberry. “Away,” says Aurelia. “That is the whole point of throwing things.” “I keep everything,” says Hooberry proudly. “I still have a raisin from my birthday. It’s more of a pebble now.”',
  'The moon rises, round and pale. It is time to wake the Evening Star, as Aurelia does every single night. She leaps grandly into the sky… and wobbles. Left. Right. Left again. “Why am I wobbling?” Hooberry says nothing at all.',
  'ZIP! A golden glider made entirely of feathers zooms right past Aurelia’s beak. Riding on top, holding on with both feet, is the magpie, Nettie Snatchett. She reaches the Evening Star first and taps it awake. Ding!',
  'Aurelia lands on the peak with a wobbly bump. “WHO made that ridiculous thing? And where did she get such beautiful golden feathers? They’re nearly as fine as mine.” Hooberry coughs and studies the stars very hard. “Hoo. Hmm.”',
  '{name} looks closely at the glider as it sails slowly past the moon. Every single feather is gold, with a little silver tip, exactly like the ones on Aurelia’s wings. “Aurelia,” says {name}, “those are YOUR feathers!”',
  'A long, long pause. Even the wind stops to listen. “…Oh,” says Aurelia. “I threw away the very feathers that beat me. And I’m wobbly because I threw them.” “Lots of them,” says Hooberry gently. “All afternoon.”',
  '“Thank you for all the free feathers!” chirps Nettie, landing beside them, not a bit unkind. “You’re… welcome,” says Aurelia, very slowly. “From now on, I shall be careful what I toss away. It might come flying right back at me.”',
  'Then Aurelia does something nobody on Featherfall Peak has ever seen before. She laughs, a big honking laugh. “Ha! Shall we take turns waking the star?” “Yes, please!” says Nettie. “I’ll do Tuesdays. And Fridays. And…” “Don’t push it.”',
  'Hooberry lifts his striped nightcap. Underneath is a whole heap of golden feathers, every single one that landed on his head that afternoon. “I keep everything,” says Hooberry. “Here, {name}. A pillow. It’s very, very soft. And slightly famous.”',
  'The Evening Star twinkles over Featherfall Peak. Aurelia keeps one untidy feather, just one, sticking up at the back, and decides she likes it. Goodnight, Nettie. Goodnight, Aurelia. “Hoo,” says Hooberry, closing his big round eyes. “Finally. Bedtime.”',
];

export default {
  id: 'aurelia-highcrest-throws-away-the-untidy-ones',
  title: 'Aurelia Highcrest Throws Away the Untidy Ones',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart'],
  source: { tale: 'The Eagle and the Arrow', origin: "Aesop's Fables (Townsend no. 104)" },
  blurb:
    'A very grand eagle flicks away every feather that isn’t perfect. A sleepy owl keeps everything, even a birthday raisin. And a cheerful magpie down the mountain is collecting something. {name} spots whose feathers they really are.',
  lesson: 'Be careful what you throw away, because it might be the very thing that beats you.',
  artStyle:
    'Soft bedtime art in chalk pastel on deep blue paper, with velvety skies, glowing edges where the moonlight touches feathers, and gentle grain. Featherfall Peak is a tall, rounded mountain with a flat mossy top, a small brass lantern hanging from a twisted pine, and plum-to-navy skies with one big Evening Star that wakes with a little ring of light. Palette: plum, navy and slate, lit with moon silver and warm feather gold, growing darker and cozier on the last pages. Aurelia Highcrest is a tall, grand silver-white eagle with golden wingtips whose feathers each end in a small silver tip, a proud hooked beak, one raised eyebrow and a little oval hand mirror she holds under one wing; from page 6 her tail has visible gaps. Hooberry Plumpwhistle is a very round brown-speckled owl with huge sleepy eyes, a red-and-cream striped nightcap with a bobble, and golden feathers stuck to his head that pile up page by page. Nettie Snatchett is a small, cheerful black-and-white magpie with a blue-green shine on her wings, a patched brown sack and a cheeky grin; her glider is a kite-shaped frame of twigs covered in golden silver-tipped feathers.',
  scenes: [
    'Dusk on Featherfall Peak: the child sitting between a grand silver eagle and a round sleepy owl in a striped nightcap; a brass lantern in a twisted pine.',
    'Aurelia gazing into her hand mirror, flicking a golden feather that floats onto Hooberry’s head.',
    'Golden feathers drifting down the mountainside like leaves; Hooberry with three feathers on his nightcap; the child counting them.',
    'Far below on a rocky ledge, a cheerful magpie stuffing golden feathers into a patched sack.',
    'Hooberry showing a tiny pebble-hard birthday raisin; Aurelia turning away with her nose in the air.',
    'The moon rising; Aurelia taking off grandly but wobbling, gaps in her tail; Hooberry watching with careful silence.',
    'A golden feather glider zooming past Aurelia’s beak, Nettie riding on top, tapping the Evening Star so it rings with light.',
    'Aurelia landing in a ruffled heap on the peak, pointing at the sky; Hooberry staring very hard at the stars.',
    'The child pointing at the glider; a close-up of its feathers, each gold with a silver tip, matching Aurelia’s wing.',
    'Aurelia looking at her own wing and then at the glider, beak open, a small “oh” in the air.',
    'Nettie landing beside them with a friendly wave; Aurelia giving a stiff, polite bow.',
    'Aurelia laughing with her head thrown back, Nettie hopping happily, a chalk calendar showing turns for waking the star.',
    'Hooberry lifting his nightcap to reveal a heap of golden feathers, handing a plump feather pillow to the child.',
    'Everyone settled on the mossy peak under the twinkling Evening Star; Aurelia with one untidy feather sticking up; the child asleep on the golden pillow.',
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
      ask: 'Aurelia holds up her mirror. What should {name} say about her feathers: “They look perfect,” or “They look cozy”?',
      options: [
        {
          icon: '✨',
          label: 'They look perfect',
          line: '“They look perfect,” says {name}. Aurelia flicks one more, just to be sure.',
        },
        {
          icon: '🧸',
          label: 'They look cozy',
          line: '“They look cozy,” says {name}. “Cozy?” says Aurelia, and flicks one more.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Aurelia and Nettie are a team now. What should {name} name the team: the Star Tappers, or the Feather Club?',
      options: [
        {
          icon: '⭐',
          label: 'The Star Tappers',
          line: '“The Star Tappers,” everyone agrees. Then Hooberry clears his throat.',
        },
        {
          icon: '🪶',
          label: 'The Feather Club',
          line: '“The Feather Club,” everyone agrees. Then Hooberry clears his throat.',
        },
      ],
    },
  ],
} satisfies StarterStory;
