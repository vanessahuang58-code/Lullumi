import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Chop-chop, {name}!',
  'Monday. Paint!',
  'Flick! Glow!',
  'Shh! Don’t tell!',
  'Tuesday. Hat. Glow!',
  'Wednesday. Mud. Lick!',
  'Thursday. Daisies. Munch!',
  'Friday. Haystack. Glow!',
  'Saturday. Worry.',
  'Tell the truth, {name}?',
  'Sunday. Slow tortoise.',
  'It was me.',
  'Ha! A new star!',
  'Slow, slow.',
  'One, two… ten.',
  'Goodnight, glow.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hopgood is a yak. He takes care of ten goats. He always wants to go fast. “Hurry, hurry!” {name} helps him count them.',
  'On Monday, Hopgood paints the gate. This paint glows in the dark! Nine goats walk in. Where’s number ten?',
  'It’s Nibbleworth! She’s slow. “Hurry, hurry!” says Hopgood. He waves his brush. Flick! Paint lands on her horn! Now it glows.',
  '“Don’t tell Farmer Oakapple!” says Hopgood. “I won’t tell,” says the goat. “But she’ll see my horn!” It will glow for seven nights.',
  'On Tuesday, Hopgood puts a hat on the horn. But the light shines right through it!',
  'On Wednesday, he puts mud on it. But the goat likes mud. She licks it all off!',
  'On Thursday, he puts flowers on it. But the goat likes flowers too. She eats them all up!',
  'On Friday, she hides behind some hay. But the light shines over the top. Everyone comes to look!',
  'On Saturday night, Hopgood can’t sleep. Farmer Oakapple comes tomorrow! What will she say?',
  '“When we hide it, it just shines more,” says {name}. “Why don’t we tell her?”',
  'On Sunday, here comes Farmer Oakapple. She’s a tortoise, so she walks very, very slowly.',
  'Hopgood can’t wait. He runs down to her. “I did it! I was in a hurry, and I got paint on Nibbleworth!”',
  'The farmer looks at the horn. Then she laughs! “I saw a light on the hill. I thought it was a star!”',
  '“Thank you for telling me,” she says. “Next time, tell me right away. And slow down a little!”',
  'That night, Hopgood doesn’t hurry the goats. He waits for them. One… two… three… all ten!',
  'The light on the horn gets smaller and smaller. Now it’s gone. Goodnight, goats. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hopgood Hustlewick is a shaggy young yak who minds ten goats. He always says, “Chop-chop!” Each night {name} helps count the goats home.',
  'On Monday, Hopgood paints the gate with glow paint from the night fair. Nine goats trot in. Nibbleworth is still tasting buttercups.',
  '“Chop-chop!” Hopgood waves his brush. Flick! A blob of paint lands on Nibbleworth’s left horn. It glows silver-blue.',
  '“Please don’t tell Farmer Oakapple,” begs Hopgood. Nibbleworth chews. “My lips are shut. But my horn isn’t.” The pot says: glows for seven nights.',
  'On Tuesday, Hopgood pulls a woolly hat over the horn. The glow shines right through. Two owls fly over to look.',
  'On Wednesday, he pats mud on the horn. Nibbleworth licks it off. “Mmm. Earthy.” Now four owls come to look.',
  'On Thursday, he ties on a big crown of daisies. Nibbleworth eats it. “Peppery!” Now six owls and a moth come to look.',
  'On Friday, Nibbleworth hides behind the haystack. The glow pops up over the top like a little moon. The whole valley comes to look.',
  'On Saturday night, Hopgood can’t sleep. He paces. “Farmer Oakapple comes tomorrow!”',
  '{name} sits beside the worried yak. “Every time we hide it, it shines even more. What if we just tell?”',
  'On Sunday, Farmer Oakapple the tortoise comes up the hill. Very. Slowly. “Chop-chop” does not work on tortoises.',
  'Hopgood can’t wait. He runs down to meet her. “It was me. I was rushing, and I splashed paint on Nibbleworth.”',
  'Farmer Oakapple peers at the horn. A long, slow pause. Then she laughs. “So THAT’s the new star on the hill!”',
  '“Thank you for telling me,” she says. “Next time, tell me on Monday. And Hopgood? Slow down a little.”',
  'That night, Hopgood does not say “chop-chop.” He waits. He even tastes the clover. Then he counts slowly, one to ten.',
  'It’s the seventh night. The glow fades to one tiny twinkle. Goodnight, ten goats. Goodnight, Hopgood. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hopgood Hustlewick is a shaggy young yak with a clanking bell who minds ten goats on Clatterhill. He is always in a hurry. “Chop-chop!” Each night {name} helps count the goats home to bed.',
  'On Monday, Hopgood paints the gate with glow paint from the night fair, fast and splashy. One, two, three… nine goats trot in. Nibbleworth is still tasting buttercups. “Hmm. Lemony.”',
  '“Chop-chop!” Hopgood waves his brush at her, much too fast. Flick! A big blob of paint flies through the air and lands on Nibbleworth’s left horn. It glows silver-blue.',
  '“Please don’t tell Farmer Oakapple,” begs Hopgood. Nibbleworth chews thoughtfully. “My lips are shut. But my horn isn’t.” The paint pot says: glows for seven nights.',
  'On Tuesday, Hopgood pulls a woolly hat over the glowing horn. One, two… ten goats. But the glow shines right through the wool. Two owls fly over to look.',
  'On Wednesday, he pats mud over the horn. Nibbleworth licks it off. “Mmm. Earthy, with a hint of worm.” Now four owls come to look.',
  'On Thursday, he ties on a big crown of daisies. Nibbleworth eats every one. “Peppery!” Now six owls, a moth and a hedgehog in a dressing gown come to look.',
  'On Friday, Nibbleworth hides behind the haystack. The glow pops up over the top like a little moon. The whole valley comes to look, with snacks.',
  'On Saturday night, Hopgood can’t sleep. He paces round and round the barn. “Farmer Oakapple comes tomorrow! Chop-chop, think, think, THINK!”',
  '{name} sits beside the worried yak. “Every time we hide it, it shines even more and more animals come. What if we just tell Farmer Oakapple?”',
  'On Sunday, Farmer Oakapple the tortoise comes up the hill. Very. Slowly. Hopgood says, “Chop-chop!” She does not go any faster. Tortoises never do.',
  'Hopgood can’t wait. He runs all the way down to meet her. “It was me,” he puffs. “I was rushing, and I flicked paint on Nibbleworth’s horn.”',
  'Farmer Oakapple peers at the horn. There is a long, slow, tortoise-y pause. Then she laughs and laughs. “So THAT’s the new little star I’ve seen on the hill all week!”',
  '“Thank you for telling me,” she says kindly. “Next time, tell me on Monday. It saves a lot of daisies. And Hopgood? Slow down a little.”',
  'That night, Hopgood does not say “chop-chop” once. He waits for Nibbleworth. He even tastes the clover. “Hmm. Sweet.” Then he counts the goats in, slowly, one to ten.',
  'It’s the seventh night. The glow fades to one last tiny twinkle, like a goodnight wink. Goodnight, ten goats. Goodnight, Hopgood. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hopgood Hustlewick is a shaggy young yak with a clanking bell who minds ten goats on Clatterhill. He is always in a hurry, and always saying, “Chop-chop!” Each night {name} helps count the goats home to bed.',
  'On Monday, Hopgood paints the gate with glow paint from the night fair, fast and splashy. One, two, three… nine goats trot in. But Nibbleworth is still tasting buttercups. “Hmm. Lemony.”',
  '“Chop-chop!” Hopgood waves his dripping brush at her, much too fast. Flick! A big blob of paint flies through the air and lands, splat, on Nibbleworth’s left horn. It glows silver-blue.',
  '“Please, please don’t tell Farmer Oakapple,” begs Hopgood. Nibbleworth chews thoughtfully. “My lips are shut. But my horn isn’t.” The label on the paint pot says: glows for seven nights.',
  'On Tuesday, Hopgood pulls a woolly hat over the glowing horn. One, two… ten goats. But the glow shines right through the stripy wool. Two curious owls fly over to look.',
  'On Wednesday, he pats thick mud all over the horn. Nibbleworth licks it straight off. “Mmm. Earthy, with a hint of worm.” Now four owls come to look.',
  'On Thursday, he ties on a big crown of daisies. Nibbleworth reaches up and eats every single one. “Peppery!” Now six owls, a moth and a hedgehog in a dressing gown come to look.',
  'On Friday, Nibbleworth hides behind the haystack. But the glow pops up over the top like a little moon rising. The whole valley comes to look, with flasks and snacks.',
  'On Saturday night, Hopgood can’t sleep a wink. He paces round and round the barn until his bell clanks. “Farmer Oakapple comes tomorrow! Chop-chop, think, think, THINK!”',
  '{name} sits down beside the worried yak. “Every time we hide it, it shines even more, and more animals come to look. What if we just tell Farmer Oakapple?”',
  'On Sunday, Farmer Oakapple the tortoise comes up the hill. Very. Slowly. Hopgood calls, “Chop-chop!” She does not go one bit faster. Tortoises never do.',
  'Hopgood can’t wait a moment longer. He runs all the way down to meet her. “It was me,” he puffs. “I was rushing, and I flicked paint on Nibbleworth’s horn.”',
  'Farmer Oakapple peers at the horn. There is a long, slow, tortoise-y pause. Then she laughs and laughs. “So THAT’s the new little star I’ve seen on the hill all week!”',
  '“Thank you for telling me,” she says kindly. “Next time, tell me on Monday. It saves a lot of daisies. And Hopgood? Slow down a little. Goats are not in a hurry.”',
  'That night, Hopgood does not say “chop-chop” once. He waits for Nibbleworth. He even tastes the clover. “Hmm. Sweet.” Then he counts the goats in, slowly and softly, one to ten.',
  'It’s the seventh night. The glow fades to one last tiny twinkle, like a goodnight wink. The barn is warm and quiet. Goodnight, ten goats. Goodnight, Hopgood. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hopgood Hustlewick is a shaggy young yak with a clanking bell who minds ten goats on Clatterhill. He is always in a hurry, and always saying, “Chop-chop!” Each night {name} helps count the goats home to their cosy barn, one by one, before bedtime.',
  'On Monday, Hopgood paints the gate with glow paint from the night fair, fast and splashy. One, two, three… nine goats trot in. But Nibbleworth is still tasting buttercups, one by one. “Hmm. Lemony.”',
  '“Chop-chop!” Hopgood waves his dripping brush at her, much too fast. Flick! A big blob of paint sails through the air and lands, splat, right on Nibbleworth’s left horn. It glows a soft silver-blue.',
  '“Please, please don’t tell Farmer Oakapple,” begs Hopgood, wringing his hooves. Nibbleworth chews slowly and thoughtfully. “My lips are shut. But my horn isn’t.” Then {name} reads the label on the paint pot out loud: glows for seven nights.',
  'On Tuesday, Hopgood pulls a woolly hat over the glowing horn. One, two… ten goats. But the glow shines right through the stripy wool, brighter than ever, like a lantern in a sock. Two curious owls fly over to look.',
  'On Wednesday, he pats thick, squelchy mud all over the horn. Nibbleworth licks it straight off. “Mmm. Earthy, with a hint of worm. Delicious.” Now four owls come to look, and one brings a cousin.',
  'On Thursday, he ties on an enormous crown of daisies. Nibbleworth reaches up and eats every single one. “Peppery!” Now six owls, a moth and a hedgehog in a dressing gown come to look.',
  'On Friday, Nibbleworth hides behind the haystack. But the glow pops up over the top like a little moon rising. The whole valley comes to look, with flasks of cocoa, folding chairs and one small telescope.',
  'On Saturday night, Hopgood can’t sleep a wink. He paces round and round the barn until his bell clanks and the goats grumble. “Farmer Oakapple comes tomorrow! Chop-chop, think, think, THINK!”',
  '{name} sits down beside the worried yak. “Every time we hide it, it shines even more, and more animals come to look. Hiding isn’t working, Hopgood. What if we just tell Farmer Oakapple?”',
  'On Sunday, Farmer Oakapple the tortoise comes up the hill. Very. Slowly. Hopgood calls, “Chop-chop!” She does not go one bit faster. Tortoises never do, and they are proud of it.',
  'Hopgood can’t wait a moment longer. His bell clanks as he runs all the way down the hill to meet her. “It was me,” he puffs. “I was rushing, and I flicked glow paint on Nibbleworth’s horn.”',
  'Farmer Oakapple peers at the glowing horn over her spectacles. There is a long, slow, tortoise-y pause. Then she laughs until her shell wobbles. “So THAT’s the new little star I’ve seen on the hill all week!”',
  '“Thank you for telling me the truth,” she says kindly. “Next time, tell me on Monday. It saves a lot of daisies. And Hopgood? Slow down a little. Goats are never in a hurry, and neither are tortoises.”',
  'That night, Hopgood does not say “chop-chop” once. He waits for Nibbleworth. He even tastes the clover. “Hmm. Sweet.” Then he counts the goats into the barn, slowly and softly, one to ten. Nobody is left behind tonight.',
  'It’s the seventh night. The glow fades to one last tiny twinkle, like a goodnight wink. The barn is warm and quiet, and the hay smells of summer. Goodnight, ten goats. Goodnight, Hopgood. Goodnight, {name}.',
];

export default {
  id: 'hopgood-hustlewick-cannot-hide-a-glowing-horn',
  title: 'Hopgood Hustlewick Cannot Hide a Glowing Horn (Seven Nights!)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'counting-days',
  touches: ['counting-along', 'slow-down'],
  source: {
    tale: 'The Goat and the Goatherd',
    origin: "Aesop's Fables (Townsend no. 42)",
  },
  blurb:
    'Hopgood the yak is always in a chop-chop hurry, and on Monday he flicks glow paint onto a goat’s horn. A hat, some mud and a crown of daisies later, the whole valley has come to look. {name} has a better idea before slow Farmer Oakapple reaches the top of the hill.',
  lesson: 'You can’t hide something everyone can see, so tell the truth straight away.',
  artStyle:
    'Soft bedtime gouache with chalky pastel edges, deep indigo night skies over a rolling green hill, warm lamplight from a red barn and a freshly painted gate, and a single silver-blue glow that gets more noticeable on every page. Hopgood Hustlewick is a lanky young yak with a long, shaggy chestnut coat, short curved horns, big worried eyebrows and a brass bell on a red strap that swings when he hurries. Nibbleworth is a small cream-and-brown goat with a wispy beard, a dreamy half-smile and always something in her mouth (buttercups, mud, daisies); her left horn glows silver-blue from Monday to Sunday. Farmer Oakapple is an elderly, kind tortoise in a straw hat and a green gardening apron, with spectacles on a chain. The owls multiply page by page; a hedgehog in a striped dressing gown appears from Thursday. The child wears star-print pyjamas and wellies and carries a counting slate. Calm, cosy, quietly funny.',
  scenes: [
    'Dusk on Clatterhill: Hopgood the yak hurrying ten goats toward a red barn, bell swinging; the child counting on a slate.',
    'Monday: Hopgood splashing glow paint on the gate; nine goats trotting in; Nibbleworth far behind nibbling buttercups.',
    'Hopgood flicking his brush; a blob of paint flying in an arc; Nibbleworth’s left horn starting to glow silver-blue.',
    'Hopgood begging with paws together; Nibbleworth chewing calmly; the child reading the paint pot label: glows for seven nights.',
    'Tuesday: Nibbleworth in a stripy woolly hat, glow shining through the wool; two owls on the gate.',
    'Wednesday: muddy horn, Nibbleworth licking it clean with a long tongue; four owls watching.',
    'Thursday: a crown of daisies vanishing into Nibbleworth’s mouth; six owls, a moth and a hedgehog in a dressing gown.',
    'Friday: a haystack with a glow rising over its top like a moon; the whole valley gathered with cocoa and folding chairs.',
    'Saturday night: Hopgood pacing around the barn by lantern light, goats grumbling in the straw.',
    'The child sitting beside the worried yak on an upturned bucket, talking gently.',
    'Sunday: tiny Farmer Oakapple the tortoise at the bottom of the long hill, very far away; Hopgood waving “chop-chop” uselessly.',
    'Hopgood running down to meet her, puffing, pointing back at the glowing horn.',
    'Farmer Oakapple laughing so hard her shell wobbles; a little drawing in the sky of the “new star” she thought she saw.',
    'Farmer Oakapple patting Hopgood’s shaggy arm; the child smiling; a pile of chewed daisy stalks nearby.',
    'Evening: Hopgood walking slowly beside Nibbleworth, both tasting clover; the goats going in one by one with numbers above them.',
    'The seventh night in the cosy barn: ten sleeping goats, Hopgood curled in the straw, one last tiny twinkle on Nibbleworth’s horn.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'The horn is glowing! What should {name} say to Nibbleworth: “Are you okay?” or “Wow, it shines!”?',
      options: [
        {
          icon: '💛',
          label: 'Are you okay?',
          line: '“Are you okay?” asks {name}. Nibbleworth nods and keeps chewing.',
        },
        {
          icon: '✨',
          label: 'Wow, it shines!',
          line: '“Wow, it shines!” says {name}. Nibbleworth looks rather pleased.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Hopgood can’t sleep. What should {name} bring the worried yak: warm milk, or a soft blanket?',
      options: [
        {
          icon: '🥛',
          label: 'Warm milk',
          line: '{name} brings a cup of warm milk.',
        },
        {
          icon: '🌙',
          label: 'A soft blanket',
          line: '{name} brings a soft blanket.',
        },
      ],
    },
  ],
} satisfies StarterStory;
