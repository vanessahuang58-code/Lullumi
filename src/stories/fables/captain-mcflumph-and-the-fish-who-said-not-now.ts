import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Fergus! Flumph, flumph!',
  'Toot, {name}! Dance NOW!',
  'Toot-a-zoot! Not a flip.',
  'Upside down! Not a flop.',
  'Zoot-zoot! Not a hop.',
  'Stomp! Trip! WOMP!',
  'SWOOSH goes the net.',
  'Flip! Flap! Slippety-slap!',
  '“That’s flopping,” says {name}.',
  'Plip, plop. “Sorry, fish.”',
  '“When do you dance?”',
  'Wait… fidget… wait…',
  'BOMMM! The bay glows.',
  'What a flip! What a flop!',
  'Toot softly. Clap, {name}!',
  'Right time. Right tune.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Fergus McFlumph. He has a red nose. His boots are on wrong! They squish all of his toes.',
  'He plays on a flute. “Come and dance, fish!” says he. And {name} rows the boat far out on the sea.',
  'Toot-a-zoot-zoot! But the fish will not hop. They don’t want to dance. Not a flip. Not a flop.',
  'He plays upside down! But the fish will not hop. “Not now,” says one fish. Not a flip. Not a flop.',
  'He plays through his boot! Zoot-a-zoot! But they stop. The fish do not dance. Not a wibble. Not a hop.',
  'Now Captain McFlumph is as mad as can be. “Then I’ll get my big net! You WILL dance for me!”',
  'SWOOSH goes the net, and it scoops with a swish. And up in the boat comes a whole lot of fish!',
  'They flip and they flap on the boat, to and fro. “Oh, NOW you can dance!” says the Captain. “Just so!”',
  '“That isn’t a dance,” {name} says. “Can’t you see? They need to have water! Their home is the sea!”',
  'Plip, plop! Back they go. They swim off with a swish. “I’m sorry,” the Captain says to every fish.',
  '“When DO you all dance?” asks {name}. “At dusk, before night. When the Moon Bell goes bong. Then the time is just right.”',
  'So Fergus must wait. But he hates to sit still! He fixes his boots, and he waits there until…',
  'The sun has gone down. Now the water glows. Then BOMMM goes the Moon Bell. And up come the fish, ten by ten!',
  'The fish want to dance now! They come to the top! What a flip! What a flop! What a wibble! What a hop!',
  'The Captain plays softly, and {name} claps too. The crab claps his claws, and the fish dance for you!',
  '“I asked them too soon,” says the Captain. “It’s true. When the time is just right, that’s the time things will do!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Wobble Bay, where the waves go flumph, lives a fisherman, Captain Fergus McFlumph.',
  'Fergus has a blue snoot-flute to tootle and play, and {name} to row round the bay every day.',
  'So TOOT-a-zoot-ZOOT! goes the flute from the boat, at the snorkfish and plonks and the glimmergups afloat. Not a flip. Not a flop. Not a wibble. Not a hop.',
  'So he toots upside down, on the top of his head, with his wellies up high and his face going red. Not a flip. Not a flop. Not a wibble. Not a hop.',
  'He toots through his nose, and he toots through his boot. He toots hopping backwards. Zoot-ZOOT-a-zoot-TOOT! Not a flip. Not a flop. Not a wibble. Not a hop.',
  '“Fizzlesticks! Flumbuckets!” Fergus goes stomp, and trips on his wellies, and lands with a WOMP.',
  'SWOOSH goes the net, with a swizzle and scoop, and up come the fish in a great goggly group.',
  'And now see them go! They flip and they flap! They wiggle and jiggle and slippety-slap!',
  'But {name} looks close at each fishy face. “That isn’t a dance. They are out of their place.”',
  'Plip, plop, they slip back to the bay with a splish. “I’m sorry,” says Fergus, “to each single fish.”',
  '“But when DO you dance?” {name} wants to know. “When the Moon Bell goes bong, and the bay starts to glow.”',
  'So Fergus must wait. He is dreadful at waiting. He fidgets and fuddles. It’s most aggravating.',
  'The sun slides down like a slow yellow plum. The bay turns to shimmer. The Moon Bell goes BOMMM.',
  'And up come the fish, and nobody makes them! They dance because dusk is the time when it takes them! What a flip! What a flop! What a wibble! What a hop!',
  'Then Fergus plays softly, in time with the tide, and {name} claps the beat from the boat’s wobbly side.',
  '“I tooted too soon, and I grabbed, and I pushed,” says Fergus. “But a dance and a tide can’t be rushed.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Wobble Bay, where the waves go flumph, lives a fisherman, Captain Fergus McFlumph.',
  'Fergus has a blue snoot-flute to tootle and play, and {name} to row round the bay every day. “I want the fish dancing! I want it right NOW! A jig for the Jamboree! Fish, take a bow!”',
  'So TOOT-a-zoot-ZOOT! goes the flute from the boat, at the snorkfish and plonks and the glimmergups afloat. They blink and they bubble, they yawn fishy sighs, and one in a shower cap rolls her round eyes. Not a flip. Not a flop. Not a wibble. Not a hop.',
  'So he toots upside down, on the top of his head, with his wellies up high and his face going red. “Not now,” says the fish in the shower cap. “Captain, we’re busy. We’re having a nap.” Not a flip. Not a flop. Not a wibble. Not a hop.',
  'He toots through his nose, and he toots through his boot. He toots hopping backwards. Zoot-ZOOT-a-zoot-TOOT! The crab in his beard puts its claws on its ears. “Too soon and too loud,” it says. Nobody hears. Not a flip. Not a flop. Not a wibble. Not a hop.',
  '“Fizzlesticks! Flumbuckets!” Fergus goes stomp, and trips on his wellies, and lands with a WOMP. He flings down the snoot-flute. He grabs the big net. “If they won’t dance nicely, I’ll MAKE them, I bet!”',
  'SWOOSH goes the net, with a swizzle and scoop, and up come the fish in a great goggly group.',
  'And now see them go! They flip and they flap! They wiggle and jiggle and slippety-slap! “Oh, NOW you all dance?” huffs Fergus, bright pink. “Now that I’ve stopped? Well, what do you think!”',
  'But {name} looks close at each fishy face. “That isn’t a dance. They are out of their place.” “That’s flopping, not dancing. They want to go home. You can’t MAKE a dance. It must come on its own.”',
  'Plip, plop, they slip back to the bay with a splish. “I’m sorry,” says Fergus, “to each single fish.” The one in the shower cap, Old Mrs. Gribble, says, “Hmph. Sorry noted,” and gives a small wibble.',
  '“But when DO you dance?” {name} wants to know. “When the Moon Bell goes bong, and the bay starts to glow.” “Not sooner, not later,” says Gribble. “At dusk. A dance has its time, like a nut has its husk.”',
  'So Fergus must wait. He is dreadful at waiting. He fidgets and fuddles. It’s most aggravating. Then {name} says, “Captain, your boots!” So he sits, and swaps them at last. “Ooh! They finally fit.”',
  'The sun slides down like a slow yellow plum. The bay turns to shimmer. The Moon Bell goes BOMMM.',
  'And up come the fish, and nobody makes them! They dance because dusk is the time when it takes them! The snorkfish go polka, the plonks do the spin, and Old Mrs. Gribble twirls round on one fin. What a flip! What a flop! What a wibble! What a hop!',
  'Then Fergus plays softly, in time with the tide, and {name} claps the beat from the boat’s wobbly side. The crab in his beard does a clickety clap. The glimmergups shimmy. The waves go slip-slap.',
  '“I tooted too soon, and I grabbed, and I pushed,” says Fergus. “But a dance and a tide can’t be rushed.” “The right thing to do, at the right time to do it, works better by far than just barging on through it.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Wobble Bay, where the waves go flumph, lives a fisherman, Captain Fergus McFlumph. His beard’s full of barnacles, bristly and sweet, and his wellies are both on the wrong sort of feet. Flumph!',
  'Fergus has a blue snoot-flute to tootle and play, and {name} to row round the bay every day. “I want the fish dancing! I want it right NOW! A jig for the Jamboree! Fish, take a bow!” Toot!',
  'So TOOT-a-zoot-ZOOT! goes the flute from the boat, at the snorkfish and plonks and the glimmergups afloat. They blink and they bubble, they yawn fishy sighs, and one in a shower cap rolls her round eyes. Bloop. Not a flip. Not a flop. Not a wibble. Not a hop.',
  'So he toots upside down, on the top of his head, with his wellies up high and his face going red. “Not now,” says the fish in the shower cap. “Captain, we’re busy. We’re having a nap.” Zoot! Not a flip. Not a flop. Not a wibble. Not a hop.',
  'He toots through his nose, and he toots through his boot. He toots hopping backwards. Zoot-ZOOT-a-zoot-TOOT! The crab in his beard puts its claws on its ears. “Too soon and too loud,” it says. Nobody hears. Honk! Not a flip. Not a flop. Not a wibble. Not a hop.',
  '“Fizzlesticks! Flumbuckets!” Fergus goes stomp, and trips on his wellies, and lands with a WOMP. He flings down the snoot-flute. He grabs the big net. “If they won’t dance nicely, I’ll MAKE them, I bet!” Womp!',
  'SWOOSH goes the net, with a swizzle and scoop, and up come the fish in a great goggly group. Snorkfish and plonks and a glimmergup twin, and the one in the shower cap, tucked right in. Swoosh!',
  'And now see them go! They flip and they flap! They wiggle and jiggle and slippety-slap! “Oh, NOW you all dance?” huffs Fergus, bright pink. “Now that I’ve stopped? Well, what do you think!” Flap, flap, flap!',
  'But {name} looks close at each fishy face. “That isn’t a dance. They are out of their place.” “That’s flopping, not dancing. They want to go home. You can’t MAKE a dance. It must come on its own.” Oh.',
  'Plip, plop, they slip back to the bay with a splish. “I’m sorry,” says Fergus, “to each single fish.” The one in the shower cap, Old Mrs. Gribble, says, “Hmph. Sorry noted,” and gives a small wibble. Plip, plop!',
  '“But when DO you dance?” {name} wants to know. “When the Moon Bell goes bong, and the bay starts to glow.” “Not sooner, not later,” says Gribble. “At dusk. A dance has its time, like a nut has its husk.” Hmph.',
  'So Fergus must wait. He is dreadful at waiting. He fidgets and fuddles. It’s most aggravating. Then {name} says, “Captain, your boots!” So he sits, and swaps them at last. “Ooh! They finally fit.” Fidget, fidget.',
  'The sun slides down like a slow yellow plum. The bay turns to shimmer. The Moon Bell goes BOMMM. The water glows purple and silver and green. It’s the glowiest glimmer that {name} has seen. Bommm!',
  'And up come the fish, and nobody makes them! They dance because dusk is the time when it takes them! The snorkfish go polka, the plonks do the spin, and Old Mrs. Gribble twirls round on one fin. Wheee! What a flip! What a flop! What a wibble! What a hop!',
  'Then Fergus plays softly, in time with the tide, and {name} claps the beat from the boat’s wobbly side. The crab in his beard does a clickety clap. The glimmergups shimmy. The waves go slip-slap. Toot-a-zoot, softly.',
  '“I tooted too soon, and I grabbed, and I pushed,” says Fergus. “But a dance and a tide can’t be rushed.” “The right thing to do, at the right time to do it, works better by far than just barging on through it.” (His hat is on upside down.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Wobble Bay, where the waves go flumph, lives a fisherman, Captain Fergus McFlumph. His beard’s full of barnacles, bristly and sweet, and his wellies are both on the wrong sort of feet. For Fergus is always in such a great hurry, a scurry, a flurry, a zip-zappy worry.',
  'Fergus has a blue snoot-flute to tootle and play, and {name} to row round the bay every day. “I want the fish dancing! I want it right NOW! A jig for the Jamboree! Fish, take a bow!” Toot!',
  'So TOOT-a-zoot-ZOOT! goes the flute from the boat, at the snorkfish and plonks and the glimmergups afloat. They blink and they bubble, they yawn fishy sighs, and one in a shower cap rolls her round eyes. Bloop. Not a flip. Not a flop. Not a wibble. Not a hop.',
  'So he toots upside down, on the top of his head, with his wellies up high and his face going red. “Not now,” says the fish in the shower cap. “Captain, we’re busy. We’re having a nap.” Zoot! Not a flip. Not a flop. Not a wibble. Not a hop.',
  'He toots through his nose, and he toots through his boot. He toots hopping backwards. Zoot-ZOOT-a-zoot-TOOT! The crab in his beard puts its claws on its ears. “Too soon and too loud,” it says. Nobody hears. Honk! Not a flip. Not a flop. Not a wibble. Not a hop.',
  '“Fizzlesticks! Flumbuckets!” Fergus goes stomp, and trips on his wellies, and lands with a WOMP. He flings down the snoot-flute. He grabs the big net. “If they won’t dance nicely, I’ll MAKE them, I bet!” Womp!',
  'SWOOSH goes the net, with a swizzle and scoop, and up come the fish in a great goggly group. Snorkfish and plonks and a glimmergup twin, and the one in the shower cap, tucked right in. Swoosh!',
  'And now see them go! They flip and they flap! They wiggle and jiggle and slippety-slap! “Oh, NOW you all dance?” huffs Fergus, bright pink. “Now that I’ve stopped? Well, what do you think!” Flap, flap, flap!',
  'But {name} looks close at each fishy face. “That isn’t a dance. They are out of their place.” “That’s flopping, not dancing. They want to go home. You can’t MAKE a dance. It must come on its own.” Oh.',
  'Plip, plop, they slip back to the bay with a splish. “I’m sorry,” says Fergus, “to each single fish.” The one in the shower cap, Old Mrs. Gribble, says, “Hmph. Sorry noted,” and gives a small wibble. Plip, plop!',
  '“But when DO you dance?” {name} wants to know. “When the Moon Bell goes bong, and the bay starts to glow.” “Not sooner, not later,” says Gribble. “At dusk. A dance has its time, like a nut has its husk.” “But that’s HOURS!” wails Fergus. “I can’t! I’ll go pop!” “Then pop,” says the crab. “But the clock will not stop.”',
  'So Fergus must wait. He is dreadful at waiting. He fidgets and fuddles. It’s most aggravating. Then {name} says, “Captain, your boots!” So he sits, and swaps them at last. “Ooh! They finally fit.” He counts all his barnacles: ninety and two. He counts them again, just for something to do.',
  'The sun slides down like a slow yellow plum. The bay turns to shimmer. The Moon Bell goes BOMMM. The water glows purple and silver and green. It’s the glowiest glimmer that {name} has seen. Bommm!',
  'And up come the fish, and nobody makes them! They dance because dusk is the time when it takes them! The snorkfish go polka, the plonks do the spin, and Old Mrs. Gribble twirls round on one fin. Wheee! What a flip! What a flop! What a wibble! What a hop!',
  'Then Fergus plays softly, in time with the tide, and {name} claps the beat from the boat’s wobbly side. The crab in his beard does a clickety clap. The glimmergups shimmy. The waves go slip-slap. Toot-a-zoot, softly.',
  '“I tooted too soon, and I grabbed, and I pushed,” says Fergus. “But a dance and a tide can’t be rushed.” “The right thing to do, at the right time to do it, works better by far than just barging on through it.” Then he hurries off home at a hop and a trot, with his hat upside down. (Well. He’s learned quite a lot.)',
];

export default {
  id: 'captain-mcflumph-and-the-fish-who-said-not-now',
  title: 'Captain McFlumph and the Fish Who Said “Not Now”',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'nonsense-bounce',
  touches: ['dance-break', 'slow-down', 'shout-along'],
  source: { tale: 'The Fisherman Piping', origin: "Aesop's Fables (Townsend no. 15)" },
  blurb:
    'Captain Fergus McFlumph, wellies on the wrong feet, wants the fish of Wobble Bay to dance to his snoot-flute right NOW. Not a flip. Not a flop. Not a wibble. Not a hop. It takes {name}, a bossy cod in a shower cap and a very long wait to show him when a dance really happens.',
  lesson:
    'There is a right time for everything. Pushing and grabbing won’t hurry it, but waiting for the right moment works.',
  artStyle:
    'Loose, loopy ink line with bright risograph-style colour layers that sit slightly off the line, wobbly horizons and bendy impossible shapes, full of bounce. Wobble Bay is a round turquoise bay with jelly-like waves, a crooked striped lighthouse, and the Moon Bell: a big silver bell hanging from the tip of a low crescent moon. Captain Fergus McFlumph is a short, wide fisherman with an enormous orange beard like a bird’s nest, studded with barnacles, with a small red crab living in it; he wears a yellow sou’wester hat that is always on wrong (backwards, sideways, and upside down on the last page) and green wellies that are plainly on the wrong feet until page 12. His snoot-flute is a bent blue drainpipe with three holes and a funnel on the end. His boat, the Soggy Crumpling, is a tubby brown rowing boat. The fish are invented: snorkfish (long, stripy, with a snorkel nose), three-eyed plonks (round and purple), glimmergups (tiny, silver, always in pairs) and Old Mrs. Gribble, a large, unimpressed grey cod in a pink flowery shower cap. At dusk the whole bay glows purple, silver and green. Palette: turquoise, orange, hot pink, then glowing dusk colours.',
  scenes: [
    'Wobble Bay with jelly waves and a crooked lighthouse; Captain Fergus rushing down the jetty, beard full of barnacles, wellies on the wrong feet, hat on backwards.',
    'Fergus in the tubby boat the Soggy Crumpling holding up his bent blue snoot-flute; the child at the oars.',
    'Fergus tooting over the side; below, snorkfish, three-eyed plonks and glimmergups yawning; a grey cod in a pink shower cap rolling her eyes.',
    'Fergus tooting while standing on his head in the boat, wellies in the air; the fish below having a nap; the child steadying the boat.',
    'Fergus hopping backwards with the flute stuck through his boot; the little red crab in his beard holding its claws over its ears.',
    'Fergus tripped over his wrong-footed wellies, flat on the deck, the snoot-flute flying; his hand reaching for a big net.',
    'The net swooshing up out of the water full of goggle-eyed fish, the shower-cap cod in the middle.',
    'The fish flipping and flapping in the net; Fergus pink-faced with his hands on his hips.',
    'The child leaning close to the net, pointing gently at the worried fish faces; Fergus peering over, beginning to look sorry.',
    'The child and Fergus letting the net down; fish slipping back with plips and plops; Old Mrs. Gribble giving a stern little nod.',
    'Old Mrs. Gribble with her head out of the water pointing a fin at the Moon Bell hanging from the crescent moon; Fergus groaning; the crab shrugging.',
    'Fergus fidgeting on the jetty, counting barnacles; then sitting to swap his wellies onto the right feet, wiggling his toes; the child pointing at them.',
    'Dusk: the sun low like a yellow plum, the bay glowing purple, silver and green, the Moon Bell ringing.',
    'Fish leaping and dancing all over the glowing bay: snorkfish in a polka line, plonks spinning, Old Mrs. Gribble twirling on one fin.',
    'Fergus playing the snoot-flute softly with his eyes closed; the child clapping the beat; the crab clapping its claws in his beard.',
    'Fergus hurrying home along the jetty, wellies on the right feet at last but hat upside down; the child waving; fish still dancing behind.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 9,
      ask: 'The fish want to go home! How should {name} help put them back: tip the net gently, or lower it slowly?',
      options: [
        {
          icon: '🫗',
          label: 'Tip the net gently',
          line: 'Tip, tip, gently goes the net, with {name} holding one side.',
        },
        {
          icon: '⬇️',
          label: 'Lower it slowly',
          line: 'Down, down, slowly goes the net, with {name} holding one side.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Dusk is a long way off. What should {name} and Fergus do while they wait: skip stones or count clouds?',
      options: [
        {
          icon: '🪨',
          label: 'Skip stones',
          line: 'Skip, skip, skip go the stones, and {name} is still skipping when…',
        },
        {
          icon: '☁️',
          label: 'Count clouds',
          line: 'One cloud, two clouds, and {name} is still counting when…',
        },
      ],
    },
  ],
} satisfies StarterStory;
