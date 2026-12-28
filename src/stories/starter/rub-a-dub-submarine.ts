import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Splash! Bath time, {name}!',
  'Rub-a-dub, down we go!',
  'Toe reef! Rub-a-dub.',
  'Ten clean toes.',
  'Knee cave! Rub-a-dub.',
  'Shoop! Soap gone!',
  'Hair waterfall! Whoosh.',
  'Slow… waterfall.',
  'Gurgle, glug. Oops!',
  'Dry land.',
  'Cloud towel. Warm.',
  'Dive into bed. Night-night.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Splash! It’s bath time. Let’s pretend! The yellow soap is a submarine. That’s a boat that goes under the water. {name} is the captain!',
  '{name} sings a song. “Rub-a-dub, rub-a-dub, down we go! Bubbles on top and bubbles below!”',
  'Scuttle is a toy crab. He shows the way. But he always swims backwards! They go to {name}’s toes.',
  'Rub-a-dub! The soap washes {name}’s toes. Wiggle them and count them. Ten clean toes!',
  'Next, Scuttle goes backwards to {name}’s knees. {name}’s bent knees make a cave! Rub-a-dub! Now the knees are clean too.',
  'Shoop! The soap is slippery. It slides away and hides in the bubbles. Where is it? {name} finds it!',
  'Now it’s time to wash {name}’s hair. Here comes the water, like a waterfall! Chin up. Close your eyes. Whoosh!',
  'The shampoo makes lots of bubbles. {name} has a bubble crown! Then the water washes it all away.',
  'Scuttle swims backwards and bumps the plug. Pop! Glug, glug! All the water goes down the drain. Bath time is over.',
  '{name} steps out of the tub and onto the soft bath mat.',
  '{name} is warm and dry. The soap goes back in its dish. Scuttle sits on the side of the tub. They will rest now.',
  '“Rub-a-dub, slow we go,” sings {name}, very softly. And {name} dives into bed. Goodnight, captain.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Splash! Bath time. The yellow soap is a submarine, and {name} is the captain. Scuttle, the wind-up crab, is the navigator.',
  'Sing it with {name}: “Rub-a-dub, rub-a-dub, down we go! Bubbles on top and bubbles below!”',
  '“Which way, Scuttle?” Scuttle points forwards, then swims backwards, as always. All the way to the Toe Reef!',
  'Rub-a-dub, wash your toes, little coral toes in a row. The soap submarine sails in and out between them. Wiggle them, count them: ten clean toes!',
  'Scuttle swims backwards again, into the Knee Cave, under {name}’s bent knees. Rub-a-dub! “Knees… knees…” says the echo.',
  'Shoop! The slippery soap submarine zooms off into the bubbles. Where is it? {name} feels around… found it!',
  'Here comes the hair waterfall: a cup of warm water, pouring down. Chin up, eyes shut tight. Whoosh!',
  'Shampoo bubbles make a tall bubble crown. Then the waterfall again, slower now. Rinse… and rinse… and rinse.',
  'The bubble sea is getting quiet. Scuttle swims backwards into the plug chain. Gurgle, glug! The whole sea drains away.',
  'Out steps {name}, one foot, two feet, onto dry land: the soft bath mat, warm under wet toes.',
  'All snug. The submarine docks in its soap dish. Scuttle parks on the edge of the tub, facing the wrong way.',
  '“Rub-a-dub, rub-a-dub, slow we go…” Then {name} dives into bed, down under the quilt sea. Goodnight, captain.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Splash! Bath time. The bubbles are as high as hills. The yellow soap is a submarine, and {name} is the captain. Scuttle, the little wind-up crab, is the navigator.',
  'Sing it with {name}, nice and splashy: “Rub-a-dub, rub-a-dub, down we go! Bubbles on top and bubbles below!” Toot-toot, says the submarine.',
  '“Which way, Navigator Scuttle?” Scuttle points forwards, then swims backwards, because Scuttle only ever swims backwards. All the way down the tub to the Toe Reef!',
  'Rub-a-dub, wash your toes, little coral toes all in a row. Wiggle them, count them with {name}: one, two, three… ten clean toes! Can you wiggle yours?',
  'Scuttle swims backwards again, bump, into the Knee Cave, under {name}’s bent knees. It’s dark and drippy in there. Rub-a-dub! “Knees… knees… knees…” says the echo.',
  'Shoop! The slippery soap submarine squirts out of {name}’s hand and zooms off into the bubbles. Where did it go? {name} feels around, around… found it! Hiding by the tap.',
  'Here comes the hair waterfall: a cup of warm water, pouring down. Chin up, eyes shut tight, and hold on, captain. Whoosh! Can you tip your head back too?',
  'Shampoo bubbles make a tall, wobbly bubble crown. Then the waterfall comes again, slower now, softer now. Rinse… and rinse… and rinse.',
  'The bubble sea is getting quiet. The bubbles pop, one by one. Then Scuttle swims backwards right into the plug chain. Gurgle, glug, glug! The whole sea drains away.',
  'Out steps {name}, one foot, then two feet, onto dry land: the soft blue bath mat, warm under wet toes. The air smells of lavender and clean.',
  'All snug and dry. The soap submarine docks in its soap dish. Scuttle parks on the edge of the tub, facing the wrong way, which is the right way for Scuttle.',
  '“Rub-a-dub, rub-a-dub, slow we go…” {name} pads down the hall and dives into bed, deep down under the quilt sea, where it’s warm and still. Goodnight, captain.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Splash! Bath time. The bubbles are as high as hills, and the water is just right. The yellow soap is a submarine, and {name} is the captain. Scuttle, the little wind-up crab, is the navigator.',
  'Sing it with {name}, nice and splashy: “Rub-a-dub, rub-a-dub, down we go! Bubbles on top and bubbles below!” Toot-toot, says the submarine, diving under the foam.',
  '“Which way, Navigator Scuttle?” Scuttle points forwards, then swims backwards, because Scuttle only ever swims backwards. Click-click-click, all the way down the tub to the Toe Reef!',
  'Rub-a-dub, wash your toes, little coral toes all in a row. Wiggle them, count them with {name}: one, two, three, four… ten clean toes! Can you wiggle yours, too?',
  'Scuttle swims backwards again, bump, into the Knee Cave, under {name}’s bent knees. It’s dark and drippy in there, but cozy. Rub-a-dub! “Knees… knees… knees…” says the echo.',
  'Shoop! The slippery soap submarine squirts out of {name}’s hand and zooms off into the bubbles. Where did it go? {name} feels around, around, around… found it! Hiding by the tap, of course.',
  'Here comes the hair waterfall: a cup of warm water, pouring down, down, down. Chin up, eyes shut tight, and hold on, captain. Whoosh! Can you tip your head back too?',
  'Shampoo bubbles make a tall, wobbly bubble crown fit for a sea king. Then the waterfall comes again, slower now, softer now, warm as toast. Rinse… and rinse… and rinse.',
  'The bubble sea is getting quiet. The bubbles pop, one by one, pip, pip, pip. Then Scuttle swims backwards right into the plug chain. Gurgle, glug, glug! The whole sea drains away.',
  'Out steps {name}, one foot, then two feet, onto dry land: the soft blue bath mat, warm under wet toes. The whole room smells of lavender and clean, and the mirror is foggy.',
  'All snug and dry. The soap submarine docks in its little soap dish. Scuttle parks on the edge of the tub, facing the wrong way, which is the right way for Scuttle. Night-night, crew.',
  '“Rub-a-dub, rub-a-dub, slow we go…” {name} pads down the hall and dives into bed, deep down under the quilt sea, where it’s warm and still and quiet. Goodnight, captain.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Splash! Bath time. The bubbles are as high as hills, and the water is just right, not too hot and not too cold. The yellow soap is a submarine, and {name} is the captain. Scuttle, the little wind-up crab, is the navigator.',
  'Sing it with {name}, nice and splashy: “Rub-a-dub, rub-a-dub, down we go! Bubbles on top and bubbles below!” Toot-toot, says the submarine, diving under the foam with a little plip.',
  '“Which way, Navigator Scuttle?” Scuttle points forwards, very sure, then swims backwards, because Scuttle only ever swims backwards. Click-click-click, all the way down the tub to the Toe Reef!',
  'Rub-a-dub, wash your toes, little coral toes all in a row, with tiny bubble fish between them. Wiggle them, count them with {name}: one, two, three, four… ten clean toes! Can you wiggle yours, too?',
  'Scuttle swims backwards again, bump, into the Knee Cave, under {name}’s bent knees. It’s dark and drippy in there, but cozy, like a tent. Rub-a-dub! “Knees… knees… knees…” says the echo, softly.',
  'Shoop! The slippery soap submarine squirts out of {name}’s hand and zooms off into the bubbles. Where did it go? {name} feels around, around, around… found it! Hiding by the tap, of course. It always hides by the tap.',
  'Here comes the hair waterfall: a cup of warm water, pouring down, down, down. Chin up, eyes shut tight, and hold on, captain. Whoosh! It sounds like a real waterfall. Can you tip your head back too?',
  'Shampoo bubbles make a tall, wobbly bubble crown fit for a sea king. Then the waterfall comes again, slower now, softer now, warm as toast. Rinse… and rinse… and rinse. The crown melts away.',
  'The bubble sea is getting quiet. The bubbles pop, one by one, pip, pip, pip. Then Scuttle swims backwards, without looking, right into the plug chain. Gurgle, glug, glug! The whole sea drains away. Good job, navigator.',
  'Out steps {name}, one foot, then two feet, onto dry land: the soft blue bath mat, warm under wet toes. The whole room smells of lavender and clean, and the mirror is too foggy to see anyone in it.',
  'All snug and dry. The soap submarine docks in its little soap dish. Scuttle parks on the edge of the tub, facing the wrong way, which is exactly the right way for Scuttle. Night-night, crew. Night-night, sea.',
  '“Rub-a-dub, rub-a-dub, slow we go…” {name} pads down the quiet hall and dives into bed, deep down under the quilt sea, where it’s warm and still and quiet, and nothing moves at all. Goodnight, captain.',
];

export default {
  id: 'rub-a-dub-submarine',
  title: 'Rub-a-Dub Submarine',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'sing-along',
  touches: ['pretend-turns-real', 'slow-down'],
  blurb:
    'In the bath, the soap becomes a submarine and {name} is its captain, sailing to the Toe Reef, the Knee Cave and the hair waterfall with a wind-up crab navigator who only swims backwards. Then: cloud towel, and dive into bed.',
  lesson: 'Bath time can be an adventure that slows down into sleepy time.',
  artStyle:
    'Soft, steamy watercolor picture-book art with wet-in-wet blooms and round soap-bubble highlights: a bathtub that becomes an under-the-sea world, with toes as pink coral, bent knees as a cozy cave, a cup of water as a waterfall, a bath mat as a sandy shore and a quilt as a calm sea. Aqua, foam white, buttercup yellow and lavender, getting dimmer and bluer page by page. The submarine is a bar of yellow soap with round porthole windows. Scuttle is a small orange wind-up crab with a brass key on his back, always drawn facing the wrong way. Little bubble fish swim between the toes. Warm, splashy at first, then quiet, steamy and sleepy.',
  scenes: [
    'A bubbly bath; the yellow soap submarine with portholes; Scuttle the crab.',
    '{name} singing in the bubbles, the submarine diving.',
    'Scuttle swimming backwards toward a reef of toes.',
    'Ten little coral toes with bubble fish around them.',
    'The submarine under a cave of bent knees.',
    'The soap zooming away through the bubbles; {name} searching.',
    'A cup of warm water pouring like a waterfall; {name} with eyes shut.',
    'A tall bubble crown being rinsed away.',
    'Scuttle bumping into the plug chain; the water swirling away.',
    '{name} stepping onto a soft blue bath mat like a sandy shore.',
    'The soap in its dish; Scuttle parked backwards on the tub edge.',
    '{name} under a quilt like a calm blue sea; the room dim and still.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} call the soap submarine: the Yellow Bubble, or the Sea Sudser?',
      options: [
        {
          icon: '🟡',
          label: 'The Yellow Bubble',
          line: 'The submarine is called the Yellow Bubble now. Toot-toot!',
        },
        {
          icon: '🧼',
          label: 'The Sea Sudser',
          line: 'The submarine is called the Sea Sudser now. Toot-toot!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What kind of cloud towel should {name} wrap up in: fluffy white, or sunset pink?',
      options: [
        {
          icon: '☁️',
          label: 'Fluffy white',
          line: '{name} wraps up in a fluffy white cloud towel, soft and warm.',
        },
        {
          icon: '🌅',
          label: 'Sunset pink',
          line: '{name} wraps up in a sunset-pink cloud towel, soft and warm.',
        },
      ],
    },
  ],
} satisfies StarterStory;
