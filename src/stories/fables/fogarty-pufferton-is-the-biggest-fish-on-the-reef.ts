import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Biggest fish! PUFF!',
  'Tiny Ingleby. Tiptoe!',
  'A net! Uh-oh.',
  'PUFF! Swoosh!',
  'Bye! Slip!',
  'Fogarty is stuck!',
  'Small is good, {name}?',
  'Shrink, shrink, shrink.',
  'Out! Phew! Careful!',
  'Just a boot!',
  'Fanciest boot!',
  'Just right, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} swims by two friends in the sea. Fogarty is a fish who can puff up like a ball. “I’m the biggest fish here!” PUFF!',
  'Ingleby is a tiny shrimp. “I wish I was big,” he says. “It’s no good to be tiny,” says Fogarty.',
  'Look up! A big bird drops a net. “I want the biggest fish for my show!” she says. “I’ll brush its fins all day!”',
  '“Don’t look big!” says Ingleby. “She’ll catch you!” “But I AM big!” says Fogarty. PUFF!',
  'Swoosh! The net gets them both! Ingleby is tiny, so he swims out through a hole. But Fogarty is as big as a ball. He’s stuck!',
  '“Help! I don’t want to be brushed!” says Fogarty. “Come out through the hole!” “I can’t! I’m too big!”',
  '{name} sees something. Fogarty puffs up when he shows off! “Fogarty,” asks {name}, “what’s good about being small?”',
  '“Small fish can hide,” says Fogarty. He gets a little smaller. “Small fish fit in cosy places.” He gets even smaller!',
  'Now he’s so small that he can swim out through the hole. “I’m out!” “Don’t puff up!” says Ingleby. Phew!',
  'The bird pulls up her net. There’s no fish in it! Just an old boot. “What a great boot!” she says.',
  'She puts the boot in her show, and it wins first prize! “I’m glad that’s not me,” says Fogarty.',
  '“You’re just the right size, Ingleby,” says Fogarty. “So are you,” says Ingleby. They swim home with {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Under Kelpbottom Pier, {name} snorkels past. “Morning, Ingleby,” says Fogarty the pufferfish. “I’m the biggest fish on the reef!” PUFF!',
  '“I wish I was big,” says Ingleby the shrimp, standing on tiptoe on a pebble. “Tiny is no good,” says Fogarty. “Tiny gets lost.”',
  'A shadow. A pelican lowers a net. “Only the biggest fish for my Fanciest Fish Show! A whole day of fin brushing!”',
  '“Fin brushing? Never!” says Fogarty. “Then don’t look big,” whispers Ingleby. “But I AM big!” says Fogarty. PUFF!',
  'Swoosh! The net scoops them up. Ingleby slips straight through a hole. “Bye, then.” Fogarty is round as a ball, and stuck.',
  '“Ingleby! Help!” “Come through the hole.” “I can’t! I’m too big!” “I thought you liked being big.” “Not right now!”',
  '{name} notices something. Fogarty puffs up every time he shows off. “Fogarty,” asks {name}, “what’s good about being small?”',
  '“Nothing,” says Fogarty. Puff. “Try,” says Ingleby. “Small fish… fit in cosy places.” He shrinks. “Small fish… can hide behind one pebble.” He shrinks more.',
  'Fogarty slips through the hole. “I’m out! I’m out! I’m brilliant!” “Careful,” says Ingleby. Fogarty lets the puff out. Phew.',
  'Up goes the net. Inside is one old boot, full of seaweed. “What a magnificent boot!” says the pelican.',
  'At the Fanciest Fish Show, the boot wins first prize. “Lucky boot,” says Fogarty. “Lucky small,” says Ingleby.',
  '“You’re just the right size, Ingleby.” “So are you, when you’re not showing off.” They swim home with {name}, side by side.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under Kelpbottom Pier, {name} snorkels past a spotty pufferfish. “Morning, Ingleby,” says Fogarty Pufferton. “Notice anything?” “New fins?” “No! I’m the biggest fish on the reef!” PUFF!',
  '“I wish I was big,” sighs Ingleby the shrimp, on tiptoe on a pebble. “Tiny is no good,” says Fogarty. “Tiny gets lost.” “Tiny fits in nice small places.” “Pfft.”',
  'A big shadow. Mrs Merriweather the pelican lowers a net from the pier. “Only the biggest fish for my Fanciest Fish Show! A whole day of fin brushing in a glass tank!”',
  '“Fin brushing? Never!” gasps Fogarty. “Then don’t look big,” whispers Ingleby. “Don’t look big? Me? I AM big. Enormous, actually!” PUFF! Now he’s rounder than ever.',
  'Swoosh! The net scoops them up. Ingleby slips straight through a hole. “Bye, then.” But Fogarty is round as a beach ball, and stuck tight.',
  '“Ingleby! Help!” “Just come through the hole.” “I can’t! I’m too big!” “I thought you liked being big.” “Not right now, I don’t!”',
  '{name} notices something. Every time Fogarty shows off, he puffs up bigger. “Fogarty,” asks {name}, “what’s good about being small?” “Nothing,” says Fogarty. Puff.',
  '“Try,” says Ingleby. Fogarty thinks. “Small fish… fit in cosy places.” He shrinks a little. “Small fish… don’t get their fins brushed.” He shrinks a lot.',
  'Fogarty slips through the hole. “I’m out! I’m out! I’m the cleverest fish on—” “Careful,” says Ingleby. Fogarty lets the puff out slowly. Phew.',
  'Up goes the net. Inside is nothing but one old boot, full of seaweed. Mrs Merriweather peers at it. “Oh my. What a magnificent boot!”',
  'At the Fanciest Fish Show, the boot wins first prize and gets its laces brushed. “Lucky boot,” says Fogarty. “Lucky small,” says Ingleby.',
  '“You know, Ingleby, you’re just the right size.” “So are you, when you’re not showing off.” Fogarty starts to puff, stops, and grins. They swim home with {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Under Kelpbottom Pier, {name} snorkels past a spotty pufferfish. “Morning, Ingleby,” says Fogarty Pufferton. “Notice anything?” “New fins?” “No! I’m the biggest fish on the whole reef!” PUFF!',
  '“I wish I was big,” sighs Ingleby the shrimp, standing on tiptoe on a pebble. “Tiny is no good,” says Fogarty. “Tiny gets lost.” “Tiny fits in nice small places.” “Pfft.”',
  'A big shadow falls over the reef. Mrs Merriweather the pelican lowers a net from the pier. “Only the biggest fish for my Fanciest Fish Show! A whole day of fin brushing in a glass tank!”',
  '“Fin brushing? Never!” gasps Fogarty. “Then don’t look big,” whispers Ingleby. “Don’t look big? Me? I AM big. Enormous, actually. Gigantic!” PUFF! Now he’s rounder than ever.',
  'Swoosh! The net scoops them up. Ingleby slips straight through a hole and waves. “Bye, then.” But Fogarty is as round as a beach ball, and stuck tight, like a cork.',
  '“Ingleby! Help!” “Just come through the hole.” “I can’t! I’m too big!” “I thought you liked being big.” “Not right now, I don’t! My fins are very private!”',
  '{name} notices something. Every time Fogarty shows off, he puffs up bigger. “Fogarty,” asks {name}, “what’s good about being small?” “Nothing,” says Fogarty. Puff. “Absolutely nothing.”',
  '“Try,” says Ingleby. Fogarty thinks hard. “Small fish… fit in cosy places.” He shrinks a little. “Small fish… don’t get their fins brushed.” He shrinks a lot. “Small fish… can hide behind one pebble.”',
  'Fogarty slips through the hole. “I’m out! I’m out! I’m the cleverest fish on—” “Careful,” says Ingleby. Fogarty lets the puff out, very slowly. Phew. Flat as a pancake.',
  'Up goes the net. Inside is nothing but one old boot, full of seaweed and a sleepy crab. Mrs Merriweather peers at it. “Oh my. What a magnificent boot!”',
  'At the Fanciest Fish Show, the boot wins first prize and gets its laces brushed all afternoon. “Lucky boot,” says Fogarty. “Lucky small,” says Ingleby, smiling.',
  '“You know, Ingleby, you’re just the right size.” “So are you, when you’re not showing off.” Fogarty starts to puff up proudly, stops himself, and grins. They swim home with {name}, side by side.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Under Kelpbottom Pier, {name} snorkels past a spotty, round-eyed pufferfish. “Morning, Ingleby,” says Fogarty Pufferton. “Notice anything?” “New fins?” “No! I’m the biggest fish on the whole reef, that’s what!” PUFF!',
  '“I wish I was big,” sighs Ingleby the shrimp, standing on tiptoe on a pebble, with a tall shell balanced on top. “Tiny is no good,” says Fogarty. “Tiny gets lost.” “Tiny fits in nice small places.” “Pfft.”',
  'A big shadow falls over the reef. Mrs Merriweather the pelican lowers a net from the pier. “Only the very biggest fish for my Fanciest Fish Show! A whole day of fin brushing in a glass tank!”',
  '“Fin brushing? Never!” gasps Fogarty. “Then whatever you do, don’t look big,” whispers Ingleby. “Don’t look big? Me? I AM big. Enormous, actually. Gigantic. Practically a whale!” PUFF! Now he’s rounder than ever.',
  'Swoosh! The net scoops up everything in the water. Ingleby slips straight through a square hole and gives a cheerful little wave. “Bye, then.” But Fogarty is as round as a beach ball, and stuck tight, like a cork in a bottle.',
  '“Ingleby! Help me!” “Just swim over and come through the hole.” “I can’t! I’m too big!” “I thought you liked being big.” “Not right now, I don’t! My fins are very private, and extremely ticklish!”',
  '{name} notices something. Every time Fogarty shows off, he puffs up a little bigger. “Fogarty,” asks {name}, “what’s good about being small?” “Nothing,” says Fogarty. Puff. “Absolutely nothing whatsoever. Ask anyone.”',
  '“Try,” says Ingleby. Fogarty thinks very hard, which makes his cheeks wobble. “Small fish… fit in cosy places.” He shrinks a little. “Small fish… don’t get their fins brushed.” He shrinks a lot. “Small fish… can hide behind one pebble.”',
  'Fogarty slips through the hole, easy as anything. “I’m out! I’m out! I’m the cleverest fish on the—” “Careful,” says Ingleby. Fogarty lets the puff out again, very slowly, until he is as flat as a pancake. Phew.',
  'Up goes the net, dripping. Inside is nothing but one old boot, full of seaweed and a sleepy crab. Mrs Merriweather peers at it through her spectacles. “Oh my. What a magnificent boot!”',
  'At the Fanciest Fish Show, the boot wins first prize, a blue ribbon, and gets its laces brushed all afternoon. “Lucky old boot,” says Fogarty, peeking out from under the pier. “Lucky small,” says Ingleby, smiling.',
  '“You know, Ingleby, you’re just the right size.” “So are you, when you’re not showing off.” Fogarty starts to puff, stops himself, and grins instead. They swim home with {name}, side by side, small and happy.',
];

export default {
  id: 'fogarty-pufferton-is-the-biggest-fish-on-the-reef',
  title: 'Fogarty Pufferton Is the Biggest Fish on the Reef (Unfortunately)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'small-outsmarts-big', 'grumpy-heart'],
  source: {
    tale: 'The Fisherman and His Nets',
    origin: "Aesop's Fables (Townsend no. 92)",
  },
  blurb:
    'Fogarty the pufferfish is the biggest fish on the reef, and he will tell you so. PUFF! Then a pelican’s net comes looking for big fish to brush, tiny Ingleby the shrimp slips right through, and {name} asks the question that shrinks a show-off.',
  lesson: 'Being small can be the very best size, and puffing yourself up only gets you stuck.',
  artStyle:
    'Wobbly, watery risograph-style prints in layered turquoise, coral pink and sunny yellow with grainy texture, like a cheerful underwater comic: a coral reef under the barnacled legs of Kelpbottom Pier, swaying kelp, round pebbles, light rippling down from the surface and, up top, a seaside fair with bunting and a glass tank labelled for the fish show. Fogarty Pufferton is a spotty yellow pufferfish with big round worried eyes and stubby fins; when he boasts he puffs into a spiky ball, and the pictures show him rounder or flatter on every page. Ingleby is a tiny see-through pink shrimp with long feelers who balances a tall spiral shell on his head to look bigger. Mrs Merriweather is a large, kindly white pelican with round spectacles and a fishing net with big square holes. The child snorkels alongside in a mask and flippers.',
  scenes: [
    'Under Kelpbottom Pier: the child snorkelling; Fogarty puffed up proudly; Ingleby the shrimp looking up at him.',
    'Ingleby on tiptoe on a pebble with a tall shell on his head; Fogarty waving a fin dismissively.',
    'A pelican’s shadow and a big net coming down through the water; a poster of the fish show on the pier above.',
    'Fogarty puffing up even bigger in the middle of a boast; Ingleby covering his eyes.',
    'The net scooping; Ingleby slipping easily through a square hole; Fogarty squashed against the mesh like a ball.',
    'Fogarty pleading through the net; Ingleby outside, arms folded, one feeler raised.',
    'The child pointing at Fogarty’s puffy cheeks and asking the big question.',
    'Fogarty thinking hard, getting smaller and flatter with each idea.',
    'Fogarty flat as a pancake slipping out of the net; Ingleby holding up a warning feeler.',
    'The net lifted onto the pier: only an old seaweedy boot with a sleepy crab in it; the pelican delighted.',
    'The fair above: the boot on a cushion with a blue ribbon getting its laces brushed; Fogarty and Ingleby peeking from below.',
    'Fogarty, Ingleby and the child swimming home side by side through the kelp, Fogarty just a little puffed with happiness.',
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
      ask: 'What should {name} shout to Fogarty?',
      options: [
        {
          icon: '🐡',
          label: 'Swim away!',
          line: '“Swim away!” shouts {name}. Too late!',
        },
        {
          icon: '🤫',
          label: 'Don’t puff!',
          line: '“Don’t puff!” shouts {name}. Too late!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What good thing about being small should {name} tell Fogarty?',
      options: [
        {
          icon: '🐚',
          label: 'Small fits in shells',
          line: '“Small fish fit in shells,” says {name}.',
        },
        {
          icon: '🤗',
          label: 'Small gets cuddles',
          line: '“Small fish get the best cuddles,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
