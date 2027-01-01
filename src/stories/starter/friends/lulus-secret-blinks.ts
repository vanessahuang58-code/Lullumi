import type { PageTexts, StarterStory } from '../types';

// A blink-code book: Lulu and the child invent a secret firefly code, and the
// reader is asked to decode the blinks as the story goes.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lulu is a tiny firefly. Glow!',
  'Her voice is tiny. Her light is big!',
  'A secret code for {name}!',
  'Two blinks: I’m here!',
  'Blink, blink. What does it mean?',
  'Hic! Blink, blink, blink! {name} runs!',
  'Hic! Everyone runs! Giggle!',
  'Lulu feels silly.',
  'Dusk is lost!',
  'Blink, blink, blink! Come see!',
  'Hiccups? No! {name} knows!',
  'Follow the light!',
  'Glow, Lulu, glow!',
  'Dusk is safe!',
  'Hic-blink! Giggle!',
  'Long glow. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Lulu. She’s a firefly. That’s a bug with a light in its tail! She’s as small as a grain of rice.',
  'Lulu’s voice is so small that nobody can hear her talk. But everyone can see her light!',
  'Fireflies blink their lights on and off to say hello. Lulu wants to blink in a secret way that only {name} knows.',
  'Here are the other secret blinks. Two blinks mean “I’m here.” Three blinks mean “Come and see!” One long glow means “Goodnight.”',
  'Now you try it! Lulu goes blink, blink. That’s two blinks. What does it mean? Yes! It means “I’m here!”',
  'Then Lulu gets the hiccups. Every time she hiccups, her light blinks! Hic! Hic! Hic! That’s three blinks. So {name} runs over. “What is it?”',
  '“It’s nothing,” says Lulu. “I have the hiccups.” Hic! Hic! Hic! Now Luna and Dream come, too. They all laugh.',
  'But Lulu doesn’t laugh. She feels silly. “I won’t blink anymore,” she says. And she turns off her light.',
  'Then Lulu sees Dusk the moth, lost in the dark! There are tree roots all around. Dusk can’t find the way out.',
  'Lulu wants to get help, but she can’t shout. So she blinks her light. Blink, blink, blink! What does it mean? Yes! “Come and see!”',
  'Does Lulu have the hiccups again? {name} listens. There’s no “hic!” “She’s really calling us!” says {name}.',
  'Lulu blinks her light to show them where to go. Everyone follows her into the dark.',
  'Lulu makes her light as bright as she can. Now Dusk can see the way out! Dusk flies to the light and is safe!',
  '“I was lost, and your light helped me!” says Dusk. Now Lulu is so happy that she glows and glows.',
  'Now they have one more secret blink. Hic, hic, hic means “I have the hiccups!” Everyone laughs, and this time Lulu laughs, too.',
  'Now it’s late. Lulu does one long, slow glow. What does it mean? Yes! It means “Goodnight.” Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Lulu. She is a firefly, as small as a grain of rice, with a little light in her tail that glows soft and yellow.',
  'Lulu’s voice is tiny. When she talks, nobody hears her. But her light? Everybody sees her light.',
  'Every kind of firefly has its own blinking pattern, so other fireflies know who’s saying hello. Lulu wants a secret pattern just for {name}.',
  'So they make the rest of the secret code. Two blinks: I’m here. Three blinks: come and see! And one long, slow glow: goodnight.',
  'Now it’s your turn. Lulu blinks: blink, blink. What does it mean? That’s right: I’m here!',
  'Then Lulu gets the hiccups. Hic! Blink. Hic! Blink. Hic! Blink. Three blinks: come and see! {name} runs over. “What is it?” “Hic! Sorry. Just hiccups.”',
  'Hic-blink, blink, blink! Luna runs over. Hic-blink, blink, blink! Dream hops over. “Is there something to see?” “No… hic… sorry.” Everyone giggles.',
  'But Lulu feels silly. Her light goes dim. “Maybe I shouldn’t blink at all,” she says, in her tiny voice that nobody hears.',
  'Then, deep in the dark mangrove roots, Lulu sees something. It’s Dusk the moonmoth, lost and turning in circles. Dusk can’t find the way out.',
  'Lulu needs help. She can’t shout. So she blinks: blink, blink, blink. What does it mean? Come and see!',
  'Is it the hiccups again? Everyone wonders. But {name} looks closely and listens. No “hic.” “That’s a real one!” says {name}.',
  'Everyone follows Lulu’s light through the dark, twisty mangrove roots, blink by blink.',
  'Lulu glows brighter than she has ever glowed, lighting a little path through the roots. Dusk follows the light, all the way out. Safe!',
  '“You found me because you can blink!” says Dusk. Lulu glows so warm and bright, she nearly hiccups again.',
  'Now everyone in the mangrove knows Lulu’s code. And they’ve added one more: hic-blink, blink, blink means “Lulu has the hiccups again.” Everyone giggles, even Lulu.',
  'Lulu glows one long, slow glow at {name}’s window. What does it mean? That’s right. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Lulu. She is a firefly, as small as a grain of rice, with a little light in her tail that glows soft and yellow, like a tiny lantern.',
  'Lulu’s voice is very, very tiny. When she talks, nobody hears her, not even when she shouts. But her light? Everybody sees her light.',
  'Every kind of firefly has its own blinking pattern, so other fireflies know who is saying hello. Lulu wants a secret pattern of her own, just for {name}.',
  'So they make the rest of the secret code. Two blinks: I’m here. Three blinks: come and see! And one long, slow glow: goodnight.',
  'Now it’s your turn to read the code. Lulu blinks: blink, blink. What does it mean? That’s right: I’m here!',
  'Then Lulu gets the hiccups. Hic! Blink. Hic! Blink. Hic! Blink. Three blinks: come and see! {name} runs all the way over. “What is it?” “Hic! Sorry. Just hiccups.”',
  'Hic-blink, blink, blink! Luna the wolf pup runs over. Hic-blink, blink, blink! Dream the bunny hops over. “Is there something to see?” “No… hic… sorry.” Everyone giggles.',
  'But Lulu feels silly. Her light goes dim, dimmer than it has ever been. “Maybe I shouldn’t blink at all,” she says, in her tiny voice that nobody hears.',
  'Then, deep in the dark mangrove roots, Lulu sees something. It’s Dusk the moonmoth, lost and flying round in circles. Dusk can’t find the way out of the tangle.',
  'Lulu needs help, right now. She can’t shout. So she blinks: blink, blink, blink. What does it mean? Come and see!',
  'Is it the hiccups again? Everyone wonders. But {name} looks very closely, and listens very carefully. No “hic.” “That’s a real one!” says {name}.',
  'Everyone follows Lulu’s light through the dark, twisty mangrove roots, blink by blink by blink.',
  'Lulu glows brighter than she has ever glowed before, lighting a little golden path through the roots. Dusk follows the light, all the way out. Safe!',
  '“You found me because you can blink!” says Dusk. Lulu glows so warm and so bright that she very nearly hiccups again.',
  'Now everyone in the mangrove knows Lulu’s code. And they’ve added one more: hic-blink, blink, blink means “Lulu has the hiccups again.” Everyone giggles, even Lulu.',
  'Lulu glows one long, slow glow at {name}’s window. What does it mean? That’s right. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Lulu. She is a firefly, as small as a grain of rice, and she lives in the Lantern Mangrove, with a little light in her tail that glows soft and yellow, like a tiny lantern.',
  'Lulu’s voice is very, very tiny. When she talks, nobody hears her, not even when she shouts her loudest. But her light? Everybody sees her light, from far across the water.',
  'Every kind of firefly has its own blinking pattern, so other fireflies know exactly who is saying hello in the dark. Lulu wants a secret pattern of her own, just for {name}.',
  'So they make the rest of the secret code. Two blinks: I’m here. Three blinks: come and see! And one long, slow glow: goodnight.',
  'Now it’s your turn to read the secret code. Lulu blinks: blink, blink. What does it mean? That’s right: I’m here!',
  'Then Lulu gets the hiccups. Hic! Blink. Hic! Blink. Hic! Blink. Three blinks: come and see! {name} runs all the way over. “What is it, Lulu?” “Hic! Sorry. Just hiccups.”',
  'Hic-blink, blink, blink! Luna the wolf pup runs over. Hic-blink, blink, blink! Dream the bunny hops over. “Is there something to see?” “No… hic… sorry.” Everyone giggles and giggles.',
  'But Lulu feels silly. Her light goes dim, dimmer than it has ever been. “Maybe I shouldn’t blink at all,” she says, in her tiny voice that nobody can hear.',
  'Then, deep in the dark mangrove roots, Lulu sees something. It’s Dusk the moonmoth, lost and flying round and round in circles. Dusk can’t find the way out of the tangle.',
  'Lulu needs help, right now. She can’t shout, and nobody would hear her anyway. So she blinks: blink, blink, blink. What does it mean? Come and see!',
  'Is it the hiccups again? Everyone wonders. But {name} looks very closely, and listens very carefully. There is no “hic” at all. “That’s a real one!” says {name}.',
  'Everyone follows Lulu’s light through the dark, twisty mangrove roots, blink by blink by blink, carefully, one behind the other.',
  'Lulu glows brighter than she has ever glowed before, lighting a little golden path through the tangled roots. Dusk follows the light, all the way out. Safe!',
  '“You found me because you can blink!” says Dusk, hugging Lulu very gently. Lulu glows so warm and so bright that she very nearly hiccups again.',
  'Now everyone in the mangrove knows Lulu’s secret code. And they’ve added one more: hic-blink, blink, blink means “Lulu has the hiccups again.” Everyone giggles, even Lulu.',
  'Lulu glows one long, slow glow at {name}’s window. What does it mean? That’s right. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Lulu. She is a firefly, as small as a grain of rice, and she lives in the Lantern Mangrove, where the trees stand on tall roots in the water. In her tail is a little light that glows soft and yellow, like a tiny lantern.',
  'Lulu’s voice is very, very tiny. When she talks, nobody hears her, not even when she shouts her very loudest. But her light? Everybody sees her light, from far across the dark water.',
  'Every kind of firefly has its own blinking pattern, so other fireflies know exactly who is saying hello in the dark. Lulu wants a secret pattern of her very own, just for {name}.',
  'So they make the rest of the secret code. Two blinks: I’m here. Three blinks: come and see! And one long, slow glow: goodnight. They practice until they know it by heart.',
  'Now it’s your turn to read the secret code. Lulu blinks: blink, blink. What does it mean? That’s right: I’m here!',
  'Then Lulu gets the hiccups. Hic! Blink. Hic! Blink. Hic! Blink. Three blinks: come and see! {name} runs all the way over. “What is it, Lulu?” “Hic! Sorry. It’s just hiccups.”',
  'Hic-blink, blink, blink! Luna the wolf pup runs over. Hic-blink, blink, blink! Dream the bunny hops over. “Is there something to see?” “No… hic… sorry.” Everyone giggles and giggles and giggles.',
  'But Lulu feels silly. Her light goes dim, dimmer than it has ever been before. “Maybe I shouldn’t blink at all,” she says, in her tiny voice that nobody can hear.',
  'Then, deep in the dark mangrove roots, Lulu sees something. It’s Dusk the moonmoth, lost and flying round and round in circles. Dusk can’t find the way out of the twisty tangle of roots.',
  'Lulu needs help, right now. She can’t shout, and nobody would hear her anyway. So she blinks, as clearly as she can: blink, blink, blink. What does it mean? Come and see!',
  'Is it the hiccups again? Everyone wonders, and nobody moves. But {name} looks very closely, and listens very carefully. There is no “hic” at all. “That’s a real one!” says {name}.',
  'Everyone follows Lulu’s light through the dark, twisty mangrove roots, blink by blink by blink, carefully, one behind the other, nobody letting go.',
  'Lulu glows brighter than she has ever glowed before, lighting a little golden path through the tangled roots. Dusk follows the light, all the way out into the moonlight. Safe!',
  '“You found me because you can blink!” says Dusk, hugging Lulu very, very gently. Lulu glows so warm and so bright that she very nearly gets the hiccups all over again.',
  'Now everyone in the mangrove knows Lulu’s secret code. And they’ve added one more: hic-blink, blink, blink means “Lulu has the hiccups again.” Everyone giggles when they see it, especially Lulu.',
  'Lulu glows one long, slow glow at {name}’s window. What does it mean? That’s right. Goodnight, {name}.',
];

export default {
  id: 'lulus-secret-blinks',
  title: 'Lulu’s Secret Blinks',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Lulu the firefly’s voice is too tiny to hear, so she and {name} make a secret blinking code. Then Lulu gets the hiccups. Can you read the blinks and help find a lost friend?',
  lesson: 'Everyone has their own way to speak, and good friends learn to listen to it.',
  artStyle:
    'Glowing night mangrove picture-book art in soft watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode). Lulu is a tiny, round firefly with big friendly eyes and a soft yellow glowing tail. Blinks are drawn as little bursts of yellow light with small “blink” lettering, so the reader can count them; a little code key (1 blink, 2 blinks, 3 blinks, long glow) appears on page 4. The Lantern Mangrove: trees on tall roots over dark, still water, the moon reflected below. Friends: Luna (a grey wolf pup), Dream (a white bunny), Dusk (a small pale-green moonmoth with a lavender wing tip).',
  scenes: [
    'Tiny Lulu glowing beside a grain of rice for scale.',
    'Lulu talking with a tiny speech bubble; her big glow lighting the page.',
    'Different fireflies blinking different patterns over the water.',
    'A hand-drawn code key: 1 blink, 2 blinks, 3 blinks, a long glow.',
    'Lulu blinking twice; the reader invited to decode.',
    'Lulu hiccuping three blinks; the child running over.',
    'Luna and Dream rushing over; everyone giggling.',
    'Lulu’s light dimming, alone on a leaf.',
    'Dusk the moonmoth lost in tangled mangrove roots.',
    'Lulu blinking three times, very clearly.',
    'The child listening closely: no hiccup.',
    'A line of friends following Lulu’s blinks through the roots.',
    'A golden path of light; Dusk flying out.',
    'Dusk hugging Lulu.',
    'Friends laughing at a hic-blink.',
    'One long glow at the child’s window under the moon.',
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
      ask: 'Which blink should mean hello for Lulu and {name}: one quick blink, or a twinkly flicker?',
      options: [
        {
          icon: '✨',
          label: 'One quick blink',
          line: 'Lulu does one quick blink. “That means hello,” says {name}.',
        },
        {
          icon: '💫',
          label: 'A twinkly flicker',
          line: 'Lulu does a twinkly flicker. “That means hello,” says {name}.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} answer Lulu’s real call: blink a lantern twice, or call all the friends?',
      options: [
        {
          icon: '🏮',
          label: 'Blink a lantern twice',
          line: '{name} blinks a lantern twice: I’m here! Lulu blinks back.',
        },
        {
          icon: '📣',
          label: 'Call the friends',
          line: '“Lulu needs us!” calls {name}. “Follow the light!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
