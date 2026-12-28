import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}. Look!',
  'One star. Two stars.',
  'Follow that star!',
  'A cave. Brrr.',
  'ROAR! Oh, woe!',
  'Look at the paw.',
  'A thorn. Ouch.',
  'Gently… out!',
  'One, two, three, waltz.',
  'Back home. Bye-bye!',
  'A net. Uh-oh.',
  'Grrr! Curl up.',
  'Count, Tibbald.',
  'Orlo knows!',
  'Waltz! Open the gate.',
  'Home, all three.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Listen, {name}. This is Tibbald. He’s a little hedgehog who works at a circus. He lights the lamps there at night.',
  'Tibbald is shy. But he loves to count the stars out loud. He gives them all a name. “One, Shortbreadle. Two, Auntie Fluffmilla!”',
  'One night he walks after a star, to see where it goes. You go with him. You walk so far that you can’t see the circus!',
  'The wind is so cold. You see a cave in a big rock. You go in, to get warm.',
  'ROAR! There’s a huge lion in the cave! But he’s crying. “Oh, it hurts! It hurts!” he says.',
  'Tibbald wants to run away. But you see something. The lion is holding up one paw. It must be sore!',
  'His name is Orlo. He loves to waltz. That’s a kind of dance. He danced on a cactus, and now there’s a thorn in his paw!',
  'Tibbald is a hedgehog, so he knows about prickles! He pulls on the thorn, very gently… and it’s out!',
  'Now Orlo is so happy. He shows you both how to waltz! You dance under the two moons. One, two, three!',
  'In the morning, Tibbald has to go back to work. “Goodbye, Orlo!” Now they’re friends.',
  'Many days go by. Then the circus gets a lion for the show. They caught him in a net! Oh no. It’s Orlo!',
  'They put Tibbald in with him. Orlo is so mad that he roars at everyone! Tibbald is scared. He curls up in a ball.',
  '“Count the stars, Tibbald,” you whisper. So he does. “One, Shortbreadle. Two, Auntie Fluffmilla…”',
  'Orlo stops. He knows that voice! It’s his friend! He lies down, and he holds out the paw that Tibbald fixed.',
  'Then they waltz. Everyone is so quiet. Even the boss of the circus cries a little. She opens the gate. “You’re free,” she says.',
  'You all walk home on the soft sand. Orlo puts a flower behind your ear.',
  'Orlo curls up around you. He’s so warm. Tibbald counts the stars, and he names one after you, {name}. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Listen, {name}. Far away, under two moons, a little hedgehog lights the lamps of the Great Lantern Circus. His name is Tibbald.',
  'Tibbald is shy, but he counts the stars out loud and names every one. “One, Shortbreadle. Two, Auntie Fluffmilla. Three, Mr Puddle.”',
  'One night he follows a slow, wandering star out across the sand. You hold his paw. The circus gets smaller and smaller.',
  'The wind blows cold and the lamps are far away. You find a cave in a rock shaped like a sleeping cat.',
  'ROAR! Inside is a huge lion with flowers in his mane. “Oh, woe!” he sobs. “Oh, the terrible, terrible pain!”',
  'Tibbald’s prickles stand up. He wants to run. But you notice the lion is holding up one paw, like a question.',
  'A cactus thorn is stuck in it. “I am Orlo,” sniffs the lion. “I waltz every night with my eyes shut. Last night I waltzed onto a cactus.”',
  'Tibbald knows all about prickles. You hold the lantern still. “Breathe in,” says Tibbald. Gently, gently… out comes the thorn!',
  'Orlo is so happy, he teaches you both to waltz under the two moons. Tibbald counts the stars to keep time: one, two, three.',
  'In the morning the circus finds Tibbald. “Lamps unlit!” booms Madame Brassbuckle. Tibbald waves goodbye to his big friend.',
  'Weeks later there is a new act: a lion, caught in a sticky net while he waltzed with his eyes shut. It is Orlo!',
  '“Tibbald, go in the ring with him,” booms Madame Brassbuckle. Orlo paces and roars, cross and sandy. Tibbald curls into a ball.',
  'You lean in close. “Count the stars, Tibbald.” In a tiny voice he begins. “One, Shortbreadle. Two, Auntie Fluffmilla…”',
  'Orlo stops. His ears go up. He knows that voice! He lies down gently and holds out the paw Tibbald made better.',
  'Then they waltz. The crowd goes quiet. Madame Brassbuckle wipes a tear. “Kindness like that remembers,” she says, and opens the gate.',
  'You walk home across the cool sand, all three of you. Orlo tucks a flower behind your ear, very carefully.',
  'Orlo curls round you like a warm golden hill. Tibbald counts slower and slower, and names a new star for you, {name}. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Listen, {name}. Far away, where the sand sings and two moons rise, a little hedgehog lights the lamps of the Great Lantern Circus. His name is Tibbald Pricklemoss, and you are right beside him.',
  'Tibbald is as shy as a snail, but he has one brave habit. He counts the stars out loud and names every one. “One, Shortbreadle. Two, Auntie Fluffmilla. Three, Mr Puddle.”',
  'One night he follows a slow, wandering star he calls Moseybell, out past the caravans. You hold his paw. Behind you, the circus lamps get smaller and smaller, then they are gone.',
  'The wind turns cold, and you are a long way from anywhere. So you shelter in a cave, inside a big rock shaped exactly like a sleeping cat.',
  'ROAR! In the dark sits a huge lion with desert flowers tucked into his golden mane. “Oh, woe!” he sobs. “Oh, the agony! Oh, the dreadful, dreadful pain!”',
  'Tibbald’s prickles shoot straight up. Every bit of him wants to run. But you notice something small. The lion is holding up one paw, like a question.',
  'A cactus thorn is stuck in it. “I am Orlo Goldenhush,” sniffs the lion. “I waltz every night with my eyes shut, because it is lovelier. Last night I waltzed onto a cactus.”',
  'Now, Tibbald knows all about prickles. You hold the lantern very still. “Breathe in,” says Tibbald kindly. Gently, gently, gently… out comes the thorn! “I am CURED!” roars Orlo.',
  'Orlo is so happy, he teaches you both to waltz under the two moons. Tibbald counts the stars to keep time. “One, two, three. I will never forget that little voice,” says Orlo.',
  'In the morning, the circus finds Tibbald. “Lost! Lamps unlit!” booms Madame Brassbuckle, a walrus with a voice like a brass trumpet. Tibbald waves goodbye to his big golden friend.',
  'Weeks later, a poster goes up: THE FIERCEST LION IN THE DUNES! He was caught in a sticky net while he waltzed with his eyes shut. Of course he was. It is Orlo.',
  '“Tibbald, you will stand in the ring with him,” booms Madame Brassbuckle. “The crowd wants a roar!” Orlo paces, cross and sandy, and roars at everyone. Tibbald curls into a tight, prickly ball.',
  'You lean in close to the ball. “Count the stars, Tibbald,” you whisper. Slowly, a nose comes out. In a tiny voice he begins. “One, Shortbreadle. Two, Auntie Fluffmilla. Three…”',
  'Orlo stops. His ears go up. He knows that voice! He pads over, lies down like a big soft rug, and holds out the very paw Tibbald made better. “You helped me once. I remember,” he says.',
  'Then the lion and the hedgehog waltz, one, two, three, round the ring. The crowd goes hush. Madame Brassbuckle wipes her whiskers. “Kindness like that deserves a door,” she says, and opens the gate.',
  'So you walk home across the cool, singing sand, all three of you. At the cat-shaped rock, Tibbald lights one small lantern. Orlo tucks a flower behind your ear, very, very carefully.',
  'Orlo curls round you like a warm golden hill. Tibbald counts slower, and slower, and names one last star just for you, {name}: the kindest, bravest small one. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Listen, {name}. Far away, where the sand sings softly and two moons rise together, a little hedgehog lights the lamps of the Great Lantern Circus. His name is Tibbald Pricklemoss, and you are right there beside him.',
  'Tibbald is as shy as a snail, but he has one brave habit. He counts the stars out loud and gives every single one a name. “One, Shortbreadle. Two, Auntie Fluffmilla. Three, Mr Puddle.”',
  'One night he follows a slow, wandering star he calls Moseybell, out past the striped caravans. You hold his paw. Behind you, the circus lamps get smaller, and smaller, and then they are gone.',
  'The wind turns cold, and you are a long way from anywhere at all. So you shelter in a cave, tucked inside a big rock shaped exactly like a sleeping cat, ears and all.',
  'ROAR! In the dark sits an enormous lion with little desert flowers tucked into his golden mane. “Oh, woe!” he sobs, very grandly. “Oh, the agony! Oh, the dreadful, dreadful, DREADFUL pain!”',
  'Tibbald’s prickles shoot straight up, every one. All of him wants to run. But you notice something small, the way the smallest ones often do. The lion is holding up one paw, like a question.',
  'A cactus thorn is stuck right in it. “I am Orlo Goldenhush,” sniffs the lion. “I waltz every night by moonlight with my eyes shut, because it is lovelier that way. Last night I waltzed onto a cactus.”',
  'Now, Tibbald knows everything about prickles. You hold the lantern very, very still. “Breathe in,” says Tibbald kindly. Gently, gently, gently… out slides the thorn! “I am CURED!” roars Orlo. “I am born again!”',
  'Orlo is so happy that he teaches you both to waltz under the two moons. Tibbald counts the stars to keep time, one, two, three. “I shall never forget that small voice,” says Orlo, “as long as I live.”',
  'In the morning, the circus finds Tibbald. “Lost! Lamps unlit!” booms Madame Brassbuckle, a walrus ringmaster with a voice like a brass trumpet. Tibbald waves goodbye to his big golden friend, and you wave too.',
  'Weeks later, a poster goes up: THE FIERCEST LION IN THE DUNES! He was caught in a sticky net while he waltzed with his eyes shut. Of course he was. It is Orlo, and he is not happy.',
  '“Tibbald, you will stand in the ring with him,” booms Madame Brassbuckle. “The crowd wants a ROAR!” Orlo paces, cross and sandy, no flowers left, and roars at everyone. Tibbald curls into a tight, trembling ball.',
  'You lean in close to the prickly ball. “Count the stars, Tibbald,” you whisper. “Just like always.” Slowly, a small nose peeps out. In a tiny voice he begins. “One, Shortbreadle. Two, Auntie Fluffmilla. Three…”',
  'Orlo stops in the middle of a roar. His ears go up. He knows that voice! He pads over, lies down like a great soft rug, and holds out the very paw Tibbald mended. “You helped me once,” he says. “I remember.”',
  'Then the lion and the hedgehog waltz, one, two, three, all the way round the ring. The whole crowd goes hush. Madame Brassbuckle wipes her whiskers. “Kindness like that deserves an open door,” she says, and opens the gate.',
  'So you walk home together across the cool, singing sand, all three of you, under the two moons. At the cat-shaped rock, Tibbald lights one small lantern. Orlo tucks a flower behind your ear, very, very carefully.',
  'Orlo curls round you both like a warm golden hill and rumbles softly. Tibbald counts slower, and slower, and slower, and names one last star just for you, {name}: the kindest, bravest small one of all. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Listen, {name}. Far, far away, where the sand sings softly in the wind and two round moons rise together, a little hedgehog lights the lamps of the Great Lantern Circus. His name is Tibbald Pricklemoss, and you are right there beside him, holding the ladder.',
  'Tibbald is as shy as a snail in its shell, but he has one brave, beautiful habit. He counts the stars out loud and gives every single one a name. “One, Shortbreadle. Two, Auntie Fluffmilla. Three, Mr Puddle. Four, Very Small Smidgen.”',
  'One night he follows a slow, wandering star he calls Moseybell, out past the striped caravans and over the first dune. You hold his paw. Behind you, the circus lamps grow smaller, and smaller, until they are gone like blown-out candles.',
  'The wind turns cold, and you are a long, long way from anywhere at all. So you shelter in a cave, tucked inside a huge rock shaped exactly like a sleeping cat, with two pointy ears against the sky.',
  'ROAR! In the shadows sits an enormous lion with little pink desert flowers tucked all through his golden mane. “Oh, woe!” he sobs, very grandly, to nobody. “Oh, the agony! Oh, the dreadful, DREADFUL pain! Will no one weep for Orlo?”',
  'Tibbald’s prickles shoot straight up, every last one. All of him wants to run back into the night. But you notice something small, the way the smallest ones so often do. The lion is holding up one paw, like a question nobody has answered.',
  'A cactus thorn is stuck right in the middle of it. “I am Orlo Goldenhush,” sniffs the lion. “I waltz every night by moonlight with my eyes shut, because it is so much lovelier that way. Last night I waltzed straight onto a cactus.”',
  'Now, Tibbald knows everything there is to know about prickles. You hold the lantern very, very still. “Breathe in,” says Tibbald kindly. Gently, gently, gently… out slides the thorn! “I am CURED!” roars Orlo, flinging his paws wide. “I am born again!”',
  'Orlo is so happy that he teaches you both to waltz under the two moons, round and round the cat-shaped rock. Tibbald counts the stars to keep time, one, two, three. “I shall never forget that small voice,” says Orlo, “not as long as I live.”',
  'In the morning, the circus finds Tibbald. “Lost! Lamps unlit! Disgraceful!” booms Madame Brassbuckle, a walrus ringmaster with a voice like a brass trumpet and a coat with forty buttons. Tibbald waves goodbye to his big golden friend, and you wave too.',
  'Weeks later, a poster goes up on every caravan: THE FIERCEST LION IN THE DUNES! He was caught in a sticky net while he waltzed with his eyes shut. Of course he was. It is Orlo, and he is not at all happy about it.',
  '“Tibbald, you will stand in the ring with him tonight,” booms Madame Brassbuckle. “The crowd wants a ROAR!” Orlo paces, cross and sandy, with no flowers left in his mane, and roars at everyone. Tibbald curls into a tight, trembling ball.',
  'You lean in close to the prickly ball, in front of the whole hushed crowd. “Count the stars, Tibbald,” you whisper. “Just like always.” Slowly, a small black nose peeps out. In a tiny voice he begins. “One, Shortbreadle. Two, Auntie Fluffmilla. Three…”',
  'Orlo stops right in the middle of a roar. His ears go up. He knows that voice! He pads across the ring, lies down like a great soft rug, and holds out the very paw Tibbald mended. “You helped me once, little friend,” he says. “I remember.”',
  'Then the lion and the hedgehog waltz, one, two, three, all the way round the ring, and Orlo keeps his eyes wide open. The crowd goes hush. Madame Brassbuckle wipes her whiskers. “Kindness like that deserves an open door,” she says, and opens the gate.',
  'So you walk home together across the cool, singing sand, all three of you, under the two moons. At the cat-shaped rock, Tibbald lights one small lantern. Orlo finds a pink flower and tucks it behind your ear, very, very carefully.',
  'Orlo curls round you both like a warm golden hill and rumbles a soft, purring rumble. Tibbald counts slower, and slower, and slower, and names one last star just for you, {name}: the kindest, bravest small one in all the dunes. Goodnight.',
];

export default {
  id: 'tibbald-pricklemoss-and-the-waltzing-lion',
  title: 'Tibbald Pricklemoss and the Lion Who Waltzes With His Eyes Shut',
  mood: 'bedtime',
  genre: 'fablesKindness',
  voice: 'tender-lyrical',
  touches: ['kind-heroes', 'you-can-be', 'grumpy-heart'],
  source: { tale: 'Androcles and the Lion', origin: 'Aulus Gellius, Aesopic tradition' },
  blurb:
    'A shy hedgehog lamplighter who names every star, a very dramatic lion who waltzes with his eyes shut, and one cactus that should not have been there. {name} notices the paw, and much later, remembers the voice.',
  lesson: 'A kindness you give is never lost: a true friend remembers it.',
  artStyle:
    'Soft, glowing gouache and chalk pastel on warm paper, a night-desert lullaby: deep indigo and violet skies, dunes in apricot and rose, two moons (one peach, one silver) always together, and stars with tiny handwritten name tags drifting beside them (Shortbreadle, Auntie Fluffmilla, Mr Puddle, Very Small Smidgen). Lantern light is a warm honey glow on every face. Tibbald Pricklemoss is a small round hedgehog with rust-brown prickles, a cream face, a patched sky-blue waistcoat and a little brass lantern on a strap across his back; he carries a tiny folding ladder. Orlo Goldenhush is an enormous, soft-faced lion with a huge golden mane tucked full of small pink desert flowers, big expressive eyebrows and a theatrical way of flinging his paws; when he waltzes his eyes are closed and his expression blissful. Madame Brassbuckle is a large walrus ringmaster in a scarlet coat with forty brass buttons, holding a brass speaking trumpet, with droopy whiskers. The Great Lantern Circus is a ring of striped caravans hung with paper lanterns. The cave is inside a big rock shaped like a sleeping cat with two pointy ears. The child appears in every scene, small and brave, holding the lantern or the ladder.',
  scenes: [
    'Night dunes under two moons; Tibbald on his tiny ladder lighting a paper lantern at the circus caravans, the child holding the ladder steady.',
    'Tibbald pointing up at stars wearing little name tags (Shortbreadle, Auntie Fluffmilla, Mr Puddle), mouth open mid-count; the child looking up beside him.',
    'Tibbald and the child walking hand in paw over a dune after one slow drifting star labeled Moseybell; the circus lamps tiny behind them.',
    'A huge rock shaped like a sleeping cat with pointy ears; the child and Tibbald slipping into the cave mouth out of the wind.',
    'Inside the cave: an enormous lion with pink flowers in his mane, paw to forehead, sobbing grandly; Tibbald’s prickles standing straight up.',
    'Close on the lion holding up one big paw like a question; the child pointing at it, Tibbald peeking from behind the child.',
    'A cactus thorn in the paw pad; inset of Orlo waltzing alone by moonlight with eyes shut, about to step on a cactus.',
    'The child holding the lantern very still; Tibbald carefully drawing out the thorn; Orlo with eyes squeezed shut, then flinging his paws wide.',
    'Orlo, Tibbald and the child waltzing round the cat-shaped rock under two moons; little numbers 1, 2, 3 floating among the stars.',
    'Morning: circus helpers and Madame Brassbuckle the walrus booming through her brass trumpet; Tibbald waving back toward the cat-shaped rock.',
    'A circus poster on a caravan: THE FIERCEST LION IN THE DUNES; a small inset of Orlo waltzing eyes-shut into a sticky net.',
    'The circus ring by lantern light: Orlo pacing and roaring, mane sandy and flowerless; Tibbald curled into a tight ball; the crowd hushed.',
    'The child leaning close to the prickly ball; a small black nose peeping out; star name tags floating up from Tibbald’s whisper.',
    'Orlo frozen mid-roar, ears up, then lying down like a rug and offering his healed paw to Tibbald.',
    'Lion and hedgehog waltzing round the ring, Orlo’s eyes wide open; Madame Brassbuckle dabbing her whiskers and swinging open the gate.',
    'Walking home over silver dunes, all three; Tibbald lighting one lantern at the cat-shaped rock; Orlo tucking a pink flower behind the child’s ear.',
    'Orlo curled like a warm golden hill around the child and Tibbald; Tibbald pointing up at one new star with a fresh name tag; everyone’s eyes closing.',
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
      ask: 'The cave is very dark. What should {name} do: hold up the lantern, or call “Hello?” softly?',
      options: [
        {
          icon: '🏮',
          label: 'Hold up the lantern',
          line: '{name} holds up the lantern, and the dark moves back a little.',
        },
        {
          icon: '👋',
          label: 'Call “Hello?”',
          line: '“Hello?” {name} calls softly into the dark.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Tibbald is curled up tight. What should {name} do: sit close beside him, or whisper his name?',
      options: [
        {
          icon: '🦔',
          label: 'Sit close',
          line: '{name} sits down close to the prickly ball.',
        },
        {
          icon: '🤫',
          label: 'Whisper his name',
          line: '“Tibbald,” {name} whispers. “I’m here.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
