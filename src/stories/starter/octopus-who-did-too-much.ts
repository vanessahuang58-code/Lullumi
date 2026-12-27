import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Eight arms! Yes, yes!',
  'Carry. Help. Tidy.',
  'Paint. Juggle. Wave.',
  'A party! Yes!',
  'Oops! Splat! Burn!',
  'A big knot! Help!',
  '{name} untangles.',
  'Ask for help.',
  'Breathe. One thing.',
  'Crab, Seahorse, Fish help!',
  'Party time!',
  'Rest, Ollie.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ollie is an octopus. He has eight arms! When someone asks for help, Ollie always says yes.',
  'So he carries shells, cleans up and bakes cakes, all at the same time!',
  'He paints with one arm. He juggles with two. He waves with one more!',
  'Today there’s a party. There are so many jobs to do! Ollie says yes to them all.',
  'His arms go too fast. The cake burns. The paint spills. Oops!',
  'Then all his arms get tangled up. Ollie is tied in a big knot! “Help!”',
  '{name}, Lumi and Dream swim over. They untangle him, one arm at a time.',
  '“You don’t have to do it all alone,” says {name}. “You can ask for help.”',
  'Ollie takes a slow breath. “I’ll do just one job,” he says. “I’ll bake the cake.”',
  'So Ollie asks his friends to help. Crab, Seahorse and Fish do the other jobs.',
  'The party is wonderful! Everyone helped a little bit.',
  'Now Ollie rests in a cozy shell. “One thing at a time is best,” he says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ollie the octopus has eight arms, and he says yes to everything anybody asks.',
  'He carries shells for Crab, tidies the reef and bakes kelp cakes, all at the same time.',
  'He paints Fish’s fins, juggles pearls and waves to his friends, all at once!',
  'It’s party day! “Can you decorate? Cook? Play music?” Ollie says, “Yes! Yes! Yes!”',
  'His arms go faster and faster. The cakes burn. The paint spills. The pearls go flying!',
  'Then Ollie ties himself in a big, tight knot. “Help!” he cries. He feels so tired.',
  '{name}, Lumi and Dream swim over in bubble helmets. “We’ll untangle you, one arm at a time,” says {name}.',
  '“I didn’t want to let anyone down,” sniffs Ollie. “You can ask for help,” says {name} kindly.',
  'Ollie takes a slow, bubbly breath. He picks just one job: the cake.',
  'Then he asks his friends. Crab decorates. Seahorse plays music. Ollie just bakes.',
  'The party is wonderful! Everyone helped a little bit, and everyone is happy.',
  'Ollie rests in a cozy shell. “One thing at a time feels much better,” he smiles.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Down in the coral reef lives Ollie the octopus. He has eight long, curly arms, and he says yes to everything anybody asks him. Yes, yes, yes!',
  'One morning, he carries shells for Crab, tidies up the seaweed, helps Seahorse with homework and bakes kelp cakes, all at the very same time.',
  'Then he paints stripes on Fish’s fins, juggles a pile of pearls, conducts the clam band and waves to his friends. Eight arms, eight jobs!',
  'Then he remembers: it’s party day! “Can you decorate? Can you cook? Can you play the music?” ask his friends. “Yes! Yes! Yes!” says Ollie.',
  'His arms go faster and faster and faster. The kelp cakes burn. The paint spills everywhere. The pearls go flying, and the band plays all the wrong notes!',
  'Then, oh no! Ollie gets so muddled that he ties all eight arms into one big, tight knot. “Help!” he cries. He feels tired and wobbly, and he wants to cry.',
  '{name}, Lumi the fox and Dream the bunny swim over in their bubble helmets. “Don’t worry, Ollie,” says {name}. “We’ll untangle you, one arm at a time.”',
  '“I just didn’t want to let anyone down,” sniffs Ollie. “You don’t have to do everything,” says {name} kindly. “You can say ‘not right now,’ and you can ask for help.”',
  'So Ollie takes a slow, deep breath, and lets it out in a long stream of bubbles. Then he picks just one job to do first: the party cake.',
  'Then he asks his friends for help. Crab hangs up the decorations. Seahorse plays the music. Fish blows up the balloons. And Ollie just bakes the cake.',
  'The party is wonderful! The cake is perfect, the music is lovely, and the reef looks beautiful. Everyone helped a little bit, and everyone is happy.',
  'Afterward, Ollie rests in a cozy shell, with one arm waving goodnight. “Doing one thing at a time,” he says with a big smile, “feels so much better.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Down in the bright coral reef lives Ollie the octopus. He has eight long, curly, purple arms, and he says yes to absolutely everything anybody asks him. Yes, yes, yes!',
  'One busy morning, he carries shells for Crab, tidies up the tangled seaweed, helps Seahorse with her homework and bakes a tray of kelp cakes, all at the very same time.',
  'Then he paints stripes on Fish’s fins, juggles a pile of shiny pearls, conducts the clam band and waves hello to his friends. Eight arms, eight jobs, and no rest at all!',
  'Then he remembers: it’s party day! “Can you decorate? Can you cook? Can you play the music?” ask his friends, one after another. “Yes! Yes! Yes!” says Ollie, every time.',
  'His arms go faster and faster and faster. The kelp cakes burn to a crisp. The paint spills all over the sand. The pearls go flying, and the clam band plays all the wrong notes!',
  'Then, oh no! Ollie gets so muddled that he ties all eight of his arms into one big, tight, wobbly knot. “Help!” he cries. He feels tired and dizzy, and he wants to cry.',
  '{name}, Lumi the fox and Dream the bunny swim over quickly in their bubble helmets. “Don’t worry, Ollie,” says {name} calmly. “We’ll untangle you, one arm at a time.”',
  '“I just didn’t want to let anyone down,” sniffs Ollie. “You don’t have to do everything, all by yourself,” says {name} kindly. “You can say ‘not right now,’ and you can ask for help.”',
  'So Ollie takes a slow, deep breath and lets it out in a long, wobbly stream of bubbles. Then he takes another. Then he picks just one job to do first: the party cake.',
  'Then he asks his friends for help. Crab hangs up the shell decorations. Seahorse plays the music. Fish blows up the bubble balloons. And Ollie just bakes the cake, slowly and carefully.',
  'The party is wonderful! The cake is perfect, the music is lovely, and the whole reef looks beautiful. Everyone helped a little bit, and that made everyone happy.',
  'Afterward, Ollie rests in a cozy shell, with just one arm waving goodnight to his friends. “Doing one thing at a time,” he says with a big, sleepy smile, “feels so much better.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Down in the bright, busy coral reef lives Ollie the octopus. He has eight long, curly, purple arms, and he says yes to absolutely everything that anybody asks him, however big or small. Yes, yes, yes! Ollie never says no.',
  'One busy morning, he carries shells for Crab, tidies up the tangled seaweed, helps Seahorse with her sums and bakes a tray of kelp cakes, all at the very same time, with a different arm for every job.',
  'Then he paints stripes on Fish’s fins, juggles a pile of shiny pearls, conducts the clam band with a twig and waves hello to everyone who swims past. Eight arms, eight jobs, and not one moment to rest!',
  'Then he suddenly remembers: it’s party day! “Ollie, can you decorate? Can you cook? Can you play the music?” ask his friends, one after another. “Yes! Yes! Yes!” says Ollie, every single time, without even stopping to think.',
  'His arms go faster and faster and faster, until they’re just a purple blur. The kelp cakes burn to a crisp. The paint spills all over the sand. The pearls go flying in every direction, and the clam band plays all the wrong notes!',
  'Then, oh no! Ollie gets so muddled that he ties all eight of his arms into one big, tight, wobbly knot, like a ball of wool. “Help!” he cries, floating helplessly. He feels tired and dizzy and overwhelmed, and he wants to cry.',
  '{name}, Lumi the fox and Dream the bunny swim over quickly in their round bubble helmets. “Don’t worry, Ollie,” says {name} calmly, “we’ll untangle you. Slowly. One arm at a time.” And that’s exactly what they do.',
  '“I just didn’t want to let anyone down,” sniffs Ollie, a little tear floating away. “You don’t have to do everything, all by yourself,” says {name} kindly. “It’s okay to say ‘not right now.’ And it’s okay to ask for help.”',
  'So Ollie takes a slow, deep breath and lets it out in a long, wobbly stream of bubbles. Then he takes another one, even slower. He feels a little calmer. Then he picks just one job to do first: the party cake.',
  'Then, for the very first time, he asks his friends for help. Crab hangs up the shell decorations. Seahorse plays the music. Fish blows up the bubble balloons. And Ollie just bakes the cake, slowly and carefully, with all eight arms.',
  'The party is wonderful! The cake is perfect, the music is lovely, and the whole reef looks more beautiful than ever before. Everyone helped a little bit, and somehow that made everyone happier, including Ollie.',
  'Afterward, Ollie curls up to rest in a cozy shell, with just one arm waving goodnight to his friends. “Doing one thing at a time,” he says with a big, sleepy smile, “and letting friends help, feels so much better.”',
];

export default {
  id: 'octopus-who-did-too-much',
  title: 'The Octopus Who Did Too Much',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Ollie the octopus has eight arms and says yes to everything: carrying, tidying, baking, painting, juggling, all at once. Then it’s party day, and Ollie says yes to every single job.',
  lesson:
    'We don’t have to do everything at once. It’s okay to slow down, say “not right now,” and ask for help.',
  artStyle:
    'Bright, playful underwater feelings picture-book art in luminous watercolor with exaggerated busy motion: a colorful coral reef, a friendly purple octopus named Ollie doing eight jobs at once (carrying shells, painting fish fins, juggling pearls, conducting a clam band, baking kelp cakes), burning cakes and spilled paint, Ollie tied in a big knot, the friends in round bubble helmets untangling him, a long stream of calming bubbles, a reef party with shell decorations and bubble balloons, Ollie resting in a cozy shell. Coral pink, sea turquoise, octopus purple and sandy gold. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Busy, then calm and warm.',
  scenes: [
    'Ollie the purple octopus in a coral reef, saying yes to everyone.',
    'Ollie carrying shells, tidying seaweed, helping Seahorse and baking kelp cakes at once.',
    'Ollie painting fish fins, juggling pearls, conducting a clam band and waving.',
    'Friends asking Ollie to decorate, cook and play music; Ollie saying yes, yes, yes.',
    'Chaos: burning cakes, spilled paint, flying pearls, a jumbled band.',
    'Ollie tied in one big knot, tired and wobbly, crying for help.',
    'The child, Lumi the orange fox and Dream the white bunny in bubble helmets untangling Ollie.',
    'Ollie sniffling; the child explaining kindly about asking for help.',
    'Ollie breathing out a long, calming stream of bubbles, choosing one job.',
    'Crab decorating, Seahorse playing music, Fish blowing bubble balloons, Ollie baking.',
    'A wonderful reef party with a perfect cake and everyone smiling.',
    'Ollie resting in a cozy shell, one arm waving goodnight.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'Which arm should {name} untangle first: the curly one, or the one with spots?',
      options: [
        {
          icon: '🌀',
          label: 'The curly one',
          line: '{name} starts with the curliest arm. Slowly, gently, it slides free.',
        },
        {
          icon: '🔵',
          label: 'The spotty one',
          line: '{name} starts with the spotty arm. Slowly, gently, it slides free.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} help at the party: blow bubble balloons, or dance with Seahorse?',
      options: [
        {
          icon: '🫧',
          label: 'Blow bubble balloons',
          line: '{name} blows bubble balloons with Fish, big and wobbly and shimmering.',
        },
        {
          icon: '💃',
          label: 'Dance with Seahorse',
          line: '{name} dances with Seahorse, swirling round and round to the music.',
        },
      ],
    },
  ],
} satisfies StarterStory;
