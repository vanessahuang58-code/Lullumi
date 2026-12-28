import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Moonhollow. Three bulls.',
  '“Move!” “No, thanks!”',
  '“Secret plan.” Hmm.',
  '“Duncombe snores!” Swirl.',
  '“Silly poems!” Swirl.',
  '“Braxton counts wrong!” Swirl.',
  '“Hmph!” “Hmph!” “HMPH!”',
  '“Mine now!” Lion.',
  'Cold. Lonely. Sniff.',
  '{name} sees: same swirl!',
  '“Gate! Now!”',
  '“Sorry!” Together again!',
  '“Bother. Sorry.” Lion.',
  '“Sleep next door.”',
  'Goodnight, Moonhollow. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a sign on a hill. “Three bulls sleep here: Duncombe, Gusset and Braxton. We’re best friends. There’s no more room!”',
  'Lord Fancypaw is a lion. {name} brings them his note. “I want to sleep there. Go away!” “No, thank you!” they write.',
  'So he has a sneaky plan. “They won’t go if they’re friends. I’ll make them mad at each other!”',
  '{name} brings the mail. Here’s a note for Duncombe. “Gusset says you snore! From a friend.” It has a purple swirl.',
  'Here’s a note for Gusset. “Braxton says your poems are silly!” It has a purple swirl too.',
  'Here’s a note for Braxton. “Duncombe says you can’t count!” It has a swirl. But the bulls never said those things!',
  '“Hmph!” “Hmph!” “HMPH!” Now all three bulls are mad. They go off to sleep in three different places.',
  'So the lion gets the hill! He puts up a new sign. “This is Lord Fancypaw’s hill now. Keep out!”',
  'The bulls are cold, and they’re sad. They write to the moon. “Dear Moon, I miss my friends.”',
  '{name} looks at all the notes. They have the same purple swirl! That’s how the lion signs his name!',
  '{name} writes to the bulls. “The lion wrote those notes! Your friends never said that. Come and meet at the gate!”',
  '“I’m sorry!” say the three bulls. They’re friends again. They go back up the hill, and they stand side by side.',
  'Now the lion has to go. He writes, “I’m sorry. I was all alone. I just wanted a place to be.” Tiny swirl.',
  'The bulls write back. “You can sleep on the rock next to us. But no more sneaky notes!”',
  'Here’s the last sign. “Three bulls and one lion sleep here.” Goodnight, bulls. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A sign on Glimmerdown Hill: “Moonhollow. Duncombe, Gusset and Braxton sleep here, back to back. Sorry, no room for four!”',
  '“Dear Bulls, I want your hollow. Move out. Lord Fancypaw.” “Dear Lion, no thank you. We stick together. The Bulls.”',
  'A note in the lion’s den: “Secret plan. If they won’t move together, make them move apart.” A big purple swirl.',
  '{name}, the night post helper, brings Duncombe a note: “Gusset says your snoring sounds like a tuba. From, A Friend.”',
  'Next, a note for Gusset: “Braxton says your poems are silly. They don’t even rhyme. From, A Friend.” Another big swirl.',
  'And one for Braxton: “Duncombe says you count the stars wrong. Every night! From, A Friend.” Swirl, swirl, swirl.',
  '“Dear Gusset, HMPH. I’m sleeping by the pond.” “Dear Braxton, HMPH. The gate.” “Dear Duncombe, HMPH. The hedge.”',
  'A new sign: “Moonhollow now belongs to Lord Fancypaw. Keep out. Especially bulls.” The lion stretches out with a smirk.',
  '“Dear Moon, it’s chilly here,” writes Duncombe. “Nobody to snore at,” writes Gusset. “I miss counting,” writes Braxton.',
  '{name} spreads the notes out on the grass. Every “Friend” note has the same purple swirl as Lord Fancypaw’s letter!',
  '{name} writes to all three: “Look at the swirls! It was the lion. Nobody said those things. Meet at the gate.”',
  '“Dear friends, sorry!” The bulls trot back up the hill and stand back to back. The lion cannot squeeze past.',
  '“Dear Bulls,” writes Lord Fancypaw. “Bother. It is lonely, being one lion. I only wanted to belong. Sorry.” Tiny swirl.',
  '“Dear Lion, you may sleep on the warm rock next door. We’ll say goodnight. But no more sneaky notes! The Bulls.”',
  'A last sign: “Moonhollow. Three bulls. One lion next door. Lights out.” Goodnight, everyone. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A sign on top of Glimmerdown Hill: “Moonhollow. Duncombe, Gusset and Braxton sleep here, back to back, under the shooting stars. Sorry, there is only room for three!”',
  '“Dear Bulls, I want your hollow. Kindly move out. Yours magnificently, Lord Fancypaw.” And the reply: “Dear Lion, no thank you. We always stick together. Love, the Bulls.”',
  'A note pinned up in the lion’s den: “Secret plan. If they won’t move out together, make them move apart.” It is signed with an enormous purple swirl.',
  '{name}, the night post helper, brings a note to Duncombe: “Dear Duncombe, Gusset says your snoring sounds like a tuba falling downstairs. From, A Friend.” A big purple swirl.',
  'Next, a note for Gusset: “Dear Gusset, Braxton says your poems are silly. He says they don’t even rhyme. From, A Friend.” Another big purple swirl.',
  'And one for Braxton: “Dear Braxton, Duncombe says you count the stars wrong. Every single night! From, A Friend.” Swirl, swirl, swirl.',
  '“Dear Gusset, HOW RUDE. I’m sleeping by the pond. Duncombe.” “Dear Braxton, HMPH. The gate. Gusset.” “Dear Duncombe, FINE. The hedge. Braxton.”',
  'A new sign: “Moonhollow now belongs to Lord Fancypaw. Keep out. Especially bulls.” The lion stretches out in the warm hollow and smirks at the stars.',
  '“Dear Moon, it’s chilly by the pond,” writes Duncombe. “Nobody to snore at.” “Dear Moon,” writes Gusset, “no one to read to.” “Dear Moon,” writes Braxton, “I lost count.”',
  '{name} spreads all the notes out on the grass. Every “Friend” note has the same purple swirl. And it is exactly the same swirl as Lord Fancypaw’s first letter!',
  '{name} writes to all three bulls: “Look at the swirls! It was the lion all along. Nobody said those mean things. Please meet at the gate. From, {name}.”',
  '“Dear friends, I’m sorry,” they write, all at once. The three bulls trot back up the hill and stand back to back again. The lion can’t squeeze in anywhere.',
  '“Dear Bulls,” writes Lord Fancypaw. “Bother. It is cold and lonely, being just one lion. I only wanted somewhere to belong. I am sorry.” His swirl is very tiny.',
  '“Dear Lion,” write the bulls, “you may sleep on the warm rock right next door. We will say goodnight to you. But no more sneaky notes! Love, Duncombe, Gusset and Braxton.”',
  'A last sign, pinned up by {name}: “Moonhollow. Three bulls, back to back. One lion next door. Lights out.” Goodnight, bulls. Goodnight, lion. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A sign on top of Glimmerdown Hill: “Moonhollow. Duncombe, Gusset and Braxton sleep here, back to back, under the shooting stars. Sorry, there is only room for three! (It is very cosy.)”',
  '“Dear Bulls, I would like your hollow. Kindly move out by Tuesday. Yours magnificently, Lord Fancypaw.” And the reply: “Dear Lion, no thank you. We always stick together. Love, the Bulls.”',
  'A note pinned up in the lion’s den: “Secret plan. If they won’t move out together, make them move apart. Use whispers.” It is signed with an enormous, curly purple swirl.',
  '{name}, the night post helper, brings a note to Duncombe: “Dear Duncombe, Gusset says your snoring sounds like a tuba falling downstairs. From, A Friend.” At the bottom, a big purple swirl.',
  'Next, a note for Gusset: “Dear Gusset, Braxton says your poems are silly. He says they don’t even rhyme, and they go on far too long. From, A Friend.” Another big purple swirl.',
  'And one for Braxton: “Dear Braxton, Duncombe says you count the stars wrong. Every single night, he says, you get stuck after eleven! From, A Friend.” Swirl, swirl, swirl.',
  '“Dear Gusset, HOW RUDE. I’m sleeping by the pond. Duncombe.” “Dear Braxton, HMPH. I’m sleeping by the gate. Gusset.” “Dear Duncombe, FINE. The hedge it is. Braxton.”',
  'A new sign, in very fancy writing: “Moonhollow now belongs to Lord Fancypaw. Keep out. Especially bulls.” The lion stretches out in the warm hollow and smirks up at the stars.',
  '“Dear Moon, it’s chilly by the pond,” writes Duncombe. “Nobody to snore at.” “Dear Moon,” writes Gusset, “I have nobody to read my poems to.” “Dear Moon,” writes Braxton, “I lost count.”',
  '{name} spreads all the notes out on the grass under a lantern. Every “Friend” note has the same purple swirl and the same paw print. It matches Lord Fancypaw’s first letter exactly!',
  '{name} writes to all three bulls: “Look closely at the swirls! It was the lion all along. Nobody said those mean things about you. Please meet at the gate. From, {name}.”',
  '“Dear friends, I’m so sorry,” they all write, at exactly the same time. The three bulls trot back up the hill and stand back to back again. Now the lion can’t squeeze in anywhere.',
  '“Dear Bulls,” writes Lord Fancypaw. “Bother. It is cold and lonely, being just one lion on a hill. I only wanted somewhere to belong. I am sorry.” His swirl is very, very tiny.',
  '“Dear Lion,” write the bulls, “you may sleep on the warm flat rock right next door. We will say goodnight to you every night. But no more sneaky notes! Love, Duncombe, Gusset and Braxton.”',
  'A last sign, pinned up by {name}: “Moonhollow. Three bulls, back to back. One lion next door. Lights out.” A tuba snore starts up. Goodnight, bulls. Goodnight, lion. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A sign on top of Glimmerdown Hill: “Moonhollow. Duncombe, Gusset and Braxton sleep here, back to back, under the shooting stars. Sorry, there is only room for three! (It is very cosy. We have checked.)”',
  '“Dear Bulls, I would like your hollow. Kindly move out by Tuesday. Yours most magnificently, Lord Fancypaw.” And the reply, in muddy hoofprints: “Dear Lion, no thank you. We always stick together. Love, the Bulls.”',
  'A note pinned up in the lion’s den: “Secret plan. If they won’t move out together, make them move apart. Use whispers. Lots of whispers.” It is signed, as always, with an enormous, curly purple swirl.',
  '{name}, the night post helper, cycles up with a lantern and brings a note to Duncombe: “Dear Duncombe, Gusset says your snoring sounds like a tuba falling downstairs. From, A Friend.” At the bottom, a big purple swirl.',
  'Next, a note for Gusset: “Dear Gusset, Braxton says your poems are silly. He says they don’t even rhyme, and they go on far too long, especially the one about turnips. From, A Friend.” Another big purple swirl.',
  'And one for Braxton: “Dear Braxton, Duncombe says you count the stars wrong. Every single night, he says, you get muddled after eleven and start again! From, A Friend.” Swirl, swirl, swirl.',
  '“Dear Gusset, HOW RUDE. I’m sleeping by the pond. Duncombe.” “Dear Braxton, HMPH. I’m sleeping by the gate, thank you very much. Gusset.” “Dear Duncombe, FINE. The hedge it is. Braxton.”',
  'A new sign, in very fancy writing with curls on every letter: “Moonhollow now belongs to Lord Fancypaw. Keep out. Especially bulls.” The lion stretches out in the warm hollow and smirks up at the stars.',
  '“Dear Moon, it’s chilly by the pond,” writes Duncombe. “Nobody to snore at.” “Dear Moon,” writes Gusset, “I have nobody to read my poems to.” “Dear Moon,” writes Braxton, “I lost count, and nobody noticed.”',
  '{name} spreads all the notes out on the grass under the lantern and peers closely. Every “Friend” note has the same purple swirl and the same smudgy paw print. They match Lord Fancypaw’s very first letter exactly!',
  '{name} writes a note to all three bulls at once: “Look closely at the swirls! It was the lion all along. Nobody said those mean things about you. Please meet at the gate. From, {name}, Night Post.”',
  '“Dear friends, I’m so sorry,” they all write, at exactly the same moment. The three bulls trot back up the hill and stand back to back again, tails swishing. Now the lion can’t squeeze in anywhere at all.',
  '“Dear Bulls,” writes Lord Fancypaw, in quite ordinary writing. “Bother. It is cold and lonely, being just one lion on a big hill. I only wanted somewhere to belong. I am truly sorry.” His swirl is very, very tiny.',
  '“Dear Lion,” write the bulls, “you may sleep on the warm, flat rock right next door. We will say goodnight to you every single night. But absolutely no more sneaky notes! Love, Duncombe, Gusset and Braxton.”',
  'A last sign, pinned up by {name}: “Moonhollow. Three bulls, back to back. One lion next door. Lights out.” A tuba snore starts up, and nobody minds. Goodnight, bulls. Goodnight, lion. Goodnight, {name}.',
];

export default {
  id: 'lord-fancypaw-signs-with-a-swirl',
  title: 'Lord Fancypaw Signs With a Swirl',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'letters',
  touches: ['grumpy-heart', 'small-outsmarts-big'],
  source: { tale: 'The Lion and the Three Bulls', origin: "Aesop's Fables (Townsend no. 225)" },
  blurb:
    'Lord Fancypaw wants the cosiest hollow on the hill, so he sends the three bulls who sleep there some very sneaky notes. Luckily {name} is delivering the post, and the lion simply cannot stop signing everything with his enormous purple swirl.',
  lesson: 'Friends who stick together are strong, so don’t let sneaky whispers pull you apart.',
  artStyle:
    'Quiet ink-and-wash night pictures on textured paper, in deep blues, heather purples and soft lantern gold, with every note, letter and sign drawn large and readable, pinned, folded or held up like a scrapbook. Glimmerdown Hill is a round grassy hill under a sky full of slow shooting stars, with an old oak at the top sheltering Moonhollow, a soft mossy dip just big enough for three bulls back to back; a pond, a wooden gate and a hedge sit at the bottom. Duncombe is the biggest bull, chocolate brown with a dented copper bell and a huge sleepy nose that blows tuba-shaped snore clouds. Gusset is a small cream bull with a stubby pencil tucked in his forelock tuft and pages of poems poking from a satchel. Braxton is a tall, thin black-and-white bull with a worried face who points at stars with one hoof, counting. Lord Fancypaw is a slim golden lion with a perfectly brushed mane, a purple ink pot and a long quill; a purple swirl appears on everything he writes and shrinks to a tiny curl at the end. The child is the Night Post helper with a lantern on a little bicycle and a bulging satchel.',
  scenes: [
    'Glimmerdown Hill at night: the sign by Moonhollow, three bulls sleeping back to back in the mossy hollow under the oak, shooting stars above.',
    'Two letters side by side: the lion’s curly letter with a giant purple swirl, and the bulls’ muddy-hoofprint reply.',
    'Lord Fancypaw in his den by candlelight pinning up his secret plan, quill in paw, purple ink everywhere.',
    'The child on a little bicycle with a lantern handing Duncombe a note; the huge purple swirl visible at the bottom.',
    'Gusset reading his note, pencil quivering, a pile of poems at his feet.',
    'Braxton reading his note with one hoof still pointing at the stars, mid-count.',
    'Three grumpy notes fluttering; three bulls stomping off in three directions: pond, gate, hedge.',
    'The lion stretched out alone in Moonhollow, a new fancy KEEP OUT sign beside him, smirking at the sky.',
    'Three small, lonely bulls far apart in the dark: one by the pond, one by the gate, one under the hedge, each writing to the moon.',
    'The child kneeling on the grass with the lantern, notes spread out, the matching purple swirls glowing in the light.',
    'The child writing a note against the bicycle seat, then pinning it to the gate.',
    'Three bulls back to back in Moonhollow again; the lion standing outside, unable to squeeze in.',
    'Lord Fancypaw alone on a cold rock, writing a small apology note with a tiny swirl.',
    'The bulls handing the lion their reply; a warm flat rock beside the hollow, with the lion curling up on it.',
    'Everyone asleep: three bulls in the hollow, the lion on the rock next door, a tuba-shaped snore cloud, the child’s lantern dimmed by the last sign.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} carry the night post up the hill: on a bicycle, or on tiptoe with a lantern?',
      options: [
        {
          icon: '🚲',
          label: 'On a bicycle',
          line: '{name} rides up the hill on the post bicycle. Ring, ring!',
        },
        {
          icon: '🏮',
          label: 'Tiptoe with a lantern',
          line: '{name} tiptoes up the hill with a lantern.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} send the note to the bulls: pin it to the gate, or read it out loud?',
      options: [
        {
          icon: '📌',
          label: 'Pin it to the gate',
          line: '{name} pins a note to the gate.',
        },
        {
          icon: '📣',
          label: 'Read it out loud',
          line: '{name} reads a note out loud across the dark hill.',
        },
      ],
    },
  ],
} satisfies StarterStory;
