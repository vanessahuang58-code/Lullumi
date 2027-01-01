import type { PageTexts, StarterStory } from '../types';

// Told as a countdown with a refrain ("Just one more!"), first as the thing
// Luna dreads, then as the cozy goodnight countdown she leads herself.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The Firefly Fair! Luna loves it.',
  '“Five more minutes,” says Dream.',
  'Five swings. “One more!”',
  'Four lanterns. “One more!”',
  'Three songs. “One more!”',
  'Two hugs. “One more!”',
  'One… “NO!” cries Luna.',
  'Breathe in. Breathe out.',
  '“Endings are sad,” says Luna.',
  '{name} has an idea!',
  'Pocket a happy thing.',
  'Lanterns! Swings! Hugs!',
  'Star picture of the fair!',
  'See you tomorrow!',
  'Luna helps a little firefly.',
  'Three, two, one. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tonight there’s a fair in the meadow. It has lanterns, music and a swing that hangs from the moon! Luna the star pup loves it so much.',
  '“In five minutes, it’s time for bed,” says Dream the bunny. She rings a little bell. Ding! Luna feels sad. She doesn’t want to go.',
  'They have five minutes left. Luna goes on the moon swing five times. “Just one more!” she says. Ding! goes the bell.',
  'Now they have four minutes left. Four paper lanterns float up into the sky. “Just one more!” says Luna. Ding!',
  'Now they have three minutes left. They sing three silly songs with Barnaby the bear. “Just one more!” says Luna. Ding!',
  'Now they have two minutes left. Luna gives everyone two big hugs. “Just one more!” she says. Ding!',
  'Now they have one minute left. The music stops. The lights go out. “NO!” cries Luna. “I don’t want it to end!”',
  'Mochi the panda sits down next to her. “Breathe with me,” says Mochi. “Breathe in, like you’re smelling a flower. Breathe out, like you’re blowing out a candle.”',
  'Now Luna can talk. “When something fun is over, I’m sad,” she says. “It feels like it’s gone.”',
  '“It’s not gone if you remember it,” says {name}. “Think about the part you liked best. Then we’ll pretend to put it in our pockets!”',
  'So everyone picks the part they liked best. Dream picks the lanterns. Barnaby picks the silly songs. They put them in their pockets.',
  '“I liked it best when we were all together,” says Luna. She puts that in her pocket, too.',
  'Then Luna makes a picture in the sky with the stars. It’s a picture of the fair! Now they can see it every night.',
  '“When we say goodnight, it’s not the end,” says Dream. “It means we’ll see each other tomorrow.” Luna’s tail starts to wag.',
  'Then a little firefly starts to cry. “I don’t want the fair to end!” “I know how you feel,” says Luna. “I can show you how to keep it in your pocket.”',
  '“Three stars. Two yawns. One hug,” says Luna. She rings the bell very softly. Ding! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is the last night of the Firefly Fair in Starlight Meadow. There are lanterns and music and a swing that hangs from the moon. Luna the star pup loves it more than anything.',
  '“Five more minutes, then it’s bedtime,” says Dream the bunny. Luna’s tummy goes tight and fluttery. Endings are the hardest thing of all for Luna. Dream loves a plan, and she has a little silver bell to tell everyone what the plan is. Ding!',
  'Five more minutes. Five rides on the moon swing, whoosh, up to the stars and back. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Four more minutes. Four paper lanterns float up into the sky like little moons. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Three more minutes. Three silly songs with Barnaby the bear, who falls asleep in the middle of the third one. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Two more minutes. Two great big hugs for everyone. “Just one more!” says Luna, and squeezes tight. Ding! goes Dream’s bell.',
  'One more minute. The music stops. The lanterns go dim. “NO!” cries Luna. “I don’t want it to end!” And a big, sad howl comes out.',
  'Mochi the panda sits down beside her, calm as a cloud. “Breathe with me,” says Mochi. “Smell the flower. Blow out the candle.” Luna breathes. In. Out.',
  '“When fun things end,” says Luna quietly, “it feels like they’re gone forever. Like they never even happened.”',
  '{name} has an idea. “What if we keep the fun in our pockets? Everyone picks their favorite part, and we keep it.”',
  'Dream picks the lanterns. Barnaby picks the snoring song. Mochi picks the quiet bit by the pond. They each pretend to tuck it into a pocket.',
  'Luna thinks. “My favorite part,” she says, “was everybody being here together.” She tucks it in her pocket, right by her heart.',
  'Then Luna hums her sleepy hum and joins the stars into a picture of the fair: a swing, a lantern and all her friends. Now it’s in the sky, too.',
  '“Every goodnight is really a see-you-tomorrow,” says Dream. “And tomorrow, there are pancakes.” Luna’s tail gives a little wag.',
  'Just then, a tiny firefly starts to cry. “I don’t want the fair to end!” Luna smiles. “I know,” she says. “Want to learn the pocket trick?”',
  'Then Luna leads the countdown, soft and slow. “Three stars. Two yawns. One hug. See you tomorrow.” Dream lets Luna ring the little bell. Ding, very softly. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is the very last night of the Firefly Fair in Starlight Meadow. There are paper lanterns, fiddle music, honey cakes and a swing that hangs all the way down from the moon. Luna the star pup loves it more than anything in the world.',
  '“Five more minutes, then it’s bedtime,” says Dream the bunny gently. Luna’s tummy goes tight and fluttery, like it’s full of moths. Endings are the very hardest thing of all for Luna. Dream loves a plan, and she has a little silver bell to tell everyone what the plan is. Ding!',
  'Five more minutes. Five rides on the moon swing: whoosh, up to the stars, and whoosh, back down again. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Four more minutes. Four paper lanterns float up into the sky like little glowing moons, getting smaller and smaller. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Three more minutes. Three silly songs with Barnaby the bear, who yawns through the first, mumbles through the second, and snores right through the third. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Two more minutes. Two great big hugs for every single friend. “Just one more!” says Luna, and squeezes extra tight. Ding! goes Dream’s bell.',
  'One more minute. The fiddle stops. The lanterns go dim. “NO!” cries Luna. “I don’t want it to end!” And a big, sad, wobbly howl comes out before she can stop it.',
  'Mochi the panda sits down beside her, calm as a cloud. “Breathe with me,” says Mochi. “Smell the flower,” and they breathe in slowly. “Blow out the candle,” and they breathe out slowly. In. Out. In. Out.',
  '“When fun things end,” says Luna in a small voice, “it feels like they’re gone forever. Like they disappear, and never even happened at all.”',
  '{name} has an idea. “What if we keep the fun in our pockets? Everybody picks their very favorite part of the fair, and we keep it, so it can’t disappear.”',
  'Dream picks the floating lanterns. Barnaby picks the snoring song, which makes everyone giggle. Mochi picks the quiet bit by the pond. One by one, they pretend to tuck their favorite part into a pocket.',
  'Luna thinks hard. “My favorite part,” she says, “was everybody being here together.” And she tucks it into her pocket, right next to her heart.',
  'Then Luna hums her sleepy little hum and joins the stars, one by one, into a picture of the whole fair: a swing, a lantern, and all her friends holding paws. Now the fair is in the sky, too.',
  '“You know what?” says Dream. “Every goodnight is really a see-you-tomorrow. And tomorrow, there are pancakes.” Luna’s tail gives a little wag, all by itself.',
  'Just then, a tiny firefly starts to cry. “I don’t want the fair to end!” Luna smiles a soft smile. “I know just how you feel,” she says. “Do you want to learn the pocket trick?”',
  'Then Luna leads the countdown, soft and slow, for everyone. “Three twinkly stars. Two big yawns. One goodnight hug. See you tomorrow.” Dream lets Luna ring the little bell. Ding, very softly. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is the very last night of the Firefly Fair in Starlight Meadow. There are paper lanterns, fiddle music, sticky honey cakes and a swing that hangs all the way down from the moon. Luna the star pup loves it more than anything else in the whole world.',
  '“Five more minutes, then it’s bedtime,” says Dream the bunny gently. Luna’s tummy goes tight and fluttery, like it’s full of moths. Endings are the very hardest thing of all for Luna, even harder than waiting. Dream loves a plan, and she has a little silver bell to tell everyone what the plan is. Ding!',
  'Five more minutes. Five rides on the moon swing: whoosh, up and up to the stars, and whoosh, all the way back down again, with her ears flying out behind. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Four more minutes. Four paper lanterns float up into the sky like little glowing moons, getting smaller and smaller and smaller. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Three more minutes. Three silly songs with Barnaby the bear, who yawns through the first one, mumbles through the second one, and snores right through the third. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Two more minutes. Two great big hugs for every single friend at the fair. “Just one more!” says Luna, and squeezes extra, extra tight. Ding! goes Dream’s bell.',
  'One more minute. The fiddle stops. The lanterns go dim, one after another. “NO!” cries Luna. “I don’t want it to end!” And a big, sad, wobbly howl comes out of her before she can stop it.',
  'Mochi the panda sits down beside her, calm as a cloud. “Breathe with me,” says Mochi. “Smell the flower,” and they breathe in slowly through their noses. “Blow out the candle,” and they breathe out slowly. In. Out. In. Out.',
  '“When fun things end,” says Luna in a small voice, “it feels like they’re gone forever. Like they just disappear, and never even happened at all.”',
  '{name} has an idea. “What if we keep the fun in our pockets? Everybody picks their very favorite part of the fair, and we keep it with us, so it can’t ever disappear.”',
  'Dream picks the floating lanterns. Barnaby wakes up just long enough to pick the snoring song, which makes everyone giggle. Mochi picks the quiet bit by the pond. One by one, they pretend to tuck their favorite part into a pocket.',
  'Luna thinks very hard. “My favorite part,” she says, “was everybody being here together.” And she tucks it carefully into her pocket, right next to her heart.',
  'Then Luna hums her sleepy little hum and joins the stars, one by one, into a picture of the whole fair: a swing, a lantern, and all her friends holding paws. Now the fair is up in the sky, too, where everyone can see it.',
  '“You know what?” says Dream. “Every goodnight is really a see-you-tomorrow, wearing pajamas. And tomorrow, there are pancakes.” Luna’s tail gives a little wag, all by itself.',
  'Just then, a tiny firefly starts to cry. “I don’t want the fair to end!” Luna smiles a soft smile and bends down. “I know just how you feel,” she says. “Do you want to learn the pocket trick?”',
  'Then Luna leads the countdown, soft and slow, for everyone in the meadow. “Three twinkly stars. Two big yawns. One goodnight hug. See you tomorrow.” Dream lets Luna ring the little bell. Ding, very softly. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It is the very last night of the Firefly Fair in Starlight Meadow. There are paper lanterns strung between the trees, fiddle music, sticky honey cakes, a pond full of floating candles, and a swing that hangs all the way down from the moon. Luna the star pup loves it more than anything else in the whole world.',
  '“Five more minutes, then it’s bedtime,” says Dream the bunny gently. Luna’s tummy goes tight and fluttery, as if it’s full of moths bumping into each other. Endings are the very hardest thing of all for Luna, even harder than waiting, even harder than being brave. Dream loves a plan, and she has a little silver bell to tell everyone what the plan is. Ding!',
  'Five more minutes. Five rides on the moon swing: whoosh, up and up and up to the stars, close enough to say hello, and whoosh, all the way back down again, with her ears flying out behind her. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Four more minutes. Four paper lanterns float up into the sky like little glowing moons, getting smaller and smaller and smaller until they are only freckles of light. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Three more minutes. Three silly songs with Barnaby the bear, who yawns all the way through the first one, mumbles the words to the second one, and snores right through the third. “Just one more!” says Luna. Ding! goes Dream’s bell.',
  'Two more minutes. Two great big hugs for every single friend at the fair, even the shy ones. “Just one more!” says Luna, and squeezes extra, extra tight, as if hugging hard enough could stop the clock. Ding! goes Dream’s bell.',
  'One more minute. The fiddle stops. The lanterns go dim, one after another, like a row of tired eyes closing. “NO!” cries Luna. “I don’t want it to end!” And a big, sad, wobbly howl comes out of her before she can stop it.',
  'Mochi the panda sits down beside her in the grass, calm as a cloud. She doesn’t say “Don’t be sad.” She says, “Breathe with me. Smell the flower,” and they breathe in slowly through their noses. “Blow out the candle,” and they breathe out slowly. In. Out. In. Out.',
  '“When fun things end,” says Luna in a very small voice, “it feels like they’re gone forever. Like they just disappear, poof, and never even happened at all. And I can’t get them back.”',
  '{name} has an idea. “What if we keep the fun in our pockets? Everybody picks their very favorite part of the fair, and we keep it with us, so it can’t ever, ever disappear.”',
  'Dream picks the floating lanterns. Barnaby wakes up just long enough to pick the snoring song, which makes everyone giggle. Mochi picks the quiet bit by the pond, where the candles wobbled. One by one, they pretend to fold up their favorite part and tuck it into a pocket.',
  'Luna thinks very hard, the way you think when something matters. “My favorite part,” she says slowly, “was everybody being here together.” And she tucks it carefully into her pocket, right next to her heart, where it’s warm.',
  'Then Luna hums her sleepy little hum and joins the stars, one by one, into a picture of the whole fair: a swing, a lantern, and all her friends holding paws in a long, wiggly line. Now the fair is up in the sky, too, where anyone can see it.',
  '“You know what?” says Dream, snuggling close. “Every goodnight is really just a see-you-tomorrow, wearing pajamas. And tomorrow, there are pancakes. With blueberries.” Luna’s tail gives a little wag, all by itself, without asking her first.',
  'Just then, a tiny firefly by the pond starts to cry. “I don’t want the fair to end!” Luna smiles a soft smile and bends down close. “I know exactly how you feel,” she says. “It’s the hardest thing. Do you want to learn the pocket trick?”',
  'Then Luna leads the countdown, soft and slow, for everyone in the meadow, and this time it doesn’t feel like an ending at all. “Three twinkly stars. Two big yawns. One goodnight hug. See you tomorrow.” Dream lets Luna ring the little bell. Ding, very softly. Goodnight, {name}.',
];

export default {
  id: 'just-one-more-minute-luna',
  title: 'Just One More Minute, Luna',
  mood: 'bedtime',
  genre: 'friends',
  blurb:
    'Five more minutes. Four more. Three… The Firefly Fair is ending, and Luna the star pup can’t bear it. Can {name} find a way to make goodnight feel less like goodbye?',
  lesson:
    'Endings are hard, but the good things we share stay with us, and every goodnight is a see-you-tomorrow.',
  artStyle:
    'Soft, glowing night-fair art in watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode): deep blue and violet sky, warm amber paper lanterns strung between trees, a pond with floating candles, a swing hanging down from a big crescent moon, fireflies. Each countdown page shows the number large and soft in the scene (five swings, four lanterns, three songs, two hugs, one moment). Luna is a small grey wolf pup with a glowing gold star on her head; Dream is a white bunny with a pink nose; Mochi is a round calm giant panda; Barnaby is a big sleepy brown bear in a striped nightcap. Gentle and cozy.',
  scenes: [
    'The Firefly Fair: lanterns, fiddle, honey cakes, the moon swing; Luna delighted.',
    'Dream saying five more minutes; Luna’s worried face.',
    'Luna on the moon swing, whooshing up to the stars.',
    'Four lanterns floating up and getting smaller.',
    'Barnaby asleep mid-song with a fiddle; Luna begging for one more.',
    'Luna hugging her friends tight.',
    'The lanterns going dim; Luna howling with big feelings.',
    'Mochi beside Luna, both breathing slowly, paws on tummies.',
    'Luna small and sad in the grass, speaking quietly.',
    'The child explaining the pocket idea, patting a pocket.',
    'Each friend pretending to tuck a favorite memory into a pocket.',
    'Luna tucking her memory in, paw over heart.',
    'A star picture of the fair glowing in the sky.',
    'Dream snuggling Luna, a little thought bubble of blueberry pancakes.',
    'Luna bending down to comfort a tiny crying firefly.',
    'Everyone sleepy under the star picture as Luna leads the countdown.',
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
      ask: 'How should {name} push Luna on the moon swing: gentle and slow, or super high?',
      options: [
        {
          icon: '🌙',
          label: 'Gentle and slow',
          line: '{name} gives Luna one more gentle push. Swish.',
        },
        {
          icon: '🚀',
          label: 'Super high',
          line: '{name} gives Luna one more super-high push. Wheee!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'What is {name}’s favorite part of the fair to keep in a pocket: the lanterns, or the moon swing?',
      options: [
        {
          icon: '🏮',
          label: 'The lanterns',
          line: '{name} tucks the floating lanterns into a pocket.',
        },
        {
          icon: '🌙',
          label: 'The moon swing',
          line: '{name} tucks the moon swing into a pocket.',
        },
      ],
    },
  ],
} satisfies StarterStory;
