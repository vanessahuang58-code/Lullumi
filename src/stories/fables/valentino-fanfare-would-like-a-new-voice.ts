import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Say “Ooooh!”',
  'Echo grotto! AAAH-ah-ah!',
  'MAY-AWWW! Ears!',
  'Swoon! “Not FAIR!”',
  '“Tell Warblinda, {name}!”',
  'Say it! “Fizzle-feather!”',
  'POP! Swapped!',
  'Tweet… nobody looks.',
  'Stuck! Poor Mimsy.',
  'Say it backwards! POP!',
  'Tail up. Mimsy sings.',
  'Hooray! Bow!',
  'Content. Mostly. AAAH!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello, {name}! I’m Valentino. I’m a peacock. I have the biggest, prettiest tail! Look at it, and say “Ooooh!”',
  'I love to sing too. I sing in my cave. It makes my voice sound so nice! AAAH-ah-ah-ah!',
  'Then I sing outside. MAY-AWWW! Oh no! It sounds so bad out here. Don’t cover your ears!',
  'Mimsy is a tiny brown bird. She sings so well! I want to sing like that too. It’s not fair!',
  'Warblinda is a moose who does magic. She gave us all our gifts. “Your gift is your tail,” says Warblinda. But I want to swap!',
  'We can swap for one day! Mimsy gets my tail, and I get her voice. Say the magic words, {name}! “Fizzle-feather, wobble-song!”',
  'POP! Now I have her voice, and her little brown tail. And Mimsy has my big tail!',
  'I sing so well! But they all look at Mimsy’s big tail.',
  'Mimsy is shy. She doesn’t like it when they look at her. And now the tail is stuck in a hedge!',
  'We have to swap back! Say it backwards, {name}! “Song-wobble, feather-fizzle!” POP! Now I’m me again. Phew!',
  '{name} has an idea. I hold up my tail, and Mimsy hides behind it. Now she can sing!',
  'Everyone cheers for us! I bow. Mimsy looks out from behind my tail, and she smiles.',
  'My gift is my tail. Mimsy’s gift is her voice. That’s fine with me! Well, almost. AAAH-ah-ah!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Oh! A reader. Hello, {name}. I am Valentino Fanfare, the grandest bird in Glimmerglade. Look at my tail. Say “Ooooh!”',
  'I am also a wonderful singer. Come into my Echo Grotto. AAAH-ah-ah-ah! Gorgeous, isn’t it? Say “gorgeous.”',
  'Now outside, for the concert. MAY-AWWW! Don’t cover your ears, {name}! I saw that. It must be the grass.',
  'Then Mimsy the nightingale sings from the hedge, so sweetly that everyone sighs. I swoon onto a hedgehog. Not FAIR!',
  'Big Warblinda the moose keeps everyone’s gifts. “Your gift is your tail,” Warblinda says. Tell Warblinda, {name}! I want to swap!',
  '“Just for one day,” says Warblinda. Mimsy whispers, “I’d like a tail.” Now say it loudly: “Fizzle-feather, wobble-song!”',
  'POP! I have a sweet little voice and a stubby brown tail. Mimsy has my enormous, shimmering tail!',
  'I sing beautifully. Tweedle-oo! But nobody even looks at me. Everyone is staring at Mimsy’s tail.',
  'Mimsy hates being stared at. And now the giant tail is stuck in the hedge. “I can’t hide anywhere,” she sniffs.',
  'Stop laughing, {name}. Say it backwards, quickly! “Song-wobble, feather-fizzle!” POP! We’re ourselves again. Phew.',
  '{name} has an idea. I spread my tail like a shining curtain, and Mimsy sings behind it, safe and hidden.',
  'Everybody cheers! I take a bow. Mimsy peeks out with one wing and smiles. Up on the cloud, Warblinda nods.',
  'My tail is my gift. Mimsy’s voice is hers. I’m happy. Mostly. Now, excuse me. AAAH-ah-ah! Don’t tell Warblinda.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh! A reader. Hello, {name}. I am Valentino Fanfare, the grandest bird in all of Glimmerglade Gardens. Look at my tail. Go on, say “Ooooh!” Louder. Better.',
  'I am also a magnificent singer. Come into my Echo Grotto, where I practise. AAAH-ah-ah-ah-ah! Gorgeous, isn’t it? Say “gorgeous.” Thank you.',
  'Now outside, for the moonlight concert. MAY-AWWW! The snail hides in its shell. Don’t cover your ears, {name}! I saw that. It must be the grass. Grass is bad for singing.',
  'Then Mimsy Brownfeather the nightingale sings from the hedge, so sweetly that everyone sighs. When they turn to look, she squeaks and hides. I swoon onto a hedgehog. It’s not FAIR!',
  'Big Warblinda the moose keeps a book of everyone’s gifts, up on Cloudhump. “Your gift is your tail, Valentino,” Warblinda says kindly. Tell Warblinda, {name}! I want a swap!',
  '“Just for one day,” sighs Warblinda. Then Mimsy whispers, “I’d like to try a tail.” A swap! Now everyone say the swapping words, loudly: “Fizzle-feather, wobble-song!”',
  'POP! I open my beak, and out comes a sweet little voice. But my tail is short and brown and stubby. And Mimsy has my enormous, shimmering tail!',
  'I sing the most beautiful song ever sung. Tweedle-oo! But nobody even looks at me, a plain brown bird. Everyone is staring at Mimsy’s tail.',
  'Mimsy hates being stared at. And now the giant tail is stuck in her hedge, so she can’t fly or hide. “I only wanted to be looked at once,” she sniffs. “Not all the time.”',
  'Stop laughing, {name}, I can hear you. This is not going how I planned. Say it backwards, quickly! “Song-wobble, feather-fizzle!” POP! We’re ourselves again. Phew.',
  'Then {name} has an idea. At the concert, I spread my tail wide, like a shining stage curtain, and Mimsy sings behind it, safe and hidden and happy.',
  'Everybody cheers! I take a very deep bow. Mimsy peeks out with one wing and smiles. Up on her cloud, Big Warblinda nods, and the little birds in her antlers clap.',
  'Fine. My tail is my gift, and Mimsy’s voice is hers. I’m content. Mostly. Now, if you’ll excuse me… AAAH-ah-ah-ah! That’s the grotto. Please don’t tell Warblinda.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh! A reader. Hello, {name}. I am Valentino Fanfare, the grandest bird in all of Glimmerglade Gardens. Look at my tail. Go on, say “Ooooh!” Louder. Better. You may now say “Aaaah.”',
  'I am also a magnificent singer. Come into my Echo Grotto, where I practise every morning. AAAH-ah-ah-ah-ah! Hear how it rolls around the walls? Gorgeous. Say “gorgeous.” Thank you.',
  'Now outside, for the moonlight concert on the lawn. MAY-AWWW! The snail hides in its shell. Don’t cover your ears, {name}! I saw that. It must be the grass. Grass is terrible for singing.',
  'Then Mimsy Brownfeather the nightingale sings from the hedge, so sweetly that everyone sighs. When they turn to look, she squeaks and hides behind a leaf. I swoon onto a hedgehog. It’s not FAIR!',
  'Big Warblinda the moose keeps a giant book of everyone’s gifts, up on Cloudhump. “Everyone has their own gift, Valentino,” Warblinda says kindly. “Yours is your tail.” Tell Warblinda, {name}! I want a swap!',
  '“Very well. Just for one day,” sighs Warblinda. Then Mimsy whispers, “I’d like to try a tail.” She wants a swap too! Now everyone say the swapping words, nice and loud: “Fizzle-feather, wobble-song!”',
  'POP! I open my beak, and out comes a sweet, silvery little voice. But my tail is short and brown and stubby, like a worn-out paintbrush. And Mimsy has my enormous, shimmering tail!',
  'I sing the most beautiful song ever sung in Glimmerglade. Tweedle-oo! But nobody even looks at me, a plain brown bird on a branch. Everyone is staring at Mimsy’s tail.',
  'Poor Mimsy hates being stared at. And now the giant tail is stuck in her hedge, so she can’t fly, and she can’t hide. “I only wanted to be looked at once,” she sniffs. “Not all the time.”',
  'Stop laughing, {name}, I can hear you. This is not going how I planned. Say it backwards, quickly! Louder! “Song-wobble, feather-fizzle!” POP! We’re both ourselves again. Phew. Never again.',
  'Then {name} has a brilliant idea. At the concert, I spread my tail wide, like a shining stage curtain, and Mimsy sings behind it, safe and hidden and happy. Nobody has to choose.',
  'Everybody cheers! Even the snail comes out. I take a very deep bow. Mimsy peeks out with one wing and smiles. Up on her cloud, Big Warblinda nods, and the little birds in her antlers clap.',
  'Fine. My tail is my gift, and Mimsy’s voice is hers, and that is how it should be. I’m content. Mostly. Now, if you’ll excuse me… AAAH-ah-ah-ah! That’s just the grotto. Please don’t tell Warblinda.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Oh! A reader. Hello, {name}. I am Valentino Fanfare, the grandest bird in all of Glimmerglade Gardens. Look at my tail. Go on, say “Ooooh!” Louder. Much better. You may now say “Aaaah,” if you like.',
  'I am also a magnificent singer. Come into my Echo Grotto, the hollow rock where I practise every morning. AAAH-ah-ah-ah-ah! Hear how it rolls around the walls? Gorgeous. Say “gorgeous.” Thank you, I agree.',
  'Now outside, for the moonlight concert on the lawn. MAY-AWWW! The snail hides in its shell, and the rabbits fall over. Don’t cover your ears, {name}! I saw that. It must be the grass. Grass is terrible for singing.',
  'Then Mimsy Brownfeather the nightingale sings from the hedge, so sweetly that everyone sighs. When they turn to look, she squeaks and hides behind a leaf. I swoon dramatically onto a hedgehog. “Pardon me.” It’s not FAIR!',
  'Big Warblinda the moose keeps a giant book of everyone’s gifts, up on Cloudhump. “Everyone has their own gift, Valentino,” Warblinda says kindly, turning the pages. “Yours is your tail.” Tell Warblinda, {name}! I want a swap!',
  '“Very well. Just for one day,” sighs Warblinda. Then Mimsy whispers, very quietly, “I’d like to try a tail.” She wants a swap too! Now everyone say the swapping words, nice and loud, so it works: “Fizzle-feather, wobble-song!”',
  'POP! I open my beak, and out comes a sweet, silvery little voice. But my tail is short and brown and stubby, like a worn-out paintbrush. And Mimsy is wearing my enormous, shimmering tail, looking terrified.',
  'I sing the most beautiful song ever sung in Glimmerglade. Tweedle-oo! But nobody even glances at me, a plain brown bird on a plain brown branch. Everyone is staring and pointing at Mimsy’s tail instead.',
  'Poor Mimsy hates being stared at. And now the giant tail is stuck in her hedge, so she can’t fly, and she can’t hide. “I only wanted to be looked at once,” she sniffs. “Not all the time. Not like this.”',
  'Stop laughing, {name}, I can hear you perfectly well. This is not going how I planned. Say it backwards, quickly! Louder! “Song-wobble, feather-fizzle!” POP! We’re both ourselves again. Phew. Never, ever again.',
  'Then {name} has a brilliant idea, the best one in the whole book. At the concert, I spread my tail wide, like a shining stage curtain, and Mimsy sings behind it, safe and hidden and happy. Nobody has to choose.',
  'Everybody cheers! Even the snail comes out of its shell. I take a very deep, very long bow. Mimsy peeks out with one wing and smiles. Up on her cloud, Big Warblinda nods, and the little birds nesting in her antlers clap.',
  'Fine. You win. My tail is my gift, and Mimsy’s voice is hers, and that is exactly how it should be. I’m content. Mostly. Now, if you’ll excuse me for one moment… AAAH-ah-ah-ah! That’s just the grotto. Please don’t tell Warblinda.',
];

export default {
  id: 'valentino-fanfare-would-like-a-new-voice',
  title: 'Valentino Fanfare Would Like a New Voice, Please',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'star-on-stage'],
  source: { tale: 'The Peacock and Juno', origin: 'Aesop’s Fables (Townsend no. 210)' },
  blurb:
    'A peacock thinks he sings beautifully (in his echoey grotto, he does). Outside, it’s MAY-AWWW. So he needs {name} to shout the swapping words and trade his tail for a nightingale’s voice. What could possibly go wrong?',
  lesson: 'Everyone has their own gift. Be happy with yours instead of wishing for someone else’s.',
  artStyle:
    'Rich, glowing gouache with gold-leaf shimmer on the peacock’s feathers and soft dry-brush night skies, a theatrical look like a little stage, with the peacock often leaning right out at the reader as if the page were his. Palette: midnight teal, peacock blue and emerald, warm gold, moss green, with plain cocoa brown for the nightingale and the swapped stubby tail. Glimmerglade Gardens is a moonlit garden of clipped hedges, a lawn with lantern-lit chairs for the concert and a big hollow grey rock, the Echo Grotto, with sound-swirls drawn coming out of it. Cloudhump is a soft round cloud hill. Valentino Fanfare is a tall, elegant peacock with a vivid blue neck, a little crown of feather tufts, a huge shimmering green-and-gold tail full of eye spots, and a very dramatic way of standing: one wing on his forehead when he swoons. Mimsy Brownfeather is a tiny plain brown nightingale with a cream chest and big shy dark eyes who hides behind leaves. Big Warblinda is a huge, gentle brown moose with enormous antlers full of little nests of tiny birds, reading spectacles on her long nose and a giant gift book. After the swap Valentino has a stubby brown paintbrush tail and Mimsy struggles under the enormous shimmering one. A small snail with a stripy shell and a round hedgehog appear as the concert crowd.',
  scenes: [
    'Valentino the peacock leaning right out of the page at the reader, tail fanned wide, one wing pointing at it; the child in the corner saying “Ooooh.”',
    'Inside the Echo Grotto: Valentino singing with his beak wide open, big swirly echo lines bouncing off the rock walls.',
    'The moonlit lawn concert: Valentino singing MAY-AWWW in jagged letters; the snail ducking into its shell, rabbits covering ears, the child with hands over ears.',
    'Mimsy the tiny nightingale singing in the hedge with gentle musical notes; everyone sighing; Valentino swooning backwards onto a surprised hedgehog.',
    'Cloudhump: Big Warblinda the moose with spectacles and a giant gift book, little birds in her antlers; Valentino pleading; the child beside him.',
    'Warblinda lifting a hoof; shy Mimsy whispering; Valentino pointing straight out at the reader with the magic words in big curly letters.',
    'A big POP of sparkles: Valentino with a stubby brown tail and a tiny sweet note; Mimsy under his enormous shimmering tail, eyes wide.',
    'Valentino singing beautifully on a branch, totally ignored; a crowd all staring and pointing at Mimsy’s tail.',
    'Mimsy’s giant tail tangled in the hedge, Mimsy stuck and sad; Valentino looking at her, his face softening.',
    'Valentino flapping at the reader, shouting the backwards words; another POP; both birds back to normal, sighing with relief.',
    'The concert again: Valentino with his tail spread like a shining stage curtain; Mimsy singing happily behind it; the child grinning.',
    'The crowd cheering, the snail out of its shell; Valentino bowing low; Mimsy peeking out; Warblinda on her cloud nodding while antler birds clap.',
    'Valentino tiptoeing into the Echo Grotto with a finger-feather to his beak: shh; a little AAAH echo curling out.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Valentino wants a new voice. What should {name} tell Warblinda?',
      options: [
        {
          icon: '🔄',
          label: 'Let him swap!',
          line: '“Please let Valentino swap!” says {name}.',
        },
        {
          icon: '🤔',
          label: 'Are you sure?',
          line: '“Are you sure, Valentino?” asks {name}. I am VERY sure.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Mimsy is stuck and sad. What should {name} do?',
      options: [
        {
          icon: '🔙',
          label: 'Swap back!',
          line: '“Swap back!” says {name}. Yes. Fine. Agreed.',
        },
        {
          icon: '🌿',
          label: 'Help Mimsy first',
          line: '{name} unhooks the tail from the hedge.',
        },
      ],
    },
  ],
} satisfies StarterStory;
