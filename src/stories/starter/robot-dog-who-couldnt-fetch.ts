import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A robot puppy! Woof-beep!',
  'Fetch! Oh, a shoe?',
  'A kite! A trumpet!',
  'A hat! A gnome!',
  '“Your dog takes things!”',
  '“That’s MY lost shoe!”',
  'Sprocket is a FINDER!',
  'Hooray! Lost things back!',
  '{name} hugs Sprocket. Amazing!',
  'Sniff, sniff! Found Pip!',
  'A badge for Sprocket!',
  'Fetch! My old ball!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s {name}’s birthday! There’s a big box. It has a robot puppy in it! His name is Sprocket. Woof-beep!',
  '{name} throws a ball. “Fetch!” Sprocket runs off. But he comes back with a shoe, not a ball!',
  '{name} throws the ball again. Sprocket brings back a kite! Next he brings back a trumpet!',
  'Then he brings a garden gnome. Then he brings the mayor’s hat! People run after him.',
  '“Your robot dog takes our things!” they say. {name} feels bad. “I’m so sorry!”',
  'Then a man looks at the shoe. “Wait! I lost that shoe last week! Your dog found it!”',
  'Nova the cat reads the tag on Sprocket. “It says he finds lost things. He’s not a fetching dog. He’s a FINDING dog!”',
  'So Sprocket was helping! Everyone gets their lost things back. Hooray!',
  '{name} hugs Sprocket. “You’re not broken. You’re amazing!”',
  'Then a little duck named Pip gets lost in the hedge maze. Sniff, sniff! Sprocket finds him!',
  'The mayor gives Sprocket a shiny badge. It says he is the best finder in town!',
  'At home, {name} throws a ball. “Fetch!” Sprocket brings back a ball. But it’s one that {name} lost last summer!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'For {name}’s birthday, there’s a big box with holes in it. Inside is a shiny robot puppy called Sprocket! “Woof-beep!”',
  'At the park, {name} throws a ball. “Fetch, Sprocket!” Sprocket zooms off, and comes back with a shoe. Not a ball. A shoe.',
  '{name} throws the ball again. Sprocket comes back with a kite. Then a trumpet. Then a teddy bear!',
  'Then he brings a garden gnome, and the mayor’s fancy hat! People run after him, waving their arms.',
  'A crowd gathers. “Your robot dog keeps taking things!” {name}’s face goes hot. “I’m so sorry!”',
  'Then a man in the crowd gasps. “Wait! That’s the shoe I lost last week!” A girl shouts, “And that’s my kite from last month!”',
  'Nova the cat reads the tiny label on Sprocket’s collar. “FINDER-9. Finds lost things.” He’s not a fetching dog. He’s a finding dog!',
  'Everyone gets their lost things back. The mayor gets his hat. The band gets its trumpet. Everybody cheers!',
  '{name} hugs Sprocket. “You’re not broken at all. You’re amazing at finding things!” Sprocket wags his metal tail.',
  'Then someone cries, “Little Pip the duckling is lost in the hedge maze!” Sprocket sniffs, beeps and zooms in, and comes out with Pip!',
  'The mayor pins a shiny badge on Sprocket: OFFICIAL FINDER OF STAR CITY. Sprocket beeps proudly.',
  'At home, {name} throws a ball over the fence. “Fetch?” Sprocket comes back with a ball, the one {name} lost last summer!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'For {name}’s birthday, there’s a big box with holes in the top. Inside is a shiny silver robot puppy with a glowing tail and floppy metal ears. His name is Sprocket! “Woof-beep!”',
  'At the park, {name} throws a red ball. “Fetch, Sprocket!” Sprocket zooms off in a blur, and comes back with… a shoe. Not a ball. A brown shoe.',
  '{name} throws the ball again. Sprocket zooms off and comes back with a kite. Then a shiny trumpet. Then a teddy bear with one eye. But never the red ball.',
  'Then he brings back a garden gnome, a pair of glasses and the mayor’s fancy top hat! People start running after him, waving their arms and shouting.',
  'Soon a crowd gathers around {name}. “Your robot dog keeps taking our things!” {name}’s face goes hot. “I’m so sorry! I don’t know why he’s doing it!”',
  'Then a man in the crowd gasps. “Wait a minute! That’s the shoe I lost last week!” A girl shouts, “And that’s my kite! It got stuck in a tree last month!”',
  'Nova the cat bends down and reads the tiny label on Sprocket’s collar. “FINDER-9. Finds lost things.” She laughs. “He’s not a fetching dog. He’s a finding dog!”',
  'So everyone gets their lost things back. The mayor gets his top hat. The band gets its trumpet. Grandma Rose gets her glasses. Everybody cheers for Sprocket!',
  '{name} hugs Sprocket tight. “You’re not broken at all. You were just doing your job. You’re amazing at finding things!” Sprocket wags his glowing tail so fast it hums.',
  'Then someone cries, “Help! Little Pip the duckling is lost in the hedge maze!” Sprocket sniffs the air, beeps three times, zooms into the maze, and comes trotting out with Pip on his back.',
  'The mayor pins a shiny gold badge on Sprocket’s collar: OFFICIAL FINDER OF STAR CITY. Sprocket beeps so proudly that his ears spin.',
  'Back home, {name} throws a ball over the fence, just to see. “Fetch?” Sprocket zooms off and comes back with a ball, the old blue one that {name} lost last summer! Finally, a ball!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'For {name}’s birthday, there’s a big box with holes in the top. Inside is a shiny silver robot puppy with a glowing tail and floppy metal ears that flip when he’s happy. His name is Sprocket! “Woof-beep!”',
  'At the park, {name} throws a red ball. “Fetch, Sprocket!” Sprocket zooms off in a blur, and comes back with… a shoe. Not a ball. A brown, slightly muddy shoe.',
  '{name} throws the ball again. Sprocket zooms off and comes back with a kite. Then a shiny trumpet. Then a teddy bear with one eye. But never, ever the red ball.',
  'Then he brings back a garden gnome, a pair of glasses and the mayor’s fancy top hat! People start running after him, waving their arms and shouting, “Hey! Come back!”',
  'Soon a crowd gathers around {name}. “Your robot dog keeps taking our things!” {name}’s face goes hot. “I’m so sorry! I don’t know why he’s doing it!”',
  'Then a man in the crowd gasps. “Wait a minute! That’s the shoe I lost last week!” A girl shouts, “And that’s my kite! It got stuck in a tree last month and I never got it down!”',
  'Nova the cat bends down and reads the tiny label on Sprocket’s collar. “FINDER-9. Finds lost things.” She laughs. “He’s not a fetching dog at all. He’s a finding dog!”',
  'So everyone gets their lost things back. The mayor gets his top hat. The band gets its trumpet. Grandma Rose gets her glasses, which she’d been looking for all over the house. Everybody cheers for Sprocket!',
  '{name} hugs Sprocket tight. “You’re not broken at all. You were just doing your job. You’re amazing at finding things!” Sprocket wags his glowing tail so fast it hums like a fan.',
  'Then someone cries, “Help! Little Pip the duckling is lost in the hedge maze!” Sprocket sniffs the air, beeps three times, zooms into the maze, and comes trotting out with Pip riding on his back.',
  'The mayor pins a shiny gold badge on Sprocket’s collar: OFFICIAL FINDER OF STAR CITY. Sprocket beeps so proudly that his floppy ears spin like propellers.',
  'Back home, {name} throws a ball over the fence, just to see. “Fetch?” Sprocket zooms off and comes back with a ball, the old blue one that {name} lost last summer! Finally, a ball!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'For {name}’s birthday, there’s a big box with holes in the top. Inside is a shiny silver robot puppy with a glowing tail and floppy metal ears that flip whenever he’s happy. His name is Sprocket! “Woof-beep!”',
  'At the park, {name} throws a red ball. “Fetch, Sprocket!” Sprocket zooms off in a silver blur, and comes back with… a shoe. Not a ball. A brown, slightly muddy shoe with a knot in the lace.',
  '{name} throws the ball again. Sprocket zooms off and comes back with a kite. Then a shiny trumpet. Then a teddy bear with one eye and a bow tie. But never, ever the red ball.',
  'Then he brings back a garden gnome, a pair of glasses and the mayor’s fancy top hat! People start running after him, waving their arms and shouting, “Hey! Come back here!”',
  'Soon a crowd gathers around {name}. “Your robot dog keeps taking our things!” {name}’s face goes hot. “I’m so sorry! I really don’t know why he’s doing it!”',
  'Then a man in the crowd gasps. “Wait a minute! That’s the shoe I lost last week!” A girl shouts, “And that’s my kite! It got stuck in a tree last month and I never got it down!”',
  'Nova the cat bends down and reads the tiny label on Sprocket’s collar. “FINDER-9. Finds lost things.” She laughs. “He’s not a fetching dog at all. He’s a finding dog! He thought we were playing ‘find what’s lost’!”',
  'So everyone gets their lost things back. The mayor gets his top hat. The band gets its trumpet. Grandma Rose gets her glasses, which she’d been looking for all over the house for days. Everybody cheers for Sprocket!',
  '{name} hugs Sprocket tight. “You’re not broken at all. You were just doing your job. You’re amazing at finding things!” Sprocket wags his glowing tail so fast it hums like a little fan.',
  'Then someone cries, “Help! Little Pip the duckling is lost in the hedge maze!” Sprocket sniffs the air, beeps three times, zooms into the maze, and comes trotting out with Pip riding happily on his back.',
  'The mayor pins a shiny gold badge on Sprocket’s collar: OFFICIAL FINDER OF STAR CITY. Sprocket beeps so proudly that his floppy ears spin round and round like propellers.',
  'Back home, {name} throws a ball over the fence, just to see what happens. “Fetch?” Sprocket zooms off and comes back with a ball, the old blue one that {name} lost last summer! Finally, a ball!',
];

export default {
  id: 'robot-dog-who-couldnt-fetch',
  title: 'The Robot Dog Who Couldn’t Fetch',
  mood: 'daytime',
  genre: 'robots',
  blurb:
    '{name}’s new robot puppy Sprocket brings back everything except the ball: a shoe, a trumpet, even the mayor’s hat. Then {name} finds out why.',
  lesson:
    'Something that seems “wrong” might be a special talent; look for what someone is good at.',
  artStyle:
    'Bright, funny galaxy picture-book art in glowing gouache: a sunny Star City park under a pale purple sky, a shiny silver robot puppy with a glowing tail and floppy metal ears, a growing pile of lost things (a muddy shoe, a kite, a trumpet, a gnome, a top hat, glasses), a hedge maze, a cheering crowd, motion lines and sparkles, joyful and warm. Nova is a fluffy grey cat with green eyes. The child wears a party hat at the start.',
  scenes: [
    'The child opening a big box with holes; a silver robot puppy popping out.',
    'The child throwing a red ball; Sprocket returning with a muddy shoe.',
    'Sprocket bringing a kite, a trumpet and a one-eyed teddy bear.',
    'Sprocket running off with a garden gnome and the mayor’s top hat; people chasing.',
    'A cross crowd around the child; the child apologizing.',
    'A man pointing at the shoe, a girl pointing at her kite, both surprised.',
    'Nova reading the FINDER-9 label on Sprocket’s collar.',
    'Everyone getting lost things back; the mayor with his hat; Grandma Rose with her glasses.',
    'The child hugging Sprocket; his glowing tail wagging.',
    'Sprocket trotting out of a hedge maze with Pip the duckling on his back.',
    'The mayor pinning a gold OFFICIAL FINDER badge on Sprocket.',
    'Sprocket returning with an old blue ball; the child delighted.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} teach Sprocket first: to sit, or to roll over?',
      options: [
        {
          icon: '🐕',
          label: 'Sit',
          line: '“Sit!” says {name}. Sprocket sits with a little clunk. Good dog!',
        },
        {
          icon: '🔄',
          label: 'Roll over',
          line: '“Roll over!” says {name}. Sprocket rolls over with a happy beep. Good dog!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} say to the crowd: “Let’s find out why!” or “I think he’s trying to tell us something”?',
      options: [
        {
          icon: '🔍',
          label: '“Let’s find out why!”',
          line: '“Let’s find out why he does it!” says {name}.',
        },
        {
          icon: '💡',
          label: '“He’s telling us something”',
          line: '“I think he’s trying to tell us something,” says {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
