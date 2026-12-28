import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}! Flip me!',
  'Map upside down…',
  'Bump! NO BIRDS!',
  'Help, {name}!',
  'Fur! SQUEAK!',
  'A mouse. Phew!',
  'Flip me again!',
  'NO MICE!',
  'A mouse? Uh-oh!',
  'What now, {name}?',
  'Wings! TWEET!',
  'Two doors open!',
  'Mouse! Bird!',
  'A BAT, {name}!',
  'No bat rule!',
  'Cheese? No, thanks!',
  'Right way up!',
  'Shh. Bat nap.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Hello, {name}! I’m Ozzie. I’m a bat, and bats hang upside down. So turn the book upside down! That’s better!”',
  'Ozzie is flying home to Shushmurmur Cave. He looks at his map. But he holds it upside down! So he goes the wrong way.',
  'BUMP! He falls into a weasel’s house. The sign says NO BIRDS. “A BIRD!” yells Edwina Weasel.',
  '“Birds make a mess!” she says. “I’ll mail you far away!” “Help me, {name}!” whispers Ozzie.',
  '“I’m not a bird!” says Ozzie. “Look, I have fur! I’m a mouse! Say SQUEAK, {name}!”',
  'Edwina looks at him. He does have fur. “Okay, you’re a mouse,” she says. “I like mice.” Phew!',
  '“Turn the book again, please!” Ozzie looks for the way out. But he goes in the wrong door!',
  'This room is Fairfax Weasel’s. He has lots of cheese. And his sign says NO MICE. Uh-oh!',
  '“A MOUSE!” yells Fairfax. “You want my cheese!” He gets a big glass lid, to catch Ozzie in it.',
  '“I just said that I’m a mouse,” whispers Ozzie. “And he doesn’t like mice! What can I be now, {name}?”',
  '“I’m not a mouse!” he says. “Look, I have wings! I’m a bird!” “Okay,” says Fairfax. “Birds don’t eat cheese.”',
  'Phew! Ozzie walks out on his toes. But then two doors open. It’s Edwina AND Fairfax!',
  '“It’s the mouse!” says Edwina. “No, it’s the bird!” says Fairfax. “Help, {name}! What am I REALLY?”',
  '{name} looks at Ozzie. He has fur, AND he has wings! “You’re a BAT!” “Yes!” says Ozzie. “I’m a bat!”',
  'The signs say NO BIRDS and NO MICE. They don’t say anything about bats! So Ozzie can stay.',
  'Now they’re all friends. Edwina draws him a new map. Fairfax gives him some cheese. “No, thank you!” says Ozzie.',
  '“Now turn the book the right way up, {name}! My map is the right way up too!” Now he can fly home.',
  'Ozzie hangs upside down in his cave. Bats sleep all day! “Goodnight, {name}. Well… good morning!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Hello, {name}! I’m Ozzie Flittermouse, and I’m a bit upside down. Please turn the book over. Ahh, much better.”',
  '“It’s nearly morning, so I’m flying home to Shushmurmur Cave. I read my map upside down. Left at the oak? Or right? Oops.”',
  'BUMP! Ozzie lands in a very clean burrow. A sign says NO BIRDS. “A BIRD!” shouts Edwina Quickfur. “Ah-CHOO!”',
  '“Birds drop feathers on my floor! I’m posting you over the hills!” Ozzie whispers, “Help, {name}! Think fast!”',
  '“A bird? Me? Look, fur! Not one feather! I’m a mouse.” Then, quietly: “Quick, {name}, say SQUEAK!”',
  'Edwina peers. No feathers. No sneezes. “A mouse, then. Mice are fine. Wipe your feet.” “Phew! Don’t mention my wings.”',
  '“Turn the book upside down again, please. I need my map.” Ozzie scuttles down the hall… into the wrong door.',
  'A sign says NO MICE. Fairfax Quickfur sits among his cheeses. Each one has a name, like Big Brenda the Brie.',
  '“A MOUSE! Near Big Brenda!” Fairfax lifts a huge glass cheese lid, ready to pop it over Ozzie.',
  '“Uh-oh,” Ozzie whispers. “He hates mice, and I just said I’m a mouse. {name}, what can I be now?”',
  '“A mouse? Me? Look, wings! I’m a BIRD!” Fairfax peers. “Hmm. Birds don’t eat cheese. Carry on, then.”',
  '“Two pretend animals before breakfast! I’m worn out.” Ozzie tiptoes into the hall. Then BOTH doors open.',
  '“That’s the MOUSE!” says Edwina. “That’s the BIRD!” says Fairfax. “Mouse!” “Bird!” Ozzie gulps. “{name}, what am I REALLY?”',
  '{name} looks closely: fur like a mouse, wings like a bird. “A BAT!” “Yes! {name} is right! I’m a bat!”',
  'The weasels read their signs. NO BIRDS. NO MICE. “There’s no rule about bats,” says Edwina. “None at all,” says Fairfax.',
  'Edwina draws Ozzie a proper map. Fairfax offers a cheese crumb. “Bats don’t eat cheese.” “Then you’re my favourite visitor!”',
  '“Now turn the book the RIGHT way up, {name}! My map is the right way up too!” Off Ozzie flies, straight home.',
  'Ozzie hangs upside down in Shushmurmur Cave in his stripy socks. “Thanks, {name}. Bats sleep all day. Shh… good morning.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Hello, {name}! Up here. Well, down here. I’m Ozzie Flittermouse, and I’m a bit upside down. Could you turn the book over, please? Ahh. Much better. You’re very good at this.”',
  '“It’s nearly morning, so I’m flying home to Shushmurmur Cave. Bats read maps upside down, you see. Left at the big oak… or right? Hmm. Down the round hole… OOPS.”',
  'BUMP! Ozzie lands in a very clean burrow. A sign says NO BIRDS. NOT ONE FEATHER. Edwina Quickfur, in yellow rubber gloves, drops her duster. “A BIRD! AH-CHOO!”',
  '“Birds drop feathers on my clean floor! Into this parcel you go. I’m posting you over the hills!” Ozzie whispers to you, “Help, {name}! Think fast! What am I?”',
  '“A bird? Me? Look, fur! Fluffy fur! Not one single feather! I’m a mouse.” Wing over mouth: “Quick, {name}, say SQUEAK. Loudly. Very mousy.”',
  'Edwina peers through her spectacles. No feathers. No sneezes. “A mouse, then. Mice are fine. Wipe your feet.” Ozzie wipes all four feet. “Phew. Don’t mention my wings.”',
  '“Right. Turn the book upside down again, please. I need my map.” Ozzie scuttles out of the back door, down a long hall, and into… the wrong door. Again.',
  'This sign says NO MICE. MY CHEESE. Fairfax Quickfur sits among shelves of cheese. Each one has a name: Big Brenda the Brie, Little Colin the Cheddar.',
  '“A MOUSE! Near Big Brenda!” gasps Fairfax. He lifts a huge glass cheese lid, ready to pop it over Ozzie like a jar over a spider.',
  '“Uh-oh,” Ozzie whispers. “He hates mice, and I just told everybody I’m a mouse. {name}, think! What else could I be? Something with… wings?”',
  '“A mouse? Me? Look, wings! Big flappy wings! I’m a BIRD!” Fairfax peers. “Hmm. Birds don’t nibble cheese. Carry on, then. Don’t touch Colin.”',
  '“Two pretend animals before breakfast,” Ozzie puffs. “I’m worn out.” He tiptoes into the hall. Then both doors open at once. Edwina and Fairfax are twins!',
  '“That’s the MOUSE!” says Edwina. “That’s the BIRD!” says Fairfax. “MOUSE!” “BIRD!” Ozzie gulps. “Whatever I say, somebody won’t like it. {name}, what am I REALLY?”',
  '{name} looks very closely: fur like a mouse, wings like a bird, stripy socks. “You’re a BAT!” “Yes! {name} is right! I’m a bat! Furry AND flappy!”',
  'The twins read their signs. NO BIRDS. NO MICE. “There’s no rule about bats,” says Edwina. “None at all,” says Fairfax. “And you haven’t made me sneeze once.”',
  'Edwina draws Ozzie a proper map, the right way up. Fairfax offers a cheese crumb. “Bats don’t eat cheese,” says Ozzie. “Then you’re my favourite visitor ever!”',
  '“Now turn the book the RIGHT way up, {name}. My new map is the right way up too!” Off Ozzie flies, left at the big oak, straight to Shushmurmur Cave.',
  'Ozzie hangs upside down in his cave, stripy socks on. “Thank you, {name}. Quick thinking got me out twice, and the truth got me out the third time. Shh. Bats sleep all day.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Hello, {name}! Up here. Well, down here. I’m Ozzie Flittermouse, and I’m a bit upside down. Could you turn the book over, please? Ahh. Much better. You are extremely good at this.”',
  '“It’s nearly morning, so I’m flying home to Shushmurmur Cave. Bats read maps upside down, you see. Left at the big oak… or was it right? Down the round hole… Hmm. That hole looks very round. OOPS.”',
  'BUMP! Ozzie lands in a spotless burrow. A sign says NO BIRDS. NOT ONE FEATHER. Edwina Quickfur, a weasel in yellow rubber gloves, drops her dandelion duster. “A BIRD! In my clean house! AH-CHOO!”',
  '“Birds drop feathers on my lovely floor, and feathers make me sneeze! Into this parcel you go. I’m posting you over the hills!” Ozzie whispers, “Help, {name}! Think fast! What am I?”',
  '“A bird? Me? Look at this fur! Fluffy fur! Not one single feather! I’m a mouse.” Wing over mouth: “Quick, {name}, say SQUEAK. Loudly. As mousy as you can.”',
  'Edwina peers through her spectacles. No feathers. Not one sneeze. “Hmm. A mouse, then. Mice are fine. Wipe your feet.” Ozzie wipes all four feet. “Phew. Please don’t mention the wings.”',
  '“Right. Could you turn the book upside down again? I need my map.” Ozzie scuttles out of the back door, down a long, twisty hall, and straight into… the wrong door. Again.',
  'This sign says NO MICE. MY CHEESE. Fairfax Quickfur, a weasel in a waistcoat, sits among tall shelves of cheese. Each one has a name: Big Brenda the Brie, Little Colin the Cheddar.',
  '“A MOUSE! Next to Big Brenda!” gasps Fairfax. He lifts a huge glass cheese lid, ready to pop it over Ozzie like a jar over a spider. “Mice nibble! Mice nibble EVERYTHING!”',
  '“Uh-oh,” Ozzie whispers. “He hates mice, and I just told everybody I’m a mouse. {name}, think! What else could I be? Something with… wings, maybe?”',
  '“A mouse? Me? Look at these wings! Big, flappy wings! I’m a BIRD!” Fairfax peers. “Hmm. Wings. Tweety. Birds don’t nibble cheese. Carry on, then. Don’t touch Colin.”',
  '“Two pretend animals before breakfast,” Ozzie puffs. “I’m worn out.” He tiptoes into the hall. Then both doors open at the very same moment. Edwina and Fairfax are twins, and they share the hall!',
  '“That’s the MOUSE!” says Edwina. “That’s the BIRD!” says Fairfax. “MOUSE!” “BIRD!” Ozzie gulps. “Whatever I say now, one of them won’t like it. {name}, look at me. What am I REALLY?”',
  '{name} looks very closely: fur like a mouse, wings like a bird, stripy socks like nobody else. “You’re a BAT!” “Yes! {name} is right! I’m a bat! Furry AND flappy. Both at once!”',
  'The twins read their signs. NO BIRDS. NO MICE. “There’s no rule about bats,” says Edwina slowly. “None at all,” says Fairfax. “And you haven’t made me sneeze once,” says Edwina.',
  'Edwina draws Ozzie a proper map, the right way up. Fairfax offers him a cheese crumb. “Bats don’t eat cheese,” says Ozzie. Fairfax clutches his heart. “Then you’re my favourite visitor ever!”',
  '“Now turn the book the RIGHT way up, {name}. My new map is the right way up too!” Off Ozzie flies, left at the big oak, over the stream, and straight into Shushmurmur Cave.',
  'Ozzie hangs upside down in his cave, stripy socks on. “Thank you, {name}. Quick thinking got me out of two tight spots, and the truth got me out of the third. Shh now. Bats sleep all day.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Hello, {name}! Up here. Well, down here. I’m Ozzie Flittermouse, and I’m a bit upside down, as usual. Could you turn the book over, please? Ahh. Much better. You are extremely good at this. Have you practised?”',
  '“It’s nearly morning, so I’m flying home to Shushmurmur Cave. Bats read maps upside down, you see, because we hang upside down. Left at the big oak… or was it right? Down the round hole… Hmm. That hole looks very round. OOPS.”',
  'BUMP! Ozzie tumbles into a spotless burrow. A sign says NO BIRDS. NOT ONE FEATHER. Edwina Quickfur, a weasel in yellow rubber gloves, drops her dandelion duster. “A BIRD! In my clean house! AH… AH… AH-CHOO!”',
  '“Birds drop feathers all over my lovely floor, and feathers make me sneeze! Into this parcel you go, and I’m posting you over the hills!” Ozzie whispers sideways, “Help, {name}! Think fast! What am I?”',
  '“A bird? Me? Have a look at this fur! Fluffy, cuddly fur! Not one single feather!” Ozzie fluffs himself up. “I’m a mouse.” Wing over mouth: “Quick, {name}, say SQUEAK. Loudly. As mousy as you possibly can.”',
  'Edwina peers through her spectacles for a long time. No feathers. Not one tickly sneeze. “Hmm. A mouse, then. Mice are perfectly fine. Wipe your feet.” Ozzie wipes all four feet twice. “Phew,” he whispers. “Please don’t mention the wings.”',
  '“Right. Could you turn the book upside down again? I need my map.” Ozzie scuttles out of the back door, down a long, twisty hall that smells strongly of cheese, and straight into… the wrong door. Again. Of course.',
  'This sign says NO MICE. MY CHEESE. Fairfax Quickfur, a weasel in a velvet waistcoat, sits among tall shelves of cheese. Every cheese has a name and a little bed: Big Brenda the Brie, Little Colin the Cheddar, Wobbly Maureen.',
  '“A MOUSE! Right next to Big Brenda!” gasps Fairfax. He lifts an enormous glass cheese lid, ready to pop it over Ozzie like a jar over a spider. “Mice nibble! Mice nibble everything! Mice nibbled Maureen!”',
  '“Uh-oh,” Ozzie whispers. “He hates mice, and I’ve just told everybody I’m a mouse. A tight spot. A very tight spot.” Ozzie wiggles his wings at you. “{name}, think! What else could I be? Something with… wings, perhaps?”',
  '“A mouse? Me? Look at these wings! Big, flappy, swooshy wings! I’m a BIRD!” Fairfax peers over the cheese lid. “Hmm. Wings. Very tweety. Birds don’t nibble cheese. Carry on, then. And don’t touch Colin. He’s shy.”',
  '“Two pretend animals before breakfast,” Ozzie puffs. “I’m absolutely worn out.” He tiptoes into the hall. Then both doors open at exactly the same moment. Edwina and Fairfax are twins, and they share the hall!',
  '“That’s the MOUSE!” says Edwina. “Nonsense, that’s the BIRD!” says Fairfax. “MOUSE!” “BIRD!” Ozzie gulps. “Whatever I say now, one of them won’t like it. Tricks won’t work this time. {name}, look at me carefully. What am I REALLY?”',
  '{name} looks very closely: fur like a mouse, wings like a bird, stripy socks like nobody else at all. “You’re a BAT!” “Yes! {name} is right! I’m a bat! Furry AND flappy, both at once. We’re the only furry animals that really fly.”',
  'The twins read their signs again. NO BIRDS. NO MICE. “There’s no rule about bats,” says Edwina slowly. “None whatsoever,” says Fairfax. “And you haven’t made me sneeze once,” says Edwina, sounding almost pleased.',
  'Edwina draws Ozzie a proper map, neat and the right way up. Fairfax offers him a cheese crumb. “Thank you, but bats don’t eat cheese,” says Ozzie. Fairfax clutches his heart. “Then you are my favourite visitor ever!”',
  '“Now turn the book the RIGHT way up, {name}, because my new map is the right way up too!” Off Ozzie flies, left at the big oak, over the stream, past the round hole (no thank you), and straight into Shushmurmur Cave.',
  'Ozzie hangs upside down in his cave, stripy socks on, wings folded. “Thank you, {name}. Quick thinking got me out of two tight spots, and the truth got me out of the third. Shh now. Bats sleep all day. Good… morning…”',
];

export default {
  id: 'turn-me-upside-down-said-ozzie-flittermouse',
  title: 'Turn Me Upside Down, Said Ozzie Flittermouse (SQUEAK! TWEET!)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'small-outsmarts-big', 'ask-why'],
  source: { tale: 'The Bat And The Weasels', origin: 'Aesop’s Fables (Townsend no. 6)' },
  blurb:
    'Ozzie the bat reads his map upside down and lands in a weasel’s burrow, then another one. To get out he needs {name} to squeak like a mouse, flap like a bird, and keep turning the book over. A wriggly, interactive read where the reader has the final word.',
  lesson: 'When you’re in a tight spot, stay calm and think fast: a clever idea can get you out.',
  artStyle:
    'Loose ink-and-wash with bold black brush lines and soft washes of dusk violet, moss green and warm cheese-yellow, on cream paper with lots of white space; some pages are deliberately drawn upside down when Ozzie asks the reader to turn the book. Ozzie Flittermouse is a small brown bat with a fluffy chestnut body, huge pink-lined ears, leathery dark wings he gestures with like hands, a wide cheeky grin with one tiny tooth, and red-and-white stripy socks on his feet; he usually hangs upside down and talks straight out of the page. Edwina Quickfur is a slim, tidy cream-and-brown weasel in yellow rubber gloves and small round spectacles, holding a fluffy dandelion duster; her burrow is spotless with a sign NO BIRDS. NOT ONE FEATHER. Fairfax Quickfur, her twin, is the same weasel shape in a green velvet waistcoat, guarding tall shelves of cheeses, each with a name label and a tiny pillow (Big Brenda the Brie, Little Colin the Cheddar, Wobbly Maureen); his sign says NO MICE. MY CHEESE. The two burrows share one long twisty hall with matching round doors.',
  scenes: [
    'Ozzie hanging upside down from a branch at dawn, grinning straight out at the reader, stripy socks; the page itself printed upside down.',
    'Ozzie flying over a dawn wood holding a map upside down; arrows going the wrong way; a big round hole in the ground under an oak.',
    'Ozzie tumbling into a spotless burrow; the NO BIRDS sign; Edwina in yellow gloves dropping her dandelion duster mid-sneeze.',
    'Edwina holding open a brown parcel addressed OVER THE HILLS; Ozzie looking straight at the reader, mouthing “help!”',
    'Ozzie fluffing out his chestnut fur and hiding his wings behind his back, squeaking; a big SQUEAK speech bubble for the reader.',
    'Edwina peering through her spectacles; Ozzie wiping all four feet on a doormat, winking at the reader.',
    'The book drawn upside down again; Ozzie scuttling down a long twisty hall that smells of cheese (wavy yellow smell lines), towards a second round door.',
    'Fairfax in a velvet waistcoat among tall shelves of named cheeses in tiny beds; the NO MICE. MY CHEESE. sign.',
    'Fairfax lifting a giant glass cheese lid over Ozzie; Big Brenda the Brie on the shelf looking alarmed.',
    'Close-up of Ozzie, sweating a little, whispering to the reader; a thought bubble of a bird with a question mark.',
    'Ozzie spreading his wings wide like a proud bird, TWEET bubble; Fairfax peering over the lid; Little Colin the Cheddar hiding.',
    'The long hall: both round doors opening at once, Edwina and Fairfax stepping out face to face, matching; Ozzie frozen in the middle.',
    'Edwina and Fairfax pointing at Ozzie from both sides, MOUSE! and BIRD! bubbles crossing; Ozzie looking out at the reader.',
    'Ozzie in the middle with labels pointing at his fur (“mouse-ish”) and wings (“bird-ish”) and a big BAT! from the reader’s side; the twins stunned.',
    'Both weasels studying their signs, scratching their heads; a blank space on each sign where “bats” is not written.',
    'Edwina drawing a neat map at a table; Fairfax holding out a cheese crumb; Ozzie politely shaking his head; Fairfax overjoyed.',
    'The page the right way up at last; Ozzie flying past the big oak and over a stream into a cave mouth marked SHUSHMURMUR CAVE.',
    'Inside Shushmurmur Cave: Ozzie hanging upside down among sleeping bats, stripy socks on, wings folded, one eye open, whispering goodnight to the reader in morning light.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 10,
      ask: 'Ozzie needs to look like a bird, fast! How should {name} help: flap like wings or sing tweet-tweet?',
      options: [
        {
          icon: '🪽',
          label: 'Flap like wings',
          line: '{name} flaps and flaps. Ozzie flaps too, as hard as he can.',
        },
        {
          icon: '🐦',
          label: 'Sing tweet-tweet',
          line: '{name} sings, “Tweet-tweet!” Ozzie tweets along, very loudly.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'Edwina is drawing Ozzie a new map. What should {name} help add so Ozzie never gets lost: a big red arrow or a smiley moon?',
      options: [
        {
          icon: '➡️',
          label: 'A big red arrow',
          line: '{name} helps add a big red arrow, pointing the right way.',
        },
        {
          icon: '🌙',
          label: 'A smiley moon',
          line: '{name} helps add a smiley moon, right above Shushmurmur Cave.',
        },
      ],
    },
  ],
} satisfies StarterStory;
