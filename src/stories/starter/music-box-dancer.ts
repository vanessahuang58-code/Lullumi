import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Music box. Twirl.',
  'No music tonight.',
  '{name} hums. Hmm, hmm.',
  'The dancer blinks!',
  'Luna sniffs.',
  'Not in the toys.',
  'Not in the slippers.',
  'Not here. Just a moth. Shh.',
  'Under the bed. Key!',
  'She hugs her key.',
  'Click, click, click.',
  'Ting-a-ling. Twirl.',
  'Sway, sway, {name}.',
  'Yawn. Yawn. Yawn.',
  'Back in the box.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a music box. When it opens, music plays and a tiny dancer spins.',
  'But tonight there is no music. The dancer doesn’t move.',
  '{name} hums the song to her, very softly. Hmm, hmm.',
  'The dancer opens her eyes and steps out of the box! “I lost my little key,” she says. “The music can’t play without it.”',
  'Luna the star pup wakes up. She glows, and she starts to sniff.',
  'They look in the toy box. No key.',
  'They look in the slippers. No key.',
  'They look by the window. A little moth is asleep there. No key. Shh.',
  'Luna looks under the bed. There it is! A tiny gold key!',
  'The dancer hugs her key. It’s as big as she is!',
  '{name} puts the key in the music box and turns it. Click, click.',
  'Now the music plays. The dancer spins round and round.',
  'She holds {name}’s finger. They dance slowly together.',
  'Luna yawns. The dancer yawns. Then {name} yawns too. Yaaawn.',
  'The music slows down. The dancer steps back into her box.',
  '{name} gets into bed. The music plays softly. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Every night, {name} opens the music box, and a tiny dancer twirls to a sweet tune.',
  'But tonight, when the lid opens, there is no music. The dancer stands very still.',
  '{name} leans in close. {name} knows the tune by heart. Hmm, hmm, hmm. Did the dancer’s eyelashes move?',
  'Then the dancer blinks and steps out onto the shelf. “My little key is lost,” she says.',
  'Luna the star pup wakes up, glowing softly, and starts to sniff. Lumi and Dream help too.',
  'They look in the toy box. There’s a teddy and some blocks, but no key.',
  'They look in {name}’s slippers. There’s only a lost sock, but no key.',
  'They look behind the curtain. A little moth is sleeping there. No key. Shh. They let the moth sleep.',
  'Luna sniffs under the bed, glowing like a lamp. There it is! A tiny gold key.',
  '{name} lifts the dancer down to see. She hugs the key. It’s as big as she is! “Thank you, Luna.”',
  '{name} puts the key in the music box and winds it slowly. Click, click, click.',
  'A soft, slow tune begins to play. Ting-a-ling. The dancer twirls round and round.',
  'She takes {name}’s finger, and they sway together. Lumi and Dream sway too.',
  'Luna yawns. Then Dream yawns. Then Lumi yawns. Now it’s {name}’s turn. Yaaawn.',
  'The tune slows down. The dancer gives a little bow and steps back into her box.',
  '{name} climbs into bed. The tune plays on, softer and softer. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Every night at bedtime, {name} opens the little music box on the shelf. Inside, a tiny dancer in a silver dress twirls round and round to a sweet, tinkly tune.',
  'But tonight, when the lid opens, there is no music at all. The tiny dancer stands perfectly still, with her arms up high, waiting.',
  '{name} leans in close. {name} knows the tune by heart. “Maybe you’ve forgotten how it goes,” {name} whispers. Hmm, hmm, hmm. Did the dancer’s eyelashes move?',
  'Then, very slowly, the dancer blinks. She steps out of the box onto the shelf and curtsies. “Please help me,” she says. “My little key is lost, and without it, I can’t dance.”',
  'Luna the star pup wakes up in a basket by the bed, glowing softly, and starts to sniff about. Lumi the fox and Dream the bunny come to help too.',
  'First they look in the toy box. There’s a teddy bear, some building blocks and a wooden train, but no key anywhere.',
  'Next they look inside {name}’s fluffy slippers. There’s only a lost sock, rolled up in a ball. But no key.',
  'They look behind the curtain. There’s a shell and a tiny pencil. A little moth is sleeping there. No key. Shh. They let the moth sleep.',
  'Then Luna sniffs her way under the bed, glowing like a little lamp in the dark. Wag, wag, wag! There it is: a tiny gold key, next to a lost button.',
  '{name} lifts the dancer down to see. She hugs the key. It’s as big as she is! “It fell when I was reaching for the moonlight,” she says. “Thank you, Luna.”',
  '{name} fits the key into the bottom of the music box and winds it slowly, carefully. Click, click, click, click.',
  'A soft, slow tune begins to play. Ting-a-ling, ting-a-ling. The tiny dancer rises up on her toes and twirls round and round, her silver dress sparkling.',
  'Then she holds out a tiny hand and takes {name}’s finger, and they sway together, slowly, side to side. Lumi and Dream sway too, and Luna spins in a sleepy circle.',
  'Luna yawns. Then Dream yawns. Then Lumi yawns. The dancer hides a tiny yawn behind her hand. Now it’s {name}’s turn. Yaaawn.',
  'Little by little, the tune slows down. The dancer gives one last twirl, a graceful bow, and steps back into her box, ready to rest.',
  '{name} climbs into bed and pulls up the blanket. Softly, softly, the tune plays on, slower and slower, like a lullaby. Goodnight, little dancer. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Every night at bedtime, {name} opens the little music box on the shelf by the window. Inside, a tiny dancer in a silver dress twirls round and round to a sweet, tinkly tune.',
  'But tonight, when the lid opens, there is no music at all. Not a single note. The tiny dancer stands perfectly still in the middle of the box, with her arms up high, waiting.',
  '“Did you forget how it goes?” {name} whispers. “It goes like this.” Hmm, hmm, hmm-hmm. {name} knows the tune by heart, after so many bedtimes. And just for a second, the dancer’s eyelashes tremble.',
  'Then, very slowly, the dancer blinks. She steps out of the box onto the shelf and gives a little curtsy. “Please help me,” she says. “My little key is lost, and without it, I can’t dance.”',
  'Luna the star pup wakes up in her basket by the bed, glowing softly, and starts to sniff about the room. Lumi the fox and Dream the bunny come quietly to help too.',
  'First they look in the toy box. There’s a teddy bear, a pile of building blocks and a little wooden train. But there’s no key anywhere, not even at the very bottom.',
  'Next they look inside {name}’s fluffy slippers by the door. There’s only a lost sock, rolled up in a tight ball. But no key at all.',
  'Then they look behind the long curtain. On the windowsill there’s a shell, a stub of pencil and a small gray moth, fast asleep. “Excuse us,” whispers Dream. No key. {name} lets the curtain down again.',
  'Then Luna sniffs her way right under the bed, glowing like a little lamp in the dark. Wag, wag, wag! There it is: a tiny gold key, lying next to a lost button.',
  '{name} holds out a hand, and the dancer steps onto it, light as a feather. She hugs the key, which is nearly as tall as she is. “I reached out to touch the moonlight,” she says, “and it fell.”',
  '{name} fits the tiny key into the bottom of the music box and winds it slowly and carefully, the way you’re supposed to. Click, click, click, click.',
  'A soft, slow tune begins to play. Ting-a-ling, ting-a-ling. The tiny dancer rises up on her toes and twirls round and round, her silver dress sparkling in the lamplight.',
  'Then she holds out a tiny hand and takes {name}’s finger, and they sway together, slowly, side to side. Lumi and Dream sway too, and Luna spins in a slow, sleepy circle.',
  'Then Luna yawns, and that starts it. The yawn goes to Dream, and from Dream to Lumi. The dancer hides hers behind one tiny hand. It comes to {name} last of all, and by then it has grown quite big.',
  'Little by little, the tune slows down. The dancer gives one last twirl, a graceful bow, and steps lightly back into her box, ready to rest until tomorrow night.',
  '{name} climbs into bed and pulls up the blanket. Softly, softly, the tune plays on, slower and slower and slower, like a lullaby. Goodnight, little dancer. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Every night at bedtime, {name} opens the little painted music box on the shelf by the window. Inside, on a tiny stage lined with velvet, a little dancer in a silver dress twirls round and round to a sweet, tinkly tune.',
  'But tonight, when the lid opens, there is no music at all. Not a single note. The tiny dancer stands perfectly still in the middle of her velvet stage, with her arms raised high above her head, waiting for a song that doesn’t come.',
  '“Did you forget how it goes?” {name} whispers. “It goes like this.” Hmm, hmm, hmm-hmm. {name} knows the tune by heart, after so many bedtimes. And just for a second, so quickly that you could miss it, the dancer’s eyelashes tremble.',
  'Then, very slowly, the dancer blinks. She steps out of the box onto the shelf and gives a small, elegant curtsy. “Please, could you help me?” she says, in a voice like a tiny bell. “My little key is lost, and without it, I can’t dance.”',
  'Luna the star pup wakes up in her basket by the bed, glowing softly, and starts to sniff about the room with her nose to the floor. Lumi the fox and Dream the bunny come tiptoeing quietly over to help too.',
  'First they look in the toy box. There’s a teddy bear with one ear, a pile of building blocks and a little wooden train. But there’s no key anywhere, not even at the very bottom, under the jigsaw pieces.',
  'Next they look inside {name}’s fluffy slippers by the door, one and then the other. There’s only a lost sock, rolled up in a tight ball, that has been missing for a week. But no key at all.',
  'Then they look behind the long curtain. On the windowsill there’s a shell, a stub of pencil and a small gray moth, fast asleep. “Excuse us,” whispers Dream. No key. {name} lets the curtain down again, so slowly that it doesn’t even swish.',
  'Then Luna sniffs her way right under the bed, glowing like a little lamp in the dark and dusty space. Wag, wag, wag goes her tail! There it is: a tiny gold key, lying next to a lost button and a marble.',
  '{name} holds out a hand, and the dancer steps onto it, light as a feather. She hugs the key, which is nearly as tall as she is. “I reached out to touch the moonlight,” she says, “and it fell.” {name} would have reached for it, too.',
  '{name} fits the tiny key into the bottom of the music box and winds it slowly and carefully, the way you’re supposed to, not too tight. Click, click, click, click.',
  'A soft, slow tune begins to play. Ting-a-ling, ting-a-ling. The tiny dancer rises up onto the very tips of her toes and twirls round and round, her silver dress sparkling in the warm glow of the lamp.',
  'Then she holds out a tiny hand and takes the end of {name}’s finger, and they sway together, slowly, side to side, side to side. Lumi and Dream sway too, and Luna turns round in a slow, sleepy circle.',
  'Then Luna yawns, and that starts it. The yawn goes to Dream, and from Dream to Lumi. The dancer hides hers behind one tiny hand. It comes to {name} last of all, and by then it has grown quite big, and very sleepy.',
  'Little by little, the tune begins to slow down, the notes falling further and further apart. The dancer gives one last twirl, a graceful bow, and steps lightly back into her box, ready to rest until tomorrow night.',
  '{name} climbs into bed and pulls the blanket right up. Softly, softly, the tune plays on, slower and slower and slower, like a lullaby being sung from far away. Goodnight, little dancer. Goodnight, Luna. Goodnight, {name}.',
];

export default {
  id: 'music-box-dancer',
  title: 'The Music Box Dancer',
  mood: 'bedtime',
  genre: 'magic',
  blurb:
    'Every night a tiny dancer twirls in your music box, but tonight there’s no music. Then the dancer blinks, steps out onto the shelf and asks for help: her little gold key is lost.',
  lesson:
    'Calm, patient looking finds lost things, and a gentle routine helps us drift off to sleep.',
  artStyle:
    'Soft, enchanting bedtime picture-book art in warm watercolor and gentle lamplight: a cozy child’s bedroom at night, a little painted music box with a velvet stage, a tiny dancer in a sparkling silver dress stepping out onto a shelf, Luna the star pup glowing as she sniffs under the bed, a toy box with a one-eared teddy, fluffy slippers, a tiny gold key beside a lost button and marble, the dancer holding the child’s fingertip as they sway. Warm amber, dusty rose, soft silver and deep night blue. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Gentle, graceful and sleepy.',
  scenes: [
    'A cozy bedroom at bedtime; the child opening a little painted music box with a twirling dancer.',
    'The open music box, silent; the tiny dancer standing still with arms raised.',
    'Close on the child’s face near the silent music box, chin on hands, softly humming; the tiny dancer’s eyelashes just beginning to tremble.',
    'The tiny dancer blinking and stepping out onto the shelf, curtsying.',
    'Luna the glowing star pup waking and sniffing; Lumi the orange fox and Dream the white bunny coming to help.',
    'The friends searching a toy box: a one-eared teddy, blocks and a wooden train.',
    'The friends searching fluffy slippers, finding only a rolled-up sock.',
    'The child, Lumi, Dream and Luna behind a long curtain at the moonlit window, looking along the windowsill at a shell, a pencil stub and a sleeping moth; the moon outside.',
    'Luna glowing under the bed, tail wagging beside a tiny gold key, a button and a marble.',
    'The tiny dancer sitting on the child’s open palm, hugging the gold key, which is as tall as she is; Luna’s soft glow lighting them.',
    'The child winding the tiny gold key in the music box.',
    'The dancer twirling on her toes, silver dress sparkling, as the tune plays.',
    'The dancer holding the child’s fingertip as they sway; Lumi, Dream and Luna swaying too.',
    'Luna curled in her basket yawning, Dream and Lumi leaning on each other with half-closed eyes; the tiny dancer hiding a yawn behind her hand on the shelf.',
    'The dancer bowing and stepping back into her box as the tune slows.',
    'The child asleep in bed; the music box glowing softly on the shelf.',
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
      ask: 'How should {name} search quietly: on tiptoes, or crawling on hands and knees?',
      options: [
        {
          icon: '🩰',
          label: 'On tiptoes',
          line: '{name} searches on tiptoes, as quiet as a dancer, so nobody wakes up.',
        },
        {
          icon: '🧸',
          label: 'Hands and knees',
          line: '{name} crawls softly on hands and knees, peering into every corner.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What should {name} whisper to the dancer: “You dance beautifully,” or “Can I dance too?”',
      options: [
        {
          icon: '💫',
          label: '“You dance beautifully”',
          line: '“You dance beautifully,” whispers {name}. The dancer smiles a tiny smile.',
        },
        {
          icon: '💃',
          label: '“Can I dance too?”',
          line: '“Can I dance too?” whispers {name}. The dancer nods, her silver dress twinkling.',
        },
      ],
    },
  ],
} satisfies StarterStory;
