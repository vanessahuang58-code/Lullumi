import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Float on, {name}!',
  '“Banana wolf!”',
  '“It’s the lighthouse.”',
  'Moon buns! Flop.',
  'Splash! Float on.',
  'Gull! Goat on.',
  'Boat gone. Oops.',
  'Grrr. Wolf!',
  '{name} reads: PULL.',
  '“Pull it, please?”',
  'BWAAAMP!',
  'Everyone hears!',
  'Splash! Soggy wolf.',
  '“Sorry, Mister Wolf.”',
  'Towel. Moon bun.',
  'Float on, goat on!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Tippet the goat are up in a lighthouse. Tippet never worries. He just says, “Float on, goat on!”',
  'A wolf walks by, far down below. He has a yellow coat on. “Ha! You look like a banana!” yells Tippet.',
  '“You’re just brave because you’re up there, kid,” says the wolf. “I can’t get you!”',
  'There’s a party on a boat today. Tippet and {name} have to bring the moon buns. Tippet has on his swim ring. It looks like a duck!',
  'Tippet lies down to rest. A wave fills his swim ring with sand! He doesn’t mind. “Float on, goat on!”',
  'A seagull takes one of the buns! Tippet doesn’t mind that either. “We have lots more. Float on!”',
  'He rests for too long. When he gets up, the party boat is leaving! They missed it. “Oops!”',
  'Now they’re all alone. And here comes the wolf! “You’re not up in the lighthouse now, kid. Give me those buns!”',
  'Now Tippet is scared. But {name} sees a sign by a big horn. It says, PULL THE ROPE. IT’S VERY LOUD!',
  '“Okay, Mister Wolf,” says Tippet. “But can we have one dance first? Pull that rope to make some music!”',
  'The wolf pulls it. BWAAAMP! He loves it! So he pulls it again and again. Tippet and {name} dance.',
  'It’s so loud that everyone hears it! The seals hear it. The party boat hears it too, and it turns around!',
  'Splash! The seals get the wolf all wet. “Stop! I’m too wet!” he says.',
  'Now he’s cold and hungry. Tippet walks right up to him. “I’m sorry I was mean to you, Mister Wolf.”',
  '“You said that down here, right next to me,” says the wolf. “Now THAT is brave!” So they give him a bun.',
  'Now they’re all at the party. The wolf pulls the rope. BWAAAMP! {name} and Tippet dance. Float on, goat on!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} and Tippet Pepperhoof flop on top of Saltmarrow Lighthouse. Tippet wears a duck swim ring. “Float on, goat on!”',
  'Far below, a wolf in a yellow raincoat stomps past. Tippet calls down, “Hey! You look like a banana with ears!”',
  'The wolf looks up. “Big words from way up there, kid. That’s not you being brave. That’s the lighthouse.”',
  'Captain Brinewhisker the walrus hands Tippet a basket of moon buns for the boat party. Off go Tippet and {name}.',
  'Tippet flops on the sand to watch a cloud. A wave fills his duck ring with sand. “Float on, goat on!”',
  'He flops again. A gull snatches a moon bun right out of the basket. Tippet shrugs. “Plenty left. Float on.”',
  'He flops a third time. When he sits up, the party boat is sailing away without them. “Oops. Float on?”',
  'Now they’re alone at the end of the old pier. Out steps Mr Grimshank. “No lighthouse now, kid. Buns, please.”',
  'Tippet’s knees wobble. Being brave down here is harder. Then {name} spots a sign: PULL ROPE. HEARD FOR MILES.',
  'Tippet stays cool. “Sure, Mister Wolf. But first, one last bun dance? Could you pull that rope for some music?”',
  'Mr Grimshank shrugs and pulls. BWAAAMP! His ears shoot up. He LOVES it! BWAMP-BWAMP! Tippet and {name} dance.',
  'The honking rolls across the harbour. Seals pop up. Captain Brinewhisker drops her teacup. The party boat turns right around.',
  'Splash! The seals soak the wolf from nose to tail. “Bah! I’m a bun grabber, not a foghorn player!”',
  'He drips on the pier, tummy rumbling. Tippet takes a breath and walks right up. “Sorry I teased you, Mister Wolf.”',
  '“Huh,” says Mr Grimshank. “Saying that down here? That’s real brave.” Captain Brinewhisker hands him a towel and a bun.',
  'That night the wolf honks the foghorn for the party, and {name} and Tippet dance. “Float on, goat on!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} and Tippet Pepperhoof are flopped on top of Saltmarrow Lighthouse, watching two moons rise. Tippet is the coolest goat in town, and he never takes off his duck swim ring. “Float on, goat on!”',
  'Far below, a lanky wolf in a yellow raincoat stomps along the beach, grumbling at the wind. Tippet leans over the rail. “Hey, Mister Wolf! You look like a banana with ears!”',
  'The wolf squints up. “Big words from way up there, kid. That isn’t you being brave. That’s the lighthouse being tall.” And off he stomps, dripping.',
  'Tippet’s ears droop, just a bit. Then Captain Brinewhisker the walrus hands him a basket of warm moon buns for the harbour boat party. Down the stairs go Tippet and {name}.',
  'Halfway across the beach, Tippet flops to watch a cloud shaped like a teapot. A wave fills his duck ring with sand. “Float on, goat on,” he sings.',
  'Tippet flops again to watch a crab. A cheeky gull swoops down and snatches a moon bun right out of the basket. Tippet just shrugs. “Plenty left. Float on.”',
  'He flops a third time, just for a tiny rest. When he sits up, the party boat is chugging away across the harbour without them. “Oops,” says Tippet. “Float on?”',
  'Now they’re alone at the end of the old pier. From behind a lobster pot steps the wolf, Mr Grimshank, still dripping. “No lighthouse now, kid. Hand over those buns.”',
  'Tippet’s knees go wobbly. Down here, he feels very small. Then {name} spots a rusty sign on the old foghorn: PULL ROPE. HEARD FOR MILES.',
  'Tippet takes a slow breath and stays cool. “Sure, Mister Wolf. But first, one last bun dance? I can’t reach that rope. Could you pull it for some music?”',
  'Mr Grimshank shrugs and pulls. BWAAAMP! His ears shoot up. He LOVES it! BWAMP-BWAMP-BWAAAMP! Tippet and {name} dance on the pier.',
  'The honking rolls across the whole harbour. Seals pop up from the waves. Captain Brinewhisker drops her teacup. “The foghorn? On a clear night?” The party boat turns right around.',
  'SPLASH! Six seals soak the wolf from nose to tail. “Bah!” he splutters. “I’m a bun grabber, not a foghorn player! I should have stuck to grabbing!”',
  'He sits on a post, dripping. Tippet takes a big breath and walks right up to him on the flat, plain pier. “Sorry I called you a banana, Mister Wolf.”',
  'Mr Grimshank blinks. “Saying sorry down here, face to face? Now THAT is brave, kid.” Captain Brinewhisker hands him a towel and a moon bun. “Fine foghorn playing, too.”',
  'So the party happens on the pier after all. The wolf honks the foghorn, the seals clap their flippers, and {name} and Tippet dance under two moons. “Float on, goat on!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} and Tippet Pepperhoof are flopped on top of Saltmarrow Lighthouse, watching two moons rise. Tippet is the coolest young goat in town. He never takes off his yellow duck swim ring, just in case. “Float on, goat on!”',
  'Far below, a lanky wolf in a yellow raincoat stomps along the beach, grumbling at the wind. Tippet leans over the rail, feeling bold. “Hey, Mister Wolf! You look like a banana with ears!”',
  'The wolf squints up. “Big words from way up there, kid. That isn’t you being brave. That’s the lighthouse being tall.” And off he stomps, dripping and muttering.',
  'Tippet’s ears droop, just a little. Then Captain Brinewhisker the walrus hands him a basket of warm, sugary moon buns for the harbour boat party. Down the twisty stairs go Tippet and {name}.',
  'Halfway across the beach, Tippet flops on his back to watch a cloud shaped like a teapot. A wave rolls in and fills his duck ring with wet sand. “Float on, goat on,” he sings, not bothered at all.',
  'Tippet flops again to watch a crab tap-dancing. A cheeky gull swoops down and snatches a moon bun right out of the basket. Tippet just shrugs. “Plenty left. Float on.”',
  'He flops a third time, just for a tiny rest. When he sits up, the party boat is chugging away across the harbour without them, lanterns twinkling. “Oops,” says Tippet. “Float on?”',
  'Now they’re alone at the end of the old pier. From behind a lobster pot steps the wolf, Mr Grimshank, still dripping. “No lighthouse now, kid,” he growls. “Hand over those buns.”',
  'Tippet’s knees go wobbly. Down here, with no tall lighthouse under his hooves, he feels very small indeed. Then {name} spots a rusty sign on the old foghorn: PULL ROPE. HEARD FOR MILES.',
  'Tippet takes a slow breath and stays cool. “Sure, Mister Wolf. But first, one last bun dance? Every party needs music. I can’t reach that rope. Could you pull it for us?”',
  'Mr Grimshank shrugs and pulls. BWAAAMP! His ears shoot straight up. He LOVES it! BWAMP-BWAMP-BWAAAMP! He honks a whole wobbly tune. Tippet and {name} dance on the creaky pier.',
  'The honking rolls across the whole harbour. Seals pop up from the waves. Captain Brinewhisker drops her teacup. “The foghorn? On a clear night?” The party boat turns right around and hurries back.',
  'Six seals reach the pier first. SPLASH! They soak the wolf from his nose to the tip of his tail. “Bah!” he splutters. “I’m a bun grabber, not a foghorn player! I should have stuck to grabbing!”',
  'He slumps on a post, dripping, his tummy rumbling louder than the foghorn. Tippet takes a big breath and walks right up to him on the flat, plain pier. “Sorry I called you a banana, Mister Wolf.”',
  'Mr Grimshank blinks. “Saying sorry down here, face to face? Now THAT is brave, kid.” Captain Brinewhisker hands him a fluffy towel and a moon bun. “And that was fine foghorn playing, too.”',
  'So the party happens on the pier after all. The wolf honks the foghorn, the seals clap their flippers, and {name} and Tippet dance under the two moons. “Float on, goat on!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} and Tippet Pepperhoof are flopped on top of Saltmarrow Lighthouse, watching two moons rise over the harbour. Tippet is the coolest young goat in town. He never takes off his yellow duck swim ring, just in case. “Float on, goat on!”',
  'Far below, a lanky wolf in a yellow raincoat stomps along the beach, grumbling at the wind and the sand and the sea. Tippet leans over the rail, feeling very bold. “Hey, Mister Wolf! You look like a banana with ears!”',
  'The wolf squints up. “Big words from way up there, kid. That isn’t you being brave. That’s the lighthouse being tall.” And off he stomps, dripping and muttering into his collar.',
  'Tippet’s ears droop, just a little. Then Captain Brinewhisker, the walrus who keeps the lighthouse, hands him a basket of warm, sugary moon buns for the harbour boat party. Down the twisty stairs go Tippet and {name}.',
  'Halfway across the beach, Tippet flops on his back to watch a cloud shaped like a teapot. A wave rolls in and fills his duck ring with cold, wet sand. “Float on, goat on,” he sings, not bothered in the slightest.',
  'Tippet flops again to watch a crab tap-dancing on a rock. A cheeky gull swoops down and snatches a moon bun right out of the basket. Tippet just shrugs. “Plenty left. Float on, goat on.”',
  'He flops a third time, just for a teeny rest. When he sits up, the party boat is chugging away across the harbour without them, its lanterns twinkling. “Oops,” says Tippet. “Float on… I suppose?”',
  'Now they’re alone at the far end of the old pier. From behind a lobster pot steps the wolf, Mr Grimshank, still dripping and still grumpy. “No lighthouse now, kid,” he growls. “Hand over those buns.”',
  'Tippet’s knees go wobbly. Down here, with no tall lighthouse under his hooves, he feels very small indeed. Then {name} spots a rusty sign on the old foghorn at the end of the pier: PULL ROPE. HEARD FOR MILES.',
  'Tippet takes a slow breath and stays cool. “Sure thing, Mister Wolf. But first, one last bun dance? Every party needs music, and I can’t reach that rope. Could you pull it for us?”',
  'Mr Grimshank shrugs and pulls. BWAAAMP! His ears shoot straight up. He LOVES it! BWAMP-BWAMP-BWAAAMP! He honks a whole wobbly tune, tapping his foot. Tippet and {name} dance up and down the creaky pier.',
  'The honking rolls across the whole harbour. Seals pop up from the waves. Up in the lighthouse, Captain Brinewhisker drops her teacup. “The foghorn? On a clear night?” The party boat turns right around and hurries back.',
  'Six seals reach the pier first. SPLASH! They soak the wolf from his nose to the very tip of his tail. “Bah!” he splutters. “I’m a bun grabber, not a foghorn player! I should have stuck to grabbing!”',
  'He slumps on a post, dripping, his tummy rumbling even louder than the foghorn. Tippet takes a big breath and walks right up to him, on the flat, plain, not-at-all-tall pier. “Sorry I called you a banana, Mister Wolf.”',
  'Mr Grimshank blinks. “Saying sorry down here, face to face? Now THAT is brave, kid.” Captain Brinewhisker wraps him in a fluffy towel and hands him a moon bun. “And that was very fine foghorn playing, too.”',
  'So the party happens on the pier after all. The wolf honks the foghorn, the seals clap their flippers, the gull gives back half a bun, and {name} and Tippet dance under the two moons. “Float on, goat on!”',
];

export default {
  id: 'tippet-pepperhoof-floats-on',
  title: 'Tippet Pepperhoof Floats On (Mostly)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'cool-and-calm',
  touches: ['grumpy-heart', 'shout-along', 'small-outsmarts-big'],
  source: {
    tale: 'The Kid and the Wolf + The Kid and the Wolf (the flute)',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'From the top of the lighthouse, laid-back Tippet calls a passing wolf a banana with ears. Down on the pier, with no lighthouse to stand on, it is a very different story… until {name} reads the sign on the old foghorn.',
  lesson:
    'Teasing from a safe, high spot isn’t brave. Staying calm, thinking clearly and saying sorry face to face is.',
  artStyle:
    'Soft seaside gouache with chalky pastel edges, like a picture book left out in the salty air: dusky teal sea, sandy apricot beach, cream lighthouse with a red cap, two pale moons (one big, one small) in a lavender sky, warm lantern-gold for the party boat. Tippet Pepperhoof is a small, round, cream-coloured goat kid with a brown patch over one eye, sleepy half-closed eyelids and a wide easy smile; he always wears a yellow inflatable duck-shaped swim ring around his tummy (sand inside it from page 5 on, shown as a lumpy sag). Mr Grimshank is a tall, lanky grey wolf in a long yellow fisherman’s raincoat that drips at the hem in every scene, with a bushy grey tail poking out at the bottom; his eyebrows are heavy and grumpy until the last two pages. Captain Brinewhisker is a huge, kind brown walrus with white whiskers and a teacup, wearing a navy knitted jumper. The six seals are glossy grey with spotted backs; the gull is scruffy with one feather sticking up. The foghorn is a big brass trumpet-shaped horn on a post with a long knotted rope and a rusty sign.',
  scenes: [
    'Top of Saltmarrow Lighthouse at moonrise: the child and Tippet lying on their backs on the balcony, Tippet in his duck swim ring, two moons rising.',
    'Looking down from the balcony: tiny Mr Grimshank in his yellow raincoat on the beach; Tippet leaning over the rail, cupping his mouth to shout.',
    'Mr Grimshank squinting up, one paw on his hip; the lighthouse looks enormous behind Tippet, showing who is really doing the tall part.',
    'Inside the lighthouse: Captain Brinewhisker the walrus handing a basket of sugary moon buns to Tippet; the child holding the door.',
    'The beach: Tippet flopped on his back pointing at a teapot-shaped cloud while a wave fills his duck ring with sand; the child laughing.',
    'Tippet flopped watching a tap-dancing crab; a scruffy gull flying off with a moon bun in its beak; Tippet shrugging.',
    'Tippet sitting up on the sand, blinking; the lantern-lit party boat chugging away across the harbour.',
    'The far end of the old pier at dusk: Mr Grimshank stepping out from behind a lobster pot, dripping; Tippet hugging the basket, the child beside him.',
    'Close-up: Tippet’s wobbly knees; the child pointing at the rusty sign on the brass foghorn: PULL ROPE. HEARD FOR MILES.',
    'Tippet calmly gesturing at the rope with a hoof; Mr Grimshank looking up at the foghorn, curious.',
    'Mr Grimshank tugging the rope with his ears straight up and a surprised grin; musical BWAMP shapes; the child and Tippet dancing.',
    'A wide harbour view: seals popping up everywhere, Captain Brinewhisker’s teacup falling from the lighthouse window, the party boat turning around.',
    'Six seals splashing up onto the pier; Mr Grimshank soaked from nose to tail, raincoat pouring water, arms flung up.',
    'Mr Grimshank slumped on a post, dripping; Tippet walking up to him on the flat pier, head held up, the child watching proudly.',
    'Captain Brinewhisker wrapping the wolf in a fluffy towel and handing him a moon bun; his eyebrows finally soft.',
    'The party on the pier under two moons: the wolf honking the foghorn, seals clapping, the gull returning half a bun, the child and Tippet dancing.',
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
      ask: 'How should {name} help carry the moon buns: hold the basket, or balance it on Tippet’s duck ring?',
      options: [
        {
          icon: '🧺',
          label: 'Hold the basket',
          line: 'The basket swings happily on the way across the sand.',
        },
        {
          icon: '🦆',
          label: 'Balance it on the duck',
          line: 'The basket wobbles on the duck ring all the way across the sand.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} do while Tippet talks to the wolf: stand tall, or hum to stay calm?',
      options: [
        {
          icon: '🧍',
          label: 'Stand tall',
          line: 'Standing tall beside Tippet helps a lot.',
        },
        {
          icon: '🎶',
          label: 'Hum to stay calm',
          line: 'A quiet hum helps everyone stay calm.',
        },
      ],
    },
  ],
} satisfies StarterStory;
