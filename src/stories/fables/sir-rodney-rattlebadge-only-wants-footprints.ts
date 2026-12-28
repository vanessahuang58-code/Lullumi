import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Jangle, jangle! Hi, {name}!',
  'Footprint, who made you?',
  'Quack! A duck!',
  'Snuffle! A hedgehog!',
  'Slap! A beaver!',
  '“I’ll show you the lion!”',
  'Rattle, rattle! “No!”',
  'Footprint, who made you?',
  'ROAR? No… “Hello!”',
  'Brave, Rodney?',
  'Quiet. “H-hello.”',
  'A lion. A friend!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Rodney is a meerkat, a small furry animal. He says he’s so brave! He made lots of badges for himself. {name} has the map.',
  '“I’m going to find a lion!” he says. “Well, just its footprints.” Here’s one! Footprint, who made you?',
  'Quack! It was a duck! “I’m not scared of lions,” says Rodney. “I’d roar at one!”',
  'Here’s one more. Footprint, who made you? Snuffle! It was a hedgehog! “I’d tickle a lion!” says Rodney.',
  'Here’s a big, flat one. Who made you? Slap! It was a beaver! Her name is Ermintrude.',
  '“Did you see any lion footprints?” asks Rodney. “Even better!” she says. “I can show you the lion!”',
  'Now Rodney shakes, and his badges go rattle, rattle! “No, no! I just want footprints!”',
  '{name} looks back. There are big footprints behind them! Footprint, who made you?',
  'It was a LION! His name is Mewford. He’s big, but he’s shy. “Hello?” he says in a tiny voice.',
  'Rodney hides. “What would a brave explorer do?” asks {name}. Rodney thinks about it.',
  'He takes off all his badges. He’s still scared. But he walks up to the lion. “H-hello,” he says.',
  'That was brave! So he gets one real badge. It says: HE SAID HELLO. And now he has a new friend!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Sir Rodney Rattlebadge, the meerkat, has twenty-three badges he gave himself. Jangle, jangle! {name} carries Rodney’s map.',
  '“Today I shall find a lion!” says Rodney. “Well. Its footprints.” Here’s one! Footprint, footprint, who made you?',
  'Quack! A duck made me! “Pah,” says Rodney. “If it was a lion, I’d roar right back!” Jangle!',
  'Another one! Footprint, footprint, who made you? Snuffle! A hedgehog made me! “I’d tickle a lion’s chin!” says Rodney.',
  'A big flat one! Footprint, footprint, who made you? Slap! A beaver made me! It’s Ermintrude, chewing logs.',
  '“Beaver, beaver, seen any lion footprints?” asks Rodney. Ermintrude chews. “Better. I can show you the lion himself.”',
  'Rattle, rattle, go all the badges, like a tambourine. “Himself? No, no! I only asked for footprints!”',
  'But {name} looks back. Big footprints follow theirs, all the way. Footprint, footprint, who made YOU?',
  'A lion made me! Mewford the lion, huge and shy, holds a jam sandwich. “Hello? I’ve been saying it all day.”',
  'Rodney hides and rattles. “Badges are easy,” says Ermintrude. {name} asks, “What would a brave explorer do?”',
  'Rodney takes off every badge. It is quiet at last. He steps forward, shaking. “H-hello, Mewford.”',
  'Ermintrude makes him one real badge: Said Hello Anyway. Rodney, what did you find? “A lion. And a friend.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Sir Rodney Rattlebadge, the meerkat explorer, wears twenty-three badges he gave himself: Bravest Ever, Lion-Finder, Never Scared. Jangle, jangle! {name} carries Rodney’s map.',
  '“Today I shall find a LION!” says Rodney. Then he coughs. “Well. Its footprints.” Into Wobblewood they go. And here’s one! Footprint, footprint, who made you?',
  'Quack! A duck made me! “Pah,” says Rodney. “If that had been a lion, I would have roared right back at it!” Jangle, jangle, go the badges.',
  'Another one, with prickles nearby! Footprint, footprint, who made you? Snuffle! A hedgehog made me! “A lion? I’d tickle its chin,” says Rodney. Jangle!',
  'A big, flat one this time. Footprint, footprint, who made you? Slap! A beaver’s tail made me! It is Ermintrude Knotwhistle, calmly chewing a log.',
  '“Beaver, beaver,” says Rodney, “have you seen any lion footprints?” Ermintrude chews and thinks. “Footprints? I can do better. I’ll show you the lion himself.”',
  'Rattle, rattle, go all twenty-three badges, like a tambourine. “Himself? No, no, no,” squeaks Rodney. “I only asked for footprints. Footprints are plenty!”',
  'But {name} looks back. Big round footprints are following theirs, all the way through Wobblewood. Footprint, footprint, who made YOU?',
  'A lion made me! There stands Mewford Mildmane, huge and shy, holding a jam sandwich. “Hello?” he squeaks. “I’ve been saying it all day. Your badges are very loud.”',
  'Rodney hides behind {name}, rattling. “Badges are easy,” says Ermintrude. “Brave is a thing you do.” {name} whispers, “Rodney, what would a really brave explorer do?”',
  'Rodney takes off every badge. Clink, clink, clink. It is quiet at last. He steps forward, knees knocking. “H-hello, Mewford.” Mewford beams and shares his sandwich.',
  'Ermintrude chews him one real badge: Said Hello Anyway. Rodney Rattlebadge, what did you find? “A lion,” says Rodney, measuring Mewford’s paw. “And a friend.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Sir Rodney Rattlebadge, the meerkat explorer, wears twenty-three badges he gave himself: Bravest Ever, Lion-Finder, Never Scared Not Once. They jangle wherever he goes. {name} carries Rodney’s map.',
  '“Today I shall find a LION!” says Rodney. Then he coughs. “Well. Its footprints.” Into Wobblewood they march, jangling. And here’s one already! Footprint, footprint, who made you?',
  'Quack! A duck made me! “Pah,” says Rodney, stretching out his measuring tape. “If that had been a lion, I would have roared right back at it!” Jangle, jangle, go the badges.',
  'Another one, with prickles lying nearby! Footprint, footprint, who made you? Snuffle! A hedgehog made me! “A lion? Ha! I’d tickle its chin,” says Rodney. Jangle, jangle!',
  'A big, flat, slappy one this time. Footprint, footprint, who made you? Slap! A beaver’s tail made me! It is Ermintrude Knotwhistle, calmly chewing a log into a perfect point.',
  '“Beaver, beaver,” says Rodney, “have you seen any lion footprints?” Ermintrude chews, and thinks, and chews. “Footprints? I can do better than that. I’ll show you the lion himself.”',
  'Rattle, rattle, go all twenty-three badges, like a tambourine in a hurry. “Himself? No, no, no,” squeaks Rodney. “I only asked for footprints. Footprints are plenty, thank you!”',
  'But {name} looks back the way they came. Big round footprints are following theirs, all the way through Wobblewood, right up to here. Footprint, footprint, who made YOU?',
  'A lion made me! There stands Mewford Mildmane, huge and shy, holding a jam sandwich. “Hello?” he squeaks. “I’ve been saying hello all day. But your badges are very loud.”',
  'Rodney hides behind {name}, rattling all over. “Badges are easy,” says Ermintrude. “Brave is a thing you do.” {name} whispers, “Rodney, what would a really brave explorer do right now?”',
  'Rodney takes off every single badge. Clink, clink, clink. It is quiet at last. He steps forward, knees knocking. “H-hello, Mewford.” Mewford beams so wide, and shares his jam sandwich.',
  'Ermintrude chews Rodney one real badge out of wood: Said Hello Anyway. Rodney Rattlebadge, what did you find? “A lion,” says Rodney, measuring Mewford’s enormous paw. “And a friend.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Sir Rodney Rattlebadge, the meerkat explorer, wears twenty-three badges he made himself out of bottle tops: Bravest Ever, Lion-Finder, Never Scared Not Once. They jangle wherever he goes. {name} carries Rodney’s enormous map.',
  '“Today,” says Rodney, “I shall find a LION!” Then he coughs. “Well. Its footprints.” Into Wobblewood they march, jangling all the way. And here’s one already! Footprint, footprint, who made you?',
  'Quack! A duck made me! “Pah,” says Rodney, stretching out his measuring tape. “If that had been a lion, I would have roared right back at it, nose to nose!” Jangle, jangle, go the badges.',
  'Another one, with a few prickles lying nearby! Footprint, footprint, who made you? Snuffle! A hedgehog made me! “A lion? Ha! I would simply tickle its chin,” says Rodney. Jangle, jangle, jangle!',
  'A big, flat, slappy one this time, by the river. Footprint, footprint, who made you? Slap! A beaver’s tail made me! It is Ermintrude Knotwhistle, calmly chewing a log into a perfect point.',
  '“Beaver, beaver,” says Rodney grandly, “have you seen any lion footprints?” Ermintrude chews, and thinks, and chews some more. “Footprints? I can do better than that. I’ll show you the lion himself.”',
  'Rattle, rattle, rattle, go all twenty-three badges, like a tambourine in a hurry. “Himself? No, no, no,” squeaks Rodney. “I only asked for footprints. Footprints are plenty. Footprints are lovely, thank you!”',
  'But {name} looks back the way they came. Big round footprints are following theirs, all the way through Wobblewood, past the duck, past the hedgehog, right up to here. Footprint, footprint, who made YOU?',
  'A lion made me! There stands Mewford Mildmane, huge and shy, holding out a jam sandwich. “Hello?” he squeaks, in the smallest voice. “I’ve been saying hello all day. But your badges are very, very loud.”',
  'Rodney hides behind {name}, rattling all over. “Badges are easy to make,” says Ermintrude. “Brave is a thing you do.” And {name} whispers, “Rodney, what would a really brave explorer do right now?”',
  'Rodney takes off every single badge. Clink, clink, clink. It is quiet at last. He steps forward, knees knocking like spoons. “H-hello, Mewford.” Mewford beams the widest beam in Wobblewood, and shares his jam sandwich.',
  'Ermintrude chews Rodney one real badge out of wood: Said Hello Anyway. The other badges become the duck’s wind chime. Rodney Rattlebadge, what did you find? “A lion,” says Rodney, measuring Mewford’s enormous paw. “And a friend.”',
];

export default {
  id: 'sir-rodney-rattlebadge-only-wants-footprints',
  title: 'Sir Rodney Rattlebadge Only Wants the Footprints',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'repeat-predict',
  touches: ['shout-along', 'kind-heroes'],
  source: {
    tale: 'The Hunter and the Woodman',
    origin: 'Aesop’s Fables (Townsend no. 139)',
  },
  blurb:
    'Sir Rodney the meerkat has twenty-three bravery badges (he made them all himself) and wants to find a lion. Well. Its footprints. Kids shout “Footprint, footprint, who made you?” on every page, while {name} spots who has been tiptoeing behind them all along.',
  lesson: 'Being brave is what you do, not what you say.',
  artStyle:
    'Bright, chunky cut-paper collage with torn-paper edges, painted tissue leaves and visible scissor-cut shapes, like a sunny classroom wall come alive. Palette: leaf green, river teal, mustard yellow, sunset orange and jam red. Wobblewood is a friendly forest of tall, stripy paper trees, fat mushrooms and a winding river with stepping stones, with muddy patches where every footprint is shown big and clear at the bottom of the page so kids can guess who made it (a feather beside the duck print, prickles beside the hedgehog print, wood chips beside the beaver print). Sir Rodney Rattlebadge is a small, upright, sandy-brown meerkat with dark eye patches, a khaki explorer’s vest and a red sash covered in twenty-three round bottle-top badges in all colours, drawn with little jangle lines; he carries a long yellow measuring tape that keeps unrolling behind him. Ermintrude Knotwhistle is a stout, calm brown beaver with a flat, criss-cross-patterned tail, big orange front teeth, a blue checked neckerchief and a log-shaped lunch tin; she always has a few wood chips on her nose. Mewford Mildmane is a huge, soft, honey-coloured lion with a fluffy round mane, enormous paws, worried eyebrows and a very gentle smile, holding a jam sandwich; on every page from the second on, he is hiding badly somewhere in the background (behind a thin tree, under a lily pad, inside a bush with his tail sticking out), tiptoeing after the group, which the reader can spot long before anyone in the story does. The child carries a huge folded map. Funny, warm and never scary.',
  scenes: [
    'Sir Rodney the meerkat posing proudly in his red sash of twenty-three bottle-top badges, jangle lines everywhere; the child holding a huge map upside down.',
    'Entering Wobblewood: Rodney pointing dramatically at a small footprint in the mud with a feather beside it; far behind, a big honey-coloured tail sticks out from behind a thin tree.',
    'A duck waddling out of the reeds, quacking; Rodney measuring the print with his tape and puffing out his chest; Mewford peeking from behind a mushroom.',
    'A hedgehog snuffling out of the leaves beside a prickly print; Rodney miming tickling a lion’s chin; Mewford hiding badly under a lily pad on the river.',
    'By the river: a big flat tail print; Ermintrude the beaver calmly chewing a log into a point, wood chips on her nose; Mewford’s mane poking out of a bush.',
    'Ermintrude, mid-chew, pointing a paw back along the path; Rodney’s face starting to go pale under his eye patches.',
    'Rodney’s twenty-three badges rattling like a tambourine, shake lines everywhere, as he holds up his paws; Ermintrude unbothered, still chewing.',
    'The child turning to look back: a long line of big round lion footprints following their own footprints all the way through the forest.',
    'Mewford Mildmane revealed, huge and shy, holding out a jam sandwich with worried eyebrows and a tiny speech bubble saying “Hello?”',
    'Rodney hiding behind the child, rattling; Ermintrude speaking calmly; the child whispering to Rodney.',
    'Rodney setting his badges down in a neat pile and stepping forward with knocking knees; Mewford beaming and sharing his jam sandwich.',
    'Rodney wearing one wooden badge carved “Said Hello Anyway”, measuring Mewford’s enormous paw print with his tape; the duck happily ringing a new wind chime of bottle-top badges; Ermintrude and the child smiling.',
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
      ask: 'Here is a big flat footprint. How should {name} check it: measure it with Rodney’s tape, or have a good sniff?',
      options: [
        {
          icon: '📏',
          label: 'Measure it',
          line: '{name} measures it. Big and flat!',
        },
        {
          icon: '👃',
          label: 'Sniff it',
          line: '{name} sniffs it. It smells of wood!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Rodney is shaking. How should {name} help him be brave: hold his paw, or count to three together?',
      options: [
        {
          icon: '🤝',
          label: 'Hold his paw',
          line: '{name} holds Rodney’s paw tight.',
        },
        {
          icon: '3️⃣',
          label: 'Count to three',
          line: '“One, two, three,” count Rodney and {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
