import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the heart, guided by Rory the lion, who has big
// feelings that come out as big ROARS: the heart is a muscle about the size
// of your fist, in the chest, not shaped like a drawn love-heart; it pumps
// blood through blood vessels to the whole body; blood carries oxygen from
// the lungs and goodness from food; the heart has four chambers, and the
// "lub-dub" sound is its valves closing; René Laennec made the first
// stethoscope from a rolled tube in 1816; you can feel your pulse at the
// wrist or neck; a child's heart beats faster than a grown-up's, more than
// 100,000 times a day; moving and big feelings make it beat faster; slow
// breathing helps it calm down; it slows down during sleep.
//
// Facts checked against: KidsHealth (Nemours), "Your Heart & Circulatory
// System"; American Heart Association, "Target Heart Rates" and "How the
// Healthy Heart Works"; NHS, "How to check your pulse"; Britannica,
// "stethoscope" and "René Laennec."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'ROAR! Hi, {name}! I’m Rory!',
  'My heart! Thump!',
  'Pump, pump, pump!',
  'Blood goes round!',
  'Lub-dub! Listen!',
  'Thump, thump, thump!',
  'Run! Faster, faster!',
  'Big feelings! Thump!',
  'Smell the flower. Blow!',
  'Slow and sleepy. Night, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'ROAR! Oops. Hi, {name}. I’m Rory the lion. When I have big feelings, my heart goes THUMP!',
  'Your heart is in your chest. It’s about as big as your fist. Make a fist!',
  'Your heart is a pump. Squeeze, squeeze! It pushes blood all around your body.',
  'Blood carries air and food goodness from your nose to your toes!',
  'Your heart makes a sound: lub-dub, lub-dub. Doctors listen with a stethoscope.',
  'Put two fingers on your wrist or neck. Can you feel thump, thump? That’s your pulse!',
  'When you run and jump, your heart beats faster to keep you going!',
  'Big feelings make my heart beat fast too. Scared, cross or excited: THUMP, THUMP!',
  'Slow breaths help. Smell the flower... blow out the candle. My heart slows down.',
  'At night, your heart slows down and keeps you cosy. Goodnight, {name}. Goodnight, heart!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'ROAR! Oops, sorry. Hi, {name}. I’m Rory the lion. When I have big feelings, I roar, and my heart goes THUMP, THUMP! What is my heart, anyway? Let’s find out!',
  'Your heart is inside your chest, a little to the left. It’s about as big as your fist. Make a fist! And it isn’t shaped like a love-heart. It’s more like a big strawberry!',
  'Your heart is a strong muscle and a pump. Squeeze, rest, squeeze, rest! It pushes blood through tubes called blood vessels, all around your body.',
  'Blood carries oxygen, a part of the air you breathe in, and goodness from your food. It takes them from your nose to your toes!',
  'Your heart has four little rooms with doors. When the doors shut, they go lub-dub! Doctors listen with a stethoscope. The first one was a rolled-up tube!',
  'Put two fingers on your wrist or the side of your neck. Can you feel thump, thump? That’s your pulse. Kids’ hearts beat faster than grown-ups’ hearts!',
  'When you run, jump and dance, your muscles need more oxygen. So your heart beats faster and faster to bring it!',
  'Big feelings make my heart beat fast too. When I’m scared, cross or super excited, it goes THUMP, THUMP, THUMP, and out comes a ROAR!',
  'Slow breaths help. Smell the flower, breathe in slowly... blow out the candle, breathe out slowly. Again! My heart slows down, and so does my roar.',
  'Your heart works all day and all night, even while you sleep. At night it slows down. Hand on heart, {name}. Thump... thump... Goodnight, heart!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'ROAR! Oops, sorry. Hi, {name}. I’m Rory the lion. When I have big feelings, I roar before I can stop it, and my heart goes THUMP, THUMP, THUMP! What is that thumping thing in my chest, anyway? Let’s find out together!',
  'Your heart is inside your chest, a little to the left, safe behind your ribs. It’s about as big as your fist. Make a fist! And it isn’t shaped like the love-hearts we draw. It’s more like a big, upside-down strawberry!',
  'Your heart is a strong muscle and a pump. Squeeze, rest, squeeze, rest! With every squeeze, it pushes blood through tubes called blood vessels, all around your body and back again.',
  'Blood is a busy delivery truck. It carries oxygen, the part of the air your body needs, from your lungs, and goodness from your food. It drops them off everywhere, from your nose to your toes!',
  'Your heart has four little rooms, with doors called valves between them. When the doors shut, they go lub-dub, lub-dub! Doctors listen with a stethoscope. In 1816, a doctor named René Laennec made the first one from a rolled-up tube!',
  'Put two fingers on your wrist or the side of your neck. Can you feel thump, thump? That’s your pulse, your heart pushing blood. Kids’ hearts beat faster than grown-ups’ hearts, more than 100,000 times every day!',
  'When you run, jump and dance, your muscles need lots more oxygen. So your heart beats faster and faster to bring it, and you breathe faster too. Playing makes your heart stronger!',
  'Big feelings make my heart beat fast too. When I’m scared, cross or super excited, my body gets ready for action. My heart goes THUMP, THUMP, THUMP, and out comes a ROAR! Feelings are okay. Roaring at friends isn’t.',
  'So I tried slow breaths. Smell the flower, breathe in slowly... blow out the candle, breathe out slowly. Again! My heart slowed down, my roar went quiet, and I could use my words instead.',
  'Your heart works all day and all night, your whole life long, even while you sleep. At night it slows right down. Hand on heart, {name}. Thump... thump... Playing, good food and sleep keep it strong. Goodnight, heart!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'ROAR! Oops, sorry. Hi, {name}. I’m Rory the lion. When I have big feelings, a roar comes out before I can stop it, and my heart goes THUMP, THUMP, THUMP! What is that thumping thing in my chest, and why does it go so fast? Let’s find out together!',
  'Your heart is inside your chest, a little to the left, safe behind your ribs like a treasure in a cage. It’s about as big as your fist. Make a fist! And it isn’t shaped like the love-hearts we draw. It’s more like a big, upside-down strawberry!',
  'Your heart is a strong muscle and a pump that never takes a holiday. Squeeze, rest, squeeze, rest! With every squeeze, it pushes blood through tubes called blood vessels, all around your body and back again.',
  'Blood is like a busy delivery truck. It picks up oxygen, the part of the air your body needs, from your lungs, and goodness from your food. Then it drops them off everywhere, from your nose to your toes, and carries away the rubbish.',
  'Your heart has four little rooms, with doors called valves between them, so blood only goes one way. When the doors shut, they go lub-dub, lub-dub! Doctors listen with a stethoscope. In 1816, a doctor named René Laennec made the very first one from a rolled-up tube!',
  'Put two fingers on your wrist or the side of your neck. Can you feel thump, thump? That’s your pulse, each push of blood from your heart. Kids’ hearts beat faster than grown-ups’ hearts, more than 100,000 times every day!',
  'When you run, jump and dance, your muscles need lots more oxygen. So your heart beats faster and faster to bring it, and you breathe faster too. Hearts are muscles, so playing every day makes them stronger!',
  'Big feelings make my heart beat fast too. When I’m scared, cross or super excited, my body gets ready for action, just in case. My heart goes THUMP, THUMP, THUMP, and out comes a ROAR! Feelings are always okay. Roaring at friends isn’t.',
  'So I tried slow breaths. Smell the flower, breathe in slowly through the nose... blow out the candle, breathe out slowly through the mouth. Again, and again! My heart slowed down, my roar went quiet, and I could use my words instead.',
  'Your heart works all day and all night, your whole life long, even while you sleep. At night it slows right down and rests between beats. Hand on heart, {name}. Thump... thump... Playing, good food and plenty of sleep keep it strong. Goodnight, heart!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'ROAR! Oops, sorry. Hi, {name}. I’m Rory the lion. When I have big feelings, a roar comes out before I can stop it, and my heart goes THUMP, THUMP, THUMP! What is that thumping thing in my chest, and why does it go so fast when I’m upset? Let’s find out together, like real heart detectives!',
  'Your heart is inside your chest, a little to the left, safe behind your ribs like a treasure in a cage. It’s about as big as your fist, and it grows as you grow. Make a fist! And it isn’t shaped like the love-hearts we draw. It’s more like a big, upside-down strawberry!',
  'Your heart is a strong muscle and a pump that never takes a holiday. Squeeze, rest, squeeze, rest! With every squeeze, it pushes blood through tubes called blood vessels: arteries carry blood away from the heart, and veins bring it back again.',
  'Blood is like a busy delivery truck. It picks up oxygen, the part of the air your body needs, from your lungs, and goodness from your food. Then it drops them off everywhere, from your nose to your toes, and carries away the rubbish your body doesn’t need.',
  'Your heart has four little rooms, two at the top and two at the bottom, with doors called valves between them, so blood only goes one way. When the doors shut, they go lub-dub, lub-dub! Doctors listen with a stethoscope. In 1816, a doctor named René Laennec made the very first one from a rolled-up tube!',
  'Put two fingers on your wrist or the side of your neck. Can you feel thump, thump? That’s your pulse, each push of blood from your heart. Count the beats while a grown-up watches the clock! Kids’ hearts beat faster than grown-ups’ hearts, more than 100,000 times every day!',
  'When you run, jump and dance, your muscles need lots more oxygen. So your heart beats faster and faster to bring it, and you breathe faster too. Hearts are muscles, so playing and moving every day makes them stronger, just like lifting makes arms stronger!',
  'Big feelings make my heart beat fast too. When I’m scared, cross or super excited, my body gets ready for action, just in case: heart racing, paws tight, cheeks hot. My heart goes THUMP, THUMP, THUMP, and out comes a ROAR! Feelings are always okay. Roaring at friends isn’t.',
  'So I tried slow breaths. Smell the flower, breathe in slowly through the nose... blow out the candle, breathe out slowly through the mouth. Again, and again! Slow breathing tells the body it’s safe. My heart slowed down, my roar went quiet, and I could use my words instead.',
  'Your heart works all day and all night, your whole life long, even while you sleep. At night it slows right down and rests a tiny bit between beats. Hand on heart, {name}. Thump... thump... Playing, good food and plenty of sleep keep it strong. Goodnight, heart!',
];

export default {
  id: 'my-heart-goes-thump',
  title: 'My Heart Goes Thump',
  mood: 'daytime',
  genre: 'learnBody',
  blurb:
    'Rory the lion has big feelings that make his heart go THUMP, so he and {name} find out what a heart is: a fist-sized pump that sends blood from nose to toes, goes lub-dub, beats faster when you run, and slows down with a few calm breaths.',
  lesson:
    'True facts: the heart is a muscle about the size of your fist, in the chest a little to the left; it pumps blood through blood vessels (arteries and veins); blood carries oxygen from the lungs and nutrients from food; the heart has four chambers and valves that make the lub-dub sound; René Laennec invented the stethoscope in 1816; you can feel your pulse at the wrist or neck; children’s hearts beat faster than adults’, more than 100,000 times a day; exercise and strong feelings raise the heart rate; slow breathing helps calm it; it slows during sleep. Also: feelings are okay, and slow breaths help you use words instead of roars.',
  artStyle:
    'Warm, cosy body-science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at bedtime), with a heartbeat palette: soft cherry red, warm peach, sky blue and sunny gold, with a little pulse-line border. Rory is a young lion with a fluffy golden mane that puffs up when he has big feelings and lies flat when he calms down. The heart is drawn friendly and simple, like an upside-down strawberry with a smile, never gory. The pages show Rory roaring by accident, a fist next to a heart, little red delivery trucks zooming along tube-roads to the toes, four little rooms with tiny doors, an old rolled-up stethoscope, fingers on a wrist, kids running and dancing, Rory’s mane puffing up, smelling a flower and blowing a candle, and a sleepy hand on a heart at bedtime.',
  scenes: [
    'Rory the lion with his mane puffed up after an accidental ROAR, looking sorry; the child giggling beside him.',
    'The child making a fist next to a friendly drawn heart the same size, shaped like an upside-down strawberry.',
    'The heart squeezing like a pump, sending blood along winding tube-roads all around a simple outline of a body.',
    'Tiny red delivery trucks carrying bubbles of air and little food parcels from the lungs to the toes.',
    'A doctor’s stethoscope listening to lub-dub, and an old rolled-up tube from long ago beside it.',
    'The child with two fingers on a wrist, counting, little thump marks floating up.',
    'The child and Rory running, jumping and dancing in a sunny meadow, little beating hearts floating overhead.',
    'Rory’s mane puffing up huge with a big feeling, a storm cloud of THUMPs around him.',
    'Rory and the child smelling a flower and blowing out a candle, slow breath swirls, Rory’s mane settling.',
    'The child tucked in bed, hand on heart, Rory curled up at the foot of the bed, soft lamplight.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Where should {name} feel for a pulse: on the wrist, or on the side of the neck?',
      options: [
        {
          icon: '✋',
          label: 'Wrist',
          line: '{name} finds a thump, thump on the wrist. Now, can we make it go faster?',
        },
        {
          icon: '🦒',
          label: 'Neck',
          line: '{name} finds a thump, thump on the neck. Now, can we make it go faster?',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which calm breath should {name} show Rory first: smell the flower, or blow out the candle?',
      options: [
        {
          icon: '🌸',
          label: 'Smell the flower',
          line: '{name} smells a pretend flower, slow and deep. Rory copies, and his mane begins to settle.',
        },
        {
          icon: '🕯️',
          label: 'Blow the candle',
          line: '{name} blows out a pretend candle, slow and long. Rory copies, and his mane begins to settle.',
        },
      ],
    },
  ],
  voice: 'repeat-predict',
  touches: ['feelings-strategy', 'shout-along', 'talks-to-reader'],
} satisfies StarterStory;
