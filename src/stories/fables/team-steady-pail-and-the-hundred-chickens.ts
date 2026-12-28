import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Roll call! {name}, Lookout!',
  'Milk to the fair! Go!',
  'Slosh! Lid, please!',
  'Rope! Uh-oh, ducklings!',
  'Ducklings stuck! Pull!',
  'A balloon! Wave like THIS!',
  'SPLOSH! Oh no!',
  'Team hug!',
  'One cup left, {name}!',
  'One egg. Thank you!',
  'Don’t count yet.',
  'Crack! Quack?!',
  'Steady hooves! Go team!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Team Steady Pail! Delphine the goat is the boss. Prickett the hedgehog has a wagon of tools. And {name} looks out for trouble!',
  'They have to take a pail of milk to the fair. “I’ll sell it,” says Delphine. “Then I’ll buy some eggs!”',
  'Slosh! The milk wobbles. “Put the lid on!” says {name}. “Later,” says Delphine. “I’ll get a hundred chickens from those eggs!”',
  'They come to a shaky bridge. Prickett ties a rope. Quack, quack! Some little ducklings are stuck in the mud!',
  'They pull the ducklings out. But Delphine doesn’t look. She’s still thinking. “Then I’ll sell the chickens, and I’ll buy a pony!”',
  '“Then I’ll get a big balloon!” she says. “I’ll ride in it, and I’ll wave like THIS!” She shakes her head up and down.',
  'SPLOSH! The pail tips over! The milk goes all over the ground. Now it’s all gone. “Oh,” she says.',
  '“My chickens! My pony!” says Delphine. “You never had them,” says Prickett. Now they have to cheer her up!',
  '{name} looks in the pail. There’s still one cup of milk in it! This time, they put the lid on.',
  'Now they’re at the fair. A hen gives them one egg for the milk.',
  'Delphine carries the egg home. She watches where she walks! “I won’t think about chickens until it hatches,” she says.',
  'Crack! The egg opens. Out pops… a baby duck! “Quack!” It’s not a chicken at all!',
  'They name the little duck Paddlet. Now Paddlet is on the team too! Hooray for Team Steady Pail!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Team Steady Pail, roll call! Captain Delphine, the goat with the pail. Prickett, the hedgehog with the gadget wagon. And {name}, Lookout!',
  'Mission: carry fresh moon-milk to the fair by the noon bell. “And with the money,” says Delphine, “I’ll buy eggs!”',
  'Slosh! {name} spots the milk wobbling. “Use the spare lid!” “Later,” says Delphine. “The eggs will hatch a hundred chickens!”',
  'A wobbly plank over Fizzle Creek! Prickett ties a rope. Steady hooves, steady feet! Then: quack, quack! Ducklings stuck in the gloop!',
  'The team pulls the ducklings out. “No job too small!” Delphine doesn’t notice. “Then I’ll buy a pony!”',
  '“Then a hot-air balloon with my name on it! I’ll float over the fair and wave like THIS!” Delphine tosses her head.',
  'SPLOSH! Moon-milk on Prickett’s prickles. Moon-milk on the daisies. Moon-milk on the path. The pail is empty. “Oh.”',
  '“My chickens! My pony! My balloon!” Prickett says, “Technically, Captain, you never had them.” New mission: cheer up the Captain!',
  '{name} peeks into the pail. At the very bottom, one cupful of moon-milk is left! This time, the lid goes on.',
  'At Gooseberry Square, Mrs Clucksworth the hen swaps the cupful for one egg. “What will it hatch into?” “No idea!”',
  'Delphine walks home slowly, eyes on the egg. “How many chickens?” asks Prickett. “I’m not counting a single chick until it hatches.”',
  'Crack, crack! Out pops… a fluffy yellow duckling. “Quack!” Everyone laughs. “See? You can’t even count what it is!”',
  'Team Steady Pail, roll call! Captain Delphine, Prickett, {name}, and Paddlet the duckling, Junior Lookout! Steady hooves, steady feet!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Team Steady Pail, roll call! Captain Delphine Muddlehoof, a goat with one bent horn and the milk pail on her head. Prickett Bristlewick, a hedgehog with a squeaky gadget wagon. And {name}, Lookout, with a spyglass!',
  'Today’s mission: carry fresh moon-milk from Butterbean Farm to the fair by the noon bell. “Steady hooves, steady feet, milk for Market Street!” “And with the money,” says Delphine, “I’ll buy eggs!”',
  'Slosh, slosh! Through the spyglass, {name} spots the milk wobbling. “Captain! Use the spare lid!” “Later,” says Delphine. “I’m planning. The eggs will hatch into a hundred chickens!”',
  'A wobbly plank over Fizzle Creek! Prickett ties a rope from the wagon, and the team crosses one by one. Steady hooves, steady feet! Delphine dreams on: “A thousand eggs!” Then: quack! Ducklings stuck in the gloop!',
  'The team pulls every duckling out of the gloop. “No job too small!” Their mother quacks a big thank-you. Delphine doesn’t even notice. “Then I’ll sell the eggs and buy a pony!”',
  '“Then a hot-air balloon with my name on it! I’ll float over the fair, and everyone will wave, and I’ll wave back like THIS!” Delphine swoops a hoof and tosses her head.',
  'SPLOSH! Moon-milk on Prickett’s prickles. Moon-milk on the daisies. Moon-milk all down the path, and a very happy cat lapping it up. The pail is empty. “Oh,” says Delphine.',
  '“My chickens! My pony! My balloon!” Delphine sniffs. “Technically, Captain,” says Prickett gently, “you never had them.” New mission: cheer up the Captain! Team hug! No job too small!',
  'Then {name} peeks into the pail with the spyglass. At the very bottom, one cupful of moon-milk is left, shining. This time, the spare lid goes on. Click.',
  'At Gooseberry Square, Mrs Clucksworth the hen swaps the cupful for one smooth egg. “What will it hatch into?” asks Prickett. “Haven’t the foggiest,” says Mrs Clucksworth. “I found it.”',
  'Delphine walks home slowly, eyes on the egg, not one daydream. “So how many chickens will it make?” asks Prickett. “I am not counting a single chick,” says Delphine, “until it hatches.”',
  'Crack, crack, CRACK! Out pops… a fluffy yellow duckling. “Quack!” Everyone bursts out laughing. “See?” says Delphine. “You can’t even count what it is until it hatches!”',
  'Team Steady Pail, roll call! Captain Delphine, carrier of the pail, lid on. Prickett, gadgets. {name}, Lookout. And Paddlet the duckling, Junior Lookout, in an eggshell helmet! Steady hooves, steady feet!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Team Steady Pail, roll call! Captain Delphine Muddlehoof, a goat with one bent horn, a polka-dot headscarf and the milk pail balanced on her head. Prickett Bristlewick, a hedgehog with a squeaky gadget wagon. And {name}, Lookout, with a brass spyglass!',
  'Today’s mission: carry fresh moon-milk from Butterbean Farm to the fair in Gooseberry Square by the noon bell. “Steady hooves, steady feet, milk for Market Street!” “And with the money,” says Delphine dreamily, “I’ll buy eggs!”',
  'Slosh, slosh! Through the spyglass, {name} spots the milk wobbling near the rim. “Captain! Use the spare lid!” “Later,” says Delphine. “I’m busy planning. The eggs will hatch into a hundred chickens! Maybe a hundred and one!”',
  'Alert! A wobbly plank over Fizzle Creek! Prickett ties a rope from the wagon, and the team crosses one by one. Steady hooves, steady feet! Delphine, wobbling, dreams on: “A thousand eggs!” Then: quack, quack! Alert! Ducklings stuck in the gloop!',
  'The team pulls every last duckling out of the gloop. “No job too small!” Their mother quacks a big thank-you. Delphine doesn’t even notice. She’s busy planning. “Then I’ll sell the eggs and buy a pony!”',
  '“And then a hot-air balloon with my name on it in gold! I’ll float over the fair, and everyone will wave, and I’ll wave back like THIS!” Delphine swoops a hoof and gives her head a grand toss.',
  'SPLOSH! Moon-milk on Prickett’s prickles. Moon-milk on the daisies. Moon-milk all down the path, and one very happy cat lapping it up. The pail rolls over, empty. “Oh,” says Delphine, in a very small voice.',
  '“My chickens! My pony! My balloon!” Delphine sniffs. “Technically, Captain,” says Prickett gently, “you never had any of them.” New mission: cheer up the Captain! Team hug! Squeeze! No job too small!',
  'Then {name} peeks into the pail with the spyglass and spots something. At the very bottom, tucked in a dent, one cupful of moon-milk is left, shining. This time, the spare lid goes straight on. Click.',
  'At Gooseberry Square, Mrs Clucksworth the hen, in tiny spectacles, swaps the cupful for one smooth egg. “What will it hatch into?” asks Prickett. “Haven’t the foggiest,” says Mrs Clucksworth. “I found it in a hat.”',
  'Delphine walks home slowly, eyes on the egg, not one single daydream. “So how many chickens will it make?” asks Prickett. “I am not counting a single chick,” says Delphine firmly, “until it hatches.”',
  'Crack, crack, CRACK! Out pops… a fluffy yellow duckling. “Quack!” Everyone bursts out laughing, Delphine loudest of all. “See?” she says. “You can’t even count what kind it is until it hatches!”',
  'Team Steady Pail, roll call! Captain Delphine, carrier of the pail, lid on tight. Prickett, gadgets. {name}, Lookout. And Paddlet the duckling, Junior Lookout, in an eggshell helmet! Steady hooves, steady feet, milk for Market Street!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Team Steady Pail, roll call! Captain Delphine Muddlehoof, a goat with one bent horn, a polka-dot headscarf and the milk pail balanced on her head. Prickett Bristlewick, a hedgehog with a squeaky red gadget wagon and a very long list. And {name}, Lookout, with a brass spyglass!',
  'Today’s mission: carry a pail of fresh moon-milk from Butterbean Farm to the fair in Gooseberry Square before the noon bell rings. “Steady hooves, steady feet, milk for Market Street!” “And with the money,” says Delphine dreamily, “I’ll buy eggs!”',
  'Slosh, slosh! Through the spyglass, {name} spots the milk wobbling right up to the rim. “Captain! Use the spare lid!” “Later,” says Delphine, waving a hoof. “I’m busy planning. The eggs will hatch into a hundred chickens! Possibly a hundred and one!”',
  'Alert! A wobbly plank over Fizzle Creek! Prickett ties a rope from the wagon to a willow, and the team crosses one careful step at a time. Steady hooves, steady feet! Delphine, wobbling in the middle, dreams on: “And the chickens will lay a thousand eggs!” Then: quack, quack! Alert! Ducklings stuck in the gloop!',
  'The team pulls every last duckling out of the gloop, and Prickett wipes their beaks with a sponge. “No job too small!” Their mother quacks an enormous thank-you. Delphine doesn’t even notice. She’s far too busy planning. “Then I’ll sell the eggs and buy a pony!”',
  '“And then a hot-air balloon with my name painted on it in gold! I’ll float over the fair, and everyone will look up and wave, and I’ll wave back like THIS!” Delphine swoops a hoof through the air and gives her head a grand, magnificent toss.',
  'SPLOSH! Moon-milk on Prickett’s prickles. Moon-milk on the daisies. Moon-milk running all down the path, where one very surprised and very happy cat starts lapping it up. The pail rolls over, empty. “Oh,” says Delphine, in a very small voice.',
  '“My chickens! My pony! My balloon!” Delphine sniffs into the headscarf. “Technically, Captain,” says Prickett gently, “you never had any of them. They were only plans.” New mission: cheer up the Captain! Team hug! Squeeze! No job too small, not even a sad goat!',
  'Then {name} peeks into the pail with the spyglass and spots something the others missed. At the very bottom, tucked in a dent, one cupful of moon-milk is left, still shining. This time, the spare lid goes straight on. Click. Prickett cheers.',
  'At Gooseberry Square, Mrs Clucksworth the hen, peering through tiny spectacles, swaps the cupful for one smooth, pale egg. “What will it hatch into?” asks Prickett. “Haven’t the foggiest,” says Mrs Clucksworth cheerfully. “I found it in a hat at the lost-and-found.”',
  'Delphine walks home slowly, both eyes on the egg, not one single daydream. “So, Captain, how many chickens will it make?” asks Prickett, pencil ready. “I am not counting a single chick,” says Delphine firmly, “until it hatches. And maybe not even then.”',
  'Crack, crack, CRACK! Out pops… a fluffy yellow duckling. “Quack!” Everyone bursts out laughing, Delphine loudest of all. “See?” she says, wiping her eyes. “You can’t even count what kind of thing it is until it hatches! I’d have planned a hundred chickens and got one duck.”',
  'Team Steady Pail, roll call! Captain Delphine, carrier of the pail, lid on tight. Prickett, gadgets and lists. {name}, Lookout. And Paddlet the duckling, Junior Lookout, in an eggshell helmet that is a bit too big! Steady hooves, steady feet, milk for Market Street!',
];

export default {
  id: 'team-steady-pail-and-the-hundred-chickens',
  title: 'Team Steady Pail and the Hundred Imaginary Chickens',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'shout-along', 'oops-to-wow'],
  source: { tale: 'The Milk-Woman and Her Pail', origin: "Aesop's Fables (Townsend no. 114)" },
  blurb:
    'Captain Delphine the goat is carrying the milk to the fair, and planning a hundred chickens, a pony and a hot-air balloon with her name on it. {name} is the Lookout, and spots the sloshing first. Nobody spots what hatches at the end.',
  lesson: 'Don’t count your chickens before they hatch: look after what is real, right now.',
  artStyle:
    'Bright, punchy cut-paper collage with crisp edges, bold shapes, speed lines and comic-style action bursts (SPLOSH!, CLICK!), like a rescue cartoon made of paper. Palette: buttercup yellow, grass green, milk white with a soft silver shimmer, polka-dot red and a clear sky blue. Butterbean Farm and the lane to Gooseberry Square sit on a small round moon, with the curve of the ground visible and a big ringed planet low in the sky. Captain Delphine Muddlehoof is a white nanny goat with one bent horn, a red polka-dot headscarf tied under her chin, a little captain’s armband, and a silver pail of pale shimmering moon-milk balanced on her head; whenever she daydreams, a fluffy thought cloud floats above her full of chickens, a pony and a gold-lettered hot-air balloon that grow bigger each page. Prickett Bristlewick is a round brown hedgehog with tiny half-moon glasses and a pencil behind his ear, pulling a squeaky red wagon full of a coiled rope, a yellow sponge, a whistle and a spare silver lid. The child wears a Lookout badge and carries a brass spyglass. Mrs Clucksworth is a plump speckled hen in tiny spectacles at a market stall. Paddlet is a fluffy yellow duckling who wears half an eggshell as a helmet.',
  scenes: [
    'A sunny farmyard on a little round moon: Delphine the goat with the pail on her head, Prickett the hedgehog with his red wagon, and the child with a spyglass and Lookout badge, all saluting in a row.',
    'The team setting off down the lane, a signpost reading GOOSEBERRY SQUARE; above Delphine a small thought cloud with a few eggs in it.',
    'The child looking through the spyglass at milk sloshing over the rim, holding up the spare lid; Delphine waving it away, thought cloud now full of chickens.',
    'The team crossing a wobbly plank over a fizzing creek, Prickett’s rope tied to a willow; Delphine wobbling in the middle, her thought cloud stuffed with eggs.',
    'The team pulling muddy ducklings out of a gloopy puddle with rope and sponge; the mother duck quacking thanks; Delphine gazing at a thought cloud with a pony.',
    'Delphine mid-twirl, one hoof swooping high, head tossed back, the thought cloud showing her in a gold-lettered hot-air balloon waving grandly.',
    'SPLOSH! A great white wave of milk flying through the air: on Prickett’s prickles, on the daisies, down the path; a delighted cat lapping; the pail rolling, empty.',
    'Delphine sitting in the daisies sniffing, the thought cloud popping like a bubble; Prickett and the child giving her a big team hug.',
    'The child peering into the empty-looking pail with the spyglass; one shining cupful at the bottom; Prickett clicking the spare lid on.',
    'The fair in Gooseberry Square with bunting and stalls; Mrs Clucksworth the hen handing over one smooth pale egg; a lost-and-found hat behind her.',
    'Delphine walking home very slowly, carrying the egg in both hooves, no thought cloud at all; Prickett with pencil and notebook, a question mark over his head.',
    'The egg cracking open; a fluffy yellow duckling popping out going “Quack!”; the whole team laughing; the rescued duck family waving from a pond in the background.',
    'Final roll call: Delphine with the lid on her pail, Prickett, the child, and Paddlet the duckling in an eggshell helmet, all saluting in a row as the ringed planet shines.',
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
      ask: 'The ducklings are stuck! How should {name} help: throw the rope, or lay a plank?',
      options: [
        {
          icon: '🪢',
          label: 'Throw the rope',
          line: '{name} throws Prickett’s rope, and the ducklings grab on.',
        },
        {
          icon: '🪵',
          label: 'Lay a plank',
          line: '{name} lays a plank across the gloop, and the ducklings waddle on.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should the team carry the last cup of moon-milk, {name}: in the wagon, or held very carefully?',
      options: [
        {
          icon: '🛒',
          label: 'In the wagon',
          line: 'Into the wagon it goes, squeak, squeak, slowly all the way to the fair.',
        },
        {
          icon: '🤲',
          label: 'Held very carefully',
          line: 'Delphine holds it very carefully, step, step, slowly all the way to the fair.',
        },
      ],
    },
  ],
} satisfies StarterStory;
