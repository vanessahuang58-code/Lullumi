import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Dudley. Hee-haw!',
  'My bow? Hmph.',
  'Melons! Lantern, {name}!',
  'Long, long lane.',
  'Shortcut! My way!',
  'Pull! Pull! Heave!',
  'Fine. Off I go!',
  'Prickle! Splash! Hoo?',
  'Lost. Hmph.',
  'A goat!',
  'You back up! No!',
  'Creak… wobble…',
  'SPLOOSH!',
  'After you. No, you!',
  'Out! Drip, drip.',
  'Slow lane home.',
  'Warm hay. Night, {name}.',
  'Long way. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Dudley. I’m a donkey. My nose always tells me which way to go! (Look, it’s pointing at a tree.)',
  'I have a bow on my tail. I did NOT pick it! Granny put it there, so that she can always find me.',
  'Tonight we’re walking home from the market. I carry the melons. Granny is a badger, and she knits as she walks. {name} holds the light.',
  'We go home on the Long Lane. It’s so long! Granny can knit a whole lot of scarf on the way.',
  '“I know a shorter way!” I say. “We can go over Skinny Bridge!” “That bridge is too thin,” says Granny.',
  'I want to go my way. Granny pulls my tail to stop me. I pull the other way. Heave! Ho!',
  'Granny lets go. “Fine, go your way,” she says. “You may be sorry.” She and {name} take the Long Lane. I go by myself.',
  'My way has thorns. They pull off my bow! My way has mud. Splash! It goes up my nose!',
  'Which way now? My nose points at a tree. Then it points at a rock. Hmph! I think I’m lost.',
  'At last, here’s Skinny Bridge! But there’s a goat on the other side. Her name is Griselda. She wants to go over it too.',
  '“Go back!” I say. “YOU go back!” she says. “I was here first!” We both walk onto the bridge.',
  'Now we’re nose to nose in the middle. The bridge is too thin for us both! We won’t move. Creak… wobble…',
  'SPLOOSH! We both fall in the water. The melons fall in too! Here come {name} and Granny. They came by the Long Lane, and they got here first!',
  'They get the melons out. Now we have to climb out. “You go first,” says Griselda. “No, YOU go first!” Now we’re too polite!',
  '“One, two, three!” says {name}. We climb out together. We’re both so wet. “My way was not a good way,” I say.',
  'We all walk home on the Long Lane. We go nice and slow. Granny puts her long scarf around me, to keep me warm.',
  'Now I’m in my bed. It’s made of warm hay. Granny puts a new bow on my tail. Goodnight, Granny. Goodnight, {name}.',
  'Tomorrow, we’ll take the Long Lane. It was my idea! (No, it wasn’t.) Goodnight, nose.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Dudley Plonkhoof, a donkey. My nose is a compass. It always knows the way. (It is pointing at a tree.)',
  'One ear up, one ear down, and a tail bow I did NOT choose. Granny Hobnail says it helps her find me.',
  'We carry moon-melons home from the Starlight Market. Granny, a round little badger, knits as she walks. {name} holds the lantern.',
  'Home is along the Long Lane, round by the old mill. It is very long. Granny knits a stripe on every bend.',
  '“I know a shortcut,” I say. “Through Nettle Wood and over Skinny Bridge!” Granny says that bridge is thin as a breadstick.',
  'I turn anyway. Granny grabs my tail. She pulls one way. I pull the other. Heave! Ho! Nobody wins.',
  '“Have it your way, Dudley,” says Granny, letting go. “It may cost you.” Granny and {name} take the Long Lane. Off I trot.',
  'My shortcut has brambles. They take my bow. It has a puddle. Splash, up my nose! An owl asks, “Who?” “Me, obviously.”',
  'My compass nose points at a tree. Then a rock. Then a tree. A melon rolls away. This shortcut is not dazzling.',
  'At last, Skinny Bridge over Gurgle Brook. At the other end stands Griselda Bonkhorn, a goat with a knotted beard. Also taking a shortcut.',
  '“Back up,” I say. “YOU back up,” says Griselda. “I was here first.” “I was here firster.” We both step on.',
  'Clip, clop. We meet in the middle, nose to nose. Neither of us moves an inch. Creeeak. Wobble, wobble…',
  'SPLOOSH! We are both in chilly Gurgle Brook. The melons bob away. And on the stone bridge beside us stand Granny and {name}.',
  'The Long Lane got there first. {name} says, “One of you climb out first.” “After you.” “No, after YOU.” Now we are too polite.',
  '“One, two, three!” counts {name}. We climb out together, dripping. “My shortcut cost me a bow and a bath,” I say. “Mine too,” says Griselda.',
  'We all walk home along the Long Lane, slowly. Granny’s scarf is finished. It is long enough to wrap a whole donkey. Twice.',
  'My stable. Warm hay. Dry hooves. Safe melons. Granny ties a new bow on my tail. I do not mind. Much. Goodnight, {name}.',
  'Tomorrow we take the Long Lane. My idea, obviously. My ears droop. My compass nose is sleepy. Goodnight, nose. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Dudley Plonkhoof, a donkey with the finest nose in the valley. My nose is a compass. It always knows the way home. (It is pointing at a tree.)',
  'I have one ear up, one ear down, and a pink bow on my tail that I did NOT choose. Granny Hobnail says it helps her find me in the dark.',
  'Tonight we carry moon-melons home from the Starlight Market. Granny Hobnail is a round little badger who knits as she walks, click, click. {name} holds the lantern high.',
  'Home is round by the old mill, along the Long Lane. The Long Lane is long. It has eleven bends, and Granny knits a stripe of scarf on every one.',
  '“I know a shortcut,” I say. “Dudley’s Dazzling Shortcut, through Nettle Wood and over Skinny Bridge!” Granny says, “That bridge is as thin as a breadstick.”',
  'I turn down the shortcut anyway. Granny grabs my tail. She pulls one way. I pull the other way. Heave! Ho! My bow wobbles. The melons wobble. Nobody wins.',
  'Then Granny lets go. “Have it your own way, Dudley. But your way may cost you.” Granny and {name} take the Long Lane. I trot off, nose in the air.',
  'My Dazzling Shortcut has brambles. They take my bow. It has a puddle. It splashes up my nose. An owl asks, “Who? Who?” “Me,” I tell her. “Obviously.”',
  'My compass nose points at a tree. Then a rock. Then a tree that might be the first tree. A melon rolls away into the dark. This shortcut is not very dazzling.',
  'At last, Skinny Bridge, over Gurgle Brook. At the other end stands a goat with her beard tied in a knot. This is Griselda Bonkhorn. She is also taking a shortcut.',
  '“Back up, please,” I say. “YOU back up,” says Griselda. “I was here first.” “I was here firster,” I say. We both step onto the bridge at once.',
  'Clip. Clop. Clip. Clop. We meet in the middle, nose to nose. Neither of us moves one inch. The bridge goes creeeeak. Then it goes wobble, wobble…',
  'SPLOOSH! We are both knee-deep in chilly Gurgle Brook. The melons bob away like little moons. And on the big stone bridge beside us stand Granny and {name}.',
  'The Long Lane got there first. {name} says, “One of you climb out first.” “After you,” I say. “No, after YOU,” says Griselda. Now we are stubborn about being polite.',
  'So {name} counts, “One, two, three!” and we climb out side by side, dripping. “My shortcut cost me a bow, a bath and a cold tummy,” I admit. “Mine too,” says Griselda.',
  'We all walk home along the Long Lane, slowly, under the stars. Griselda waves from her gate. Granny’s scarf is finished. It wraps around a whole donkey. Twice.',
  'My stable. Warm hay. Dry hooves. Safe melons. Granny ties a new bow on my tail, and I do not mind. Much. {name} hangs up the lantern. Goodnight, {name}.',
  'Tomorrow we will take the Long Lane. My idea, obviously. My up ear droops down to meet my down ear. My compass nose is sleepy. Goodnight, nose. Goodnight, everyone.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Dudley Plonkhoof, a donkey with the finest nose in the whole valley. My nose is a compass. It always knows the way home, even in the dark. (Right now it is pointing at a tree.)',
  'I have one ear up, one ear down, and a pink bow on my tail that I did NOT choose. Granny Hobnail says it helps her find me. I say it is a bit much.',
  'Tonight we carry moon-melons home from the Starlight Market, four in each basket. Granny Hobnail is a round little badger who knits as she walks, click, click, click. {name} holds the lantern high.',
  'Home is round by the old mill, along the Long Lane. The Long Lane is long. It has eleven bends, and Granny knits a stripe of scarf on every one. I have counted.',
  '“I know a shortcut,” I say. “Dudley’s Dazzling Shortcut, through Nettle Wood and over Skinny Bridge!” Granny shakes her head. “That path is muddy, and that bridge is as thin as a breadstick.”',
  'I turn down the shortcut anyway. Granny grabs my tail. She pulls one way. I pull the other way. Heave! Ho! My bow wobbles. The melons wobble. Granny’s knitting wobbles. Nobody wins.',
  'Then Granny lets go. “Have it your own way, Dudley. But your way may cost you more than you think.” Granny and {name} take the Long Lane. I trot off down my shortcut, nose high.',
  'My Dazzling Shortcut has brambles. They take my bow. It has a puddle. It splashes right up my nose. An owl asks, “Who? Who?” “Me,” I tell her. “The donkey with the excellent nose.”',
  'My compass nose points at a tree. Then a rock. Then a tree that might be the first tree. A melon rolls away into the dark. I begin to think this shortcut is not very dazzling.',
  'At last, Skinny Bridge, over Gurgle Brook. At the other end stands Griselda Bonkhorn, a goat with her beard tied in a knot and a bell that goes ting. She is also taking a shortcut.',
  '“Back up, please,” I say. “YOU back up,” says Griselda. “I was here first.” “I was here firster,” I say, which is not a word. We both step onto the bridge at once.',
  'Clip. Clop. Clip. Clop. We meet in the very middle, nose to nose, whiskers to beard. Neither of us moves one inch. The bridge goes creeeeak. Then it goes wobble, wobble…',
  'SPLOOSH! We are both knee-deep in chilly Gurgle Brook. The melons bob away like little floating moons. And on the big stone bridge right beside us stand Granny Hobnail and {name}, with the lantern.',
  'The Long Lane got there first. {name} says, “One of you climb out first, then help the other.” “After you,” I say. “No, after YOU,” says Griselda. Now we are stubborn about being polite. Granny sighs.',
  'So {name} counts, “One, two, three!” and we climb out side by side, dripping. “My shortcut cost me a bow, a bath and a cold tummy,” I admit. “Mine too,” says Griselda. “Except the bow.”',
  'We all walk home along the Long Lane, very slowly, under the stars. Griselda waves from her gate. Granny’s scarf is finished at last. It wraps around a whole shivery donkey. Twice.',
  'My stable. Warm hay. Dry hooves. The melons are safe in their baskets. Granny ties a new pink bow on my tail, and I do not mind. Much. {name} hangs up the lantern. Goodnight, {name}.',
  'Tomorrow we will take the Long Lane. My idea, obviously. My up ear slowly droops down to meet my down ear. My compass nose is very sleepy. Goodnight, nose. Goodnight, Long Lane. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Dudley Plonkhoof, a donkey with the finest nose in the whole valley. My nose is a compass. It always knows the way home, even in the dark, even in fog. (Right now it is pointing at a tree.)',
  'I have one ear up, one ear down, and a pink bow on my tail that I did NOT choose. Granny Hobnail says it helps her find me in the dark. I say it makes me look like a birthday present.',
  'Tonight we carry moon-melons home from the Starlight Market, four in each basket, round and pale and heavy. Granny Hobnail is a round little badger who knits as she walks, click, click, click. {name} holds the lantern high.',
  'Home is round by the old mill, along the Long Lane. The Long Lane is long. It has eleven bends, and Granny knits a stripe of scarf on every one. I have counted. It is an unreasonable number of stripes.',
  '“I know a shortcut,” I announce. “Dudley’s Dazzling Shortcut, through Nettle Wood and over Skinny Bridge!” Granny shakes her head. “That path is muddy, and that bridge is as thin as a breadstick. We go the long way.”',
  'I turn down the shortcut anyway. Granny grabs my tail, bow and all. She pulls one way. I pull the other way. Heave! Ho! Heave! My bow wobbles. The melons wobble. Nobody wins, and everybody gets tired.',
  'Then Granny lets go. “Have it your own way, then, Dudley. But your way may cost you more than you think.” Granny and {name} set off along the Long Lane. I trot off down my shortcut, feeling magnificent.',
  'My Dazzling Shortcut has brambles. They take my bow. It has a puddle. It splashes right up my nose. An owl asks, “Who? Who?” “Me,” I tell her. “The donkey with the excellent nose.” She does not look convinced.',
  'My compass nose points at a tree. Then a rock. Then a tree that might be the first tree again. A melon rolls away into the dark without even saying goodbye. I suspect this shortcut is not very dazzling.',
  'At last, Skinny Bridge, over Gurgle Brook. At the other end stands Griselda Bonkhorn, a goat with her beard tied in a knot and a bell that goes ting. She is also taking a shortcut, and she has my exact expression.',
  '“Back up, please,” I say. “YOU back up,” says Griselda. “I was here first.” “I was here firster,” I say, which is not a real word, but it sounded good. We both step onto the bridge at once.',
  'Clip. Clop. Clip. Clop. We meet in the very middle, nose to nose, whiskers to beard. Neither of us moves one inch. The bridge goes creeeeak. Then it goes wobble, wobble, in a way I do not care for at all…',
  'SPLOOSH! We are both knee-deep in chilly Gurgle Brook. The melons bob away like little floating moons. And up on the big stone bridge right beside us stand Granny Hobnail and {name}, holding the lantern and looking down.',
  'The Long Lane got there first. {name} says, “One of you climb out first, then help the other.” “After you,” I say. “No, after YOU,” says Griselda. “I insist.” “I insist harder.” Now we are stubborn about being polite.',
  'So {name} counts, “One, two, three!” and we climb out side by side, dripping. “My shortcut cost me a bow, a bath and a cold tummy,” I admit at last. “Mine too,” says Griselda. “Except the bow. I never had a bow.”',
  'We all walk home along the Long Lane, very slowly, under the stars. Griselda waves from her gate and promises to wait her turn on bridges. Granny’s scarf is finished at last. It wraps around a whole shivery donkey. Twice.',
  'My stable. Warm hay. Dry hooves. The melons are safe in their baskets. Granny ties a new pink bow on my tail, and I find I do not mind. Much. {name} hangs up the lantern and pats my nose. Goodnight, {name}.',
  'Tomorrow we will take the Long Lane. My idea, obviously. My up ear slowly droops down to meet my down ear. My compass nose is very sleepy, and it is pointing at my pillow. Goodnight, nose. Goodnight, Long Lane. Goodnight.',
];

export default {
  id: 'i-am-dudley-plonkhoof-and-i-know-a-shortcut',
  title: 'I Am Dudley Plonkhoof, and I Know a Shortcut',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'slow-down'],
  source: { tale: 'The Ass and His Driver', origin: 'Aesop’s Fables (Townsend no. 279)' },
  blurb:
    'Dudley Plonkhoof the donkey has a nose like a compass (it points at trees) and a shortcut he will not give up, not even when Granny Hobnail pulls his tail. Then he meets a goat on a very skinny bridge who is just as stubborn. SPLOOSH. A soggy, sleepy bedtime walk the long way home, with {name} holding the lantern.',
  lesson:
    'Insisting on your own way can cost you more than it saves. Sometimes the long way is the best way.',
  artStyle:
    'Soft ink-and-wash nightscapes in deep indigo, plum and moss green, with warm amber lantern light pooling around the characters and a big pale moon; textures of wet paper and gentle speckled stars. Dudley Plonkhoof is a long, toast-brown donkey with a cream muzzle, a very large, proud nose, one ear standing straight up and one flopped down, and a pink satin bow on the end of his tail (lost in the brambles on page 8, replaced on page 17); he carries two wicker baskets of round, pale green moon-melons. Granny Hobnail is a small, round badger in a long apron, always knitting a striped scarf that grows longer on every page until it trails far behind her. Griselda Bonkhorn is a white nanny goat with a long beard tied in a neat knot and a small brass bell. Skinny Bridge is a single thin plank over shallow Gurgle Brook, with a big safe stone bridge right beside it. The child carries the lantern.',
  scenes: [
    'Dudley the donkey posing proudly, nose up like a compass needle, pointing straight at a tree.',
    'A close-up of Dudley’s one-up, one-down ears and the pink bow on his tail, with Dudley glaring at the bow.',
    'Night at the Starlight Market: Granny Hobnail knitting, the child holding a lantern, Dudley loaded with baskets of moon-melons.',
    'A winding lane with eleven bends drawn like a ribbon; Granny’s scarf already growing long.',
    'A crooked wooden sign reading “Dudley’s Dazzling Shortcut” pointing into dark Nettle Wood; Granny shaking her head.',
    'A tug of war: Granny pulling Dudley’s tail one way, Dudley pulling the other, melons wobbling, the child holding the lantern.',
    'Granny and the child walking off along the lane; Dudley trotting into the wood, nose high.',
    'Dudley in the woods: the pink bow snagged on a bramble behind him, a puddle splash up his nose, an unimpressed owl.',
    'Dudley’s nose pointing at a tree, then a rock; a melon quietly rolling away into the dark.',
    'Skinny Bridge, a thin plank over Gurgle Brook; Griselda the goat with her knotted beard at the far end, looking just as determined.',
    'Donkey and goat stepping onto the bridge at the same time, glaring.',
    'Nose to nose in the middle of the plank, the plank bending, little “creak” lines.',
    'SPLOOSH: donkey and goat sitting in the knee-deep brook, melons bobbing like moons; Granny and the child looking down from the big stone bridge right next door.',
    'Donkey and goat in the brook bowing politely to each other, neither moving; Granny sighing.',
    'The two climbing out side by side as the child counts, both dripping and sheepish.',
    'Everyone walking home slowly along the lane under the stars; Granny’s finished scarf wrapped twice round Dudley; Griselda waving from her gate.',
    'A cosy stable with warm hay, melon baskets, a lantern on a hook; Granny tying a new bow on Dudley’s tail.',
    'Dudley asleep in the hay, both ears drooping, nose pointing at his pillow; moonlight through the window.',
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
      ask: 'Granny and Dudley are having a tug of war! What should {name} do: hold the lantern high, or cheer for Granny?',
      options: [
        {
          icon: '🏮',
          label: 'Hold the lantern high',
          line: '{name} holds the lantern up high so everyone can see.',
        },
        {
          icon: '📣',
          label: 'Cheer for Granny',
          line: '“Go, Granny!” cheers {name}.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'The melons are floating away! How should {name} catch them: with Granny’s long scarf, or her knitting basket?',
      options: [
        {
          icon: '🧣',
          label: 'The long scarf',
          line: '{name} swishes Granny’s long, long scarf across the water and scoops up every melon.',
        },
        {
          icon: '🧺',
          label: 'The knitting basket',
          line: '{name} dips Granny’s knitting basket into the brook and scoops up every melon.',
        },
      ],
    },
  ],
} satisfies StarterStory;
