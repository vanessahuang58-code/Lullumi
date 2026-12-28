import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clip-clop, {name}!',
  'Ride? Righto! Wheee!',
  'Shocking! Swap!',
  'Both ride! AH-CHOO!',
  'Poor donkey! Lift!',
  'Heave! Grunt! Hmmph.',
  'Wobble… SPLOOSH!',
  'Gloop! Righto?',
  'Radishley, what do you want?',
  'Hee-haw! Dough!',
  'Mmmf! Mmmf!',
  'No, thank you!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} goes to the market with Nana, little Scoot and Radishley the donkey. They all walk. Clip-clop!',
  '“That’s silly!” say some hens. “Somebody should ride the donkey!” “Righto!” says Nana. That means yes. So Scoot rides. Wheee!',
  '“That’s bad!” say some goats. “Nana should ride!” “Righto!” says Nana. So they swap. Now Nana rides, and Scoot walks.',
  '“Poor Scoot!” say some ducks. “Righto!” So now they both ride. Wobble! That’s heavy for a donkey. AH-CHOO!',
  '“Poor donkey!” say some sheep. Nana thinks. “Righto! Then we’ll carry the donkey!”',
  'Heave! Up goes Radishley, onto the cart with the bags of flour. She sits and eats a flower. They all push!',
  'They push the cart over a bridge. Nana sneezes. AH-CHOO! The cart tips over! SPLOOSH! They all fall in the river.',
  'The flour gets wet too. Now it’s all sticky! And all the animals tell them what to do. They all say different things!',
  'Nobody asked the donkey! So {name} asks her. “Radishley, what do YOU want?” “Hee-haw! I want us all to walk!”',
  'Nana laughs. “We tried to make everybody happy. But nobody was!” Then she sniffs the sticky flour. “It’s dough!”',
  'So they bake buns for everyone. Now the animals’ mouths are full. Mmmf! They can’t tell Nana what to do!',
  'They all walk home, side by side. “You should…” says a crow. “No, thank you!” says Nana. Clip-clop!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Creak, creak goes the windmill. {name}, Nana Badger, little Scoot and Radishley the big donkey set off for market. Clip-clop!',
  'Hens cluck, “Silly! Why walk? Somebody ride!” “Righto!” says Nana. Up goes Scoot. Wheee! Radishley sighs. “Hmmph.”',
  'Goats bleat, “Shocking! The little one rides and Nana walks!” “Righto!” Swap! Scoot copies them in a goaty voice: “Shocking!”',
  'Ducks quack, “Poor Scoot! Why make the little one walk?” “Righto!” Both climb on. Radishley wobbles. Nana sneezes flour. AH-CHOO!',
  'Sheep baa, “Two on one donkey? Poor Radishley!” Nana scratches her head. “Righto. Then we’ll carry Radishley!”',
  'Heave! Grunt! Puff! Up goes Radishley onto the flour cart. She sits there munching a daisy while everyone else pushes.',
  'Wobble, wobble, across the bridge. Scoot does every voice at once. Nana sneezes. AH-CHOO! The cart tips. SPLOOSH!',
  'Everyone is soggy. The flour and the river water make gloop! The animals on the bridge all shout different advice.',
  '{name} asks the one thing nobody asked. “Radishley, what do YOU want?” Radishley shakes her ears. “Hee-haw! Walk. Together. Slowly.”',
  'Nana laughs. “Try to please everybody, and you please nobody, not even the donkey!” Then she sniffs the gloop. “Dough!”',
  'They bake it on the warm market stones. Squish, pat, sizzle! Everyone gets a bun. Mmmf! Mmmf! At last, no advice.',
  'Home they walk, side by side. A crow croaks, “You should…” “No, thank you!” says Nana. Scoot copies her. Clip-clop!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Creak, creak goes the windmill on Puffcloud Hill. {name}, Nana Grumblegrist the badger, Nana’s cheeky grandcub Scoot and Radishley, the calmest donkey ever, set off for market with sacks of flour. Clip-clop!',
  'Hens cluck, “Silly! Why walk when you have a donkey? Somebody ride!” Nana never says no to anybody. “Righto!” Up goes Scoot. Wheee! Radishley sighs through her nose. “Hmmph.”',
  'Goats on a bench bleat, “Shocking! The little one rides while poor Nana walks!” “Righto!” Swap! Scoot hops down and copies them in a wobbly goat voice: “Shoooocking!”',
  'Ducks quack, “Poor Scoot! Why make the little one walk?” “Righto!” Both climb on. Radishley’s knees wobble. Nana gets flustered and sneezes a cloud of flour. AH-CHOO!',
  'Sheep baa, “Two of you on one donkey? Poor Radishley!” Nana scratches her floury head. Everyone has told her something different. “Righto,” she sighs. “Then we’ll carry Radishley!”',
  'Heave! Grunt! Puff! Up goes Radishley onto the little flour cart. She sits there like a queen, munching a daisy, while everybody else pushes. Creak, creak, creak.',
  'Wobble, wobble, across Wobblebridge. Scoot does every voice at once: “Shocking! Silly! Poor donkey!” Nana sneezes. AH-CHOO! The cart tips sideways. SPLOOSH! Into the shallow river!',
  'Everyone is soggy. The flour sacks burst, and flour plus water makes… gloop. On the bridge, the hens, goats, ducks and sheep all shout different advice. Nana spins round. “Righto? Righto?”',
  '{name} asks the one question nobody asked. “Radishley, what do YOU want?” Radishley wiggles her long ears. “Hee-haw. I want to walk. Together. Slowly. With a nap at the end.”',
  'Nana laughs until she hiccups. “I tried to please everybody, and I pleased nobody, not even the donkey!” Then she sniffs the gloop on her paws. “Ooh. That’s dough!”',
  'They bake it on the warm stones at the market. Squish, pat, sizzle! Every hen, goat, duck and sheep gets a bun. Mmmf! Mmmf! For the first time all day, nobody gives any advice.',
  'Home they walk, side by side, Radishley carrying only a daisy. A crow croaks, “You know what you should do…” “No, thank you!” says Nana kindly. “No, thank you!” copies Scoot. Clip-clop.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Creak, creak goes the windmill on Puffcloud Hill, under two warm suns. {name}, Nana Grumblegrist the badger, Nana’s cheeky grandcub Scoot and Radishley, the biggest, calmest donkey ever, set off for market with sacks of flour. Clip-clop!',
  'Hens by the gate cluck, “Silly! Why walk when you have a donkey? Somebody ride!” Nana never says no to anybody. “Righto!” Up goes Scoot. Wheee! Radishley sighs through her velvety nose. “Hmmph.”',
  'Old goats on a bench bleat, “Shocking! The little one rides while poor Nana walks!” “Righto!” Swap! Scoot hops down and copies them in a wobbly goat voice: “Shoooocking!” Radishley rolls her eyes.',
  'Ducks by the pond quack, “Poor little Scoot! Why make the little one walk?” “Righto!” Both climb on. Radishley’s knees wobble. Nana gets flustered and sneezes an enormous cloud of flour. AH-CHOO!',
  'Sheep in a field baa, “Two of you on one donkey? Poor Radishley!” Nana scratches her floury head. Everybody has told her something different. “Righto,” she sighs. “Then we’ll carry Radishley ourselves!”',
  'Heave! Grunt! Puff! Up goes Radishley onto the little flour cart. She sits there like a queen, munching a daisy, while everybody else pushes and pants. Creak, creak, creak goes the cart.',
  'Wobble, wobble, across the narrow Wobblebridge. Scoot does every voice at once: “Shocking! Silly! Poor donkey!” Nana gets flustered and sneezes. AH-CHOO! The cart tips sideways. SPLOOSH! Into the shallow river they go!',
  'Everyone is soggy. The flour sacks burst, and flour plus river water makes… gloop. Up on the bridge, the hens, goats, ducks and sheep all shout different advice. Nana spins round and round. “Righto? Righto? RIGHTO?”',
  '{name} asks the one question nobody has asked all day. “Radishley, what do YOU want?” Radishley wiggles her long ears. “Hee-haw. I want to walk. All together. Slowly. With a nice nap at the end.”',
  'Nana laughs until she hiccups. “I tried to please everybody, and I pleased nobody, not even the donkey!” Then she sniffs the gloop on her paws. “Ooh. Gloop plus sunshine… that’s bread dough!”',
  'They bake it on the warm stones by the market oven. Squish, pat, sizzle! Every hen, goat, duck and sheep gets a bun. Mmmf! Mmmf! For the first time all day, nobody gives anybody any advice.',
  'Home they walk, side by side, with Radishley carrying nothing but a daisy. A crow on a fence croaks, “You know what you should do…” “No, thank you!” says Nana kindly. “No, thank you!” copies Scoot. Clip-clop.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Creak, creak goes the windmill on Puffcloud Hill, under two warm suns. {name}, Nana Hepzie Grumblegrist the badger, Nana’s cheeky grandcub Scoot and Radishley, the biggest, calmest donkey in the galaxy, set off for market with three fat sacks of flour. Clip-clop, skip-skip, shuffle!',
  'Hens by the gate cluck, “Silly! Why walk when you have a perfectly good donkey? Somebody ride!” Nana has never said no to anybody in her whole life. “Righto!” Up goes Scoot. Wheee! Radishley sighs through her velvety nose. “Hmmph.”',
  'Old goats on a bench bleat, “Shocking! The little one rides while poor old Nana walks!” “Righto!” Swap! Scoot hops down and copies them in a wobbly, beardy goat voice: “Shoooocking!” Radishley rolls her big brown eyes.',
  'Ducks by the pond quack, “Poor little Scoot! Why make the little one walk all that way?” “Righto!” Both climb on. Radishley’s knees wobble like jelly. Nana gets so flustered that she sneezes an enormous cloud of flour. AH-CHOO!',
  'Sheep in a field baa, “Two of you on one donkey? Poor, poor Radishley!” Nana scratches her floury head. Everybody has told her something different, and she has said “Righto” to all of them. “Then we’ll carry Radishley ourselves!”',
  'Heave! Grunt! Puff! Up goes Radishley onto the little flour cart. She sits there like a queen on a throne, munching a daisy, while everybody else pushes and pants and turns pink. Creak, creak, creak goes the poor cart.',
  'Wobble, wobble, across the narrow Wobblebridge. Scoot does every voice at once: “Shocking! Silly! Poor donkey! Somebody ride!” Nana gets flustered and sneezes. AH-CHOO! The cart tips sideways. SPLOOSH! Into the shallow, giggly river they go!',
  'Everyone is soggy from ears to toes. The flour sacks burst, and flour plus river water makes… gloop. Up on the bridge, the hens, goats, ducks and sheep all shout different advice at once. Nana spins round and round. “Righto? Righto? RIGHTO?”',
  '{name} wades over and asks the one question nobody has asked all day. “Radishley, what do YOU want?” Radishley wiggles her long ears and thinks. “Hee-haw. I want to walk. All of us together. Slowly. With a nice nap at the end.”',
  'Nana laughs until she hiccups. “I tried to please everybody, and I pleased nobody, not even the donkey!” Then she sniffs the gloop on her paws, and her whiskers twitch. “Ooh. Gloop plus sunshine plus a pinch of luck… that’s bread dough!”',
  'They bake it on the warm stones by the market oven. Squish, pat, sizzle! Every hen, goat, duck and sheep gets a golden bun. Mmmf! Mmmf! Mmmf! For the first time all day, nobody gives anybody any advice at all.',
  'Home they walk, side by side, with Radishley carrying nothing heavier than a daisy. A crow on a fence croaks, “You know what you really should do…” “No, thank you!” says Nana kindly. “No, thank you!” copies Scoot, in a perfect crow voice. Clip-clop.',
];

export default {
  id: 'nana-grumblegrist-says-righto',
  title: 'Nana Grumblegrist Says Righto (SPLOOSH)',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'mischief',
  touches: ['cheeky-and-patient', 'oops-to-wow'],
  source: {
    tale: 'The Miller, His Son, and Their Ass',
    origin: 'Aesop’s Fables (Townsend no. 144)',
  },
  blurb:
    'Nana Grumblegrist says “Righto!” to every hen, goat, duck and sheep with an opinion, until she and Scoot are carrying an enormous donkey across a very wobbly bridge. Only {name} thinks to ask the donkey.',
  lesson:
    'If you try to please everybody, you please nobody, so listen kindly, then decide for yourself.',
  artStyle:
    'Bright risograph print look in tomato red, sunflower yellow, river teal and soft pink, with grainy overlaps, big sound words lettered into the pictures and lots of physical comedy. Puffcloud Hill is a round green hill under two small suns with a white windmill whose sails creak; the road winds past a hen gate, a goat bench, a duck pond and a sheep field to narrow, bendy Wobblebridge over a shallow pebbly river and a busy market with a domed bread oven. Nana Hepzie Grumblegrist is a stout old badger dusted white with flour from ears to apron, with a red spotted kerchief, round cheeks and a nose that puffs a little flour cloud whenever she sneezes. Scoot is her tiny, cheeky badger grandcub in yellow dungarees with one strap always undone, pulling faces and copying voices (show him miming each animal). Radishley is an enormous, patient grey donkey with a cream muzzle, sleepy half-closed eyes, very long ears and a daisy always in her mouth. The hens, goats, ducks and sheep stand on the bridge at the end, each pointing a different way.',
  scenes: [
    'The creaking windmill on Puffcloud Hill under two suns; the child, Nana, Scoot and Radishley setting off with flour sacks.',
    'Hens at a gate pointing; Scoot plopped on Radishley’s back shouting “Wheee!”; Radishley sighing.',
    'Goats on a bench tutting; Nana riding, Scoot walking behind pulling a goat face with a pretend beard.',
    'Ducks quacking by a pond; Nana and Scoot both on Radishley, her knees wobbling; a big flour-sneeze cloud.',
    'Sheep in a field; Nana scratching her floury head, the child and Scoot looking at the huge donkey.',
    'Radishley sitting on the small flour cart like a queen, munching a daisy, while everyone else pushes, red-faced.',
    'On narrow Wobblebridge: Nana mid-sneeze, the cart tipping, everyone flying into the river in a huge splash.',
    'Everyone soggy in the shallow river, gloopy flour everywhere; all the animals on the bridge pointing different ways.',
    'The child, knee-deep, asking Radishley, who flicks her ears and thinks.',
    'Nana laughing and hiccupping, holding up a gloopy paw, sniffing it with wide eyes.',
    'The market oven: buns baking on warm stones; every animal munching, cheeks round, silent at last.',
    'Walking home side by side in the evening light; a crow on a fence opening its beak; Nana and Scoot both saying “No, thank you!”',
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
      ask: 'Which end of the enormous donkey should {name} help lift: the front end or the back end?',
      options: [
        {
          icon: '👂',
          label: 'The front end',
          line: '{name} lifts the front end. Slurp! Radishley licks {name}’s ear.',
        },
        {
          icon: '🐴',
          label: 'The back end',
          line: '{name} lifts the back end. Swish! Radishley’s tail tickles {name}’s nose.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What shape should {name} and Scoot pat the dough into: donkey buns or sneezing-Nana buns?',
      options: [
        {
          icon: '🫏',
          label: 'Donkey buns',
          line: 'Pat, pat! {name} and Scoot make donkey buns with very long ears.',
        },
        {
          icon: '🤧',
          label: 'Sneezing-Nana buns',
          line: 'Pat, pat! {name} and Scoot make Nana buns with puffed-out cheeks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
