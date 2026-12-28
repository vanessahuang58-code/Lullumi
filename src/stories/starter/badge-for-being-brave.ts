import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Badge day! Brave badge!',
  'Quillon curls up. Gulp.',
  'Stomp, stomp! Clap, clap!',
  'Dark cave. One, two…',
  'BRAVE! BRAVE! Echo!',
  'Whisper it. Brave, brave.',
  'Drip, drip. Three, four…',
  'Torch off… FREEZE!',
  'Glowworms! Ooh!',
  'One, two… lots!',
  'Brave badge! Brave badge!',
  'Brave with you, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'At the Pinecone Club, you can win badges. Mumford the bear gives them out. He’s very loud. “Today is the BRAVE badge!” he says.',
  'To get the badge, you have to walk into a dark cave. Quillon the hedgehog is scared. Quillon curls up into a ball.',
  '“Let’s make up a brave song!” says {name}. “Stomp, stomp! Clap, clap! I’ll be brave with you!”',
  'Now they’re at the cave. It’s very dark. When Quillon is scared, Quillon counts. “One step… two steps… three steps…”',
  'Mumford sings the brave song too. But he’s too loud! BRAVE! BRAVE! The sound bounces off the walls. Quillon curls up again.',
  '“Let’s sing it in a whisper,” says {name}. “Who’s brave?” Quillon uncurls a little. “We’re brave,” whispers Quillon.',
  'They walk in deeper. Drip, drip. Their flashlight shows them some wet, grey rocks. That’s all.',
  'Then {name} sees a tiny blue light, up high. “Turn off the flashlight,” says {name}. “And FREEZE!” Now it’s all dark. Everyone stands still.',
  'Look up! There are little lights all over! They look like stars. They’re glowworms! They’re bugs that make their own light!',
  'Quillon counts the lights. “One, two, three… one hundred… Lots! There are lots!” Quillon isn’t scared now.',
  'They all go back out. Mumford gives them their badges. “Brave badge!” shout {name} and Quillon.',
  'Mumford tries to sing the badge song quietly. But then… “BADGE!” Oh, Mumford!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the Pinecone Club, everyone earns badges. Mumford the bear sings the badge song very, very loudly. “Today’s badge,” he booms, “is the BRAVE badge!”',
  'To earn it, you walk to the end of Whispering Cave and see what glows there. Quillon the hedgehog curls up into a tight, prickly ball.',
  '{name} has an idea. “Let’s make a brave song!” Stomp, stomp! Clap, clap! One small step, then two! Brave, brave, side by side, I’ll be brave with you!',
  'At the mouth of the cave, it is very dark. When Quillon is nervous, Quillon counts things. “One step,” Quillon whispers. “Two steps…”',
  'Then Mumford joins in the song, much too loud. BRAVE! BRAVE! The cave shouts it back. BRAVE! BRAVE! BRAVE! Quillon curls up again.',
  '“Let’s whisper-sing,” says {name}. Stomp, stomp, clap, clap, very softly. “Who’s brave?” whispers {name}. “We’re brave,” whispers Quillon, uncurling.',
  'Deeper they go. Drip, drip. “Nine steps… ten steps…” Quillon’s counting becomes the beat of the song. The torch shows only wet, grey rocks.',
  'Then the torch flickers, and {name} sees a tiny blue speck. “Turn the torch off,” says {name}. Click. Darkness. “FREEZE!” Everyone stands still.',
  'Slowly, the whole ceiling begins to twinkle, blue and green, like a sky full of stars. Glowworms! They make their very own light.',
  'Quillon starts to count them. “One, two, three… forty… one hundred and…” Quillon stops. “Lots! There are lots!”',
  'Back outside, Mumford pins on the badges, one for Quillon and one for {name}. Everyone shouts, “Brave badge! Brave badge!”',
  '“Being brave was counting, singing and turning off the light,” says Quillon. Mumford sings the badge song quietly for once. Then, “BADGE!” Oh, Mumford.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the Pinecone Club, everyone earns badges for trying new things. Mumford the bear, who leads the club, sings the badge song very, very loudly. “Today’s badge,” he booms, “is the BRAVE badge!”',
  'To earn it, you walk to the end of Whispering Cave and find out what glows there. Quillon the hedgehog, who doesn’t like the dark one bit, curls up into a tight, prickly ball.',
  '{name} has an idea. “Let’s make a brave song!” Stomp, stomp! Clap, clap! One small step, then two! Brave, brave, side by side, I’ll be brave with you! Quillon peeks out.',
  'At the mouth of the cave, it is very dark and very quiet. When Quillon is nervous, Quillon counts things: buttons, leaves, prickles. “One step,” Quillon whispers. “Two steps…”',
  'Then Mumford joins in the song, much too loud, as usual. BRAVE! BRAVE! The cave shouts it right back at them. BRAVE! BRAVE! BRAVE! Quillon curls up into a ball again.',
  '“Let’s whisper-sing,” says {name}. Stomp, stomp, clap, clap, very softly now. “Who’s brave?” whispers {name}. “We’re brave,” whispers Quillon, slowly uncurling. Even Mumford whispers. Nearly.',
  'Deeper they go. Drip, drip. “Nine steps… ten steps…” Quillon’s counting becomes the beat of the song, and everyone steps in time. The torch shows only wet, grey rocks.',
  'Then the torch flickers, and in that blink, {name} sees a tiny blue speck. “Turn the torch off,” says {name}. Click. Total darkness. “FREEZE!” Everyone stands as still as statues.',
  'Slowly, the whole ceiling begins to twinkle, blue and green, like a sky full of tiny stars. Glowworms! They make their very own light, and you can only see it in the dark.',
  'Quillon starts to count them, of course. “One, two, three… forty… ninety… one hundred and…” Quillon stops and laughs. “Lots! There are lots and lots!”',
  'Back outside in the sunshine, Mumford pins on the badges, one for Quillon and one for {name}. Everyone stomps and claps and shouts, “Brave badge! Brave badge!”',
  '“Being brave was counting, singing and turning off the light,” says Quillon proudly. Mumford sings the badge song quietly, for once. Then he can’t help it. “BADGE!” Oh, Mumford.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the Pinecone Club, everyone earns badges for trying new things. Mumford the bear, who leads the club, sings the badge song every morning, very, very loudly. “Today’s badge,” he booms, “is the BRAVE badge!”',
  'To earn it, you walk to the end of Whispering Cave and find out what glows there. Quillon the hedgehog, who doesn’t like the dark one little bit, curls up into a tight, prickly ball and stays there.',
  '{name} has an idea. “Let’s make a brave song!” Stomp, stomp! Clap, clap! One small step, then two! Brave, brave, side by side, I’ll be brave with you! A little nose peeks out of the prickles.',
  'At the mouth of the cave, it is very dark and very quiet. When Quillon is nervous, Quillon counts things: buttons, leaves, prickles, anything. “One step,” Quillon whispers. “Two steps…”',
  'Then Mumford joins in the song, much too loud, as usual. BRAVE! BRAVE! The cave shouts it right back at them, bigger and booming. BRAVE! BRAVE! BRAVE! Quillon curls straight back into a ball.',
  '“Let’s whisper-sing,” says {name}. Stomp, stomp, clap, clap, very softly now. “Who’s brave?” whispers {name}. “We’re brave,” whispers Quillon, slowly uncurling. Even Mumford manages to whisper. Nearly.',
  'Deeper they go. Drip, drip, goes the water. “Nine steps… ten steps…” Quillon’s counting becomes the beat of the song, and everyone steps in time. The torch shows only wet, grey, ordinary rocks.',
  'Then the torch flickers, and in that tiny blink, {name} sees a speck of blue. “Turn the torch off,” says {name}. Click. Total darkness. “FREEZE!” Everyone stands as still as statues, not even breathing loudly.',
  'Slowly, the whole cave ceiling begins to twinkle, blue and green, like a sky full of tiny stars. Glowworms! They make their very own light, and you can only see it when it’s really dark.',
  'Quillon starts to count them, of course. “One, two, three… forty… ninety-nine… one hundred and…” Quillon stops and laughs out loud. “Lots! There are lots and lots and lots!”',
  'Back outside in the bright sunshine, Mumford pins on the shiny new badges, one for Quillon and one for {name}. Everyone stomps and claps and shouts together, “Brave badge! Brave badge!”',
  '“Being brave was counting, singing and turning off the light,” says Quillon proudly. Mumford sings the badge song quietly, for once, and it is lovely. Then he can’t help himself. “BADGE!” Oh, Mumford.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At the Pinecone Club, everyone earns badges for trying new things. Mumford the bear, who leads the club, sings the badge song every morning, very, very loudly, so loudly that the pinecones rattle. “Today’s badge,” he booms, “is the BRAVE badge!”',
  'To earn it, you walk to the end of Whispering Cave and find out what glows there. Quillon the hedgehog, who doesn’t like the dark one little bit, curls up into a tight, prickly ball and stays there, being a very worried pincushion.',
  '{name} has an idea. “Let’s make a brave song!” Stomp, stomp! Clap, clap! One small step, then two! Brave, brave, side by side, I’ll be brave with you! A little black nose peeks out of the prickles to listen.',
  'At the mouth of the cave, it is very dark and very quiet. Whenever Quillon is nervous, Quillon counts things: buttons, leaves, prickles, anything at all. “One step,” Quillon whispers into the dark. “Two steps…”',
  'Then Mumford joins in the song, much too loud, as usual. BRAVE! BRAVE! The cave shouts it right back at them, bigger and booming, bouncing off every wall. BRAVE! BRAVE! BRAVE! Quillon curls straight back into a ball.',
  '“Let’s whisper-sing,” says {name}. Stomp, stomp, clap, clap, very softly now, like mice dancing. “Who’s brave?” whispers {name}. “We’re brave,” whispers Quillon, slowly uncurling. Even Mumford manages to whisper. Very nearly.',
  'Deeper they go. Drip, drip, goes the water from the rocks above. “Nine steps… ten steps…” Quillon’s counting becomes the beat of the song, and everyone steps in time. The torch shows only wet, grey, ordinary rocks.',
  'Then the torch flickers, and in that tiny blink of dark, {name} sees a speck of blue. “Turn the torch off,” says {name}. Click. Total darkness. “FREEZE!” Everyone stands as still as statues, not even breathing loudly, not even Mumford.',
  'Slowly, the whole cave ceiling begins to twinkle, blue and green, like a sky full of tiny stars. Glowworms! These little creatures make their very own light, and you can only see it when it is really, truly dark.',
  'Quillon starts to count them, of course. “One, two, three… forty… ninety-nine… one hundred and…” Quillon stops and laughs out loud, and the cave laughs back, softly. “Lots! There are lots and lots and lots!”',
  'Back outside in the bright sunshine, Mumford pins on the shiny new badges, a little glowing star on each one, for Quillon and for {name}. Everyone stomps and claps and shouts together, “Brave badge! Brave badge!”',
  '“Being brave was counting, singing and turning off the light,” says Quillon proudly. Mumford sings the badge song quietly, for once, and it is the loveliest it has ever sounded. Then he can’t help himself. “BADGE!” Oh, Mumford.',
];

export default {
  id: 'badge-for-being-brave',
  title: 'The Badge for Being Brave',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'sing-along',
  touches: ['feelings-strategy', 'collect-them'],
  blurb:
    'At the Pinecone Club, today’s badge is for being brave, and Quillon the hedgehog is scared of the dark cave. {name} makes up a brave song, and together they find something wonderful.',
  lesson: 'Being brave can mean taking small steps together, singing softly, and trying.',
  artStyle:
    'Bold, cheerful flat-graphic illustration with crisp geometric shapes, big blocks of color and simple dot eyes, like a lively preschool sing-along book: pine-green hillside, a round wooden clubhouse with a pinecone sign, a felt badge board with colorful round badges. Mumford is a huge, soft brown bear in a green neckerchief with an open-mouthed singing face and musical notes bursting out of him; Quillon is a small, round hedgehog with a cream face and a tidy fan of prickles, often curled into a ball or counting on tiny fingers. Inside Whispering Cave everything turns deep navy and slate, with a yellow torch beam, until the torch goes off and the ceiling fills with hundreds of tiny blue-green glowing dots. Big lettering for BRAVE! and FREEZE! as part of the art. Joyful, rhythmic, reassuring.',
  scenes: [
    'Mumford the bear singing loudly in front of the Pinecone Club badge board.',
    'Quillon the hedgehog curled into a tight prickly ball.',
    '{name} stomping and clapping, Quillon peeking out.',
    'The dark mouth of Whispering Cave; Quillon counting steps.',
    'BRAVE! echoing off the cave walls; Quillon curled up again.',
    '{name} and Quillon whisper-singing, tiptoeing.',
    'Walking deeper in time, the torch showing wet grey rocks.',
    'Torch off; everyone frozen like statues in the dark.',
    'The cave ceiling twinkling blue and green with glowworms.',
    'Quillon counting the glowworms with tiny fingers, laughing.',
    'Mumford pinning shiny badges on {name} and Quillon in the sunshine.',
    'Mumford trying to sing quietly, then bursting out with BADGE!',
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
      ask: 'How should {name} and Quillon walk to the cave: holding hands, or marching in step?',
      options: [
        {
          icon: '🤝',
          label: 'Holding hands',
          line: '{name} holds Quillon’s small paw, and off they go.',
        },
        {
          icon: '🥁',
          label: 'Marching in step',
          line: 'Left, right! {name} and Quillon march in step.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} say hello to the glowworms: a tiny wave, or a whisper-song?',
      options: [
        {
          icon: '👋',
          label: 'A tiny wave',
          line: '{name} gives the glowworms a tiny wave.',
        },
        {
          icon: '🎵',
          label: 'A whisper-song',
          line: '{name} whisper-sings, “Hello, glowworms.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
