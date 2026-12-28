import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Step 1, {name}!',
  'Rules. Munch!',
  'Whizzleby. Tick, tock.',
  'SQUEAK, squeak!',
  'Go, Whizzleby!',
  'Shh! SQUEAK!',
  'Zigzag! SPLOT!',
  'Bow. Yawn.',
  'Faster, Dunstable!',
  'Wheel rolls away!',
  'Flop.',
  'Ha ha, Peg!',
  'Late, Whizzleby?',
  'Happy birthday, Granny!',
  'All for Granny!',
  'Cake trolley!',
  'Step 12: Cake!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Dunstable. I’m a big dog, and this is my book! Step 1: Have long legs, and get {name} to help.',
  'Step 2: Read the rules. Peg the goat will help. It’s a race. I have to tag the hare before she gets to the gate.',
  'Step 3: Pick a small hare. This is Whizzleby. She’s holding a present, and she keeps looking at the clock. Hmm.',
  'Step 4: Bring a trolley, a little cart, for all your prizes! SQUEAK, squeak! “Can you have a trolley in a race?” asks {name}.',
  'Step 5: Go! Whizzleby runs off so fast. But Dunstable stops. He wants to think about what he’ll say when he wins!',
  'Step 6: Be quiet, so she can’t hear you. But the trolley goes SQUEAK! She hears it, and she jumps away.',
  'Step 7: Run in a line. But hares don’t! She goes this way and that way. Dunstable runs into the mud. SPLOT!',
  'Step 8: Look good. Dunstable is all muddy. He takes a bow for some sheep. One sheep yawns.',
  '“She’s in a hurry,” says {name}. “She keeps looking at the clock.” “Step 9: Go FASTER!” says Dunstable.',
  'They go up a hill. Squeak… squeak… Oh no! A wheel falls off the trolley. Dunstable can’t see the hare.',
  'Step 10: Lie down. “I don’t even like hares,” puffs Dunstable. Whizzleby runs through the gate. She won!',
  '“A tiny hare beat you!” laughs Peg. “I just wanted a prize,” says Dunstable. “Why did SHE run so fast?”',
  '{name} thinks about the clock and the present. “I know! She’s late for something! Let’s go and see.”',
  'They find the hare’s house. “HAPPY BIRTHDAY, GRANNY!” Inside the present is a ribbon. It says BEST GRANNY.',
  '“I ran to get a ribbon,” says Dunstable. “She ran to give one to her granny. That’s why she was so fast.”',
  'The birthday cake is too big for the little hares to carry. SQUEAK! The trolley can carry it!',
  '“Happy birthday, Granny!” says Dunstable. Step 11: Ask them why they run. Step 12: Eat cake!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'How to Catch a Hare, by Dunstable Flopjowl, Champion Hound. Step 1: Have long legs, flappy jowls, and {name} as your helper.',
  'Step 2: Learn the rules. Peg the goat reads them. “Tag the hare before the gate. And no…” Munch. She chewed them up.',
  'Step 3: Pick a small hare. Whizzleby Quickthistle hugs a lumpy parcel and keeps peeking at the clock. {name} notices.',
  'Step 4: Bring your ribbon trolley. SQUEAK, squeak! “Are trolleys allowed?” asks {name}. Peg chews. “Probably,” she says.',
  'Step 5: Go! Whizzleby shoots off. Dunstable stops to practise his speech. “I’d like to thank my legs…” Whizzleby is a dot.',
  'Step 6: Sneak up quietly. SQUEAK, squeak, goes the trolley. Whizzleby hears it and bounds away, parcel bouncing.',
  'Step 7: Run straight. But hares zigzag, left and right! Dunstable runs straight past, through a hedge, into mud. SPLOT.',
  'Step 8: Look impressive anyway. Dunstable drips and bows to some sheep. “Thank you, fans.” One sheep yawns.',
  'Each time the clock ticks, Whizzleby runs harder. “She’s in a hurry,” says {name}. “Step 9,” huffs Dunstable. “Go FASTER.”',
  'Up the hill he goes. Squeak… squeeeak. His legs wobble. A trolley wheel rolls away. Whizzleby is gone.',
  'Step 10: Lie down. Dunstable flops in the clover. “Hares are boring,” he pants. Whizzleby scoots through the gate.',
  'Peg laughs. “Beaten by a hare the size of a watering can!” Dunstable sniffs. “I ran for a ribbon. What did SHE run for?”',
  '{name} remembers the clock and the parcel. “Whizzleby is late for something,” says {name}. Dunstable looks curious, not cross.',
  'A burrow has bunting: “HAPPY BIRTHDAY, GRANNY!” Whizzleby gives her parcel. Inside is a tiny ribbon: BEST GRANNY.',
  'Granny pins it on. “I ran for a ribbon,” says Dunstable quietly. “Whizzleby ran for her granny. That’s why she was faster.”',
  'The carrot cake is too heavy for small hares. SQUEAK! In rolls the trolley, carrying cake instead of ribbons.',
  '“Thank you, Granny, for being worth running for,” says Dunstable. Peg eats a napkin. “Step 11: Ask why they run. Step 12: Cake.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'How to Catch a Hare, by Dunstable Flopjowl, Champion Hound (eleven ribbons). Step 1: Have long legs, flappy jowls and a squeaky ribbon trolley. And hire {name} as your helper.',
  'Step 2: Learn the rules. Old Peg Chewcrumb, the goat referee, reads them out. “Tag the hare before the Wobbly Gate. And no…” Munch. She has eaten the rest.',
  'Step 3: Pick a small hare. Whizzleby Quickthistle is no bigger than a watering can. She hugs a lumpy parcel and keeps peeking at the clock. {name} notices. Dunstable doesn’t.',
  'Step 4: Bring your trolley, ready for ribbon number twelve. SQUEAK, squeak! “Are trolleys allowed?” asks {name}. Peg chews. “The trolley rule was delicious,” she says.',
  'Step 5: Go! Whizzleby shoots off like a cork. Dunstable takes one grand stride, then stops to practise his speech. “I’d like to thank my legs, my jowls…” Whizzleby is a dot.',
  'Step 6: Sneak up quietly. SQUEAK, squeak, SQUEAK, goes the trolley across Thistledown Common. Whizzleby hears it three fields away and bounds off, parcel bouncing.',
  'Step 7: Run straight and fast. But hares zigzag, left, right, quick as a sneeze. Dunstable thunders straight past Whizzleby, through a hedge, into a muddy puddle. SPLOT.',
  'Step 8: Look impressive anyway. Dunstable drips and bows to some sheep. “Thank you, my fans.” One sheep yawns. Peg writes “HOUND: MUDDY” on a leaf, then eats it.',
  '{name} watches Whizzleby. Each time the clock ticks, she runs harder. “She’s in a hurry for something,” says {name}. “Never mind that,” huffs Dunstable. “Step 9: Go FASTER.”',
  'Up Bumblebrow Hill he goes, dragging his trolley. Squeak… squeeeak. His legs wobble. His jowls flap. A wheel pops off and rolls away. Whizzleby is over the top and gone.',
  'Step 10: Lie down in the clover. Dunstable flops on his back. “Hares are boring,” he pants. “Also small. Also zigzaggy.” Far away, Whizzleby scoots through the Wobbly Gate.',
  'Peg laughs till her beard wobbles. “Eleven ribbons, and beaten by a hare the size of a watering can!” Dunstable sniffs. “I only ran for a ribbon. What was SHE running for?”',
  '{name} remembers the clock and the lumpy parcel. “It’s nearly three o’clock,” says {name}. “Whizzleby is late for something.” Dunstable sits up, curious instead of cross.',
  'Past the Wobbly Gate, a burrow is hung with bunting: “HAPPY BIRTHDAY, GRANNY!” Whizzleby holds out her parcel. Inside is a tiny blue ribbon, stitched by paw. It says: BEST GRANNY.',
  'Granny Quickthistle pins it over her heart. Dunstable stares. “I ran for my twelfth ribbon,” he says quietly. “Whizzleby ran for her granny. No wonder she was faster.”',
  'But the birthday carrot cake is too heavy for small hares. SQUEAK, squeak! In rolls the trolley, on three wheels, carrying cake instead of ribbons. Dunstable clears his throat.',
  '“I’d like to thank Granny Quickthistle, for being worth running for.” Everyone cheers. Peg eats a napkin. New steps: “Step 11: Ask what they’re running for. Step 12: Cake.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'How to Catch a Hare, by Dunstable Flopjowl, Champion Hound (eleven ribbons). Step 1: Be a hound with long legs, flappy jowls and a squeaky ribbon trolley. Step 1b: Hire {name} as your Official Assistant.',
  'Step 2: Learn the rules. Old Peg Chewcrumb, the goat referee, reads the rule card. “Tag the hare before she reaches the Wobbly Gate. And absolutely no…” Munch. Munch. She has eaten the rest.',
  'Step 3: Choose a small hare. Here is Whizzleby Quickthistle, no bigger than a watering can, hugging a lumpy brown parcel. She keeps peeking at the town clock. {name} notices. Dunstable is polishing ribbons.',
  'Step 4: Bring your trolley, so ribbon number twelve goes on the very second you win. SQUEAK, squeak! “Are trolleys allowed?” asks {name}. Peg chews slowly. “The trolley rule was delicious,” she says.',
  'Step 5: Go! Whizzleby shoots off like a cork. Dunstable takes one grand stride, stops, and practises his victory speech. “I would like to thank my legs, my jowls, my trolley…” Whizzleby is a dot.',
  'Step 6: Sneak up quietly. Dunstable tiptoes across Thistledown Common. SQUEAK, squeak, SQUEAK, goes the trolley. Whizzleby hears him from three fields away and bounds off again, parcel bouncing.',
  'Step 7: Run straight and fast. Real fact: hares zigzag, sharp left, sharp right, quick as a sneeze. Dunstable thunders straight past Whizzleby, through a hedge, and into a muddy duck puddle. SPLOT.',
  'Step 8: Look impressive anyway. Dunstable climbs out, dripping, and bows to a field of sheep. “Thank you, my fans.” One sheep yawns. Peg writes “HOUND: MUDDY” on a leaf, then eats it.',
  '{name} is watching Whizzleby, not Dunstable. Every time the clock ticks, Whizzleby runs harder. “She’s in a hurry for something,” says {name}. “Irrelevant,” huffs Dunstable. “Step 9: Go FASTER.”',
  'So Dunstable goes faster, up Bumblebrow Hill, dragging his trolley. Squeak… squeeeak. His legs wobble. His jowls flap. A wheel pops off and rolls away down the hill. Whizzleby is over the top and gone.',
  'Step 10: Lie down in the clover. Dunstable flops onto his back. “I have decided,” he pants, “that hares are boring. Also small. Also zigzaggy.” Far away, Whizzleby scoots through the Wobbly Gate.',
  'Peg laughs so hard her beard wobbles. “Eleven ribbons, and beaten by a hare the size of a watering can!” Dunstable sniffs. “I only ran for a ribbon. But what was SHE running for?”',
  '{name} remembers the clock and the lumpy parcel. “It’s nearly three o’clock,” says {name}. “Whizzleby is late for something important.” Dunstable sits up. For once, he looks curious instead of cross.',
  'Beyond the Wobbly Gate is a burrow hung with bunting: “HAPPY BIRTHDAY, GRANNY QUICKTHISTLE!” Whizzleby, puffing, holds out her parcel. Inside is a tiny blue ribbon, stitched by paw. It says: BEST GRANNY.',
  'Granny’s whiskers tremble as she pins the ribbon over her heart. Dunstable stares at it. “I ran for my twelfth ribbon,” he says quietly. “Whizzleby ran for her granny. No wonder she was faster.”',
  'But the birthday carrot cake is far too heavy for small hares. SQUEAK, squeak! In rolls the trolley, wobbling on three wheels, carrying the cake instead of ribbons. Dunstable clears his throat for a brand-new speech.',
  '“I would like to thank Granny Quickthistle, for being worth running for.” Everyone cheers. Peg eats a napkin. Dunstable adds two steps to his guide: “Step 11: Ask what they’re running for. Step 12: Cake.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'How to Catch a Hare, by Dunstable Flopjowl, Champion Hound (eleven ribbons). Step 1: Be a hound with extremely long legs, jowls that flap like washing, and a squeaky trolley for your ribbons. Step 1b: Hire {name} as your Official Assistant.',
  'Step 2: Learn the rules. Old Peg Chewcrumb, the goat referee, reads the rule card aloud. “Tag the hare before she reaches the Wobbly Gate. And absolutely no…” Munch. Munch. She has eaten the rest. “Lovely card,” says Peg.',
  'Step 3: Choose a small, slow-looking hare. Here is Whizzleby Quickthistle, no bigger than a watering can, hugging a lumpy brown-paper parcel. She keeps peeking at the town clock. {name} notices. Dunstable does not. He is busy polishing his ribbons.',
  'Step 4: Bring your ribbon trolley, so ribbon number twelve goes on the shelf the very second you win. SQUEAK, squeak, SQUEAK. “Are trolleys allowed?” asks {name}. Peg chews thoughtfully. “The bit about trolleys was delicious,” she says.',
  'Step 5: Go! Whizzleby shoots off like a cork from a bottle. Dunstable takes one grand stride, stops, and practises his victory speech. “I would like to thank my legs, my jowls, and of course my trolley…” Whizzleby is already a dot.',
  'Step 6: Sneak up quietly. Dunstable tiptoes across Thistledown Common. SQUEAK, squeak, SQUEAK, goes the trolley. Whizzleby’s ears twitch. She hears him coming from three fields away, and off she bounds again, parcel bouncing.',
  'Step 7: Run in a straight line, very fast. Here is a real fact: hares zigzag, sharp left, sharp right, quick as a sneeze. Dunstable thunders straight on, past Whizzleby, through a hedge, and into a muddy duck puddle. SPLOT.',
  'Step 8: Look impressive anyway. Dunstable climbs out, drips, and bows to a field of sheep. “Thank you, thank you, my fans.” The sheep keep chewing. One of them yawns. Peg writes “HOUND: MUDDY” on a leaf, then eats the leaf.',
  'Meanwhile {name} is watching Whizzleby, not Dunstable. Every time the clock’s hand ticks, Whizzleby runs harder. Every time she glances at her parcel, she runs harder still. “She’s in a hurry for something,” says {name}. “Irrelevant,” huffs Dunstable. “Step 9: Go FASTER.”',
  'So Dunstable goes faster, up Bumblebrow Hill, dragging his trolley behind him. SQUEAK… squeak… squeeeak. His legs wobble. His jowls flap. A wheel pops off and rolls merrily down the hill without him. Whizzleby is over the top and gone.',
  'Step 10: Lie down in the clover. Dunstable flops onto his back with all four legs in the air. “I have decided,” he pants, “that hares are boring. Also small. Also extremely zigzaggy.” Far away, Whizzleby scoots through the Wobbly Gate.',
  'Peg trots up, laughing so hard her beard wobbles. “Eleven ribbons, and beaten by a hare the size of a watering can!” Dunstable sniffs. “I was only running for a ribbon,” he says. “But she was running for… what WAS she running for?”',
  '{name} remembers the clock and the lumpy parcel. “It’s nearly three o’clock,” says {name}. “I think Whizzleby is late for something important.” Dunstable sits up. His jowls stop flapping. For the first time all day, he looks curious instead of cross.',
  'Beyond the Wobbly Gate is a cosy burrow strung with paper bunting: “HAPPY BIRTHDAY, GRANNY QUICKTHISTLE!” Whizzleby, still out of breath, holds out her parcel. Inside is a tiny blue ribbon, stitched by paw, a bit wonky. It says: BEST GRANNY.',
  'Granny Quickthistle’s whiskers tremble. She pins the ribbon on, right over her heart. Dunstable looks at it for a long time. “I ran for my twelfth ribbon,” he says quietly. “Whizzleby ran for her granny. No wonder she was faster.”',
  'But the birthday carrot cake is far too heavy for small hares to carry. SQUEAK, squeak! In rolls the trolley, wobbling on three wheels, with the cake on top instead of ribbons. Dunstable clears his throat and gives his speech, a brand-new one.',
  '“I would like to thank Granny Quickthistle, for being worth running for.” Everyone cheers. Peg eats a napkin. And Dunstable adds two final steps to his guide: “Step 11: Before you chase anything, ask what it is running for. Step 12: Cake.”',
];

export default {
  id: 'how-to-catch-a-hare-by-dunstable-flopjowl',
  title: 'How to Catch a Hare, by Dunstable Flopjowl (Eleven Ribbons)',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'how-to',
  touches: ['grumpy-heart', 'small-outsmarts-big'],
  source: { tale: 'The Hare and the Hound', origin: "Aesop's Fables (Townsend no. 164)" },
  blurb:
    'A twelve-step guide by Dunstable Flopjowl, Champion Hound, to catching one small hare. Step 4 involves a squeaky trolley, Step 7 ends in a puddle, and only {name} notices the clock, the lumpy parcel and what Whizzleby is really running for.',
  lesson: 'We try our very hardest for the things that truly matter to us.',
  artStyle:
    'Loose brown-ink line with bright watercolor washes on creamy paper, laid out like a coach’s scrapbook: each page has a taped-on index card with the step number in chunky marker, chalky arrows, and a dotted line tracking Whizzleby’s zigzag route next to Dunstable’s ruler-straight one; a crossed-out step whenever a plan fails. Palette of meadow greens, buttercup yellow, sky blue and a pop of rosette red, with a pale ringed planet hanging low in the afternoon sky over Thistledown. Dunstable Flopjowl is a very tall, lanky tan-and-white hound with stilt-like legs and enormous droopy jowls that flap with every step, wearing a blue tracksuit jacket with gold stripes; he pulls a squeaky wooden trolley with a little shelf of eleven red rosettes (later missing one wheel). Whizzleby Quickthistle is a tiny sandy-brown hare, about as tall as a watering can, with one white back sock and green dungarees, always hugging a lumpy brown-paper parcel tied with red string. Old Peg Chewcrumb is a shaggy white goat with a long wispy beard and a black-and-white striped referee shirt, holding a half-chewed clipboard, always munching paper. Granny Quickthistle is a grey-whiskered hare in a lavender shawl. Places: Thistledown Common with its town clock tower, Bumblebrow Hill, a muddy duck puddle, and the crooked Wobbly Gate. Cheerful, sporty and silly; nothing scary.',
  scenes: [
    'Title-page scrapbook: Dunstable the lanky hound in his tracksuit beside his rosette trolley; the child holding a stopwatch as Official Assistant.',
    'Peg the goat referee reading a rule card aloud, then munching the bottom half; Dunstable looking appalled.',
    'Tiny Whizzleby hugging a lumpy brown parcel and peeking at the town clock tower; the child noticing; Dunstable polishing rosettes.',
    'The squeaky trolley with eleven rosettes and an empty twelfth hook; Peg chewing the trolley rule; the half-eaten starting flag.',
    'Whizzleby shooting off like a cork; Dunstable frozen mid-stride, practising a bow and a speech to nobody.',
    'Dunstable tiptoeing with exaggerated care while the trolley squeaks loudly; Whizzleby’s ears up, three fields away.',
    'A dotted zigzag route for Whizzleby and a straight line for Dunstable that goes through a hedge into a duck puddle: SPLOT.',
    'Muddy Dunstable bowing to a field of bored sheep; one sheep yawning; Peg eating a leaf that says HOUND: MUDDY.',
    'The child pointing at Whizzleby glancing at the clock and her parcel; Dunstable waving the idea away.',
    'Dunstable hauling the trolley up Bumblebrow Hill, jowls flapping; a wheel rolling away downhill; Whizzleby vanishing over the top.',
    'Dunstable flat on his back in the clover, legs in the air; tiny Whizzleby slipping through the Wobbly Gate far away.',
    'Peg laughing so hard her beard wobbles; Dunstable sniffing, then wondering, a thought bubble with a question mark.',
    'The child explaining with a finger on the clock; Dunstable sitting up, jowls still, curious for the first time.',
    'A cosy burrow hung with paper bunting; Whizzleby handing Granny Quickthistle the parcel; a tiny wonky blue ribbon reading BEST GRANNY.',
    'Granny pinning the ribbon over her heart; Dunstable gazing at it, a little misty, his eleven rosettes behind him.',
    'The three-wheeled trolley wobbling in with a huge carrot cake instead of rosettes; Dunstable clearing his throat.',
    'Everyone cheering around the cake; Peg eating a napkin; Dunstable’s scrapbook card reading Step 11 and Step 12: Cake.',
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
      ask: 'Peg has chewed up the starting flag! How should {name} start the chase: clap three times, or shout “GO”?',
      options: [
        {
          icon: '👏',
          label: 'Clap three times',
          line: '{name} claps three times. Clap, clap, clap!',
        },
        {
          icon: '📣',
          label: 'Shout GO',
          line: '“GO!” shouts {name}.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'How should {name} follow Whizzleby: ride the wonky trolley, or race Dunstable there?',
      options: [
        {
          icon: '🛒',
          label: 'Ride the trolley',
          line: '{name} rides the wonky trolley. Squeak, wobble, squeak!',
        },
        {
          icon: '🏃',
          label: 'Race Dunstable',
          line: '{name} races Dunstable all the way there.',
        },
      ],
    },
  ],
} satisfies StarterStory;
