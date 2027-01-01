import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A shooting star! Wish!',
  'Boing! Dream hops so high!',
  'Zoom! Lift! Hear! Wow!',
  'Splash! Crash! Oops!',
  'Oh no! Pip floats away!',
  'Hop! Zoom! Lift! No good.',
  '“Stop! Let’s plan,” says {name}.',
  'Zoom, hold, listen, hop!',
  'BOING! Got you, Pip!',
  'Hooray! Pip is safe!',
  'The powers fizzle out.',
  'Wish for pancakes? Plop!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'One night, {name} sees a shooting star and makes a wish. “I wish that my friends had superpowers for one day!”',
  'The next morning, Dream the bunny does a little hop. BOING! She goes right over a tall building! The wish came true!',
  'Lumi the fox can run super fast. Luna the wolf pup is super strong. And Nova the cat can hear what people are thinking!',
  'But it’s hard to have superpowers! Dream lands in some water. Splash! Lumi runs too fast and gets all tangled up in the laundry.',
  'Later, there’s a parade with a whale balloon. Oh no! It floats away! A little duck named Pip is hanging on to the rope!',
  'Everyone tries to save Pip alone. But Dream hops too high. Lumi runs in circles. And Luna can’t reach.',
  '“Stop!” says {name}. “You can’t do it alone. But you can do it if you all work together. Let’s make a plan!”',
  'Lumi runs fast and gets a trampoline. Luna is strong, so she holds it still. Nova can hear Pip thinking. “Pip is getting tired! Hurry!”',
  '“Now, Dream!” says {name}. BOING! Dream hops way up high and catches Pip. They land on the trampoline. Pip is safe!',
  'Everyone cheers! They get the whale balloon back, too. Pip gives Dream a great big hug.',
  'When the sun goes down, the superpowers go away. The friends are a little sad. “You don’t need superpowers,” says {name}. “You’re already super!”',
  'Then Lumi sees one more shooting star. “I wish for pancakes!” Plop! A pancake falls out of the sky and lands on Luna’s head!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'One night, {name} sees a shooting star and makes a wish. “I wish my friends had superpowers, just for one day!”',
  'In the morning, Dream the bunny does a tiny hop, and BOING! She bounces right over the town hall! The wish came true!',
  'Lumi the fox can run super fast. Luna the wolf pup is super strong. And Nova the cat can hear what everyone is thinking! Having superpowers is going to be fun!',
  'Uh-oh. Dream lands in the fountain. Lumi zooms into a washing line and ends up wearing socks. Nova hears too many thoughts at once!',
  'Then, at the parade, the giant whale balloon breaks free and floats away, with little Pip the duckling hanging on to the rope!',
  'Everyone tries on their own. Dream hops too high. Luna can’t reach. Lumi runs round and round in circles. Nothing works!',
  '{name} holds up a hand. “Stop! Our powers work best together. Let’s make a plan.”',
  'Lumi zooms off for a trampoline. Luna holds it steady. Nova listens to Pip’s thoughts: “I’m tired. I can’t hold on much longer!”',
  '“Now, Dream!” Dream hops higher than ever. BOING! She catches Pip, and they bounce safely down onto the trampoline. Each of them did one part, and the plan worked!',
  'Everybody cheers! The whale balloon is tied down, and Pip gives Dream the biggest duckling hug.',
  'At sunset, the powers fizzle away. The friends look a little sad. “You were super before,” says {name}. “Kind, clever, strong and quick.”',
  'Then Lumi spots another shooting star. “I wish for pancakes!” Plop! A pancake lands right on Luna’s head.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'One night, {name} sees a shooting star zip across the sky and quickly makes a wish. “I wish my friends had superpowers, just for one day!” The star winks.',
  'In the morning, Dream the bunny does a tiny little hop, and BOING! She bounces right over the town hall, past a very surprised pigeon, and lands on the other side.',
  'Lumi the fox can suddenly run so fast that Lumi gets places before leaving. Luna the wolf pup is so strong she lifts the whole house to find a lost sock. And Nova the cat can hear everything everyone is thinking!',
  'Uh-oh. Dream lands SPLASH in the fountain. Lumi zooms straight into a washing line and comes out wearing six socks and a pair of pants. And Nova covers her ears. “Too many thoughts! Pancakes! Keys! Bathroom!”',
  'Then, at the Star City parade, the giant whale balloon snaps its rope and floats away, higher and higher, with little Pip the duckling hanging on to the end of the rope!',
  'Everyone tries to help on their own. Dream hops, but much too high. Luna stretches, but can’t reach. Lumi runs round and round in circles. Nothing works, and Pip is getting smaller in the sky.',
  '{name} holds up a hand. “Stop! Everyone stop! Our powers work best together. Let’s make a plan.” And everyone gathers round.',
  'Lumi zooms off and comes back in a flash with a trampoline. Luna holds it steady. Nova listens to Pip’s thoughts. “He’s tired. He can’t hold on much longer. Quick!”',
  '“Now, Dream!” shouts {name}. Dream hops higher than she has ever hopped. BOING! She catches Pip in her paws, and they bounce safely down, down, down onto the trampoline.',
  'Everybody cheers! Luna ties the whale balloon down tight, and little Pip gives Dream the biggest, fluffiest duckling hug.',
  'At sunset, the powers fizzle away like sparklers going out. The friends look a little sad. “You were super already,” says {name}. “Dream is brave, Nova is clever, Luna is strong and Lumi is quick. And together, you’re amazing.”',
  'Then Lumi spots another shooting star. “Ooh! I wish for… pancakes!” Plop! A big, warm pancake lands right on Luna’s head. Everyone laughs until their tummies hurt.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'One night, {name} sees a shooting star zip across the sky and quickly makes a wish. “I wish my friends had superpowers, just for one day!” The star seems to wink back.',
  'In the morning, Dream the bunny does a tiny little hop, and BOING! She bounces right over the town hall, past a very surprised pigeon, and lands on the other side with a thump.',
  'Lumi the fox can suddenly run so fast that Lumi gets places before leaving. Luna the wolf pup is so strong she lifts the whole house to find a lost sock. And Nova the cat can hear everything everyone is thinking!',
  'Uh-oh. Dream lands SPLASH in the fountain. Lumi zooms straight into a washing line and comes out wearing six socks and a pair of spotty pants. And Nova covers her ears. “Too many thoughts! Pancakes! Keys! Bathroom!”',
  'Then, at the Star City parade, the giant whale balloon snaps its rope and floats away, higher and higher, with little Pip the duckling hanging on to the very end of the rope!',
  'Everyone tries to help on their own. Dream hops, but much too high. Luna stretches, but can’t reach. Lumi runs round and round in dizzy circles. Nothing works, and Pip is getting smaller and smaller in the sky.',
  '{name} holds up a hand. “Stop! Everyone stop! Our powers work best together, not one at a time. Let’s make a plan.” And everyone gathers round in a huddle.',
  'Lumi zooms off and comes back in a flash with a trampoline. Luna holds it steady. Nova listens carefully to Pip’s thoughts. “He’s tired. He can’t hold on much longer. Quick!”',
  '“Now, Dream!” shouts {name}. Dream hops higher than she has ever hopped before. BOING! She catches Pip in her paws, and they bounce safely down, down, down onto the trampoline.',
  'Everybody cheers! Luna ties the whale balloon down tight to a lamppost, and little Pip gives Dream the biggest, fluffiest duckling hug in the world.',
  'At sunset, the powers fizzle away like sparklers going out. The friends look a little sad. “You were super already,” says {name}. “Dream is brave, Nova is clever, Luna is strong and Lumi is quick. And together, you’re amazing.”',
  'Then Lumi spots another shooting star. “Ooh! I wish for… pancakes!” Plop! A big, warm, syrupy pancake lands right on Luna’s head. Everyone laughs until their tummies hurt.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'One night, {name} sees a shooting star zip across the sky and quickly makes a wish. “I wish my friends had superpowers, just for one day!” The star seems to wink back, and then it’s gone.',
  'In the morning, Dream the bunny does a tiny little hop, and BOING! She bounces right over the town hall, past a very surprised pigeon, and lands on the other side with a thump and a giggle.',
  'Lumi the fox can suddenly run so fast that Lumi gets places before leaving. Luna the wolf pup is so strong she lifts the whole house to find a lost sock. And Nova the cat can hear everything everyone in town is thinking!',
  'Uh-oh. Dream lands SPLASH in the fountain. Lumi zooms straight into a washing line and comes out wearing six socks and a pair of spotty pants. And Nova covers her ears. “Too many thoughts! Pancakes! Keys! Bathroom! Is it lunch yet?”',
  'Then, at the Star City parade, the giant whale balloon snaps its rope and floats away, higher and higher, with little Pip the duckling hanging on to the very end of the rope with his beak!',
  'Everyone tries to help on their own. Dream hops, but much too high. Luna stretches, but can’t reach. Lumi runs round and round in dizzy circles. Nothing works, and Pip is getting smaller and smaller in the sky.',
  '{name} holds up a hand. “Stop! Everyone stop! Our powers work best together, not one at a time. Let’s make a plan.” And everyone gathers round in a tight huddle.',
  'Lumi zooms off and comes back in a flash with a big trampoline. Luna holds it perfectly steady. Nova listens carefully to Pip’s thoughts. “He’s tired. He can’t hold on much longer. Quick!”',
  '“Now, Dream!” shouts {name}. Dream crouches down and hops higher than she has ever hopped before. BOING! She catches Pip in her paws, and they bounce safely down, down, down onto the trampoline.',
  'Everybody cheers! Luna ties the whale balloon down tight to a lamppost, and little Pip gives Dream the biggest, fluffiest, most grateful duckling hug in the world.',
  'At sunset, the powers fizzle away like sparklers going out. The friends look a little sad. “You were super already,” says {name}. “Dream is brave, Nova is clever, Luna is strong and Lumi is quick. And together, you’re totally amazing.”',
  'Then Lumi spots another shooting star. “Ooh! I wish for… pancakes!” Plop! A big, warm, syrupy pancake lands right on top of Luna’s head. Everyone laughs until their tummies hurt.',
];

export default {
  id: 'super-pets-for-a-day',
  title: 'Super Pets for a Day',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    '{name} wishes on a shooting star and the friends wake up with superpowers, which is hilarious chaos until a runaway parade balloon needs them all at once.',
  lesson: 'Everyone has their own strengths, and we’re strongest when we plan and work together.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: Star City on parade day under a purple sky, a shooting star, a giant friendly whale parade balloon, a tiny duckling on its rope, a fountain, a washing line, a trampoline, super-power motion lines and sparkles, silly and joyful, never scary. Lumi is a small orange fox with a softly glowing tail; Dream a white bunny with long ears; Nova a fluffy grey cat with green eyes; Luna a small grey wolf pup with a glowing gold star on her head. The child is in pajamas at night and a little cape by day.',
  scenes: [
    'The child at a bedroom window wishing on a shooting star that winks.',
    'Dream bouncing high over the town hall past a surprised pigeon.',
    'Lumi zooming, Luna lifting a house, Nova hearing everyone’s thought bubbles.',
    'Silly chaos: Dream in the fountain, Lumi tangled in a washing line wearing socks, Nova covering her ears.',
    'The giant whale balloon floating away with Pip the duckling on its rope.',
    'Everyone trying alone: Dream hopping too high, Luna stretching, Lumi running in circles.',
    'The child holding up a hand; the friends in a huddle.',
    'Lumi with a trampoline, Luna holding it, Nova listening upward.',
    'Dream hopping up and catching Pip; bouncing down onto the trampoline.',
    'Cheers; the balloon tied down; Pip hugging Dream.',
    'Sunset; the powers fizzling like sparklers; the child hugging the friends.',
    'Another shooting star; a pancake landing on Luna’s head; everyone laughing.',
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
      ask: 'Which superpower would {name} most like to try: Dream’s giant hop, or Lumi’s super speed?',
      options: [
        {
          icon: '🐰',
          label: 'Giant hop',
          line: '{name} rides on Dream’s back for one giant hop. BOING! Wheee!',
        },
        {
          icon: '⚡',
          label: 'Super speed',
          line: '{name} holds on to Lumi for one super-speedy zoom. WHOOSH! Wheee!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} and the friends celebrate saving Pip: a parade dance, or a giant group hug?',
      options: [
        {
          icon: '🎉',
          label: 'Parade dance',
          line: '{name} leads a parade dance down the street, and the whole town joins in.',
        },
        {
          icon: '🤗',
          label: 'Group hug',
          line: '{name} pulls everyone into a giant group hug, with Pip squished in the middle.',
        },
      ],
    },
  ],
} satisfies StarterStory;
