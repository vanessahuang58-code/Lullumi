import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '{name} and Figgy!',
  'See a crab? OOPS!',
  'See a pelican? OOPS!',
  'See a flamingo? OOPS!',
  '“Ask first?” “Nah!”',
  'See otters? Stars!',
  'Hold. Twist. Let go!',
  'Swish! Stars!',
  'Bye-bye, otters.',
  'See a net? Uh-oh.',
  'Round and… OOPS!',
  'SPLASH! Bob, bob.',
  'Pull, {name}! Heave!',
  '“Ask first!”',
  'Ask. Learn. Swish!',
  '{name} sees… sunglasses!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Figgy. He’s a monkey in heart sunglasses, and he copies everything he sees! Today he’s on the pier by the sea with {name}.',
  '“Figgy, Figgy, what do you see?” “I see a crab! It walks sideways. I can do that!” Sideways, sideways… BONK! OOPS!',
  '“Figgy, Figgy, what do you see?” “I see a pelican! That’s a big bird that scoops up fish. I can do that!” Scoop! OOPS! Yuck, seaweed!',
  '“Figgy, Figgy, what do you see?” “I see a flamingo! It stands on one leg. I can do that!” Wobble… SPLASH! He falls in the water. OOPS!',
  '“You could ask them how to do it first,” says {name}. “No,” says Figgy. “I just copy! It’s faster.”',
  '“Figgy, Figgy, what do you see?” “I see three otters in a boat! Some stars fell in the sea. They’re catching them!”',
  'Slipsy the otter shows the others how to throw the net. “Hold it here. Twist it there. Now let go!”',
  'The otters throw the net. Swish! It opens up wide. They pull it in, and it’s full of stars!',
  'The otters hang up the net. They go to eat lunch. “Don’t touch the net!” says Slipsy.',
  '“Figgy, Figgy, what do you see?” “I see a net! I can do that!” “Wait!” says {name}. But Figgy doesn’t wait.',
  'Figgy spins the net round and round, over his head. It goes round and round Figgy too! OOPS! He’s all wrapped up!',
  'Figgy can’t stop. He rolls and rolls and rolls… SPLASH! He falls into the sea, still in the net! His sunglasses fall in too!',
  'Here come the otters! They pull and pull. Heave! Figgy is safe!',
  '“I copied you,” says Figgy. “But I didn’t know how to do it.” “Next time, ask us,” says Slipsy. “We’ll teach you.”',
  'So Figgy asks. The otters show him how to hold it, and he tries and tries. Then he throws it. Swish! He gets one little star!',
  '“{name}, {name}, what do you see?” “I see Slipsy! She’s wearing your sunglasses! Now the otter is a copycat too!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Figgy Wobblethorpe, a long-armed monkey with heart-shaped sunglasses. Figgy copies everything. Today {name} is on Pebblesnap Pier with Figgy.',
  '“Figgy, Figgy, what do you see?” “I see a crab walking sideways. I can do that!” Sideways, sideways… BONK. OOPS!',
  '“Figgy, Figgy, what do you see?” “I see a pelican scooping. I can do that!” Scoop… OOPS! A mouthful of seaweed.',
  '“Figgy, Figgy, what do you see?” “I see a flamingo on one leg. I can do that!” Wobble, wobble… OOPS! Into a bucket.',
  '“Maybe ask how first?” says {name}. “Nah,” says Figgy, wringing out a sock. “Copying is quicker. I can do anything!”',
  '“Figgy, Figgy, what do you see?” “I see three otters in a boat, fishing for stars that fell in the bay last night!”',
  'Captain Slipsy Dripp shows her sisters the way. “Hold here. Twist there. Let go… now!” Figgy copies, with nothing in his paws.',
  'So the otters throw their big net. Swish! It opens wide like a pancake. Up come the stars, jiggling. “Got you,” laughs Slipsy.',
  'The otters hang the net on the pier rail and go off for seaweed sandwiches. “Back soon! Don’t touch the net!”',
  '“Figgy, Figgy, what do you see?” “I see a net, and nobody using it. I can do that!” “Wait!” says {name}.',
  'Figgy swirls the net round and round his head, just like the otters did. Round and round… and round Figgy. OOPS!',
  'Figgy is wrapped up like a parcel. Roll, roll, roll… SPLASH! The net’s corks bob in the bay. So does one soggy monkey.',
  '{name} throws the red life ring and shouts for the otters. They come running. Everyone pulls the rope. Heave! Out comes Figgy, dripping.',
  '“Copying isn’t the same as knowing how,” sniffs Figgy. “Nets take learning,” says Slipsy kindly. “Ask first. Then learn. Then do.”',
  'So Figgy asks. The otters show him: hold here, twist there, let go now. Figgy practices. Then Figgy throws. Swish! One little star!',
  'And tangled in the net with the star are Figgy’s lost sunglasses! Slipsy tries them on. “{name}, {name}, what do you see?” “A copycat otter!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Figgy Wobblethorpe, a long-armed monkey in striped dungarees and heart-shaped sunglasses. Figgy copies everything anybody does. Today {name} is on Pebblesnap Pier with Figgy, and the sea is bright and blue.',
  '“Figgy, Figgy, what do you see?” “I see a crab walking sideways. I can do that!” Sideways, sideways, sideways… BONK. Right into a lamppost. OOPS!',
  '“Figgy, Figgy, what do you see?” “I see a pelican scooping up lunch. I can do that!” Figgy scoops with a big wide mouth… OOPS! A mouthful of seaweed.',
  '“Figgy, Figgy, what do you see?” “I see a flamingo standing on one leg. I can do that!” Wobble, wobble, wobble… OOPS! Straight into a bucket of sea water.',
  '“Maybe ask how first?” says {name}. “Nah,” says Figgy, wringing out one sock. “Copying is much quicker than asking. Watch me. I can do anything!”',
  '“Figgy, Figgy, what do you see?” “I see three otters in a little boat called the Wet Whisker. They’re fishing for the stars that fell into the bay last night!”',
  'Captain Slipsy Dripp shows her sisters the way, very slowly. “Hold here. Twist there. Let go… now!” Up on the pier, Figgy copies every move, with nothing at all in his paws.',
  'So the otters throw their big net. Swish! It opens wide in the air like a pancake. Up come the stars, jiggling and wiggling. “Got you,” laughs Slipsy. “Gently does it.”',
  'The otters tie up the Wet Whisker, hang their net on the pier rail and waddle off for seaweed sandwiches. “Back soon!” calls Slipsy. “Don’t touch the net!”',
  '“Figgy, Figgy, what do you see?” “I see a net, and nobody using it. I can do that!” “Wait!” says {name}. “Slipsy said…” But Figgy is already lifting it.',
  'Figgy swirls the net round and round his head, just like the otters did. Round and round… and round and round Figgy. OOPS! Now the net has caught a monkey.',
  'Figgy is wrapped up like a birthday parcel. Roll, roll, roll… SPLASH! The net’s round corks bob in the bay, and so does one soggy, very surprised monkey.',
  '{name} throws the red life ring and shouts for the otters, who come running with their sandwiches. Everyone pulls the rope together. Heave! Out comes Figgy, dripping.',
  '“Copying isn’t the same as knowing how,” sniffs Figgy, with seaweed on one ear. “Nets take learning,” says Slipsy kindly. “Ask first. Then learn. Then do.”',
  'So Figgy asks. The otters show him slowly: hold here, twist there, let go now. Figgy practices ten times on the pier. Then Figgy throws. Swish! One little star!',
  'And tangled in the net with the star are Figgy’s sunglasses, lost in the splash! Slipsy tries them on. “{name}, {name}, what do you see?” “I see a copycat otter!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Figgy Wobblethorpe, a long-armed, long-tailed monkey in striped dungarees and heart-shaped sunglasses. Figgy copies everything anybody does. Today {name} is on Pebblesnap Pier with Figgy, and the sea is bright and blue.',
  '“Figgy, Figgy, what do you see?” “I see a crab walking sideways. I can do that!” Sideways, sideways, sideways, very fast… BONK. Right into a lamppost. OOPS!',
  '“Figgy, Figgy, what do you see?” “I see a pelican scooping up lunch. I can do that!” Figgy scoops with a big, wide, pelican mouth… OOPS! A mouthful of slimy seaweed.',
  '“Figgy, Figgy, what do you see?” “I see a flamingo standing on one leg. I can do that!” Wobble, wobble, wobble, wobble… OOPS! Straight into a bucket of sea water.',
  '“Maybe ask how first?” says {name}. “Nah,” says Figgy, wringing out one soggy sock. “Copying is much quicker than asking. Watch me, I can do anything at all!”',
  '“Figgy, Figgy, what do you see?” “I see three otters in a little boat called the Wet Whisker. They’re fishing for the stars that fell into the bay last night, so the lighthouse can hang them back up!”',
  'Captain Slipsy Dripp shows her sisters the way, very slowly, because nets are tricky. “Hold here. Twist there. Let go… now!” Up on the pier, Figgy copies every move, with nothing at all in his paws.',
  'So the otters throw their big net. Swish! It opens wide in the air like a pancake and drops softly. Up come the stars, jiggling and wiggling. “Got you,” laughs Slipsy. “Gently does it.”',
  'The otters tie up the Wet Whisker, hang their net neatly on the pier rail and waddle off for seaweed sandwiches. “Back soon!” calls Slipsy over her shoulder. “Don’t touch the net!”',
  '“Figgy, Figgy, what do you see?” “I see a net, and nobody using it. I can do that!” “Wait!” says {name}. “Slipsy said not to…” But Figgy is already lifting it off the rail.',
  'Figgy swirls the net round and round his head, just like the otters did. Round and round… and round and round and round Figgy. OOPS! Now the net has caught one monkey.',
  'Figgy is wrapped up as tight as a birthday parcel. Roll, roll, roll, down the pier… SPLASH! The net’s round corks bob in the bay, and so does one soggy, very surprised monkey.',
  '{name} throws the red life ring and shouts for the otters, who come running with sandwiches still in their paws. Everyone pulls the rope together. Heave! Heave! Out comes Figgy, dripping.',
  '“Copying isn’t the same as knowing how,” sniffs Figgy, with seaweed dangling from one ear. “Nets take learning,” says Slipsy kindly, unknotting him. “Ask first. Then learn. Then do.”',
  'So Figgy asks, properly. The otters show him slowly: hold here, twist there, let go now. Figgy practices ten times on the dry pier. Then Figgy throws, out over the water. Swish! One little star!',
  'And tangled in the net with the star are Figgy’s heart-shaped sunglasses, lost in the big splash! Slipsy tries them on. “{name}, {name}, what do you see?” “I see a copycat otter!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Figgy Wobblethorpe, a long-armed, long-tailed monkey in striped dungarees (one strap always undone) and heart-shaped sunglasses. Figgy copies everything anybody does. Today {name} is on Pebblesnap Pier with Figgy, and the sea is bright and blue.',
  '“Figgy, Figgy, what do you see?” “I see a crab walking sideways. I can do that!” Sideways, sideways, sideways, faster and faster… BONK. Right into a lamppost. The crab shakes its head. OOPS!',
  '“Figgy, Figgy, what do you see?” “I see a pelican scooping up lunch. I can do that!” Figgy scoops with a big, wide, pelican-shaped mouth… OOPS! A mouthful of slimy green seaweed.',
  '“Figgy, Figgy, what do you see?” “I see a flamingo standing elegantly on one leg. I can do that!” Wobble, wobble, wobble, wobble… OOPS! Straight into a bucket of cold sea water.',
  '“Maybe ask how first?” says {name}. “Nah,” says Figgy, wringing out one soggy sock. “Copying is much quicker than asking silly questions. Watch me, I can do absolutely anything at all!”',
  '“Figgy, Figgy, what do you see?” “I see three otters in a little boat called the Wet Whisker. They’re fishing for the stars that fell into the bay last night, so the lighthouse can hang them back up!”',
  'Captain Slipsy Dripp shows her sisters the way, very slowly, because nets are trickier than they look. “Hold here. Twist there. Let go… now!” Up on the pier, Figgy copies every single move, with nothing at all in his paws.',
  'So the otters throw their big net. Swish! It opens wide in the air like a pancake and drops softly over the water. Up come the stars, jiggling and wiggling and yawning. “Got you,” laughs Slipsy. “Gently does it.”',
  'The otters tie up the Wet Whisker, hang their net neatly on the pier rail and waddle off for seaweed sandwiches. “Back soon!” calls Slipsy over her shoulder. “And nobody touch the net!”',
  '“Figgy, Figgy, what do you see?” “I see a net, and nobody using it. I can do that!” “Wait!” says {name}. “Slipsy said not to…” But Figgy is already lifting it off the rail with a grin.',
  'Figgy swirls the net round and round his head, just like the otters did. Round and round… and round and round and round and round Figgy. OOPS! Now the net has caught one monkey, and nothing else.',
  'Figgy is wrapped up as tight as a birthday parcel. Roll, roll, roll, all the way down the pier… SPLASH! The net’s round corks bob on the bay, and so does one soggy, very surprised, slightly grumpy monkey.',
  '{name} throws the red life ring and shouts for the otters, who come running with sandwiches still in their paws. Everyone pulls the rope together, otters, pelican and crab. Heave! Heave! Out comes Figgy, dripping.',
  '“Copying isn’t the same as knowing how,” sniffs Figgy, with seaweed dangling from one ear like an earring. “Nets take learning,” says Slipsy kindly, unknotting him. “Ask first. Then learn. Then do. In that order.”',
  'So Figgy asks, properly, with a please. The otters show him slowly: hold here, twist there, let go now. Figgy practices ten times on the dry pier. Then Figgy throws, out over the water. Swish! One little star!',
  'And tangled in the net with the star are Figgy’s heart-shaped sunglasses, lost in the big splash! Slipsy tries them on and strikes a pose. “{name}, {name}, what do you see?” “I see a copycat otter!”',
];

export default {
  id: 'figgy-wobblethorpe-can-do-that',
  title: 'Figgy Wobblethorpe Can Do That (OOPS)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'repeat-predict',
  touches: ['shout-along', 'oops-to-wow'],
  source: { tale: 'The Monkey and the Fishermen', origin: "Aesop's Fables (Townsend no. 135)" },
  blurb:
    'Figgy the monkey copies a crab, a pelican and a flamingo (OOPS, OOPS, OOPS). Then the star-fishing otters leave their net on the pier. {name} can guess what Figgy sees next, and what happens after that. Luckily, the otters know how to fish a monkey out.',
  lesson: 'Copying isn’t the same as knowing how. Ask first, then learn, then do.',
  artStyle:
    'Bright cut-paper collage with torn-paper waves, painted tissue skies and bold, chunky shapes, like a seaside picture book you can almost touch. Pebblesnap Pier is a long wooden pier with a red-and-white striped lighthouse at the end, old lampposts, bait buckets and a pier rail, over a turquoise bay where small, pale-yellow five-pointed stars with sleepy faces bob on the water. Palette: turquoise, sandy cream, coral red and lemon yellow. Figgy Wobblethorpe is a skinny, long-armed, long-tailed caramel-brown spider monkey in blue-and-white striped dungarees with one strap always undone, and pink heart-shaped sunglasses on his head until the splash (then gone until the last page); he copies poses with a huge proud grin. Captain Slipsy Dripp is a stout brown otter in a yellow sou’wester and yellow raincoat with a coil of rope over one shoulder; her sisters Biddy and Bunty are smaller otters in matching yellow. Their boat, the Wet Whisker, is a round blue rowing boat with its name painted on the side. The net is brown with round orange corks. A crab, a pelican and a flamingo reappear to help pull at the end.',
  scenes: [
    'Pebblesnap Pier on a bright day: the child and Figgy the monkey in striped dungarees and heart sunglasses, the striped lighthouse behind.',
    'Figgy scuttling sideways beside a crab and bonking into a lamppost; the crab shaking its head.',
    'Figgy copying a pelican’s scoop and coming up with a beard of seaweed; the pelican unimpressed.',
    'Figgy wobbling on one leg next to an elegant flamingo, toppling into a bucket of sea water.',
    'Figgy wringing out a sock and grinning; the child looking doubtful.',
    'Three otters in yellow raincoats in a round blue boat called the Wet Whisker, sleepy-faced stars bobbing around them.',
    'Captain Slipsy in the boat showing her sisters how to hold and twist the net; up on the pier Figgy copying the moves with empty paws.',
    'The net flying open like a pancake; stars jiggling and dancing in it; Slipsy laughing.',
    'The net hung on the pier rail; the otters waddling away with sandwiches, Slipsy wagging a warning finger over her shoulder.',
    'Figgy lifting the net with a big grin; the child reaching out, saying wait.',
    'Figgy swirling the net round his head, wrapping himself up round and round.',
    'Figgy rolled up like a parcel splashing into the bay, orange corks bobbing; heart sunglasses flying off.',
    'The child throwing a red life ring; otters, crab, pelican and flamingo pulling the rope together.',
    'A dripping Figgy with seaweed on one ear while Slipsy kindly unknots the net.',
    'The otters showing Figgy how to hold and twist the net; Figgy throwing it properly and catching one little star.',
    'Slipsy wearing Figgy’s heart sunglasses and striking a pose; Figgy laughing; the star smiling in the net.',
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
      ask: 'Figgy is dripping wet. What should {name} hand over: a towel, or a sunny spot on the pier?',
      options: [
        {
          icon: '🧺',
          label: 'A towel',
          line: '{name} hands Figgy a towel. Figgy rubs, and fluffs up like a dandelion.',
        },
        {
          icon: '☀️',
          label: 'A sunny spot',
          line: '{name} finds a sunny spot. Figgy steams gently, like a teapot.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Figgy is bobbing in the bay! Who should {name} call for help first: the otters, or the pelican?',
      options: [
        {
          icon: '🦦',
          label: 'The otters',
          line: '“Otters! Come quick!” calls {name}. And here comes everybody.',
        },
        {
          icon: '🐦',
          label: 'The pelican',
          line: '“Pelican! Help!” calls {name}. The pelican flaps off to fetch everybody.',
        },
      ],
    },
  ],
} satisfies StarterStory;
