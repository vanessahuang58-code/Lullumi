import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, hares, {name}!',
  'Pinecone falls. BONK!',
  'Whistle. PHWEEP!',
  'Carrot. Drop! Oh no!',
  'Trip! Oof! Socks!',
  'Twins. Boing! Boing!',
  'Everyone, RUN!',
  'Run, run, run!',
  'Frogs! PLOP! PLOP!',
  'Stop, {name}!',
  'Scared of US?',
  'Squashed pads!',
  'Oh. Sorry, frogs.',
  'A pinecone?',
  'Fix the pads.',
  'Count to three.',
  'BONK! Just a pinecone.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} brings a picnic to a hill where some hares live. They’re scared of everything! Esme has a whistle. She blows it when she hears a noise.',
  'This is the pinecone that fell out of the tree. BONK!',
  'This is Esme. She heard the pinecone, and she got scared. So she blew her whistle! PHWEEP!',
  'This is Hobb. He heard the whistle, and he got scared. So he dropped his carrot!',
  'This is Ellery. He didn’t see the carrot. So he tripped on it! Oof!',
  'These are the twins. They saw Ellery fall, and they got scared. So they jumped way up! Boing!',
  '“Everything here is so scary!” say all the hares. “Let’s run away and never come back!”',
  'They all run down the hill. They run and run, all the way to the pond.',
  'PLOP! PLOP! PLOP! Some frogs jump into the water to hide.',
  '“Stop!” shouts {name}. “Look at the frogs!” The hares stop so fast that they all bump into each other.',
  'Esme looks at the frogs. “They’re hiding from US!” she says. “Nobody was ever scared of us before!”',
  'A frog pops up. “You’re big, and you run too fast!” he says. “You step on our lily pads!”',
  '“We’re so sorry,” say the hares. Then they think about it. Someone is even more scared than they are. Maybe they’re a little bit brave!',
  '“What scared you first?” asks {name}. The hares think back. “It was just… a pinecone!” They all laugh.',
  'The hares help the frogs fix their lily pads. “We’ll hop softly from now on,” they say.',
  'Then they go back home. Esme has a new rule. “Count to three before you blow the whistle! Then look and see what it is.”',
  'BONK! Esme counts. One, two, three. She looks. “It’s just a pinecone!” she says. “Sorry!” says a squirrel up in the tree.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} visits Pickwhistle Hill, home of the jumpiest hares. Esme Flitterbank is the Lookout. She blows her whistle at everything.',
  'This is the pinecone that fell on Pickwhistle Hill. BONK!',
  'This is Esme, who blew the whistle at the pinecone that fell on the hill. PHWEEP!',
  'This is Hobb, who dropped his carrot at the whistle that Esme blew at the pinecone that fell on the hill.',
  'This is Ellery, who tripped on the carrot that Hobb dropped at the whistle that Esme blew at the pinecone. Oof!',
  'These are the twins, who jumped at Ellery, who tripped on the carrot, that Hobb dropped at the whistle, that Esme blew at the pinecone!',
  '“That’s it!” cry all the hares. “Everything scares us! Let’s leave Pickwhistle Hill forever!”',
  'They pack in a hurry. Hobb packs only carrots. Esme packs three spare whistles. Then they run, all the way down to the pond.',
  'PLOP! PLOP! PLOP! The frogs on the bank leap into the water and hide.',
  '{name} shouts, “Stop! Look at the frogs!” The hares skid, bump, and topple into one big furry heap.',
  'Esme sits up, blinking. “The frogs are scared of… US? Nobody has ever been scared of us!”',
  'An old frog pops up with a squashed lily pad. “When big ones stampede, little ones get squashed!”',
  'The hares feel sorry. Then they feel something new. “We’re not the most scared after all,” says Hobb. “Hmm. We’re a bit brave!”',
  '{name} asks, “What scared you first?” The hares tell it backwards: twins, Ellery, carrot, whistle… and a pinecone. They laugh.',
  'The hares help the frogs fix every lily pad. They promise to hop softly by the pond from now on.',
  'Back on the hill, Esme makes a new rule: “Count to three before you whistle.”',
  'BONK! Another pinecone. Esme counts. One, two, three. “Just a pinecone.” Up in the tree, a squirrel squeaks, “Sorry!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is having a picnic on Pickwhistle Hill, home of the jumpiest hares in the world. Esme Flitterbank is the Hill Lookout. She wears a silver whistle and blows it at everything.',
  'This is the pinecone, brown and knobbly, that fell from the tall pine on Pickwhistle Hill. BONK! It lands right beside the picnic.',
  'This is Esme, who blew the whistle at the pinecone that fell on Pickwhistle Hill. PHWEEP! PHWEEP! PHWEEEEEP! Every ear on the hill stands straight up.',
  'This is Hobb, who dropped his carrot at the whistle that Esme blew at the pinecone that fell on Pickwhistle Hill. “My lunch!” he wails.',
  'This is Ellery, who tripped on the carrot that Hobb dropped at the whistle that Esme blew at the pinecone that fell on Pickwhistle Hill. Oof! Odd socks everywhere!',
  'These are the Quickfoot twins, who jumped at Ellery, who tripped on the carrot, that Hobb dropped at the whistle, that Esme blew at the pinecone, that fell on Pickwhistle Hill! Boing! Boing!',
  '“That’s it!” cry all the hares together. “Everything scares us! Pinecones, whistles, carrots, each other! Let’s leave Pickwhistle Hill forever!”',
  'They pack in a hurry. Hobb packs only carrots. Esme packs three spare whistles. Then off they run, thumpety-thump, all the way down to Mudlark Pond.',
  'PLOP! PLOP! PLOP! Every frog on the bank leaps into the water and hides under a lily pad, with only two goggly eyes peeking out.',
  '{name} shouts, “Stop! Look at the frogs!” The hares skid, bump into each other, and topple into one big, furry, wobbly heap.',
  'Esme sits up on top of the heap, blinking. “The frogs are scared of… US? But nobody has ever been scared of us before!”',
  'Old Mudlark the frog pops up, holding a squashed lily pad. “When you big ones stampede, we little ones get squashed. Every single time!”',
  'The hares feel sorry. Then they feel something new. “We’re not the most scared creatures after all,” says Hobb slowly. “Hmm. Maybe we’re a little bit brave!”',
  '{name} asks, “What scared you in the first place?” The hares tell it backwards: the twins, Ellery, the carrot, the whistle… and a pinecone. Everybody laughs.',
  'The hares help the frogs fix every bent lily pad. They promise to hop softly, softly, whenever they pass Mudlark Pond. The frogs croak a thank you.',
  'Back on the hill, Esme makes a new rule for Lookouts: “Count to three before you whistle. Then look. Then decide.”',
  'BONK! Another pinecone. Esme lifts the whistle… and counts. One, two, three. “Just a pinecone.” Up in the pine tree, a small squirrel squeaks, “Sorry! Whistles scare me!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is having a picnic on Pickwhistle Hill, home of the jumpiest hares in the whole world. Esme Flitterbank is the Hill Lookout. She wears a silver whistle on a ribbon and blows it at absolutely everything.',
  'This is the pinecone, brown and knobbly, that fell from the tall pine tree on Pickwhistle Hill. BONK! It lands right beside the picnic, next to the jam sandwiches.',
  'This is Esme, who blew the whistle at the pinecone that fell on Pickwhistle Hill. PHWEEP! PHWEEP! PHWEEEEEP! Every single ear on the hill stands straight up like a flagpole.',
  'This is Hobb, who dropped his carrot at the whistle that Esme blew at the pinecone that fell on Pickwhistle Hill. “My lunch!” he wails. “My lovely crunchy lunch!”',
  'This is Ellery, who tripped on the carrot that Hobb dropped at the whistle that Esme blew at the pinecone that fell on Pickwhistle Hill. Oof! Up go Ellery’s legs. Odd socks everywhere!',
  'These are the Quickfoot twins, who jumped at Ellery, who tripped on the carrot, that Hobb dropped at the whistle, that Esme blew at the pinecone, that fell on Pickwhistle Hill! Boing! Boing! Boing!',
  '“That’s it!” cry all the hares together. “Everything scares us! Pinecones, whistles, carrots, even each other! Let’s leave Pickwhistle Hill and never, ever come back!”',
  'They pack in a terrible hurry. Hobb packs only carrots. Esme packs three spare whistles. Then off they run, thumpety-thump, past the picnic and the pine tree, all the way down to Mudlark Pond.',
  'PLOP! PLOP! PLOP! Every frog on the muddy bank leaps into the water and hides under a lily pad, with only two goggly eyes peeking out.',
  '{name} shouts, “Stop! Look at the frogs!” The hares skid, bump into each other, and topple into one big, furry, wobbly heap, with Hobb’s carrots on top.',
  'Esme sits up on top of the heap, blinking. “The frogs are scared of… US? But nobody has ever been scared of us before. Not once!”',
  'Old Mudlark the frog pops up, holding a squashed lily pad. “Whenever you big ones stampede past, we little ones get squashed flat. Big ones bump, little ones get bumped!”',
  'The hares look at the squashed pad and feel sorry. Then they feel something new and fizzy. “We’re not the most scared creatures after all,” says Hobb slowly. “Hmm. Maybe we’re a little bit brave!”',
  '{name} asks, “What scared you in the first place?” The hares tell it all backwards: the twins, Ellery, the carrot, the whistle… and one pinecone. Everybody laughs.',
  'The hares help the frogs straighten every bent lily pad. They promise to hop softly, softly, on tiptoe, whenever they pass Mudlark Pond. The frogs croak a grateful thank you.',
  'Back on the hill, Esme makes a brand-new rule for Lookouts: “Count to three before you whistle. Then look. Then decide.” The hares all nod.',
  'BONK! Another pinecone. Esme lifts the whistle… and counts. One, two, three. “Just a pinecone.” Up in the pine tree, a small red squirrel squeaks, “Sorry! I dropped it! Whistles scare me!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is having a picnic on Pickwhistle Hill, home of the jumpiest hares in the whole world. Esme Flitterbank is the Hill Lookout. She wears a silver whistle on a ribbon and blows it at absolutely everything: clouds, beetles, even her own shadow.',
  'This is the pinecone, brown and knobbly and rather sticky, that fell from the tall pine tree on Pickwhistle Hill. BONK! It lands right beside the picnic, between the jam sandwiches and the lemonade.',
  'This is Esme, who blew the whistle at the pinecone that fell on Pickwhistle Hill. PHWEEP! PHWEEP! PHWEEEEEP! Every single ear on the hill stands straight up like a flagpole.',
  'This is Hobb, who dropped his carrot at the whistle that Esme blew at the pinecone that fell on Pickwhistle Hill. “My lunch!” he wails, as it rolls away. “My lovely crunchy lunch!”',
  'This is Ellery, who tripped on the carrot that Hobb dropped at the whistle that Esme blew at the pinecone that fell on Pickwhistle Hill. Oof! Up go Ellery’s knobbly legs. Odd socks everywhere!',
  'These are the Quickfoot twins, who jumped at Ellery, who tripped on the carrot, that Hobb dropped at the whistle, that Esme blew at the pinecone, that fell on Pickwhistle Hill! Boing! Boing! Boing! Boing!',
  '“That’s it!” cry all the hares together, ears shaking. “Everything scares us! Pinecones, whistles, carrots, even each other! We’re leaving Pickwhistle Hill, and we are never, ever coming back!”',
  'They pack in a terrible hurry. Hobb packs only carrots. Esme packs three spare whistles and a fourth in case. Then off they run, thumpety-thump, past the picnic and the pine tree and the startled cows, all the way down to Mudlark Pond.',
  'PLOP! PLOP! PLOP! PLOP! In a flash, every frog on the muddy bank leaps into the water and hides under a lily pad, with only two goggly eyes and a trembling chin peeking out.',
  '{name} shouts, “Stop! Look at the frogs!” The hares skid, bump into each other, and topple into one big, furry, wobbly heap, with Hobb’s carrots balanced on top like candles.',
  'Esme sits up on top of the heap, blinking, with a carrot in her ear. “The frogs are scared of… US? But nobody has ever been scared of us before. Not once, not ever, not even a beetle!”',
  'Old Mudlark the frog pops up, holding a squashed lily pad. “Whenever you big ones stampede past, we little ones get squashed flat as pancakes. Big ones bump, and little ones get bumped. Every single time!”',
  'The hares look at the squashed lily pad and feel truly sorry. Then they feel something new and fizzy in their tummies. “We’re not the most scared creatures in the world after all,” says Hobb slowly. “Hmm. Maybe we’re a little bit brave!”',
  '{name} asks, “What scared you in the first place?” So the hares tell it all backwards: the twins, Ellery, the carrot, the whistle… and one small pinecone. Everybody laughs until their ears wobble.',
  'The hares help the frogs straighten every bent lily pad on the pond. They promise to hop softly, softly, on the very tips of their toes, whenever they pass Mudlark Pond. The frogs croak a grateful thank you, all in tune.',
  'Back on the hill, Esme makes a brand-new rule for Lookouts: “Count to three before you whistle. Then look. Then decide.” She writes it on a leaf and pins it to the tallest pine, where every hare can read it.',
  'BONK! Another pinecone. Esme lifts the whistle… and counts. One, two, three. “Just a pinecone.” Up in the pine tree, a small red squirrel squeaks, “Sorry! I dropped it! Whistles scare me!” So that is who started it all: a squirrel scared of a whistle.',
];

export default {
  id: 'esme-flitterbank-blows-the-whistle',
  title: 'Esme Flitterbank Blows the Whistle (PHWEEP!)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'cumulative',
  touches: ['pile-up', 'feelings-strategy'],
  source: {
    tale: 'The Hares and the Frogs',
    origin: "Aesop's Fables (Townsend no. 134)",
  },
  blurb:
    'This is the pinecone that fell on the hill, and the whistle Esme blew at the pinecone, and the carrot Hobb dropped at the whistle… until a whole hill of jumpy hares runs away forever. Then {name} spots the frogs, who are even more scared of the hares.',
  lesson: 'Everybody is scared of something, and you are braver than you think.',
  artStyle:
    'Bright, busy cut-paper collage with torn-edge grass, painted tissue skies and pencil-line details, in spring greens, buttercup yellow, pond teal and pinecone brown; each cumulative page adds the new character to a growing chain drawn across the spread, so the reader can trace pinecone to whistle to carrot to twins. Esme Flitterbank is a tall, lean brown hare with long black-tipped ears, a lilac waistcoat and a silver whistle on a pink ribbon, cheeks always puffed ready to blow. Hobb is a plump grey hare with a carrot always in his paw. Ellery is a gangly sandy hare with knobbly knees and odd socks. The Quickfoot twins are two small white hares in matching striped jumpers, always mid-jump. Old Mudlark is a wide, wise green frog with spotted cheeks and a lily-pad umbrella. A tiny red squirrel hides high in the pine tree. The child has a checked picnic blanket and a basket. Lively, funny and warm.',
  scenes: [
    'A picnic on Pickwhistle Hill: the child unpacking a basket under a tall pine; hares peeking from burrows; Esme on a stump with her whistle.',
    'A single pinecone bonking onto the grass, with a tiny star of impact; a red tail just visible high in the pine.',
    'Esme blowing her whistle so hard her cheeks balloon; PHWEEP lines spreading out; the pinecone in the corner of the chain.',
    'Hobb leaping, his carrot spinning out of his paw; the chain now pinecone, whistle, carrot.',
    'Ellery tripping over the carrot, odd socks in the air.',
    'The Quickfoot twins springing straight up at the sight of Ellery; the whole chain drawn across the page.',
    'The entire hill of hares shouting together, paws raised, with bundles and suitcases appearing.',
    'Hares stampeding downhill: Hobb with a sack of carrots, Esme with whistles round her neck, the child running after them.',
    'Mudlark Pond: frogs leaping in all directions, PLOP PLOP PLOP, goggly eyes peeking from under lily pads.',
    'The child holding up a hand; hares skidding into one tall wobbly heap, carrots balanced on top.',
    'Esme sitting on top of the heap, astonished, pointing at the hiding frogs.',
    'Old Mudlark rising from the water holding a squashed, bent lily pad; footprints in the mud bank.',
    'The hares sitting up straighter, a little proud and a little sorry; Hobb thinking with a paw on his chin.',
    'The hares telling the story backwards, the chain drawn in reverse ending at one small pinecone; everyone laughing, frogs too.',
    'Hares on tiptoe helping straighten lily pads; frogs croaking a chorus of thanks.',
    'Back on the hill: Esme pinning a leaf with the new rule to the pine tree; the child cheering.',
    'Another pinecone falling; Esme holding the whistle and counting on her fingers; a small red squirrel in the branches with paws over its ears.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'Where should {name} spread the picnic blanket: under the big pine tree, or by the burrows?',
      options: [
        {
          icon: '🌲',
          label: 'Under the pine tree',
          line: '{name} spreads the blanket under the big pine tree.',
        },
        {
          icon: '🐇',
          label: 'By the burrows',
          line: '{name} spreads the blanket by the burrows.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'How should {name} help the frogs: straighten the bent lily pads, or float in new ones?',
      options: [
        {
          icon: '🪷',
          label: 'Straighten the pads',
          line: '{name} straightens a bent lily pad.',
        },
        {
          icon: '🍃',
          label: 'Float in new ones',
          line: '{name} floats a new lily pad onto the pond.',
        },
      ],
    },
  ],
} satisfies StarterStory;
