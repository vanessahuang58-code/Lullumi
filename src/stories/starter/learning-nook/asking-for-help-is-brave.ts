import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about asking for help, guided by Lumi the fox, who
// likes to do everything alone and finds asking hard: everyone needs help
// sometimes, even astronauts, who rely on a whole team on the ground, and
// doctors, who ask other doctors; animals help each other: geese fly in a V
// and take turns at the front, ants carry big loads together, meerkats take
// turns keeping watch; trusted grown-ups to ask include family, teachers,
// librarians, lifeguards and doctors; to ask, get someone's attention
// politely, say what's wrong and say "Can you help me, please?"; studies
// show helping others makes people feel happy, so asking gives someone else
// a good feeling too; asking for help is a brave and clever thing to do;
// helping goes both ways.
//
// Based on child-development guidance from: KidsHealth (Nemours), "Asking for
// Help"; Greater Good Science Center (UC Berkeley), research on helping and
// happiness; NASA, "Mission Control"; U.S. Fish and Wildlife Service and
// National Geographic Kids on geese, ants and meerkats.
//
// Lumi never takes a pronoun: always "Lumi" or "I".

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Lumi. I can do it myself!',
  'Stuck! Oh no!',
  'Everyone needs help!',
  'Geese help! Ants help!',
  'Ask a grown-up!',
  '“Can you help me, please?”',
  'Helping feels good!',
  'Yay! Thank you!',
  'Now I help too!',
  'Asking is brave, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Lumi the fox. I like to do everything all by myself!',
  'Oh no! My kite is stuck in a tree. I jump and jump. It won’t come down!',
  'Everyone needs help sometimes. Even astronauts have a big team helping them!',
  'Animals help each other too. Geese take turns at the front, and ants carry things together.',
  'You can ask a grown-up you trust: your family, a teacher or a librarian.',
  'Here’s how to ask: “Excuse me. My kite is stuck. Can you help me, please?”',
  'Helping feels good, so when you ask, the helper feels happy too!',
  'I asked for help, and down came my kite! Thank you!',
  'Then Hazel needed help, so I helped her. Helping goes both ways!',
  'Asking for help is brave. Goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Lumi the fox. I like to do everything all by myself. I don’t like asking for help. I worry everyone will think I’m not clever. Can I do it all alone? Let’s see!',
  'Oh no! My kite is stuck high in a tree. I jump. I climb. I wiggle the string. It won’t come down! My tail is drooping. Should I ask for help?',
  'Here’s a secret: everyone needs help sometimes. Astronauts in space have a whole team on the ground helping them. Doctors ask other doctors. Even the strongest people ask!',
  'Animals help each other too. Geese fly in a V shape and take turns at the front. Ants carry big things together. Meerkats take turns watching out for danger.',
  'Who can you ask? A grown-up you trust: your family, a teacher, a librarian, a lifeguard or a doctor. Friends can help too!',
  'Here’s how to ask. Say, “Excuse me.” Say what’s wrong: “My kite is stuck.” Then ask: “Can you help me, please?” That’s it!',
  'Scientists have found that helping others makes people feel happy. So when you ask for help, the helper gets a happy feeling too!',
  'I took a big breath and asked. My friend reached up high, and down floated my kite! I said, “Thank you!” I felt brave, not silly.',
  'Later, Hazel the owl dropped all her acorns. So I helped her pick them up. Helping goes both ways, like a circle!',
  'Asking for help is brave and clever. Nobody can do everything alone, and nobody has to. Goodnight, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Lumi the fox. I like to do everything all by myself. I don’t like asking for help, even when things get really tricky. I worry everyone will think I’m not clever or not big enough. Can I do absolutely everything alone? Let’s find out!',
  'Oh no! My kite is stuck high in the tallest tree. I jump. I climb. I wiggle the string. I try a long stick. It won’t come down! My tail is drooping, and I feel cross and tired. Should I ask for help? Hmm...',
  'Here’s a secret: everyone needs help sometimes. Astronauts in space have a whole team on the ground, called Mission Control, helping them every minute. Doctors ask other doctors. Even the strongest, cleverest people in the world ask for help!',
  'Animals help each other too. Geese fly in a V shape, which makes flying easier, and they take turns being at the front. Ants carry big crumbs together. Meerkats take turns standing guard while the others look for food.',
  'Who can you ask? A grown-up you trust: your family, a teacher, a librarian, a lifeguard, a doctor or a shop helper. Friends can help too! Grown-ups can also teach you the special phone number for emergencies where you live.',
  'Here’s how to ask. First, get someone’s attention kindly: “Excuse me.” Then say what’s wrong: “My kite is stuck in the tree.” Then ask: “Can you help me, please?” Short and clear, that’s all it takes!',
  'Scientists have found that helping others makes people feel happy and warm inside. So when you ask for help, you’re not being a bother. You’re giving the helper a happy feeling too!',
  'I took a big breath and asked. My friend reached up high, and down floated my kite! I said, “Thank you!” I didn’t feel silly at all. I felt brave, and a bit proud.',
  'Later, Hazel the owl dropped a whole basket of acorns, and they rolled everywhere. So I ran over and helped her pick them up. Helping goes both ways, like a circle. Today I needed help, and tomorrow someone else will.',
  'Asking for help is brave and clever. Nobody can do everything alone, and nobody has to. My kite is flying high again, and so is my tail. Goodnight, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Lumi the fox. I like to do everything all by myself. I don’t like asking for help, even when things get really tricky, and even when my paws get tired. I worry everyone will think I’m not clever, or not big enough. Can I really do absolutely everything alone? Let’s find out!',
  'Oh no! My kite is stuck high in the tallest tree. I jump. I climb. I wiggle the string. I try a long stick and a bouncy trampoline. It won’t come down! My tail is drooping, and I feel cross, tired and a little bit embarrassed. Should I ask for help? Hmm...',
  'Here’s a secret: everyone needs help sometimes. Astronauts in space have a whole team on the ground, called Mission Control, helping them every single minute. Doctors ask other doctors for ideas. Even the strongest, cleverest people in the world ask for help, and that’s part of why they’re so good at what they do!',
  'Animals help each other too. Geese fly in a V shape, which makes flying easier for the birds behind, and they take turns being at the front, where it’s hardest. Ants carry crumbs much bigger than themselves together. Meerkats take turns standing guard while the others look for food.',
  'Who can you ask? A grown-up you trust: your family, a teacher, a librarian, a lifeguard, a doctor or a shop helper. Friends can help too, especially with things like puzzles and tricky homework! Grown-ups can also teach you the special phone number for emergencies where you live.',
  'Here’s how to ask. First, get someone’s attention kindly: “Excuse me.” Then say what’s wrong: “My kite is stuck in the tree, and I can’t reach it.” Then ask: “Can you help me, please?” Short and clear, that’s all it takes! If the first person can’t help, you can ask someone else.',
  'Scientists have found that helping others makes people feel happy and warm inside. So when you ask for help, you’re not being a bother. You’re giving the helper a happy feeling too! It’s a bit like giving a present.',
  'I took a big breath and asked. My friend reached up high, and down floated my kite! I said, “Thank you!” I didn’t feel silly at all. I felt brave, and a bit proud of myself for asking. Five minutes of being brave saved a whole afternoon of being stuck.',
  'Later, Hazel the owl dropped a whole basket of acorns, and they rolled everywhere. So I ran over and helped her pick them up, before she even asked. Helping goes both ways, like a circle. Today I needed help, and tomorrow someone else will.',
  'Asking for help is brave and clever. Nobody can do everything alone, and nobody has to. That’s what friends, families and teams are for. My kite is flying high again, and so is my tail. Goodnight, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Lumi the fox. I like to do everything all by myself. I don’t like asking for help, even when things get really tricky, and even when my paws get tired. I worry everyone will think I’m not clever, or not big enough, or that I’m a nuisance. Can I really do absolutely everything alone? Let’s find out!',
  'Oh no! My kite is stuck high in the tallest tree. I jump. I climb. I wiggle the string. I try a long stick and a bouncy trampoline. It won’t come down! My tail is drooping, and I feel cross, tired and a little bit embarrassed. I’ve spent so long trying alone that the sun is starting to set. Should I ask for help? Hmm...',
  'Here’s a secret: everyone needs help sometimes. Astronauts in space have a whole team on the ground, called Mission Control, helping them every single minute. Doctors ask other doctors for ideas, and scientists work in big teams. Even the strongest, cleverest people in the world ask for help, and that’s part of why they’re so good at what they do!',
  'Animals help each other too. Geese fly in a V shape, which makes flying easier for the birds behind, and they take turns being at the front, where it’s hardest. Ants carry crumbs much bigger than themselves together. Meerkats take turns standing guard while the others look for food. Teamwork keeps them all alive.',
  'Who can you ask? A grown-up you trust: your family, a teacher, a librarian, a lifeguard, a doctor or a shop helper. Friends can help too, especially with things like puzzles and tricky homework! Grown-ups can also teach you the special phone number for emergencies where you live, so you know it by heart.',
  'Here’s how to ask. First, get someone’s attention kindly: “Excuse me.” Then say what’s wrong: “My kite is stuck in the tree, and I can’t reach it.” Then ask: “Can you help me, please?” Short and clear, that’s all it takes! If the first person can’t help, that’s okay. You can ask someone else.',
  'Scientists have found that helping others makes people feel happy and warm inside, and many people say they like being asked. So when you ask for help, you’re not being a bother. You’re giving the helper a happy feeling too! It’s a bit like giving a present.',
  'I took a big breath and asked. My friend reached up high, and down floated my kite! I said, “Thank you!” I didn’t feel silly at all. I felt brave, and a bit proud of myself for asking. Five minutes of being brave saved a whole afternoon of being stuck. Maybe asking is a skill, like flying a kite.',
  'Later, Hazel the owl dropped a whole basket of acorns, and they rolled everywhere. So I ran over and helped her pick them up, before she even asked. Helping goes both ways, like a circle. Today I needed help, and tomorrow someone else will. That’s how friends, families and whole towns work.',
  'Asking for help is brave and clever. Nobody can do everything alone, and nobody has to. That’s what friends, families and teams are for. Next time I’m stuck, I won’t wait until the sun goes down. My kite is flying high again, and so is my tail. Goodnight, {name}!',
];

export default {
  id: 'asking-for-help-is-brave',
  title: 'Asking for Help Is Brave',
  mood: 'daytime',
  genre: 'learnFeelings',
  blurb:
    'Lumi the fox likes to do everything alone, until a kite gets stuck in the tallest tree. Lumi and {name} find out that everyone needs help: astronauts have Mission Control, geese take turns at the front, ants carry crumbs together, and asking “Can you help me, please?” is a brave, clever thing to do.',
  lesson:
    'Feelings facts: everyone needs help sometimes, including astronauts (supported by Mission Control), doctors and scientists; animals cooperate: geese fly in a V and take turns leading, ants carry loads together, meerkats take turns on guard; trusted grown-ups to ask include family, teachers, librarians, lifeguards and doctors, and grown-ups can teach the local emergency number; to ask, get attention kindly, say what’s wrong and say “Can you help me, please?”, and ask someone else if the first person can’t help; research shows helping others makes people happy; helping goes both ways. Asking for help is brave and clever.',
  artStyle:
    'Bright, breezy feelings picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at sunset), with a kite-day palette: fox orange, sky blue, leaf green, sunny yellow and a soft lantern glow, with a little kite-tail border. Lumi is a small orange fox with a glowing lantern-tipped tail that droops when Lumi is stuck and lifts when Lumi feels proud. The pages show Lumi flying a kite alone, the kite stuck high in a tall tree while Lumi jumps and climbs, Mission Control with a team helping an astronaut, geese in a V and ants carrying a crumb together, a row of friendly helpers (a teacher, a librarian, a lifeguard, a doctor), Lumi practising the words, a helper smiling, a friend reaching the kite down, Lumi helping Hazel the owl pick up acorns, and Lumi’s kite flying high at sunset.',
  scenes: [
    'Lumi the fox flying a kite alone on a breezy hill, tail high; the child running up the hill to join.',
    'The kite stuck high in the tallest tree, Lumi jumping and trying a long stick, tail drooping.',
    'A team at Mission Control watching screens and talking to an astronaut floating in space.',
    'Geese flying in a V shape, and a line of ants carrying a big crumb together; a meerkat standing guard.',
    'A row of friendly helpers waving: a family member, a teacher, a librarian, a lifeguard and a doctor.',
    'Lumi practising the words “Excuse me. Can you help me, please?” in a speech bubble, the child cheering.',
    'A helper smiling with a warm glow after helping, little hearts floating up.',
    'A tall friend reaching up into the tree and the kite floating down to Lumi’s paws; Lumi saying thank you.',
    'Lumi and the child helping Hazel the owl pick up a basket of spilled acorns.',
    'Lumi’s kite flying high at sunset, Lumi’s lantern tail glowing proudly, the child holding the string too.',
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
      ask: 'Who should {name} tell Lumi to ask for help with the kite: tall Stretch the giraffe, or big Barnaby the bear?',
      options: [
        {
          icon: '🦒',
          label: 'Tall Stretch',
          line: '{name} points to tall Stretch the giraffe. Lumi takes a big breath. But what are the right words?',
        },
        {
          icon: '🐻',
          label: 'Big Barnaby',
          line: '{name} points to big Barnaby the bear. Lumi takes a big breath. But what are the right words?',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'The kite is back! What should {name} and Lumi do with it: fly it together, or let a friend have a turn?',
      options: [
        {
          icon: '🪁',
          label: 'Fly it together',
          line: '{name} and Lumi fly the kite together. Then, over by the oak tree, someone else needs help.',
        },
        {
          icon: '🤝',
          label: 'Share a turn',
          line: '{name} and Lumi let the helpful friend have a turn. Then, over by the oak tree, someone else needs help.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['kind-heroes', 'feelings-strategy', 'rescue-team'],
} satisfies StarterStory;
