import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A LION, {name}!',
  'Rumble! FWUMP!',
  'A tummy?',
  'Plum tarts?',
  'Hungry, Monty?',
  'Munch. Ahh.',
  '“You scare ME!”',
  'Hold still!',
  'Left, Monty!',
  'Honk! Honk!',
  'Just his tummy!',
  'Hello, friend!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“{name}! A LION lives in the clock tower!” says Fennella the fox.',
  'RUMBLE! FWUMP! Fennella pops her umbrella and hides behind it.',
  '“Did it roar?” “I think it was a tummy,” says {name}.',
  '“Who are you, lion?” “I’m Monty. I bake plum tarts.”',
  'RUMBLE! “Monty, did you eat breakfast?” asks {name}. “I forgot!”',
  'Monty munches. “Big teeth?” asks Fennella. “For crusts,” says Monty.',
  '“I was scared of YOU,” says Monty. “And your umbrella.”',
  'Fennella fixes his floury mane. “Hold still!” “Steady on,” says Monty.',
  'Now Fennella rides on his head. “Left, Monty! Left!”',
  'The geese honk at Monty. Fennella shouts, “He’s my friend!”',
  'RUMBLE! The geese gasp. Fennella laughs. “It’s just his tummy.”',
  '“Scary things get smaller when you say hello,” says Fennella.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fennella the fox runs up, tail fluffed like a bottlebrush. “{name}! A LION has moved into the old clock tower!” “A big one?”',
  'On Cobblenut Lane, there he is. RUMBLE! FWUMP! Fennella’s spotty umbrella pops open. “Eep!” She dives into a hedge.',
  'From the hedge: “Did you hear him ROAR?” {name} frowns. “It came from lower down. Like a tummy.” “Tummies don’t thunder!”',
  'Next day, Fennella peeks through a hole in her umbrella. “Lion. Why are you here?” “I’m Monty. I bake plum tarts.” “…Oh.”',
  'RUMBLE! Fennella hides behind a bin. But {name} spots a full tray and an empty plate. “Monty, did you eat breakfast?” “I forgot!”',
  'Monty munches. The rumbling stops. Fennella peeks out. “Big teeth?” “For crusts.” “Big claws?” “For pinching pastry edges. Neatly.”',
  'Monty whispers, “Can I tell you something? I was scared of YOU. Every time, something went FWUMP!” Fennella looks at her umbrella. “Oh.”',
  'Day four: Fennella marches into the bakery. “Your mane is full of flour. Hold still.” She combs it into a twirl. “Steady on!”',
  'Day five: Fennella rides on Monty’s head. “Left! Faster! Duck!” Monty sighs. “{name}, is Fennella always this bossy?” “Only with friends.”',
  'At the Thursday Fair, the goose sisters honk and flap at Monty. Fennella stands in front of him. “Shoo yourselves! He bakes!”',
  'RUMBLE! The geese gasp. Fennella does not pop her umbrella. She snorts. “That’s just his tummy saying hello.” {name} hands Monty a tart.',
  '“{name},” says Fennella, “scary things get smaller when you say hello.” Rain begins. Monty holds her umbrella. It covers only his nose.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Fennella Fidgetbrush the fox skids up, tail fluffed like a bottlebrush, spotty yellow umbrella clutched tight. “{name}! A LION has moved into the old clock tower!” “A big one?” “ENORMOUS.”',
  'On Cobblenut Lane, there he is, in a strawberry apron. RUMMMBLE! FWUMP! Fennella’s umbrella pops open, the way it always does when she jumps. “Eep!” She dives into a hedge.',
  'From inside the hedge: “Did you hear him ROAR?” {name} thinks. “It came from lower down. Sort of middle-ish. Like a tummy.” “Tummies do NOT sound like thunder!”',
  'The next day, Fennella peeks through a hole in her umbrella. “Lion. State your business.” “I’m Montgomery. Monty. I bake plum tarts.” “For who?” “The whole street.” “…Oh.”',
  'RUMMMBLE! FWUMP! Fennella whizzes behind a bin. But {name} notices something. The tray is piled high with tarts, and the baker’s plate is empty. “Monty, did you eat breakfast?” “I forgot. Again.”',
  'Monty munches. The rumbling stops. Fennella peeks over her umbrella. “Why are your teeth so big?” “For crusts.” “And your claws?” “For pinching pastry edges. Very neatly.”',
  'Monty leans down and whispers, “Can I tell you something? I was scared of YOU. Every time, something goes FWUMP and a spotty yellow thing jumps at me.” Fennella looks at her umbrella. “Oh.”',
  'Day four. Fennella strolls right into the bakery. “Your mane is full of flour. And jam. Hold still.” She combs it into a twirl on top. “Steady on,” says Monty, peering into a spoon.',
  'Day five. Fennella rides on Monty’s head like a ship’s captain. “Left! Faster! Mind the lamppost!” Monty sighs. “{name}, is Fennella always this bossy?” “Only with friends,” says {name}.',
  'At the Thursday Fair, the goose sisters honk and flap. “A LION! Run!” Fennella hops down in front of Monty. “First I hid in a hedge. Then behind a bin. Now look. He bakes!”',
  'RUMMMBLE! The geese gasp. Fennella does not pop her umbrella. She snorts with laughter. “That’s just his tummy saying hello.” {name} passes Monty a tart, and the geese try one too.',
  '“{name},” says Fennella, “I’ve learned something. Scary things get smaller when you say hello.” Then it starts to rain. Monty holds her umbrella up for everyone. It covers only his nose.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Fennella Fidgetbrush the fox skids round the corner, tail fluffed like a bottlebrush, spotty yellow umbrella clutched tight. “{name}! A LION has moved into the old clock tower!” “A big one?” “ENORMOUS. With a mane!”',
  'On Cobblenut Lane, there he is: huge, floury, in a frilly strawberry apron. RUMMMBLE! FWUMP! Fennella’s umbrella pops open, the way it always does when she jumps. “Eep!” She dives headfirst into a hedge.',
  'From deep inside the hedge: “Did you hear him ROAR?” {name} thinks hard. “It came from lower down. Sort of middle-ish. Like a tummy.” “Tummies do NOT sound like thunder!” “Mine does at lunchtime.”',
  'The next day, Fennella peeks through a little hole in her umbrella. “Lion. State your business.” “I’m Montgomery. Monty, really. I bake plum tarts.” “Plum tarts? For who?” “For the whole street.” “…Oh.”',
  'RUMMMBLE! FWUMP! Fennella whizzes behind a bin. But {name} notices something. The tray is piled high with tarts, and the baker’s own plate is empty. “Monty, did you eat breakfast?” “I forgot. Again. I always do.”',
  'Monty munches. The rumbling stops at once. Fennella peeks over her umbrella. “Why are your teeth so big?” “For crusts.” “And your claws?” “For pinching pastry edges. Very neatly. Look.” They are very neat.',
  'Monty leans down and whispers, “Can I tell you something? I was scared of YOU. Every single time, something goes FWUMP and a spotty yellow thing leaps at me.” Fennella looks at her umbrella. “Oh. Sorry.”',
  'Day four. Fennella strolls right into the bakery without knocking. “Your mane is full of flour. And jam. And a spoon. Hold still.” She combs it into a twirl on top. “Steady on,” says Monty, peering into a spoon.',
  'Day five. Fennella rides on Monty’s head like a ship’s captain. “Left! Faster! Mind the lamppost! Mind the OTHER lamppost!” Monty sighs. “{name}, is Fennella always this bossy?” “Only with friends,” says {name}.',
  'At the Thursday Fair, the goose sisters honk and flap. “A LION! Run for your lives!” Fennella hops down in front of Monty. “First I hid in a hedge. Then behind a bin. Now look at me. He BAKES!”',
  'RUMMMBLE! The geese gasp. Fennella does not pop her umbrella. She snorts with laughter. “That’s just his tummy saying hello.” {name} passes Monty a tart, and the goose sisters each nibble one too.',
  '“{name},” says Fennella, “I’ve learned something. Scary things get smaller when you say hello.” Then it starts to rain. Monty kindly holds her umbrella up for everyone. It covers only the end of his nose.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Fennella Fidgetbrush the fox skids round the corner of Cobblenut Lane, tail fluffed like a bottlebrush, spotty yellow umbrella clutched tight. “{name}! A LION has moved into the old clock tower!” “A big one?” “ENORMOUS. With a mane! And PAWS!”',
  'And there he is, outside the clock tower: huge, floury, in a frilly strawberry apron, holding a tray. RUMMMBLE! FWUMP! Fennella’s umbrella pops open, the way it always does when she jumps. “Eep!” She dives headfirst into a hedge.',
  'From deep inside the hedge: “Did you hear that ROAR, {name}?” {name} thinks hard. “It came from lower down. Sort of middle-ish. Like a tummy.” “Tummies do NOT sound like thunder!” “Mine does, just before lunch.”',
  'The next day, Fennella peeks through a little hole in her umbrella, which she has made specially. “Lion. State your business.” “I’m Montgomery. Monty, really. I bake plum tarts.” “Plum tarts? For who?” “For the whole street.” “…Oh.”',
  'RUMMMBLE! FWUMP! Fennella whizzes behind a bin. But {name} notices something important. The tray is piled high with warm tarts, and the baker’s own plate is completely empty. “Monty, did you eat breakfast?” “I forgot. Again. I always do.”',
  'Monty munches. The rumbling stops at once, like a storm switched off. Fennella peeks over her umbrella. “Why are your teeth so big?” “For crusts.” “And your claws?” “For pinching pastry edges. Very neatly. Look.” They are extremely neat.',
  'Monty leans down and whispers, “Can I tell you something? I was scared of YOU. Every single time we meet, something goes FWUMP and a spotty yellow thing leaps at me.” Fennella looks slowly at her umbrella. “Oh. Sorry about that.”',
  'Day four. Fennella strolls right into the bakery without even knocking. “Your mane is full of flour. And jam. And, somehow, a spoon. Hold still.” She combs it into a magnificent twirl on top. “Steady on,” says Monty, peering at himself in a spoon.',
  'Day five. Fennella rides on Monty’s head like the captain of a very furry ship. “Left! Faster! Mind the lamppost! Mind the OTHER lamppost!” Monty sighs a floury sigh. “{name}, is Fennella always this bossy?” “Only with friends,” says {name}.',
  'At the Thursday Fair, the goose sisters honk and flap and knock over a hat stall. “A LION! Run for your lives!” Fennella hops down in front of Monty. “First I hid in a hedge. Then behind a bin. Now look at me. He BAKES!”',
  'RUMMMBLE! The geese gasp and clutch each other. Fennella does not pop her umbrella, not even a little. She snorts with laughter. “That’s just his tummy saying hello.” {name} passes Monty a tart, and the goose sisters each nibble one too.',
  '“{name},” says Fennella, “I’ve learned something. Scary things get smaller when you say hello.” Then it starts to rain. Monty kindly holds her umbrella up, high above everyone. It is so small that it covers only the end of his nose.',
];

export default {
  id: 'fennella-fidgetbrush-pops-her-umbrella',
  title: 'Fennella Fidgetbrush Pops Her Umbrella (FWUMP!)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart'],
  source: { tale: 'The Fox and the Lion', origin: "Aesop's Fables (Townsend no. 207)" },
  blurb:
    'Fennella the jumpy fox has an umbrella that pops open every time she gets a fright, and the new lion in the clock tower gives her LOTS of frights. Then {name} works out where the thunder is really coming from, and it turns out the lion is scared of the umbrella.',
  lesson:
    'Someone who seems scary at first is often lovely once you say hello and get to know them.',
  artStyle:
    'Chunky crayon and gouache on warm cream paper, with soft grainy texture and lots of white space so the dialogue breathes; a cosy hill town with crooked cobbles, a tall old clock tower turned bakery with a striped awning and steam curling from its windows, and two small lemon-colored moons always hanging in the afternoon sky. Palette of butter yellow, plum purple, flour white, brick red and leafy green. Fennella Fidgetbrush is a small, skinny red fox with a white chest, enormous ears that swivel, and a tail that puffs up like a bottlebrush whenever she is nervous; she always carries a short yellow umbrella with white spots that bursts open by itself with motion lines (FWUMP) when she jumps. Montgomery “Monty” Rumblebelly is a huge, round, gentle lion with a soft golden mane always dusted with flour (and sometimes a stray spoon in it), sleepy kind eyes, and a frilly pink apron printed with strawberries; his tummy rumbles are drawn as little grey thundercloud squiggles coming from his middle, never from his mouth. The goose sisters are three white geese in matching blue headscarves. The child carries a basket for tarts. The pictures always show the joke: the “roar” clouds coming from Monty’s tummy, Monty flinching at the umbrella too.',
  scenes: [
    'Cobblenut Lane: Fennella the fox, tail puffed like a bottlebrush, grabbing the child’s sleeve and pointing at the tall clock tower; a lion’s floury paw print on the doorstep.',
    'Outside the clock tower: huge Monty in a strawberry apron with a tray of tarts, grey thunder squiggles coming from his tummy; Fennella’s spotty umbrella bursting open, her legs sticking out of a hedge.',
    'Inside the hedge: Fennella’s wide eyes among the leaves, the child crouching beside her, pointing at Monty’s middle.',
    'Next day: Fennella behind her umbrella with a tiny peephole cut in it, one eye showing; Monty bending politely to talk to it.',
    'Fennella’s tail sticking out from behind a bin; the child looking from Monty’s piled-high tray to his empty plate with a single crumb.',
    'Monty happily munching on the bakery step, the thundercloud squiggles gone; Fennella peeking over her umbrella; Monty showing neatly crimped pastry edges.',
    'Monty crouched low, whispering behind his paw; a small thought bubble of the umbrella going FWUMP at him; Fennella staring at her umbrella.',
    'Inside the warm bakery: Fennella standing on a flour sack combing Monty’s mane into a tall twirl, a spoon falling out of it; Monty checking his reflection in a spoon.',
    'Fennella riding on Monty’s head down the lane, pointing like a captain, Monty narrowly missing two lampposts; the child jogging alongside with the tart basket.',
    'The Thursday Fair with bunting and stalls: three geese in blue headscarves honking and flapping, a hat stall toppling; tiny Fennella standing in front of huge Monty with her arms wide.',
    'Monty’s tummy rumbling again; the geese gasping; Fennella laughing with her umbrella closed; the child handing out plum tarts and the geese nibbling.',
    'Rain falling over the fair under two lemon moons: Monty holding the little spotty umbrella high, covering only the tip of his nose, while Fennella and the child grin up at him.',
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
      ask: 'Monty’s tummy is thundering! What should {name} give him: a warm plum tart or a crunchy apple?',
      options: [
        {
          icon: '🥧',
          label: 'A warm plum tart',
          line: '{name} hands Monty a warm plum tart, right off the top of the pile.',
        },
        {
          icon: '🍎',
          label: 'A crunchy apple',
          line: '{name} hands Monty a big, crunchy apple from the basket.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Captain Fennella needs a direction. Which way should {name} shout: to the duck pond or to the fair?',
      options: [
        {
          icon: '🦆',
          label: 'The duck pond',
          line: '“Duck pond!” shouts {name}. Monty splashes through it, and keeps going all the way to the fair.',
        },
        {
          icon: '🎪',
          label: 'The fair',
          line: '“To the fair!” shouts {name}, and Monty trots off with Fennella on top.',
        },
      ],
    },
  ],
} satisfies StarterStory;
