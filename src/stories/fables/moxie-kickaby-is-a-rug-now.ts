import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I’m Moxie. No cart!',
  'Flop! I’m a rug.',
  '“Steady on,” says Calloway.',
  'Splat! {name}, nod!',
  'Shout: “Holiday!”',
  'Bye-bye, Farmer Bettleby.',
  'TWEEEET! A goose!',
  'Flop, unflop, flop!',
  'I miss Farmer Bettleby.',
  '{name} has an idea.',
  'Step, step, wobble.',
  'Clip, clop! Pumpkins!',
  'Farmer Bettleby! Hug!',
  'Floppy fun. Your turn!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello! I’m Moxie. I’m a baby cow. They want me to learn to pull a little cart. I will NOT do it!',
  'Farmer Bettleby comes with the harness. Those are the ropes for the cart. So I flop down flat. Look, I’m a rug now! Rugs can’t pull carts.',
  'Old Calloway is a big ox. He pulls the big cart. “It’s easy once you learn,” he says. Hmph!',
  'Today I flopped on Farmer Bettleby’s sandwich too! {name}, you’re on my side, right? Say yes!',
  'I have a plan. If I keep on flopping, she’ll take a holiday! Help me shout it, {name}. “Take a holiday, Farmer Bettleby!” One, two…',
  'It worked! She’s going to the beach! “Be careful,” says Calloway. “She’s kind to you. The next one might not be.”',
  'TWEEEET! Here comes the next one. She’s a goose with a whistle. “I’m in charge now!” she says. “NO flopping!”',
  '{name}, this is bad! She’s so bossy. If I flop once, she makes me do it ten more times!',
  'I miss Farmer Bettleby. She sings to me. All right, all right, Calloway was right! Don’t tell him.',
  'How can we get her back? {name} has an idea. She’ll be at the Pumpkin Parade! I can pull the little cart there.',
  'But I don’t know how! So Calloway helps me. “Go slowly,” he says. I step. I wobble. But I don’t flop!',
  'Clip, clop! Look at me! I’m pulling a cart full of pumpkins, all the way down the road.',
  'There’s Farmer Bettleby! She gives me a big hug. “I’m sorry about your sandwich,” I say. She laughs. She’s coming home!',
  'Now I pull the cart every day. But I still flop, just for fun. I’m a rug! You try it, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Oh, hello. I’m Moxie Kickaby, the fastest calf on Starfallow Farm. And no, I am NOT learning to pull the little cart.',
  'Every morning Farmer Bettleby brings the little harness. And every morning I do my Floppy Protest. I’m a rug now. Rugs don’t pull carts.',
  'Old Calloway the ox pulls the big cart. “Steady on, young ’un. It’s easy once you learn.” Easy for him. He’s about a hundred.',
  'Today I flopped on three pails, the scarecrow and Farmer Bettleby’s sandwich. {name}, you’re on my side, aren’t you? Nod. Good.',
  'My plan: if I flop enough, Farmer Bettleby will go away. Help me, {name}! Shout, “Take a holiday, Farmer Bettleby!” One, two…',
  'It WORKED! Farmer Bettleby goes to the seaside. Calloway shakes his head. “Send away the one who knows you, and the next might not.”',
  'Then a goose arrives with a whistle. Cousin Euphemia! TWEEEET! “Calves march in squares! Absolutely NO flopping!”',
  '{name}, this is bad. She doesn’t sing. She TWEETS. When I flop, she makes me do it again, ten times.',
  'I miss Farmer Bettleby. Don’t look at me like that. Yes, fine, Calloway was right. Don’t tell him.',
  'How do I get her back? Oh! {name} has an idea. Pull the little cart to the Pumpkin Parade, where Farmer Bettleby will be!',
  'Calloway stands beside me. “Step together. Slow and steady.” I step. I wobble. I do NOT flop.',
  'Down Starfallow Lane we go, pulling glowing moon-pumpkins. Clip, clop! Even Euphemia gives a surprised honk.',
  'There’s Farmer Bettleby! She hugs me tight. “Sorry about your sandwich.” “Learning is easiest while you’re little,” she says.',
  'So I pull the little cart now. And I still do the Floppy Protest, just for fun, at the very end. Your turn, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh. Hello. I’m Moxie Kickaby, a speckled calf with the fastest knees on Starfallow Farm. And before you ask: no. I am NOT learning to pull the little cart.',
  'Every morning, Farmer Bettleby comes singing up the path with the little harness. And every morning I do my famous Floppy Protest. Flop. Legs in the air. I’m a rug now.',
  'Old Calloway the ox pulls the big cart, slow and steady. “Steady on, young ’un,” he rumbles. “It’s easy once you learn.” Easy for him. He’s about a hundred. (He’s eleven.)',
  'Today I flopped on three milk pails, the scarecrow and Farmer Bettleby’s cheese sandwich. {name}, you’re on my side, aren’t you? Nod if you’re on my side. …I’ll take that as a nod.',
  'Here’s my plan. If I flop enough, Farmer Bettleby will give up and go away. You can help, {name}. On three, shout: “Take a holiday, Farmer Bettleby!” One, two…',
  'It WORKED! Farmer Bettleby sighs and goes to her sister’s by the sea. But Calloway shakes his big head. “Careful, young ’un. Send away the one who knows you, and the next one might not.”',
  'Then a goose arrives with a whistle, a clipboard and a very pointy beak. Cousin Euphemia Honkworthy. TWEEEEET! “Calves march in squares! Breakfast at seven-oh-three! And NO flopping!”',
  '{name}, this is bad. She doesn’t sing. She doesn’t scratch behind my ears. She TWEETS. I flopped once, so she made me un-flop and re-flop ten times. “For practice!”',
  'I miss Farmer Bettleby. Don’t look at me like that. I can see your face. Yes, fine, Calloway was right. No, you may NOT tell him. He already knows. He’s humming about it.',
  'How do I get her back? …Oh! {name} has an idea. Farmer Bettleby will be at the Pumpkin Parade tonight. If I pull the little cart all the way there, she’ll see I’m ready. Gulp.',
  'Calloway stands beside me. “Step together, young ’un. Slow and steady.” I step. I wobble. I nearly flop. I do NOT flop. Euphemia raises one feathery eyebrow.',
  'Down Starfallow Lane we go, me and Calloway, pulling the little cart piled with glowing moon-pumpkins. Clip, clop, rumble. Everyone waves. Even Euphemia gives a small, surprised honk.',
  'And there’s Farmer Bettleby, singing at the front of the crowd! She hugs me so hard my ribbon pops off. “Sorry I flopped on your sandwich.” “Learning is easiest while you’re little,” she says.',
  'So. I pull the little cart now, on parade days and Tuesdays. Euphemia stayed, and she only tweets for snack time. And I still do the Floppy Protest, just for fun, at the end. Your turn, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh. Hello. I’m Moxie Kickaby, a speckled calf with a ribbon on my tail and the fastest knees on Starfallow Farm. And before you ask: no. I am NOT learning to pull the little cart. You were going to ask.',
  'Every morning, Farmer Bettleby comes singing up the path with the little harness. “Ready, Moxie?” And every morning I do my famous Floppy Protest. Flop on my back. Legs in the air. I’m a rug now.',
  'Old Calloway the ox pulls the big cart, slow and steady, with a sparrow nesting on one horn. “Steady on, young ’un,” he rumbles. “It’s easy once you learn.” Easy for him. He’s about a hundred. (He’s eleven.)',
  'Today I flopped so hard I knocked over three milk pails, the scarecrow and Farmer Bettleby’s cheese sandwich. {name}, you’re on my side, aren’t you? Nod if you’re on my side. …I’ll take that as a nod.',
  'Here’s my plan. If I flop enough, Farmer Bettleby will give up and go away, and I can be a rug forever. You can help, {name}. On three, shout: “Take a holiday, Farmer Bettleby!” One, two…',
  'It WORKED! Farmer Bettleby sighs. “Maybe I do need a holiday.” Off she goes to her sister’s by the sea. But Calloway shakes his big head. “Careful, young ’un. Send away the one who knows you, and the next one might not.”',
  'Then a goose arrives with a whistle, a clipboard and a very pointy beak. Cousin Euphemia Honkworthy. TWEEEEET! “Calves march in squares! Breakfast at seven-oh-three exactly! And absolutely NO flopping!”',
  '{name}, this is bad. She doesn’t sing. She doesn’t scratch behind my ears. She TWEETS. I flopped once, so she wrote it on her clipboard. Then she made me un-flop and re-flop ten times. “For practice!”',
  'I miss Farmer Bettleby. Don’t look at me like that. I can see your face. Yes, fine, Calloway was right. No, you may NOT tell him. He already knows. He’s humming about it.',
  'How do I get her back? …Oh! {name} has an idea. Farmer Bettleby will be at the Pumpkin Parade tonight. If I pull the little cart all the way there, she’ll see I’m ready. Gulp. That means the harness.',
  'Calloway stands beside me. “Step together, young ’un. Slow and steady.” I step. I wobble. I nearly flop. I do NOT flop. Euphemia looks up from her clipboard and raises one feathery eyebrow.',
  'Down Starfallow Lane we go, me and Calloway, pulling the little cart piled with glowing moon-pumpkins. Clip, clop, rumble. Everyone waves. Even Euphemia gives a small, surprised honk that sounds almost like a cheer.',
  'And there’s Farmer Bettleby, singing at the front of the crowd! She hugs me so hard my ribbon pops off. “Sorry I flopped on your sandwich,” I say. “Learning is easiest while you’re little,” she says, “with good friends beside you.”',
  'So. I pull the little cart now, on parade days and Tuesdays. Euphemia stayed, and she’s not so bad: she only tweets for snack time. And I still do the Floppy Protest, just for fun, at the very end. Your turn, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Oh. Hello. I’m Moxie Kickaby, a speckled calf with a red ribbon on the end of my tail and the fastest knees on Starfallow Farm. And before you ask: no. I am NOT learning to pull the little cart. You were going to ask. I could tell.',
  'Every morning, Farmer Bettleby comes singing up the path in her rainbow boots with the little harness. “Ready, Moxie?” And every morning I do my famous Floppy Protest. Flop on my back. Legs in the air. I’m a rug now. Rugs do not pull carts.',
  'Old Calloway the ox pulls the big cart, slow and steady, with a sparrow nesting on one horn. “Steady on, young ’un,” he rumbles. “It’s easy once you learn.” Easy for him. He’s about a hundred years old. (He’s eleven.)',
  'Today I flopped so hard I knocked over three milk pails, the scarecrow and Farmer Bettleby’s cheese sandwich, which landed butter-side down. {name}, you’re on my side, aren’t you? Nod if you’re on my side. …I’ll take that as a nod.',
  'Here’s my plan. If I flop enough, Farmer Bettleby will give up and go away, and I can be a rug forever and ever. You can help, {name}. On three, shout as loud as you can: “Take a holiday, Farmer Bettleby!” One, two…',
  'It WORKED! Farmer Bettleby sighs. “Maybe I do need a little holiday.” Off she goes to her sister’s by the sea, waving a spotty hanky. But Calloway shakes his big head. “Careful, young ’un. Send away the one who knows you, and the next one might not.” Pfft.',
  'Then a goose arrives with a whistle, a clipboard and a very pointy beak. Cousin Euphemia Honkworthy. TWEEEEET! “Calves march in squares! Breakfast at seven-oh-three exactly! Ribbons straight! And absolutely, positively NO flopping!”',
  '{name}, this is bad. She doesn’t sing. She doesn’t scratch behind my ears. She TWEETS. I flopped once, just a small one, so she wrote it on her clipboard. Then she made me un-flop and re-flop ten whole times. “For practice!”',
  'I miss Farmer Bettleby. Don’t look at me like that. I can see your face, you know. Yes, fine, Calloway was right. No, you may NOT tell him. He already knows. He’s been humming about it all afternoon.',
  'How do I get her back? …Oh! {name} has an idea. Farmer Bettleby will be at the Pumpkin Parade tonight. If I pull the little cart all the way there, she’ll see I’m ready to learn. Gulp. That means wearing the harness. On purpose.',
  'Calloway stands beside me, warm and huge. “Step together, young ’un. Slow and steady.” I step. I wobble. I very nearly flop. I do NOT flop. Euphemia looks up from her clipboard and raises one feathery eyebrow.',
  'Down Starfallow Lane we go, me and Calloway, pulling the little cart piled high with glowing moon-pumpkins. Clip, clop, rumble. Everyone waves their lanterns. Even Euphemia gives a small, surprised honk that sounds almost exactly like a cheer.',
  'And there’s Farmer Bettleby, singing at the front of the crowd! She hugs me so hard my ribbon pops off. “Sorry I flopped on your sandwich,” I say. “Learning is always easiest while you’re little,” she says, “and with good friends beside you.”',
  'So. I pull the little cart now, on parade days and Tuesdays. Euphemia stayed, and she’s not so bad: she only tweets for snack time now. And I still do the Floppy Protest, but just for fun, at the very end of the day. Like this. Your turn, {name}.',
];

export default {
  id: 'moxie-kickaby-is-a-rug-now',
  title: 'Moxie Kickaby Is a Rug Now',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'cheeky-and-patient', 'oops-to-wow'],
  source: { tale: 'The Farmer and the Calf', origin: 'Avianus' },
  blurb:
    'Moxie the calf will not learn to pull the little cart, and she needs {name} to help get rid of kind Farmer Bettleby. It works! Then a goose with a whistle turns up. A cheeky, flop-filled story about learning while you’re little, with a sneaky second fable about being careful what you wish away.',
  lesson: 'Learn while you’re little, and don’t wish away the people who help you.',
  artStyle:
    'Chunky, cheerful crayon and oil-pastel drawings with scribbly textures and bold outlines, like a brilliant child’s drawing tidied up by a grown-up, with Moxie often looking straight out at the reader. Palette: buttercup yellow, grass green, barn red, sky blue, and glowing orange for the moon-pumpkins on the evening pages. Starfallow Farm is a hilly farm with a crooked red barn, a wooden gate and a lane that winds down to the parade, under a sky with a big pale moon visible even by day. Moxie Kickaby is a small brown-and-white speckled calf with knobbly knees, big eyelashes and a red ribbon tied on the tip of her tail; her Floppy Protest is always drawn the same: flat on her back, all four legs straight up. Old Calloway is a huge, gentle cream-colored ox with curved horns, a sparrow nesting on his left horn and half-closed sleepy eyes. Farmer Bettleby Bramblecott is a tall farmer in a patched blue apron and rainbow-striped boots, always mid-song with music notes around her. Cousin Euphemia Honkworthy is a white goose with a whistle on a cord, a clipboard under one wing and one very expressive feathery eyebrow. The little cart is a small green wooden cart with yellow wheels.',
  scenes: [
    'Moxie leaning right up to the page, looking at the reader, the little green cart behind her with a big “NO” scribbled over it.',
    'Farmer Bettleby singing with the little harness; Moxie flat on her back, legs in the air, a rug.',
    'Huge, calm Calloway pulling the big cart with a sparrow on his horn; Moxie rolling her eyes.',
    'Chaos: three milk pails tipped over, the scarecrow knocked flat, a cheese sandwich butter-side down, Moxie upside down among it all.',
    'Moxie whispering her plan to the reader, hoof to mouth, counting “One, two…”.',
    'Farmer Bettleby waving a spotty hanky as she walks away to the sea; Calloway shaking his head.',
    'Cousin Euphemia the goose blowing her whistle, clipboard under her wing; Moxie gaping.',
    'Moxie flopping and unflopping over and over, Euphemia ticking her clipboard; little numbers 1 to 10 floating around.',
    'Moxie looking sorry for herself at the gate; Calloway in the background humming, music notes drifting.',
    'The child pointing at a Pumpkin Parade poster on the barn; Moxie gulping at the little harness.',
    'Calloway and Moxie side by side in harness, Moxie wobbling but upright; Euphemia raising one feathery eyebrow.',
    'Evening: Moxie and Calloway pulling the little cart of glowing moon-pumpkins down the lane; villagers waving lanterns.',
    'Farmer Bettleby hugging Moxie at the parade; Moxie’s red ribbon popping off into the air.',
    'Moxie doing one last happy Floppy Protest on the grass, legs up, grinning at the reader; Euphemia and Calloway smiling.',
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
      ask: 'Moxie wants {name} to shout her plan. What should {name} do?',
      options: [
        {
          icon: '📣',
          label: 'Shout it!',
          line: '“Take a holiday, Farmer Bettleby!” shouts {name}.',
        },
        {
          icon: '🤔',
          label: 'Are you sure?',
          line: '“Are you sure, Moxie?” asks {name}. Too late. I shouted it.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Moxie needs to learn the cart. What should {name} say?',
      options: [
        { icon: '🛒', label: 'Try the harness', line: '“Try the harness, Moxie,” says {name}.' },
        { icon: '🐂', label: 'Ask Calloway', line: '“Ask Calloway to help,” says {name}.' },
      ],
    },
  ],
} satisfies StarterStory;
