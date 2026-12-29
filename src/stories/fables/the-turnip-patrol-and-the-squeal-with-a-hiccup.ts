import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Turnip Patrol! Go, {name}!',
  'WEEEE! Hooray!',
  'Lost piglet! Mission!',
  'WEEEE! Run! Oh. Goat.',
  'WEEEE! Goat again!',
  'Wee-hic… “Boo!”',
  'A hic! {name} knows!',
  'Squeeze! Pull! POP!',
  'Squeal contest!',
  'WEEEE! Wee-hic!',
  '“THIS is real!”',
  'Bow, bow. Hic!',
  'No squeal too small, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is the Turnip Patrol! They help animals. {name} is the boss. Lugsworth the dog listens. Snipsy the mouse squeezes into small places. Tugwell the ox pulls.',
  'They’re at a fair. Bartimus the goat can sound just like a baby pig. WEEEE! Everyone cheers for him.',
  '“My baby pig is lost!” says Farmer Ebba. “Her name is Trufflina.” But she says it so quietly. Only {name} hears.',
  'Lugsworth has long ears. He hears a WEEEE! They all run to it. But it’s just Bartimus!',
  'WEEEE! They hear it again, and they run again. It’s Bartimus again! He sounds just like her.',
  'Then there’s a tiny sound from the hay. “Wee-hic!” Everyone laughs. “Bartimus does it better!” they say.',
  '“That one had a hiccup!” says {name}. “She ate too much candy, so she has hiccups! It’s really her!”',
  'Snipsy squeezes into the hay. Trufflina is stuck in a bucket! Tugwell pulls. POP! Out she comes!',
  'But everyone still cheers for Bartimus. So {name} has an idea. “Let’s see who sounds like a pig the best!”',
  '“WEEEE!” goes Bartimus. They all cheer! “Wee-hic!” goes Trufflina. “Boo! That’s not a pig!” they say.',
  'Farmer Ebba holds her up high. “But this IS a real pig!” she says. Oops! Now they’re all very quiet.',
  'They said boo to the real pig! They feel so silly. Bartimus bows to her. “You’re the best one,” he says.',
  'They found her! Now they all get candy apples. But not Trufflina. Hic! Good job, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Turnip Patrol, roll call! {name}, the leader. Lugsworth, the listener. Snipsy, the squeezer. Tugwell, the lifter. No squeal too small!',
  'At Marrowfield Fair, Bartimus Mimsby the goat does animal sounds. His best one is a piglet. WEEEEE! The crowd goes wild.',
  'Farmer Ebba Wimple the mole tugs {name}’s sleeve. She speaks very quietly. “My piglet, Trufflina, is lost.” Mission time!',
  'Lugsworth lifts one long ear. “WEEEEE! Over there!” The team races off… to the stage. It is only Bartimus.',
  '“WEEEEE!” Off they race again, to the cake tent. It is Bartimus again, doing his piglet for a new crowd.',
  'Then, from the hay maze, comes a tiny, wobbly “wee-hic!” The crowd laughs. “Pah! Bartimus does it much better!”',
  'Farmer Ebba whispers, “That’s her!” Nobody hears, except {name}. “That squeal has a hiccup! Trufflina ate three toffee apples!”',
  'Into the maze! Snipsy squeezes through the hay with her thimble torch. Trufflina is stuck in a bucket. Tugwell pulls. POP!',
  'Back at the stage, Bartimus is still squealing, and the crowd is still cheering. {name} has an idea. “A squeal contest!”',
  'Bartimus goes first. “WEEEEE!” The crowd cheers. Then Trufflina. “Wee-hic!” The crowd boos. “That’s not very piggy!”',
  'Farmer Ebba lifts Trufflina high and, for once, speaks up loudly. “THIS is a real piglet!” Everybody goes very quiet.',
  'They cheered the copy and booed the real thing. Bartimus bows low to Trufflina. “Madam, you are the real thing.”',
  'Mission complete! Toffee apples for the whole team, but none for Trufflina. “Hic!” No squeal too small, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Turnip Patrol, roll call! {name}, the leader. Lugsworth the basset, the listener, with ears tied in a bow. Snipsy the dormouse, the squeezer. Tugwell the ox, the lifter. No squeal too small!',
  'At Marrowfield Fair, under the turning Moonwheel, Bartimus Mimsby the goat does animal sounds on stage. A duck. A cow. And his famous piglet: WEEEEE! The crowd goes wild.',
  'Farmer Ebba Wimple the mole tugs {name}’s sleeve. She speaks so quietly that Lugsworth has to lift an ear. “My piglet, Trufflina, is lost.” Mission time!',
  'Lugsworth points his long ear. “WEEEEE! Over there!” The team races off across the fair… right to the stage. It is only Bartimus, taking a bow.',
  '“WEEEEE!” Off they race again, past the hook-a-duck, to the cake tent. It is Bartimus again! He likes to go wherever the biggest crowd is.',
  'Then, from the hay maze, comes a tiny, wobbly “wee-hic!” The crowd laughs. “Pah! What a rubbish piglet noise! Bartimus does it much better!” And they turn away.',
  'Farmer Ebba whispers, “That’s her!” Nobody hears, except {name}. “Listen! That squeal has a hiccup in it. Trufflina ate three toffee apples this morning. Only the real piglet would hiccup!”',
  'Into the maze! Snipsy squeezes through the hay with her thimble torch. “Found her! She’s stuck in a bucket!” Tugwell takes the rope. Heave… POP! Out comes Trufflina.',
  'Back at the stage, Bartimus is still squealing, and the crowd is still cheering. “Nobody squeals like Bartimus!” they shout. {name} has an idea. “Let’s have a squeal contest!”',
  'Bartimus goes first. “WEEEEE!” The crowd cheers and stamps. Then it is Trufflina’s turn. “Wee-hic!” The crowd boos. “That’s not very piggy at all!”',
  'Farmer Ebba lifts Trufflina up high. And for the very first time, she speaks loudly. “THIS is a real piglet!” Everybody goes very, very quiet.',
  'They cheered the copy and booed the real thing. The crowd turns pink. Bartimus bows low to Trufflina. “Madam, you are the real thing. I shall add a hiccup to my act.”',
  'Mission complete! Toffee apples for the whole team, but none for Trufflina, just in case. “Hic!” Everyone laughs. Turnip Patrol, what do we say? No squeal too small, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Turnip Patrol, roll call! {name}, the leader. Lugsworth the basset, the listener, with ears so long he ties them in a bow. Snipsy the dormouse, the squeezer. Tugwell the ox, the lifter. No squeal too small!',
  'At Marrowfield Fair, under the slowly turning Moonwheel, Bartimus Mimsby the goat does animal sounds on stage. A duck. A cow. A sneezing cat. And his famous piglet: WEEEEE! The crowd goes wild.',
  'Farmer Ebba Wimple the mole tugs {name}’s sleeve. She speaks so quietly that Lugsworth has to untie his ears. “My piglet, Trufflina, is lost, and I can’t find her anywhere.” Mission time!',
  'Lugsworth points one long ear. “WEEEEE! Over there!” The team races off across the fair, dodging prams and balloons… right to the stage. It is only Bartimus, taking another bow.',
  '“WEEEEE!” Off they race again, past the hook-a-duck and the jam stall, to the cake tent. It is Bartimus again! He always goes wherever the biggest crowd is.',
  'Then, from the hay maze, comes a tiny, wobbly “wee-hic!” The crowd laughs. “Pah! What a rubbish piglet noise! Bartimus does it much better!” And they all turn back to the goat.',
  'Farmer Ebba whispers, “That’s her!” But nobody hears, except {name}. “Listen! That squeal has a hiccup in it. Trufflina ate three toffee apples this morning. Only the real piglet would hiccup!”',
  'Into the maze! Snipsy squeezes through the tiniest gaps in the hay with her thimble torch. “Found her! She’s stuck in a bucket!” Tugwell takes the rope. Heave… heave… POP! Out comes Trufflina.',
  'Back at the stage, Bartimus is still squealing, and the crowd is still cheering. “Nobody squeals like Bartimus!” they shout. {name} has an idea. “Then let’s have a squeal contest! Goat against piglet!”',
  'Bartimus goes first. He takes a huge breath. “WEEEEEE!” The crowd cheers and stamps their feet. Then it is Trufflina’s turn. “Wee-hic!” The crowd boos. “That’s not very piggy at all!”',
  'Farmer Ebba climbs onto a hay bale and lifts Trufflina up high. And for the very first time, she speaks loudly. “THIS is a real piglet!” Everybody goes very, very quiet.',
  'They had cheered the copy and booed the real thing. The whole crowd turns pink. Bartimus bows low to Trufflina. “Madam,” he says, “you are the real thing. I shall add a hiccup to my act.”',
  'Mission complete! Toffee apples for the whole team, but none for Trufflina, just in case. “Hic!” Everyone laughs, even Bartimus. Turnip Patrol, what do we say? No squeal too small, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Turnip Patrol, roll call! {name}, the leader, who notices everything. Lugsworth the basset, the listener, with ears so long he ties them in a bow. Snipsy the dormouse, the squeezer. Tugwell the ox, the lifter. No squeal too small!',
  'At Marrowfield Fair, under the slowly turning Moonwheel, Bartimus Mimsby the goat does animal sounds on stage, his striped cape swishing. A duck. A cow. A sneezing cat. And his famous piglet: WEEEEE! The crowd goes absolutely wild.',
  'Farmer Ebba Wimple the mole tugs {name}’s sleeve. She speaks so very quietly that Lugsworth has to untie his ears to hear. “My piglet, Trufflina, is lost, and I can’t find her anywhere.” Turnip Patrol, mission time!',
  'Lugsworth points one long ear like a radar. “WEEEEE! Over there!” The team races off across the fair, dodging prams and balloons and a runaway hat… right to the stage. It is only Bartimus, taking another bow.',
  '“WEEEEE!” Off they race again, past the hook-a-duck and the jam stall, all the way to the cake tent. It is Bartimus again! He always goes wherever the biggest crowd is, and the cake tent has a very big crowd.',
  'Then, from deep inside the hay maze, comes a tiny, wobbly “wee-hic!” The crowd laughs. “Pah! What a rubbish piglet noise! Bartimus does it much better!” And they all turn back to watch the goat.',
  'Farmer Ebba whispers, “That’s her!” But nobody hears, except {name}. “Listen! That squeal has a hiccup in it. Trufflina ate three toffee apples this morning. A goat can copy a squeal, but only the real piglet would hiccup!”',
  'Into the maze! Snipsy squeezes through the tiniest gaps in the hay, her thimble torch glowing. “Found her! She’s stuck in a bucket, bottom first!” Tugwell takes the rope and pulls. Heave… heave… POP! Out comes Trufflina.',
  'Back at the stage, Bartimus is still squealing, and the crowd is still cheering. “Nobody squeals like Bartimus!” they shout. {name} has an idea and climbs up beside the goat. “Then let’s have a squeal contest! Goat against piglet!”',
  'Bartimus goes first. He takes an enormous breath and flings out his cape. “WEEEEEE!” The crowd cheers and stamps their feet. Then it is Trufflina’s turn. “Wee-hic!” The crowd boos. “That’s not very piggy at all!”',
  'Farmer Ebba climbs onto a hay bale and lifts Trufflina up high, for everyone to see. And for the very first time in her life, she speaks loudly. “THIS is a real piglet!” Everybody goes very, very quiet.',
  'They had cheered the copy and booed the real thing. The crowd turns pink. Bartimus bows low to Trufflina. “Madam,” he says, “you are the real thing, and I am only the echo. I shall add a hiccup to my act.”',
  'Mission complete! Toffee apples for the whole team, but none for Trufflina, just in case. “Hic!” Everyone laughs, even Bartimus, who does a perfect hiccup back. Turnip Patrol, what do we say? No squeal too small, {name}!',
];

export default {
  id: 'the-turnip-patrol-and-the-squeal-with-a-hiccup',
  title: 'The Turnip Patrol and the Squeal With a Hiccup',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'shout-along', 'kind-heroes'],
  source: { tale: 'The Buffoon and the Countryman', origin: "Aesop's Fables (Townsend no. 308)" },
  blurb:
    'A piglet is lost at Marrowfield Fair, and the Turnip Patrol keeps racing towards her squeal, only to find Bartimus the goat doing his famous impression. Then {name} hears a squeal with a hiccup in it.',
  lesson: 'Listen for what is real, not just for what everybody cheers.',
  artStyle:
    'Bright, busy, action-packed picture-book art in bold risograph print style with flat overlapping colors and halftone dots: Marrowfield Fair on a grassy hill with striped tents, a hook-a-duck stall, a jam stall, a cake tent, a golden hay maze, a wooden stage with red curtains, and the Moonwheel, a big wheel with crescent-moon seats, a pale daytime moon behind it. Palette of turnip purple, carrot orange, hay gold and sky teal, with speed lines on every action page. The Turnip Patrol wear matching purple sashes with a turnip badge. Lugsworth is a low, long basset hound with enormous ears tied up in a big purple bow on top of his head, untied when listening. Snipsy is a tiny round dormouse with a thimble on her head that holds a little glowing torch. Tugwell is a huge, gentle brown ox with a coil of rope over one shoulder. Bartimus Mimsby is a lanky white goat with a curly ginger beard tied with ribbons and a red-and-yellow striped cape, always mid-pose. Farmer Ebba Wimple is a small velvety mole in green dungarees and muddy wellies, speaking in tiny speech bubbles until page 11, where her bubble is huge. Trufflina is a small round pink piglet with a toffee-apple smear on her snout, a little “hic!” bubble always popping above her. The child wears the leader’s sash.',
  scenes: [
    'Roll call at the fair gate: the child, Lugsworth with his ear bow, Snipsy in her thimble torch and Tugwell with his rope, all in purple turnip sashes, striking a team pose.',
    'Bartimus the goat on stage in his striped cape doing his famous piglet squeal, the crowd cheering, the Moonwheel turning behind.',
    'Tiny Farmer Ebba the mole tugging the child’s sleeve, her tiny speech bubble; Lugsworth lifting an ear to hear.',
    'The team racing across the fair dodging prams and balloons, arriving at the stage where Bartimus is bowing.',
    'The team racing again past the hook-a-duck and the jam stall to the cake tent, where Bartimus is squealing for a new crowd.',
    'A tiny “wee-hic” coming from the hay maze; the crowd laughing and turning back to the goat.',
    'The child, finger raised, hearing the hiccup; Farmer Ebba’s tiny bubble saying “That’s her!”',
    'Inside the hay maze: Snipsy’s thimble torch lighting up Trufflina stuck bottom first in a bucket; Tugwell pulling the rope; POP!',
    'Back at the stage, the child climbing up beside Bartimus to announce a squeal contest; Trufflina hiccuping in Farmer Ebba’s arms.',
    'The contest: Bartimus flinging out his cape with a giant WEEEE and cheers; Trufflina’s small wee-hic and a crowd of boos.',
    'Farmer Ebba on a hay bale lifting Trufflina high, her speech bubble suddenly enormous: “THIS is a real piglet!”; the crowd silent.',
    'The crowd turning pink; Bartimus bowing low to the piglet.',
    'Mission complete: the team with toffee apples, Trufflina with a final “Hic!”, Bartimus hiccuping back, everyone laughing.',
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
      ask: 'Mission time! How should the Turnip Patrol go, {name}: run fast, or ride on Tugwell?',
      options: [
        {
          icon: '🏃',
          label: 'Run fast',
          line: 'Off they run, as fast as their legs can go!',
        },
        {
          icon: '🐂',
          label: 'Ride on Tugwell',
          line: 'Everyone jumps onto Tugwell’s back. Clip, clop, clip, clop!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Trufflina still has hiccups. How should {name} help: a sip of water, or a big slow breath?',
      options: [
        {
          icon: '💧',
          label: 'A sip of water',
          line: 'Trufflina sips some water. Gulp! But… hic! Still hiccups.',
        },
        {
          icon: '🌬️',
          label: 'A big slow breath',
          line: 'Trufflina takes a big slow breath. Mmmm… hic! Still hiccups.',
        },
      ],
    },
  ],
} satisfies StarterStory;
