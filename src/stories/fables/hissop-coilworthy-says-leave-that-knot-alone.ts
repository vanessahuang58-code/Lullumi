import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Psst. MY rock.',
  'Stretch, stretch, stretch.',
  'Squeeze! Knot!',
  'Hello, {name}.',
  'Don’t untie us!',
  'Don’t tickle me!',
  'Hee hee! Free!',
  'Close your eyes.',
  'Glug, glug. Hot!',
  'Say “Yum!”',
  'No time to stretch!',
  'SPLOSH! Hot, hot!',
  'Kind comes back.',
  'Cold tail.',
  'Two suns, {name}!',
  'Sorry. SORRY!',
  'Come back tomorrow.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Psst! Hey, you! I’m Hissop. I’m a grumpy snake. This nice warm rock is MINE.',
  'But every day, Ulrika the eagle sits on it. She does her exercises here. Stretch, stretch! It takes so long!',
  'So I wrap around her and squeeze, to push her off. Oops! Now we’re stuck. We’re one big knot!',
  'Don’t look at us! Oh no. Here comes {name}, with a picnic and a cold drink.',
  'Do NOT let {name} help us! Quick, put your hand over the page!',
  '{name} wants to get us out of this knot. Whatever you do, do NOT tickle me!',
  'Hee hee hee! It tickles! I wiggle, and the knot comes open. Now Ulrika can fly away.',
  '“Thank you, {name}!” says Ulrika. Hmph! I’m mad at {name}. I’m going to play a mean trick. Close your eyes!',
  'I put hot, hot pepper sauce in {name}’s drink. Glug, glug! It will taste so bad. Ha ha!',
  'Now tell {name} it’s a yummy drink. Go on, say “Yum!” Look, {name} is going to drink it…',
  'But Ulrika sees me from up in the sky. “Oh no! I have to help {name}!” She flies down fast!',
  'SPLOSH! She hits the cup away. The hot drink lands on MY tail! OW! HOT, HOT, HOT!',
  '“{name} helped me, so I helped {name},” says Ulrika. Ugh! She was kind, and my trick didn’t work.',
  '“Why are you so grumpy?” asks {name}. Fine, I’ll tell you. My tail is always cold. I need the warm rock!',
  '{name} looks up. There are TWO suns here! So there are two warm rocks. We can have one each!',
  'Ulrika gives me her soft band to keep my tail warm. That’s so nice. Fine! I’m sorry, {name}. I’m SORRY!',
  'Now we’re all friends. When you’re kind, people are kind to you. But don’t tell anyone I said that!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Psst. You. Yes, you. I’m Hissop Coilworthy, the grumpiest snake in Sizzlepan Gulch. And this warm, flat rock is MINE.',
  'But every morning, Ulrika the eagle lands on my rock to do her stretches. Wing circles. Toe touches. For AGES.',
  'So today I wrap round her to squeeze her off. Squeeze! Squeeze! Oops. Now we are one big, tangled knot.',
  'This is fine. It’s part of the plan. Don’t look. Oh no. Here comes {name}, with a picnic and a cup of cactus fizz.',
  'Listen. Do NOT let {name} untie us. Put your hand over the page. I’ll give you my best pebble. It’s very round.',
  '{name} sees Ulrika’s squashed feathers and wants to help. Whatever you do, do NOT tickle me. I am VERY ticklish.',
  'Hee hee hee hiss! I wriggle and giggle. The knot comes loose. Ulrika flaps free! “Thank you, {name}!”',
  'You helped her. Rude. Now I’m going to get my own back. Close your eyes. Are they closed? No peeking!',
  'I tip a whole bottle of Volcano Pepper sauce into the cactus fizz. Glug, glug, glug. Heh heh heh.',
  'Now tell {name} the fizz is lovely. Say “Yum!” Go on. Say it. Oh, {name} is lifting the cup…',
  'Up on the cliff, Ulrika starts her stretches. Then she sees the cup. “No time for stretches!” she cries, and dives.',
  'SWOOP! She knocks the cup flying. SPLOSH! The fizz lands on MY tail. HOT HOT HOT! I boing like a spring.',
  '“You helped me, so I helped you,” Ulrika tells {name}. She ruined my trick. With kindness. Ugh.',
  '{name} asks me why I’m so grumpy. Fine. My tail is always cold. And she always takes my warm rock.',
  '{name} looks up. There are TWO suns in Sizzlepan Gulch. One warms the flat rock, and one warms the round rock!',
  'Ulrika says she’ll stretch on the round rock. She gives me her stripy sweatband for my tail. Sorry. What? Fine. SORRY!',
  'Now we each have a warm rock. Kindness comes back round, it turns out. Don’t tell anyone I said that. Come back tomorrow.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Psst. You. Yes, you, holding the book. I’m Hissop Coilworthy, the grumpiest snake in Sizzlepan Gulch. My tail is always cold, and this warm, flat rock is MINE.',
  'But every single morning, Ulrika Updraft the eagle lands on my rock to do her warm-up stretches. Wing circles. Toe touches. Neck rolls. For AGES. On MY rock.',
  'So today I wrap myself round her to squeeze her right off. Squeeze! Squeeze! Squee… oops. Now we’re tied together in one big, tangled knot.',
  'This is fine. It’s all part of the plan. Stop looking at us. Oh no. Here comes {name}, swinging a picnic basket and a cup of pink cactus fizz.',
  'Listen to me. Do NOT let {name} untie us. Put your hand over the page. I’ll give you my best pebble. It’s very round. Nearly perfectly round.',
  '{name} sees Ulrika’s squashed feathers and kneels down to help. No, no, no. Whatever you do, do NOT tickle me. I am extremely ticklish. Nobody knows. Until now.',
  'Hee hee hee HISS! I wriggle and giggle and the knot comes loose. Ulrika flaps free, shaking out her feathers. “Thank you, {name}!” she says. “I won’t forget.”',
  'You helped her. Rude. Now I’m going to get my own back on {name}. Close your eyes, so you don’t spoil it. Are they closed? No peeking!',
  'I slither to the picnic and tip a whole bottle of Volcano Pepper sauce into the cactus fizz. Glug, glug, glug. Heh heh heh. Hot, hot, HOT.',
  'Now tell {name} the fizz is lovely. Say “Yum!” Go on. Say it nicely. Oh, look. {name} is lifting the cup. Here it comes…',
  'Up on the cliff, Ulrika starts her stretches. “Wing circles, one…” Then she sees the cup. “No time for stretches!” she cries. And for the first time ever, she dives.',
  'SWOOP! She knocks the cup flying. SPLOSH! The pepper fizz lands right on MY tail. HOT HOT HOT! I boing up and down like a spring. Snakes are not built for boinging.',
  'Ulrika smooths her feathers. “You helped me, {name}, so I helped you.” She ruined my trick. With kindness. I’ve never been so cross.',
  '{name} asks me why I’m so grumpy all the time. Fine. FINE. My tail is always cold. And every morning, she takes the only warm rock in the gulch.',
  'Then {name} looks up and points. There are TWO suns over Sizzlepan Gulch. One warms the flat rock. The other warms the round rock, just across the path!',
  'Ulrika says she’ll stretch on the round rock from now on. Then she gives me her stripy sweatband to warm my tail. What? Say sorry? I did. Oh, louder? SORRY!',
  'So now we each have a warm rock, and my tail is toasty. Kindness comes back round, it turns out. Don’t tell anyone I said that. Go away. Come back tomorrow.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Psst. You. Yes, you, holding the book. I’m Hissop Coilworthy, the grumpiest snake in Sizzlepan Gulch. My tail is always cold, even in a woolly tail-warmer, and this warm, flat rock is MINE.',
  'But every single morning, Ulrika Updraft the eagle lands on my rock to do her warm-up stretches. Wing circles. Toe touches. Neck rolls. Deep breaths. For AGES. On MY rock. In MY sun.',
  'So today I wrap myself round her to squeeze her right off my rock. Squeeze! Squeeze! Squee… oops. Now we’re tied together in one big, tangled knot, like a pretzel with feathers.',
  'This is fine. It’s all part of the plan. Stop looking at us. Oh no. Here comes {name}, swinging a picnic basket and a cup of fizzy pink cactus juice. This is not part of the plan.',
  'Listen to me very carefully. Do NOT let {name} untie us. Put your hand over the page. I’ll give you my best pebble. It’s very round. Nearly perfectly round. Hardly licked at all.',
  '{name} sees Ulrika’s squashed feathers and kneels down to help. No, no, no. Whatever you do, do NOT tickle me. I am extremely ticklish. Nobody in the whole gulch knows. Until now. Oh dear.',
  'Hee hee hee HISS! I wriggle and giggle and the knot comes loose, loop by loop. Ulrika flaps free, shaking out her feathers. “Thank you, {name}!” she says. “I won’t forget this.”',
  'You helped her. How rude. Now I’m going to get my own back on {name}. Close your eyes, so you don’t spoil the surprise. Are they closed? Really closed? No peeking through your fingers!',
  'I slither to the picnic and tip a whole bottle of Volcano Pepper sauce into the cactus fizz. Glug, glug, glug. Heh heh heh. One sip and it’ll be hot, hot, HOT.',
  'Now tell {name} the fizz is lovely. Say “Yum!” Go on. Say it nicely, like you mean it. Oh, look. {name} is lifting the cup. Higher. Higher. Here it comes…',
  'Up on the cliff, Ulrika is starting her stretches. “Wing circles, one…” Then she sees the cup. “No time for stretches!” she cries. And for the very first time ever, she dives without warming up.',
  'SWOOP! She knocks the cup clean out of the air. SPLOSH! The pepper fizz lands right on MY tail. HOT HOT HOT! I boing up and down like a spring. Snakes are not built for boinging.',
  'Ulrika smooths her ruffled feathers. “You helped me, {name}, so I helped you.” She ruined my perfect trick. With kindness, of all things. I have never been so cross in my whole long life.',
  '{name} sits down next to me and asks why I’m so grumpy all the time. Fine. FINE. My tail is always cold. And every morning, she takes the only warm rock in the whole gulch.',
  'Then {name} looks up and points. There are TWO suns over Sizzlepan Gulch. One warms the flat rock. The other warms the round rock, just across the path. I never once looked up.',
  'Ulrika says she’ll stretch on the round rock from now on. Then she gives me her stripy sweatband to warm my peppery tail. What? Say sorry? I did. Oh. Louder? Fine. SORRY! Happy now?',
  'So now we each have our own warm rock, and my tail is toasty for the first time in years. Kindness comes back round, it turns out. Don’t tell anyone I said that. Go away. Come back tomorrow.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Psst. You. Yes, you, holding the book. I’m Hissop Coilworthy, the grumpiest snake in all of Sizzlepan Gulch. My tail is always cold, even in my woolly tail-warmer, and this warm, flat, perfectly toasty rock is MINE.',
  'But every single morning, Ulrika Updraft the eagle lands on my rock to do her warm-up stretches before she flies. Wing circles. Toe touches. Neck rolls. Deep breaths. For AGES. On MY rock. In MY sun. Counting out loud.',
  'So today I wrap myself round and round her, to squeeze her right off my rock. Squeeze! Squeeze! Squee… oops. Now we’re tied together in one big, tangled knot, like a pretzel with feathers on. Neither of us can move.',
  'This is fine. It’s all part of the plan. Stop looking at us like that. Oh no. Here comes {name}, swinging a picnic basket and a cup of fizzy pink cactus juice. This is definitely not part of the plan.',
  'Listen to me very carefully. Do NOT let {name} untie us. Put your hand over the page right now. I’ll give you my best pebble if you do. It’s very round. Nearly perfectly round. Hardly been licked at all.',
  '{name} sees Ulrika’s squashed feathers and kneels down to help. No, no, no. Whatever you do, do NOT tickle me. I am extremely, terribly ticklish. Nobody in the whole gulch knows that. Until now. Oh, why did I say it?',
  'Hee hee hee HISS! I wriggle and giggle and the knot comes loose, loop by loop by loop. Ulrika flaps free, shaking out her feathers like a rug. “Thank you, {name}!” she says. “I won’t forget this. Not ever.”',
  'You helped her. How very rude. Now I’m going to get my own back on {name}. Close your eyes, so you don’t spoil my surprise. Are they closed? Really, truly closed? No peeking through your fingers. I can tell.',
  'I slither over to the picnic and tip a whole bottle of Volcano Pepper sauce into the cactus fizz. Glug, glug, glug. It turns from pink to a suspicious orange. Heh heh heh. One sip and it’ll be hot, hot, HOT.',
  'Now tell {name} the fizz is lovely. Say “Yum!” Go on. Say it nicely, like you really mean it. Oh, look. {name} is lifting the cup. Higher. Higher. Nearly at the lips. Here it comes…',
  'Up on the cliff, Ulrika is starting her warm-up. “Wing circles, one…” Then she sees the orange cup. “No time for stretches!” she cries. And for the very first time in her whole life, she dives without warming up at all.',
  'SWOOP! She knocks the cup clean out of the air. SPLOSH! The pepper fizz lands right on MY tail. HOT HOT HOT! I boing up and down like a spring, which is very undignified. Snakes are not built for boinging.',
  'Ulrika smooths her ruffled feathers. “You helped me, {name}, so I helped you.” She ruined my perfect trick. With kindness, of all the sneaky things. I have never been so cross in my whole long, wiggly life.',
  '{name} sits down next to me and asks why I’m so grumpy all the time. Fine. FINE. If you must know, my tail is always cold. And every morning, she takes the only warm rock in the whole gulch.',
  'Then {name} looks up and points. There are TWO suns over Sizzlepan Gulch. The morning sun warms the flat rock. The other sun warms the round rock, just across the path. I have lived here forever, and I never once looked up.',
  'Ulrika says she’ll stretch on the round rock from now on. Then she gives me her stripy sweatband to warm my peppery tail. It fits perfectly. What? Say sorry? I did. Oh. You want it louder? Fine. SORRY! Happy now?',
  'So now we each have our own warm rock, and my tail is toasty for the first time in years. Kindness comes back round, it turns out, like a boomerang. Don’t tell anyone I said that. Go away now. Come back tomorrow, maybe.',
];

export default {
  id: 'hissop-coilworthy-says-leave-that-knot-alone',
  title: 'Hissop Coilworthy Says Leave That Knot Alone (Hee Hee HISS!)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'grumpy-heart', 'kind-heroes'],
  source: { tale: 'The Serpent and the Eagle', origin: 'Aesop’s Fables (Townsend no. 191)' },
  blurb:
    'A grumpy, ticklish snake begs the reader NOT to let {name} untie him from an eagle. Too late. Then he plots a peppery revenge, and the eagle he got tangled with swoops in to pay a kindness back.',
  lesson: 'When you help someone, your kindness often comes back round to help you.',
  artStyle:
    'Sun-baked desert picture-book art in chunky gouache with dry-brush texture and bold flat shapes: Sizzlepan Gulch, a canyon of orange and rose-red rock under two suns, one butter-yellow and one peach-pink, with a flat rock and a round rock on either side of a dusty path. Palette of terracotta, cactus green, sky turquoise and sunny yellows. Hissop Coilworthy is a long, skinny, green-and-cream striped snake with heavy-lidded, unimpressed eyes, often looking straight out at the reader, wearing a small knitted purple tail-warmer on the tip of his tail (later swapped for a red-and-white striped sweatband). Ulrika Updraft is a big, solid golden-brown eagle with a fluffy white head and a red-and-white striped sweatband on her brow, always mid-stretch. The child carries a wicker picnic basket and a tall cup of pink cactus fizz with a striped straw. Funny, sunny and slightly smug-snake.',
  scenes: [
    'Hissop the striped snake coiled on a flat warm rock, staring straight out of the page at the reader; tiny purple tail-warmer; two suns above.',
    'Ulrika the eagle in a striped sweatband doing wing circles on Hissop’s rock while Hissop glares from underneath.',
    'Snake and eagle tangled into one big feathery knot, both looking surprised.',
    'The knot trying to look casual; the child walking down the dusty path with a picnic basket and a cup of pink cactus fizz.',
    'Hissop’s face pressed close to the page, pleading, holding out a very round pebble with his tail.',
    'The child kneeling beside the knot; Hissop sweating, eyes wide, mouth saying “not the tickles”.',
    'Hissop giggling helplessly as loops unravel; Ulrika bursting free in a puff of feathers.',
    'Hissop slithering off with a sneaky grin, his tail pointing at the reader as if to say close your eyes.',
    'Hissop tipping a red bottle labelled VOLCANO PEPPER into the cup; the fizz turning orange.',
    'The child lifting the orange cup toward the lips; Hissop rubbing his tail-tip like a villain.',
    'Ulrika on the clifftop mid-stretch, spotting the cup, dropping her warm-up and diving.',
    'Ulrika knocking the cup away; orange fizz splashing onto Hissop’s tail; Hissop boinging like a spring with steam lines.',
    'Ulrika smiling at the child; Hissop, steaming slightly, arms-folded expression with no arms.',
    'The child sitting beside Hissop on the rock, listening; Hissop’s cold tail shivering in its tail-warmer.',
    'The child pointing up at the two suns; sunbeams landing on the flat rock and on the round rock across the path.',
    'Ulrika slipping her striped sweatband onto Hissop’s tail; Hissop saying a very big SORRY in huge letters.',
    'Each on a warm rock: Ulrika stretching on the round one, Hissop toasty on the flat one, the child sipping fresh pink fizz between them.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'How should {name} undo the knot: tickle the snake, or wiggle the loops gently?',
      options: [
        {
          icon: '🪶',
          label: 'Tickle the snake',
          line: '{name} tickles the snake. Oh no. Not the tickles!',
        },
        {
          icon: '👐',
          label: 'Wiggle it gently',
          line: '{name} wiggles the loops gently, and oh no, wiggling tickles too!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Hissop says close your eyes. Should {name} peek, or keep them shut?',
      options: [
        {
          icon: '👀',
          label: 'Peek!',
          line: '{name} peeks through two fingers and sees everything.',
        },
        {
          icon: '🙈',
          label: 'Keep them shut',
          line: '{name} keeps both eyes shut, but hears a sneaky glug, glug.',
        },
      ],
    },
  ],
} satisfies StarterStory;
