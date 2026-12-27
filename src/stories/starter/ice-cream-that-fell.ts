import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ice cream, {name}!',
  'Buzz! SPLAT!',
  'Oh no… sad.',
  'A hug.',
  'Ants! Hooray!',
  'An ice cream castle!',
  'Thank you!',
  'A little giggle.',
  'Share, share.',
  'Ice cream hat!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} gets a big ice cream at the fair. It is the biggest one ever! Yum!',
  '{name} takes one lick. Then a bee buzzes by, and {name} jumps. SPLAT! The ice cream falls on the ground!',
  '{name} cries. It was such a good ice cream, and now it’s gone. {name} feels very, very sad.',
  'Lumi doesn’t say, “Don’t be sad.” Lumi just sits close and gives {name} a long hug.',
  'Then they hear tiny voices. “Hooray! Ice cream!” Lots and lots of little ants march up!',
  'The ants are so happy. They use the ice cream to build a castle! It has a slide made of chocolate.',
  'The ant queen climbs up on {name}’s shoe. “Thank you, {name}! This is the best present ever!”',
  '{name} giggles. The sad feeling is still there, but now it is small. There is a happy feeling next to it.',
  'Lumi has an ice cream too. “Do you want to share mine?” One lick for {name}. One lick for Lumi.',
  'Then Lumi trips. Oops! The ice cream flies up and lands on Dream’s head, like a little hat!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the summer fair, {name} gets the biggest ice cream ever: strawberry, chocolate and mint, with sprinkles.',
  '{name} takes one lick. Then a bee buzzes past. {name} jumps, and… SPLAT! It lands on the ground.',
  '{name}’s lip wobbles. Big tears come. The sad feeling feels as big as the Ferris wheel. “It’s not fair!”',
  'Lumi the fox doesn’t say “Don’t be sad.” Lumi just sits close and gives {name} a long hug.',
  'Then they hear tiny cheers. Hooray! A line of ants marches up, then a hundred, then a thousand!',
  'The ants build a castle out of the ice cream, with a chocolate slide and a mint swimming pool!',
  'The ant queen climbs onto {name}’s shoe. “Thank you for the best present ever! You’re our hero!”',
  '{name} giggles. The sad feeling is still there, but now it’s small, and a happy feeling is next to it.',
  'Lumi holds out an ice cream. “Want to share mine?” They take turns. One lick for {name}, one lick for Lumi.',
  'Then Lumi trips. The scoop flies up and lands on Dream the bunny’s head, like a hat! Dream licks her ears.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the summer fair, {name} picks the biggest ice cream in the whole world: a scoop of strawberry, a scoop of chocolate, a scoop of mint and rainbow sprinkles on top. It’s perfect.',
  '{name} takes one, single lick. Mmm! Then a bee buzzes right past {name}’s nose. {name} jumps, the cone wobbles and… SPLAT! All three scoops land on the ground.',
  '{name}’s lip wobbles, and big, hot tears roll down. The sad feeling is enormous, as big as the Ferris wheel. “It’s not fair!” {name} cries. “It was my favorite!”',
  'Lumi the fox doesn’t say “Don’t cry” or “It’s only ice cream.” Lumi just sits down close and gives {name} a long, warm hug. Dream holds {name}’s hand. Sometimes you just need to be sad for a bit.',
  'Then they hear the tiniest cheering. “Hooray! Hooray!” A line of ants comes marching up, then a hundred ants, then a thousand ants, all carrying tiny spoons.',
  'The ants get to work. They build a castle out of the three scoops, with a chocolate slide, a mint swimming pool and towers decorated with sprinkles. An ant band plays a tiny trumpet.',
  'The ant queen climbs right up onto {name}’s shoe and bows. “Thank you,” she squeaks, “for the best present our town has ever had! You’re our hero!” A thousand ants cheer.',
  '{name} giggles. It’s a small giggle, but it’s real. The sad feeling is still there, but it’s smaller now, and a happy feeling is sitting right next to it. Both at once!',
  'Lumi holds out a brand-new cone. “Want to share mine?” So they take turns. One lick for {name}, one lick for Lumi, and one tiny lick for Dream.',
  'Then Lumi trips over a tent rope. The scoop flies up into the air… and lands right on top of Dream’s head, like a hat! Dream licks the ice cream off her ears, and everyone laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the summer fair, {name} picks the biggest ice cream in the whole world: a scoop of strawberry, a scoop of chocolate, a scoop of mint and a mountain of rainbow sprinkles on top. It’s absolutely perfect.',
  '{name} takes one single, delicious lick. Mmm! Then a fat, fuzzy bee buzzes right past {name}’s nose. {name} jumps, the cone wobbles and wobbles and… SPLAT! All three scoops land on the dusty ground.',
  '{name}’s lip wobbles, and big, hot tears roll down. The sad feeling is enormous, as big as the Ferris wheel spinning behind them. “It’s not fair!” {name} cries. “It was my favorite, and I only had one lick!”',
  'Lumi the fox doesn’t say “Don’t cry” or “It’s only ice cream.” Lumi just sits down close and gives {name} a long, warm hug. Dream the bunny holds {name}’s hand. Sometimes you just need to be sad for a little while.',
  'Then they hear the tiniest cheering, from somewhere near their feet. “Hooray! Hooray!” A line of ants comes marching up, then a hundred ants, then a thousand ants, all carrying teeny tiny spoons.',
  'The ants get straight to work. They build a castle out of the three scoops, with a chocolate slide, a mint swimming pool and towers decorated with sprinkles. A little ant band plays a tiny trumpet. Toot-toot!',
  'The ant queen climbs right up onto {name}’s shoe and bows very low. “Thank you,” she squeaks, “for the best present our town has ever had! You’re our hero!” And a thousand ants cheer and wave their spoons.',
  '{name} giggles. It’s only a small giggle, but it’s a real one. The sad feeling is still there, but it’s smaller now, and a happy feeling is sitting right next to it. Both feelings at once! Who knew?',
  'Lumi holds out a brand-new cone with one scoop of vanilla. “Want to share mine?” So they take turns, all the way to the bottom. One lick for {name}, one lick for Lumi, and one tiny lick for Dream.',
  'Then Lumi trips over a tent rope. The scoop flies up into the air, spinning… and lands right on top of Dream’s head, like a hat! Dream reaches up and licks the ice cream off her own ears, and everyone laughs until their tummies hurt.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At the summer fair, among the music and the bright tents, {name} picks the biggest ice cream in the whole world: a scoop of strawberry, a scoop of chocolate, a scoop of mint and a mountain of rainbow sprinkles on top. It’s absolutely, completely perfect.',
  '{name} takes one single, delicious lick. Mmm! Then a fat, fuzzy bee buzzes right past {name}’s nose. {name} jumps, the cone wobbles, and wobbles, and wobbles some more… and SPLAT! All three scoops land on the dusty ground.',
  '{name}’s lip wobbles, and big, hot tears roll down. The sad feeling is enormous, as big as the Ferris wheel slowly spinning behind them. “It’s not fair!” {name} cries. “It was my favorite, and I only had one lick!”',
  'Lumi the fox doesn’t say “Don’t cry” or “It’s only ice cream.” Lumi just sits down close and gives {name} a long, warm, quiet hug. Dream the bunny holds {name}’s hand. Sometimes, when something goes wrong, you just need to be sad for a little while.',
  'Then they hear the tiniest cheering, from somewhere down near their feet. “Hooray! Hooray! Hooray!” A line of ants comes marching up, then a hundred ants, then a thousand ants, all carrying teeny tiny spoons and buckets.',
  'The ants get straight to work. They build a magnificent castle out of the three scoops, with a chocolate slide, a mint swimming pool and towers decorated with sprinkles like jewels. A little ant band strikes up a tune on a tiny trumpet. Toot-toot-toot!',
  'The ant queen climbs right up onto {name}’s shoe and bows very low, her crown wobbling. “Thank you,” she squeaks, “for the best present our town has ever, ever had! You’re our hero!” And a thousand ants cheer and wave their spoons in the air.',
  '{name} giggles. It’s only a small giggle, but it’s a real one. The sad feeling is still there, but it’s smaller now, and a happy feeling is sitting right next to it, like two friends on a bench. Both feelings at once! Who knew that could happen?',
  'Lumi holds out a brand-new cone with one big scoop of vanilla. “Want to share mine?” So they take turns, all the way down to the crunchy bottom. One lick for {name}, one lick for Lumi, and one tiny lick for Dream.',
  'Then Lumi trips over a tent rope. The scoop flies up into the air, spinning like a planet… and lands right on top of Dream’s head, like a fancy hat! Dream reaches up and licks the ice cream off her own long ears, and everyone laughs until their tummies hurt.',
];

export default {
  id: 'ice-cream-that-fell',
  title: 'The Ice Cream That Fell',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'At the summer fair, {name} gets the biggest ice cream in the world, takes one lick, and… SPLAT! But {name}’s terrible, sad moment turns out to be the best day ever for somebody else.',
  lesson:
    'It’s okay to feel sad when things go wrong, and sad and happy feelings can sit side by side.',
  artStyle:
    'Bright, tender picture-book art in summery watercolor and colored pencil with dramatic changes of scale: a sunny summer fair with striped tents and a big Ferris wheel, a towering triple-scoop ice cream (strawberry, chocolate, mint, rainbow sprinkles), a fuzzy bee, a big SPLAT on dusty ground, a tearful child hugged by friends, then a close-up ant’s-eye world where a thousand ants build a castle of ice cream with a chocolate slide, mint pool and sprinkle towers, an ant band with a tiny trumpet, an ant queen bowing on a shoe, and a scoop landing on a bunny’s head like a hat. Strawberry pink, mint green, chocolate brown, sunny yellow. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Warm, funny and clear.',
  scenes: [
    'A sunny summer fair with striped tents and a Ferris wheel; the child holding a towering triple-scoop ice cream; Lumi the orange fox and Dream the white bunny nearby.',
    'A fuzzy bee buzzing past; the child jumping; the scoops falling SPLAT.',
    'The child crying, the Ferris wheel huge behind.',
    'Lumi hugging the child; Dream holding the child’s hand.',
    'A long line of tiny ants with spoons marching toward the fallen ice cream.',
    'An ant’s-eye view: an ice cream castle with a chocolate slide, mint pool and sprinkle towers; an ant band.',
    'The ant queen bowing on the child’s shoe; a thousand ants cheering.',
    'The child giggling through drying tears.',
    'The child and Lumi sharing a vanilla cone, taking turns.',
    'Lumi tripping; a scoop landing on Dream’s head like a hat; everyone laughing.',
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
      ask: 'What would help {name} most right now: a quiet hug, or holding a soft paw?',
      options: [
        {
          icon: '🤗',
          label: 'A quiet hug',
          line: '{name} leans in for a quiet hug. It’s okay to be sad.',
        },
        {
          icon: '🐾',
          label: 'A soft paw',
          line: '{name} holds a soft paw tight. It’s okay to be sad.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Which part of the ant castle should {name} look at: the chocolate slide, or the mint pool?',
      options: [
        {
          icon: '🍫',
          label: 'The chocolate slide',
          line: '{name} watches tiny ants zoom down the chocolate slide. Wheee!',
        },
        {
          icon: '🌿',
          label: 'The mint pool',
          line: '{name} watches tiny ants splash in the mint pool. Splish!',
        },
      ],
    },
  ],
} satisfies StarterStory;
