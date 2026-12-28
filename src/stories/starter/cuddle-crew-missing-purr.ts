import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Purrrr. Nap time.',
  'No purr! Uh-oh.',
  'Jingle! Cuddle Crew!',
  'Captain {name}! Go!',
  'A rumble! There!',
  'Just the mixer.',
  'Fluff. Claw dots.',
  'Tiptoe, tiptoe. A box!',
  'A puppy. Sorry!',
  'Thump, thump. Hmmm.',
  'Purr is home.',
  'Soft paws, big hearts!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mayor Marmalade is a big orange cat. Every afternoon, she purrs. Her purr is so soft that everyone in town takes a nap!',
  'But today, Mayor Marmalade opens her mouth, and nothing comes out. Her purr is gone! Now nobody can nap!',
  'Jingle, jingle! The alarm rings at the Cuddle Crew’s house. They’re a team of helpers. This is a job for them!',
  'Captain {name} has four super kittens. They are Fennel, Ziggy, Dottie and Olive. They all shout, “Soft paws, big hearts!”',
  'Ziggy has super whiskers. They wiggle when they feel a rumble. “I feel a rumble!” says Ziggy. “It’s coming from the bakery!”',
  'They run to the bakery. But it’s only a big machine that mixes bread. Rumble-umble. That’s not a purr.',
  'Dottie can see very well. She finds some fluff and some paw prints. The prints have claws. Cats hide their claws. So it was a dog!',
  'Fennel walks very quietly. The paw prints go to the park. There’s a box there. And the box is purring!',
  'There’s a puppy in the box! His name is Ruffles. He’s hugging the purr like a teddy bear. “I’m sorry,” he says. “Dogs can’t purr. I just wanted to feel cozy.”',
  '“You can make your own happy sound!” says {name}. Ruffles thumps his tail. Thump, thump! Then he lets out a happy sigh. Hmmm!',
  'Ruffles gives back the purr. Mayor Marmalade purrs again. Purrrrr! And everyone in town takes a nap.',
  'Now Ruffles is in the Cuddle Crew too! His power is super-snuggles. “Soft paws, big hearts!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Every afternoon on Muffin Lane, big orange Mayor Marmalade purrs from her window. Purrrrr. And the whole town takes a cozy nap.',
  'But today, Mayor Marmalade opens her mouth and… nothing. Not a rumble. Not a hum. Her purr is missing!',
  'Jingle, jingle! The yarn-ball alarm rings inside a laundry basket. That’s Cuddle Crew headquarters, and this is a job for heroes!',
  'Roll call! Captain {name}! Fennel, soft paws! Ziggy, super-whiskers! Dottie, night-eyes! Olive, bouncy tail! “Soft paws, big hearts!”',
  'Clue one. Ziggy’s super-whiskers twitch. “I hear a rumble! It’s coming from Huckle’s Bakery!” The crew races over.',
  'Rumble-umble-umble. But it’s only the big dough mixer, stirring bread. “That’s not a purr,” says Olive. Ziggy flops down. “Worst day in the history of cats!”',
  'Clue two. Dottie’s night-eyes spot orange fluff and paw prints with tiny claw dots. “Cats tuck their claws in,” says {name}. “These prints belong to a dog!”',
  'Clue three. Fennel tiptoes along the prints on soft, silent paws, all the way to the park. Under the slide, a cardboard box goes purrrr.',
  'Inside is a little puppy named Ruffles, hugging the purr, with a mitten and two socks. “I’m sorry,” he whispers. “Dogs can’t purr. I just wanted to feel cozy.”',
  'So the crew teaches Ruffles his very own happy sound. Breathe in slowly. Thump your tail. Then let out a long, happy sigh. Hmmmmm-wuff!',
  'Ruffles gives back the purr, and it hops home. Purrrrr! Mayor Marmalade smiles, and all of Muffin Lane drifts into its nap.',
  'And Ruffles? He gets his own cape and a brand-new power: super-snuggles. “Soft paws, big hearts,” says {name}, “and one waggy tail!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every afternoon on Muffin Lane, big orange Mayor Marmalade purrs from her sunny window, on a cushion stitched MAYOR in case anyone forgets. Purrrrr. It’s the coziest sound in town, and everyone, from the baker to the bus driver, takes a nap.',
  'But today, Mayor Marmalade opens her mouth and… nothing. Not a rumble. Not a hum. Not even a teeny buzz. Her purr is missing! Nobody on Muffin Lane can fall asleep.',
  'Jingle, jingle! The yarn-ball alarm rings inside a laundry basket. That’s Cuddle Crew headquarters, and the crew tumbles out of the socks, ready for action.',
  'Roll call! Captain {name}! Fennel, with paws so soft they never make a sound! Ziggy, with super-whiskers! Dottie, with night-eyes! Olive, with a bouncy tail! “Soft paws, big hearts!”',
  'Clue one. Ziggy’s super-whiskers twitch this way and that. “I hear a rumble! A big one! It’s coming from Huckle’s Bakery!” The crew races down the lane.',
  'Rumble-umble-umble. But it’s only the big dough mixer, stirring a giant bowl of bread. “That’s not a purr,” says Olive, a bit floury. “That’s a wrong guess, Captain.” Ziggy flops down. “Worst day in the history of cats!”',
  'Clue two. Dottie’s night-eyes spot orange fluff and a line of paw prints with tiny claw dots. “Cats tuck their claws in when they walk,” says {name}. “These prints belong to a dog!”',
  'Clue three. Fennel follows the prints on soft, silent paws, all the way to the park. Under the twisty slide sits a cardboard box, and the box goes… purrrr.',
  'Inside is a little brown puppy named Ruffles, in a box full of soft things he has collected, mittens and socks and a feather duster, hugging the purr like a teddy bear. “I’m sorry,” he whispers. “Dogs can’t purr. I just wanted to feel cozy, like everyone else.”',
  'So the crew teaches Ruffles his very own happy sound. Breathe in slowly. Thump your tail, one, two. Then let out a long, happy sigh. Hmmmmm-wuff! Ruffles tries it, and he feels cozy all over.',
  'Ruffles gives back the purr, and it hops home through the window. Purrrrr! Mayor Marmalade smiles, and all of Muffin Lane drifts into the coziest nap of the year.',
  'And Ruffles? Ziggy calls him “the cuddliest puppy in the history of dogs.” He gets his very own cape and a brand-new power: super-snuggles. “Soft paws, big hearts,” says Captain {name}, “and one waggy tail!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every afternoon on Muffin Lane, big orange Mayor Marmalade purrs from her sunny window, on a cushion stitched MAYOR in case anyone forgets. Purrrrr. It’s the coziest sound in town, and everyone, from the baker to the bus driver to the bees, takes a nap.',
  'But today, Mayor Marmalade opens her mouth and… nothing. Not a rumble. Not a hum. Not even a teeny buzz. Her purr is missing! Nobody on Muffin Lane can fall asleep, and everyone is grumpy.',
  'Jingle, jingle! The yarn-ball alarm rings inside a laundry basket. That’s Cuddle Crew headquarters, and the crew tumbles out of the warm socks, capes on, ready for action.',
  'Roll call! Captain {name}! Fennel, with paws so soft they never make a sound! Ziggy, with super-whiskers that hear a whisper a mile away! Dottie, with night-eyes! Olive, with a bouncy tail! “Soft paws, big hearts!”',
  'Clue one. Ziggy’s super-whiskers twitch this way and that. “I hear a rumble! A big, deep one! It’s coming from Huckle’s Bakery!” The whole crew races down the lane, capes flapping.',
  'Rumble-umble-umble. But it’s only the big dough mixer, stirring a giant bowl of bread. “That’s not a purr,” says Olive, now a bit floury. “Wrong guess, Captain.” Ziggy flops down dramatically. “Worst day in the history of cats!”',
  'Clue two. Dottie’s night-eyes spot orange fluff on a fence and a line of paw prints with tiny claw dots. “Cats tuck their claws in when they walk,” says {name}. “So these prints belong to a dog!”',
  'Clue three. Fennel follows the prints on soft, silent paws, past the fountain, all the way to the park. Under the twisty slide sits a cardboard box, and the box goes… purrrr.',
  'Inside is a little brown puppy named Ruffles, in a box full of soft things he has collected, mittens and socks and a feather duster, hugging the purr like a teddy bear. “I’m sorry,” he whispers. “Dogs can’t purr. I just wanted to feel cozy, like everyone else on Muffin Lane.”',
  'So the crew teaches Ruffles his very own happy sound. Breathe in slowly. Thump your tail, one, two. Then let out a long, happy sigh. Hmmmmm-wuff! Ruffles tries it, and he feels cozy from his nose to his tail.',
  'Ruffles gives back the purr, and it hops home through the sunny window. Purrrrr! Mayor Marmalade smiles a sleepy smile, and all of Muffin Lane drifts into the coziest nap of the whole year.',
  'And Ruffles? Ziggy calls him “the cuddliest puppy in the history of dogs!” He gets his very own cape, with a bone on it, and a brand-new power: super-snuggles. “Soft paws, big hearts,” says Captain {name}, “and from now on, one waggy tail!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Every afternoon on Muffin Lane, big orange Mayor Marmalade purrs from her sunny window, on a cushion stitched MAYOR in case anyone forgets. Purrrrr. It’s the coziest sound in town, and everyone, from the baker to the bus driver to the bees in the window boxes, takes a nap.',
  'But today, Mayor Marmalade opens her mouth and… nothing. Not a rumble. Not a hum. Not even a teeny buzz. Her purr is missing! Nobody on Muffin Lane can fall asleep, and by lunchtime everyone is yawning and grumpy.',
  'Jingle, jingle! The yarn-ball alarm rings inside a laundry basket at the end of the lane. That’s Cuddle Crew headquarters, and the crew tumbles out of the warm socks, capes on, whiskers straight, ready for action.',
  'Roll call! Captain {name}! Fennel, with paws so soft they never make a sound! Ziggy, with super-whiskers that hear a whisper a mile away! Dottie, with night-eyes that see in the dark! Olive, with a bouncy tail! “Soft paws, big hearts!”',
  'Clue one. Ziggy’s super-whiskers twitch this way and that, like little antennas. “I hear a rumble! A big, deep, rolling one! It’s coming from Huckle’s Bakery!” The whole crew races down the lane, capes flapping behind them.',
  'Rumble-umble-umble. But it’s only the big dough mixer, stirring a giant bowl of bread. “That’s not a purr,” says Olive, now a bit floury around the ears. “Wrong guess, Captain.” Ziggy flops down dramatically. “Worst day in the whole history of cats!”',
  'Clue two. Dottie’s night-eyes spot a tuft of orange fluff on a fence and a line of paw prints with tiny claw dots at the front. “Cats tuck their claws in when they walk,” says {name}. “So these prints belong to a dog!”',
  'Clue three. Fennel follows the prints on soft, silent paws, past the fountain and the flower stall, all the way to the park. Under the twisty slide sits a cardboard box, and very quietly, the box goes… purrrr.',
  'Inside is a little brown puppy named Ruffles, in a box full of soft things he has collected, mittens and socks and a feather duster, hugging the purr like a teddy bear. “I’m sorry,” he whispers, ears drooping. “Dogs can’t purr. I just wanted to feel cozy, like everyone else on Muffin Lane gets to feel.”',
  'So the crew teaches Ruffles his very own happy sound. Breathe in slowly through your nose. Thump your tail, one, two. Then let out a long, happy sigh. Hmmmmm-wuff! Ruffles tries it, and he feels cozy from his nose to the tip of his tail.',
  'Ruffles gives back the purr, and it hops home through the sunny window like a warm little cloud. Purrrrr! Mayor Marmalade smiles a sleepy smile, and all of Muffin Lane drifts into the coziest nap of the whole year.',
  'And Ruffles? Ziggy calls him “the cuddliest puppy in the history of dogs!” He gets a cape, with a bone stitched on it, and a brand-new power: super-snuggles. “Soft paws, big hearts,” says Captain {name}, stacking paws and hands in the middle, “and from now on, one waggy tail!”',
];

export default {
  id: 'cuddle-crew-missing-purr',
  title: 'The Cuddle Crew and the Missing Purr',
  mood: 'daytime',
  genre: 'heroes',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes', 'animal-detectives'],
  blurb:
    'The mayor’s famous purr has gone missing, and nobody on Muffin Lane can nap! Captain {name} and four super kittens follow the clues to a surprising purr-snatcher.',
  lesson: 'Everyone wants to feel cozy, and everyone can find their own happy sound.',
  artStyle:
    'Soft, squishy comic-book picture art in colored pencil and warm watercolor, with little speech bubbles and “clue” stickers drawn in the corners: a toy-town street of pastel shops called Muffin Lane, a bakery with a striped awning, a park with a twisty yellow slide. The Cuddle Crew are four round kittens in tiny felt capes: Fennel (cream, big soft paws), Ziggy (gray tabby with extra-long whiskers), Dottie (black with huge green eyes), Olive (calico with a springy tail). Mayor Marmalade is an enormous, fluffy orange cat on a velvet cushion. The missing purr is a small, warm, humming puff of golden fuzz. Ruffles is a small brown puppy with floppy ears. Cozy, gentle and funny.',
  scenes: [
    'Mayor Marmalade purring at her window while all of Muffin Lane naps.',
    'Mayor Marmalade with her mouth open and no purr; the town wide awake and grumpy.',
    'A yarn-ball alarm jingling in a laundry basket full of socks.',
    'Roll call: {name} and four kittens in capes posing in a row.',
    'Ziggy’s long whiskers twitching toward Huckle’s Bakery.',
    'A huge rumbling dough mixer; Olive dusted with flour.',
    'Dottie spotting orange fluff and paw prints with claw dots.',
    'Fennel tiptoeing to a cardboard box under a twisty slide.',
    'A small brown puppy hugging a golden puff of purr inside the box.',
    'Ruffles sighing happily, tail thumping, as the crew cheers him on.',
    'The golden purr floating home; Mayor Marmalade smiling.',
    'Ruffles in a new cape with a bone on it, stacking paws with the crew.',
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
      ask: 'What should {name} bring on the clue hunt: a magnifying glass, or a flashlight?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} grabs the magnifying glass. Clue hunt!',
        },
        {
          icon: '🔦',
          label: 'Flashlight',
          line: '{name} grabs the flashlight. Clue hunt!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} cheer up Ruffles: a soft pat, or a warm blanket?',
      options: [
        {
          icon: '🤲',
          label: 'A soft pat',
          line: '{name} gives Ruffles a soft pat. His tail wiggles.',
        },
        {
          icon: '🧣',
          label: 'A warm blanket',
          line: '{name} wraps Ruffles in a warm blanket. His tail wiggles.',
        },
      ],
    },
  ],
} satisfies StarterStory;
