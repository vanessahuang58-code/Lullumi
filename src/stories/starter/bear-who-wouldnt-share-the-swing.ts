import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'At the park, under a big oak tree, there is one swing: the very best swing. And every single day, on that swing, sits Bruno, a big fluffy brown bear.',
  '{name}, Lumi the fox and Dream the bunny skip over. “Bruno, can we have a turn, please?” asks {name}. “NO!” says Bruno, hugging the ropes tight. “MINE!”',
  'So they wait. And wait. Some ducks waddle by. A snail slides past. Bruno doesn’t move at all. Dream’s ears droop. “That’s not fair,” she says.',
  'So they go and play in the sandbox instead. They build a big sand castle with towers and a moat, and fill the moat with water. They laugh and laugh.',
  'Then {name} looks back at Bruno. He’s swinging, but only a tiny bit, back and forth, slowly. Nobody is pushing him. Nobody is laughing with him. Bruno looks lonely.',
  '{name} walks over. “Bruno, why won’t you share?” Bruno looks at his paws. “Last time I got off, I never got another turn,” he says. “I waited all day.” Bruno isn’t mean. He’s worried.',
  '{name} has an idea. “Let’s take turns, and I promise everyone gets one. Each turn is ten big swings. And whoever is waiting gets to push!”',
  'Bruno thinks about it, and slowly nods. Lumi pushes Bruno, counting, “One, two, three…” Wheee! Bruno goes higher than ever before! Then it’s Lumi’s turn, and Bruno gets to push.',
  'Round and round the turns go. Pushing turns out to be fun too. Everyone sings counting songs. Bruno pushes Dream so happily that she swings up high enough to see over the oak tree!',
  'At sunset, Bruno smiles. “Same time tomorrow? I’ll push first!” And at the end of the line, a little squirrel asks, “My turn?” Bruno gives the tiniest, gentlest push. {name} laughs.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'At the park, under a big oak tree, there is just one swing: the very best swing in the world. And every single day, on that swing, sits Bruno, a big fluffy brown bear.',
  '{name}, Lumi the fox and Dream the bunny skip over. “Bruno, can we have a turn, please?” asks {name} politely. “NO!” says Bruno, hugging the ropes tight. “It’s MINE!”',
  'So they wait. And wait. And wait. Some ducks waddle by. A snail slides slowly past. Bruno doesn’t move at all. Dream’s ears droop. “That’s not fair,” she says quietly.',
  'So they go and play in the sandbox instead. They build a big sand castle with towers and a moat, and fill the moat with water from the pond. They laugh and laugh.',
  'Then {name} looks back at Bruno. He’s swinging, but only a tiny bit, back and forth, very slowly. Nobody is pushing him. Nobody is laughing with him. Bruno looks lonely.',
  '{name} walks over. “Bruno, why won’t you share the swing?” Bruno looks down at his paws. “Last time I got off, I never got another turn,” he says. “I waited all day.” Bruno isn’t mean. He’s worried.',
  '{name} has an idea. “Let’s take turns, and I promise everyone gets one, you too. Each turn is ten big swings. And whoever is waiting gets to push!”',
  'Bruno thinks about it, and slowly nods. Lumi pushes Bruno, counting, “One, two, three…” Wheee! Bruno goes higher than he’s ever gone before! Then it’s Lumi’s turn, and Bruno gets to push.',
  'Round and round the turns go. Pushing turns out to be fun too. Everyone sings counting songs. Bruno pushes Dream so happily that she swings up high enough to see right over the oak tree!',
  'At sunset, Bruno grins. “Same time tomorrow? I’ll push first!” And at the end of the line, a little squirrel asks, “My turn?” Bruno gives the tiniest, gentlest push. {name} laughs.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'At the park, under a big shady oak tree, there is just one swing: the very best swing in the whole world, with long ropes and a smooth wooden seat. And every single day, from morning to evening, on that swing sits Bruno, a big fluffy brown bear.',
  '{name}, Lumi the fox and Dream the bunny skip over, hoping for a turn. “Bruno, can we have a turn, please?” asks {name} politely. “NO!” says Bruno, hugging both ropes tight. “It’s MINE! All mine!”',
  'So they wait. And wait. And wait some more. A family of ducks waddles by. A snail slides slowly past, and even the snail gets bored. Bruno doesn’t move at all. Dream’s ears droop. “That’s not fair,” she says quietly.',
  'So they go and play in the sandbox instead. They build a big sand castle with four towers and a moat, and fill the moat with water from the pond, one bucket at a time. They laugh and laugh.',
  'Then {name} looks back at Bruno. He’s swinging, but only a tiny bit, back and forth, very slowly, his feet dragging in the dirt. Nobody is pushing him. Nobody is laughing with him. Bruno looks lonely.',
  '{name} walks over and sits on the grass beside him. “Bruno, why won’t you share the swing?” Bruno looks down at his paws. “Last time I got off, I never got another turn,” he says. “I waited all day.” Bruno isn’t mean at all. He’s worried.',
  '{name} has an idea. “Let’s take turns, and I promise everyone gets one, you too. Each turn is ten big swings. And here’s the best part: whoever is waiting gets to push!”',
  'Bruno thinks about it for a long time, and then slowly nods. Lumi pushes Bruno, counting out loud, “One, two, three…” Wheeee! Bruno goes higher than he’s ever gone before! Then it’s Lumi’s turn, and Bruno gets to push.',
  'Round and round the turns go. Pushing turns out to be just as fun as swinging. Everyone sings counting songs. Bruno pushes Dream so happily that she swings up high enough to see right over the top of the oak tree!',
  'At sunset, Bruno grins from ear to ear. “Same time tomorrow? I’ll push first!” And at the very end of the line, a little squirrel asks, “My turn?” Bruno gives the tiniest, gentlest push in the world. {name} laughs.',
];

export default {
  id: 'bear-who-wouldnt-share-the-swing',
  title: 'The Bear Who Wouldn’t Share the Swing',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Bruno the bear sits on the best swing in the park every single day and won’t let anyone else have a turn. You, Lumi and Dream find out why, and come up with a plan that makes it fun for everyone.',
  lesson:
    'Taking turns is easier when everyone trusts they’ll get one, and sharing can be even more fun than having.',
  artStyle:
    'Sunny, friendly park picture-book art with soft gouache and grassy textures: a big shady oak tree with one rope swing and a smooth wooden seat, a big fluffy brown bear named Bruno hugging the ropes, waddling ducks and a slow snail, a sandbox castle with four towers and a water moat, Bruno swinging slowly alone, friends taking turns pushing, Dream swinging high enough to see over the oak tree, a tiny squirrel getting a gentle push at sunset. Leafy greens, sunny yellows and warm browns, turning to a golden sunset. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Warm, fair and cheerful.',
  scenes: [
    'A sunny park: one rope swing under a big oak tree, with Bruno the big fluffy brown bear sitting on it.',
    'The child, Lumi the orange fox and Dream the white bunny asking politely; Bruno hugging the ropes saying no.',
    'The friends waiting as ducks waddle by and a snail slides past; Dream’s ears drooping.',
    'The friends building a sand castle with towers and a water moat, laughing.',
    'Bruno swinging slowly alone, feet dragging, looking lonely; the child looking back at him.',
    'The child sitting beside Bruno on the grass as he looks down at his paws.',
    'The child explaining a turn-taking idea with ten fingers held up.',
    'Lumi pushing Bruno high on the swing; Bruno delighted.',
    'Everyone taking turns and singing; Bruno pushing Dream so high she sees over the oak tree.',
    'Sunset: Bruno gently pushing a tiny squirrel on the swing; the child laughing.',
  ],
  text: {
    '2-3': {
      simple: [
        'The best swing!',
        '“Mine!” says Bruno.',
        'Wait, wait…',
        'Sand castle!',
        'Bruno is lonely.',
        'Bruno is worried.',
        'Take turns!',
        'Push! Wheee!',
        'Turn, turn, turn!',
        'Squirrel’s turn, {name}!',
      ],
      harder: [
        'Bruno sits on the swing.',
        '“No! Mine!” says Bruno.',
        'The friends wait and wait.',
        'They make a sand castle.',
        'Bruno swings all alone.',
        'He’s scared he won’t get another turn.',
        '{name} says, “Let’s take turns!”',
        'Lumi pushes Bruno up high!',
        'Everyone takes a turn!',
        'Bruno pushes a squirrel, {name}!',
      ],
      challenging: [
        'Bruno the bear sits on the best swing every day.',
        '“Can we have a turn?” “NO! MINE!” says Bruno.',
        'The friends wait and wait. Not fair!',
        'They build a sand castle and laugh.',
        'Bruno swings slowly. He looks lonely.',
        '“I’m worried I won’t get another turn,” he says.',
        '{name} says, “Ten swings each, then push!”',
        'Lumi pushes Bruno. Wheee! So high!',
        'Everyone takes turns. Pushing is fun too!',
        'Bruno gives a squirrel a tiny push, {name}!',
      ],
    },
    '4-5': {
      simple: [
        'There is just one swing at the park. Every day, Bruno the big bear sits on it. All day long!',
        '“Can we have a turn, please?” asks {name}. “NO!” says Bruno. “It’s MINE!”',
        '{name}, Lumi and Dream wait and wait. Bruno won’t get off. “That’s not fair,” says Dream.',
        'So they go and play in the sand. They build a big castle, and they laugh and laugh.',
        '{name} looks back at Bruno. He is all alone. He has nobody to push him, so he swings very slowly. He looks sad.',
        '“Why won’t you share?” asks {name}. “Last time I got off, I never got to go back on,” says Bruno.',
        'Now {name} understands! “Let’s take turns,” says {name}. “Everyone gets ten swings. Then you get to go again. And the ones who wait can push!”',
        'Bruno likes that. Lumi pushes him. Wheee! Bruno goes higher than ever! Then he gets off and pushes Lumi.',
        'They all take turns. Pushing is fun too! They sing songs while they wait.',
        'Then a tiny squirrel asks for a turn. Big Bruno gives it a very tiny push. {name} laughs!',
      ],
      harder: [
        'At the park, there is one swing under the oak tree. Every day, Bruno the big bear sits on it.',
        '“Bruno, can we have a turn, please?” asks {name}. “NO!” says Bruno, hugging the ropes. “MINE!”',
        'The friends wait and wait. Ducks waddle by. A snail slides past. Bruno doesn’t move. “Not fair,” says Dream.',
        'So they build a sand castle with towers and a moat. They laugh and laugh.',
        '{name} looks back. Bruno is swinging slowly, all alone. Nobody is pushing him. He looks lonely. Swinging is no fun alone.',
        '“Why won’t you share?” asks {name}. “Last time I got off, I never got another turn,” says Bruno.',
        '{name} has an idea. “Let’s take turns, and everyone gets one! Ten big swings, and whoever waits gets to push!”',
        'Bruno nods. Lumi pushes him, counting. Wheee! Bruno goes higher than ever! Then Bruno pushes Lumi.',
        'Round and round go the turns. Everyone sings. Bruno pushes Dream so high she sees over the tree!',
        '“Same time tomorrow?” says Bruno. Then a little squirrel asks for a turn, and Bruno gives a tiny push. {name} laughs! What a gentle bear!',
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
        'At the park, under a big shady oak tree, there is just one swing: the very best swing in the whole world, with long ropes and a smooth, polished wooden seat. And every single day, from breakfast time until the streetlights come on, on that swing sits Bruno, a big fluffy brown bear.',
        '{name}, Lumi the fox and Dream the bunny skip over, hoping very much for a turn. “Bruno, can we have a turn, please?” asks {name} politely. “NO!” says Bruno, hugging both ropes so tight his knuckles go pale. “It’s MINE! All mine!”',
        'So they wait. And wait. And wait some more. A whole family of ducks waddles by. A snail slides slowly past, and even the snail looks bored. Bruno doesn’t move a single inch. Dream’s ears droop. “That’s not fair,” she says quietly, and kicks a pebble.',
        'So they go and play in the sandbox instead. They build a magnificent sand castle with four towers and a moat, and fill the moat with water from the pond, one bucket at a time, splashing each other on purpose. They laugh and laugh.',
        'Then {name} looks back at Bruno. He’s swinging, but only a tiny bit, back and forth, very slowly, his big feet dragging in the dirt. Nobody is pushing him. Nobody is laughing with him. For someone with the best swing in the world, Bruno looks very lonely.',
        '{name} walks over and sits on the grass beside him. “Bruno, why won’t you share the swing?” Bruno looks down at his paws for a long time. “Last time I got off, I never got another turn,” he says. “I waited all day.” Bruno isn’t mean at all. He’s worried.',
        '{name} thinks hard and comes up with a plan. “Let’s take turns, and I promise everyone gets one, you too. Each turn is ten big swings, and we count them out loud. And here’s the best part: whoever is waiting gets to push!”',
        'Bruno thinks about it for a long, long time, and then slowly nods. Lumi pushes Bruno, counting out loud, “One, two, three…” Wheeee! With someone pushing, Bruno goes higher than he’s ever gone before! Then it’s Lumi’s turn, and Bruno gets to push.',
        'Round and round the turns go. Pushing turns out to be just as much fun as swinging. Everyone sings silly counting songs. Bruno pushes Dream so happily, and so enthusiastically, that she swings up high enough to see right over the top of the oak tree!',
        'At sunset, Bruno grins from ear to ear. “Same time tomorrow? I’ll push first!” And at the very end of the line, a little squirrel asks, “Excuse me, is it my turn?” Bruno gives the tiniest, gentlest push in the world. {name} laughs.',
      ],
    },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What should {name} add to the sand castle: a leaf flag on top, or a pebble path to the door?',
      options: [
        {
          icon: '🚩',
          label: 'A leaf flag',
          line: '{name} sticks a leaf flag on the tallest tower. It flutters bravely in the breeze.',
        },
        {
          icon: '🪨',
          label: 'A pebble path',
          line: '{name} lays a twisty pebble path to the castle door. A beetle walks right up it.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} sing while pushing: a counting song, or a silly bear song?',
      options: [
        {
          icon: '🔢',
          label: 'A counting song',
          line: '{name} sings, “One swing, two swings, three swings, wheee!” and everyone joins in.',
        },
        {
          icon: '🐻',
          label: 'A silly bear song',
          line: '{name} sings a silly song about a bear in pajamas. Bruno laughs so hard he snorts.',
        },
      ],
    },
  ],
} satisfies StarterStory;
