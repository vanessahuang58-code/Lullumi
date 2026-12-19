import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about worry, guided by Bramble the hedgehog, who
// worries a lot: worry is a feeling about things that might happen, and it
// is the brain trying to keep you safe; a little worry can help (like looking
// both ways), but too much makes things feel bigger than they are; worry
// shows in the body as tummy butterflies, a tight chest, trouble sleeping;
// "what if" thoughts can snowball; slow belly breathing helps the body calm
// down; drawing or writing worries and putting them in a worry jar helps put
// them aside for later; "worry detective" questions (what's most likely to
// happen? what could I do?) help the thinking brain; sharing worries with a
// trusted grown-up makes them lighter; tiny brave steps, a little at a time,
// make scary things easier, and worry usually shrinks when we do them.
//
// Based on child-development guidance from: KidsHealth (Nemours), "Worries"
// and "Belly Breathing"; Child Mind Institute, "What to Do (and Not Do) When
// Children Are Anxious"; NHS, "Anxiety in children"; American Academy of
// Pediatrics (HealthyChildren.org).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Bramble. What if...?',
  'A worry feeling!',
  'Butterflies in my tummy!',
  'What if? What if? What if?',
  'Belly breath. In... out...',
  'Worries in the jar!',
  'What will really happen?',
  'Tell a grown-up!',
  'One tiny step!',
  'Splash! I did it, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. Tomorrow is my first swimming lesson. What if it’s scary?',
  'Worry is a feeling. It’s your brain trying to keep you safe.',
  'When I worry, I get butterflies in my tummy, and my prickles stick up.',
  'Worries grow and grow, like a snowball. What if... what if... what if...?',
  'Put a hand on your tummy. Breathe in, like blowing up a balloon. Breathe out slowly.',
  'I draw my worries and put them in a jar. Lid on! They can wait there.',
  'Let’s ask: what will most likely happen? I’ll splash and have fun!',
  'I tell Mama about my worry. Now it feels lighter.',
  'At the pool, I take one tiny step: I dip my toes. Then my feet. Then I kick!',
  'My worry got smaller, and I had fun! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. Tomorrow is my very first swimming lesson. What if the water is too cold? What if I sink? What if everyone laughs? My prickles are sticking straight up!',
  'Worry is a feeling about things that might happen. It’s your brain trying to keep you safe, like a helpful guard. A little worry helps you look both ways before crossing the road!',
  'But too much worry makes things feel bigger than they are. When I worry, I get butterflies in my tummy, my chest feels tight, and I can’t fall asleep.',
  'Worries can grow like a snowball rolling down a hill. What if it’s cold? What if I sink? What if I never learn? Bigger and bigger!',
  'Belly breathing helps. Put a hand on your tummy. Breathe in slowly, and feel your tummy fill up like a balloon. Then breathe out slowly, like letting the air out. Again!',
  'I draw my worries on little pieces of paper and put them in a worry jar. Lid on! They can wait there until tomorrow, when a grown-up can help me with them.',
  'Now let’s be worry detectives. What’s most likely to happen? I’ll be in the shallow end with a teacher. What could I do if I feel scared? I can hold the side!',
  'I tell Mama about my worries. She listens and gives me a hug. Sharing a worry makes it feel lighter, like sharing a heavy bag.',
  'At the pool, I take tiny brave steps. First I sit on the edge. Then I dip my toes. Then I hold the side and kick, kick, kick!',
  'My worry came with me, and that was okay. But it got smaller and smaller, and I had fun! Brave doesn’t mean not worried. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. Tomorrow is my very first swimming lesson. What if the water is too cold? What if I sink? What if everyone laughs at my prickles? I can’t stop thinking about it, and my prickles are sticking straight up!',
  'Worry is a feeling about things that might happen, not things that are happening now. It’s your brain trying to keep you safe, like a helpful guard. A little worry is useful. It helps you look both ways before crossing the road!',
  'But sometimes the guard gets too busy, and worry makes things feel bigger than they are. When I worry, I get butterflies in my tummy, my chest feels tight, my paws get sweaty, and I can’t fall asleep.',
  'Worries can grow like a snowball rolling down a hill. What if it’s cold? Then what if I shiver? Then what if I sink? Then what if I never learn to swim? Bigger and bigger, until it’s a giant snowball of what-ifs!',
  'Belly breathing helps your body calm down. Put a hand on your tummy. Breathe in slowly through your nose, and feel your tummy fill up like a balloon. Then breathe out slowly through your mouth, like letting the air out. Do it five times.',
  'I draw my worries on little pieces of paper and put them in a worry jar. Lid on! They can wait there until tomorrow, when a grown-up can help me look at them. My brain doesn’t have to carry them all night.',
  'Now let’s be worry detectives and look for clues. What’s most likely to happen? I’ll be in the shallow end with a kind teacher. What could I do if I feel scared? I can hold the side, or ask for a float!',
  'I tell Mama about my worries. She listens, doesn’t laugh, and gives me a hug. Sharing a worry with a grown-up you trust makes it feel lighter, like sharing a heavy bag.',
  'At the pool, I take tiny brave steps. First I watch the other kids. Then I sit on the edge. Then I dip my toes. Brrr! Then I hold the side and kick, kick, kick! Each little step makes the next one easier.',
  'My worry came with me, and that was okay. But it got smaller and smaller, and I had fun! Being brave doesn’t mean not feeling worried. It means doing a tiny step anyway. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. Tomorrow is my very first swimming lesson. What if the water is too cold? What if I sink? What if everyone laughs at my prickles? I can’t stop thinking about it, my tummy feels funny, and my prickles are sticking straight up!',
  'Worry is a feeling about things that might happen, not things that are happening right now. It’s your brain trying to keep you safe, like a helpful guard on a castle wall. A little worry is useful. It helps you look both ways before crossing the road, and remember your homework!',
  'But sometimes the guard gets too busy and starts ringing the bell for everything. Then worry makes things feel bigger than they are. When I worry, I get butterflies in my tummy, my chest feels tight, my paws get sweaty, and I can’t fall asleep.',
  'Worries can grow like a snowball rolling down a hill. What if it’s cold? Then what if I shiver? Then what if I sink? Then what if I never learn to swim, ever? Bigger and bigger, until it’s a giant snowball of what-ifs, and most of them won’t even happen!',
  'Belly breathing helps your body calm down. Put a hand on your tummy. Breathe in slowly through your nose for four counts, and feel your tummy fill up like a balloon. Then breathe out slowly through your mouth for six counts, like letting the air out. Slow breaths tell your body it’s safe.',
  'I draw my worries on little pieces of paper and put them in a worry jar. Lid on! They can wait there until tomorrow, when a grown-up can help me look at them. My brain doesn’t have to carry them all night, so it can rest.',
  'Now let’s be worry detectives and look for real clues. What’s most likely to happen? I’ll be in the shallow end with a kind teacher, and other beginners. What could I do if I feel scared? I can hold the side, ask for a float, or tell the teacher.',
  'I tell Mama about my worries. She listens, doesn’t laugh, and gives me a hug. Then she tells me about her first swimming lesson! Sharing a worry with a grown-up you trust makes it feel lighter, like sharing a heavy bag.',
  'At the pool, I take tiny brave steps. First I watch the other kids. Then I sit on the edge. Then I dip my toes. Brrr! Then I hold the side and kick, kick, kick! Each little step makes the next one easier. Running away would have made the worry bigger next time.',
  'My worry came with me, and that was okay. But it got smaller and smaller, and I had fun! Being brave doesn’t mean not feeling worried. It means taking a tiny step anyway, with your worry holding your paw. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Bramble the hedgehog. Tomorrow is my very first swimming lesson. What if the water is too cold? What if I sink? What if everyone laughs at my prickles? I can’t stop thinking about it, my tummy feels funny, and my prickles are sticking straight up. I even thought about pretending to be sick.',
  'Worry is a feeling about things that might happen, not things that are happening right now. It’s your brain trying to keep you safe, like a helpful guard on a castle wall. A little worry is useful. It helps you look both ways before crossing the road, remember your homework and practise before a show!',
  'But sometimes the guard gets too busy and starts ringing the alarm bell for everything, even things that are only a little bit new. Then worry makes things feel bigger than they are. When I worry, I get butterflies in my tummy, my chest feels tight, my paws get sweaty, and I can’t fall asleep.',
  'Worries can grow like a snowball rolling down a hill. What if it’s cold? Then what if I shiver? Then what if I sink? Then what if I never learn to swim, ever? Bigger and bigger, until it’s a giant snowball of what-ifs. Most of them won’t even happen, but the snowball doesn’t know that.',
  'Belly breathing helps your body calm down. Put a hand on your tummy. Breathe in slowly through your nose for four counts, and feel your tummy fill up like a balloon. Then breathe out slowly through your mouth for six counts, like letting the air out. Long, slow breaths out tell your body it’s safe, and your heart slows down.',
  'I draw my worries on little pieces of paper and put them in a worry jar. Lid on! They can wait there until tomorrow, when a grown-up can help me look at them. My brain doesn’t have to carry them all night, so it can rest. Some families pick a “worry time” each day to talk about them.',
  'Now let’s be worry detectives and look for real clues, not just what-ifs. What’s most likely to happen? I’ll be in the shallow end with a kind teacher and other beginners. What could I do if I feel scared? I can hold the side, ask for a float, or tell the teacher. Having a plan makes the snowball melt.',
  'I tell Mama about my worries. She listens, doesn’t laugh, and gives me a hug. Then she tells me about her own first swimming lesson, when she was scared too! Sharing a worry with a grown-up you trust makes it feel lighter, like sharing a heavy bag. You never have to carry worries alone.',
  'At the pool, I take tiny brave steps. First I watch the other kids. Then I sit on the edge. Then I dip my toes. Brrr! Then I hold the side and kick, kick, kick! Each little step makes the next one easier. Running away from a worry makes it bigger next time, but small steps towards it shrink it.',
  'My worry came with me, and that was okay. But it got smaller and smaller, and I had fun! Being brave doesn’t mean not feeling worried. It means taking a tiny step anyway, with your worry holding your paw. Next week, I’m going to try putting my face in the water. Goodnight, {name}.',
];

export default {
  id: 'when-i-feel-worried',
  title: 'When I Feel Worried',
  mood: 'daytime',
  genre: 'learnFeelings',
  blurb:
    'Bramble the hedgehog is worried about her first swimming lesson, so she and {name} learn what worry is and what helps: a brain guard that rings too often, snowballing what-ifs, belly breathing, a worry jar, worry-detective questions, sharing with a grown-up, and tiny brave steps into the pool.',
  lesson:
    'Feelings facts: worry is a feeling about what might happen and is the brain trying to keep us safe; a little worry is helpful, but too much makes things feel bigger; worry shows up as tummy butterflies, a tight chest, sweaty hands and trouble sleeping; “what if” thoughts can snowball; slow belly breathing with long breaths out helps the body calm down; a worry jar or worry time helps set worries aside; asking what is most likely to happen and making a plan helps; sharing worries with a trusted grown-up makes them lighter; small brave steps towards a scary thing shrink worry, while avoiding it can make it grow. Brave means doing a small step anyway.',
  artStyle:
    'Soft, reassuring feelings picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at a calm evening), with a pool-and-meadow palette: soft aqua, leaf green, warm cream, gentle peach and a little lavender, with a little bubble border. Bramble is a small brown hedgehog with a soft cream face whose prickles stick up when she worries and lie flat when she is calm, wearing a little striped swimsuit at the pool. Worries are drawn as small, friendly grey snowballs and scribble clouds, never frightening. The pages show Bramble lying awake with prickles up, a kind castle guard in her head, tummy butterflies, a snowball of what-ifs rolling down a hill, belly breathing with a balloon tummy, a glass worry jar with drawings inside, Bramble with a detective magnifier, a hug with Mama hedgehog, tiny steps into a shallow pool, and Bramble floating happily with flat prickles.',
  scenes: [
    'Bramble the hedgehog lying awake in bed with her prickles sticking up, thought bubbles full of what-ifs; the child sitting on the edge of the bed.',
    'A friendly little guard on a castle wall inside a cartoon brain, holding a bell, and a child looking both ways at a crossing.',
    'Bramble with little butterflies fluttering around her tummy, a tight scarf around her chest, sweaty paws.',
    'A small grey snowball of what-ifs rolling down a hill and growing bigger and bigger.',
    'Bramble and the child each with a hand on the tummy, breathing in slowly, tummies round like balloons.',
    'A glass worry jar with little drawings of worries inside, a lid being screwed on tight.',
    'Bramble in a detective hat with a magnifying glass, looking at clues: a shallow pool, a kind teacher, a float.',
    'Mama hedgehog hugging Bramble on the sofa, listening kindly.',
    'Bramble at the pool taking tiny steps: sitting on the edge, dipping toes, holding the side and kicking.',
    'Bramble floating happily in the shallow end with flat prickles, the child cheering from the side.',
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
      ask: 'Which worry should {name} help Bramble draw for the jar: a giant splash, or forgetting her goggles?',
      options: [
        {
          icon: '🌊',
          label: 'A giant splash',
          line: '{name} helps draw a giant splash and pops it in the jar. Lid on! Now, let’s be worry detectives.',
        },
        {
          icon: '🥽',
          label: 'Forgotten goggles',
          line: '{name} helps draw some lost goggles and pops them in the jar. Lid on! Now, let’s be worry detectives.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What tiny brave step should {name} help Bramble take first at the pool: watch the other kids, or dip her toes?',
      options: [
        {
          icon: '👀',
          label: 'Watch first',
          line: '{name} sits with Bramble and watches the other kids splash. They look happy! Ready for the next step.',
        },
        {
          icon: '🦶',
          label: 'Dip toes',
          line: '{name} sits beside Bramble while she dips her toes. Brrr! Not so bad! Ready for the next step.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['feelings-strategy', 'slow-down', 'talks-to-reader'],
} satisfies StarterStory;
