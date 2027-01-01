import type { PageTexts, StarterStory } from '../types';

// A loud-and-quiet sound book: BIG noises in capitals, (tiny ones) in
// brackets, and an owl who hears the smallest sound of all.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hazel hears (tick) and (hush).',
  'Hazel likes quiet.',
  'BOOM! AWOO! Party with {name}!',
  'Too loud! Earmuffs on.',
  '“Hazel is boring!” Not true.',
  'Then… (peep).',
  '“Shh!” Nobody hears.',
  '{name} sees Hazel wave.',
  'STATUES! Freeze!',
  '(peep… peep…) There!',
  'A baby bird!',
  'Up to the nest?',
  'Home, little bird.',
  '“Sorry, Hazel.”',
  'A whisper party!',
  '(peep.) Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hazel is an owl. She can hear everything! She can hear a bug walk. She can hear a leaf fall down.',
  'Hazel’s ears are so good that loud sounds hurt them. So she likes it when it’s quiet. She always whispers.',
  'But tonight there’s a big party, and it’s LOUD! BOOM, BOOM go the drums. AWOOO sings Luna the wolf pup. {name} is there, too.',
  'It’s too loud for Hazel. She puts on her earmuffs to keep the sound out. Then she sits up in a tree, all alone.',
  '“Hazel is no fun,” says Cheddar the mouse. That’s not nice, and it’s not true. And Hazel heard him!',
  'Then Hazel hears another sound. It’s very, very small. (peep) The party is so loud that nobody else can hear it.',
  '(peep… peep…) Someone is scared! “Please be quiet!” says Hazel. But she only whispers, so nobody hears her.',
  'So Hazel waves her wings up and down. {name} looks up and sees Hazel. Hazel is pointing at her ears. What does she want?',
  '{name} thinks, “Hazel wants us to be quiet!” So {name} shouts, “Let’s play a game! When the drums stop, nobody can move or talk!”',
  'The drums stop. Now it’s very quiet. Hazel listens. (peep… peep…) “It’s coming from under that big plant!” she whispers.',
  'Hazel flies down to look. It’s a baby wren! A wren is a very small bird. She fell out of her nest.',
  '“My nest is up there,” says the baby wren. “I can’t fly yet.” “I know that tree,” says Hazel. “I can take you home.”',
  'Hazel flies up, up, up to the top of the tree. She puts the baby wren back in the nest. Now the baby is safe with her mom.',
  '“I’m sorry I said you were no fun,” says Cheddar. “You heard the baby wren when we couldn’t. Your ears are super!”',
  'Now they have a quiet party. They whisper their songs and dance on their toes. Hazel takes off her earmuffs. She loves it!',
  'Far away in her nest, the baby bird goes (peep). That’s how she says goodnight. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Whispering Woods lives Hazel the owl. Hazel hears everything. The (tick) of a beetle. The (hush) of a falling leaf. The (yawn) of a mouse three trees away.',
  'An owl’s ears are not in the same place: one is a little higher than the other. That helps Hazel know exactly where every sound comes from. Hazel likes quiet. She talks in a whisper.',
  'But tonight is the Moonlight Party, and it is LOUD. BOOM-BOOM go the drums. AWOOO sings Luna. SQUEAK-SQUEAK goes Cheddar’s squeaky toy. {name} is at the party too!',
  'It is all too much for Hazel. All those BOOMs bounce around inside her head. She puts on her fluffy earmuffs and sits on a high branch, away from the noise.',
  '“Hazel isn’t having fun,” says Luna. “Hazel is boring,” says Cheddar. That isn’t kind, and it isn’t true. And Hazel heard it, even with her earmuffs on.',
  'Then, under all the BOOMs and AWOOOs and SQUEAKs, Hazel hears something. Something tiny. (peep.)',
  'She lifts one earmuff. (peep… peep…) It sounds small, and scared, and far away. “Everyone, please be quiet!” whispers Hazel. But nobody hears her whisper.',
  'Hazel waves her wings. Nobody sees. Except {name}. {name} looks up and sees Hazel, waving and pointing at her ears. Something is wrong.',
  '{name} has an idea. “Let’s play STATUES!” shouts {name}. “When the drums stop, everyone freeze. Not one sound!” The drums stop. Everybody freezes.',
  'Silence. Real silence. Hazel turns her head almost all the way around. (peep… peep…) “There!” she whispers. “Under the big fern.”',
  'Hazel flies down, soft as a feather. Owl wings make no sound at all. Under the fern is a tiny baby wren, who fell out of her nest.',
  '“My nest is way up there,” peeps the little wren. “But it’s too high.” Hazel knows that tree. She knows the whole forest by its sounds.',
  'Up, up, up Hazel flies, quiet as moonlight, and tucks the little wren back into her nest. Mama Wren sings a thank-you song. A soft one.',
  'Back at the party, everyone is still frozen. “Can we move now?” whispers Cheddar. Hazel laughs. “Yes.” “Sorry I called you boring,” says Cheddar. “You have super ears.”',
  'Then the friends try something new: a Whisper Party. Whisper songs. Tiptoe dancing. (tap-tap) drums. Hazel takes off her earmuffs. It is her favorite party ever.',
  'And far away, up in a nest, a tiny wren goes (peep). Which, Hazel says, means goodnight. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the Whispering Woods lives Hazel the owl. Hazel hears everything. The (tick) of a beetle on a twig. The (hush) of a falling leaf. The (yawn) of a mouse three whole trees away.',
  'An owl’s ears are not in the same place: one is a little higher than the other. That helps Hazel know exactly where every sound is coming from. Hazel likes quiet. She talks in a whisper, always.',
  'But tonight is the Moonlight Party, and it is LOUD. BOOM-BOOM go the drums. AWOOO sings Luna the wolf pup. SQUEAK-SQUEAK goes Cheddar the mouse’s squeaky toy. {name} is at the party too!',
  'It is all too much for Hazel. All those BOOMs and SQUEAKs bounce around inside her head like marbles. She puts on her fluffy earmuffs and sits on a high branch, far away from the noise.',
  '“Hazel isn’t having any fun,” says Luna. “Hazel is boring,” says Cheddar. That isn’t kind, and it isn’t true. And Hazel heard it, even with her earmuffs on. She hears everything, remember?',
  'Then, under all the BOOMs and AWOOOs and SQUEAKs, Hazel hears something. Something very, very tiny. (peep.)',
  'She lifts one earmuff. (peep… peep…) It sounds small, and scared, and far away. “Everyone, please be quiet!” whispers Hazel, as loudly as she can. But nobody hears her whisper.',
  'Hazel waves her wings. Nobody sees. Except {name}. {name} looks up and sees Hazel, waving and pointing at her ears. Something is wrong. Somebody needs help.',
  '{name} has an idea. “Let’s play STATUES!” shouts {name}. “When the drums stop, everyone freeze. Not one single sound!” Everyone loves Statues. The drums stop. Everybody freezes.',
  'Silence. Real silence, at last. Hazel turns her head almost all the way around, the way owls can. (peep… peep…) “There!” she whispers. “Under the big fern.”',
  'Hazel flies down, soft as a feather. Owl wings make no sound at all. Under the big fern is a tiny baby wren, fluffy and shivering, who has fallen out of her nest.',
  '“My nest is way up there,” peeps the little wren. “But it’s too high, and I can’t fly yet.” Hazel knows exactly which tree it is. She knows the whole forest by its sounds.',
  'Up, up, up Hazel flies, quiet as moonlight, and tucks the little wren safely back into her nest. Mama Wren sings a thank-you song. A soft one, just for Hazel.',
  'Back at the party, everyone is still frozen. “Can we move now?” whispers Cheddar. Hazel laughs. “Yes.” “Sorry I called you boring,” says Cheddar. “You’re not boring. You have super ears.”',
  'Then the friends try something brand new: a Whisper Party. Whisper songs. Tiptoe dancing. (tap-tap) drums. Hazel takes off her earmuffs and joins in. It is her favorite party ever.',
  'And far away, up in a cozy nest, a tiny wren goes (peep). Which, Hazel says, is how baby wrens say goodnight. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Deep in the Whispering Woods lives Hazel the owl. Hazel hears everything. The (tick) of a beetle on a twig. The (hush) of a falling leaf. The (yawn) of a mouse three whole trees away, and the (blink) of a sleepy snail.',
  'An owl’s ears are not in the same place: one is a little higher than the other. That helps Hazel know exactly where every sound is coming from, up or down, near or far. Hazel likes quiet. She talks in a whisper, always.',
  'But tonight is the Moonlight Party, and it is LOUD. BOOM-BOOM go the drums. AWOOO sings Luna the wolf pup. SQUEAK-SQUEAK goes Cheddar the mouse’s squeaky toy, over and over. {name} is at the party too!',
  'It is all too much for Hazel. All those BOOMs and SQUEAKs bounce around inside her head like marbles in a jar. She puts on her fluffy earmuffs and sits on a high branch, far away from all the noise.',
  '“Hazel isn’t having any fun,” says Luna. “Hazel is boring,” says Cheddar. That isn’t kind, and it isn’t true. And Hazel heard it, even with her earmuffs on. She hears everything, remember? Her feathers droop a little.',
  'Then, under all the BOOMs and AWOOOs and SQUEAKs, Hazel hears something else. Something very, very tiny. Something nobody else could possibly hear. (peep.)',
  'She lifts one earmuff. (peep… peep…) It sounds small, and scared, and far away. “Everyone, please be quiet!” whispers Hazel, as loudly as she can. But nobody hears her whisper over the BOOMs.',
  'Hazel waves her wings. Nobody sees. Except {name}. {name} looks up and sees Hazel high on her branch, waving and pointing at her ears. Something is wrong. Somebody needs help, and only Hazel can hear them.',
  '{name} has an idea. “Let’s play STATUES!” shouts {name}. “When the drums stop, everyone freeze. Not one single sound!” Everyone loves Statues. The drums stop. Everybody freezes, mid-dance.',
  'Silence. Real silence, at last. Hazel turns her head almost all the way around, the way owls can. She listens with one ear, then the other. (peep… peep…) “There!” she whispers. “Under the big fern.”',
  'Hazel flies down, soft as a feather. Owl wings make no sound at all, not even a whoosh. Under the big fern is a tiny baby wren, fluffy and shivering, who has fallen out of her nest.',
  '“My nest is way up there,” peeps the little wren. “But it’s much too high, and I can’t fly yet.” Hazel knows exactly which tree it is. She knows the whole forest by its sounds, every creak and rustle.',
  'Up, up, up Hazel flies, quiet as moonlight, and tucks the little wren safely back into her nest beside her brothers and sisters. Mama Wren sings a thank-you song. A soft one, just for Hazel.',
  'Back at the party, everyone is still frozen. “Can we move now?” whispers Cheddar, standing on one leg. Hazel laughs. “Yes.” “Sorry I called you boring,” says Cheddar. “You’re not boring. You have super ears.”',
  'Then the friends try something brand new: a Whisper Party. Whisper songs. Tiptoe dancing. (tap-tap) drums with fingertips. Hazel takes off her earmuffs and joins in. It is her favorite party ever.',
  'And far away, up in a cozy nest, a tiny wren goes (peep). Which, Hazel says, is how baby wrens say goodnight. Can you whisper it too? (peep.) Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Deep in the Whispering Woods lives Hazel the owl. Hazel hears everything. The (tick) of a beetle on a twig. The (hush) of a falling leaf. The (yawn) of a mouse three whole trees away, and the (blink) of a very sleepy snail.',
  'An owl’s ears are not in the same place: one is a little higher than the other. That helps Hazel know exactly where every sound is coming from, up or down, near or far, left or right. Hazel likes quiet. She talks in a whisper, always.',
  'But tonight is the Moonlight Party, and it is LOUD. BOOM-BOOM go the drums. AWOOO sings Luna the wolf pup, very enthusiastically. SQUEAK-SQUEAK goes Cheddar the mouse’s squeaky toy, over and over and over. {name} is at the party too!',
  'It is all too much for Hazel. All those BOOMs and SQUEAKs bounce around inside her head like marbles in a jar. So she puts on her fluffy earmuffs and sits on a high branch, far away from all the noise.',
  '“Hazel isn’t having any fun,” says Luna. “Hazel is boring,” says Cheddar. That isn’t kind, and it isn’t true. And Hazel heard it, even with her earmuffs on. She hears everything, remember? Her feathers droop, just a little.',
  'Then, under all the BOOMs and AWOOOs and SQUEAKs, Hazel hears something else. Something very, very tiny. Something nobody else in the whole party could possibly hear. (peep.)',
  'She lifts one earmuff. (peep… peep…) It sounds small, and scared, and far away. “Everyone, please be quiet!” whispers Hazel, as loudly as she possibly can. But nobody hears her whisper over all the BOOMs.',
  'Hazel waves her wings. Nobody sees. Except {name}. {name} looks up and sees Hazel high on her branch, waving and pointing at her ears. Something is wrong. Somebody needs help, and only Hazel can hear them.',
  '{name} has an idea. “Let’s play STATUES!” shouts {name}. “When the drums stop, everyone freeze. Not one single sound, not even a sniff!” Everyone loves Statues. The drums stop. Everybody freezes, right in the middle of a dance.',
  'Silence. Real silence, at last. Hazel turns her head almost all the way around, the way owls can. She listens with one ear, then the other. (peep… peep…) “There!” she whispers. “Under the big fern, by the mossy rock.”',
  'Hazel flies down, soft as a feather. Owl wings make no sound at all, not even a whoosh, because of their soft, fringed edges. Under the big fern is a tiny baby wren, fluffy and shivering, who has fallen out of her nest.',
  '“My nest is way up there,” peeps the little wren. “But it’s much too high, and I can’t fly yet.” Hazel knows exactly which tree it is. She knows the whole forest by its sounds, every creak and rustle and drip.',
  'Up, up, up Hazel flies, quiet as moonlight, and tucks the little wren safely back into her nest beside her brothers and sisters. Mama Wren sings a thank-you song. A soft one, just for Hazel, who hears every note.',
  'Back at the party, everyone is still frozen. “Can we move now?” whispers Cheddar, wobbling on one leg. Hazel laughs. “Yes.” “Sorry I called you boring,” says Cheddar. “You’re not boring at all. You have super ears.”',
  'Then the friends try something brand new: a Whisper Party. Whisper songs. Tiptoe dancing. (tap-tap) drums played with fingertips. Hazel takes off her earmuffs and joins in. It turns out to be her favorite party ever.',
  'And far away, up in a cozy nest, a tiny wren goes (peep). Which, Hazel says, is how baby wrens say goodnight to the whole forest. Can you whisper it too? (peep.) Goodnight, {name}.',
];

export default {
  id: 'hazel-hears-a-tiny-something',
  title: 'Hazel Hears a Tiny Something',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Hazel the owl hears everything, so the noisy Moonlight Party is far too loud. But under all the BOOMs, she hears a tiny (peep), and only {name} sees her asking for help.',
  lesson:
    'Being sensitive to sound or noise can be a superpower, and quiet friends notice things others miss.',
  artStyle:
    'Moonlit forest picture-book art in soft watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode), cozy and gentle. Hazel is a small round tawny-brown owl with big amber eyes and fluffy lavender earmuffs. BIG sounds are drawn as bold, bouncy capital letters (BOOM, AWOOO, SQUEAK) and tiny sounds as small, delicate lowercase letters in brackets, floating like dust. The Whispering Woods with lanterns hung on branches, a party clearing with drums, Luna the grey wolf pup with a gold star on her head singing, Cheddar the tiny mouse with a squeaky toy, a big fern, a tiny fluffy baby wren, a nest high in a tree.',
  scenes: [
    'Hazel on a branch, tiny sounds floating around her: (tick), (hush), (yawn).',
    'A diagram-like picture of Hazel tilting her head, one ear higher than the other.',
    'The loud party: BOOM, AWOOO, SQUEAK; the child dancing.',
    'Hazel putting on fluffy earmuffs, alone on a high branch.',
    'Cheddar saying something unkind; Hazel’s feathers drooping.',
    'A tiny (peep) drifting up under the big loud letters.',
    'Hazel lifting one earmuff, whispering; nobody noticing.',
    'The child looking up and seeing Hazel wave.',
    'Everyone frozen in silly Statues poses.',
    'Hazel turning her head almost all the way around.',
    'Hazel finding a baby wren under a big fern.',
    'The baby wren pointing up at a nest in a tall tree.',
    'Hazel flying up silently, the wren home with Mama Wren singing.',
    'Cheddar wobbling on one leg, saying sorry.',
    'The Whisper Party: tiptoe dancing, Hazel without earmuffs.',
    'A tiny (peep) from a nest under the moon.',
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
      ask: 'What should {name} play at the party: the big drum, or the jingly bells?',
      options: [
        {
          icon: '🥁',
          label: 'The big drum',
          line: 'BOOM-BOOM! {name} bangs the big drum.',
        },
        {
          icon: '🔔',
          label: 'The jingly bells',
          line: 'JINGLE-JINGLE! {name} shakes the bells.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should Hazel carry the baby wren home, {name}: in her soft talons, or on her back?',
      options: [
        {
          icon: '🪶',
          label: 'In her talons',
          line: 'Hazel holds the baby wren very gently in her soft talons, like a tiny egg.',
        },
        {
          icon: '🦉',
          label: 'On her back',
          line: 'The baby wren snuggles down into the soft feathers on Hazel’s back.',
        },
      ],
    },
  ],
} satisfies StarterStory;
