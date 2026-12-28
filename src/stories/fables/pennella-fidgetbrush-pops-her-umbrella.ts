import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A LION, {name}!',
  'Rumble! FWUMP!',
  'A tummy?',
  'Plum tarts?',
  'Hungry, Rumbly?',
  'Munch. Ahh.',
  '“You scare ME!”',
  'Hold still!',
  'Left, Rumbly!',
  'Honk! Honk!',
  'Just his tummy!',
  'Hello, friend!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Pennella the fox runs up to {name}. She’s so scared! “A LION lives in the clock tower now!” she says.',
  'RUMBLE! What was that? FWUMP! Pennella opens her umbrella very fast, and she hides behind it. She does that when she’s scared.',
  '“Did you hear him ROAR?” she asks. “I don’t think it was a roar,” says {name}. “It sounded like a tummy.”',
  'The next day, she looks out from behind her umbrella. “Why are you here, lion?” “I’m Rumbly,” he says. “I bake pies and plum tarts.” “Oh,” she says.',
  'RUMBLE! There it is again! She hides. “Rumbly, did you eat today?” asks {name}. “Oh no, I forgot!” he says. It WAS his tummy!',
  'Rumbly eats. Now the sound stops. Pennella looks out. “Why are your teeth so big?” “They’re for crunchy pies,” he says.',
  '“Can I tell you something?” says Rumbly. “I was scared of YOU! Your umbrella goes FWUMP!” Pennella looks at it. “Oh! I didn’t know.”',
  'The next day, she’s not scared. She walks right in. “You have flour in your hair,” she says. “Hold still!” She combs it out for him.',
  'Now she rides on his head! “Go left! Go faster!” she says. “Is she always so bossy?” asks Rumbly. “Only with friends,” says {name}.',
  'They go to a fair. Some geese see the lion, and they honk at him. “Go away!” Pennella jumps in front of him. “Stop it! He’s my friend!”',
  'RUMBLE! The geese are scared. But Pennella doesn’t open her umbrella now. She laughs. “It’s just his tummy! He needs a pie.”',
  '“When you say hello to something scary,” says Pennella, “it’s not so scary anymore.” Then it starts to rain. So they share her umbrella!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Pennella the fox runs up, tail fluffed like a bottlebrush. “{name}! A LION has moved into the old clock tower!” “A big one?”',
  'On Cobblenut Lane, there he is. RUMBLE! FWUMP! Pennella’s spotty umbrella pops open. “Eep!” She dives into a hedge. She does that whenever she’s scared.',
  'From the hedge: “Did you hear him ROAR?” {name} frowns. “It came from lower down. Like a tummy.” “Tummies don’t thunder!”',
  'Next day, Pennella peeks through a hole in her umbrella. “Lion. Why are you here?” “I’m Rumbly. I bake plum tarts.” “…Oh.”',
  'RUMBLE! Pennella hides behind a bin. But {name} spots a full tray and an empty plate. “Rumbly, did you eat breakfast?” “I forgot!” So that was the rumble! It was his empty tummy.',
  'Rumbly munches. The rumbling stops. Pennella peeks out. “Big teeth?” “For crusts.” “Big claws?” “For pinching pastry edges. Neatly.”',
  'Rumbly whispers, “Can I tell you something? I was scared of YOU. Every time, something went FWUMP!” Pennella looks at her umbrella. “Oh.” She never knew that she was scary too.',
  'Day four: Pennella marches into the bakery. “Your mane is full of flour. Hold still.” She combs it into a twirl. “Steady on!”',
  'Day five: Pennella rides on Rumbly’s head. “Left! Faster! Duck!” Rumbly sighs. “{name}, is Pennella always this bossy?” “Only with friends.”',
  'At the Thursday Fair, the goose sisters honk and flap at Rumbly. Pennella stands in front of him. “Shoo yourselves! He bakes!”',
  'RUMBLE! The geese gasp. Pennella does not pop her umbrella. She snorts. “That’s just his tummy saying hello.” {name} hands Rumbly a tart.',
  '“{name},” says Pennella, “scary things get smaller when you say hello.” Rain begins. Rumbly holds her umbrella. It covers only his nose. But they share it anyway.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Pennella Fidgetbrush the fox skids up, tail fluffed like a bottlebrush, spotty yellow umbrella clutched tight. “{name}! A LION has moved into the old clock tower!” “A big one?” “ENORMOUS.”',
  'On Cobblenut Lane, there he is, in a strawberry apron. RUMMMBLE! FWUMP! Pennella’s umbrella pops open, the way it always does when she jumps. “Eep!” She dives into a hedge.',
  'From inside the hedge: “Did you hear him ROAR?” {name} thinks. “It came from lower down. Sort of middle-ish. Like a tummy.” “Tummies do NOT sound like thunder!”',
  'The next day, Pennella peeks through a hole in her umbrella. “Lion. State your business.” “I’m Rumblesworth. Rumbly. I bake plum tarts.” “For who?” “The whole street.” “…Oh.”',
  'RUMMMBLE! FWUMP! Pennella whizzes behind a bin. But {name} notices something. The tray is piled high with tarts, and the baker’s plate is empty. “Rumbly, did you eat breakfast?” “I forgot. Again.”',
  'Rumbly munches. The rumbling stops. Pennella peeks over her umbrella. “Why are your teeth so big?” “For crusts.” “And your claws?” “For pinching pastry edges. Very neatly.”',
  'Rumbly leans down and whispers, “Can I tell you something? I was scared of YOU. Every time, something goes FWUMP and a spotty yellow thing jumps at me.” Pennella looks at her umbrella. “Oh.”',
  'Day four. Pennella strolls right into the bakery. “Your mane is full of flour. And jam. Hold still.” She combs it into a twirl on top. “Steady on,” says Rumbly, peering into a spoon.',
  'Day five. Pennella rides on Rumbly’s head like a ship’s captain. “Left! Faster! Mind the lamppost!” Rumbly sighs. “{name}, is Pennella always this bossy?” “Only with friends,” says {name}.',
  'At the Thursday Fair, the goose sisters honk and flap. “A LION! Run!” Pennella hops down in front of Rumbly. “First I hid in a hedge. Then behind a bin. Now look. He bakes!”',
  'RUMMMBLE! The geese gasp. Pennella does not pop her umbrella. She snorts with laughter. “That’s just his tummy saying hello.” {name} passes Rumbly a tart, and the geese try one too.',
  '“{name},” says Pennella, “I’ve learned something. Scary things get smaller when you say hello.” Then it starts to rain. Rumbly holds her umbrella up for everyone. It covers only his nose.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Pennella Fidgetbrush the fox skids round the corner, tail fluffed like a bottlebrush, spotty yellow umbrella clutched tight. “{name}! A LION has moved into the old clock tower!” “A big one?” “ENORMOUS. With a mane!”',
  'On Cobblenut Lane, there he is: huge, floury, in a frilly strawberry apron. RUMMMBLE! FWUMP! Pennella’s umbrella pops open, the way it always does when she jumps. “Eep!” She dives headfirst into a hedge.',
  'From deep inside the hedge: “Did you hear him ROAR?” {name} thinks hard. “It came from lower down. Sort of middle-ish. Like a tummy.” “Tummies do NOT sound like thunder!” “Mine does at lunchtime.”',
  'The next day, Pennella peeks through a little hole in her umbrella. “Lion. State your business.” “I’m Rumblesworth. Rumbly, really. I bake plum tarts.” “Plum tarts? For who?” “For the whole street.” “…Oh.”',
  'RUMMMBLE! FWUMP! Pennella whizzes behind a bin. But {name} notices something. The tray is piled high with tarts, and the baker’s own plate is empty. “Rumbly, did you eat breakfast?” “I forgot. Again. I always do.”',
  'Rumbly munches. The rumbling stops at once. Pennella peeks over her umbrella. “Why are your teeth so big?” “For crusts.” “And your claws?” “For pinching pastry edges. Very neatly. Look.” They are very neat.',
  'Rumbly leans down and whispers, “Can I tell you something? I was scared of YOU. Every single time, something goes FWUMP and a spotty yellow thing leaps at me.” Pennella looks at her umbrella. “Oh. Sorry.”',
  'Day four. Pennella strolls right into the bakery without knocking. “Your mane is full of flour. And jam. And a spoon. Hold still.” She combs it into a twirl on top. “Steady on,” says Rumbly, peering into a spoon.',
  'Day five. Pennella rides on Rumbly’s head like a ship’s captain. “Left! Faster! Mind the lamppost! Mind the OTHER lamppost!” Rumbly sighs. “{name}, is Pennella always this bossy?” “Only with friends,” says {name}.',
  'At the Thursday Fair, the goose sisters honk and flap. “A LION! Run for your lives!” Pennella hops down in front of Rumbly. “First I hid in a hedge. Then behind a bin. Now look at me. He BAKES!”',
  'RUMMMBLE! The geese gasp. Pennella does not pop her umbrella. She snorts with laughter. “That’s just his tummy saying hello.” {name} passes Rumbly a tart, and the goose sisters each nibble one too.',
  '“{name},” says Pennella, “I’ve learned something. Scary things get smaller when you say hello.” Then it starts to rain. Rumbly kindly holds her umbrella up for everyone. It covers only the end of his nose.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Pennella Fidgetbrush the fox skids round the corner of Cobblenut Lane, tail fluffed like a bottlebrush, spotty yellow umbrella clutched tight. “{name}! A LION has moved into the old clock tower!” “A big one?” “ENORMOUS. With a mane! And PAWS!”',
  'And there he is, outside the clock tower: huge, floury, in a frilly strawberry apron, holding a tray. RUMMMBLE! FWUMP! Pennella’s umbrella pops open, the way it always does when she jumps. “Eep!” She dives headfirst into a hedge.',
  'From deep inside the hedge: “Did you hear that ROAR, {name}?” {name} thinks hard. “It came from lower down. Sort of middle-ish. Like a tummy.” “Tummies do NOT sound like thunder!” “Mine does, just before lunch.”',
  'The next day, Pennella peeks through a little hole in her umbrella, which she has made specially. “Lion. State your business.” “I’m Rumblesworth. Rumbly, really. I bake plum tarts.” “Plum tarts? For who?” “For the whole street.” “…Oh.”',
  'RUMMMBLE! FWUMP! Pennella whizzes behind a bin. But {name} notices something important. The tray is piled high with warm tarts, and the baker’s own plate is completely empty. “Rumbly, did you eat breakfast?” “I forgot. Again. I always do.”',
  'Rumbly munches. The rumbling stops at once, like a storm switched off. Pennella peeks over her umbrella. “Why are your teeth so big?” “For crusts.” “And your claws?” “For pinching pastry edges. Very neatly. Look.” They are extremely neat.',
  'Rumbly leans down and whispers, “Can I tell you something? I was scared of YOU. Every single time we meet, something goes FWUMP and a spotty yellow thing leaps at me.” Pennella looks slowly at her umbrella. “Oh. Sorry about that.”',
  'Day four. Pennella strolls right into the bakery without even knocking. “Your mane is full of flour. And jam. And, somehow, a spoon. Hold still.” She combs it into a magnificent twirl on top. “Steady on,” says Rumbly, peering at himself in a spoon.',
  'Day five. Pennella rides on Rumbly’s head like the captain of a very furry ship. “Left! Faster! Mind the lamppost! Mind the OTHER lamppost!” Rumbly sighs a floury sigh. “{name}, is Pennella always this bossy?” “Only with friends,” says {name}.',
  'At the Thursday Fair, the goose sisters honk and flap and knock over a hat stall. “A LION! Run for your lives!” Pennella hops down in front of Rumbly. “First I hid in a hedge. Then behind a bin. Now look at me. He BAKES!”',
  'RUMMMBLE! The geese gasp and clutch each other. Pennella does not pop her umbrella, not even a little. She snorts with laughter. “That’s just his tummy saying hello.” {name} passes Rumbly a tart, and the goose sisters each nibble one too.',
  '“{name},” says Pennella, “I’ve learned something. Scary things get smaller when you say hello.” Then it starts to rain. Rumbly kindly holds her umbrella up, high above everyone. It is so small that it covers only the end of his nose.',
];

export default {
  id: 'pennella-fidgetbrush-pops-her-umbrella',
  title: 'Pennella Fidgetbrush Pops Her Umbrella (FWUMP!)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart'],
  source: { tale: 'The Fox and the Lion', origin: "Aesop's Fables (Townsend no. 207)" },
  blurb:
    'Pennella the jumpy fox has an umbrella that pops open every time she gets a fright, and the new lion in the clock tower gives her LOTS of frights. Then {name} works out where the thunder is really coming from, and it turns out the lion is scared of the umbrella.',
  lesson:
    'Someone who seems scary at first is often lovely once you say hello and get to know them.',
  artStyle:
    'Chunky crayon and gouache on warm cream paper, with soft grainy texture and lots of white space so the dialogue breathes; a cosy hill town with crooked cobbles, a tall old clock tower turned bakery with a striped awning and steam curling from its windows, and two small lemon-colored moons always hanging in the afternoon sky. Palette of butter yellow, plum purple, flour white, brick red and leafy green. Pennella Fidgetbrush is a small, skinny red fox with a white chest, enormous ears that swivel, and a tail that puffs up like a bottlebrush whenever she is nervous; she always carries a short yellow umbrella with white spots that bursts open by itself with motion lines (FWUMP) when she jumps. Rumblesworth “Rumbly” Rumblebelly is a huge, round, gentle lion with a soft golden mane always dusted with flour (and sometimes a stray spoon in it), sleepy kind eyes, and a frilly pink apron printed with strawberries; his tummy rumbles are drawn as little grey thundercloud squiggles coming from his middle, never from his mouth. The goose sisters are three white geese in matching blue headscarves. The child carries a basket for tarts. The pictures always show the joke: the “roar” clouds coming from Rumbly’s tummy, Rumbly flinching at the umbrella too.',
  scenes: [
    'Cobblenut Lane: Pennella the fox, tail puffed like a bottlebrush, grabbing the child’s sleeve and pointing at the tall clock tower; a lion’s floury paw print on the doorstep.',
    'Outside the clock tower: huge Rumbly in a strawberry apron with a tray of tarts, grey thunder squiggles coming from his tummy; Pennella’s spotty umbrella bursting open, her legs sticking out of a hedge.',
    'Inside the hedge: Pennella’s wide eyes among the leaves, the child crouching beside her, pointing at Rumbly’s middle.',
    'Next day: Pennella behind her umbrella with a tiny peephole cut in it, one eye showing; Rumbly bending politely to talk to it.',
    'Pennella’s tail sticking out from behind a bin; the child looking from Rumbly’s piled-high tray to his empty plate with a single crumb.',
    'Rumbly happily munching on the bakery step, the thundercloud squiggles gone; Pennella peeking over her umbrella; Rumbly showing neatly crimped pastry edges.',
    'Rumbly crouched low, whispering behind his paw; a small thought bubble of the umbrella going FWUMP at him; Pennella staring at her umbrella.',
    'Inside the warm bakery: Pennella standing on a flour sack combing Rumbly’s mane into a tall twirl, a spoon falling out of it; Rumbly checking his reflection in a spoon.',
    'Pennella riding on Rumbly’s head down the lane, pointing like a captain, Rumbly narrowly missing two lampposts; the child jogging alongside with the tart basket.',
    'The Thursday Fair with bunting and stalls: three geese in blue headscarves honking and flapping, a hat stall toppling; tiny Pennella standing in front of huge Rumbly with her arms wide.',
    'Rumbly’s tummy rumbling again; the geese gasping; Pennella laughing with her umbrella closed; the child handing out plum tarts and the geese nibbling.',
    'Rain falling over the fair under two lemon moons: Rumbly holding the little spotty umbrella high, covering only the tip of his nose, while Pennella and the child grin up at him.',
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
      ask: 'Rumbly’s tummy is thundering! What should {name} give him: a warm plum tart or a crunchy apple?',
      options: [
        {
          icon: '🥧',
          label: 'A warm plum tart',
          line: '{name} hands Rumbly a warm plum tart, right off the top of the pile.',
        },
        {
          icon: '🍎',
          label: 'A crunchy apple',
          line: '{name} hands Rumbly a big, crunchy apple from the basket.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Captain Pennella needs a direction. Which way should {name} shout: to the duck pond or to the fair?',
      options: [
        {
          icon: '🦆',
          label: 'The duck pond',
          line: '“Duck pond!” shouts {name}. Rumbly splashes through it, and keeps going all the way to the fair.',
        },
        {
          icon: '🎪',
          label: 'The fair',
          line: '“To the fair!” shouts {name}, and Rumbly trots off with Pennella on top.',
        },
      ],
    },
  ],
} satisfies StarterStory;
