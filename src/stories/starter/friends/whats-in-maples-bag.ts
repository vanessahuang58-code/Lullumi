import type { PageTexts, StarterStory } from '../types';

// A treasure inventory: the reader learns exactly what is in Maple’s bag, then
// watches it empty out, one thing at a time, and fill up again with presents.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Maple has a bag. Clink! Clank!',
  'String. Leaf. Spoon. Bell. Button. Marble.',
  'Up the mountain with {name}!',
  'Snap! Mochi’s sandal!',
  'String! Thank you, Maple.',
  'Rain! Leaf umbrella!',
  'A baby goat. Water? Spoon!',
  'Ring! Mama goat comes!',
  'Pop! A button!',
  'Just one marble left.',
  'Chilly! Tail blanket!',
  'Sunset!',
  'A marble for {name}!',
  'Empty bag? Room!',
  'Clink! Clank! Presents!',
  'See you tomorrow, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Maple. Maple is a red panda with a big bag. It goes clink and clank when Maple walks. What’s inside?',
  'There’s a string, a big leaf and a spoon. There’s a bell and a button. And there’s a blue marble. That’s Maple’s favorite!',
  'Today, Maple is climbing a mountain with {name} and Mochi the panda. They want to see the sun go down from the top.',
  'Snap! Mochi’s sandal breaks. “Do you have something in your bag that can fix it?” asks Mochi. Maple holds the bag tight. Maple doesn’t want to share.',
  'But Mochi can’t walk with a broken sandal. So Maple takes out the string! Mochi ties the sandal on with it. “Thank you, Maple!”',
  'Now it starts to rain. Maple takes out the big leaf. They all get under it. It’s an umbrella!',
  'Then they find a baby goat. The goat is lost, and so thirsty! There’s some water, but the goat can’t reach it. Maple takes out the spoon and gives the goat a drink.',
  '“Where’s my mama?” cries the baby goat. Maple takes out the bell and rings it. Ding, ding! Mama Goat hears it, and she comes running!',
  'They get to the top. It’s so windy! Pop! The button comes off Mochi’s jacket and rolls away. But Maple has a button in the bag!',
  'Maple gave so many things away. Now there’s just one thing left in the bag. It’s the blue marble.',
  'It’s cold up here. Maple has a big fluffy tail. It goes around everybody like a blanket! Now they’re warm.',
  'The sun goes down. The sky is orange and pink. It’s so pretty!',
  'Maple takes out the blue marble and gives it to {name}. “It’s my favorite thing,” says Maple. “I want you to have it.”',
  '“Now my bag is empty,” says Maple. “That’s okay,” says Mochi. “Now there’s room for new things!”',
  'Mochi puts a leaf in the bag. {name} puts in a pretty stone. Now the bag goes clink and clank again!',
  'What’s in Maple’s bag now? Presents from friends! See you tomorrow, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Maple the red panda. And this is Maple’s bag. It is very full. It clinks. It clanks. What’s in Maple’s bag? Nobody knows.',
  'Here’s what’s in it. (Shh, don’t tell.) One string. One big leaf. One bent spoon. One tiny bell. One button. And one blue marble, Maple’s favorite. “You never know,” says Maple.',
  'Today, Maple, Mochi the panda and {name} are climbing Misty Bamboo Mountain to watch the sunset from the very top.',
  'Halfway up, Mochi’s sandal strap snaps. “Oh no,” says Mochi. “Maple, is there anything in your bag?” Maple holds the bag very tight. Those are Maple’s things.',
  'Maple looks at Mochi’s floppy sandal. Maple looks at the bag. Then Maple pulls out the string. Mochi ties her sandal. “Thank you!” Clink. The bag is a little lighter.',
  'Then it starts to drizzle. Drip, drip, drip. This time Maple waits only a moment. Out comes the big leaf. An umbrella! Clank. The bag is lighter again.',
  'In the mist, they find a baby goat, all alone and thirsty. There’s a little spring, but the goat can’t reach. Out comes the bent spoon. Scoop, sip, scoop, sip.',
  '“Where’s my mama?” bleats the baby goat. Out comes the tiny bell. Ring-a-ling! Ring-a-ling! Far away, Mama Goat hears it and comes running.',
  'At the top, the wind blows hard. Pop! A button flies off Mochi’s jacket and rolls away down the mountain. Out comes Maple’s button. It fits!',
  'Now there is only one thing left in the bag: the blue marble. Maple looks into the bag. It feels funny. Light. Almost empty.',
  'It gets chilly. So Maple wraps a big, fluffy, striped tail around everyone. Red pandas use their tails as warm blankets when it’s cold.',
  'Snug in the tail, they watch the sunset. The sky turns orange and red and pink, the very same colors as Maple.',
  'Then Maple takes out the blue marble and puts it in {name}’s hand. “This is for you,” says Maple. “It’s my favorite.”',
  '“Now my bag is empty,” says Maple quietly. “It’s not empty,” says Mochi. “It has room.” Mochi puts in a bamboo leaf. {name} puts in a smooth, round pebble.',
  'On the way down the mountain, the bag goes clink, clank again. What’s in Maple’s bag now? Presents from friends.',
  'And the next time someone needs something? Maple knows just what to say. “You never know. Let me look.” See you tomorrow, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Maple the red panda. And this is Maple’s bag. It is very, very full. It clinks. It clanks. It jingles when Maple walks. What’s in Maple’s bag? Nobody knows.',
  'Here’s what’s in it. (Shh, don’t tell anyone.) One string. One big leaf. One bent spoon. One tiny bell. One button. And one blue marble, Maple’s very favorite thing. “You never know,” says Maple.',
  'Today, Maple, Mochi the panda and {name} are climbing all the way up Misty Bamboo Mountain to watch the sunset from the very top.',
  'Halfway up, Mochi’s sandal strap snaps. “Oh no,” says Mochi. “Maple, is there anything in your bag that could help?” Maple holds the bag very tight. Those are Maple’s things.',
  'Maple looks at Mochi’s floppy sandal. Maple looks at the bag. Maple looks at the sandal again. Then Maple pulls out the string. Mochi ties her sandal. “Thank you!” Clink. The bag is a little lighter.',
  'Then it starts to drizzle. Drip, drip, drip. This time Maple waits only a moment. Out comes the big leaf. An umbrella for everyone! Clank. The bag is lighter again.',
  'In the mist, they find a baby goat, all alone and very thirsty. There’s a little spring in the rocks, but the goat can’t reach it. Out comes the bent spoon. Scoop, sip, scoop, sip.',
  '“Where’s my mama?” bleats the baby goat. Out comes the tiny bell. Ring-a-ling! Ring-a-ling! Far away in the mist, Mama Goat hears it and comes running.',
  'At the top, the wind blows hard. Pop! A button flies off Mochi’s jacket and rolls all the way down the mountain. Out comes Maple’s button. It fits perfectly!',
  'Now there is only one thing left in the bag: the blue marble. Maple looks into the bag. It feels funny. Light. Almost empty. Maple isn’t sure how to feel about that.',
  'It gets chilly up on the top. So Maple wraps a big, fluffy, striped tail around everyone. Red pandas use their long tails as warm blankets when it’s cold.',
  'Snug inside the tail, they watch the sunset. The sky turns orange and red and pink, the very same colors as Maple. Nobody says anything. Nobody needs to.',
  'Then Maple takes out the blue marble and puts it into {name}’s hand. “This is for you,” says Maple, very quietly. “It’s my favorite. That’s why.”',
  '“Now my bag is empty,” says Maple. “It’s not empty,” says Mochi. “It has room.” Mochi puts in a bamboo leaf. {name} puts in a smooth, round pebble from the path.',
  'On the way down the mountain, the bag goes clink, clank again. What’s in Maple’s bag now? Presents. Presents from friends.',
  'And the next time somebody needs something? Maple knows just what to say. “You never know. Let me look.” See you tomorrow, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Maple the red panda. And this is Maple’s bag. It is very, very full. It clinks. It clanks. It jingles whenever Maple walks, and Maple never goes anywhere without it. What’s in Maple’s bag? Nobody knows.',
  'Here’s what’s in it. (Shh, don’t tell anyone.) One string. One big leaf. One bent spoon. One tiny silver bell. One button. And one blue marble, Maple’s very, very favorite thing. “You never know,” says Maple.',
  'Today, Maple, Mochi the panda and {name} are climbing all the way up Misty Bamboo Mountain, through the tall green bamboo, to watch the sunset from the very top.',
  'Halfway up, Mochi’s sandal strap snaps. “Oh no,” says Mochi, hopping on one foot. “Maple, is there anything in your bag that could help?” Maple holds the bag very tight. Those are Maple’s things.',
  'Maple looks at Mochi’s floppy sandal. Maple looks at the bag. Maple looks at the sandal again. Then, slowly, Maple pulls out the string. Mochi ties her sandal tight. “Thank you!” Clink. The bag is a little lighter.',
  'Then it starts to drizzle. Drip, drip, drip, on the bamboo leaves. This time Maple waits only a moment. Out comes the big leaf. An umbrella for everyone! Clank. The bag is lighter again.',
  'In the mist, they find a baby goat, all alone and very thirsty. There’s a little spring trickling between the rocks, but the goat can’t reach it. Out comes the bent spoon. Scoop, sip, scoop, sip.',
  '“Where’s my mama?” bleats the baby goat, shivering. Out comes the tiny silver bell. Ring-a-ling! Ring-a-ling! Far away in the mist, Mama Goat hears it and comes running, as fast as she can.',
  'At the top, the wind blows hard and cold. Pop! A button flies off Mochi’s jacket and rolls all the way down the mountain. Out comes Maple’s button. It fits perfectly, as if it was waiting for this.',
  'Now there is only one thing left in the bag: the blue marble. Maple looks into the bag. It feels funny. Light. Almost empty. Maple isn’t sure how to feel about that, and hugs the bag a little.',
  'It gets chilly up on the top of the mountain. So Maple wraps a big, fluffy, striped tail around everyone. Red pandas really do use their long tails as warm blankets when it’s cold.',
  'Snug inside the tail, they watch the sunset. The sky turns orange and red and pink, the very same colors as Maple’s fur. Nobody says anything at all. Nobody needs to.',
  'Then Maple takes out the blue marble and puts it into {name}’s hand. It glows in the sunset. “This is for you,” says Maple, very quietly. “It’s my favorite. That’s why.”',
  '“Now my bag is empty,” says Maple. “It’s not empty,” says Mochi kindly. “It has room.” Mochi puts in a bamboo leaf. {name} puts in a smooth, round pebble from the path.',
  'On the way down the mountain, the bag goes clink, clank again. What’s in Maple’s bag now? Presents. Presents from friends, which turn out to be the best kind of treasure.',
  'And the next time somebody needs something? Maple knows exactly what to say. “You never know. Let me look.” See you tomorrow, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Maple the red panda. And this is Maple’s bag. It is very, very full. It clinks. It clanks. It jingles whenever Maple walks, and Maple never goes anywhere without it, not even to bed. What’s in Maple’s bag? Nobody knows.',
  'Here’s what’s in it. (Shh, don’t tell anyone.) One string. One big leaf. One bent spoon. One tiny silver bell. One button. And one blue marble, Maple’s very, very favorite thing in the world. “You never know,” says Maple.',
  'Today, Maple, Mochi the panda and {name} are climbing all the way up Misty Bamboo Mountain, through the tall, rustling green bamboo, to watch the sunset from the very top.',
  'Halfway up, Mochi’s sandal strap snaps. “Oh no,” says Mochi, hopping on one foot. “Maple, is there anything in your bag that could help?” Maple holds the bag very, very tight. Those are Maple’s things.',
  'Maple looks at Mochi’s floppy sandal. Maple looks at the bag. Maple looks at the sandal again, for a long time. Then, slowly, Maple pulls out the string. Mochi ties her sandal tight. “Thank you!” Clink. The bag is a little lighter.',
  'Then it starts to drizzle. Drip, drip, drip, on the bamboo leaves. This time Maple waits only a moment, hardly any time at all. Out comes the big leaf. An umbrella for everyone! Clank. The bag is lighter again.',
  'In the mist, they find a baby goat, all alone and very thirsty. There’s a little spring trickling between the rocks, but the goat is too small to reach it. Out comes the bent spoon. Scoop, sip, scoop, sip.',
  '“Where’s my mama?” bleats the baby goat, shivering in the mist. Out comes the tiny silver bell. Ring-a-ling! Ring-a-ling! Far away in the mist, Mama Goat hears it and comes running, as fast as she can.',
  'At the top, the wind blows hard and cold. Pop! A button flies off Mochi’s jacket and rolls all the way down the mountain, bouncing off rocks. Out comes Maple’s button. It fits perfectly, as if it had been waiting for this.',
  'Now there is only one thing left in the bag: the blue marble. Maple looks into the bag. It feels funny. Light. Almost empty. Maple isn’t sure how to feel about that, and hugs the bag a little closer.',
  'It gets chilly up on the top of the mountain, with the wind and the mist. So Maple wraps a big, fluffy, striped tail around everyone. Red pandas really do use their long tails as warm blankets when it’s cold.',
  'Snug inside the tail, they watch the sunset. The sky turns orange and red and pink, the very same colors as Maple’s fur, as if the sky borrowed them. Nobody says anything at all. Nobody needs to.',
  'Then Maple takes out the blue marble and puts it into {name}’s hand. It glows in the sunset like a tiny world. “This is for you,” says Maple, very quietly. “It’s my favorite. That’s why.”',
  '“Now my bag is empty,” says Maple. “It’s not empty,” says Mochi kindly. “It has room.” Mochi puts in a bamboo leaf. {name} puts in a smooth, round pebble from the path. Maple looks at them for a long moment.',
  'On the way down the mountain, the bag goes clink, clank again. What’s in Maple’s bag now? Presents. Presents from friends, which turn out to be the very best kind of treasure there is.',
  'And the next time somebody needs something, big or small? Maple knows exactly what to say. “You never know. Let me look.” See you tomorrow, {name}!',
];

export default {
  id: 'whats-in-maples-bag',
  title: 'What’s in Maple’s Bag?',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Maple the red panda never goes anywhere without a clinking, clanking bag of treasures. On a mountain hike with {name} and Mochi, every treasure turns out to be just what someone needs.',
  lesson: 'Sharing what we have makes room for something even better.',
  artStyle:
    'Misty mountain picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), soft greens and warm sunset oranges. Maple is a small rusty-red panda with a white-masked face and a huge, fluffy ringed tail, carrying a patched cloth bag. On some pages the bag’s contents are shown in a neat labeled inventory, like a treasure list, and each item disappears from the list as it is given away. Mochi is a round black-and-white panda; a baby goat and Mama Goat in the mist. Tall bamboo, stone steps, a little spring, drizzle, and a glowing orange-pink sunset at the top.',
  scenes: [
    'Maple holding a bulging, clinking bag.',
    'A labeled treasure list: string, leaf, bent spoon, bell, button, blue marble.',
    'Maple, Mochi and the child starting up the bamboo path.',
    'Mochi hopping with a snapped sandal; Maple clutching the bag.',
    'Maple handing over the string.',
    'Everyone under a big leaf umbrella in the drizzle.',
    'Maple scooping spring water for a baby goat with a bent spoon.',
    'Maple ringing a tiny bell; Mama Goat running through the mist.',
    'Mochi’s button flying away in the wind; Maple holding out a spare.',
    'Maple peering into an almost empty bag.',
    'Maple’s fluffy striped tail wrapped around everyone like a blanket.',
    'The friends watching an orange-pink sunset from the top.',
    'Maple placing the blue marble in the child’s hand.',
    'Mochi and the child putting a leaf and a pebble into the bag.',
    'Walking down the mountain, the bag clinking again.',
    'Maple ready to help, holding the bag open.',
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
      ask: 'Which way up the mountain should {name} choose: the stepping stones, or the bamboo tunnel?',
      options: [
        {
          icon: '🪨',
          label: 'Stepping stones',
          line: '{name} leads the way, hopping from stone to stone.',
        },
        {
          icon: '🎋',
          label: 'Bamboo tunnel',
          line: '{name} leads the way through the green, whispering bamboo tunnel.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'It’s getting chilly at the top. Who should {name} snuggle up next to: Mochi, or Maple?',
      options: [
        {
          icon: '🐼',
          label: 'Mochi',
          line: '{name} snuggles up next to soft, round Mochi.',
        },
        {
          icon: '🍁',
          label: 'Maple',
          line: '{name} snuggles up next to Maple.',
        },
      ],
    },
  ],
} satisfies StarterStory;
