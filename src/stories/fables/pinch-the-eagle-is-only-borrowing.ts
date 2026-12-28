import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am an eagle.',
  'I borrow. Ahem.',
  'Hello, fox! Promise!',
  'Buns! Yum.',
  'A pie. A blanket.',
  'Swoop. Mine now.',
  'The fox looks up.',
  '“You promised,” says {name}.',
  'Sticky buns. Swoop!',
  'Creeeak.',
  'CRACK! Oh no!',
  'Stuck! Flap, flap!',
  'Boing! Safe!',
  'I feel small.',
  '“Sorry, fox.”',
  'Give it back, {name}!',
  'Good neighbours. Tea?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m an eagle. They call me Pinch. That’s what you call someone who takes things! But I’m so good to everyone. Don’t ask the fox.',
  'This is my nest, up in a tree. I didn’t take this teapot and these spoons. I just borrowed them! (I never gave them back.)',
  'Posy is a fox. She moved in under my tree with her babies. We promised to share and be kind. {name} saw us shake on it.',
  'It was so nice at first! Posy sent buns up to me. I told her all the best ways to do things. Aren’t I kind?',
  'One day, Posy went out. She left a pie by the window. Her babies’ blanket was hung up to dry. My own babies were hungry.',
  'I thought about my promise for one second. Then I took the pie. Swoop! I took the blanket too. Swoop! I didn’t ask.',
  'Posy came home. Her babies looked for their blanket. Then she looked up at me. She didn’t yell. She just looked.',
  '“You promised to be kind,” said {name}. “I just borrowed them,” I said. But my tummy felt funny. I felt bad inside.',
  'Did I stop? No! The next day, I took a big tray of sticky buns from the market. It was so heavy!',
  'Now my nest was much too full. Creeeak! “Your branch is bending!” said {name}. But I didn’t listen.',
  'CRACK! The branch broke, and my nest tipped over. All my things fell out. And my two babies fell out too!',
  'I tried to catch them. But my feet were stuck to the sticky tray! I couldn’t get to them. Oh no!',
  'But Posy was there! She and {name} held out her apron, nice and tight. Boing! Boing! My babies were safe.',
  'I felt so small. Posy could have been mean to me. But she wasn’t. She gave my babies a bun.',
  '“I’m sorry,” I said. “I didn’t keep my promise. I took too much, and that made my nest fall.” “Come in and have some tea,” said Posy.',
  '{name} made a list, and I gave everything back. The blanket was first. I even baked a new pie for Posy!',
  'Now I really am good to everyone! You can ask the fox. You can ask {name}. I still have one roller skate. Is it yours?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am an eagle. Everybody calls me Pinch. I cannot think why. I am an excellent neighbour. Ask anyone. Maybe not the fox.',
  'This is my nest. See the teapot, the cone and the roller skate? I did not take them. I borrowed them. For a long time. (I never gave them back.)',
  'A fox called Posy moved in under my tree. We made a promise: share nicely and be good neighbours. {name} saw us shake on it.',
  'For a while it was lovely. Posy sent up warm buns in a basket. I sent down advice. Very good advice.',
  'Then Posy went to market. On her windowsill sat a blueberry pie. On her line hung the kits’ blanket. My eaglets were hungry.',
  'I thought about my promise for one second. Then I borrowed the pie. And the blanket. Swoop, swoop. I didn’t even ask.',
  'Posy came home. The kits looked for their blanket. Then everyone looked up. Posy did not shout. She just looked at me.',
  '“You promised,” said {name}. I said it was only borrowing. Nobody sent up buns that night. My tummy felt funny.',
  'Did I learn? Not yet. The next day I borrowed a whole tray of sticky buns from the market. It was very heavy.',
  'Now my nest was very, very full. My branch said creeeak. “Your branch is bending!” called {name}. “Branches do that,” I said.',
  'CRACK! The nest tipped. Out slid the teapot. Out rolled the roller skate. And out tumbled my two little eaglets! It was all too heavy for one branch.',
  'I dived. But my feet were stuck to the sticky tray and my wings were all toffee. I could not reach them!',
  'And who was there? Posy. Off came the apron. {name} and the kits held it out tight. Boing! Boing! Two eaglets, safe.',
  'I landed. I felt very small. Posy could have said mean things. She gave my eaglets a bun instead.',
  '“Sorry,” I said. “I broke my promise, and the trouble flew right back to my own nest.” “It does that,” said Posy. “Tea?”',
  'So we had a Great Giving-Back. {name} made the list. The blanket. The teapot. The cone. I even baked a new pie.',
  'Now I really am an excellent neighbour. Ask the fox. Ask {name}. I still have one roller skate. Is it yours?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am an eagle. My name is Zephyrine Pinchfeather, but everybody calls me Pinch. I cannot think why. I am an excellent neighbour. Ask anyone. Well. Maybe do not ask the fox.',
  'First, my nest. You may notice a teapot, a traffic cone, a garden gnome and one roller skate. I did not TAKE them. I borrowed them. I just have not done the giving-back part yet.',
  'One spring, a fox called Posy Bramblecrust moved in under my tree, with three bouncy kits. We shook on a promise, wing to paw: share nicely and be good neighbours. {name} saw us do it.',
  'For a while, it was lovely. Posy sent up warm buns in a basket on a string. I sent down advice. Very good advice, about wind. I thought, I am tremendous at this.',
  'Then came market day. Posy went out. On her windowsill sat a blueberry pie, cooling. On her washing line hung the kits’ patchwork blanket. My eaglets were peckish. My nest was chilly.',
  'I thought about my promise for almost a whole second. Then I borrowed the pie. And the blanket. Swoop, swoop. I told myself it was sharing. Sharing where only one of you knows.',
  'Posy came home. The kits looked everywhere for their blanket. Then everyone looked up. I pretended to be a weather vane. Posy did not shout. She just looked at me. That was worse.',
  '“You promised,” said {name}, from the lane. I said that, technically, it was borrowing. Nobody sent up buns that evening. I told my tummy the funny feeling was blueberries.',
  'Did I learn? Not yet. The very next day, I spotted a whole tray of sticky toffee buns at the moon market. Thirty buns! I borrowed it. It was the heaviest thing I had ever borrowed.',
  'Now my nest was fuller than full. My branch said creeeak. “Your branch is bending!” called {name}. “Branches bend,” I said. “It is their hobby.” My branch said creeeak again.',
  'CRACK! The nest tipped like a teacup. Out slid the teapot. Out slid the gnome. Out rolled the roller skate. And out tumbled Fluffin and Feathy, my two fluffy eaglets, who could not fly yet.',
  'I dived. I am a magnificent diver. But my feet were stuck to the bun tray and my wings were sticky with toffee. I flapped in a circle. I could not reach them!',
  'And who was there? Posy. The neighbour I had let down. Off came the floury apron. {name} and the three kits held it out tight. Boing! Boing! Two eaglets landed softly.',
  'I landed beside them. I had never felt so small, and I am very large. Posy could have said a lot of things. Instead she gave Fluffin and Feathy a bun each.',
  'So I said the hardest word I know. “Sorry. I broke my promise. And the trouble I made flew right back home to my own nest.” “It usually does,” said Posy. “Tea?”',
  'So we held the Great Giving-Back. {name} made the list. The blanket, washed. The teapot. The cone. The gnome. And a new pie, baked by me. It was dreadful. Posy ate it anyway.',
  'Now I really am an excellent neighbour. Ask anyone. Ask the fox. Ask {name}. I still have one roller skate. If it is yours, come and get it. I will put the kettle on.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am an eagle. My name is Zephyrine Pinchfeather, but everybody calls me Pinch. I truly cannot think why. I am an excellent neighbour. Ask anyone. Well. Perhaps do not ask the fox. Or {name}.',
  'First, my nest. You may notice a teapot, a traffic cone, a garden gnome and one roller skate. I did not TAKE those things. I borrowed them. I simply have not got round to the giving-back part.',
  'One spring, a fox moved in under my tree. Posy Bramblecrust: floury apron, three bouncy kits, and a hello that lasted eleven minutes. We shook on a promise, wing to paw. Share nicely. Be good neighbours. {name} saw us do it.',
  'For a while, it was lovely. Posy sent up warm buns in a basket on a string. I sent down advice. Very good advice, about wind. My eaglets, Fluffin and Feathy, waved at her kits. I thought, I am tremendous at this.',
  'Then came market day. Posy trotted off, and there on her windowsill sat a blueberry pie, cooling. On the washing line hung the kits’ patchwork blanket. My eaglets were peckish. My nest was draughty.',
  'I thought about my promise for almost a whole second. Then I borrowed the pie. And the blanket. Swoop, swoop. I told myself it was sharing. Sharing where only one of you knows about it.',
  'Posy came home. The kits looked for their blanket. They looked for a long time. Then everyone looked up. I held very still and pretended to be a weather vane. Posy did not shout. She just looked at me. That was much worse.',
  '“You promised,” said {name}, from the lane. I said that, technically, it was borrowing. Nobody sent up buns that evening. The basket just hung there. I told my tummy the funny feeling was blueberries. My tummy knew better.',
  'Did I learn? Not yet. I am being honest with you. The very next day, I spotted a whole tray of sticky toffee buns at the moon market, still warm. Thirty buns. I borrowed it. It was the heaviest thing I had ever borrowed.',
  'Now my nest held a teapot, a cone, a gnome, a roller skate, a blanket, a pie dish and thirty buns. My branch said creeeak. “Your branch is bending!” called {name}. “Branches bend,” I said. “It is their hobby.”',
  'CRACK! The nest tipped like a teacup. Out slid the teapot. Out slid the gnome. Out rolled the roller skate. And out tumbled Fluffin and Feathy, my own two fluffy eaglets, who could not fly yet, cheeping all the way down.',
  'I dived. I am a magnificent diver. But my feet were stuck to the bun tray and my wings were sticky with toffee, so I mostly flapped in a circle. I could not reach them. Everything I had borrowed was in my way.',
  'And who was there? Posy. The neighbour I had let down. Off came the floury apron. {name} grabbed one corner, the three kits grabbed the others, and they held it out tight. Boing! Boing! Two eaglets landed softly, not a feather bent.',
  'I landed beside them. I had never felt so small, and I am very large. Posy could have said a lot of things. She had every right. Instead she wiped the toffee off Fluffin’s beak and gave Feathy a bun.',
  'So I said the hardest word I know. “Sorry. I promised to be a good neighbour and I broke it. And the trouble I made flew right back home to my own nest.” Posy looked at me. “It generally does,” she said. “Tea?”',
  'So we held the Great Giving-Back. {name} made the list and ticked things off. The blanket, washed. The teapot, to the badger. The cone, to the road. And a new pie, baked by me. It was dreadful. Posy ate two slices anyway.',
  'Now I really am an excellent neighbour. Ask anyone. Ask the fox. Ask {name}. My nest is light and buns come up in the basket again. I still have one roller skate. If it is yours, come and get it. I will put the kettle on.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am an eagle. My name is Zephyrine Pinchfeather, but everybody calls me Pinch, and I truly cannot think why. I am an excellent neighbour. Ask anyone. Well. Perhaps do not ask the fox. Or {name}. Actually, let me just tell you myself.',
  'First, my nest. You may notice a teapot, a traffic cone, a garden gnome and one roller skate. I did not TAKE those things. I borrowed them. I simply have not got round to the giving-back part. Borrowing is a two-part job, and I am busy.',
  'One spring, a fox moved in under my tree. Posy Bramblecrust: flour on her apron, three bouncy kits, and a hello that lasted eleven minutes. We shook on a promise, wing to paw. Share nicely. Look after each other’s little ones. {name} from Thistledown Lane saw us do it.',
  'For a while, it was lovely. Posy sent up warm buns in a basket on a string. I sent down advice. Very good advice, about wind. My eaglets, Fluffin and Feathy, waved at her kits. Her kits waved back. I thought, I am tremendous at this.',
  'Then came market day. Posy trotted off with the wagon, and there on her windowsill sat a blueberry pie, cooling. On the washing line hung the kits’ patchwork blanket, the one they could not sleep without. My eaglets were peckish. My nest was draughty.',
  'I thought about my promise for almost a whole second. Then I borrowed the pie. And the blanket. Swoop, swoop. I told myself it was sharing. Sharing where only one of you knows about it. The blanket looked splendid between the gnome and the cone.',
  'Posy came home. The kits looked for their blanket. They looked for a long time. Then everyone looked up. I held very still and pretended to be a weather vane. Posy did not shout. She did not say her eleven-minute hello either. She just looked at me. That was much worse.',
  '“You promised,” said {name}, from the lane. I said that, technically, it was borrowing. {name} did not answer. Nobody sent up buns that evening. The basket just hung there on its string. I told my tummy the funny feeling was blueberries. My tummy knew better.',
  'Did I learn? Not yet. I am being honest with you. The very next day, I spotted a whole tray of sticky toffee buns at the moon market, still warm. Thirty buns. One tray. Nobody looking. I borrowed it. It was the heaviest thing I had ever borrowed.',
  'Now my nest held a teapot, a cone, a gnome, a roller skate, a blanket, a pie dish and thirty sticky buns. My branch said creeeak. “Your branch is bending!” called {name}. “Branches bend,” I said. “It is their hobby.” My branch said creeeak again, a little louder.',
  'CRACK! The nest tipped like a teacup. Out slid the teapot. Out slid the gnome. Out rolled the roller skate, with great enthusiasm. And out tumbled Fluffin and Feathy, my own two fluffy eaglets, who could not fly yet, cheeping all the way down.',
  'I dived. I am a magnificent diver. But my feet were stuck to the bun tray and my wings were sticky with toffee, so I mostly flapped in a circle. I could not reach them. Me! Everything I had ever borrowed was in my way, and it was nobody’s doing but mine.',
  'And who was there? Posy. The neighbour I had let down. Off came the floury apron. {name} grabbed one corner, the three kits grabbed the others, and they held it out tight. Boing! Boing! Two eaglets landed softly, not a feather bent. The gnome landed in the brambles. He was fine too.',
  'I landed beside them. I had never felt so small, and I am very large. Posy could have said a lot of things. She had every right. Instead she wiped the toffee off Fluffin’s beak and gave Feathy a bun from her own pocket. The patchwork blanket lay in the dust between us.',
  'So I said the hardest word I know. “Sorry. I promised to be a good neighbour and I broke it. And the trouble I made flew right back home to my own nest.” Posy looked at me. “It generally does,” she said. “Tea?” I said I had a teapot. She said, “Whose?”',
  'So we held the Great Giving-Back. {name} made the list and ticked things off. The blanket, washed and folded. The teapot, to the badger. The cone, to the road. The gnome, to Mrs. Finch’s garden. And a new pie, baked by me. It was dreadful. Posy ate two slices anyway. That is a friend.',
  'Now I really am an excellent neighbour. Ask anyone. Ask the fox. Ask {name}. My nest is light, my branch is quiet, and buns come up in the basket again. I still have one roller skate. If it is yours, come and get it. I will put the kettle on. Oh. No. I gave that back.',
];

export default {
  id: 'pinch-the-eagle-is-only-borrowing',
  title: 'Pinch the Eagle Is Only Borrowing',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'wry-first-person',
  touches: ['pile-up', 'kind-heroes'],
  source: { tale: 'The Eagle and the Fox', origin: "Aesop's Fables (Townsend no. 260)" },
  blurb:
    'Pinch the eagle would like you to know she is an excellent neighbour. The teapot, the traffic cone and the fox family’s blanket in her nest are only borrowed. {name} saw the promise she made, and sees the branch starting to bend.',
  lesson:
    'Keep your promises to your friends, because the trouble you make for a friend flies right back home to you.',
  artStyle:
    'Bold, funny picture-book art in chunky wax crayon and ink with flat poster-paint color and big expressive eyes, told from high up in the tree so we often look down past the nest. Palette of mustard, brick red, teal and blueberry purple on warm off-white. Pinch (Zephyrine Pinchfeather) is a large brown eagle with a cream head, one crown feather that flops over her left eye, round reading glasses on a beaded string and a very dignified expression that never matches what she is doing; her big twiggy nest is crammed with a blue spotted teapot, an orange traffic cone, a red-hatted garden gnome and one green roller skate, and gets fuller page by page. Her eaglets Fluffin and Feathy are two grey fluffballs, one with a dot on the chest and one with a stripe. Posy Bramblecrust is a small russet fox in a floury blue apron with a pocket full of buns, with three kits in mismatched jumpers; their den is a round door under a bramble bush at the foot of the tree, with a windowsill and a washing line, and a basket on a string runs up to the nest. Sticky toffee is shown as shiny amber drips. The child stands in Thistledown Lane with a pencil and a notepad.',
  scenes: [
    'A large eagle with a floppy crown feather and reading glasses posing proudly on her nest, wing on chest; far below, a fox and the child look up with folded arms.',
    'Close on the nest: a spotted teapot, a traffic cone, a garden gnome and one roller skate arranged like treasures; the eagle dusting the gnome.',
    'At the foot of the tree, the eagle and a small fox in a floury apron shaking wing to paw; three kits bouncing; the child watching from the lane.',
    'A basket of steaming buns rising on a string to the nest; the eagle leaning over giving advice with one wing raised; eaglets and kits waving to each other.',
    'The fox trotting away pulling a wagon; a blueberry pie cooling on the den’s windowsill and a patchwork blanket on the line; the eagle peering down over her glasses.',
    'The eagle swooping off with the pie in one foot and the blanket in the other, looking innocent.',
    'The fox family below looking up; the kits holding an empty clothes peg; the eagle frozen stiff on one leg with a wing pointing out like a weather vane, blanket plainly visible behind her.',
    'The child in the lane, arms folded; the bun basket hanging empty on its string; the eagle with blueberry on her beak, holding her tummy.',
    'A lantern-lit moon market stall with one empty space on the counter; the eagle flapping hard, carrying an enormous tray of thirty shiny toffee buns.',
    'The nest piled ridiculously high with everything plus the bun tray; the branch bending in a deep curve; the child pointing and calling up.',
    'The branch cracking and the nest tipping like a teacup; teapot, gnome and roller skate sliding out; two fluffy eaglets tumbling with tiny surprised faces.',
    'The eagle in mid-air with the bun tray glued to her feet and amber toffee strings on her wings, flapping in a helpless circle.',
    'The fox, three kits and the child holding a floury apron stretched tight like a trampoline; two eaglets bouncing safely; the gnome upside down in the brambles, smiling.',
    'The huge eagle standing very small and hunched beside the tiny fox, who is wiping an eaglet’s beak and handing the other a bun; the blanket on the ground between them.',
    'The eagle with her head bowed, floppy feather drooping, saying sorry; the fox with one eyebrow up, pointing at the spotted teapot.',
    'A cheerful parade down Thistledown Lane: the eagle carrying the cone, kits wrapped in their blanket, the child ticking a long list; a very lopsided, slightly burnt pie on a plate.',
    'A tidy, light nest on a sturdy branch; the bun basket riding up the string; the eagle and fox sharing a bench below; one green roller skate on a shelf with a tag reading YOURS?',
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
      ask: 'What should {name} help Posy send up in the basket next: cinnamon buns, or cheese puffs?',
      options: [
        {
          icon: '🥮',
          label: 'Cinnamon buns',
          line: '{name} helps send up cinnamon buns. I ate four. What lovely neighbours I had!',
        },
        {
          icon: '🧀',
          label: 'Cheese puffs',
          line: '{name} helps send up cheese puffs. I ate four. What lovely neighbours I had!',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'Pinch has a lot to give back. What should {name} put first on the list: the blanket, or the teapot?',
      options: [
        {
          icon: '🧵',
          label: 'The blanket',
          line: '“Blanket first,” said {name}. Quite right. It was the one that mattered most.',
        },
        {
          icon: '🫖',
          label: 'The teapot',
          line: '“Teapot first,” said {name}. Fine. I was rather fond of that teapot.',
        },
      ],
    },
  ],
} satisfies StarterStory;
