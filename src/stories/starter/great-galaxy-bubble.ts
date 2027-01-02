import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Moon picnic, {name}!',
  'A shiny bubble!',
  'Boing! All inside!',
  'Bounce, bounce!',
  'Ha ha! It grows!',
  'Laughs make it big.',
  'Bigger! Bigger!',
  'Push! Boing!',
  'Shh. No laughing.',
  'Serious faces.',
  'A star-shaped hole!',
  'Luna lifts. Hop!',
  'Nova leaps!',
  'POP! Glitter!',
  'No more bubbles!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and the friends are having a picnic on the moon. Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup are all there.',
  'A big, shiny bubble floats by. It’s pink, blue and gold. “Ooh!” says Lumi. Lumi hops right inside!',
  'BOING! The bubble gets bigger. It picks up {name} and everyone else, too! Now they’re all inside the bubble.',
  'The bubble floats away from the moon. The walls are soft and bouncy. They bounce all around inside. Boing, boing!',
  'Dream’s long ears bounce up and down. It looks so funny that Luna laughs. Whoosh! The bubble gets bigger!',
  '“Did you see that?” asks Nova. “Every time we laugh, the bubble gets bigger! We have to stop laughing.”',
  'But when you can’t laugh, everything is funny! They laugh and laugh. Now the bubble is as big as a house!',
  'They try to get out. Luna pushes on the wall. Boing! It just bounces her back. And the bubble gets bigger and bigger!',
  '{name} has an idea. “We have to stop laughing. Let’s all think about something that isn’t funny at all!”',
  'So they all think hard, and nobody smiles. It’s very quiet. And it works! The bubble stops getting bigger.',
  'Now that it’s quiet, Dream looks up. She sees a little hole at the top. It looks like a star. “That’s the way out!”',
  'But the hole is so high up. Luna is tall and strong, so she lifts up her friends. Lumi goes out first, then Dream and {name}.',
  'Nova can jump very high. She gets ready. One, two, three, jump! She goes right through the hole.',
  'POP! The bubble breaks! Glitter goes all over the sky. The friends fall down, down, down and land on a soft cloud.',
  'Now they can laugh all they want! Then they see one more bubble. Do they want to get in? “NO!” they all say.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a perfect day for a picnic on the moon. {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup spread out a blanket and open the sandwiches.',
  'Then a glowing bubble floats by, shimmering pink and blue and gold. “Ooh!” says Lumi, and hops right inside.',
  'BOING! The bubble wobbles, grows, and scoops up everyone else too, picnic blanket and all!',
  'They bounce off the soft, sparkly walls, boing, boing, and the bubble floats up off the moon, out into the galaxy.',
  'Dream’s ears bop against the top of the bubble, and Luna laughs a big laugh. Whoosh! The bubble grows bigger.',
  'Nova narrows her eyes. “Did you see that? Every time someone laughs, the bubble grows!”',
  'Uh-oh. Knowing you mustn’t laugh makes everyone want to laugh even more. Lumi snorts. Dream giggles. Now the bubble is as big as a house!',
  'They try to get out. Luna pushes on the walls, boing! Dream tries to dig, but just slides around. The bubble grows until it’s almost as big as a planet.',
  '{name} has an idea. “Everybody stop laughing! Think about the most boring things you can. Socks. Waiting in line. A plain grey wall.”',
  'So everyone makes their most serious face. Luna frowns. Lumi’s whiskers twitch, but hold. And the bubble stops growing.',
  'In the quiet, Dream looks up very carefully, and spots it: a tiny star-shaped opening right at the very top of the bubble.',
  'Luna stands tall and makes a step with her strong paws. Up goes Lumi first, hop! Then Dream, then {name}, out through the star.',
  'Nova goes last. She wiggles, waits, and does a perfectly timed leap, right through the middle.',
  'POP! The bubble bursts in a spectacular shower of glitter, and the friends float down onto a soft pink cloud.',
  'Now they can laugh as much as they like, and they do. “Next time,” says Luna, “let’s leave mysterious bubbles alone.” Lumi spots another bubble. “NOPE!” says everyone.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a perfect day for a picnic on the moon. {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup spread out a checked blanket on the silvery dust and open the sandwiches.',
  'Then a glowing bubble floats by, shimmering pink and blue and gold, like a giant soap bubble made of starlight. “Ooh, pretty!” says Lumi, and hops right inside before anyone can say a word.',
  'BOING! The bubble wobbles, stretches and grows, and scoops up everyone else too: {name}, the friends, the picnic blanket and a jam sandwich.',
  'They bounce off the soft, sparkly walls, boing, boing, boing, and the bubble lifts off the moon and floats out into the galaxy, past twinkling stars.',
  'Dream’s long ears bop against the top of the bubble with a squeak, and Luna laughs a big, booming laugh. Whoosh! The bubble grows bigger.',
  'Nova narrows her clever green eyes. “Did you see that? Every time someone laughs, the bubble grows!”',
  'Uh-oh. Knowing you mustn’t laugh makes everyone want to laugh even more. Lumi snorts. Dream giggles. Luna hiccups. Whoosh, whoosh, whoosh! Now the bubble is as big as a house!',
  'They try to get out. Luna pushes on the walls, but they just stretch and boing back. Dream tries to dig through the floor, but just slides around. The bubble grows until it’s almost as big as a planet.',
  '{name} has an idea. “Everybody stop laughing! Think about the most boring things in the world. Socks. Waiting in line. A plain grey wall. Cold toast.”',
  'So everyone makes their most serious face. Luna frowns. Nova folds her paws. Lumi’s whiskers twitch and twitch, but hold. And at last, the bubble stops growing.',
  'In the quiet, Dream looks up very carefully, and spots something nobody noticed before: a tiny star-shaped opening right at the very top of the bubble.',
  'Luna stands tall and makes a step with her strong paws. “Up you go.” Lumi goes first, hop! Then Dream, then {name}, wriggling out through the star-shaped hole.',
  'Nova goes last. She wiggles her tail, waits for just the right moment, and does a perfectly timed leap, right through the middle of the star.',
  'POP! The bubble bursts in a spectacular shower of glitter, and the friends float gently down, down, down onto a soft pink cloud.',
  'Now they can laugh as much as they like, and they do, until their tummies hurt. “Next time,” says Luna, “let’s leave mysterious bubbles alone.” Then Lumi spots another bubble. “NOPE!” says everyone.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a perfect day for a picnic on the moon. {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup spread out a checked blanket on the soft silvery dust, open the sandwiches and pour the lemonade.',
  'Then a glowing bubble floats by, shimmering pink and blue and gold, like a giant soap bubble made of starlight. “Ooh, pretty!” says Lumi, and hops right inside before anyone can say “Wait!”',
  'BOING! The bubble wobbles, stretches and grows, and scoops up everyone else too: {name}, the friends, the picnic blanket, the lemonade and one very surprised jam sandwich.',
  'They bounce off the soft, sparkly walls, boing, boing, boing, tumbling head over heels, and the bubble lifts gently off the moon and floats out into the galaxy, past twinkling stars and a curious comet.',
  'Dream’s long ears bop against the top of the bubble with a squeak, like a rubber duck, and Luna laughs a big, booming laugh. Whoosh! The bubble grows bigger.',
  'Nova narrows her clever green eyes and watches the walls. “Did you see that? Every time someone laughs, the bubble grows!”',
  'Uh-oh. Knowing you mustn’t laugh makes everyone want to laugh even more. Lumi snorts. Dream giggles. Luna hiccups, which makes everyone giggle harder. Whoosh, whoosh, whoosh! Now the bubble is as big as a house!',
  'They try everything to get out. Luna pushes on the walls, but they just stretch and boing back. Dream tries to dig through the floor, but just slides around in circles. The bubble grows and grows until it’s almost as big as a planet.',
  '{name} has an idea. “Everybody, stop laughing! Think about the most boring things in the whole world. Socks. Waiting in line. A plain grey wall. Cold toast with nothing on it.”',
  'So everyone makes their most serious face. Luna frowns a mighty frown. Nova folds her paws. Lumi’s whiskers twitch and twitch and twitch, but hold. And at last, the bubble stops growing.',
  'In the quiet, Dream looks up very carefully, the way you look for a lost button, and spots something nobody noticed before: a tiny star-shaped opening right at the very top of the bubble.',
  'Luna stands tall and makes a step with her strong paws. “Up you go, one at a time.” Lumi goes first, hop! Then Dream, then {name}, wriggling out through the star-shaped hole into the open sky.',
  'Nova goes last. She wiggles her tail, waits, waits, waits for just the right moment, and does a perfectly timed leap, right through the middle of the star.',
  'POP! The bubble bursts in a spectacular shower of glitter that sparkles across half the galaxy, and the friends float gently down, down, down onto a soft pink cloud.',
  'Now they can laugh as much as they like, and they do, until their tummies hurt. “Next time,” says Luna, “let’s leave mysterious bubbles alone.” Then Lumi spots another bubble floating by. “NOPE!” says everyone at once.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a perfect day for a picnic on the moon. {name}, Lumi the fox, Dream the bunny, Nova the cat and Luna the wolf pup spread out a checked blanket on the soft silvery dust, open the sandwiches, pour the lemonade and admire the view of Earth.',
  'Then a glowing bubble floats by, shimmering pink and blue and gold, like a giant soap bubble made of pure starlight. “Ooh, pretty!” says Lumi, and hops right inside before anyone can even say “Wait!”',
  'BOING! The bubble wobbles, stretches and grows, and scoops up everyone else too: {name}, the friends, the picnic blanket, the lemonade and one very surprised jam sandwich, still mid-bite.',
  'They bounce off the soft, sparkly walls, boing, boing, boing, tumbling head over heels, and the bubble lifts gently off the moon and floats out into the galaxy, past twinkling stars and a curious comet who turns around for a second look.',
  'Dream’s long ears bop against the top of the bubble with a squeak, exactly like a rubber duck, and Luna laughs a big, booming laugh. Whoosh! The bubble grows bigger.',
  'Nova narrows her clever green eyes and watches the shimmering walls very closely. “Did you see that? Every single time someone laughs, the bubble grows!”',
  'Uh-oh. Knowing you mustn’t laugh makes everyone want to laugh even more. Lumi snorts. Dream giggles. Luna hiccups, which makes everyone giggle harder still. Whoosh, whoosh, whoosh! Now the bubble is as big as a house!',
  'They try everything to get out. Luna pushes on the walls, but they just stretch like chewing gum and boing back. Dream tries to dig through the floor, but just slides around in circles. The bubble grows and grows until it’s almost as big as a planet.',
  '{name} has an idea. “Everybody, stop laughing! Think about the most boring things in the whole entire world. Socks. Waiting in line. A plain grey wall. Cold toast with absolutely nothing on it.”',
  'So everyone makes their most serious face. Luna frowns a mighty frown. Nova folds her paws like a judge. Lumi’s whiskers twitch and twitch and twitch, but hold. And at last, with a sigh, the bubble stops growing.',
  'In the quiet, Dream looks up very carefully, the way you look for a lost button on a messy carpet, and spots something nobody noticed before: a tiny star-shaped opening right at the very top of the bubble.',
  'Luna stands tall and makes a step with her strong paws. “Up you go, one at a time, nice and easy.” Lumi goes first, hop! Then Dream, then {name}, wriggling out through the star-shaped hole into the open sky.',
  'Nova goes last. She wiggles her tail, waits, waits, waits for just the right moment as the bubble wobbles, and does a perfectly timed leap, right through the very middle of the star.',
  'POP! The bubble bursts in a spectacular shower of glitter that sparkles across half the galaxy, and the friends float gently down, down, down onto a soft pink cloud that smells faintly of candyfloss.',
  'Now they can laugh as much as they like, and they do, until their tummies hurt. “Next time,” says Luna, “let’s leave mysterious bubbles alone.” Then Lumi spots another shiny bubble floating by. “NOPE!” says everyone at once.',
];

export default {
  id: 'great-galaxy-bubble',
  title: 'The Great Galaxy Bubble',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'Lumi hops into a glowing bubble on a moon picnic, and it scoops up {name} and all the friends and floats off into space. Worse, every laugh makes it bigger!',
  lesson:
    'Staying calm and noticing small things can get you out of the biggest, silliest muddles.',
  artStyle:
    'Bright, bouncy galaxy picture-book art in glowing gouache with iridescent highlights: a moon picnic on silvery dust with a checked blanket, a giant shimmering pink, blue and gold bubble full of bouncing friends, a jam sandwich and lemonade floating inside, twinkling stars and a curious comet, the bubble swelling to planet size, a tiny star-shaped opening at the top, a spectacular burst of glitter and a soft pink cloud. Deep blue space, bubble pastels, glitter gold. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny with long ears, Nova a fluffy grey cat with green eyes, Luna a small grey wolf pup with a glowing gold star on her head. Silly, joyful and never scary.',
  scenes: [
    'A picnic on the moon: the child, Lumi the orange fox, Dream the white bunny, Nova the grey cat and Luna the grey wolf pup on a checked blanket.',
    'A shimmering pink, blue and gold bubble floating by; Lumi hopping in.',
    'The bubble growing and scooping everyone up, picnic and all.',
    'The friends bouncing inside as the bubble floats off the moon into space.',
    'Dream’s ears bopping the top; Luna laughing; the bubble swelling.',
    'Nova pointing at the walls, working it out.',
    'Everyone trying not to laugh; the bubble as big as a house.',
    'Luna pushing the stretchy walls; Dream sliding; the bubble nearly planet-sized.',
    'The child with an idea, thinking of socks and grey walls.',
    'Everyone making very serious faces; Lumi’s whiskers twitching.',
    'Dream spotting a tiny star-shaped opening at the top.',
    'Luna boosting Lumi, Dream and the child out through the star.',
    'Nova’s perfectly timed leap through the opening.',
    'POP! A shower of glitter; the friends floating onto a soft pink cloud.',
    'Everyone laughing on the cloud; Lumi pointing at another bubble; everyone shouting “NOPE!”',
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
      ask: 'How should {name} bounce around inside the bubble: do a big somersault, or float like a starfish?',
      options: [
        {
          icon: '🤸',
          label: 'Somersault',
          line: '{name} does a big somersault, round and round, boing!',
        },
        {
          icon: '⭐',
          label: 'Float like a starfish',
          line: '{name} floats like a starfish, arms and legs out wide, spinning slowly.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Which boring thing should {name} think about very hard: a sock, or a puddle of grey porridge?',
      options: [
        {
          icon: '🧦',
          label: 'A sock',
          line: '{name} thinks very hard about one plain sock. Not even a stripy one.',
        },
        {
          icon: '🥣',
          label: 'Grey porridge',
          line: '{name} thinks very hard about a bowl of cold grey porridge. Blah.',
        },
      ],
    },
  ],
} satisfies StarterStory;
