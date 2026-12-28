import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Petronella. Shhh, {name}.',
  'My Pillow Palace!',
  'Chirp? STOMP! Quiet!',
  'Hum? STOMP! Quiet!',
  'Snore? STOMP! Quiet!',
  'Bodkin! CRUNCH!',
  'My palace! Flat!',
  'ROAR!',
  'Who squashed it?',
  '{name} points. A daisy?',
  'Oh. It was me.',
  'Sorry. Sorry. Sorry.',
  'Everyone helps.',
  'Chirp. Hum. Snore.',
  'Goodnight, {name}. Shhh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Petronella. I’m a lion. It has to be QUIET when I sleep! You can stay here, {name}. But you have to whisper. Shh!',
  'I make a Pillow Palace. That’s a fancy house made of pillows! I have seven pillows and three blankets. The top pillow has a pretty tassel. It’s perfect.',
  'Chirp, chirp! It’s the crickets. Too loud! STOMP, STOMP! “QUIET!” I don’t look down when I walk.',
  'Hum, hum! Now it’s the mice. STOMP, STOMP! “QUIET!” I don’t look down. Why should I?',
  'Snore! Now it’s the hedgehog. STOMP, STOMP! “QUIET!” There! Now it’s nice and quiet.',
  'But who’s this? It’s Bodkin the bull. He’s asleep, and he’s walking! CRUNCH! He walks right on my Pillow Palace!',
  'Now it’s all flat! And Bodkin just keeps on walking. He didn’t even look! How could he not see it?',
  'I’m so mad that I ROAR! Tuskington comes running. He’s a pig who helps people find things. He has a lantern.',
  '“Someone stepped on my palace!” I tell him. “That’s funny,” he says. “Three other homes got stepped on tonight too.”',
  '{name} points at my slipper. Some things are stuck to it. There’s a stone, a flower and a leaf. Hmm. How did they get there?',
  'Oh no! Those are bits of their homes! When I went STOMP, I stepped on them. I did just what Bodkin did to me!',
  'So I go and say I’m sorry. I say it to the crickets, the mice and the hedgehog. Then I fix their homes.',
  'They all come and help me fix my palace too! Bodkin wakes up. “I’m sorry,” he says, and he helps us.',
  'Chirp, chirp. Hum, hum. Snore. I don’t mind it now! It sounds like a bedtime song.',
  'Goodnight, crickets. Goodnight, mice. Goodnight, Bodkin. Goodnight, {name}. Now I look down when I walk. Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Petronella Roarington, a lioness, and I need my sleep. Real, QUIET sleep. You may stay, {name}, but whisper.',
  'Tonight I build my Pillow Palace, a fancy house of pillows. Seven pillows. Three blankets. One golden tassel. It is perfect, just like me.',
  'But the crickets are chirping. STOMP, STOMP, STOMP. “QUIET!” I roar. I do not look down. Why would I?',
  'Then the mice start humming. STOMP, STOMP. “QUIET!” I do not look down. The ground is very far away.',
  'Then the hedgehog starts snoring. STOMP. “QUIET!” At last, everything is quiet. I swish back to my palace.',
  'But who is this? Bodkin Bumblehoof the bull, sleepwalking in his nightcap. CRUNCH! Right through my Pillow Palace!',
  'My palace is FLAT. Bodkin just keeps sleepwalking, hugging his teddy. He did not even notice. How can anyone not notice?',
  'I roar the biggest roar in the grove. Tuskington Snoutwhistle, the boar who hunts for lost things, trots up with his lantern.',
  '“Someone squashed my palace without looking!” I wail. Tuskington scratches his snout. “Funny. Three other homes got squashed tonight too.”',
  '{name} points at my fluffy slipper. Stuck to it are a tiny pebble, a daisy and a crunchy leaf. Hmm.',
  'Oh. Oh no. A pebble house, a daisy tent, a leaf bed. I squashed them all. “Now you know how they feel,” says Tuskington.',
  'Saying sorry is hard for a lioness. It is a small word, but very heavy. I say it three times anyway, and I fix everything.',
  'Then the crickets, the mice and the hedgehog help fix MY palace. Bodkin wakes up, says sorry, and lends me his teddy for the night.',
  'Chirp, chirp. Hum, hum. Snore. Funny. Now it all sounds like a lullaby.',
  'Goodnight, crickets. Goodnight, Bodkin. Goodnight, {name}. I am Petronella Roarington, and now I look where I step. Mostly. Shhh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Petronella Roarington, a lioness with curlers in my mane and fluffy slippers on my paws, and I need my sleep. Real, deep, QUIET sleep. You may stay, {name}, but only if you whisper.',
  'Tonight I build my Pillow Palace under the big purple moon. Seven pillows. Three blankets. One golden tassel on the very top. It is perfect, just like me.',
  'But the crickets are chirping. Chirp, chirp, chirp. I stomp over in my slippers. STOMP, STOMP, STOMP. “QUIET!” I roar. I do not look down. Why would I?',
  'I lie down. Then the mice start humming. Hum, hum, hum. STOMP, STOMP. “QUIET!” I roar. I do not look down. The ground is very far away from a lioness.',
  'I lie down again. Then the hedgehog starts snoring. Snorrrre. STOMP. “QUIET!” And at last, everything is quiet. I swish back to my palace, very pleased with myself.',
  'But who is this? Bodkin Bumblehoof the bull, sleepwalking in a striped nightcap, hugging a teddy, with his eyes tight shut. CRUNCH! He walks right through my Pillow Palace!',
  'My palace is FLAT. Seven squashed pillows. One bent tassel. And Bodkin just keeps sleepwalking off into the grass. He did not even notice. How can anyone not notice?',
  'So I roar the biggest roar in the whole grove. Up trots Tuskington Snoutwhistle, the old boar who hunts for lost things, with his lantern and his spectacles.',
  '“Someone squashed my palace without even looking!” I wail. Tuskington scratches his snout. “Funny,” he says. “I have been hunting all night. Three other homes got squashed too.”',
  '{name} holds the lantern close to my fluffy slipper. And there, stuck to the fluff, are a tiny pebble, a white daisy and a crunchy brown leaf. Hmm.',
  'Oh. Oh no. The crickets’ pebble house. The mice’s daisy tent. The hedgehog’s leaf bed. I squashed them all, and I did not even notice. “Now you know how they feel,” says Tuskington, gently.',
  'Saying sorry is very hard for a lioness. It is a small word, but very heavy. I say it three times anyway. Then I tiptoe around and fix everything, very quietly.',
  'And then the crickets, the mice and the hedgehog help fix MY palace. Bodkin wakes up, is very sorry, and lends me his teddy. It is a little bit damp.',
  'Chirp, chirp. Hum, hum. Snorrrre. I lie very still and listen. Funny. It is not noise at all. Now it sounds like a lullaby.',
  'Goodnight, crickets. Goodnight, Bodkin. Goodnight, {name}. I am Petronella Roarington, and now I look where I step. Mostly. Shhh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Petronella Roarington, a lioness with pink curlers in my mane and fluffy slippers on my paws, and I need my sleep. Real, deep, QUIET sleep. You may stay, {name}, but only if you whisper. Very softly.',
  'Tonight I build my Pillow Palace under the big purple moon. Seven pillows. Three blankets. One golden tassel on the very top. It is perfect in every way, just like me.',
  'But the crickets are chirping. Chirp, chirp, chirp. I stomp over in my fluffy slippers. STOMP, STOMP, STOMP. “QUIET!” I roar. I do not look down. Why would I? I am a lioness.',
  'I lie down. Then the mice start humming a song. Hum, hum, hum. STOMP, STOMP. “QUIET!” I roar. I do not look down. The ground is very far away from a lioness’s nose.',
  'I lie down again. Then the hedgehog starts snoring. Snorrrre. STOMP. “QUIET!” And at last, everything is perfectly quiet. I swish back to my palace, very pleased with myself indeed.',
  'But who is this? Bodkin Bumblehoof the bull, sleepwalking in a striped nightcap, hugging a teddy, with his eyes tight shut. CRUNCH! He walks straight through my Pillow Palace and out the other side!',
  'My palace is FLAT. Seven squashed pillows. One bent tassel. And Bodkin just keeps sleepwalking off into the long grass, snoring gently. He did not even notice. How can anyone not notice?',
  'So I roar the biggest roar in the whole moonlit grove. Up trots Tuskington Snoutwhistle, the old boar who hunts for lost things, with his swinging lantern and his little round spectacles.',
  '“Someone squashed my palace without even looking!” I wail. Tuskington scratches his snout thoughtfully. “Funny,” he says. “I have been hunting all night long. Three other homes got squashed tonight too.”',
  '{name} holds the lantern close to my fluffy slipper. And there, stuck in the fluff, are a tiny grey pebble, a white daisy and a crunchy brown leaf. Hmm. Hmmm. I do not like this clue.',
  'Oh. Oh no. The crickets’ pebble house. The mice’s daisy tent. The hedgehog’s leaf bed. I squashed them all, and I did not even notice. “Now you know how they feel,” says Tuskington, very gently.',
  'Saying sorry is very hard for a lioness. It is a small word, but very, very heavy. I say it three times anyway. Then I tiptoe around in my slippers and fix everything, very quietly.',
  'And then, what a surprise, the crickets, the mice and the hedgehog help fix MY palace. Bodkin wakes up, is very sorry, and lends me his teddy. It is a little bit damp. I keep it anyway.',
  'Chirp, chirp. Hum, hum. Snorrrre. I lie very still in my palace and listen. Funny. It is not noise at all. Now it sounds like a lullaby, soft and slow.',
  'Goodnight, crickets. Goodnight, mice. Goodnight, Bodkin. Goodnight, {name}. I am Petronella Roarington, and now I always look where I step. Mostly. Shhh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Petronella Roarington, a lioness with pink curlers in my magnificent mane and fluffy slippers on my paws, and I need my sleep. Real, deep, perfectly QUIET sleep. You may stay, {name}, but only if you whisper. Very, very softly.',
  'Tonight I build my Pillow Palace in the Hush Grove under the big purple moon. Seven pillows. Three blankets. One golden tassel on the very top. It is perfect in every way, which is exactly like me.',
  'But the crickets are chirping. Chirp, chirp, chirp. I stomp over in my fluffy slippers. STOMP, STOMP, STOMP. “QUIET!” I roar, and my curlers bounce. I do not look down. Why would I? I am a lioness.',
  'I lie down. Then the mice start humming a song. Hum, hum, hum. STOMP, STOMP. “QUIET!” I roar. I do not look down. The ground is very far away from a lioness’s important nose.',
  'I lie down again. Then the hedgehog starts snoring. Snorrrre. STOMP. “QUIET!” And at last, everything is perfectly, beautifully quiet. I swish back to my palace, extremely pleased with myself indeed.',
  'But who is this? Bodkin Bumblehoof the bull, sleepwalking in a striped nightcap, hugging a teddy, with his eyes squeezed tight shut. CRUNCH! He plods straight through my Pillow Palace and right out the other side!',
  'My palace is FLAT. Seven squashed pillows. Three crumpled blankets. One bent tassel. And Bodkin just keeps sleepwalking off into the long grass, snoring gently. He did not even notice. How can anyone not notice?',
  'So I roar the biggest, crossest roar in the whole moonlit grove. Up trots Tuskington Snoutwhistle, the old boar who hunts for lost things, with his swinging lantern, his little round spectacles and a notebook.',
  '“Someone squashed my palace without even looking!” I wail, as dramatically as I can. Tuskington scratches his snout thoughtfully. “Funny,” he says. “I have been hunting all night long. Three other homes got squashed tonight too.”',
  '{name} holds the lantern close to my fluffy slipper. And there, stuck in the fluff, are a tiny grey pebble, a white daisy and a crunchy brown leaf. Hmm. Hmmm. I do not like this clue one little bit.',
  'Oh. Oh no. The crickets’ pebble house. The mice’s daisy tent. The hedgehog’s leaf bed. I squashed them all with my STOMPING, and I did not even notice. “Now you know exactly how they feel,” says Tuskington, very gently.',
  'Saying sorry is very hard for a lioness. It is a small word, but very, very heavy, like a pillow full of rocks. I say it three times anyway. Then I tiptoe around in my slippers and fix everything, very quietly.',
  'And then, what a surprise, the crickets, the mice and the hedgehog all help fix MY palace. Bodkin wakes up, is terribly sorry, and lends me his teddy. It is a little bit damp. I keep it anyway, just for tonight.',
  'Chirp, chirp. Hum, hum. Snorrrre. I lie very still in my palace and listen, my curlers on the pillow. Funny. It is not noise at all, really. Now it sounds like a lullaby, soft and slow and sleepy.',
  'Goodnight, crickets. Goodnight, mice. Goodnight, hedgehog and Bodkin and Tuskington. Goodnight, {name}. I am Petronella Roarington, and now I always look where I step. Mostly. Shhh.',
];

export default {
  id: 'petronella-roarington-needs-it-quiet',
  title: 'Petronella Roarington Needs It QUIET',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'talks-to-reader'],
  source: {
    tale: 'The Bull, the Lioness, and the Wild-Boar Hunter',
    origin: "Aesop's Fables (Townsend no. 174)",
  },
  blurb:
    'Petronella the lioness needs it QUIET, so she stomps over to tell everyone. Then a sleepwalking bull flattens her Pillow Palace without noticing, and {name} finds three very awkward clues stuck to her slippers.',
  lesson:
    'When someone squashes something you love, remember how others felt when you did it to them, and be gentle.',
  artStyle:
    'Soft ink and wash at night, with dry watercolor blooms and a few touches of white gouache for moonlight; deep indigo, lavender and plum, with warm lantern-gold pools of light. Setting: the Hush Grove, a sleepy grassland of fat baobab-like trees under one huge purple moon and scattered stars. Petronella Roarington is a tall, elegant golden lioness with a big honey-coloured mane full of pink foam curlers, a satin eye mask pushed up on her forehead and enormous fluffy lilac slippers; she narrates, often glancing at the reader with one raised eyebrow. On her stomping pages a small squashed thing is visible under her slipper that she never looks at: a pebble house of crickets, a daisy tent of mice, a leaf bed of a hedgehog. Bodkin Bumblehoof is a huge, gentle black-and-white bull in a long red-and-white striped nightcap, eyes shut, hugging a worn teddy. Tuskington Snoutwhistle is an old bristly brown wild boar with small round spectacles, a brass lantern and a notebook. The Pillow Palace is seven pastel pillows and three blankets with a golden tassel on top. Wry and cosy, getting darker and softer page by page.',
  scenes: [
    'Petronella in curlers, eye mask and fluffy slippers, shushing the reader with one claw to her lips; the child beside her whispering.',
    'Petronella proudly finishing the Pillow Palace of seven pillows, three blankets and a golden tassel under the purple moon.',
    'Petronella stomping at chirping crickets, nose in the air; under her slipper a tiny pebble house goes flat.',
    'Petronella stomping at humming mice; under her slipper a daisy tent flattens; mice dashing aside.',
    'Petronella stomping at a snoring hedgehog; a leaf bed scattered; the hedgehog blinking awake; Petronella smug.',
    'Bodkin the bull sleepwalking in a striped nightcap, hugging a teddy, plodding right through the Pillow Palace.',
    'The flattened palace, a bent tassel, Petronella aghast; Bodkin wandering off into the grass, still asleep.',
    'Petronella mid-roar, curlers flying; Tuskington the boar trotting up with lantern, spectacles and notebook.',
    'Petronella wailing dramatically; Tuskington reading a list of three squashed homes from his notebook.',
    'The child holding the lantern down to Petronella’s fluffy slipper; a pebble, a daisy and a leaf stuck in the fluff.',
    'Petronella looking down at last, ears flat; the crickets, mice and hedgehog peeking at her; Tuskington kind.',
    'Petronella tiptoeing, rebuilding the pebble house, re-pitching the daisy tent and patting the leaf bed.',
    'Everyone helping rebuild the Pillow Palace; Bodkin awake and sheepish, handing over his damp teddy.',
    'Petronella lying in her palace listening, crickets and mice and hedgehog drowsing nearby; music notes drifting.',
    'Everyone asleep under the purple moon; Petronella with one eye open, a claw to her lips; the child’s lantern dim.',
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
      ask: 'The Pillow Palace needs one last touch. Should {name} fluff the top pillow, or straighten the tassel?',
      options: [
        {
          icon: '🛏️',
          label: 'Fluff the pillow',
          line: '{name} fluffs the top pillow. Perfect. And then I hear it.',
        },
        {
          icon: '🎀',
          label: 'Straighten the tassel',
          line: '{name} straightens the tassel. Perfect. And then I hear it.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Tuskington hands over his lantern. Where should {name} shine it: on the grass, or on my slippers?',
      options: [
        {
          icon: '🌾',
          label: 'On the grass',
          line: '{name} shines the lantern on the grass, then lower, and lower, until…',
        },
        {
          icon: '🥿',
          label: 'On the slippers',
          line: '{name} shines the lantern right at my feet, and…',
        },
      ],
    },
  ],
} satisfies StarterStory;
