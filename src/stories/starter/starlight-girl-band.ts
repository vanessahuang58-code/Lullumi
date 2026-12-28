import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A band! A band!',
  'Drums, keytar, {name}!',
  'One, two, ready, GO!',
  'Mrow? MROW!',
  '{name} flips the switch.',
  'Big stage. Wiggle!',
  'Click. Dark. FREEZE!',
  'Look! Glowing stars!',
  '{name} sings. Shine!',
  'Everyone glows!',
  'Lights off, please!',
  'Mrow! Encore!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Nova the cat, Dream the bunny and {name} make a band! They will play at a big show on Saturday night.',
  'Dream plays the drums. Nova plays the keytar. That’s a piano that you hold like a guitar! {name} sings. But their shirts are so plain!',
  'Now they play! “One, two, ready, GO!” Dream bangs on her drums. Bang, bang, BANG! Stomp, stomp!',
  'Nova plays her keytar. But it goes, “Mrow! Mrrrow!” It sounds just like a cat! What’s wrong with it?',
  '{name} finds a little switch on it. It says CAT! Nova’s tail must have bumped it. {name} flips it to MUSIC. Now it sounds right!',
  'It’s Saturday night! There’s a big stage. There are so many people, and they all have glow sticks! Wiggle!',
  'The band starts to sing. Then, click! All the lights go out! They stop playing. FREEZE!',
  'It’s so dark. Nobody can see! But {name} looks down. The stars on their shirts are glowing!',
  'So {name} keeps singing in the dark. “We are the Starlight Band! We shine where we stand!”',
  '“Hold up your glow sticks!” says {name}. Everyone holds them up. Now the whole park looks like a sky full of stars!',
  'Then the big lights come back on. “Turn them off!” everyone shouts. They liked it better in the dark!',
  'At the end, Nova’s tail bumps the switch again. “Mrow!” goes the keytar. “MROW!” everyone sings back!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'There’s a poster on the big tree: Galaxy Song Festival, Saturday night! Nova, Dream and {name} look at each other. “Let’s be a band!”',
  'Dream plays drums. Nova plays the keytar. {name} sings: “We are the Starlight Band! We shine where we stand!” But their band shirts are plain.',
  '“One, two, ready, GO!” Dream bangs on three upside-down flowerpots. Bang, bang, BANG! Stomp your feet with Dream!',
  'Then Nova plays the keytar. Instead of music, it goes “Mrow! Mrrrow! Mew!” Nova’s ears go flat. “That’s not my song!”',
  '{name} peeks under the keytar. A tiny switch says CAT. Nova’s excited, swishy tail must have bumped it! Flip it to STAR. Plink, plink! Music!',
  'Saturday night! The stage is huge, and the crowd, each with a glow stick, goes all the way back to the swings. Dance break! Everybody wiggle!',
  'The band starts the song. Then… click! Every light in Comet Park goes out. The music stops. Freeze!',
  'It is very dark. Dream’s ears droop. But {name} looks down. The stars on their shirts are glowing!',
  '{name} sings, soft and brave, into the dark: “We are the Starlight Band! We shine where we stand!” Bang, bang! Plink, plink!',
  '“Hold up your glow sticks!” calls {name}. One by one, the whole crowd glows, like a field of tiny stars. Spin around!',
  'Then the big lights flicker back on. The crowd shouts, “Turn them off again!” So the band does, and sings it all again.',
  'At the very end, Nova’s tail bumps the switch. “Mrow!” goes the keytar. “MROW!” shouts the whole park. Encore!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'There’s a shiny poster on the big tree: Galaxy Song Festival, Saturday night in Comet Park! Nova, Dream and {name} look at each other and grin. “Let’s be a band!”',
  'Dream will play drums. Nova will play the keytar. {name} will sing! They make up a chorus: “We are the Starlight Band! We shine where we stand!” But their band shirts are plain.',
  '“One, two, ready, GO!” Dream has no drums, so she bangs on three upside-down flowerpots in the garden. Bang, bang, BANG! Stomp your feet with Dream! Stomp, stomp!',
  'Then Nova plays her sparkly keytar. Instead of music, it goes “Mrow! Mrrrow! Mew-mew!” Every single key is a cat sound. Nova’s ears go flat. “That is NOT my song.”',
  '{name} peeks under the keytar and finds a tiny switch. It says CAT. Nova’s tail swishes whenever she gets excited, so it must have bumped it! {name} flips it to STAR. Plink, plink, plinkety! Real music!',
  'On Saturday night, the stage is huge, and the crowd, each with a free glow stick, stretches all the way back to the swings. Dream’s paws shake. “Dance break first!” says {name}. Everybody wiggle!',
  'The band starts the song. Bang, plink, la! Then… click! Every light in Comet Park goes out. The speakers go quiet. Freeze! Nobody moves a whisker.',
  'It is very, very dark. Dream’s ears droop. Nova’s tail sinks. But then {name} looks down. The stars they painted on their shirts are glowing in the dark!',
  '{name} sings into the dark, small and brave: “We are the Starlight Band! We shine where we stand!” Dream joins in on the flowerpots. Bang, bang! Nova joins in. Plink!',
  '“Hold up your glow sticks!” calls {name}. One by one, the whole crowd holds them high, until Comet Park looks like a field full of tiny stars. Spin and shine!',
  'Then the big lights flicker back on. Bzzzt! The crowd blinks. “Turn them off again!” everybody shouts. So the band turns them off and sings the song once more, glowing.',
  'At the very end, Nova’s tail bumps the little switch again. “Mrow!” goes the keytar. There’s a tiny pause. Then the whole park shouts back, “MROW!” Encore, encore!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'There’s a shiny poster on the big oak tree: Galaxy Song Festival, Saturday night in Comet Park! Nova, Dream and {name} read it twice, look at each other and grin. “Let’s be a band!”',
  'Dream will play drums. Nova will play the sparkly keytar. {name} will sing! They make up a chorus right there on the bench: “We are the Starlight Band! We shine where we stand!” But their band shirts are plain.',
  '“One, two, ready, GO!” Dream has no real drums, so she bangs on three upside-down flowerpots in the garden with two wooden spoons. Bang, bang, BANG! Stomp your feet with Dream! Stomp, stomp!',
  'Then Nova plays her sparkly keytar. Instead of music, it goes “Mrow! Mrrrow! Mew-mew!” Every single key is a different cat sound. Nova’s ears go flat. “That is NOT my song,” she says.',
  '{name} peeks underneath the keytar and finds a tiny switch. It says CAT on one side and STAR on the other. Nova’s tail swishes whenever she gets excited, so it must have bumped it! {name} flips it. Plink, plink, plinkety! Real music!',
  'On Saturday night, the stage is enormous, and the crowd, each with a free glow stick, stretches all the way back to the swings. Dream’s paws shake on the spoons. “Dance break first!” says {name}. Everybody wiggle! Wiggle, wiggle, wiggle!',
  'The band starts the song. Bang, plink, la! Then… click! Every single light in Comet Park goes out. The speakers go quiet. The band stops still. Freeze! Nobody moves a whisker, not even Nova.',
  'It is very, very dark. Dream’s ears droop. Nova’s tail sinks to the floor. But then {name} looks down. The stars they painted on their shirts are glowing softly in the dark!',
  '{name} sings into the dark, small and brave: “We are the Starlight Band! We shine where we stand!” Dream joins in on the flowerpots. Bang, bang! Nova joins in on the keytar. Plink, plink!',
  '“Hold up your glow sticks!” calls {name}. One by one, the whole crowd holds them high and sways, until Comet Park looks like a field full of tiny, dancing stars. Spin around and shine!',
  'Then the big lights flicker back on. Bzzzt! The crowd blinks and squints. “Turn them off again!” everybody shouts. So the band turns them off and sings the whole song once more, glowing.',
  'At the very end, Nova’s tail bumps the little switch again. “Mrow!” goes the keytar, all by itself. There’s a tiny, worried pause. Then the whole park shouts back, “MROW!” Encore, encore, encore!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'There’s a shiny new poster on the big oak tree: Galaxy Song Festival, Saturday night in Comet Park! Anyone can play! Nova, Dream and {name} read it twice, look at each other and grin. “Let’s be a band!”',
  'Dream will play drums. Nova will play the sparkly keytar. {name} will sing! They make up a chorus right there on the park bench: “We are the Starlight Band! We shine where we stand!” There’s just one problem. Their band shirts are completely plain.',
  '“One, two, ready, GO!” Dream has no real drums, so she bangs on three upside-down flowerpots in the garden with two wooden spoons. Bang, bang, BANG! Stomp your feet with Dream! Stomp, stomp, STOMP! A worm pokes out to complain.',
  'Then Nova plays her sparkly keytar. Instead of music, it goes “Mrow! Mrrrow! Mew-mew-MEW!” Every single key is a different cat sound, from a tiny kitten squeak to a grumpy old yowl. Nova’s ears go flat. “That is NOT my song,” she says.',
  '{name} peeks underneath the keytar and finds a tiny switch. It says CAT on one side and STAR on the other. Nova’s tail swishes like a windshield wiper whenever she gets excited, so it must have bumped it during the stomping! {name} flips it back. Plink, plink, plinkety! Real music at last!',
  'On Saturday night, the stage is enormous, and the crowd, each with a free glow stick, stretches all the way back to the swings. Dream’s paws shake on the spoons, and Nova’s whiskers twitch. “Dance break first!” says {name}. Everybody wiggle! Wiggle, wiggle, wiggle, and shake it out!',
  'The band starts the song. Bang, plink, la! The first line is perfect. Then… click! Every single light in Comet Park goes out. The speakers go quiet. The band stops still. Freeze! Nobody moves a whisker, not even Nova.',
  'It is very, very dark, and very, very quiet. Dream’s ears droop. Nova’s tail sinks to the floor. But then {name} looks down and gasps. The stars they painted on their shirts are glowing softly in the dark, like little night-lights!',
  '{name} sings into the dark, small at first and then brave: “We are the Starlight Band! We shine where we stand!” Dream joins in on the flowerpots. Bang, bang! Nova joins in on the keytar. Plink, plink! It sounds even better quiet.',
  '“Hold up your glow sticks!” calls {name}. One by one, the whole crowd holds them high and sways from side to side, until Comet Park looks like a field full of tiny, dancing stars. Spin around, everybody, and shine where you stand!',
  'Then the big lights flicker back on. Bzzzt! The crowd blinks and squints like sleepy owls. “Turn them off again!” everybody shouts. So the band turns off the lights on purpose and sings the whole song one more time, glowing.',
  'At the very end, Nova’s tail bumps the little switch again. “Mrow!” goes the keytar, all by itself. There’s a tiny, worried pause. Then the whole park, grandmas and babies and the ice-cream man, shouts back, “MROW!” Encore, encore, encore!',
];

export default {
  id: 'starlight-girl-band',
  title: 'The Starlight Girl Band',
  mood: 'daytime',
  genre: 'sparkle',
  voice: 'sing-along',
  touches: ['star-on-stage', 'dance-break'],
  blurb:
    'Nova, Dream and {name} start a band for the Galaxy Song Festival, but the keytar only meows, and on the big night every light goes out. Clap, stomp, wiggle and freeze along!',
  lesson: 'When things go wrong on stage, friends keep shining together.',
  artStyle:
    'Bold, bouncy picture-book art in thick gouache with glowing neon accents, like a concert poster made for little kids: a twilight park with an old oak tree, a wooden stage strung with bulbs, three upside-down terracotta flowerpots and two wooden spoons as drums, a sparkly lilac keytar with a tiny CAT/STAR switch, plain white band shirts painted with glow-in-the-dark stars. In the dark scenes the palette flips to deep indigo with bright glowing stars and hundreds of small glow sticks. Nova is a slim grey cat with a swishy striped tail and a lilac bandana; Dream is a soft white bunny with long ears and a pink nose. Cheerful, musical and never scary.',
  scenes: [
    'Nova, Dream and the child reading a shiny festival poster on an oak tree.',
    'The three friends on a park bench with plain white shirts, making up a chorus.',
    'Dream drumming on three upside-down flowerpots with wooden spoons.',
    'Nova at the keytar, ears flat, little cat-sound notes popping out.',
    'The child peeking under the keytar at a tiny switch marked CAT and STAR.',
    'A huge stage at dusk, the crowd wiggling all the way back to the swings.',
    'The park lights blinking out; the band frozen mid-song.',
    'Darkness, and the painted stars glowing on three shirts.',
    'The child singing into the dark, Dream and Nova joining in.',
    'A whole crowd holding up glow sticks like a field of tiny stars.',
    'The lights flickering on and the crowd waving to turn them off.',
    'Nova’s tail bumping the switch, the whole park shouting MROW.',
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
      ask: 'What color glow paint should {name} use for the stars on the band shirts?',
      options: [
        {
          icon: '🩷',
          label: 'Bright pink',
          line: '{name} paints bright pink stars on every shirt. They glow in the dark!',
        },
        {
          icon: '💚',
          label: 'Lime green',
          line: '{name} paints lime green stars on every shirt. They glow in the dark!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} start the song in the dark?',
      options: [
        {
          icon: '🤫',
          label: 'Whisper it softly',
          line: '{name} starts with a whisper, very soft and very brave.',
        },
        {
          icon: '👏',
          label: 'Clap the beat',
          line: '{name} claps the beat, clap, clap, slow and brave.',
        },
      ],
    },
  ],
} satisfies StarterStory;
