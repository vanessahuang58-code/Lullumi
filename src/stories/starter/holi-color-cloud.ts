import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Holi! Colors!',
  'Pink. Green. Yellow.',
  'Puff! Happy Holi!',
  'A grey cloud.',
  'Rumble. Uh-oh.',
  'Sniff. Lonely cloud.',
  '{name} sees.',
  'Throw colors up!',
  'Whoosh! Puff!',
  'A rainbow cloud!',
  'Dance, dance!',
  'Pink edges! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s spring! Asha asks {name}, Lumi and Dream to come to Holi. It’s a party full of colors!',
  'There are bowls of soft, bright powder: pink, green, yellow and blue. You throw it in the air!',
  'Everyone throws the colors and laughs. “Happy Holi!” Now Lumi is pink, and Dream is green!',
  'Then a big grey cloud comes. Rumble!',
  'Oh no! If it rains, it will wash the colors away!',
  '“You are all so colorful,” says the cloud. “And I’m just grey. Nobody plays with me.”',
  '“The cloud isn’t mad,” says {name}. “It’s sad. It wants to play with us!”',
  'So everyone throws lots of color, way up high, all over the cloud!',
  'Whoosh! Now the cloud is pink, yellow, green and blue! It giggles!',
  'Then it rains. But now the rain is colorful too!',
  'Everyone dances in the colorful rain. The cloud dances too!',
  'And now the cloud comes back every spring to play at Holi.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s spring! {name}’s friend Asha invites {name}, Lumi and Dream to celebrate Holi, the festival of colors.',
  'There are bowls of bright color powder: pink, green, yellow and blue. And sweet treats too!',
  'Everyone throws colors and laughs. “Happy Holi!” Lumi turns pink. Dream turns green!',
  'Then a big grey cloud drifts over the garden. It frowns down at them. Rumble!',
  'Oh no. Is it going to rain? Everyone worries the rain will wash the colors away.',
  'Then the cloud sniffs. “You’re all so colorful,” it says, “and I’m just grey. Nobody plays with me.”',
  '{name} looks up. “The cloud isn’t grumpy,” says {name}. “It’s lonely. It wants to join in!”',
  '“Let’s share our colors!” says {name}. Everyone takes a big handful and throws it high.',
  'Whoosh! Puffs of pink, yellow, green and blue float up and cover the cloud. It giggles!',
  'Now it’s a rainbow cloud! It rains a gentle sprinkle of soft, colorful drops.',
  'Everyone dances in the colorful rain, and the drums play. The cloud dances too!',
  'The cloud stays a little pink at the edges. And every spring, it comes back for Holi.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s spring, and the flowers are blooming! {name}’s friend Asha invites {name}, Lumi the fox and Dream the bunny to celebrate Holi, the joyful festival of colors.',
  'In Asha’s garden there are big bowls of bright color powder: hot pink, leaf green, sunny yellow and sky blue. There are drums and music, and sweet, crumbly treats called gujiya.',
  'Everyone throws handfuls of color at each other, laughing. Puff! Puff! “Happy Holi!” Soon Lumi is bright pink, Dream is bright green, and {name} is every color at once!',
  'Then a big grey cloud drifts slowly over the garden, blocking the sunshine. It frowns down at everyone below. Rumble, rumble!',
  'Everyone stops. “Oh no,” says Asha. “Is it going to rain? The rain will wash all our colors away!” The drums go quiet.',
  'Then the cloud gives a big, wet sniff. “You’re all so bright and colorful,” it says sadly, “and I’m just plain grey. Nobody ever asks me to play.”',
  '{name} looks up at the cloud carefully. “The cloud isn’t grumpy,” says {name}. “It’s lonely! It just wants to join in the fun, like everyone else.”',
  '“Let’s share our colors with the cloud!” says {name}. So everyone grabs a big handful of powder, counts to three, and throws it high into the sky.',
  'Whoosh! Puffs of pink, yellow, green and blue float up and up and cover the cloud all over. The cloud starts to giggle. “That tickles!”',
  'Now it isn’t a grey cloud anymore. It’s a rainbow cloud! And it rains down a gentle sprinkle of soft, colorful drops, pink and yellow and blue.',
  'Everyone dances in the colorful rain, spinning and jumping, while the drums play again. And up above, the rainbow cloud dances too, swirling happily.',
  'The cloud stays a little bit pink around the edges, forever. And every spring, it floats back over Asha’s garden, just in time for Holi. Happy Holi, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s spring, and the flowers are blooming everywhere! {name}’s friend Asha invites {name}, Lumi the fox and Dream the bunny to celebrate Holi with her family, the joyful festival of colors.',
  'In Asha’s garden there are big bowls of bright color powder: hot pink, leaf green, sunny yellow and sky blue. There are drums and music, and plates of sweet, crumbly treats called gujiya.',
  'Everyone throws handfuls of color at each other, laughing and shouting. Puff! Puff! “Happy Holi!” Soon Lumi is bright pink, Dream is bright green, and {name} is every color at once, like a rainbow!',
  'Then a big, heavy grey cloud drifts slowly over the garden, blocking out the sunshine. It frowns down at everyone below. Rumble, rumble, rumble!',
  'Everyone stops still. “Oh no,” says Asha, looking up. “Is it going to rain? The rain will wash all our beautiful colors away!” The drums go quiet.',
  'Then the cloud gives a big, wet sniff. “You’re all so bright and colorful down there,” it says sadly, “and I’m just plain old grey. Nobody ever asks me to play.”',
  '{name} looks up at the cloud very carefully. “The cloud isn’t grumpy,” says {name}. “It’s lonely! It just wants to join in the fun, like everybody else.”',
  '“Let’s share our colors with the cloud!” says {name}. So everyone grabs a big handful of powder, counts to three together, and throws it as high as they can into the sky.',
  'Whoosh! Puffs of pink, yellow, green and blue float up and up and cover the cloud all over, like paint on a canvas. The cloud starts to giggle. “Hee hee! That tickles!”',
  'Now it isn’t a grey cloud anymore. It’s a rainbow cloud! And it rains down a gentle sprinkle of soft, colorful drops: pink and yellow and blue and green, warm as a bath.',
  'Everyone dances in the colorful rain, spinning and jumping and laughing, while the drums play again, even louder. And up above, the rainbow cloud dances too, swirling happily.',
  'The cloud stays a little bit pink around the edges, forever after. And every spring, it floats back over Asha’s garden, just in time for Holi. Happy Holi, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s spring, and the flowers are blooming everywhere you look! {name}’s friend Asha invites {name}, Lumi the fox and Dream the bunny to celebrate Holi with her family, the joyful festival of colors that welcomes the spring.',
  'In Asha’s garden there are big brass bowls of bright color powder: hot pink, leaf green, sunny yellow and sky blue. There are drums and music, and plates piled high with sweet, crumbly treats called gujiya, which Asha’s grandmother made.',
  'Everyone throws handfuls of color at each other, laughing and shouting and chasing. Puff! Puff! “Happy Holi!” Soon Lumi is bright pink from ears to tail, Dream is bright green, and {name} is every color at once, like a walking rainbow!',
  'Then a big, heavy grey cloud drifts slowly across the sky and stops right over the garden, blocking out the warm sunshine. It frowns down at everyone below. Rumble, rumble, rumble!',
  'Everyone stops still, hands full of powder. “Oh no,” says Asha, looking up anxiously. “Is it going to rain? The rain will wash all our beautiful colors away, and spoil Holi!” One by one, the drums go quiet.',
  'Then the cloud gives a big, wet, wobbly sniff. “You’re all so bright and colorful down there,” it says sadly, “and I’m just plain old grey, every single day. Nobody ever asks me to play.”',
  '{name} looks up at the cloud very carefully, at its droopy edges and its sad face. “The cloud isn’t being grumpy,” says {name}. “It’s lonely! It just wants to join in the fun, like everybody else.”',
  '“Let’s share our colors with the cloud!” says {name}. So everyone grabs the biggest handful of powder they can hold, counts to three together, and throws it as high as they possibly can into the sky.',
  'Whoosh! Great puffs of pink, yellow, green and blue float up and up and cover the cloud all over, like paint splashed on a canvas. The cloud starts to wriggle and giggle. “Hee hee hee! That tickles!”',
  'Now it isn’t a grey cloud anymore. It’s a magnificent rainbow cloud! And instead of a gloomy downpour, it rains a gentle sprinkle of soft, colorful drops: pink and yellow and blue and green, as warm as a bath.',
  'Everyone dances in the colorful rain, spinning and jumping and laughing, while the drums start up again, even louder than before. And up above them, the rainbow cloud dances too, swirling happily across the sky.',
  'The cloud stays a little bit pink around the edges, forever after. And every spring, it floats back over Asha’s garden, right on time, so that it never misses Holi again. Happy Holi, everyone. Happy Holi, {name}!',
];

export default {
  id: 'holi-color-cloud',
  title: 'The Holi Color Cloud',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'For Holi. Your friend Asha invites you to celebrate the festival of colors, with bowls of bright powder, drums and sweet gujiya. Then a big grey cloud drifts over and rumbles.',
  lesson:
    'Sharing joy is the best part of a celebration. Look closely: someone who seems grumpy may just be lonely.',
  artStyle:
    'Exuberant, joyful Holi picture-book art in vivid watercolor with powdery color bursts: a blooming spring garden, big brass bowls of bright color powder (hot pink, leaf green, sunny yellow, sky blue), drums and plates of crumbly gujiya, children and animals covered in color, a big droopy grey cloud with a sad face, clouds of color thrown high into the sky, the cloud becoming a giggling rainbow cloud, a gentle sprinkle of colorful rain, everyone dancing. Hot pink, saffron, turquoise and spring green. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Bright, happy and inclusive.',
  scenes: [
    'A blooming spring garden; Asha welcoming the child, Lumi the orange fox and Dream the white bunny to Holi.',
    'Brass bowls of bright color powder, drums and plates of gujiya.',
    'Everyone throwing colors; Lumi bright pink, Dream bright green, the child every color.',
    'A big grey cloud drifting over the garden, frowning and rumbling.',
    'Everyone looking up worriedly; the drums falling quiet.',
    'The grey cloud sniffing sadly, droopy at the edges.',
    'The child looking up thoughtfully, realizing the cloud is lonely.',
    'Everyone counting to three and throwing handfuls of color high into the sky.',
    'Puffs of pink, yellow, green and blue covering the giggling cloud.',
    'A rainbow cloud sprinkling soft colorful rain.',
    'Everyone dancing in the colorful rain; the rainbow cloud swirling above.',
    'A spring sky with the cloud, still pink at the edges, returning over the garden.',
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
      ask: 'Which color should {name} throw first: hot pink, or sky blue?',
      options: [
        {
          icon: '🩷',
          label: 'Hot pink',
          line: '{name} grabs a handful of hot pink and throws it high. Puff! A pink cloud!',
        },
        {
          icon: '🩵',
          label: 'Sky blue',
          line: '{name} grabs a handful of sky blue and throws it high. Puff! A blue cloud!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} shout up to the cloud: “Happy Holi!” or “Come and play!”?',
      options: [
        {
          icon: '🎉',
          label: '“Happy Holi!”',
          line: '“Happy Holi, cloud!” shouts {name}. “Happy Holi!” the cloud booms back, beaming.',
        },
        {
          icon: '💃',
          label: '“Come and play!”',
          line: '“Come and play with us!” shouts {name}. The cloud wiggles with joy.',
        },
      ],
    },
  ],
} satisfies StarterStory;
