import type { PageTexts, StarterStory } from '../types';

// A narrator who is trying very hard to tell an exciting story about a bear
// who stays awake, and a bear who keeps falling asleep in the middle of it.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Barnaby. He is awake!',
  'Barnaby naps everywhere. Zzz.',
  'Tonight, the first snow comes!',
  'Barnaby? Zzz. Help, {name}!',
  'It works! Then… zzz.',
  'Cheese? He eats it. Zzz.',
  'Luna howls! Owls hoot! Zzz.',
  'Lumi glows. Barnaby hugs Lumi. Zzz.',
  'BARNABY! “Snow?” “Not yet.” Zzz.',
  'Everyone yawns. {name} yawns too.',
  'Barnaby wakes up! Everyone sleeps.',
  'One snowflake! On his nose!',
  'Snow, snow, soft snow.',
  'Morning! “I saw it!”',
  '“I slept first!” says Barnaby.',
  'The end. Barnaby? Zzz. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is a story about Barnaby the bear. It’s about the night he stayed awake. “I’m awake!” says Barnaby.',
  'But Barnaby falls asleep all the time. He falls asleep in the bath. He falls asleep on the swing. He even falls asleep in his soup!',
  'Tonight the first snow of the year will fall. Barnaby is always asleep when it comes. “This time, I will stay awake and see it!” he says.',
  'He sits down on a soft hill to wait for the snow. Zzz. Oh no! He’s asleep already! Can you help, {name}?',
  'Barnaby joins in. It works! His eyes are wide open. Then he says, “I’ll close my eyes for just one second.” Zzz.',
  'Cheddar the mouse has an idea. He holds some cheese by Barnaby’s nose. Barnaby eats the cheese, but he doesn’t wake up!',
  'Now Luna the wolf pup howls as loud as she can. Awooo! She wakes up the owls and the frogs. But Barnaby doesn’t wake up.',
  'Lumi the fox has a tail that lights up. Lumi makes it very bright. But Barnaby hugs the warm tail like a blanket! Zzz.',
  'Let’s all shout! “BARNABY!” He opens one eye. “Is it snowing?” “Not yet.” “Okay,” he says. Zzz.',
  'Now it’s very late, and everyone is tired. {name} does a big yawn and lies down next to Barnaby. Barnaby is so warm!',
  'Then Barnaby opens his eyes. He had a good long nap, so he’s not sleepy at all. But now all his friends are asleep!',
  'It’s the middle of the night. One little snowflake comes down from the sky. It lands right on Barnaby’s nose!',
  'Then more and more snow comes down. Barnaby stays awake all night. He brushes the snow off his friends while they sleep.',
  'In the morning, everything is white. “Oh no! We missed it!” says Luna. “I saw it!” says Barnaby. He tells them all about it.',
  '“How did you stay awake?” asks Lumi. “I had my nap first!” says Barnaby. Everyone laughs.',
  'So that was the night Barnaby stayed awake. Isn’t that right, Barnaby? Barnaby? Zzz. Goodnight, Barnaby. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is the story of the night Barnaby the bear stayed awake. Barnaby is big and brown, with a striped nightcap. “I am awake,” says Barnaby. Very awake.',
  'Now, here is the thing about Barnaby. He falls asleep everywhere: in the bath, on the swing, in his soup. Once, he fell asleep in his own birthday song. “Bears sleep all winter,” he says.',
  'But tonight is First Snow Night. Every year, the first snowflake falls at midnight, and every year, Barnaby misses it. “Not this year,” he says, and sits on a soft, comfy hill.',
  'It is a very comfy hill. “Barnaby?” Zzz. Oh dear. This story needs help. That’s where {name} comes in, with Lumi, Luna and Cheddar. “We’ll keep you awake!”',
  'Barnaby joins in. For a little while, it works! His eyes are wide open. Then he says, “I’ll just rest my eyes for one tiny second.” Zzz.',
  'Plan Two. Cheddar waves a piece of cheese under Barnaby’s nose. Barnaby sniffs, smiles, and eats it. Still asleep. “That was my last piece,” whispers Cheddar.',
  'Plan Three. Luna howls her loudest howl. Barnaby does not wake up. But the owls do, and they hoot back. Then the frogs croak. Now the whole meadow is awake, except Barnaby.',
  'Plan Four. Lumi’s tail glows bright as a lantern. Barnaby rolls over and hugs the warm tail like a blanket. “Help,” says Lumi, a little squashed.',
  'I’m sorry. This was supposed to be a story about a bear who stayed awake. Let’s try again. BARNABY! “Mmf. Is it snowing?” “Not yet.” Zzz.',
  'By now, it is very late. All that singing and howling has made everyone tired. Cheddar yawns. Luna yawns. {name} yawns the biggest yawn of all, and cuddles up against Barnaby’s warm tummy.',
  'Then, just before midnight, Barnaby opens his eyes. He is not sleepy at all. He has had the best nap of his whole life. He looks around. Everyone else is fast asleep.',
  'Midnight. The meadow is still. One single snowflake drifts down, turning and sparkling. Barnaby holds his breath. It lands, very softly, right on his nose.',
  'More snowflakes come, soft as feathers. Barnaby stays awake all night, brushing snow off sleeping noses and tucking Cheddar’s tail in.',
  'In the morning, the meadow is white. “We missed it!” says Luna. “I didn’t,” says Barnaby, and tells them everything. “Did it taste like cheese?” asks Cheddar.',
  '“But how did you stay awake?” asks Lumi. Barnaby smiles. “I slept first.” Everybody laughs. Sometimes a nap is a plan.',
  'So that was the story of the night Barnaby stayed awake. Well, for the important part. Barnaby? Zzz. Goodnight, Barnaby. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is the story of the night Barnaby the bear stayed awake. Barnaby is big and brown and fuzzy, with a striped nightcap that he never takes off. “I am awake,” says Barnaby. Very, very awake.',
  'Now, here is the thing about Barnaby. He falls asleep everywhere: in the bath, on the swing, in the middle of his soup. Once, he fell asleep in the middle of his own birthday song, right before the cake. “Bears are good at sleeping,” he says. “Some of us sleep all winter.”',
  'But tonight is First Snow Night. Every year, the very first snowflake falls at midnight over the meadow, and every year, Barnaby misses it. “Not this year,” he says, and he sits down on a soft, comfy hill to wait.',
  'It is a very comfy hill. “Barnaby?” Zzz. Oh dear. This story is not going well. It needs help. That’s where {name} comes in, with Lumi, Luna and Cheddar. “Don’t worry, Barnaby. We’ll keep you awake!”',
  'Barnaby joins in. For a little while, it works! His eyes are wide open and his nightcap is bouncing. Then he says, “I’ll just rest my eyes for one tiny second.” Zzz.',
  'Plan Two. Cheddar the mouse waves a piece of cheese under Barnaby’s nose. Barnaby sniffs, smiles a big sleepy smile, and eats it. Still asleep. “That was my very last piece,” whispers Cheddar.',
  'Plan Three. Luna the wolf pup howls her loudest howl. Barnaby does not wake up. But the owls do, and they hoot back. Then the frogs start croaking. Now the whole meadow is wide awake, except Barnaby.',
  'Plan Four. Lumi’s tail glows as bright as a lantern, right next to Barnaby’s face. Barnaby rolls over and hugs the warm, glowing tail like a blanket. “Help,” says Lumi, a little bit squashed.',
  'I’m sorry. This was supposed to be a story about a bear who stayed awake. Let’s try one more time. BARNABY! “Mmf. Is it snowing yet?” “Not yet.” “Mm.” Zzz.',
  'By now, it is very, very late. All that singing and howling and glowing has made everyone tired. Cheddar yawns. Luna yawns. {name} yawns the biggest yawn of all, and everyone cuddles up against Barnaby’s warm, fuzzy tummy.',
  'Then, just before midnight, Barnaby opens his eyes. He is not sleepy at all. He has just had the best nap of his whole life. He looks around. Everyone else is fast asleep, snoring little snores.',
  'Midnight. The meadow is perfectly still. Then one single snowflake drifts down from the dark sky, turning and sparkling. Barnaby holds his breath. It lands, very softly, right on the tip of his nose.',
  'More snowflakes come, soft as feathers. Barnaby stays awake all night long, brushing snow off sleeping noses, tucking Cheddar’s tail in, and humming a quiet bear song.',
  'In the morning, the whole meadow is white. “Oh no, we missed it!” says Luna. “I didn’t,” says Barnaby, and he tells them everything about the first snowflake. “Did it taste like cheese?” asks Cheddar.',
  '“But how did you stay awake?” asks Lumi. Barnaby smiles his slow smile. “I slept first.” Everybody laughs and laughs. Maybe being a sleepy bear is not so bad. Sometimes a nap is a plan.',
  'So that was the story of the night Barnaby stayed awake. Well, for the important part, anyway. Barnaby? Barnaby? Zzz. Goodnight, Barnaby. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is the story of the night Barnaby the bear stayed awake. Barnaby is big and brown and fuzzy, with a striped nightcap that he never takes off, not even in summer. “I am awake,” says Barnaby. Very, very, very awake.',
  'Now, here is the thing about Barnaby. He falls asleep everywhere: in the bath, on the swing, in the middle of his soup, halfway down the slide. Once, he fell asleep in the middle of his own birthday song, right before the cake. “Bears are good at sleeping,” he says. “Some of us sleep all winter.”',
  'But tonight is First Snow Night. Every year, the very first snowflake of winter falls at midnight over Lantern Meadow, and every single year, Barnaby misses it. “Not this year,” he says firmly, and he sits down on a soft, comfy hill to wait.',
  'It is a very comfy hill. “Barnaby?” Zzz. Oh dear. This story is not going the way it should. It needs help. That’s where {name} comes in, with Lumi, Luna and Cheddar. “Don’t worry, Barnaby. We’ll keep you awake. We promise!”',
  'Barnaby joins in. For a little while, it really works! His eyes are wide open and his nightcap is bouncing up and down. Then he says, “I’ll just rest my eyes for one tiny, teeny second.” Zzz.',
  'Plan Two. Cheddar the mouse waves a piece of cheese under Barnaby’s nose, because nobody can sleep through cheese. Barnaby sniffs, smiles a big sleepy smile, and eats it. Still asleep. “That was my very last piece,” whispers Cheddar sadly.',
  'Plan Three. Luna the wolf pup howls her loudest, longest howl. Barnaby does not wake up. But the owls do, and they hoot back. Then the frogs start croaking, and the crickets start chirping. Now the whole meadow is wide awake, except Barnaby.',
  'Plan Four. Lumi’s tail glows as bright as a lantern, right next to Barnaby’s sleepy face. Barnaby rolls over and hugs the warm, glowing tail like his favorite blanket. “Help,” says Lumi, a little bit squashed and muffled.',
  'I’m so sorry. This was supposed to be a story about a bear who stayed awake, and it is not going well at all. Let’s try one more time. BARNABY! “Mmf. Is it snowing yet?” “Not yet.” “Mm. Wake me when it is.” Zzz.',
  'By now, it is very, very late. All that singing and howling and glowing has made everyone tired. Cheddar yawns. Luna yawns. Lumi yawns. {name} yawns the biggest yawn of all, and everyone cuddles up against Barnaby’s warm, fuzzy tummy, just for a moment.',
  'Then, just before midnight, Barnaby opens his eyes. He is not sleepy at all. He has just had the longest, best nap of his whole entire life. He looks around. Everyone else is fast asleep, snoring little snores against his tummy.',
  'Midnight. The meadow is perfectly still and quiet. Then one single snowflake drifts down from the dark sky, turning and sparkling like a tiny star. Barnaby holds his breath. It lands, very softly, right on the tip of his nose.',
  'More snowflakes come, soft as feathers, until the meadow glows. Barnaby stays awake all night long, brushing snow off sleeping noses, tucking Cheddar’s tail in, and humming a quiet bear song so nobody wakes up.',
  'In the morning, the whole meadow is white and sparkly. “Oh no, we missed it!” says Luna. “I didn’t,” says Barnaby, and he tells them everything about the first snowflake: how it turned, how it landed. “Did it taste like cheese?” asks Cheddar.',
  '“But how did you stay awake, when we couldn’t?” asks Lumi. Barnaby smiles his slow, sleepy smile. “I slept first.” Everybody laughs and laughs. Maybe being a sleepy bear is not so bad after all. Sometimes a nap is a very good plan.',
  'So that was the story of the night Barnaby stayed awake. Well, for the important part, anyway, which is the part that counts. Barnaby? Barnaby? Zzz. Goodnight, Barnaby. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is the story of the night Barnaby the bear stayed awake. Barnaby is big and brown and fuzzy, with a striped nightcap that he never takes off, not even in summer, not even at the beach. “I am awake,” says Barnaby. Very, very, very awake. Wide awake.',
  'Now, here is the thing about Barnaby. He falls asleep everywhere: in the bath, on the swing, in the middle of his soup, halfway down the slide, once even standing up in a line. And once, he fell asleep in the middle of his own birthday song, right before the cake. “Bears are very good at sleeping,” he says proudly. “Some of us sleep all winter long.”',
  'But tonight is First Snow Night. Every year, the very first snowflake of winter falls at midnight over Lantern Meadow, and every single year, Barnaby sleeps right through it. “Not this year,” he says firmly, and he sits down on a soft, comfy, grassy hill to wait.',
  'It is a very, very comfy hill. “Barnaby?” Zzz. Oh dear. This story is not going the way it is supposed to go. It needs help, and quickly. That’s where {name} comes in, with Lumi, Luna and Cheddar. “Don’t worry, Barnaby. We’ll keep you awake. We promise!”',
  'Barnaby joins in. For a little while, it really, truly works! His eyes are wide open and his striped nightcap is bouncing up and down. Then he says, “I’ll just rest my eyes for one tiny, teeny, little second.” Zzz.',
  'Plan Two. Cheddar the mouse waves a piece of cheese under Barnaby’s nose, because, as everybody knows, nobody can sleep through cheese. Barnaby sniffs, smiles a big sleepy smile, and eats it. Still asleep. “That was my very last piece,” whispers Cheddar sadly.',
  'Plan Three. Luna the wolf pup howls her loudest, longest, most enormous howl. Barnaby does not wake up. But the owls do, and they hoot back crossly. Then the frogs start croaking, and the crickets start chirping. Now the whole meadow is wide awake, except Barnaby.',
  'Plan Four. Lumi’s tail glows as bright as a lantern, right next to Barnaby’s sleepy face, brighter and brighter. Barnaby rolls over and hugs the warm, glowing tail like his favorite blanket. “Help,” says Lumi, a little bit squashed and quite muffled.',
  'I’m so sorry. This was supposed to be an exciting story about a bear who stayed awake, and it is not going well at all. Let’s try one more time, all together. BARNABY! “Mmf. Is it snowing yet?” “Not yet.” “Mm. Wake me when it is.” Zzz.',
  'By now, it is very, very late. All that singing and howling and glowing has made everyone tired, much more tired than Barnaby. Cheddar yawns. Luna yawns. Lumi yawns. {name} yawns the biggest yawn of all, and everyone cuddles up against Barnaby’s warm, fuzzy tummy, just for a moment.',
  'Then, just before midnight, Barnaby opens his eyes. He is not sleepy at all, not even a tiny bit. He has just had the longest, best nap of his whole entire life. He looks around. Everyone else is fast asleep, snoring little snores against his tummy.',
  'Midnight. The meadow is perfectly still and quiet, as if it is waiting too. Then one single snowflake drifts down from the dark sky, turning and sparkling like a tiny star. Barnaby holds his breath. It lands, very softly, right on the tip of his nose.',
  'More snowflakes come, soft as feathers, until the whole meadow glows. Barnaby stays awake all night long, brushing snow off sleeping noses, tucking Cheddar’s tail in, and humming a quiet, rumbly bear song so that nobody wakes up.',
  'In the morning, the whole meadow is white and sparkly. “Oh no, we missed it!” says Luna. “I didn’t,” says Barnaby, and he tells them everything about the first snowflake: how it turned, how it shone, how it landed on his nose. “Did it taste like cheese?” asks Cheddar hopefully.',
  '“But how did you stay awake, when we couldn’t?” asks Lumi. Barnaby smiles his slow, sleepy smile. “I slept first.” Everybody laughs and laughs until they fall over in the snow. Maybe being a sleepy bear is not so bad after all. Sometimes a nap is a very good plan.',
  'So that was the story of the night Barnaby stayed awake. Well, for the important part, anyway, which is the only part that really counts. Barnaby? Barnaby? Zzz. Goodnight, Barnaby. Goodnight, {name}. Sleep tight. Both of you.',
];

export default {
  id: 'barnaby-is-awake-almost',
  title: 'Barnaby Is Awake (Almost)',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Barnaby the bear falls asleep everywhere, even in his soup. Tonight he wants to stay awake to see the first snowflake, and {name} and the friends try everything to help. Nothing works. Or does it?',
  lesson: 'The thing that makes you different can turn out to be exactly what you need.',
  artStyle:
    'Cozy winter-night picture-book art in soft watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode), with gentle slapstick humor. Barnaby is a big, round, fuzzy brown bear in a long red-and-cream striped nightcap with a pom-pom; asleep, he has a little smile and tiny “Zzz” letters floating up. A grassy hill in Lantern Meadow under a deep blue sky with lanterns in the trees. The narrator’s voice shows as hand-lettered words that sometimes look exasperated. Friends: Lumi (a small fox with a glowing tail), Luna (a grey wolf pup), Cheddar (a tiny mouse with a cheese crumb). Snowflakes drawn large and sparkly.',
  scenes: [
    'Barnaby in his striped nightcap, eyes very wide, saying “I am awake.”',
    'A funny row of little pictures: Barnaby asleep in the bath, on a swing, in soup, at his birthday party.',
    'Barnaby sitting down on a soft hill under the winter stars to wait for snow.',
    'Barnaby asleep on the hill; the child arriving with Lumi, Luna and Cheddar.',
    'Barnaby wide awake and bouncing, then eyes closing mid-bounce.',
    'Cheddar waving cheese under the sleeping bear’s nose; Barnaby munching in his sleep.',
    'Luna howling; owls, frogs and crickets all waking up around the snoring bear.',
    'Barnaby hugging Lumi’s glowing tail like a blanket, Lumi squashed.',
    'Big hand-lettered “BARNABY!” and one sleepy eye opening.',
    'Everyone yawning and curling up against Barnaby’s tummy.',
    'Barnaby wide awake under the stars while all the friends sleep on him.',
    'One huge sparkly snowflake landing on the tip of Barnaby’s nose.',
    'Snow falling; Barnaby gently tucking Cheddar’s tail in.',
    'A white morning meadow; Barnaby telling the story, Cheddar asking about cheese.',
    'Everyone laughing in the snow around Barnaby.',
    'Barnaby asleep again in the morning sun, a little snow on his nightcap.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} keep Barnaby awake first: a bouncy song, or a hopping game?',
      options: [
        {
          icon: '🎵',
          label: 'A bouncy song',
          line: '{name} starts a loud, bouncy song, and everyone sings along.',
        },
        {
          icon: '🐰',
          label: 'A hopping game',
          line: '{name} starts a hopping game, and everyone hops in a circle.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'The first snowflake! Should Barnaby wake {name} and the friends to see it, or let them sleep?',
      options: [
        {
          icon: '🤫',
          label: 'Wake them, gently',
          line: '“Psst… snow,” whispers Barnaby. {name} opens one eye, smiles, and falls back asleep.',
        },
        {
          icon: '💤',
          label: 'Let them sleep',
          line: 'Barnaby lets them sleep, and wraps his big paws around them to keep them warm.',
        },
      ],
    },
  ],
} satisfies StarterStory;
