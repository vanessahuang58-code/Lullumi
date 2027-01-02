import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Super Nova! Captain Luna!',
  'The Hero Games! A gold cup!',
  '“Brains!” “No, muscles!” Hmph!',
  'Practice, practice, {name}!',
  'Luna saves a kitten. Yay!',
  'Nova fixes a robot. Yay!',
  'A baby whale is stuck!',
  'Together! Brains and muscles!',
  'Wiggle, wiggle. Free!',
  'Luna wins. “Well done!”',
  '“Let’s be a team.” Hug!',
  'The best team ever!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There are two superheroes in Star City. Super Nova the cat is super smart. Captain Luna the wolf pup is super strong.',
  'The Hero Games are coming! All the heroes will play. The winner will get a big gold cup.',
  '“I’ll win because I’m smart,” says Nova. “No, I’ll win because I’m strong!” says Luna. They’re so mad that they stop talking to each other.',
  '{name} is a hero, too, and so is Lumi the fox. They practice with Nova and with Luna every day!',
  'In the first game, there’s a kitten stuck on a tall tower. Luna is strong, so she lifts up a big ladder. Luna wins!',
  'Next, there’s a robot that won’t stop spinning. Nova is smart, so she knows how to fix it. Nova wins!',
  'Here’s the last game. But this one is real! A baby space whale is stuck in a net. “Help!” it cries.',
  'Luna pulls on the net, but it’s all in knots. Nova sees the knots, but she can’t lift the net. “You have to work together!” says {name}.',
  'So they do! Nova finds the big knot and unties it. Luna lifts up the net. The baby whale is free!',
  'Then the judges pick the winner. It’s Luna, by just one point! Nova is a little sad. But she says, “Good job, Luna. You worked so hard.”',
  'Luna gives her a hug. “I couldn’t save the whale without you,” she says. “I’m sorry we had a fight. Let’s be a team!”',
  'Now Nova, Luna, {name} and Lumi are all on one team. They’re called the Super Squad! And they all share the gold cup.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Star City has two superheroes. Super Nova the cat has a super brain. Captain Luna the wolf pup has super strength.',
  'One day, big news! The Galaxy Hero Games are coming, and the winner gets the shiny Golden Comet Cup.',
  '“Brains will win,” says Nova. “No, strength will win,” says Luna. They argue, and then they stop talking to each other.',
  'Hero {name} and Lumi the fox train with both of them. Nova practices puzzles. Luna practices lifting. Everyone works so hard!',
  'The first game: rescue a kitten from the tallest tower. This game needs strong arms. Luna lifts a ladder way up high and wins! Nova grumbles.',
  'The second game: fix a robot that is spinning in circles. This game needs a clever brain. Nova finds the loose wire and wins! Luna grumbles.',
  'The last game is a real emergency. A baby space whale is tangled in an old net, crying, “Help! Help!”',
  'Luna pulls, but the net is too tangled. Nova thinks, but she can’t lift it. {name} says, “You each know half the answer! This game needs a brain and strong arms, too.”',
  'So Nova finds the right knot, and Luna lifts it gently. Lumi sings to keep the whale calm. Wiggle, wiggle, free!',
  'The judges count. Luna wins by one point, because she practiced every morning. Nova feels a little sad. But she takes a breath and says, “Well done, Luna.”',
  'Luna hugs her. “I’m sorry I argued. I couldn’t have saved the whale without you. Let’s stop fighting and be a team!”',
  'So now Star City has the Super Squad: Nova, Luna, {name} and Lumi. And they share the cup, because they saved the whale together. Hooray!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Star City has two superheroes. Super Nova the cat has a super brain full of clever ideas. Captain Luna the wolf pup has super strength and a big, brave heart.',
  'One morning, Dream the bunny bounces into town with big news. “The Galaxy Hero Games are coming! The winner gets the shiny Golden Comet Cup!”',
  '“Easy,” says Nova. “Brains will win.” “No way,” says Luna. “Strength will win.” They argue and argue, and then they stop talking to each other altogether.',
  'Hero {name} and Lumi the fox train with both of them. Nova practices puzzles until midnight. Luna practices lifting before sunrise. Nobody cheats. They just work really, really hard.',
  'The first game: rescue a kitten stuck at the top of the tallest tower. Luna lifts a giant ladder up, up, up, and wins! Nova folds her arms and grumbles.',
  'The second game: fix a robot that is spinning in circles and beeping. Nova finds the one loose wire and wins! Now Luna folds her arms and grumbles.',
  'The last game isn’t a game at all. It’s a real emergency! A baby space whale is tangled in an old net floating in space, crying, “Help! Help me!”',
  'Luna pulls and pulls, but the net just gets tighter. Nova thinks and thinks, but she isn’t strong enough to lift it. {name} shouts, “Stop! You each have half of the answer!”',
  'So Nova studies the net and finds the one knot that holds it all together, and Luna lifts it very gently. Lumi sings a song to keep the whale calm. Wiggle, wiggle, wiggle, free!',
  'The judges add up the points. Luna wins by just one point, because she practiced every single morning. Nova feels a little sad, but she takes a big breath and says, “Well done, Luna. You earned it.”',
  'Luna walks over and gives Nova a hug. “I couldn’t have saved that whale without your brilliant brain. I’m sorry we argued. Let’s be a team.” Nova smiles. “Brains and strength together!”',
  'So now Star City has a brand-new Super Squad: Nova, Luna, {name} and Lumi. The Golden Comet Cup sits in their clubhouse, and they all take turns polishing it. Hooray!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Star City has two superheroes. Super Nova the cat has a super brain full of clever ideas and gadgets. Captain Luna the wolf pup has super strength and a big, brave heart.',
  'One morning, Dream the bunny bounces into town waving a poster. “Big news! The Galaxy Hero Games are coming! The winner gets the shiny Golden Comet Cup!”',
  '“Easy,” says Nova. “Brains will win.” “No way,” says Luna. “Strength will win.” They argue and argue, louder and louder, and then they stop talking to each other altogether.',
  'Hero {name} and Lumi the fox train with both of them. Nova practices puzzles until midnight. Luna practices lifting before sunrise. Nobody cheats and nobody plays tricks. They just work really, really hard.',
  'The first game: rescue a kitten stuck at the top of the tallest tower in Star City. Luna lifts a giant ladder up, up, up, and wins! Nova folds her arms and grumbles.',
  'The second game: fix a robot that is spinning in circles, beeping and blowing bubbles. Nova finds the one loose wire and wins! Now Luna folds her arms and grumbles.',
  'The last game isn’t a game at all. It’s a real emergency! A baby space whale is tangled in an old net floating among the stars, crying, “Help! Somebody help me!”',
  'Luna pulls and pulls, but the net just gets tighter. Nova thinks and thinks, but she isn’t strong enough to lift it. {name} shouts, “Stop! You each have half of the answer! Put your halves together!”',
  'So Nova studies the net and finds the one knot that holds it all together, and Luna lifts it very, very gently. Lumi sings a soft song to keep the whale calm. Wiggle, wiggle, wiggle, free!',
  'The judges add up the points. Luna wins by just one point, because she practiced every single morning. Nova feels a little sad, but she takes a big breath and says, “Well done, Luna. You really earned it.”',
  'Luna walks over and gives Nova a big hug. “I couldn’t have saved that whale without your brilliant brain. I’m sorry we argued. Let’s be a team.” Nova smiles. “Brains and strength, together!”',
  'So now Star City has a brand-new Super Squad: Nova, Luna, {name} and Lumi. The Golden Comet Cup sits in their clubhouse, and they all take turns polishing it. The baby whale visits every Sunday. Hooray!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Star City has two superheroes. Super Nova the cat has a super brain full of clever ideas and clicky gadgets. Captain Luna the wolf pup has super strength, a swishy red cape and a big, brave heart.',
  'One morning, Dream the bunny bounces into town waving a poster. “Big news! The Galaxy Hero Games are coming! The winner gets the shiny Golden Comet Cup, and their picture on the moon!”',
  '“Easy,” says Nova. “Brains will win.” “No way,” says Luna. “Strength will win.” They argue and argue, louder and louder, and then they stop talking to each other altogether, which is very awkward at lunch.',
  'Hero {name} and Lumi the fox train with both of them. Nova practices puzzles until midnight. Luna practices lifting before sunrise. Nobody cheats and nobody plays tricks on anybody. They just work really, really hard.',
  'The first game: rescue a kitten stuck at the top of the tallest tower in Star City. Luna lifts a giant ladder up, up, up, and wins! Nova folds her arms and grumbles under her breath.',
  'The second game: fix a robot that is spinning in circles, beeping and blowing bubbles out of its ears. Nova finds the one loose wire and wins! Now Luna folds her arms and grumbles under hers.',
  'The last game isn’t a game at all. It’s a real emergency! A baby space whale is tangled in an old net floating among the stars, crying, “Help! Somebody, please help me!”',
  'Luna pulls and pulls, but the net just gets tighter. Nova thinks and thinks, but she isn’t strong enough to lift it. {name} shouts, “Stop! You each have half of the answer! Put your halves together!”',
  'So Nova studies the net and finds the one knot that holds it all together, and Luna lifts it very, very gently, the way you lift a sleeping baby. Lumi sings a soft song to keep the whale calm. Wiggle, wiggle, wiggle, free!',
  'The judges add up the points. Luna wins by just one point, because she practiced every single morning. Nova feels a little sad, but she takes a big breath and says, “Well done, Luna. You really earned it.”',
  'Luna walks over and gives Nova a big hug. “I couldn’t have saved that whale without your brilliant brain. I’m sorry we argued. Winning isn’t much fun without my friend. Let’s be a team.” Nova smiles. “Brains and strength, together!”',
  'So now Star City has a brand-new Super Squad: Nova, Luna, {name} and Lumi. The Golden Comet Cup sits in their clubhouse, and they all take turns polishing it. The baby whale visits every Sunday for a splash. Hooray!',
];

export default {
  id: 'superheroes-who-couldnt-agree',
  title: 'The Superheroes Who Couldn’t Agree',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'Super Nova says brains win and Captain Luna says strength wins, until a baby space whale needs both, and Hero {name} helps two rivals become a team.',
  lesson:
    'Win by working hard, be a gracious winner and a good loser, and remember that friends are stronger together.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: a friendly Star City of rounded towers under a purple sky, capes and masks, a stadium on a moon, a baby space whale with freckles of stars, motion lines and sparkles, warm and joyful, never scary. Lumi is a small orange fox with a softly glowing tail and a tiny cape; Dream a white bunny with long ears; Nova a fluffy grey cat with green eyes, goggles and a gadget belt as Super Nova; Luna a small grey wolf pup with a glowing gold star on her head, with a silver cape as Captain Luna. The child wears a hero cape and mask.',
  scenes: [
    'Star City under a purple sky; Super Nova the grey cat with goggles and Captain Luna the grey wolf pup in her cape, striking hero poses.',
    'Dream the bunny waving a poster for the Galaxy Hero Games with the Golden Comet Cup.',
    'Nova and Luna arguing nose to nose, then turning their backs on each other.',
    'The child and Lumi in capes training with Nova (puzzles at night) and Luna (lifting at sunrise).',
    'Luna lifting a giant ladder to a kitten on the tallest tower; Nova grumbling.',
    'Nova fixing a robot that spins and blows bubbles; Luna grumbling.',
    'A baby space whale tangled in an old net among the stars, crying.',
    'Luna pulling and Nova thinking, both stuck; the child pointing at them both.',
    'Nova pointing to the key knot while Luna lifts gently; Lumi singing; the whale wriggling free.',
    'Judges holding up scores; Luna winning by one point; Nova congratulating her.',
    'Luna hugging Nova; both smiling.',
    'The Super Squad clubhouse with the Golden Comet Cup; the baby whale waving at the window.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What super move should Hero {name} practice: a super-speedy zoom, or a super-high jump?',
      options: [
        {
          icon: '💨',
          label: 'Speedy zoom',
          line: 'Hero {name} practices a super-speedy zoom, so fast that Lumi’s whiskers flap.',
        },
        {
          icon: '🦘',
          label: 'High jump',
          line: 'Hero {name} practices a super-high jump, boing, right over the clubhouse roof.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should Hero {name} help the scared baby whale while the others work: hold its fin, or tell it everything will be OK?',
      options: [
        {
          icon: '🤝',
          label: 'Hold its fin',
          line: 'Hero {name} gently holds the baby whale’s fin. The whale squeezes back.',
        },
        {
          icon: '💬',
          label: '“It will be OK”',
          line: '“It will be OK,” Hero {name} tells the baby whale. “My friends are the best helpers ever.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
