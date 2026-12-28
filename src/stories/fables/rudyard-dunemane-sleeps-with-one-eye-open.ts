import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Who will stay?',
  'Rustle! “Who’s there?”',
  'Eagle: “I will!”',
  'Grr. Wings? Beak?',
  'Moth: “Me, darling!”',
  'Try first, {name}!',
  'Who will stay?',
  'Ooh, a lamp! Bye!',
  'Moth? Gone.',
  'Wind! Wings wide.',
  'You stayed!',
  'Oops, darling.',
  'Wrong way round!',
  'Comb, comb, comb.',
  'Oriel will stay!',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Rudyard the lion can’t get to sleep. He keeps one eye open, to look out. Peep, peep!',
  'Rustle! Creak! “Hey! Who is there?” He’s so tired now, with knots in his hair.',
  'An eagle flies down, and she has a big frown. “I’ll look out for you. You can lie down.”',
  '“But you can fly off!” he says. “You won’t stay! And your beak looks so mean to me. No! Go away!”',
  'A soft little moth says, “Oh, darling, pick me! I’ll stay here forever! Just wait and you’ll see!”',
  '“Let’s try them both out,” says {name}, “tonight. Then we’ll know who stays, and who does it right.”',
  'The moon’s in the sky, and it’s big and it’s bright. Who will still be here when it’s morning light?',
  'Some camels walk by with a lamp. “Oh! A light!” The moth flies right to it, and she’s gone in the night!',
  'The wind starts to blow. The moth isn’t there. But the eagle’s still here, with the wind in her hair.',
  'The sand starts to blow, and it gets in their eyes! She holds out her wings, and they’re just the right size!',
  '“You stayed!” says the lion. “I told you I would. When friends say they’ll stay, then they should.”',
  'It’s morning. The moth, Lanternella, is back. “Did I miss something? I saw a nice lamp, and that’s that!”',
  '“She looked nice. You looked mean. But I got it all wrong! It was you who was kind to me all the night long.”',
  'The eagle combs out all the knots with her beak. She’s gentle and slow. Now his hair is so sleek!',
  'It’s night-time again. Who will stay till it’s light? “The eagle will stay!” shouts {name}. “All night!”',
  'The lion shuts BOTH eyes. He’s sleeping so deep. Goodnight, little {name}. It’s time now to sleep.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Whispering Dunes, big Rudyard the lion can’t sleep. One eye stays open all night: peep, peep, peep!',
  'Rustle! Creak! “Who goes there?” Sand and tangles fill his hair. He’s too tired to brush, or care.',
  'Down lands an eagle, Oriel, with a frown. “I’ll watch the sky,” she says. “You can lie down.”',
  '“You?” growls Rudyard. “You have wings! You could fly away! And that beak looks fierce. No way!”',
  'A soft moth flutters by his ear: “Darling, I’ll stay forever, dear!” “Now THAT’S a friend,” purrs Rudyard. “Here!”',
  '{name} says, “Let’s try them both tonight. Trust comes after, if it’s right.” Rudyard grumbles. “Hmph. All right.”',
  'The Yawning Moon rises, round and bright. “Who will stay till morning light? Who will watch me through the night?”',
  'Camels jingle by with a lantern aglow. “Ooh, a lamp!” sighs Lanternella the moth. “Back soon!” And off she goes. That lamp is so bright that she just has to go.',
  'The wind grows wild. “Moth?” calls Rudyard. But Lanternella is gone. Oriel frowns at the sky, and she stays on.',
  'Then the sand starts to swirl! “Wake up!” Oriel cries, and spreads her great wings to shield their eyes. They’re big, and they’re strong, and they’re just the right size.',
  'The wind blows by. “You stayed,” says Rudyard. “I said I would,” says Oriel. “A friend who stays is good.”',
  'At dawn the moth flutters back, dusty and bright. “Hello, darlings! Did I miss something last night?”',
  '“I judged by looks,” sighs Rudyard. “I got it wrong. That fierce beak was kind all along.” {name} nods. “Good thing we tried.”',
  'Oriel combs his tangled mane with her hooked beak: comb, comb, comb, till it’s smooth and sleek.',
  'Night falls again. “Who will stay till morning light?” “Oriel will!” shouts {name}. “All through the night!”',
  'Rudyard shuts BOTH eyes and snores, so deep. Oriel watches. Goodnight, lion. Goodnight, {name}. Sleep.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Out in the Whispering Dunes, under the blue Yawning Moon, lives Rudyard Dunemane, a lion who can’t sleep, not a wink, not a peep. He keeps one eye open all night: peep, peep, peep!',
  'A rustle! A creak! “Who goes THERE?” It’s only a beetle, but Rudyard won’t rest. He’s too tired to brush, so his mane is a tangle of sand, like a nest.',
  'Then down from the sky, with a swoop and a frown, lands Oriel Crestwing. “I’ll watch the sky,” she says, “and you can lie down. You guard the sand. We could be friends, you and I.”',
  '“Friends?” growls Rudyard. “With WINGS like those? You could fly off whenever the wind blows! And look at that beak, all hooked and sharp. No, thank you.” Oriel just frowns. It’s her thinking face.',
  'Then fluttering close comes a moth, soft and sweet. “Darling!” sings Lanternella. “I’ll stay by your side forever, for sure!” “Now THAT’S what a friend looks like,” says Rudyard. “Purrr.”',
  '{name} thinks for a moment. “Here’s a test. Let’s try them both first, then we’ll know who is best. Just one night.” Rudyard grumbles. “All right. But I KNOW who will stay.”',
  'The Yawning Moon rises, round and bright. The moth settles soft on Rudyard’s ear. The eagle sits on her rock. All together now: “Who will stay till morning light? Who will watch me through the night?”',
  'Then jingle-jangle, along the dune, comes a camel caravan, humming a tune, with a lantern that swings like a little gold moon. “Ooh, a lamp!” sighs Lanternella. “Back very soon!” And off she flutters.',
  'The wind starts to whistle. “Lanternella?” calls Rudyard. No moth. Not one flutter, not one sound. But there on her rock, with her feathers held tight, Oriel frowns at the sky and stays put.',
  '“Wake up!” Oriel calls. “A sand-swirl is near!” She spreads her great wings like a tent, wide and clear. The sand hisses past. Under those wings, {name} and Rudyard stay safe and snug.',
  'At last the wind settles, and the dunes go still. “You stayed,” whispers Rudyard. “I said that I would,” says Oriel. “A friend who stays is a friend who is good.”',
  'At sunrise, the moth flutters back, dusty and dizzy. “Good morning, darlings! Did I miss anything? I was terribly busy.” Rudyard just looks at her. Then he looks at the eagle.',
  '“I judged you both by your looks,” says Rudyard. “Soft wings fooled me, and a fierce beak fooled me too. I had it all upside down.” “Good thing we tried first,” says {name}.',
  'Then Oriel does something nobody expects. With her hooked beak, she combs Rudyard’s mane: comb, comb, comb, till the tangles are gone. And Lanternella becomes the camels’ lantern-keeper. She’s brilliant at it.',
  'That night the Yawning Moon rises again. “Who will stay till morning light? Who will watch me through the night?” “ORIEL WILL!” shouts {name}. Rudyard closes one eye… and then the other.',
  'Both eyes shut, Rudyard snores, soft and deep. Oriel keeps watch from her rock in the moonlight. The dunes whisper hush. Goodnight, Rudyard. Goodnight, Oriel. Goodnight, {name}. Sleep.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Out in the Whispering Dunes, under the blue Yawning Moon, lives Rudyard Dunemane, a lion who can’t sleep, not a wink, not a peep. He’s scared something will sneak up, so he keeps one eye open all night: peep, peep, peep!',
  'A rustle! A creak! “Who goes THERE?” It’s only a beetle, but Rudyard won’t rest. He’s far too tired to brush, so his mane is a tangle of sand, like a messy old nest. And oh, is he grumpy.',
  'Then down from the sky, with a swoop and a frown, lands Oriel Crestwing. “I’ll watch the sky,” she says, “and you can lie down. You guard the sand, I’ll guard the high. We could be good friends, you and I.”',
  '“Friends?” growls Rudyard. “With WINGS like those? You could fly off whenever the wind blows! And look at that beak, all hooked and so sharp. No, thank you.” Oriel just frowns. That’s her thinking face.',
  'Then fluttering close comes a moth, soft and sweet, with lilac wings and tiny fluffy feet. “Darling!” sings Lanternella. “I’ll stay by your side forever, for sure!” “Now THAT’S what a friend looks like,” says Rudyard. “Purrr.”',
  '{name} thinks for a moment. “Here’s a test. Let’s try them both first, then we’ll know who is best. Just one night, and we’ll see.” Rudyard grumbles. “All right. But I already KNOW who will stay.”',
  'The Yawning Moon rises, round and bright. The moth settles soft on Rudyard’s ear. The eagle sits still on her rock. All together now, nice and loud: “Who will stay till morning light? Who will watch me through the night?”',
  'Then jingle-jangle, along the dune, comes a camel caravan, humming a tune, with a lantern that swings like a little gold moon. “Ooh, a lamp!” sighs Lanternella. “Back very soon, darlings!” And off she flutters, after the glow.',
  'The wind starts to whistle and wail. “Lanternella?” calls Rudyard. No moth. Not one flutter, not one single sound. But there on her rock, with her feathers held tight, Oriel frowns at the sky and stays right where she is.',
  '“Wake up!” Oriel calls. “A sand-swirl is near!” She spreads her great wings like a tent, wide and clear. The sand hisses past, swish and hush. Under those wings, {name} and Rudyard stay safe and snug.',
  'At last the wind settles, and the dunes go still. “You stayed,” whispers Rudyard, amazed. “I said that I would,” says Oriel, frowning kindly. “A friend who stays is a friend who is good.”',
  'At sunrise, the moth flutters back, dusty and dizzy. “Good morning, darlings! Did I miss anything? I was terribly, terribly busy.” Rudyard just looks at her. Then he looks at the eagle for a long time.',
  '“I judged you both by your looks,” says Rudyard slowly. “Soft wings fooled me, and a fierce beak fooled me too. I had it all upside down.” “Good thing we tried before we trusted,” says {name}.',
  'Then Oriel does something nobody expects. With her hooked beak, she combs Rudyard’s mane: comb, comb, comb, till every tangle is gone. And Lanternella? She becomes the camels’ lantern-keeper. She’s brilliant at it.',
  'That night the Yawning Moon rises again. “Who will stay till morning light? Who will watch me through the night?” “ORIEL WILL!” shouts {name}. Rudyard smiles. He closes one eye… and then, at last, the other.',
  'Both eyes shut, Rudyard snores, soft and deep. Oriel keeps watch from her rock in the moonlight, still frowning her thinking frown. The dunes whisper hush. Goodnight, Rudyard. Goodnight, Oriel. Goodnight, {name}. Sleep.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Out in the Whispering Dunes, under the blue Yawning Moon, lives Rudyard Dunemane, a lion who can’t sleep, not a wink, not a peep. He’s so worried that something will sneak up on him that he keeps one eye open all night long: peep, peep, peep!',
  'A rustle! A creak! “Who goes THERE?” It’s only a beetle, but Rudyard won’t rest. He’s far too tired to brush, so his mane is a tangle of sand and twigs, like a messy old nest. And oh, is he grumpy. Very, very grumpy.',
  'Then down from the sky, with a swoop and a frown, lands Oriel Crestwing, the eagle. “I’ll watch the sky,” she says, “and you can lie down. You guard the sand, I’ll guard the high. We could be good friends, you and I.”',
  '“Friends?” growls Rudyard. “With WINGS like those? You could fly off whenever the wind blows! How could I trust you? And look at that beak, all hooked and so sharp. No, thank you.” Oriel just frowns. That’s her thinking face.',
  'Then fluttering close comes a moth, soft and sweet, with lilac wings and tiny fluffy feet. “Darling!” sings Lanternella Lampsworth. “You poor sleepy thing! I’ll stay by your side forever, for sure!” “Now THAT’S what a friend looks like,” says Rudyard. “Purrr.”',
  '{name} thinks for a moment, then says, “Here’s a test. Let’s try them both first, and then we’ll know who is best. Just one night, and we’ll see who stays.” Rudyard grumbles into his tangles. “All right. But I already KNOW who will stay.”',
  'The Yawning Moon rises, round and bright. The moth settles soft as a whisper on Rudyard’s ear. The eagle sits still as a stone on her rock. All together now, nice and loud: “Who will stay till morning light? Who will watch me through the night?”',
  'Then jingle-jangle, along the dune, comes a camel caravan, humming a tune, with a lantern that swings like a little gold moon. “Ooh, a lamp! A lovely lamp!” sighs Lanternella. “Back very soon, darlings!” And off she flutters, after the glow.',
  'The wind starts to whistle and wail across the dunes. “Lanternella?” calls Rudyard. No moth. Not one flutter, not one single sound. But there on her rock, with her feathers held tight against the wind, Oriel frowns at the sky and stays right where she is.',
  '“Wake up!” Oriel calls. “A sand-swirl is coming, and it’s near!” She spreads her great wings like a tent, wide and clear. The sand hisses past, swish and hush and swish. Under those wings, {name} and Rudyard stay safe and snug.',
  'At last the wind settles, and the dunes go still and silver. “You stayed,” whispers Rudyard, quite amazed. “I said that I would,” says Oriel, frowning kindly, which is how she smiles. “A friend who stays is a friend who is good.”',
  'At sunrise, the moth flutters back, dusty and dizzy, with lantern-soot on her nose. “Good morning, darlings! Did I miss anything? I was terribly, terribly busy.” Rudyard just looks at her. Then he looks at the eagle for a long, long time.',
  '“I judged you both by your looks,” says Rudyard slowly. “Soft wings fooled me, and a fierce beak fooled me too. I had it all upside down.” “Good thing we tried before we trusted,” says {name}. “Sweet words are easy. Staying is the hard part.”',
  'Then Oriel does something nobody expects. With that hooked, fierce-looking beak, she combs Rudyard’s mane: comb, comb, comb, till every tangle is gone and it shines. And Lanternella? She becomes the camels’ lantern-keeper. She’s brilliant at it.',
  'That night the Yawning Moon rises again over the dunes. “Who will stay till morning light? Who will watch me through the night?” “ORIEL WILL!” shouts {name}. Rudyard smiles a sleepy smile. He closes one eye… and then, at long last, the other.',
  'Both eyes shut, Rudyard snores, soft and deep, his combed mane spread out like a golden blanket on the sand. Oriel keeps watch from her rock, still frowning her thinking frown. The dunes whisper hush. Goodnight, Rudyard. Goodnight, Oriel. Goodnight, {name}. Sleep.',
];

export default {
  id: 'rudyard-dunemane-sleeps-with-one-eye-open',
  title: 'Rudyard Dunemane Sleeps With One Eye Open (Who Will Stay?)',
  mood: 'bedtime',
  genre: 'fablesClever',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart'],
  source: { tale: 'The Lion and the Eagle', origin: 'Aesop’s Fables (Townsend no. 278)' },
  blurb:
    'A tired, tangled lion needs someone to keep watch so he can sleep. A fierce-looking eagle offers. So does a sweet, fluffy moth who says “darling” a lot. {name} has an idea: try them both first. Then shout along: who will stay till morning light?',
  lesson:
    'Try before you trust. A true friend shows it by staying, not by sweet words or soft looks.',
  artStyle:
    'Dreamy bedtime watercolour with soft wet-in-wet skies and fine sepia pen lines, the refrain set in big rounded letters that curve along the dunes, and gentle sand-swirl patterns painted in dry-brush. Palette: dusky indigo, lavender, moonlit blue, warm sand gold and the honey glow of one lantern, getting deeper and quieter toward the end. The Whispering Dunes roll under the Yawning Moon, a big pale-blue moon with a crater shaped like a yawn. Rudyard Dunemane is a large, tired golden lion with heavy-lidded eyes (always one open, one shut until the end) and a huge mane tangled with sand, twigs and a stray beetle, which is combed smooth and shining by the last pages. Oriel Crestwing is a dark-brown eagle with a pale head, a strongly hooked yellow beak and a permanent thoughtful frown, who perches on one flat red rock. Lanternella Lampsworth is a fluffy lilac moth with cream eyespots on her wings, tiny fluffy feet and a dreamy smile, and a smudge of lantern soot on her nose after her night away. The camel caravan carries one swinging gold lantern. The child wears soft striped pyjamas and a blanket cape.',
  scenes: [
    'The Whispering Dunes under the blue Yawning Moon: Rudyard the lion lying down with one eye wide open, the other shut.',
    'Rudyard leaping up at a tiny beetle, his mane a sandy nest of tangles; the child peeking over a dune.',
    'Oriel the eagle landing on a flat red rock with a thoughtful frown, one wing pointing to the sky.',
    'Rudyard growling at Oriel’s hooked beak and big wings; Oriel frowning calmly.',
    'Lanternella the fluffy lilac moth fluttering at Rudyard’s ear; Rudyard purring with a soppy look.',
    'The child sitting on a dune holding up two fingers for the test; Rudyard grumbling.',
    'Moonrise: the moth on Rudyard’s ear, the eagle on her rock, the refrain in big curving letters across the sky.',
    'A camel caravan with a swinging gold lantern; Lanternella fluttering after it, waving.',
    'Wind whipping the dunes; Rudyard calling into the empty dark; Oriel steady on her rock.',
    'A sand-swirl rushing past; Oriel’s wings spread like a tent over the child and Rudyard.',
    'The dunes still and silver; Rudyard looking at Oriel in wonder.',
    'Sunrise: Lanternella fluttering back dizzy, soot on her nose; Rudyard staring at her, then at the eagle.',
    'Rudyard sitting with the child, looking sheepish; the child explaining with a smile.',
    'Oriel combing Rudyard’s mane with her beak, tangles falling away; far off, Lanternella happily glowing beside the camels’ lantern.',
    'Moonrise again: the child shouting the answer to the refrain; Rudyard closing his second eye.',
    'Rudyard fast asleep with a smooth, shining mane spread on the sand; Oriel watching from her rock; the child curled up in a blanket cape.',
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
      ask: 'Who does {name} think will stay all night?',
      options: [
        {
          icon: '🦅',
          label: 'The eagle',
          line: '“The eagle,” guesses {name}. “Hmph,” says Rudyard. We’ll see.',
        },
        {
          icon: '🦋',
          label: 'The moth',
          line: '“The moth,” guesses {name}. “Obviously,” purrs Rudyard.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Lanternella flew off after a lamp. What should {name} say to her?',
      options: [
        {
          icon: '💬',
          label: 'You didn’t stay',
          line: '“You didn’t stay,” says {name} gently. Lanternella’s wings droop.',
        },
        {
          icon: '🏮',
          label: 'Was the lamp nice?',
          line: '“Was the lamp nice?” asks {name}. “Gorgeous,” sighs Lanternella.',
        },
      ],
    },
  ],
} satisfies StarterStory;
