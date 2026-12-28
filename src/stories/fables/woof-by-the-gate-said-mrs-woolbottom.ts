import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Melons! Hello, {name}!',
  'Woof by the gate!',
  '“Too noisy!”',
  'Wolves! Daisies!',
  '“Friends? Friends!”',
  '“It rhymes! Yes!”',
  'Wheelbarrows? Hmm.',
  'Bye-bye, dogs.',
  'Shhh… quiet.',
  'Creak… trundle…',
  'Heave-ho! Melons!',
  'Run, {name}, run!',
  'WOOF BY THE GATE!',
  'Roll… SPLOSH!',
  '“Sorry, dogs!”',
  'Share a melon.',
  'Woof… lullaby.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Up on the hill, the big melons grow. {name} and the sheep watch them, row after row.',
  'Two dogs keep them safe, and they bark at it all. Woof by the gate, and woof by the wall!',
  '“Those dogs are so loud!” say the sheep. “Every night! They bark at a leaf, and they bark at a light!”',
  'Here come three wolves, with a bow and a grin. “Hello, little sheep! Can we please come in?”',
  '“We want to be friends,” says the big wolf. “It’s true! But we don’t like those dogs. They bark at us too!”',
  '“So send them away, for a night or two!” “That rhymes!” says Mrs Woolbottom the sheep. “So it’s true!”',
  'Look! Wheelbarrows stand in a row by the wall. “They’re empty!” says {name}. “Will the wolves take it all?”',
  'The dogs go away, and they look so sad. No woof by the gate now. Oh, this is bad.',
  'It’s quiet now, with no barking at all. The sheep go to sleep by the old stone wall.',
  'Creak, creak, creak! What’s that sound in the night? The wolves have come back, by the moon’s pale light!',
  'They take all the melons, and they don’t even ask! They fill up their barrows. It’s a very big task.',
  '{name} hears them, and runs to the barn on the hill. “Wake up, dogs! Come quick!” And they say, “We will!”',
  'The dogs run back fast, and they bark at them all. WOOF by the gate, and WOOF by the wall!',
  'The barrows tip over. The melons roll, too! SPLOSH! In the pond go the wolves. Boo-hoo!',
  '“We’re sorry, good dogs,” say the sheep. “We were wrong. You kept us all safe here, all along.”',
  'The wolves are all wet. “Have some melon. It’s nice! Next time, please ask us.” They each get a slice.',
  'Now the dogs say woof, and it’s soft and low. It helps the sheep sleep, all in a row.',
  'Woof by the gate, and woof by the wall. Goodnight, {name}. Goodnight to you all.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Moonmelon Hill, where the striped melons glow, the sheep and {name} watch them grow, grow, grow.',
  'Two dogs bark at leaves, at moths and the moon. Woof by the gate and woof by the wall, the dogs keep watch over one and all!',
  '“Those dogs!” groan the sheep. “They bark all the night! At a leaf! At a moth! At their echo! At a light!”',
  'Then over the wall, with a bow and a grin, come three tidy wolves. “Good evening! May we come in?”',
  'Says Valerian, “Sheep, we would love to be friends, but those dogs and their woofing, it never ends!”',
  '“Just send them away for a night or two, and we’ll be your friends.” “It rhymes, so it’s true!”',
  'But {name} sees something stacked in a row: three empty wheelbarrows. What are they for? Who knows? Barrows are good to take big things away! So what do these wolves want to take, would you say?',
  'Off go the dogs with their tails hanging low. No woof by the gate and no woof by the wall…',
  'The hill is so quiet, as quiet can be. The sheep fall asleep: one, two and three.',
  'At midnight comes creak… and trundle… and crack. Three wolves with three barrows come creeping back!',
  '“One melon, two melons, heave-ho, and more! The sheep are asleep, so let’s take all four!”',
  '{name} hears the trundle and runs through the dark to the barn on the hill. “Wake up, dogs! Please bark!”',
  'Back race the dogs, and they shout, one and all: WOOF by the gate and WOOF by the wall!',
  'The barrows tip over, the melons roll free, the wolves chase them downhill… SPLOSH! One, two, three!',
  'Says Mrs Woolbottom, “Dear dogs, I was wrong. A thing isn’t true just because it’s a song!”',
  'The soggy wolves sniffle. The sheep share a slice. “Next time, please just ask. It’s easier, and nice.”',
  'Now the dogs are back, and their woofs, soft and deep, sound just like a lullaby, singing sheep to sleep.',
  'Woof by the gate and woof by the wall, the dogs keep watch. Goodnight, {name}. Goodnight, all.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Moonmelon Hill, where the striped melons glow, the sheep and {name} watch them grow, grow, grow. Mrs Woolbottom sighs, “Oh, I do love a rhyme. If it rhymes, it’s true, every time!”',
  'Old Gruffydd and Barkley bark at leaves, moths and the moon. Woof by the gate and woof by the wall, the dogs keep watch over one and all!',
  '“Those dogs!” groan the sheep. “They bark all the night! At a leaf! At a moth! At their echo! At a light! We haven’t had one quiet snooze since June!”',
  'Then over the wall, with a bow and a grin, come three tidy wolves with a basket of daisies. “Good evening, dear sheep! Please, may we come in?”',
  'Says Valerian Smoothcroon, “Sheep, we would love to be friends, but those dogs and their woofing, oh, it never ends! They are why we can’t visit.”',
  '“Just send them away for a night or two, and we’ll be your friends, forever and true!” Mrs Woolbottom claps. “It rhymes, so it’s true!”',
  'But {name} sees something behind the wall, stacked in a row: three empty wheelbarrows. And the wolves keep licking their lips at the melons. What are those for? Who knows?',
  'So off go the dogs to a sleepover with Cow, their tails hanging low. No woof by the gate and no woof by the wall… who keeps watch over one and all?',
  'The hill is so quiet, as quiet can be. No barks at the moon, no barks at a bee. The sheep fall asleep: one, two and three.',
  'At midnight comes creak… and trundle… and crack. Down the dark path, with three barrows, three wolves come creeping back!',
  '“One melon, two melons, heave-ho, and more! The sheep are asleep, so let’s take all four!” whispers Valerian, rolling the biggest melon of all.',
  '{name} hears the trundle and runs through the dark, over the hill to the barn by the park. “Gruffydd! Barkley! Wake up! Please bark!”',
  'Back race the dogs, and {name} too, and they shout it out, one and all: WOOF by the gate and WOOF by the wall!',
  'The wolves jump so high that the barrows tip over. The melons roll free down the hill through the clover. The wolves chase them down… SPLOSH! Into the pond!',
  'The sheep wake up. Says Mrs Woolbottom, “Dear dogs, I was wrong. A thing isn’t true just because it’s a song. You were our true friends all along.”',
  'The soggy wolves sniffle, all dripping with weed. The sheep share a slice. “Next time, if you need a melon, just ask. That’s all you need.”',
  'Now the dogs are back by the gate, and their woofs, soft and deep, sound just like a lullaby, singing the sheep to sleep.',
  'Woof by the gate and woof by the wall, the dogs keep watch over one and all. Goodnight, sheep. Goodnight, dogs. Goodnight, {name}. Goodnight, all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Moonmelon Hill, where the striped melons glow, the sheep and {name} watch them grow, grow, grow. Mrs Woolbottom, the bossiest ewe, sighs, “Oh, I do love a rhyme. If it rhymes, it’s true, every time!”',
  'Old Gruffydd and young Barkley bark at leaves, at moths and the moon. Then the whole flock joins in with their tune: Woof by the gate and woof by the wall, the dogs keep watch over one and all!',
  '“Those dogs!” groan the sheep. “They bark all the night! At a leaf! At a moth! At their echo! At a light! We haven’t had one quiet snooze since June, all because they keep barking at the moon!”',
  'Then over the wall, with a bow and a grin, come three tidy wolves with a basket of daisies, combed fur and polished chins. “Good evening, dear sheep! Please, may we come in?”',
  'Says Valerian Smoothcroon, twirling his tail, “Sheep, we would love to be friends, without fail, but those dogs and their woofing, oh, it never ends! They’re the only reason we can’t be friends.”',
  '“Just send them away for a night or two, and we’ll be your friends, forever and true!” Mrs Woolbottom claps her hooves. “Oh, it rhymes! So it must be true! Of course we will do it! Toodle-oo!”',
  'But {name} sees something behind the wall, stacked in a row: three empty wheelbarrows. And the wolf nephews, Snaffle and Nudge, keep licking their lips at the melons. What are those barrows for? Who knows?',
  'So off go the dogs to a sleepover with Cow, their tails hanging low, though {name} says, “Please don’t go!” No woof by the gate and no woof by the wall… who keeps watch over one and all?',
  'The hill is so quiet, as quiet can be. No barks at the moon and no barks at a bee. The sheep snuggle down by the melon patch, and fall fast asleep: one, two and three.',
  'At midnight comes creak… and trundle… and crack. Down the dark path, on tiptoe, their ears flat and back, three wolves pushing three barrows come creeping back!',
  '“One melon, two melons, heave-ho, and more! The sheep are asleep, so let’s take all four!” whispers Valerian, rolling the biggest melon of all into his barrow with a grunt.',
  '{name} hears the trundle and runs through the dark, past the sleeping sheep, over the hill to the barn by the park. “Gruffydd! Barkley! Wake up! We need you! Please bark!”',
  'Back race the dogs, with {name} close behind, and they shout it out loud, one and all, with the whole flock joining the call: WOOF by the gate and WOOF by the wall!',
  'The wolves jump so high that the barrows tip over. The melons roll free down the hill through the clover. The wolves chase them faster and faster, until… SPLOSH! Into the duck pond, one, two, three!',
  'The sheep wake up blinking. Says Mrs Woolbottom, “Dear dogs, I was wrong. A thing isn’t true just because it’s a song. You barked at the moon, but you kept us safe all along.”',
  'The soggy wolves sniffle, all dripping with weed, with a duck on each head. The sheep share a slice. “Next time, if a melon is what you need, just ask us politely. That’s all you need.”',
  'Now the dogs are back by the gate where they belong, and their woofs, soft and deep, don’t sound like a racket at all. They sound just like a lullaby, singing the sheep to sleep.',
  'Woof by the gate and woof by the wall, the dogs keep watch over one and all. The melons glow softly, the stars twinkle small. Goodnight, sheep. Goodnight, dogs. Goodnight, {name}. Goodnight, all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Moonmelon Hill, where the striped melons glow like little moons, the sheep and {name} watch them grow, grow, grow. Mrs Woolbottom, the bossiest ewe, sighs, “Oh, I do love a rhyme. If something rhymes, then it’s true, every time!”',
  'Old Gruffydd and young Barkley bark at leaves, at moths and the moon, at shadows and owls and the end of a spoon. Then the flock chants along with the tune: Woof by the gate and woof by the wall, the dogs keep watch over one and all!',
  '“Those dogs!” groan the sheep. “They bark all the night! At a leaf! At a moth! At their echo! At a light! We haven’t had one quiet snooze since June, all because they keep barking at the moon! Couldn’t they woof a bit softer, and finish soon?”',
  'Then over the wall, with a bow and a grin, come three tidy wolves with a basket of daisies, combed fur and polished chins. They are terribly charming. They smell of shampoo. “Good evening, dear sheep! Please, may we come in?”',
  'Says Valerian Smoothcroon, twirling his tail, “Sheep, we would love to be friends, without fail, but those dogs and their woofing, oh, it never ends! They’re the one single reason we can’t all be friends. Why, we’d visit for tea every day of the week!”',
  '“Just send them away for a night or two, and we’ll be your friends, forever and true!” Mrs Woolbottom claps her hooves. “Oh, it rhymes! So it simply must be true! Of course we will do it! Off you go, dogs! Toodle-oo!”',
  'But {name} sees something behind the wall, stacked neatly in a row: three empty wheelbarrows. And the wolf nephews, Snaffle and Nudge, keep licking their lips and staring at the melons. What could those barrows be for? Nobody knows… or perhaps {name} knows.',
  'So off go the dogs to a sleepover with Cow, their tails hanging low, though {name} says, “Please don’t go!” Barkley looks back three times. No woof by the gate and no woof by the wall… so who keeps watch over one and all?',
  'The hill is so quiet, as quiet can be. No barks at the moon and no barks at a bee. The sheep snuggle down by the warm melon patch, and fall fast asleep: one, two and three. Even Mrs Woolbottom snores, very politely.',
  'At midnight comes creak… and trundle… and crack. Down the dark path, on tiptoe, their ears flat and back, with daisies tucked in their collars for luck, three wolves pushing three squeaky barrows come creeping back!',
  '“One melon, two melons, heave-ho, and more! The sheep are asleep, so let’s take all four!” whispers Valerian, rolling the biggest melon of all into his barrow with a grunt. “Friends forever,” he chuckles. “Well, until morning.”',
  '{name} hears the trundle and runs through the dark, past the snoring sheep, over the hill to the barn by the park, where two dogs are sleeping on hay beside Cow. “Gruffydd! Barkley! Wake up! We need you! Please bark!”',
  'Back race the dogs, with {name} close behind, their ears flying out like flags in the wind, and they shout it out loud, one and all, and the whole flock wakes up to join the call: WOOF by the gate and WOOF by the wall!',
  'The wolves jump so high that the barrows tip over. The melons roll free down the hill through the clover, bumpity-bump, and the wolves chase them faster and faster, until… SPLOSH! Into the duck pond they go, one, two, three, with three melons bobbing beside them.',
  'The sheep blink at the pond. Says Mrs Woolbottom, “Dear dogs, I was wrong. A thing isn’t true just because it’s a song. We sent away the very friends who kept us safe. You barked at the moon, but you guarded us all along.”',
  'The soggy wolves sniffle, all dripping with weed, with a cross duck on each head. The sheep share a slice of melon. “Next time, if a melon is what you need, just ask us politely, without the fancy poems. That is truly all you need.”',
  'Now the dogs are back by the gate where they belong, and their woofs, soft and deep, don’t sound like a racket at all. They sound just like a lullaby, the kind that hums the whole hill to sleep, and the sheep say, “Woof away, dear dogs.”',
  'Woof by the gate and woof by the wall, the dogs keep watch over one and all. The melons glow softly, the stars twinkle small, and down at the pond three wolves dream of politeness. Goodnight, sheep. Goodnight, dogs. Goodnight, {name}. Goodnight, all.',
];

export default {
  id: 'woof-by-the-gate-said-mrs-woolbottom',
  title: 'Woof by the Gate, Said Mrs Woolbottom (It Rhymes, So It’s True!)',
  mood: 'bedtime',
  genre: 'fablesClever',
  voice: 'rhyme-chant',
  touches: ['shout-along', 'grumpy-heart'],
  source: { tale: 'The Wolves and the Sheep', origin: "Aesop's Fables (Townsend no. 64)" },
  blurb:
    'Mrs Woolbottom believes anything that rhymes, so when three charming wolves recite a poem about friendship, off go the noisy sheepdogs for a sleepover. {name} has spotted three empty wheelbarrows and some lip-licking. Shout WOOF BY THE GATE and save the giant melons of Moonmelon Hill!',
  lesson:
    'Don’t send away the friends who keep you safe just because someone says sweet words, even ones that rhyme.',
  artStyle:
    'Dreamy ink and watercolor wash on cream paper, in deep twilight blue, mossy green and soft melon-gold, with lots of glowing round shapes and gentle star speckles. Moonmelon Hill is a round grassy hill with a dry-stone wall, a wooden gate, a patch of enormous green-striped melons that glow faintly gold at night, a duck pond at the bottom and Cow’s red barn over the hill. Mrs Woolbottom is a very round, very fluffy cream ewe with a curly topknot and a daisy behind one ear, always clapping her hooves. Old Gruffydd is a big, shaggy black-and-white sheepdog with bushy eyebrows; Barkley is a small, bouncy brown pup with one white paw. Valerian Smoothcroon is a tall, slim grey wolf with combed silky fur, a velvet bow tie and a twirly tail, always bowing; his nephews Snaffle and Nudge are shorter, scruffier wolves who can’t stop licking their lips. The refrain WOOF BY THE GATE is lettered big and bold on its pages.',
  scenes: [
    'Twilight on a round hill; giant striped melons glowing gold; fluffy sheep and the child admiring them; Mrs Woolbottom clapping.',
    'Two sheepdogs barking at a leaf, a moth and the moon by a wooden gate; the refrain in big letters.',
    'Grumpy sheep with their hooves over their ears, eyes wide awake, the moon looking sheepish.',
    'Three tidy wolves climbing over the stone wall with a basket of daisies, bowing low.',
    'Valerian twirling his tail and reciting, the sheep swooning; the two dogs frowning by the gate.',
    'Mrs Woolbottom clapping delightedly, pointing the dogs away; the wolves smiling very wide.',
    'The child peeking over the wall at three empty wheelbarrows; the nephews licking their lips at the melons.',
    'The dogs trudging off towards a red barn with tails low, Barkley looking back; the gate with nobody by it.',
    'A silent hill under the stars; sheep asleep in a heap by the glowing melons.',
    'Midnight: three wolves tiptoeing down the path pushing squeaky wheelbarrows, ears flat.',
    'The wolves heaving melons into barrows; Valerian rolling the biggest one, chuckling.',
    'The child running through the dark over the hill to the barn; the dogs asleep on hay beside a big cow.',
    'The dogs racing back, ears flying, the child behind; the whole flock waking up shouting the refrain.',
    'Barrows tipping, melons rolling downhill through the clover, wolves chasing, and a huge SPLOSH in the duck pond.',
    'Mrs Woolbottom hugging the dogs; the sheep apologising; three melons bobbing in the pond.',
    'Three soggy wolves with pondweed and a cross duck on each head, sharing a slice of melon with the sheep.',
    'The dogs back at the gate woofing softly; musical woofs floating over the sleepy flock.',
    'Everyone asleep under the stars: sheep, dogs by the gate, the child, and three wolves curled up by the pond dreaming.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'What should {name} say about the empty wheelbarrows: “Keep the dogs here!” or “Why do wolves need barrows?”',
      options: [
        {
          icon: '🐕',
          label: 'Keep the dogs here!',
          line: '“Keep the dogs here!” says {name}. But the sheep only hear the rhyme.',
        },
        {
          icon: '🤔',
          label: 'Why the barrows?',
          line: '“Why do wolves need barrows?” asks {name}. But the sheep only hear the rhyme.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} wake the sleeping dogs: a gentle shake, or a big “WAKE UP!”?',
      options: [
        {
          icon: '🤲',
          label: 'A gentle shake',
          line: '{name} gives the dogs a gentle shake. Their eyes pop open!',
        },
        {
          icon: '📣',
          label: 'A big WAKE UP',
          line: '“WAKE UP!” shouts {name}. Their eyes pop open!',
        },
      ],
    },
  ],
} satisfies StarterStory;
