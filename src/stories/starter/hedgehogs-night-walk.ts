import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Snuffle! Hello, Prickle.',
  'Why awake? Ooh. Worm.',
  'Snuffle. Crunch. A beetle.',
  'Shh. A moth.',
  'Shh. A bat.',
  'Hoo! Curl up, Prickle.',
  'Oh no. A big pot.',
  '{name} pushes. There!',
  'Look up. Stars.',
  'Leaves, leaves, leaves.',
  'Snore… ooh… worm.',
  'Goodnight, Prickle.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s getting dark. {name} hears a little sound in the garden. Sniff, sniff! It’s Prickle the hedgehog!',
  '“Why are you awake?” whispers {name}. “I sleep in the day,” says Prickle. “I wake up at night to… ooh! A worm!” Slurp.',
  'They go for a walk. Prickle can’t see very well, but Prickle has a good nose! Sniff, sniff. It finds a beetle to eat. Crunch.',
  'Shh. Be very quiet, {name}. A white moth flies by. It’s as soft as a flower.',
  'Shh. Look up, {name}. A bat flies over the trees. It’s catching bugs for its dinner.',
  'Hoo! That’s an owl! Prickle is scared, so Prickle curls up into a ball. Now all you can see are spikes! The owl flies away.',
  'Prickle goes home through a little hole in the fence. But there’s a big flowerpot in front of it! Prickle can’t get by.',
  '“I can move it,” says {name}. The pot is heavy. But slowly, slowly, it moves. Now the hole is open!',
  'They go through the hole. “Look up,” says Prickle. The sky is full of stars!',
  'Prickle makes a big pile of leaves. “This is my bed,” says Prickle. “Winter is coming. I will sleep in here until it’s warm again.”',
  'Prickle curls up in the leaves and starts to snore. Prickle even talks in the dream! “Ooh… worm.”',
  'Now {name} is back in bed too. “Goodnight, Prickle,” whispers {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At dusk, when the sky is the color of plums, {name} steps into the garden. Under the hedge, something snuffles. It’s Prickle the hedgehog.',
  '“Why are you awake now?” whispers {name}. “Hedgehogs wake up when the sun goes to…” Prickle stops. Sniff. “Ooh. Worm.” Slurp. “…to bed.”',
  'Snuffle, snuffle, grunt. Prickle’s nose pokes under a leaf and finds a shiny beetle. Crunch. “Hedgehogs grunt like tiny pigs,” Prickle says, chewing.',
  'Shh. When you walk with a hedgehog, you have to be quiet, and you have to stop a lot. A pale moth floats by, soft as a petal.',
  'Shh. Look up. A bat zigzags over the treetops, catching bugs. “Ooh,” says Prickle, and sniffs a slug instead.',
  'All those snack stops make them slow, and now it’s really dark. Hoo-hoo! An owl on the post. Prickle curls into a spiky ball. The owl blinks, and flies away.',
  'At the bottom of the garden, there’s a little gap in the fence, Prickle’s way home. But a heavy flowerpot is blocking it.',
  '{name} notices a tiny path worn in the grass, leading right to the pot. Prickle’s nose agrees: sniff, sniff, home. Push, push. The gap is open!',
  'Through the gap, in the wild corner, Prickle says, “Look up. My eyes aren’t strong. Tell me the stars.” {name} tells them, one by one.',
  'Then Prickle gathers leaves, mouthful by mouthful. “Why?” asks {name}. “Winter is coming. I’ll sleep in here until spring.”',
  'Prickle curls into the leaves, round and brown, a pinecone with a nose. A tiny snore. Then, very sleepily: “Ooh… worm.”',
  'Back home, in bed, window open a crack, {name} hears a faraway snuffle. Goodnight, Prickle. Goodnight, stars.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At dusk, when the sky is the color of plums and the grass is cold as a spoon, {name} steps into the garden. Under the hedge, something snuffles. It’s Prickle the hedgehog.',
  '“Why are you awake now?” whispers {name}. “Hedgehogs wake up when the sun goes to…” Prickle stops. Sniff, sniff. “Ooh. Worm.” Slurp. “…to bed. Will you walk with me?”',
  'Snuffle, snuffle, grunt. Prickle’s nose pokes under a leaf and finds a shiny black beetle. Crunch. “Hedgehogs grunt and snuffle like tiny pigs when we hunt,” Prickle says, still chewing.',
  'Shh. When you walk with a hedgehog, you have to be quiet, and you have to be patient, because you stop a lot. A pale moth floats by, soft as a petal, and lands on the lavender.',
  'Shh. Look up. A bat zigzags over the treetops, quick as a scribble, catching bugs too small to see. “Ooh,” says Prickle, and wanders off to sniff a slug.',
  'All those snack stops make the walk very slow, and now it’s properly dark. Hoo-hoo! An owl sits on the fence post. Prickle curls into a tight, spiky ball. The owl blinks once, and flies away.',
  'At the bottom of the garden, there’s a little gap under the fence. It’s Prickle’s way home to the wild corner next door. But a heavy flowerpot is blocking it.',
  '{name} notices something small: a tiny path worn in the grass by little feet, leading right to the pot. Prickle’s nose agrees: sniff, sniff, home. Push, push. The gap is open!',
  'Through the gap, in the wild corner, Prickle stops. “Look up,” Prickle says. “My eyes aren’t strong, but I know the stars are there. Tell me.” {name} tells them, one by one.',
  'Then Prickle gathers dry leaves, mouthful by mouthful, into a soft pile. “Why?” asks {name}. “Winter is coming,” says Prickle. “I’ll sleep in here until the spring.”',
  'Prickle curls into the leaves, round and brown, like a pinecone with a nose. One small sigh. One tiny snore. Then, very sleepily, from inside the leaves: “Ooh… worm.”',
  'Back home, in bed, window open a crack, {name} listens. Far away, a soft snuffle in the leaves. Goodnight, Prickle. Goodnight, wild corner. Goodnight, stars.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At dusk, when the sky is the color of plums and the grass is cold as a spoon, {name} steps out into the garden in slippers. Under the hedge, something snuffles. It’s Prickle the hedgehog.',
  '“Why are you awake now?” whispers {name}. “Hedgehogs wake up when the sun goes to…” Prickle stops. Sniff, sniff. “Ooh. Worm.” Slurp. “…to bed. Your night is our day. Walk with me?”',
  'Snuffle, snuffle, grunt. Prickle’s long nose pokes under a leaf and finds a shiny black beetle. Crunch. “That’s how we got our name,” Prickle says, still chewing. “We grunt like tiny pigs.”',
  'Shh. When you walk with a hedgehog, you have to be quiet, and you have to be patient, because a hedgehog stops for every smell. A pale moth floats by, soft as a petal, and settles on the lavender.',
  'Shh. Look up. A bat zigzags over the treetops, quick as a scribble, catching bugs too small for {name} to see. “Ooh,” says Prickle, and wanders off in the middle of hello to sniff a slug.',
  'All those snack stops make the walk very slow, and now it’s properly dark. Hoo-hoo! An owl sits on the fence post, still as a stone. Prickle curls into a tight, spiky ball. The owl blinks once, and floats away.',
  'At the bottom of the garden, there’s a little gap under the fence. It’s Prickle’s way home to the wild, leafy corner next door. But tonight, a heavy flowerpot is blocking it.',
  '{name} notices something small: a tiny path worn in the grass by little feet, night after night, leading right to the pot. Prickle’s nose agrees: sniff, sniff, home. Push, push. The gap is open again!',
  'Through the gap, in the wild corner, Prickle stops. “Look up,” says Prickle. “My eyes aren’t strong, but my nose knows the night, and I know the stars are there. Tell me.” So {name} does.',
  'Then Prickle gathers dry leaves, mouthful by mouthful, into a soft, rustly pile. “Why?” asks {name}. “Winter is coming,” says Prickle. “I’ll sleep in here, snug, until the spring.”',
  'Prickle burrows into the leaves, round and brown, like a pinecone with a nose. One small sigh. One tiny snore. Then, very sleepily, from somewhere deep inside the leaves: “Ooh… worm.”',
  'Back home, in bed, window open a crack, {name} listens. Far away, a soft snuffle in the leaves. Goodnight, Prickle. Goodnight, wild corner. Goodnight, stars, every single one.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At dusk, when the sky is the color of plums and the grass is cold as a spoon, {name} steps out into the garden in slippers, holding very still. Under the hedge, something snuffles. It’s Prickle the hedgehog.',
  '“Why are you awake now?” whispers {name}. “Hedgehogs are nocturnal. We wake up when the sun goes to…” Prickle stops. Sniff, sniff. “Ooh. Worm.” Slurp. “…to bed. Will you walk with me? Slowly, please.”',
  'Snuffle, snuffle, grunt. Prickle’s long, damp nose pokes under a leaf and finds a shiny black beetle. Crunch. “That’s how we got our name,” Prickle says, still chewing. “We grunt in the hedges, like tiny pigs.”',
  'Shh. When you walk with a hedgehog, you have to be quiet, and you have to be patient, because a hedgehog stops for every single smell. A pale moth floats by, soft as a petal, and settles on the purple lavender.',
  'Shh. Look up. A bat zigzags over the treetops, quick as a pencil scribble, catching bugs too small for {name} to see. “Ooh,” says Prickle, and wanders off right in the middle of saying hello, to sniff a slug.',
  'All those snack stops make the walk very slow, and now it’s properly dark. Hoo-hoo! An owl sits on the fence post, round and still as a stone. Prickle curls into a tight ball of thousands of prickles. The owl blinks once, and floats away.',
  'At the bottom of the garden, there’s a little gap under the fence. It’s Prickle’s way home to the wild, leafy corner next door, a hedgehog highway. But tonight, a heavy flowerpot has been set right in front of it.',
  '{name} notices something small: a tiny path worn in the grass by little feet, night after night, leading straight to the pot. And Prickle’s nose, for once, sniffs the right thing: sniff, sniff, home. Push, push. The gap is open again!',
  'Through the gap, in the wild corner, Prickle stops. “Look up,” says Prickle. “My eyes aren’t strong, but my nose knows the night, and I know the stars are up there. Tell me about them.” So {name} does, star by star.',
  'Then Prickle gathers dry leaves, mouthful by mouthful, into a soft, rustly pile under the bramble. “Why?” asks {name}. “Winter is coming,” says Prickle. “I’ll sleep in here, snug and slow, until the spring wakes me up.”',
  'Prickle burrows into the leaves, round and brown, like a pinecone with a nose. One small sigh. One tiny snore, soft as a faraway kettle. Then, very sleepily, from somewhere deep inside the leaves: “Ooh… worm.”',
  'Back home, in bed, with the window open just a crack, {name} listens. Far away, a soft snuffle in the leaves. Goodnight, Prickle. Goodnight, wild corner. Goodnight, stars, every single one of you.',
];

export default {
  id: 'hedgehogs-night-walk',
  title: 'Hedgehog’s Night Walk',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'tender-lyrical',
  touches: ['slow-down', 'ask-why'],
  blurb:
    'At dusk, {name} walks with Prickle, a hedgehog who stops for every smell, through a sleepy garden, meets a moth, a bat and an owl, and opens the little gap in the fence that leads Prickle home.',
  lesson: 'Going slowly and quietly lets you notice the small, wild world around you.',
  artStyle:
    'Quiet, textured ink-and-wash in deep blues and plum purples with tiny glints of white, like an old etching softly hand-tinted: a back garden at dusk with a dark hedge, lavender, a wooden fence with a small hedgehog-sized gap at the bottom, a heavy terracotta flowerpot, a wild leafy corner with brambles and a pile of crisp brown leaves, and a sky that fills slowly with stars. Prickle is a small round brown hedgehog with a long, damp, twitchy nose, tiny bright eyes and a pale, soft face, always sniffing at something on the ground. {name} wears pajamas, a cardigan and slippers. A pale moth, a zigzagging bat and a round, gentle owl. Palette of plum, ink blue, moss green and warm leaf brown; hushed and tender.',
  scenes: [
    'Plum-colored dusk; Prickle snuffling out from under the hedge to meet {name}.',
    'Prickle stopping mid-sentence to slurp a worm; {name} crouching to listen.',
    'Prickle’s nose under a leaf, finding a shiny beetle.',
    'A pale moth settling on lavender; {name} and Prickle very still.',
    'A bat zigzagging over the treetops; Prickle sniffing a slug instead.',
    'An owl on a fence post; Prickle curled into a spiky ball.',
    'A heavy flowerpot blocking a small gap under the fence.',
    '{name} pushing the pot aside; a tiny path worn in the grass.',
    '{name} and Prickle lying in the wild corner looking up at the stars.',
    'Prickle carrying leaves in its mouth to a soft pile.',
    'Prickle curled asleep in the leaves like a pinecone.',
    '{name} in bed by a window open a crack, the starry garden outside.',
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
      ask: 'How should {name} walk with Prickle: on tiptoes, or crawling low?',
      options: [
        {
          icon: '🦶',
          label: 'On tiptoes',
          line: '{name} walks on tiptoes, slow and soft.',
        },
        {
          icon: '🐾',
          label: 'Crawling low',
          line: '{name} crawls low, nose near the grass, just like Prickle.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} move the heavy pot: push it, or roll it?',
      options: [
        {
          icon: '👐',
          label: 'Push it',
          line: '{name} kneels down by the heavy pot.',
        },
        {
          icon: '🔄',
          label: 'Roll it',
          line: '{name} gets ready to tip the pot and roll it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
