import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Plums!',
  'Shake! BONK! Bonk.',
  'Tap, tap. “Share!”',
  'One, two, three.',
  'ROOOAR! FWING!',
  'SPLOOSH! Drip.',
  'Gulp. Skiffy?',
  'Push, push, push!',
  '“Who taught you?”',
  'Munch… ow. Alone.',
  '“Fun, all alone?”',
  'Sorry! Four piles!',
  'PLINK! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! A lion, a donkey and a little fox are going to pick plums. The little fox is Skiffy. She copies what everybody does!',
  'The lion shakes the tree. Shake, shake! BONK! A plum lands on his head. So Skiffy shakes the tree too. Bonk! She gets a plum on her head too!',
  'Now there is a big pile of plums. The lion wants to eat. Tap, tap, tap goes his foot. “Share them out!” he says.',
  'Mulberta the donkey makes three piles. She is very careful, so each pile is the same. Skiffy counts them too. One, two, three!',
  '“The SAME?” ROOOAR! The lion is mad. “I’m the king! I should get more!” STOMP! He stomps on the blanket so hard that it flips up! FWING!',
  'Mulberta was standing on the blanket. So it throws her up in the air, and she lands in the pond! SPLOOSH! Drip, drip. “Hm,” says Mulberta.',
  '“Skiffy! Now YOU share them!” says the lion. Skiffy looks at Mulberta in the pond. Gulp! She does not want to copy that!',
  'So Skiffy gives nearly all the plums to the lion. Push, push, push! She keeps just one for herself.',
  '“That’s better!” says the lion. “Who showed you how to share like that?” Skiffy points at the pond. “She did! I saw her go SPLOOSH!”',
  'The lion eats his plums all alone. He eats too many. Now his paws are sticky, his tummy hurts, and he has no one to talk to.',
  '{name} walks up to the lion. “Is it fun to have all the plums by yourself?” The lion thinks. No, it isn’t fun at all.',
  '“I’m sorry,” says the lion. He helps Mulberta out of the pond. She makes new piles, and they are all the same. There is one for {name} too!',
  'Now they all eat together. Skiffy flicks a plum stone. PLINK! It lands on the lion’s nose! The lion laughs, so Skiffy laughs. Then everybody laughs!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! Into the Moonplum Orchard go Rumbleford the lion, Mulberta the donkey and Skiffy the fox kit. Skiffy copies everything everybody does! Skip, skip, plod!',
  'Shake, shake! The lion shakes a tree. BONK! A plum lands on his mane. Skiffy copies everybody, so she shakes a tree too. Bonk. Tiny plum.',
  'Soon there’s a huge purple pile. Rumbleford is hungry, and he doesn’t like to wait. Tap, tap, tap goes his foot. “Share it out. Quickly.”',
  'Mulberta gets out her ruler. Measure, measure. She makes one pile, two piles, three piles, all exactly the same. That’s fair! Skiffy copies. “One, two, three!”',
  '“EQUAL?” roars Rumbleford. “I’m the KING! I should get the most!” ROOOAR! STOMP! He stomps so hard that the picnic blanket flips up like a catapult. FWING!',
  'Mulberta was standing on that blanket! She sails through the air. Wheee… SPLOOSH! She lands in the duck pond. A lily pad on her head. Drip, drip. “Hm.”',
  '“Skiffy! YOU share it!” Skiffy opens her mouth to copy the roar. Then she looks at Mulberta in the pond. Gulp. She doesn’t want to copy that!',
  'So Skiffy rolls nearly every plum over to the lion. Push, push, push! She keeps just one little plum for herself.',
  '“That’s better! Who taught you to share like that?” Skiffy points at the pond. “Mulberta did! I saw the splash!”',
  'Rumbleford sits on his plum mountain, all alone. Munch, munch. Sticky paws. Plums rolling. He eats so many that he gets a tummy ache. Nobody to talk to.',
  '{name} walks right up to the lion and asks, “Is a plum mountain fun all by yourself?” Rumbleford goes quiet. Sniff. No, it isn’t fun at all.',
  '“I’m sorry,” says Rumbleford. He lifts Mulberta out of the pond with his tail. Mulberta measures again: four fair piles, all the same. There’s one for {name} too!',
  'Munch, munch, all together. Then Skiffy flicks a plum stone. PLINK! Right on the lion’s nose. “Hmph.” Then Rumbleford laughs. Skiffy copies!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! Into the Moonplum Orchard go three friends: Rumbleford the lion, combing his huge mane; Mulberta the donkey, big and slow; and Skiffy the fox kit, small and quick. Skip, skip, plod, plod!',
  'Shake, shake! BONK! A plum lands right on the lion’s mane. Skiffy copies everybody, always, so she shakes a branch too. Bonk. One tiny plum lands on her own nose.',
  'Soon there’s a huge pile of purple plums. Rumbleford taps his foot. Tap, tap, tap. He hates waiting. “Share it out,” he grumbles. “Quickly.”',
  'Mulberta gets out her wooden ruler. Measure, measure, measure. One pile, two piles, three piles, all exactly the same size. Skiffy copies with a twig. “One, two, three!”',
  '“EQUAL?” roars Rumbleford. “EQUAL? I’m the KING of this orchard!” ROOOAR! STOMP! His paw lands on the picnic blanket, and it flips up like a catapult. FWING!',
  'Mulberta sails through the air, ears flapping. Wheee… SPLOOSH! She lands in the duck pond, with a lily pad on her head. Drip, drip. “Hm,” says Mulberta, very patiently.',
  '“Skiffy! YOU share it out!” Skiffy opens her mouth to copy the big roar. Then she looks at the pond. She looks at the lily pad. Gulp. She does NOT copy that.',
  'Push, push, push! Skiffy rolls nearly every plum over to the lion, until his pile is as tall as a tree. She keeps just one small, slightly squashed plum for herself.',
  '“Hmph! Who taught you to share like that?” asks Rumbleford. Skiffy points at the pond. “Mulberta did! I saw what happened to her. SPLOOSH. So I did it differently.”',
  'Rumbleford sits on top of his plum mountain. Munch, munch, munch. Sticky paws. Plums rolling everywhere. A tummy ache. And nobody to talk to. Over by the pond, the others are laughing.',
  '{name} walks right up to the grumpy lion and asks, “Is a whole plum mountain fun all by yourself?” Rumbleford opens his mouth. Shuts it. Goes very quiet. Sniff.',
  'Rumbleford reaches out his long tail and lifts Mulberta out of the pond. “Sorry about the… splash.” Mulberta gets out her ruler again. Four fair piles. One for {name}!',
  'Munch, munch, all together in the sunshine. Then Skiffy flicks a plum stone. PLINK! Right on the lion’s nose. Everyone freezes. “Hmph,” says Rumbleford. Then he laughs. HAR-HAR-HAR! Skiffy copies!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! Into the Moonplum Orchard go three friends: Rumbleford the lion, combing his enormous mane; Mulberta the donkey, big and slow and calm; and Skiffy the fox kit, small and quick and cheeky. Skip, skip, plod, plod!',
  'Shake, shake! BONK! A plum lands right on the lion’s beautiful mane. Skiffy copies everybody, always, so she shakes a little branch too. Bonk. One tiny plum lands on her own nose.',
  'Soon there’s a huge pile of purple plums, gleaming in the sun. Rumbleford taps his foot. Tap, tap, tap. He hates waiting more than anything. “Share it out,” he grumbles. “Quickly.”',
  'Mulberta gets out her wooden ruler. Measure, measure, measure. One pile, two piles, three piles, all exactly the same size, to the very last plum. Skiffy copies with a twig. “One, two, three!”',
  '“EQUAL?” roars Rumbleford. “EQUAL? I’m the KING of this orchard!” ROOOAR! STOMP! His big paw lands on the edge of the picnic blanket, and it flips up like a catapult. FWING!',
  'Mulberta sails through the air, ears flapping, legs paddling. Wheee… SPLOOSH! She lands in the duck pond, with a lily pad on her head like a hat. Drip, drip. “Hm,” says Mulberta, very patiently.',
  '“Skiffy! YOU share it out!” Skiffy opens her mouth to copy the big roar, like always. Then she looks at the pond. She looks at the lily pad. Gulp. This time, she does NOT copy that.',
  'Push, push, push! Skiffy rolls nearly every plum over to the lion, until his pile is as tall as a tree. She keeps just one small, slightly squashed plum for herself, and smiles sweetly.',
  '“Hmph! Who taught you to share like that?” asks Rumbleford. Skiffy points straight at the pond. “Mulberta did! I saw what happened to her. SPLOOSH. So I did it differently.”',
  'Rumbleford sits on top of his plum mountain. Munch, munch, munch. Sticky paws. Plums rolling away down the hill. A grumbly tummy ache. And nobody to talk to. Over by the pond, the others are laughing.',
  '{name} walks right up to the grumpy lion and asks a simple question: “Is a whole plum mountain fun all by yourself?” Rumbleford opens his mouth. Shuts it. Goes very, very quiet. Sniff.',
  'Rumbleford reaches out his long tail and lifts Mulberta gently out of the pond. “Sorry about the… splash.” Mulberta shakes off, then gets out her ruler again. Four fair piles this time. One for {name}!',
  'Munch, munch, all together in the warm sunshine. Then Skiffy flicks a plum stone. PLINK! Right on the lion’s nose. Everyone freezes. “Hmph,” says Rumbleford. Then he laughs. HAR-HAR-HAR! And of course, Skiffy copies!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! Into the Moonplum Orchard, under the purple moon, go three friends: Rumbleford the lion, combing his enormous golden mane; Mulberta the donkey, big and slow and calm; and Skiffy the fox kit, small and quick and very cheeky. Skip, skip, plod, plod!',
  'Shake, shake! BONK! A plum lands right on top of the lion’s beautiful mane, and he has to comb it all over again. Skiffy copies everybody, always, so she shakes a little branch too. Bonk. One tiny plum lands on her own nose.',
  'Soon there’s a huge pile of purple plums, gleaming in the sunshine. Rumbleford taps his foot. Tap, tap, tap. He hates waiting more than anything in the whole world. “Share it out,” he grumbles. “Quickly, please. Quicker than that.”',
  'Mulberta gets out her trusty wooden ruler. Measure, measure, measure. One pile, two piles, three piles, all exactly the same size, right down to the very last plum. Skiffy copies with a twig, tongue poking out. “One, two, three!”',
  '“EQUAL?” roars Rumbleford. “EQUAL? I am the KING of this orchard!” ROOOAR! STOMP! His big paw lands on the edge of the picnic blanket, and the whole blanket flips up like a catapult. FWING! Plums fly everywhere!',
  'Mulberta sails through the air, ears flapping, legs paddling like a swimmer. Wheee… SPLOOSH! She lands right in the middle of the duck pond, with a lily pad on her head like a hat. Drip, drip. “Hm,” says Mulberta, very patiently.',
  '“Skiffy! YOU share it out!” Skiffy opens her mouth to copy the big roar, just like always. Then she looks at the pond. She looks at the lily pad. She looks at the dripping donkey. Gulp. This time, she does NOT copy that.',
  'Push, push, push! Skiffy rolls nearly every single plum over to the lion, until his pile is as tall as a tree. She keeps just one small, slightly squashed plum for herself, and smiles her sweetest, most innocent smile.',
  '“Hmph! And who taught you to share like that?” asks Rumbleford, suspiciously. Skiffy points straight at the pond. “Mulberta did! I watched what happened to her. SPLOOSH. So I did it differently.” Mulberta waves a dripping hoof.',
  'Rumbleford sits on top of his plum mountain. Munch, munch, munch. Sticky paws. Sticky mane. Plums rolling away down the hill. A grumbly tummy ache. And nobody at all to talk to. Over by the pond, the others are laughing together.',
  '{name} walks right up to the grumpy lion and asks a very simple question: “Is a whole plum mountain any fun all by yourself?” Rumbleford opens his mouth. Shuts it. Opens it again. Goes very, very quiet. Sniff.',
  'Rumbleford reaches out his long tail and lifts Mulberta gently out of the pond. “Sorry about the… splash. And the roaring.” Mulberta shakes herself off, then gets out her ruler again. Four fair piles this time. One is for {name}!',
  'Munch, munch, all together in the warm sunshine. Then Skiffy flicks a plum stone. PLINK! Right on the end of the lion’s nose. Everyone freezes. “Hmph,” says Rumbleford. Then he laughs. HAR-HAR-HAR! And of course, Skiffy copies!',
];

export default {
  id: 'skiffy-scampwhistle-copies-everybody',
  title: 'Skiffy Scampwhistle Copies Everybody (Except the SPLOOSH)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'grumpy-heart'],
  source: {
    tale: 'The Lion, the Fox, and the Ass',
    origin: 'Aesop’s Fables (Townsend no. 159)',
  },
  blurb:
    'Skiffy the fox kit copies everybody: every shake, every count, every roar. But when a very grumpy lion flips Mulberta the donkey into the duck pond over a pile of plums, Skiffy decides some things are better not copied. BONK, FWING, SPLOOSH, with {name} in the middle of it.',
  lesson:
    'Watch what happens to others, and learn from their splashes so you don’t make the same mistake.',
  artStyle:
    'Bouncy, slapstick picture-book art in thick gouache with chunky colored-pencil outlines and lots of white space so the action reads clearly, big wobbly sound words (BONK, FWING, SPLOOSH, PLINK) painted right into the pictures. Palette: plum purple, leaf green, butter yellow, pond blue and a soft lilac sky with a pale purple moon over the orchard. Rumbleford is a huge, broad lion with a giant, perfectly combed golden mane he is always fussing with, a wide wooden comb tucked into it, droopy grumpy eyebrows and a tapping back foot. Mulberta Plodwell is an enormous, calm, grey donkey with a white nose, long soft ears and a wooden ruler always tucked behind her saddle strap; after the splash she wears a lily pad like a flat hat for the rest of the book. Skiffy Scampwhistle is a tiny, skinny orange fox kit with an oversized white-tipped tail, a striped green-and-yellow jumper and one stripy sock, always posed copying whoever is nearest. Visual gags: Skiffy mirroring every pose in miniature, the plum pile growing taller than the trees, a duck sitting on Mulberta’s lily-pad hat, plums rolling downhill behind the sulking lion.',
  scenes: [
    'The Moonplum Orchard under a purple moon: the child with Rumbleford the lion combing his mane, Mulberta the big donkey with her ruler, and little Skiffy the fox kit skipping.',
    'Rumbleford shaking a tree with a plum bonking his mane; Skiffy beside him copying the pose, a tiny plum bonking her nose.',
    'A huge gleaming pile of purple plums on a picnic blanket; Rumbleford tapping his foot, arms folded.',
    'Mulberta measuring three exactly equal piles with her ruler; Skiffy measuring with a twig, tongue out.',
    'Rumbleford mid-roar stomping on the blanket edge; the blanket flipping up like a catapult, plums flying.',
    'Mulberta sailing through the air with flapping ears, then sitting in the duck pond with a lily pad hat, dripping and patient.',
    'Skiffy with her mouth open mid-copy-roar, eyes sliding sideways to the pond, a big GULP.',
    'Skiffy pushing a tree-tall pile of plums toward the lion, holding one small squashed plum behind her back.',
    'Rumbleford squinting suspiciously; Skiffy pointing at Mulberta in the pond, who waves a dripping hoof.',
    'Rumbleford alone on a plum mountain, sticky and sulky, plums rolling downhill; tiny figures laughing by the pond in the background.',
    'The child standing face to face with the big lion, asking; Rumbleford’s mouth open, then shut, a single sniff.',
    'Rumbleford lifting Mulberta out of the pond with his long tail; Mulberta measuring four fair piles, one with the child’s name on a leaf.',
    'Everyone munching together in the sun; a plum stone pinging off the lion’s nose with a PLINK; Rumbleford laughing and Skiffy copying the laugh.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'Time to pick plums! How should {name} help: shake a branch or hold out a basket?',
      options: [
        {
          icon: '🌳',
          label: 'Shake a branch',
          line: '{name} shakes a branch. Plop, plop, plop!',
        },
        {
          icon: '🧺',
          label: 'Hold a basket',
          line: '{name} holds out a basket. Plop, plop, plop!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Skiffy has to share the plums! What should {name} do: point at the pond, or give a thumbs up?',
      options: [
        {
          icon: '👉',
          label: 'Point at the pond',
          line: '{name} points at the pond. Skiffy nods. Already on it.',
        },
        {
          icon: '👍',
          label: 'Give a thumbs up',
          line: '{name} gives a thumbs up. Skiffy winks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
