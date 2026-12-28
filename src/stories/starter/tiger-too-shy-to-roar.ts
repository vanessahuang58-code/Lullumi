import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'Tomo is a little tiger with orange stripes and a fluffy tail. Tomo is brave and quick and good at climbing. But Tomo has a secret: he’s too shy to roar. When he tries, out comes a tiny “mew.”',
  'Tonight is the Jungle Sing-Along, when every animal makes its biggest sound as the sun goes down. Everyone is excited. But Tomo hides in the tall grass, with his tail over his eyes.',
  '{name}, Lumi the fox and Dream the bunny find him there. “What’s wrong, Tomo?” asks {name}. “I’m too shy to roar,” whispers Tomo. “Everyone will look at me.”',
  '“Let’s practice,” says {name}. First, Tomo roars to a butterfly. “Mew.” The butterfly flutters her wings. “That was lovely,” she says kindly.',
  'Next, Tomo roars into a hollow coconut, where nobody can see. “Rrrr.” A little louder! Then he closes his eyes and pretends it’s only {name} listening. “RRRrrr!” Bigger!',
  'At sunset, the Sing-Along begins. The elephants trumpet. The monkeys hoot. The parrots squawk. Then it’s Tomo’s turn. Everyone looks at him. Tomo freezes. “Mew,” he says, and hides behind {name}.',
  'Then Lumi gasps. “Where’s Dream?” Dream followed a firefly into the tall grass, and now the grass is taller than her ears. “Dream!” everyone calls. But she can’t tell which way to go.',
  '{name} kneels beside Tomo. “Dream needs a sound big enough to follow,” says {name}. “You don’t have to roar for everyone. Just roar for Dream.”',
  'Tomo thinks only of Dream. He takes a deep, deep breath. “ROOOOAAAR!” It’s the biggest roar the jungle has ever heard. And hop, hop, hop, Dream follows the sound, right into Tomo’s paws.',
  'Everyone cheers. “What a roar!” Tomo is still a little bit shy, and that’s okay. Now he knows his big roar is inside him, for when it matters. And when he hiccups, out pops a tiny roar. Hic-rrr! {name} giggles.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'Tomo is a little tiger with orange stripes and a fluffy tail. Tomo is brave and quick and very good at climbing. But Tomo has a secret: he’s far too shy to roar. Whenever he tries, out comes a tiny “mew.”',
  'Tonight is the Jungle Sing-Along, when every animal makes its biggest sound as the sun goes down. Everyone is very excited. But Tomo hides in the tall grass, with his tail curled over his eyes.',
  '{name}, Lumi the fox and Dream the bunny find him there. “What’s wrong, Tomo?” asks {name}. “I’m too shy to roar,” whispers Tomo. “Everyone will look at me, and my roar is so small.”',
  '“Then let’s practice,” says {name}. First, Tomo roars to a butterfly on a flower. “Mew.” The butterfly flutters her bright wings. “That was lovely,” she says kindly.',
  'Next, Tomo roars into a hollow coconut, where nobody can see. “Rrrr.” A little louder! Then he closes his eyes and pretends that only {name} is listening. “RRRrrr!” Even bigger!',
  'At sunset, the Sing-Along begins. The elephants trumpet. The monkeys hoot. The parrots squawk. Then it’s Tomo’s turn. Everyone turns to look at him. Tomo freezes. “Mew,” he says, and hides behind {name}.',
  'Then Lumi gasps. “Where’s Dream?” Dream followed a firefly into the tall grass, and now the grass is taller than her ears. “Dream!” everyone calls. But Dream can’t tell which way to go.',
  '{name} kneels down beside Tomo. “Dream needs a sound big enough to follow,” says {name} softly. “You don’t have to roar for everyone. Just roar for Dream.”',
  'Tomo thinks only of Dream. He takes a deep, deep breath. “ROOOOAAAR!” It’s the biggest roar the jungle has ever heard. And hop, hop, hop, Dream follows the sound, right into Tomo’s paws.',
  'Everyone cheers. “What a roar!” Tomo is still a little bit shy, and that’s okay. Now he knows his big roar is inside him, ready for when it matters. And when he hiccups, out pops a tiny roar. Hic-rrr! {name} giggles.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'Tomo is a little tiger with bright orange stripes and a fluffy tail. Tomo is brave and quick and the best climber in the whole jungle. But Tomo has a secret that he has never told anyone: he’s far too shy to roar. Whenever he tries, out comes a tiny “mew,” like a kitten.',
  'Tonight is the Jungle Sing-Along, when every animal makes its very biggest sound as the sun goes down. Everyone has been practicing all week. But Tomo hides in the tall, swishy grass, with his tail curled over his eyes.',
  '{name}, Lumi the fox and Dream the bunny find him there. “What’s wrong, Tomo?” asks {name}. “I’m too shy to roar,” whispers Tomo. “Everyone will look at me, and my roar is so small. What if they laugh?”',
  '“Then let’s practice together,” says {name}. First, Tomo roars to a butterfly sitting on a flower. “Mew.” The butterfly flutters her bright blue wings. “That was lovely,” she says kindly. “Very gentle.”',
  'Next, Tomo roars into a hollow coconut, where nobody can see him. “Rrrr.” A little louder! Then he closes his eyes tight and pretends that only {name} is listening. “RRRrrr!” Even bigger! Tomo’s whiskers twitch with surprise.',
  'At sunset, the Sing-Along begins. The elephants trumpet. The monkeys hoot. The parrots squawk. Then it’s Tomo’s turn. Every single animal turns to look at him. Tomo’s legs feel wobbly, and he freezes. “Mew,” he says, and hides behind {name}.',
  'Then Lumi gasps. “Wait, where’s Dream?” Dream followed a twinkly firefly into the tall grass, and now the grass is taller than her ears, and the sky is getting dim. “Dream!” everyone calls. But Dream can’t tell which way to go.',
  '{name} kneels down beside Tomo. “Dream needs a sound big enough to follow,” says {name} softly. “You don’t have to roar for everyone, Tomo. You don’t have to be loud for the whole jungle. Just roar for Dream.”',
  'Tomo stops thinking about everyone looking. He thinks only of Dream. He takes a deep, deep breath. “ROOOOAAAR!” It’s the biggest roar the jungle has ever heard. And hop, hop, hop, Dream follows the sound, right into Tomo’s paws.',
  'Everyone cheers. “What a roar!” Tomo is still a little bit shy, and that’s perfectly okay. But now he knows his big roar is inside him, ready for when it really matters. And whenever he hiccups, out pops a tiny roar. Hic-rrr! {name} can’t stop giggling.',
];

export default {
  id: 'tiger-too-shy-to-roar',
  title: 'The Tiger Too Shy to Roar',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Tomo the little tiger is too shy to roar: whenever he tries, out comes a tiny “mew.” You, Lumi and Dream help him practice for the Jungle Sing-Along, but then Dream goes missing.',
  lesson:
    'Being shy is okay. Your brave voice is inside you, and it comes out when someone you love needs it.',
  artStyle:
    'Warm, gentle jungle picture-book art with soft gouache and swishy grass textures: a small orange tiger cub named Tomo with a fluffy tail, tall golden grass, a blue butterfly on a flower, a hollow coconut, a sunset sing-along with trumpeting elephants, hooting monkeys and squawking parrots, fireflies twinkling in the dusky grass, a huge joyful roar shown as rippling grass and leaves. Sunset oranges, jungle greens and soft dusky purples. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Tender, encouraging and warm.',
  scenes: [
    'A sunny jungle: Tomo the little tiger cub trying to roar and making a tiny mew.',
    'Animals getting ready for the sunset sing-along; Tomo hiding in tall grass with his tail over his eyes.',
    'The child, Lumi the orange fox and Dream the white bunny finding Tomo in the grass.',
    'Tomo roaring a tiny mew to a kind blue butterfly on a flower.',
    'Tomo roaring into a hollow coconut, then closing his eyes and roaring bigger as the child listens.',
    'The sunset sing-along: elephants, monkeys and parrots; Tomo frozen and hiding behind the child.',
    'Dream lost among tall dusky grass following a firefly; the friends calling for her.',
    'The child kneeling beside Tomo, talking to him softly.',
    'Tomo roaring a huge roar that ripples the grass; Dream hopping toward the sound into Tomo’s paws.',
    'Everyone cheering; Tomo smiling shyly, hiccupping a tiny roar; the child giggling.',
  ],
  text: {
    '2-3': {
      simple: [
        'Tomo says, “Mew.”',
        'Tomo hides.',
        'Hi, Tomo!',
        'Mew!',
        'Rrrr! Bigger!',
        'Oh no. Shy.',
        'Where’s Dream?',
        '“Roar for Dream!”',
        'ROAR! Dream!',
        'Yay, Tomo! Hi, {name}!',
      ],
      harder: [
        'Tomo is a shy little tiger.',
        'Tomo hides in the grass.',
        '“I’m too shy,” says Tomo.',
        'Tomo practices. Mew!',
        'Rrrr! A bit louder!',
        'Everyone looks. Tomo hides.',
        'Oh no! Dream is lost!',
        '{name} says, “Roar for Dream!”',
        'ROAR! Dream hops back!',
        'Hooray, Tomo! Hugs, {name}!',
      ],
      challenging: [
        'Tomo the tiger is too shy to roar. Mew!',
        'At the sing-along, Tomo hides in the grass.',
        '{name} finds Tomo. “I’m too shy,” he says.',
        'Tomo practices with a kind butterfly. Mew!',
        'He roars into a coconut. Rrrr! Louder!',
        'Everyone looks at Tomo. He hides behind {name}.',
        'Oh no! Dream is lost in the tall grass!',
        '“Just roar for Dream,” says {name}.',
        'ROOOAR! Dream follows the sound home!',
        'Everyone cheers! Hic-rrr! Tomo hiccups a roar.',
      ],
    },
    '4-5': {
      simple: [
        'Tomo is a little tiger. Tigers have a big roar. But Tomo is too shy. When he tries to roar, he just says, “Mew.”',
        'Tonight all the animals will sing and make their biggest sounds. Tomo doesn’t want to. He hides in the grass.',
        '{name}, Lumi and Dream find him. “I’m too shy,” whispers Tomo. “Everyone will look at me.”',
        '“You can practice with us,” says {name}. First, Tomo roars at a little butterfly. “Mew.” She likes it!',
        'Next, he roars into a coconut shell. That makes it sound bigger! “Rrrr!” He tries again. “RRRrrr!”',
        'Now it’s time to sing. The elephants go first. Then everyone looks at Tomo. He gets scared and hides.',
        'Oh no! Where is Dream? She went into the tall grass, and now she’s lost! She can’t see the way back.',
        '“If Dream hears a big sound, she can follow it,” says {name}. “You don’t have to roar for everyone. Just roar for Dream.”',
        'Tomo thinks about Dream. “ROOOAAAR!” It’s so loud that the grass shakes! Dream hears it. Hop, hop, hop! She’s back!',
        'Everyone cheers for Tomo! He’s still a little shy, and that’s okay. And now when he hiccups, a tiny roar comes out!',
      ],
      harder: [
        'Tomo is a little tiger who is brave and quick. But he’s too shy to roar. When he tries, he just says, “Mew.”',
        'Tonight is the Jungle Sing-Along, when every animal makes a big sound. But Tomo is too scared, so he hides in the tall grass.',
        '{name}, Lumi and Dream find him. “I’m too shy to roar,” whispers Tomo. “Everyone will look at me.” Poor Tomo!',
        '“Let’s practice,” says {name}. Tomo roars to a butterfly. “Mew.” “That was lovely,” she says.',
        'He roars into a hollow coconut, which makes it sound louder. “Rrrr!” Then he pretends only {name} is listening. “RRRrrr!” Bigger!',
        'At sunset, the elephants trumpet and the monkeys hoot. Then everyone looks at Tomo. He freezes and hides.',
        'Then Lumi gasps. Dream followed a firefly into the tall grass, and now she can’t find her way back!',
        '{name} kneels beside Tomo. “If Dream hears a big sound, she can follow it home. You don’t have to roar for everyone. Just roar for Dream.”',
        'Tomo thinks only of Dream. “ROOOOAAAR!” The grass shakes, and Dream hops toward the sound, safe!',
        'Everyone cheers. Tomo is still a bit shy, and that’s okay. And now when he hiccups, out pops a tiny roar!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'Tomo is a little tiger with bright orange stripes and a fluffy, swishy tail. Tomo is brave and quick and easily the best climber in the whole jungle. But Tomo has a secret that he has never told anyone: he’s far too shy to roar. Whenever he tries, out comes a tiny “mew,” like a sleepy kitten.',
        'Tonight is the Jungle Sing-Along, when every animal makes its very biggest sound as the sun goes down. Everyone has been practicing all week, and the jungle is buzzing with excitement. But Tomo hides in the tall, swishy grass, with his tail curled right over his eyes.',
        '{name}, Lumi the fox and Dream the bunny find him there. “What’s wrong, Tomo?” asks {name}, crouching down. “I’m too shy to roar,” whispers Tomo. “Everyone will look at me, and my roar is so small. What if they all laugh?”',
        '“Then let’s practice together, somewhere quiet,” says {name}. First, Tomo roars to a butterfly resting on a flower. “Mew.” The butterfly flutters her bright blue wings. “That was lovely,” she says kindly. “Very gentle. I liked it.”',
        'Next, Tomo roars into a hollow coconut, where nobody can see him. “Rrrr.” A little louder! Then he closes his eyes tight and pretends that only {name} is listening, nobody else in the world. “RRRrrr!” Even bigger! Tomo’s whiskers twitch with surprise.',
        'At sunset, the Sing-Along begins. The elephants trumpet. The monkeys hoot. The parrots squawk. Then it’s Tomo’s turn. Every single animal turns to look at him. Tomo’s legs feel wobbly, his tummy feels fluttery, and he freezes. “Mew,” he says, and hides behind {name}.',
        'Then Lumi gasps. “Wait, where’s Dream?” Dream followed a twinkly firefly into the tall grass, and now the grass is much taller than her ears, and the sky is getting dim. “Dream!” everyone calls. But all the voices are mixed up, and Dream can’t tell which way to go.',
        '{name} kneels down beside Tomo. “Dream needs a sound big enough to follow,” says {name} softly. “You don’t have to roar for everyone, Tomo. You don’t have to be loud for the whole jungle. Just roar for Dream.”',
        'Tomo stops thinking about everyone looking at him. He thinks only of Dream, alone in the grass. He takes a deep, deep breath, right down to his paws. “ROOOOAAAR!” It’s the biggest roar the jungle has ever heard. And hop, hop, hop, Dream follows the sound, right into Tomo’s paws.',
        'Everyone cheers. “What a roar!” Tomo is still a little bit shy, and that’s perfectly okay. But now he knows his big roar is inside him, ready for whenever it really matters. And whenever he hiccups, out pops a tiny roar. Hic-rrr! {name} can’t stop giggling.',
      ],
    },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What should {name} give Tomo to help him feel brave: a lucky leaf, or a cozy hug?',
      options: [
        {
          icon: '🍃',
          label: 'A lucky leaf',
          line: '{name} gives Tomo a shiny lucky leaf. He tucks it behind his ear and stands a bit taller.',
        },
        {
          icon: '🤗',
          label: 'A cozy hug',
          line: '{name} gives Tomo a big cozy hug. His fluttery tummy feels a little calmer.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} say to Tomo after he freezes: “It’s okay to be shy,” or “I’m proud of you for trying”?',
      options: [
        {
          icon: '💛',
          label: '“It’s okay to be shy”',
          line: '“It’s okay to be shy,” says {name}. Tomo peeks out and gives a tiny smile.',
        },
        {
          icon: '⭐',
          label: '“Proud of you”',
          line: '“I’m proud of you for trying,” says {name}. Tomo’s tail gives a happy little flick.',
        },
      ],
    },
  ],
} satisfies StarterStory;
