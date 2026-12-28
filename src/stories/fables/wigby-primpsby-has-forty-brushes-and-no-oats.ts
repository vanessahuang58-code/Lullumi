import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is the stable.',
  'Here is Haverly.',
  'Here is Wigby.',
  'Swish. Scritch.',
  'Ribbons. Braid, braid.',
  'Grrrumble. Thunder?',
  'One more bow.',
  'Empty bucket, {name}.',
  'Oats for ribbons?',
  '“Feed me more.”',
  'Wigby is sorry.',
  'Swap! Oats back.',
  'Crunch, crunch.',
  'Goodnight, brushes.',
  'Goodnight, Haverly. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s night. Here’s a little house for a horse. And here’s {name}, with a light.',
  'Here’s Haverly. She’s a big horse with fluffy white feet. Tomorrow she’ll walk in a parade!',
  'Here’s Wigby. He’s a ferret, and he takes care of her. He has forty brushes! They all have names.',
  'Here’s Susan, a soft brush for her nose. Swish. Here’s Bristlebert, a hard brush for her tail. Scritch.',
  'Here are ribbons to braid into Haverly’s hair. Wigby wants her to look so pretty for the parade!',
  'Here’s a noise. Grrrumble. “Is it going to rain?” asks Wigby. No, it isn’t that. So what is it?',
  'Here’s one more bow. And one more after that. But the noise gets louder. Rumble, rumble!',
  'Here’s the bucket for Haverly’s food. She eats oats. {name} looks in. It’s empty! So that’s her tummy going grrrumble!',
  'Where did the oats go? Wigby gave them away to get the ribbons! “Shiny horses win,” he whispers.',
  '“I’m so hungry, Wigby,” Haverly whispers. “Please brush me less, and feed me more.”',
  'Wigby is sad. “I just wanted to show that I love you,” he says. “Supper shows that too,” says {name}.',
  'Here’s the moth who sells ribbons. They give the ribbons back to her, and she gives the oats back!',
  'Here’s the bucket, and now it’s full. Crunch, crunch. Haverly eats and eats. That’s much better!',
  'Goodnight, ribbons. Goodnight, forty brushes. Goodnight, little light. Goodnight, moon.',
  'Goodnight, Wigby. Goodnight, Haverly. Now you’re warm and full. Goodnight, {name}. Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the little stable on Quietmoss Hill, under a low, round moon. Here is {name}, holding a lantern.',
  'Here is Haverly, a big, gentle carthorse with fluffy white feet. Tomorrow she leads the Starlight Parade.',
  'Here is Wigby Primpsby, the fussy ferret groom, who has forty brushes. Every brush has its own name.',
  'Here is soft Susan, for her nose. Swish, swish. Here is prickly Bristlebert, for her tail. Scritch, scritch.',
  'Here are ribbons, red and gold and silver. Braid, braid, braid. “Nearly perfect,” whispers Wigby. He always says that.',
  'Here is a small sound in the quiet. Grrrumble. “Thunder?” gasps Wigby, and he puts a rain cape on Haverly. It isn’t thunder.',
  'Here is glitter for her hooves. Here is one more bow, and one more after that. Rumble, rumble, rumble.',
  'Here is the oat bucket. {name} lifts the lantern and peeks inside. Empty. Just one oat at the bottom.',
  'Here is where the oats went. Wigby swapped the whole sack for ribbons. “Shiny horses win parades,” he whispers.',
  'Here is Haverly, very softly: “Wigby, if you want me to shine, brush me a little less. Feed me a little more.”',
  'Here is Wigby, very quiet. “I only wanted you to look loved.” {name} whispers, “Supper is how Haverly feels loved.”',
  'Here is Madame Lustrine, the moth, at her glowing cart. Ribbons back, oats back. A fair swap. Good.',
  'Here is the bucket, full. Crunch… crunch… slow and sleepy. Good food makes a horse shine from inside.',
  'Goodnight, ribbons, in their box. Goodnight, forty brushes, in a row. Goodnight, little lantern. Goodnight, moon.',
  'Goodnight, Wigby, curled in the hay. Goodnight, Haverly, warm and full and shining. Goodnight, {name}. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the little stable on Quietmoss Hill, under a low, round, buttery moon. Here is the hay, and the hush, and {name}, holding a small lantern.',
  'Here is Haverly, a big, gentle carthorse with fluffy white feet and a mane like a cloud. Tomorrow she leads the Starlight Parade, all the way round the hill.',
  'Here is Wigby Primpsby, the ferret groom, small and fussy, with forty brushes in a row. Every single brush has a name, and he says good evening to each one.',
  'Here is soft Susan, for her nose. Swish, swish. Here is prickly Bristlebert, for her tail. Scritch, scritch. Here is little Specklet, just for her eyelashes. Dab, dab.',
  'Here are ribbons, red and gold and silver, braided into her cloudy mane. Braid, braid, braid. “Nearly perfect,” whispers Wigby. He always says that. It is never quite perfect.',
  'Here is a small sound in the quiet. Grrrumble. “Thunder?” gasps Wigby, and he hurries a rain cape over Haverly. {name} looks at the clear, starry sky. It isn’t thunder.',
  'Here is glitter for her hooves. Here is one more bow, and one more after that, and one on her tail. Rumble, rumble, rumble goes the not-thunder, louder now.',
  'Here is the oat bucket, in the corner. {name} lifts the lantern and peeks inside. Empty. Just one lonely oat at the very bottom, and a ribbon label that says “Thank you!”',
  'Here is where the oats went. Wigby swapped the whole sack for ribbons this morning. “Shiny horses win parades,” he whispers. “Everyone knows that. And they were such lovely ribbons.”',
  'Here is Haverly, very softly, so as not to hurt his feelings: “Wigby, if you really want me to shine, please brush me a little less. And feed me a little more.”',
  'Here is Wigby, very quiet. His whiskers droop. “I only wanted you to look loved.” {name} pats Wigby’s paw and whispers, “A full tummy is how Haverly feels loved.”',
  'Here is Madame Lustrine, the moth, at her glowing night cart at the bottom of the hill. Ribbons back. Oats back. Wigby keeps just one red ribbon. A fair swap.',
  'Here is the bucket, full to the top. Crunch… crunch… slow and sleepy. Here is a real fact: good oats and hay make a horse’s coat shine from the inside out.',
  'Goodnight, ribbons, folded in their box. Goodnight, forty brushes, all in a row. Goodnight, soft Susan. Goodnight, prickly Bristlebert. Goodnight, lantern. Goodnight, moon.',
  'Goodnight, Wigby, curled in the hay, one brush tucked under his chin. Goodnight, Haverly, warm and full, with one red ribbon. Goodnight, {name}. Shh. Sleep now.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the little stable on Quietmoss Hill, under a low, round, buttery moon. Here is the sweet-smelling hay, and the hush, and {name}, holding a small lantern that glows like a peach.',
  'Here is Haverly, a big, gentle carthorse with fluffy white feet and a mane like a cloud. Tomorrow she leads the Starlight Parade, all the way round the hill and back again.',
  'Here is Wigby Primpsby, the ferret groom, small and fussy, with forty brushes hanging in a row. Every single brush has a name, and he says good evening to each one, politely.',
  'Here is soft Susan, for her nose. Swish, swish. Here is prickly Bristlebert, for her tail. Scritch, scritch. Here is little Specklet, just for her eyelashes. Dab, dab. Haverly blinks slowly.',
  'Here are ribbons, red and gold and silver, braided into her cloudy mane. Braid, braid, braid. “Nearly perfect,” whispers Wigby. He always says that. It is never, ever quite perfect.',
  'Here is a small sound in the quiet. Grrrumble. “Thunder?” gasps Wigby, and he hurries a rain cape over Haverly’s back. {name} looks out at the clear, starry sky. It isn’t thunder.',
  'Here is glitter for her hooves. Here is one more bow, and one more after that, and one on the very tip of her tail. Rumble, rumble, rumble goes the not-thunder, louder now.',
  'Here is the oat bucket, in the shadowy corner. {name} lifts the lantern and peeks inside. Empty. Just one lonely oat at the very bottom, and a ribbon label that says “Thank you!”',
  'Here is where the oats went. Wigby swapped the whole sack for ribbons this morning. “Shiny horses win parades,” he whispers. “Everybody knows that. And they were such lovely, lovely ribbons.”',
  'Here is Haverly, speaking very softly, so as not to hurt his feelings: “Wigby, if you really want me to shine, please brush me a little less. And feed me a little more.”',
  'Here is Wigby, very quiet now. His whiskers droop. “I only wanted you to look loved.” {name} pats Wigby’s small paw and whispers, “A full tummy is how Haverly feels loved, Wigby.”',
  'Here is Madame Lustrine, the moth, at her glowing night cart at the bottom of the hill. Ribbons back. Oats back. Wigby keeps just one red ribbon. A fair swap, and a kind one.',
  'Here is the bucket, full to the top. Crunch… crunch… slow and sleepy. Here is a real fact: good oats and sweet hay make a horse’s coat shine from the inside out.',
  'Goodnight, ribbons, folded in their box. Goodnight, forty brushes, all in a row. Goodnight, soft Susan. Goodnight, prickly Bristlebert. Goodnight, little Specklet. Goodnight, lantern. Goodnight, moon.',
  'Goodnight, Wigby, curled in the hay, one brush tucked under his chin. Goodnight, Haverly, warm and full, with one red ribbon in her mane. Goodnight, {name}. Shh. Sleep now.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is the little stable on Quietmoss Hill, under a low, round, buttery moon. Here is the sweet-smelling hay, and the hush, and the creak of the old door, and {name}, holding a small lantern that glows like a peach.',
  'Here is Haverly, a big, gentle carthorse with fluffy white feet and a mane like a cloud. Tomorrow she leads the Starlight Parade, all the way round the hill and back again, with the whole village watching.',
  'Here is Wigby Primpsby, the ferret groom, small and fussy, with forty brushes hanging in a neat row. Every single brush has a name, and he says good evening to each one, very politely, before he begins.',
  'Here is soft Susan, for her velvety nose. Swish, swish. Here is prickly Bristlebert, for her tail. Scritch, scritch. Here is little Specklet, just for her eyelashes. Dab, dab. Haverly blinks slowly and patiently, and waits for it to be over.',
  'Here are ribbons, red and gold and silver, braided into her cloudy mane. Braid, braid, braid. “Nearly perfect,” whispers Wigby. He always says that. It is never, ever quite perfect, so he never, ever stops.',
  'Here is a small sound in the quiet stable. Grrrumble. “Thunder?” gasps Wigby, and he hurries a rain cape over Haverly’s broad back. {name} looks out at the clear, starry sky. It definitely isn’t thunder.',
  'Here is glitter for her hooves. Here is one more bow, and one more after that, and one on the very tip of her tail. Rumble, rumble, rumble goes the not-thunder, louder and louder now. Wigby does not notice. He is busy.',
  'Here is the oat bucket, in the shadowy corner. {name} lifts the lantern and peeks inside. Empty. Just one lonely oat at the very bottom, and a little ribbon label that says “Thank you for shopping!”',
  'Here is where the oats went. Wigby swapped the whole sack for ribbons this morning. “Shiny horses always win parades,” he whispers sadly. “Everybody knows that. And they were such lovely, lovely ribbons. Look at the silver one.”',
  'Here is Haverly, speaking very softly, so as not to hurt his feelings: “Wigby, if you really and truly want me to shine tomorrow, please brush me a little less. And feed me a little more. That is all I need.”',
  'Here is Wigby, very quiet now. His whiskers droop all the way down. “I only wanted you to look loved.” {name} pats Wigby’s small paw and whispers, “A full tummy is how Haverly feels loved, Wigby.”',
  'Here is Madame Lustrine, the moth, at her glowing night cart at the bottom of the hill, selling buttons by moonlight. Ribbons back. Oats back. Wigby keeps just one red ribbon. A fair swap, and a kind one. The moth flutters away.',
  'Here is the bucket, full to the very top. Crunch… crunch… slow and sleepy. Here is a real fact: good oats and sweet hay make a horse’s coat shine from the inside out, better than any glitter.',
  'Goodnight, ribbons, folded in their box. Goodnight, forty brushes, all in a row. Goodnight, soft Susan. Goodnight, prickly Bristlebert. Goodnight, little Specklet. Goodnight, peachy lantern. Goodnight, buttery moon, low over the quiet hill.',
  'Goodnight, Wigby, curled up in the hay, one brush tucked under his chin. Goodnight, Haverly, warm and full and shining, with one red ribbon in her mane. Goodnight, {name}. Shh. Everything is still. Sleep now.',
];

export default {
  id: 'wigby-primpsby-has-forty-brushes-and-no-oats',
  title: 'Wigby Primpsby Has Forty Brushes and No Oats',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'hushed-list',
  touches: ['slow-down'],
  source: { tale: 'The Horse and Groom', origin: "Aesop's Fables (Townsend no. 51)" },
  blurb:
    'The night before the Starlight Parade, Wigby the ferret brushes, braids and bows Haverly the carthorse with all forty of his named brushes. So what is that rumbling? Not thunder. {name} lifts the lantern and finds a very empty oat bucket.',
  lesson:
    'Caring for someone means giving them what they really need, not just making them look nice.',
  artStyle:
    'Soft, quiet chalk pastel on dark blue-grey paper, with warm lantern glows and a big buttery moon, each page a little darker and calmer than the last. Palette: midnight blues, hay gold, peach lantern light, ribbon red, gold and silver. Haverly is a huge, gentle, dapple-grey carthorse with fluffy white feathered feet, a cloud-white mane and kind, sleepy eyes. Wigby Primpsby is a small, cream-and-brown ferret groom in a striped apron with a long row of forty brushes on hooks, each brush labelled with a tiny name tag (soft Susan is a round pink brush, prickly Bristlebert a spiky green one, little Specklet a tiny blue one). Madame Lustrine is a large, gentle, dusty-lilac moth with feathery antennae who runs a glowing wooden cart of ribbons and buttons. Hushed, cosy and still.',
  scenes: [
    'A little stable on a hill under a low buttery moon; the child holding a peach-glowing lantern in the doorway.',
    'Haverly the big grey carthorse with fluffy white feet and a cloud-white mane, standing calmly in her stall.',
    'Wigby the ferret in a striped apron bowing to a row of forty brushes, each with a name tag.',
    'Wigby brushing Haverly’s nose with a round pink brush, her tail with a spiky green brush, her eyelashes with a tiny blue one.',
    'Ribbons of red, gold and silver braided into Haverly’s mane; Wigby squinting, paw on chin.',
    'Wigby throwing a rain cape over Haverly while the child points at the clear starry sky; a rumble line drawn near her tummy.',
    'Glittering hooves and bows everywhere, even on the tip of her tail; rumble lines bigger.',
    'The child holding the lantern over an empty oat bucket with one oat and a ribbon shop label.',
    'Wigby holding up a silver ribbon dreamily; a picture-memory of him swapping an oat sack at a moth’s cart.',
    'Haverly lowering her big head to whisper kindly to Wigby.',
    'Wigby with drooping whiskers; the child patting his paw.',
    'Madame Lustrine the moth at her glowing cart at the foot of the hill, swapping ribbons back for oats.',
    'Haverly munching from a full bucket, her coat softly glowing.',
    'Ribbons folded in a box, brushes in a row, the lantern turned low, the moon in the window.',
    'Wigby asleep in the hay with a brush under his chin; Haverly dozing with one red ribbon; the stable still.',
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
      ask: 'Which ribbon should {name} help braid into Haverly’s mane: the red one or the gold one?',
      options: [
        {
          icon: '❤️',
          label: 'The red ribbon',
          line: '{name} braids in the red ribbon, very gently.',
        },
        {
          icon: '⭐',
          label: 'The gold ribbon',
          line: '{name} braids in the gold ribbon, very gently.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} carry the ribbons down the hill: in a little basket, or over both arms?',
      options: [
        {
          icon: '🧺',
          label: 'In a little basket',
          line: '{name} carries the ribbons down the hill in a little basket.',
        },
        {
          icon: '🎀',
          label: 'Over both arms',
          line: '{name} carries the ribbons down the hill over both arms.',
        },
      ],
    },
  ],
} satisfies StarterStory;
