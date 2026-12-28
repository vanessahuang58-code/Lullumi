import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clap, clap, {name}!',
  'Yum, yum, YUM!',
  'Time to go? NO!',
  'LOUDER! Tick-tock!',
  'Tiptoe, tiptoe…',
  'FREEZE!',
  'Squelch! Stuck!',
  'Wiggle! Stuck, stuck!',
  'Sing! LOUDER!',
  '“Silly me!”',
  'Mmmf. No song.',
  'Warm tea, {name}!',
  'Splish! POP! Free!',
  'La-la-LAAA!',
  '“Please?”',
  'One, two, THREE!',
  'One more? NO!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Clap, clap! {name} is in a band on the hill. The star is Philomel, a bird who sings. She always wants one more of everything!',
  'She loves the blue berries on the tree. She sings with her mouth full! “Pick a berry, pop a berry, yum, yum, YUM!”',
  'It’s time to play. Trillaby the hedgehog sings, “Philomel, time to go?” Stomp, stomp! “One more berry! No, no, NO!”',
  'This is Mister Gripe. He’s a weasel who wants someone to sing for him. But he yells, “LOUDER! FASTER!” They all flew away.',
  'He wants to catch Philomel! He walks up the hill on his toes. Shh! He paints the branches with sticky stuff.',
  'Everybody FREEZE! Who was that? Now unfreeze! “Philomel, the branches are sticky!” sings the band. But she doesn’t listen. “One more berry!”',
  'She hops down to get the biggest berry of all. It’s on a low branch. Squelch! Now her toes are stuck!',
  'She wiggles and flaps. She can’t get off! Everybody sing, “Pick a berry, pop a berry, stuck, stuck, STUCK!”',
  'Mister Gripe jumps out. “I got you! Now you have to sing for me! Sing! LOUDER!”',
  '“Oh, silly me,” says Philomel. “I could have stopped. But I wanted one more berry, and now I’m stuck.”',
  'She tries to sing for him. Mmmf. It’s a sad little peep. “She can’t sing when she’s stuck and sad,” says {name}.',
  '{name} looks at the sticky stuff. It’s just like syrup! Syrup gets runny when it’s warm. And Trillaby has a pot of warm tea!',
  'So they pour the warm tea on her toes. Splish, splash! Everybody wiggle your toes! Wiggle, wiggle… POP! She’s free!',
  'Philomel flies up to the top of the tree. She’s happy, and she sings so well! “Oh,” says Mister Gripe. “That’s so pretty.”',
  'He cleans all the branches. “I’ll sing for you if you don’t yell,” says Philomel. So he tries a new word. “Please?”',
  'Now she sings for him, and everyone sings too! “Pick a berry, pop a berry, one, two, THREE! That’s enough berries for me!”',
  '“Do you want one more berry?” asks Mister Gripe. Everybody shout, “NO, THANK YOU!” Now take a bow, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Clap, clap! On Hum Hill, {name} and the Hedgerow Band warm up. Their star is Philomel Speckletop, a song thrush who always says, “One more!”',
  'Philomel loves the Midnight Myrtle’s dark blue berries. She sings with her beak full: “Pick a berry, pop a berry, yum, yum, YUM!”',
  'Trillaby the hedgehog drums on his kettle. “Philomel, Philomel, time to go?” Stomp, stomp! “One more berry! No, no, NO!”',
  'Mister Fothergill Gripe, a weasel with a pocket watch, has no singers. They flew away, because he shouts, “LOUDER! FASTER!”',
  'Tiptoe, tiptoe. He paints the low twigs with sticky Stickum. “A bird who won’t stop eating will soon be stuck!”',
  'FREEZE! Everybody freeze! Who is that tiptoeing away? Unfreeze! “Philomel, the twigs are sticky!” sings the band. “One more berry!” says Philomel.',
  'Philomel hops down to the lowest twig, where the fattest berry grows. Gulp! Squelch. Her toes are stuck fast in the Stickum!',
  'She wiggles. She flaps. She wiggles again. Everybody sing: “Pick a berry, pop a berry, stuck, stuck, STUCK!”',
  'Out pops Mister Gripe, checking his watch. “Aha! A star for my Hum-Along Hall! Now SING! LOUDER!” He taps his baton.',
  'Philomel sighs, beak still full. “Oh, silly me. I could have stopped. For a few more berries, I got myself stuck.”',
  'She tries to sing. Mmmf. Just a sad, wobbly peep. Mister Gripe taps his watch. “Sing!” “Stuck birds can’t sing,” says {name}.',
  'Then {name} looks closely at the Stickum. It’s just treacle! And treacle goes runny when it’s warm. Trillaby’s kettle is full of warm tea!',
  'Splish, splash! Warm tea on sticky toes. Everybody wiggle your toes! Wiggle, wiggle… POP! Philomel is free!',
  'Philomel flies to the very top of the Midnight Myrtle and sings, clear as a bell. Mister Gripe sniffs. “Oh. That is lovely.”',
  'He scrubs the twigs clean. Philomel says, “I will sing at your Hall, if you stop shouting.” Mister Gripe tries a brand-new word. “Pl… please?”',
  'At the Hum-Along Hall, everyone sings: “Pick a berry, pop a berry, one, two, THREE! That’s enough berries for me!”',
  'FREEZE! Mister Gripe holds out a bowl. “One more berry?” Everybody shouts, “NO, THANK YOU!” Unfreeze, and take a bow, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Clap, clap! Up on Hum Hill, {name} and the Hedgerow Band are warming up. Their star is Philomel Speckletop, a spotty song thrush with a voice like a silver bell. She always says, “One more!”',
  'Philomel loves the Midnight Myrtle’s dark blue berries. She sings with her beak full: “Pick a berry, pop a berry, yum, yum, YUM!” Clap, clap!',
  'Trillaby Pricklepot the hedgehog drums on his tin kettle. Bong, bong! “Philomel, Philomel, time to go?” Stomp, stomp! Philomel sings back, “One more berry! No, no, NO!”',
  'Down the hill lives Mister Fothergill Gripe, a weasel with a gold pocket watch and a long baton. His singers all flew away, because he always shouts, “LOUDER! FASTER!”',
  'Now Mister Gripe has a sneaky plan. Tiptoe, tiptoe, up Hum Hill. He paints the low twigs with sticky Stickum. “A bird who won’t stop eating,” he whispers, “will soon be stuck!”',
  'FREEZE! Everybody freeze! Who is that tiptoeing away with a paint pot? Unfreeze! “Philomel, the twigs are sticky!” sings the band. “One more berry!” sings Philomel, and doesn’t even look.',
  'Philomel hops down to the lowest twig, where the fattest berry grows. Gulp! And then… squelch. Her toes are stuck fast in the Stickum. She can’t hop up. She can’t hop down.',
  'She wiggles. She flaps. She wiggles again. Not one toe moves. Everybody sing it with her, slowly and sadly: “Pick a berry, pop a berry, stuck, stuck, STUCK!”',
  'Out pops Mister Gripe, checking his watch. Tick-tock. “Aha! A star singer for my Hum-Along Hall at last! Now SING! LOUDER! FASTER!” He taps his baton on the branch.',
  'Philomel sighs, her beak still full of berries. “Oh, silly me. Everybody told me to stop, and I could have stopped. For a few more berries, I got myself stuck.”',
  'She tries to sing for Mister Gripe. Mmmf. Just a sad, wobbly little peep. He taps his watch. “Why won’t you sing?” “Because stuck birds can’t sing,” says {name} quietly.',
  'Then {name} looks closely at the Stickum and sniffs. It is just very thick treacle! And treacle goes runny when it gets warm. Trillaby’s kettle is full of warm tea!',
  'Splish, splash! Warm tea pours over sticky toes. Everybody wiggle your toes with Philomel! Wiggle, wiggle, wiggle… POP! Philomel is free! Shake your feathers! Shake, shake!',
  'Philomel flies to the top of the Midnight Myrtle and eats nothing. She just sings, clear as a bell. Mister Gripe’s whiskers wobble. “Oh,” he sniffs. “That is lovely.”',
  'Mister Gripe scrubs the twigs clean. Philomel says, “I will sing at your Hall, if you stop shouting LOUDER.” Mister Gripe tries a brand-new word. “Pl… pl… please?”',
  'At the Hum-Along Hall, everyone claps and stomps and sings a new chorus: “Pick a berry, pop a berry, one, two, THREE! That’s enough berries for me!” Philomel eats exactly three.',
  'FREEZE! Mister Gripe holds out a bowl of berries. “One more berry, anyone?” Everybody shouts, “NO, THANK YOU!” Unfreeze, and take a great big bow, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Clap, clap! Up on Hum Hill, {name} and the Hedgerow Band are warming up. Their star is Philomel Speckletop, a spotty song thrush with a voice like a silver bell. Her favourite thing to say: “One more!”',
  'Philomel loves the Midnight Myrtle’s berries, dark blue as the night sky. She sings with her beak full: “Pick a berry, pop a berry, yum, yum, YUM! One more berry for my tum!” Clap, clap!',
  'Trillaby Pricklepot the hedgehog drums on his tin kettle, which is always full of warm tea. Bong, bong! “Philomel, Philomel, time to go?” Stomp, stomp! Philomel sings back, “One more berry! No, no, NO!”',
  'Down the hill lives Mister Fothergill Gripe, a weasel with a gold pocket watch and a long conductor’s baton. All the singers at his Hum-Along Hall flew away, because he always shouts, “LOUDER! FASTER! Tick-tock!”',
  'Now Mister Gripe has a sneaky plan. Tiptoe, tiptoe, up Hum Hill. He paints the low twigs of the Midnight Myrtle with sticky Stickum. “A bird who won’t stop eating,” he whispers, “will very soon be stuck!”',
  'FREEZE! Everybody freeze! Who is that tiptoeing away with a paint pot? Unfreeze! “Philomel, the twigs are sticky!” sings the whole band. “One more berry!” sings Philomel, and she doesn’t even look down.',
  'Philomel hops down to the lowest twig, where the fattest, bluest berry grows. Gulp! And then… squelch. Her toes are stuck fast in the Stickum. She can’t hop up. She can’t hop down. She can’t hop anywhere.',
  'She wiggles. She flaps. She wiggles again, harder. Not one toe moves. Everybody sing it with her, slowly and sadly, with droopy arms: “Pick a berry, pop a berry, stuck, stuck, STUCK!”',
  'Out pops Mister Gripe, checking his watch. Tick-tock. “Aha! A star singer for my Hum-Along Hall, at last! Now SING! LOUDER! FASTER!” He taps his baton.',
  'Philomel sighs, her beak still full of berries. “Oh, silly me. Everybody told me to stop, and I could have stopped. Just for a few more berries, I went and got myself stuck.”',
  'She tries to sing for Mister Gripe. Mmmf. Just a sad, wobbly little peep. He taps his watch harder. “Why won’t you sing?” “Because stuck birds can’t sing,” says {name} quietly. “Not even for a hall.”',
  'Then {name} looks very closely at the Stickum and gives it a sniff. It is just very, very thick treacle! And treacle always goes runny when it gets warm. Trillaby’s kettle is full of warm tea!',
  'Splish, splash! Warm tea pours over sticky toes. Everybody wiggle your toes with Philomel! Wiggle, wiggle, wiggle… POP! Philomel is free! Now shake your feathers, everybody! Shake, shake, shake!',
  'Philomel flies to the top of the Midnight Myrtle and doesn’t eat a single berry. She just sings, clear as a bell. Mister Gripe’s whiskers wobble. “Oh,” he sniffs. “That is lovely.”',
  'Mister Gripe scrubs every twig clean. Philomel says, “I will sing at your Hall, if you stop shouting LOUDER.” So Mister Gripe tries a brand-new word. It is very hard to say. “Pl… pl… please?”',
  'At the Hum-Along Hall, everyone claps and stomps and sings a brand-new chorus: “Pick a berry, pop a berry, one, two, THREE! That’s enough berries for me!” Philomel eats exactly three.',
  'FREEZE! Mister Gripe holds out a big bowl of berries. “One more berry, anyone?” Everybody shouts together, “NO, THANK YOU!” Unfreeze, and take a great big bow, {name}! Clap, clap!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Clap, clap! Up on Hum Hill, {name} and the Hedgerow Band are warming up. Their star is Philomel Speckletop, a song thrush with a spotty cream chest and a voice like a silver bell. She has one favourite thing to say: “One more!”',
  'Philomel loves the berries on the Midnight Myrtle, round and dark blue as the night sky. She sings with her beak full, so it sounds a bit squishy: “Pick a berry, pop a berry, yum, yum, YUM! One more berry for my tum!” Clap, clap!',
  'Trillaby Pricklepot the hedgehog drums on his dented tin kettle, which is always full of warm tea. Bong, bong! He sings, “Philomel, Philomel, time to go?” Stomp, stomp! And Philomel sings back, “One more berry! No, no, NO!”',
  'Down the hill lives Mister Fothergill Gripe, a weasel with a gold pocket watch he checks every few seconds and a long conductor’s baton. All the singers at his Hum-Along Hall flew away, because he always shouts, “LOUDER! FASTER! Tick-tock!”',
  'Now Mister Gripe has a sneaky plan. Tiptoe, tiptoe, up Hum Hill, with a paint pot. He paints the low twigs of the Midnight Myrtle with sticky Stickum. “A bird who won’t stop eating,” he whispers, “will very soon be stuck!”',
  'FREEZE! Everybody freeze! Who is that tiptoeing away with a paint pot and a baton? Unfreeze! “Philomel, those twigs look sticky!” sings the whole band. “One more berry!” sings Philomel, and she doesn’t even glance down.',
  'Philomel hops down to the lowest twig, where the fattest, bluest berry grows. Gulp! And then… squelch. Her toes are stuck fast in the Stickum. She can’t hop up. She can’t hop down. She can’t hop anywhere at all.',
  'She wiggles. She flaps. She wiggles again, much harder. Not one single toe moves. Everybody sing it with her, slowly and sadly, with droopy arms and droopy faces: “Pick a berry, pop a berry, stuck, stuck, STUCK!”',
  'Out pops Mister Gripe, checking his watch. Tick-tock. “Aha! A star singer for my Hum-Along Hall, at long last! Now SING! LOUDER! FASTER!” He taps his baton sharply on the branch, which makes the berries jiggle.',
  'Philomel sighs, her beak still full of berries. “Oh, silly me. Everybody told me to stop, and I could easily have stopped. Just for a few more berries, I went and got myself completely stuck.”',
  'She tries to sing for Mister Gripe. Mmmf. Just a sad, wobbly little peep. He taps his watch even harder. “Why won’t you sing?” “Because stuck birds can’t sing,” says {name} quietly. “Not even for the fanciest hall in the world.”',
  'Then {name} looks very closely at the Stickum and gives it a careful sniff. It is just very, very thick treacle! And treacle always goes runny when it gets warm. Trillaby’s kettle is full of warm tea, right there on the grass!',
  'Splish, splash! Warm tea pours gently over sticky toes. Everybody wiggle your toes with Philomel! Wiggle, wiggle, wiggle… POP! Philomel is free! Now shake your feathers, everybody! Shake, shake, shake, from your head to your toes!',
  'Philomel flies to the very top of the Midnight Myrtle, and doesn’t eat a single berry. She just sings, clear as a bell, across the valley. Mister Gripe’s whiskers wobble. His watch is forgotten. “Oh,” he sniffs. “That is lovely.”',
  'Mister Gripe scrubs every sticky twig until it shines. Philomel says, “I will sing at your Hall, if you stop shouting LOUDER.” So Mister Gripe tries a brand-new word. It is very hard to say. “Pl… pl… please?”',
  'At the Hum-Along Hall, everyone claps and stomps and sings a brand-new chorus: “Pick a berry, pop a berry, one, two, THREE! That’s enough berries for me!” Philomel eats exactly three, and then she sings like the star she is.',
  'FREEZE! Mister Gripe holds out a big bowl of shiny blue berries. “One more berry, anyone?” Everybody shouts together, as loud as they like, “NO, THANK YOU!” Unfreeze, and take a great big bow, {name}! Clap, clap, clap!',
];

export default {
  id: 'philomel-speckletop-wants-one-more-berry',
  title: 'Philomel Speckletop Wants One More Berry (STUCK!)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'sing-along',
  touches: ['shout-along', 'dance-break', 'grumpy-heart'],
  source: { tale: 'The Thrush and the Fowler', origin: 'Aesop’s Fables (Townsend no. 280)' },
  blurb:
    'Philomel the song thrush can never stop at one berry, and grumpy Mister Gripe has painted the twigs with something sticky. Clap, stomp, freeze and wiggle your toes as {name} and the Hedgerow Band sing her free.',
  lesson: 'Know when to stop: one more treat can land you in a sticky spot.',
  artStyle:
    'Bright risograph-style prints in layered spot colors (night-sky blue, berry purple, sunny yellow, leafy green and a pop of coral), with slightly off-register edges, grainy texture and big hand-drawn song lyrics that curl across the pages like ribbons; music notes float around whoever is singing. Hum Hill is a round green hill with the Midnight Myrtle bush on top, covered in dark blue berries; the Hum-Along Hall is a little round bandstand with a striped roof. Philomel Speckletop is a plump brown song thrush with a cream chest covered in dark arrow-shaped speckles, bright black eyes, and cheeks often bulging with berries, with a purple berry-juice smudge on her beak. Trillaby Pricklepot is a small round hedgehog who drums on a dented tin kettle with two wooden spoons, a little curl of steam always rising from its spout. Mister Fothergill Gripe is a long, thin brown weasel in a mustard-and-black striped waistcoat, a gold pocket watch on a chain that he is always checking, and a long white conductor’s baton; his whiskers droop when he is cross and wobble when he is moved. The Stickum is shiny amber goo. The Hedgerow Band also has a rabbit with a tambourine and two mice with a comb kazoo. The child sings and claps in the middle of the band.',
  scenes: [
    'Morning on Hum Hill: the child clapping with the Hedgerow Band, Philomel the thrush on the Midnight Myrtle with lyrics curling out of her full beak.',
    'Philomel popping dark blue berries, cheeks bulging, music notes squished and wobbly.',
    'Trillaby the hedgehog drumming his steaming kettle and stomping; Philomel shaking her head, “NO, NO, NO!” in big letters.',
    'Mister Gripe the weasel alone in his empty bandstand, checking his gold watch, baton raised, a ‘LOUDER!’ speech bubble.',
    'Gripe tiptoeing up the hill with a paint pot, brushing amber Stickum on the low twigs.',
    'FREEZE: the whole band frozen in funny poses while Gripe tiptoes away behind them; Philomel still eating.',
    'Philomel hopping onto the shiny amber twig for the fattest berry; a big SQUELCH.',
    'Philomel wiggling and flapping, toes stuck; droopy lyrics “stuck, stuck, STUCK!”',
    'Gripe popping up beside the bush, watch in one paw, baton tapping the branch, berries jiggling.',
    'Philomel with a full beak looking sheepish, a tiny thought bubble of all the berries she ate.',
    'Philomel making a tiny sad “peep”; Gripe tapping his watch; the child speaking quietly.',
    'The child sniffing the Stickum and pointing at Trillaby’s steaming kettle; a light-bulb music note.',
    'Warm tea splashing over Philomel’s toes; everyone wiggling their toes; a big POP as she flies free.',
    'Philomel singing at the top of the bush with a huge ribbon of song; Gripe’s whiskers wobbling, a tear in his eye, the watch forgotten.',
    'Gripe scrubbing twigs with a bucket and brush; then shyly saying “please”, the word shown very small.',
    'The bandstand concert: everybody clapping and stomping, Philomel holding up three berries.',
    'FREEZE again: Gripe holding out a bowl of berries, everyone shouting “NO, THANK YOU!”, the child taking a bow.',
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
      ask: 'Philomel won’t stop eating! How should {name} get her attention: sing extra loud, or wave a big leaf?',
      options: [
        {
          icon: '🎤',
          label: 'Sing extra loud',
          line: '“Phi-lo-MEL!” sings {name}, extra loud.',
        },
        {
          icon: '🍃',
          label: 'Wave a big leaf',
          line: '{name} waves a big leaf. “Over here, Philomel!”',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} pour the warm tea: a little drip at a time, or one big splash?',
      options: [
        {
          icon: '💧',
          label: 'Drip, drip, drip',
          line: '{name} pours the warm tea, drip, drip, drip.',
        },
        {
          icon: '🫖',
          label: 'One big splash',
          line: '{name} tips the kettle. Here comes the warm tea!',
        },
      ],
    },
  ],
} satisfies StarterStory;
