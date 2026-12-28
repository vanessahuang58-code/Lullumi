import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'DINO DISCO!',
  'Show us your move!',
  'Spin, Stella! Wheee!',
  'Flap, Percy! Whoosh!',
  'Bop, Tricia! Bop!',
  'Theo tries. Tiny arms!',
  '“Sorry. No move.”',
  '{name} sees tiny fingers!',
  'The Tiny Arm Shuffle!',
  'Everybody shuffle!',
  'FREEZE! Then DANCE!',
  '“Thank you!” says Theo.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Boom-chicka-boom! Welcome to the DINO DISCO, {name}! It’s a big party where dinosaurs dance.',
  'Here’s how it works. One dinosaur does a dance move. Then everyone copies it! “Show us your move!”',
  'First is Stella. She’s a stegosaurus. She spins round and round. Wheee! Everybody spin!',
  'Next is Percy. He’s a dinosaur who can fly. He flaps his big wings. Whoosh! Everybody flap!',
  'Next is Tricia. She has three horns on her head. She bops them up and down. Bop, bop! Everybody bop!',
  'Now it’s Theo the T-Rex. He tries to flap. He tries to clap. But he can’t! His arms are too tiny!',
  '“I’m sorry,” says Theo. “I don’t have a move.” He’s shy, so he wiggles his tiny fingers.',
  '{name} sees Theo’s fingers wiggle. “Theo! Look at your fingers! That IS a move!”',
  'Tuck in your arms. Wiggle your fingers. Shuffle your feet. {name} calls it the Tiny Arm Shuffle!',
  'Theo does his move. And now ALL the dinosaurs copy Theo! Tuck, wiggle, shuffle!',
  'FREEZE! Everyone stops and stands very still. Wait for it… Now DANCE!',
  '“Thank you, {name}!” says Theo. He has a move of his own! He dances the Tiny Arm Shuffle all night long.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Boom-chicka-boom! Welcome to the DINO DISCO in Boulder Hollow, {name}! DJ Bonbon the ankylosaurus thumps the beat with her tail.',
  'Here’s the rule of the dance-off. Everyone shows a move, and everyone copies. Ready? Shout it with me: “Show us your move!”',
  'Stella the stegosaurus does the Stegosaurus Spin. Her back plates whistle as she twirls. Wheee! Everybody spin!',
  'Percy the pterodactyl does the Pterodactyl Flap. Whoosh, whoosh! He blows DJ Bonbon’s hat right off. Everybody flap!',
  'Tricia the triceratops does the Horn Bop. Bop to the left, bop to the right. Everybody bop!',
  'Now it’s Theo the T-Rex. “Sorry, excuse me, sorry.” He tries to flap. He tries to clap. But his arms are too tiny!',
  'The disco goes quiet. “Sorry,” says Theo, sitting down. “I don’t have a move.” He twiddles his tiny fingers, the way he does when he’s shy.',
  '{name} spots the twiddle. “Theo! That’s it! That’s a move!” {name} tucks both elbows in and wiggles all ten fingers.',
  'Elbows in, fingers wiggle, feet shuffle, tail swish! {name} calls it the Tiny Arm Shuffle. “Show us your move, Theo!”',
  'Theo shuffles. Then the whole disco copies Theo! Stella, Percy, Tricia… even DJ Bonbon, who wakes up just for this.',
  'FREEZE! Everyone freezes like a fossil, fingers mid-wiggle. Hold it… hold it… Then… DANCE!',
  '“Sorry… I mean, THANK YOU!” says Theo, and he shuffles all night. Next morning, Percy is still doing the Tiny Arm Shuffle at breakfast.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Boom-chicka-boom! Welcome to the DINO DISCO in Boulder Hollow, {name}! The glitterball is a big shiny rock. DJ Bonbon the ankylosaurus thumps the beat with her clubby tail. Can you say it? DINO DISCO!',
  'Here’s the rule of the dance-off. Everyone shows a move, and then everyone copies it. Nobody wins; everybody dances. Ready? Shout it with me: “Show us your move!”',
  'Stella the stegosaurus does the Stegosaurus Spin. Her back plates whistle like a kettle as she twirls round and round. Wheee! Everybody spin! Are you dizzy yet?',
  'Percy the pterodactyl does the Pterodactyl Flap. Whoosh, whoosh! He flaps so hard he blows DJ Bonbon’s hat right off. Everybody flap your wings! Big flaps!',
  'Tricia the triceratops does the Horn Bop. Bop to the left, bop to the right, a little bop down low. Everybody bop! “Show us your move!”',
  'Now it’s Theo the T-Rex. “Sorry, excuse me, so sorry,” he says, because Theo always says sorry, even to chairs. He tries to flap. He tries to clap. But his arms are too tiny!',
  'The disco goes quiet. DJ Bonbon starts to snore. “Sorry,” says Theo, sitting down. “I don’t have a move.” He twiddles his tiny fingers, the way he always does when he feels shy.',
  'But {name} spots the twiddle. “Theo! Wait! That’s it! That’s a move!” {name} tucks both elbows in close, like Theo, and wiggles all ten fingers. Twiddle, twiddle!',
  'Elbows in, fingers wiggle, feet shuffle, tail swish! {name} calls it the Tiny Arm Shuffle. Can you do it too? Then everyone shouts, “Show us your move, Theo!”',
  'Theo shuffles, small at first, then BIG. And the whole disco copies Theo! Stella tucks in her plates. Percy folds his wings. Tricia bops and shuffles. Even DJ Bonbon wakes up.',
  'FREEZE! Everyone freezes like a fossil, fingers mid-wiggle. Hold it… hold it… nobody move… Then… DANCE! Shuffle, shuffle, wiggle, wiggle, swish!',
  '“Sorry… I mean, THANK YOU!” says Theo, and he shuffles all night long. And the next morning, Percy is still doing the Tiny Arm Shuffle at breakfast. He can’t stop.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Boom-chicka-boom! Welcome to the DINO DISCO in Boulder Hollow, {name}! The glitterball is a big shiny rock that spins on a vine. DJ Bonbon the ankylosaurus thumps the beat with her clubby tail. Can you say it? DINO DISCO!',
  'Here’s the rule of the dance-off. Everyone shows a move, and then everyone copies it. Nobody wins; everybody dances. That’s the best rule. Ready? Shout it with me: “Show us your move!”',
  'Stella the stegosaurus does the Stegosaurus Spin. Her back plates whistle like a kettle as she twirls round and round and round. Wheee! Everybody spin! Are you dizzy yet? Stella is.',
  'Percy the pterodactyl does the Pterodactyl Flap. Whoosh, whoosh! He flaps so hard he blows DJ Bonbon’s hat right off and into the punch bowl. Everybody flap your wings! Big flaps!',
  'Tricia the triceratops does the Horn Bop. Bop to the left, bop to the right, a little bop down low and a big bop up high. Everybody bop! “Show us your move!”',
  'Now it’s Theo the T-Rex. “Sorry, excuse me, so sorry,” he says, because Theo always says sorry, even to chairs, even to rocks. He tries to flap. He tries to clap. But his arms are too tiny to reach!',
  'The disco goes quiet. DJ Bonbon, who always naps between songs, starts to snore. “Sorry,” says Theo, sitting down. “I don’t have a move.” He twiddles his tiny fingers, the way he always does when he feels shy.',
  'But {name} spots the twiddle. “Theo! Wait! That’s it! That’s a move!” {name} tucks both elbows in close, just like Theo’s, and wiggles all ten fingers. Twiddle, twiddle, twiddle!',
  'Elbows in, fingers wiggle, feet shuffle, tail swish! {name} calls it the Tiny Arm Shuffle. Can you do it too, right now? Then everyone shouts, as loud as a volcano, “Show us your move, Theo!”',
  'Theo shuffles, small at first, then BIG. And the whole disco copies Theo! Stella tucks in her plates. Percy folds his wings. Tricia bops and shuffles at the same time. Even DJ Bonbon wakes up.',
  'FREEZE! Everyone freezes like a fossil in a museum, fingers mid-wiggle. Hold it… hold it… nobody move… not even a tail… Then… DANCE! Shuffle, shuffle, wiggle, wiggle, swish!',
  '“Sorry… I mean, THANK YOU!” says Theo, and he shuffles all night long under the shiny rock. And the next morning, Percy is still doing the Tiny Arm Shuffle at breakfast. He can’t stop.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Boom-chicka-boom! Welcome to the DINO DISCO in Boulder Hollow, {name}! The glitterball is a big shiny rock that spins on a vine, and the floor lights up green wherever you stomp. DJ Bonbon the ankylosaurus thumps the beat with her clubby tail. Can you say it? DINO DISCO!',
  'Here’s the rule of the dance-off. Everyone shows a move, and then everyone copies it. Nobody wins; everybody dances. That’s the best rule in the whole Hollow. Ready? Shout it with me: “Show us your move!”',
  'Stella the stegosaurus does the Stegosaurus Spin. Her back plates whistle like a kettle as she twirls round and round and round. Wheee! Everybody spin! Are you dizzy yet? Stella is. She bumps gently into a fern.',
  'Percy the pterodactyl does the Pterodactyl Flap. Whoosh, whoosh! He flaps so hard he blows DJ Bonbon’s hat right off and into the punch bowl, where it floats like a little boat. Everybody flap your wings! Big flaps!',
  'Tricia the triceratops does the Horn Bop. Bop to the left, bop to the right, a little bop down low and a big bop up high, right under the glitterball. Everybody bop! “Show us your move!”',
  'Now it’s Theo the T-Rex. “Sorry, excuse me, so sorry,” he says, because Theo always says sorry, even to chairs, even to rocks, even to his own tail. He tries to flap. He tries to clap. But his arms are too tiny to reach!',
  'The disco goes quiet. DJ Bonbon, who always naps between songs, starts to snore. “Sorry,” says Theo, sitting down with a thump. “I don’t have a move.” He twiddles his tiny fingers, the way he always does when he feels shy.',
  'But {name} spots the twiddle, that small, shy little wiggle. “Theo! Wait! That’s it! That’s a move!” {name} tucks both elbows in close, just like Theo’s, and wiggles all ten fingers. Twiddle, twiddle, twiddle!',
  'Elbows in, fingers wiggle, feet shuffle, tail swish! {name} calls it the Tiny Arm Shuffle, and it is surprisingly hard to do with big arms. Can you do it too, right now? Then everyone shouts, “Show us your move, Theo!”',
  'Theo shuffles, small at first, then BIG. And the whole disco copies Theo! Stella tucks in her plates. Percy folds his wings away. Tricia bops and shuffles at the same time, which is tricky. Even DJ Bonbon wakes up to join in.',
  'FREEZE! Everyone freezes like a fossil in a museum, fingers mid-wiggle, one foot in the air. Hold it… hold it… nobody move… not even a tail… Then… DANCE! Shuffle, shuffle, wiggle, wiggle, swish!',
  '“Sorry… I mean, THANK YOU!” says Theo, and he shuffles all night long under the shiny rock, not saying sorry once. And the next morning, Percy is still doing the Tiny Arm Shuffle at breakfast. He can’t stop. Nobody minds.',
];

export default {
  id: 'dance-off-at-the-dino-disco',
  title: 'The Dance-Off at the Dino Disco',
  mood: 'daytime',
  genre: 'funny',
  voice: 'sing-along',
  touches: ['dance-break', 'shout-along'],
  blurb:
    'At the Dino Disco, everyone shows a move and everyone copies. But Theo the T-Rex, who says sorry to everything, has arms too tiny to flap or clap, until {name} turns his shy finger-twiddle into the Tiny Arm Shuffle.',
  lesson: 'Everybody has a move of their own, even the shy ones; a friend can help you find it.',
  artStyle:
    'Bright, punchy risograph-style picture-book art with layered neon pink, electric teal and sunflower yellow inks, slightly off-register, on warm paper with a dotty grain: a party in a rocky jungle hollow at golden dusk, a shiny rock glitterball spinning on a vine, a floor that glows green under every stomp, giant ferns, a punch bowl. Theo is a big, soft green T-Rex with a round tummy, very small arms and a shy smile; Stella is a lilac stegosaurus with whistle-holed plates; Percy is an orange pterodactyl with huge wings; Tricia is a yellow triceratops with a pink bow; DJ Bonbon is a stocky blue ankylosaurus with a club tail and headphones, often asleep. Motion lines and little music notes everywhere; fun, loud, kind.',
  scenes: [
    'The Dino Disco in Boulder Hollow; DJ Bonbon thumping with her tail; a shiny rock glitterball.',
    'Dinosaurs in a circle; everyone shouting “Show us your move!”',
    'Stella spinning, plates whistling; everyone spinning.',
    'Percy flapping; DJ Bonbon’s hat flying into the punch bowl.',
    'Tricia bopping her horns left and right.',
    'Theo trying to flap and clap with tiny arms, saying sorry.',
    'Theo sitting alone, twiddling tiny fingers; DJ Bonbon snoring.',
    '{name} pointing at Theo’s fingers, elbows tucked in, wiggling.',
    '{name} and Theo doing the Tiny Arm Shuffle.',
    'The whole disco copying Theo’s shuffle.',
    'Everyone frozen like fossils, one foot up.',
    'Percy doing the Tiny Arm Shuffle at breakfast the next morning.',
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
      ask: 'What should {name} wear to the Dino Disco: flashing shoes, or a glow-in-the-dark hat?',
      options: [
        {
          icon: '👟',
          label: 'Flashing shoes',
          line: '{name} wears shoes that flash with every step. Flash, flash!',
        },
        {
          icon: '🎩',
          label: 'Glowing hat',
          line: '{name} wears a hat that glows in the dark. Glow, glow!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} cheer for Theo: “Go, Theo, go!” or a great big friendly ROAR?',
      options: [
        {
          icon: '📣',
          label: '“Go, Theo, go!”',
          line: '“Go, Theo, go!” shouts {name}, and everyone joins in.',
        },
        {
          icon: '🦖',
          label: 'A friendly ROAR',
          line: '“ROAR!” goes {name}, a friendly one, and everyone joins in.',
        },
      ],
    },
  ],
} satisfies StarterStory;
