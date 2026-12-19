import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Tyrannosaurus rex, guided by Tiny the dinosaur,
// who is big and a bit clumsy: T. rex lived about 68 to 66 million years ago
// in western North America, long before people; it was about as long as a
// school bus; its teeth were as long as bananas and it had one of the
// strongest bites of any land animal; its short arms were strong; it had a
// great sense of smell and forward-facing eyes; young ones grew very fast;
// Sue, one of the most complete skeletons, was found by Sue Hendrickson in
// 1990; after a giant space rock hit, the big dinosaurs disappeared, but
// their bird cousins live on.
//
// Facts checked against: Field Museum, "SUE the T. rex"; Natural History
// Museum (London), "Tyrannosaurus rex"; Smithsonian National Museum of
// Natural History, "The Nation's T. rex"; Britannica, "Tyrannosaurus" and
// "K-Pg extinction"; Gignac & Erickson (2017), Scientific Reports (bite).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Tiny. Oops! Crash!',
  'Long, long ago!',
  'Big as a bus!',
  'Banana teeth!',
  'Little arms!',
  'Sniff, sniff!',
  'Fluffy babies?',
  'Hello, Sue!',
  'Bye-bye, big dinos!',
  'Big and me, {name}! Stomp!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Tiny the dinosaur. I’m big, and sometimes I knock things over. Oops! My hero is T. rex!',
  'T. rex lived long, long ago, millions of years before there were any people.',
  'T. rex was as long as a school bus and as heavy as an elephant!',
  'T. rex had teeth as big as bananas, and a super strong bite. Chomp!',
  'T. rex had tiny little arms. But they were strong!',
  'T. rex had a great nose for sniffing, and big eyes to see far.',
  'Baby T. rexes were small, and maybe fluffy! Then they grew super fast.',
  'One famous T. rex skeleton is named Sue. You can visit her in a museum!',
  'One day, a giant space rock changed the world, and the big dinosaurs were gone.',
  'T. rex had tiny arms and was still the king. I’m big and clumsy, and I’m still me, {name}! Stomp!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Tiny the dinosaur. Ha, Tiny! I’m not tiny at all. I’m big, and my tail knocks things over. CRASH! Oops, sorry, lamp. Want to meet my hero? The king of the dinosaurs: Tyrannosaurus rex!',
  'T. rex lived about 66 million years ago, in what is now North America. That’s so long ago that there were no people yet, not even one!',
  'T. rex was one of the biggest meat-eating dinosaurs. It was about as long as a school bus, as tall as a giraffe’s shoulders and as heavy as an elephant!',
  'T. rex had about sixty teeth, and the biggest were as long as bananas. It had one of the strongest bites of any land animal ever. Chomp!',
  'And T. rex had tiny little arms, too short to reach its mouth! But don’t laugh. Each arm was strong enough to lift a grown-up person.',
  'T. rex had a great sense of smell, to sniff out food from far away, and big eyes that looked forward, to see well.',
  'Baby T. rexes hatched from eggs and were only about the size of a turkey. Some scientists think they may have been a bit fluffy! As teenagers, they grew super fast.',
  'In 1990, a fossil hunter named Sue Hendrickson found a giant T. rex skeleton. It was named Sue, after her! You can visit Sue in a museum in Chicago.',
  'About 66 million years ago, a giant space rock crashed into Earth and changed the weather. The big dinosaurs disappeared. But their cousins, the birds, are still here!',
  'T. rex had tiny arms, and it was still the king. So maybe being big and clumsy is okay too. I’m still me, {name}! STOMP! Oops. Sorry, chair.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Tiny the dinosaur. Ha, Tiny! I’m not tiny at all. I’m big and round, and my tail swishes and knocks things over. CRASH! Oops, sorry, lamp. Sorry, vase. Want to meet my hero? The king of the dinosaurs, the tyrant lizard king: Tyrannosaurus rex!',
  'T. rex lived between about 68 and 66 million years ago, in forests and river plains in what is now the western United States and Canada. That’s so long ago that there were no people yet, not even one. T. rex lived closer in time to us than to some of the very first dinosaurs!',
  'T. rex was one of the biggest meat-eating land animals ever. It was about 40 feet long, as long as a school bus, about 12 feet tall at the hips, and as heavy as an elephant. Its head alone was as big as a bathtub!',
  'T. rex had about sixty jagged teeth, and the biggest, with their roots, were as long as bananas. It had one of the strongest bites of any land animal that ever lived, strong enough to crunch through bone. Chomp!',
  'And T. rex had tiny little arms, only about as long as a person’s arm, with two fingers each, too short to reach its own mouth! But don’t laugh. Each arm was strong enough to lift a few grown-up people.',
  'T. rex had one of the best noses of any dinosaur, to sniff out food from far away. Its big eyes looked forward, a bit like ours, which helped it judge distances well.',
  'Baby T. rexes hatched from eggs and were only about the size of a turkey. Some scientists think the babies may have had a bit of fuzzy fluff! As teenagers, they grew super fast, putting on about four pounds every day.',
  'In 1990, in South Dakota, a fossil hunter named Sue Hendrickson spotted bones sticking out of a cliff. It was one of the biggest and most complete T. rex skeletons ever found! It was named Sue, after her. You can visit Sue at the Field Museum in Chicago.',
  'About 66 million years ago, a giant space rock crashed into Earth and changed the weather for a long time. The big dinosaurs disappeared. But not all of them! Their cousins, the birds, survived. So every chicken and sparrow is a little bit dinosaur.',
  'T. rex had tiny arms, and it was still the king. Nobody told it to have longer arms. So maybe being big and clumsy is okay too. I’m still me, {name}, and you’re still you! STOMP! Oops. Sorry, chair.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Tiny the dinosaur. Ha, Tiny! I’m not tiny at all. I’m big and round, my feet are loud, and my tail swishes and knocks things over. CRASH! Oops, sorry, lamp. Sorry, vase. Sorry, block tower. Want to meet my hero? The king of the dinosaurs, the tyrant lizard king: Tyrannosaurus rex!',
  'T. rex lived between about 68 and 66 million years ago, in forests and river plains in what is now the western United States and Canada, alongside Triceratops and duck-billed dinosaurs. That’s so long ago that there were no people yet, not even one. Fun fact: T. rex lived closer in time to us than to Stegosaurus!',
  'T. rex was one of the biggest meat-eating land animals ever. It was about 40 feet long, as long as a school bus, about 12 feet tall at the hips, and as heavy as an elephant, maybe more. Its head alone was about five feet long, as big as a bathtub, and its long, heavy tail balanced it out.',
  'T. rex had about sixty jagged, saw-edged teeth, and the biggest, with their roots, were as long as bananas. When one fell out, a new one grew in. It had one of the strongest bites of any land animal that ever lived, strong enough to crunch through bone. Chomp!',
  'And T. rex had tiny little arms, only about as long as a grown-up’s arm, with two fingers each, too short to even reach its own mouth! But don’t laugh. Each arm was very muscly, strong enough to lift a few grown-up people. Scientists are still arguing about what T. rex used them for.',
  'T. rex had one of the best noses of any dinosaur, with a huge part of its brain just for smelling, to sniff out food from far away. Its big eyes looked forward, a bit like ours, which helped it see in 3D and judge distances well.',
  'Baby T. rexes hatched from eggs and were only about the size of a turkey. Some scientists think the babies may have had a bit of fuzzy fluff, like some of their relatives! As teenagers, they grew super fast, putting on about four pounds every day, until they were fully grown at around twenty years old.',
  'In 1990, in South Dakota, a fossil hunter named Sue Hendrickson spotted bones sticking out of a cliff while her team was fixing a flat tyre. It was one of the biggest and most complete T. rex skeletons ever found, with about 250 bones! It was named Sue, after her. You can visit Sue at the Field Museum in Chicago.',
  'About 66 million years ago, a giant space rock, miles wide, crashed into Earth and changed the weather for a long time. The big dinosaurs disappeared. But not all of them! Some small, feathered dinosaurs survived, and they became the birds. So every chicken, sparrow and penguin is a little bit dinosaur.',
  'T. rex had tiny arms, and it was still the king. Nobody told it to grow longer arms. It just did its best with what it had. So maybe being big and clumsy is okay too. I’m still me, {name}, and you’re still you! STOMP! Oops. Sorry, chair. I’ll pick that up.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Tiny the dinosaur. Ha, Tiny! I’m not tiny at all. I’m big and round, my feet are loud, and my tail swishes and knocks things over whenever I turn around. CRASH! Oops, sorry, lamp. Sorry, vase. Sorry, block tower that took all morning. Want to meet my hero? The king of the dinosaurs, the tyrant lizard king: Tyrannosaurus rex!',
  'T. rex lived between about 68 and 66 million years ago, in forests and river plains in what is now the western United States and Canada, alongside Triceratops, armoured Ankylosaurus and duck-billed dinosaurs. That’s so long ago that there were no people yet, not even one. Fun fact: T. rex lived closer in time to us than to Stegosaurus, which was gone about 80 million years before T. rex arrived!',
  'T. rex was one of the biggest meat-eating land animals ever. It was about 40 feet long, as long as a school bus, about 12 feet tall at the hips, and as heavy as an elephant, maybe more. Its head alone was about five feet long, as big as a bathtub, and its long, heavy tail stuck straight out behind to balance it, like a seesaw.',
  'T. rex had about sixty jagged, saw-edged teeth, and the biggest, with their roots, were as long as bananas. When one fell out, a new one grew in, all through its life. Scientists think it had one of the strongest bites of any land animal that ever lived, strong enough to crunch right through bone. Chomp!',
  'And T. rex had tiny little arms, only about as long as a grown-up’s arm, with two fingers each, too short to even reach its own mouth! But don’t laugh. Each arm was very muscly, strong enough to lift a few grown-up people. Scientists are still arguing about what T. rex used them for. Holding on? Getting up from a nap? Nobody knows for sure.',
  'T. rex had one of the best noses of any dinosaur, with a huge part of its brain just for smelling, to sniff out food from far away. Its big eyes looked forward, a bit like ours, which helped it see in 3D and judge distances well. Some scientists even think it could see far better than a hawk.',
  'Baby T. rexes hatched from eggs and were only about the size of a turkey. Some scientists think the babies may have had a bit of fuzzy fluff, like some of their relatives, though grown-ups had scaly skin. As teenagers, they grew super fast, putting on about four pounds every single day, until they were fully grown at around twenty years old.',
  'In 1990, in South Dakota, a fossil hunter named Sue Hendrickson spotted bones sticking out of a cliff while the rest of her team had gone into town to fix a flat tyre. It turned out to be one of the biggest and most complete T. rex skeletons ever found, with about 250 bones! It was named Sue, after her. You can visit Sue at the Field Museum in Chicago, grinning down at everyone.',
  'About 66 million years ago, a giant space rock, miles wide, crashed into Earth near what is now Mexico and changed the weather for a long time. The big dinosaurs disappeared. But not all of them! Some small, feathered dinosaurs survived, and they became the birds. So every chicken, sparrow and penguin is a little bit dinosaur, and T. rex’s closest living cousins today are birds.',
  'T. rex had tiny arms, and it was still the king. Nobody told it to grow longer arms or to be smaller or quieter. It just did its best with what it had. So maybe being big and clumsy is okay too, as long as I say sorry and help tidy up. I’m still me, {name}, and you’re still you! STOMP! Oops. Sorry, chair. I’ll pick that up.',
];

export default {
  id: 'tyrannosaurus-rex-the-tyrant-lizard-king',
  title: 'Tyrannosaurus Rex: The Tyrant Lizard King',
  mood: 'daytime',
  genre: 'learnDinosaurs',
  blurb:
    'Tiny the dinosaur is big and clumsy, and his hero is T. rex! With {name}, he finds out how T. rex was as long as a bus, had banana-sized teeth and a giant bite, had tiny but strong arms, a super sniffer and maybe fluffy babies, and meets Sue, the famous skeleton.',
  lesson:
    'True facts: T. rex lived about 68–66 million years ago in western North America, long before people; it was about 40 feet long and as heavy as an elephant; its biggest teeth were banana-length and it had one of the strongest bites of any land animal; its short two-fingered arms were strong; it had a keen sense of smell and forward-facing eyes; young T. rexes grew about four pounds a day; Sue Hendrickson found Sue in South Dakota in 1990; after an asteroid impact 66 million years ago, the big dinosaurs died out, but birds are their living relatives.',
  artStyle:
    'Warm, playful science picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a prehistoric palette: fern green, volcano orange, river blue, mud brown and sunny yellow, with a little footprint border. Tiny is a big round friendly green dinosaur with a swishy tail that keeps knocking things over; he narrates from a corner of each page, often apologising to furniture. The pages show a friendly, not scary T. rex in a fern forest long ago, T. rex beside a school bus and an elephant for size, a big banana next to a T. rex tooth, T. rex’s tiny arms lifting something heavy, T. rex sniffing the air with big forward eyes, a small fluffy baby T. rex hatching from an egg, a fossil hunter finding bones in a cliff and the Sue skeleton in a museum, a bright streak in the sky over a quiet world, and birds perched on Tiny’s head. Peaceful and gentle, never scary.',
  scenes: [
    'Tiny the dinosaur’s tail knocking over a lamp, CRASH; Tiny saying sorry; the child laughing and catching the lampshade.',
    'A friendly T. rex walking through a fern forest long ago, with Triceratops far off and no people anywhere.',
    'A T. rex standing beside a school bus and an elephant to show its size; the child looking up, amazed.',
    'A giant T. rex tooth next to a banana, the same length; Tiny measuring with a ruler.',
    'A T. rex with its tiny arms flexing like a strongman, lifting a big log; the child copying the pose.',
    'A T. rex sniffing the air with its big nose, its forward-facing eyes looking far away.',
    'A small fluffy baby T. rex hatching from an egg in a nest; Tiny cooing at it.',
    'A fossil hunter finding big bones in a cliff, and the Sue T. rex skeleton grinning in a museum hall.',
    'A bright streak across the sky long ago, then a quiet green world with birds flying over it.',
    'Tiny stomping proudly with the child, little birds perched on Tiny’s head, a chair tipped over behind them.',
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
      ask: 'How should {name} show how big a T. rex tooth is: hold up a banana, or stretch out both hands?',
      options: [
        {
          icon: '🍌',
          label: 'A banana',
          line: '{name} holds up a banana. “That big?!” gasps Tiny. “That big.”',
        },
        {
          icon: '🙌',
          label: 'Stretch hands',
          line: '{name} stretches both hands far apart. “That big?!” gasps Tiny. “Even bigger!”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'At the museum, Sue the T. rex grins down. What should {name} do: say “Hello, Sue!” or draw Sue in a notebook?',
      options: [
        {
          icon: '👋',
          label: '“Hello, Sue!”',
          line: '“Hello, Sue!” says {name}. Tiny waves too, and knocks over a sign. Oops!',
        },
        {
          icon: '✏️',
          label: 'Draw Sue',
          line: '{name} draws Sue, tiny arms and all. Tiny peeks over and knocks the pencil. Oops!',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'oops-to-wow', 'you-can-be'],
} satisfies StarterStory;
