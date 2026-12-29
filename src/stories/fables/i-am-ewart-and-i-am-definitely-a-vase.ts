import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am a VASE.',
  'Ants. HUP! Boring.',
  'Cloud named Flumbleton!',
  '“Later!” says Skeeter.',
  'No rain. Low water.',
  'Ants: full. Skeeter: empty.',
  'Can’t reach! Thirsty!',
  'Do NOT tip me!',
  '{name}’s pebble. Plip!',
  'Pebbalina. Plip! Clive. Plip!',
  'Big rock? Wobble!',
  'Plip, plip. Up, up!',
  'Gulp! I’m useful.',
  'Seed by seed!',
  'Snow. Share. Snug.',
  'I am a jug.',
  'A vase on Thursdays.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Ewart. I’m a vase, a pretty thing for flowers. Yes, I look like a jug for water. But I’m a VASE!',
  'I sit in the garden. All summer, the ants walk by me. They carry seeds home. “And HUP!” It’s so boring.',
  'Skeeter is a grasshopper. He lies on his back and gives names to the clouds. “That one is Flumbleton!”',
  '“Come and help us, Skeeter!” say the ants. “You’ll need food for the winter!” “Later!” says Skeeter.',
  'It’s so hot this summer. There’s no rain at all. The water in me gets lower and lower.',
  'The ants have lots of seeds. Skeeter has none. And now he’s very, very thirsty.',
  'He wants to drink my water. But he can’t reach it! My neck is too thin, and the water is too low.',
  'He tries a straw. It’s too short. He tries to push me over. Hey! Do NOT push me!',
  '{name} has a pebble, a little stone, in one shoe. {name} shakes it out, and it falls into me. Plip! The water goes up!',
  'Now Skeeter knows what to do! He drops in more stones, one by one. Each stone makes the water go up. Plip!',
  'Then he wants to go faster. So he tries a big rock. Wobble! It won’t fit! “Just one little stone at a time,” says an ant.',
  'So he drops in one little stone at a time. Plip. Plip. The water goes up, up, up!',
  'Now it’s at the top! Skeeter drinks. The ants drink too. I helped them! That feels so good.',
  '“I did it one at a time!” says Skeeter. “I can get seeds like that too!” So he gets seeds, one by one.',
  'Now it’s cold, and it snows. Skeeter has a little pile of seeds. The ants give him some of theirs too.',
  'I’m Ewart. I’m a jug! I hold water, and that helps everyone. I’m the best jug in the garden!',
  'In spring, Skeeter puts a flower in me. So I can be a vase too, just on Thursdays!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Ewart, and I am a vase. Yes, I have a handle and a spout. I am still a vase.',
  'All summer, the ants march past me carrying seeds. “And HUP!” shouts Forewoman Hustlewyn. How very dull.',
  'Skeeter the grasshopper lies on his back and names the clouds. “That one is Flumbleton. His birthday is Tuesday.”',
  '“Help us gather for winter, Skeeter!” calls Hustlewyn. “Later!” says Skeeter. “Lorraine is turning into a duck.”',
  'The summer goes on and on. No rain comes. Day by day, my water sinks lower. Not that vases care.',
  'The ants have a storeroom full of seeds. Skeeter has nothing saved at all. And he is very, very thirsty.',
  'Skeeter leans into me. He can’t reach. My neck is far too thin, and my water is far too low.',
  'He tries a grass straw. Too short. He tries to tip me over. Excuse me! Do NOT tip a vase!',
  'Then {name} shakes a pebble out of a sandal. It drops into me. Plip! And my water climbs up a little.',
  'Skeeter’s eyes go wide. He drops in a pebble. “This one is Pebbalina.” Plip! “This one is Clive.” Plip!',
  'Then he gets impatient and shoves a big rock. “All at once!” I wobble. It won’t fit. “One at a time, lad,” says Hustlewyn.',
  'So, one pebble at a time. Plip. Plip. Plip. Every pebble gets a name. My water climbs, and climbs.',
  'At last it reaches the top. Skeeter drinks. The ants drink. And I feel something new. I feel useful.',
  '“One pebble at a time,” says Skeeter. “So, one seed at a time!” All autumn, he gathers seeds, naming every one.',
  'Winter comes. Skeeter’s pile is small, but it is his. The ants share the rest, and he names the snow clouds for them.',
  'I am Ewart, and I am a jug. A pebble-and-water jug. Honestly, the best jug in the whole garden.',
  'In spring, Skeeter puts one daisy in me. So on Thursdays, I am a vase. The rest of the week, I am a jug.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Ewart, and I am a vase. Yes, I have a handle. Yes, I have a spout. Yes, I am full of water. I am still a vase, thank you very much.',
  'All summer, the ants march past my garden wall carrying seeds. “And HUP!” shouts Forewoman Hustlewyn, every single time. Seed after seed after seed. How very dull.',
  'Skeeter the grasshopper lies on his back in the clover and names the clouds. “That one is Flumbleton. His birthday is on Tuesday.” I listen. Only a little.',
  '“Help us gather for winter, Skeeter!” calls Hustlewyn. “Later!” says Skeeter. “Lorraine is turning into a duck, and I can’t miss it.” I agree with him. Work is for jugs.',
  'The summer goes on and on. No rain comes. There are no clouds left to name. Day by day, my water sinks lower and lower. Not that vases care. (I care a bit.)',
  'The ants have a cool storeroom full of seeds. Skeeter has nothing saved at all. And he is so thirsty that his knees creak when he hops.',
  'Skeeter climbs up and leans into me. He can’t reach. My neck is far too thin, and my water is far too low, down at the very bottom.',
  'He tries a grass straw. Too short. He tries tipping me over. Excuse me! I wobble on the wall. Do NOT tip a vase! Go away, please.',
  'Then {name} comes into the garden and shakes a pebble out of a sandal. It drops right into me. Plip! And my water climbs up, just a little.',
  'Skeeter’s eyes go wide. He picks up a pebble and drops it in. “This one is Pebbalina.” Plip! “This one is Clive.” Plip! My water climbs again.',
  'Then he gets impatient and shoves a big rock towards me. “All at once!” I wobble. It won’t fit. “One at a time, lad,” says Hustlewyn. “That’s how we fill a storeroom.”',
  'So, one pebble at a time. Plip. Plip. Plip. Every pebble gets a name: Pebbalina, Clive, Margaret, Big Bonksworth. My water climbs, and climbs, and climbs.',
  'At last it reaches the very top. Skeeter drinks. The ants drink. And I feel something strange, all the way down to my pebbles. I feel useful.',
  '“One pebble at a time,” says Skeeter slowly. “So, one seed at a time!” All autumn, he gathers seeds for winter, and he names every single one.',
  'Winter comes, with snow. Skeeter’s pile is small, but it is his own. The ants share the rest, and every evening Skeeter names the snow clouds for them.',
  'I am Ewart, and I am a jug. A pebble-and-water jug, full to the top for anyone thirsty. Honestly, the best jug in the whole garden.',
  'In spring, Skeeter puts one daisy in me. So on Thursdays, I am a vase. The rest of the week, I am a jug. Skeeter has named a cloud after me.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Ewart, and I am a vase. Yes, I have a handle. Yes, I have a spout. Yes, I am full of water. I am still a vase, thank you very much, and I am meant for roses.',
  'All summer, the ants march past my garden wall carrying seeds. “And HUP!” shouts Forewoman Hustlewyn, every single time. Seed after seed after seed. Honestly, how very dull.',
  'Skeeter the grasshopper lies on his back in the clover and names the clouds. “That one is Flumbleton. His birthday is on Tuesday.” I listen. Only a little. Flumbleton is a nice cloud.',
  '“Help us gather for winter, Skeeter!” calls Hustlewyn. “Later!” says Skeeter. “Lorraine is turning into a duck, and I can’t miss it.” I agree with him completely. Work is for jugs.',
  'The summer goes on and on. No rain comes. Soon there are no clouds left to name. Day by day, my water sinks lower and lower. Not that vases care. (I care a bit.)',
  'The ants have a cool underground storeroom full of seeds. Skeeter has nothing saved at all. And he is so thirsty that his knees creak every time he hops.',
  'Skeeter climbs up the wall and leans into me. He can’t reach. My neck is far too thin, and my water is far too low, a little puddle at the very bottom.',
  'He tries a grass straw. Too short. He tries tipping me over. Excuse me! I wobble right on the edge of the wall. Do NOT tip a vase! Go away, please.',
  'Then {name} comes into the garden and shakes a pebble out of a sandal. It drops right into me. Plip! And my water climbs up, just a whisker. Hmph. That tickled.',
  'Skeeter’s eyes go wide. He picks up a pebble and drops it in. “This one is Pebbalina.” Plip! “This one is Clive.” Plip! My water climbs again. Excuse me, I am not a pebble bin.',
  'Then he gets impatient and shoves a big rock towards me. “All at once!” I wobble dangerously. It won’t fit. “One at a time, lad,” says Hustlewyn. “That’s how we fill a whole storeroom.”',
  'So, one pebble at a time. Plip. Plip. Plip. Every pebble gets a name: Pebbalina, Clive, Margaret, Little Pam, Big Bonksworth. My water climbs, and climbs, and climbs.',
  'At last it reaches the very top. Skeeter drinks. The ants line up and drink. And I feel something strange, all the way down to my pebbles. I feel useful. I rather like it.',
  '“One pebble at a time,” says Skeeter slowly. “So, one seed at a time!” All autumn, he gathers seeds for winter, every single day, and he names every single one.',
  'Winter comes, with soft, deep snow. Skeeter’s pile is small, but it is his very own. The ants share the rest, and every evening Skeeter names the snow clouds for them.',
  'I am Ewart, and I am a jug. A pebble-and-water jug, full to the top for anyone thirsty. Honestly, I am the best jug in the whole garden. Possibly the world.',
  'In spring, Skeeter puts one daisy in me. So on Thursdays, I am a vase. The rest of the week, I am a jug. And Skeeter has named a fluffy cloud after me.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Ewart, and I am a vase. Yes, I have a handle. Yes, I have a spout. Yes, I am full of plain old water. I am still a vase, thank you very much, and I was made for roses, not for slurping.',
  'All summer long, the ants march past my garden wall carrying seeds. “And HUP!” shouts Forewoman Hustlewyn, every single time. Seed after seed after seed, up the path and down the hole. Honestly, how very dull.',
  'Skeeter the grasshopper lies on his back in the clover and names the clouds. “That one is Flumbleton. His birthday is on Tuesday.” I listen. Only a little. Flumbleton is, I admit, a rather handsome cloud.',
  '“Help us gather for winter, Skeeter!” calls Hustlewyn. “Later!” says Skeeter. “Lorraine is turning into a duck, and I simply can’t miss it.” I agree with him completely. Work is for jugs, and for ants.',
  'The summer goes on and on, hotter and longer than anyone remembers. No rain comes. Soon there are no clouds left to name. Day by day, my water sinks lower and lower. Not that vases care. (I care a bit.)',
  'The ants have a cool underground storeroom full of seeds. Skeeter has nothing saved at all, not one crumb. And he is so thirsty that his knees creak like an old gate every time he hops.',
  'Skeeter climbs up the wall and leans into me as far as he dares. He can’t reach. My neck is far too thin, and my water is far too low, just a shiny little puddle at the very bottom.',
  'He tries a hollow grass straw. Too short. He tries tipping me over. Excuse me! I wobble right on the edge of the wall, and my daisy rattles. Do NOT tip a vase! Go away, please, at once.',
  'Then {name} comes into the garden and shakes a pebble out of a sandal. It drops right into me. Plip! And my water climbs up, just a whisker. Hmph. That tickled. I did not ask to be tickled.',
  'Skeeter’s eyes go wide. He picks up a pebble and drops it in. “This one is Pebbalina.” Plip! “This one is Clive.” Plip! My water climbs again. Excuse me, I am a vase, not a pebble bin.',
  'Then he gets impatient and shoves a big rock towards me. “All at once! Hurry!” I wobble terribly. It won’t fit, of course. “One at a time, lad,” says Hustlewyn. “That’s how we fill a whole storeroom.”',
  'So, one pebble at a time. Plip. Plip. Plip. Every pebble gets a name: Pebbalina, Clive, Margaret, Little Pam, Big Bonksworth, Sir Wobbly. My water climbs, and climbs, and climbs, slow and steady.',
  'At last it reaches the very top. Skeeter drinks and drinks. The ants line up and sip, one by one. And I feel something strange, all the way down to my pebbles. I feel useful. I rather like it.',
  '“One pebble at a time,” says Skeeter slowly, thinking hard. “So, one seed at a time!” All autumn, he gathers seeds for winter, a few every single day, and of course he names every single one.',
  'Winter comes, with soft, deep snow. Skeeter’s pile is small, but it is his very own, and he is proud of it. The ants share the rest, and every evening Skeeter names the snow clouds for them.',
  'I am Ewart, and I am a jug. A pebble-and-water jug, full to the brim for anyone thirsty, ant or grasshopper or bird. Honestly, I am the best jug in the whole garden. Possibly the world.',
  'In spring, Skeeter puts one daisy in me. So on Thursdays, I am a vase. The rest of the week, I am a jug, and proud of it. And Skeeter has named a fat, fluffy cloud after me.',
];

export default {
  id: 'i-am-ewart-and-i-am-definitely-a-vase',
  title: 'I Am Ewart, and I Am Definitely a Vase',
  mood: 'daytime',
  genre: 'fablesEffort',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'grumpy-heart', 'counting-along'],
  source: {
    tale: 'The Ants and the Grasshopper + The Crow and the Pitcher',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Ewart is a jug who insists he is a vase, and he thinks work is beneath him. Then a long, dry summer leaves a cloud-naming grasshopper thirsty, and a pebble from {name}’s sandal starts something: plip, plip, plip.',
  lesson:
    'A little at a time adds up, so start early and keep going, one pebble and one seed at a time.',
  artStyle:
    'Bold, flat gouache shapes with chunky brush texture and a sunny, slightly retro garden palette: terracotta, mustard, sky blue, clover green and chalky white, with the sky full of fat, characterful clouds early on that thin out to an empty, glaring blue in the dry spell, then soft snow, then spring. Everything happens on and around one low, crumbly stone garden wall on Pebbleweather Hill, where two little moons rise early in the evening. Ewart is a tall, narrow-necked clay jug glazed cornflower blue, with a chip on his lip, a painted daisy on his belly that he believes makes him a vase, a curly handle he holds like a hand on his hip, and a small, haughty face; his water level is always shown through a little cut-away so readers can watch it sink and rise, and his pebbles pile up inside him, each one drawn with a tiny name label. Skeeter Kneebendle is a long-legged lime-green grasshopper with enormous knees, a dock-leaf hammock, and a habit of pointing at clouds; each named cloud has a little face and a birthday tag. Forewoman Hustlewyn Crumbhauler is a brisk red ant with an acorn-cup hard hat, leading a marching line of ants who all shout HUP. The child wears sandals and a sun hat. Dry, funny and kind.',
  scenes: [
    'Ewart on the garden wall, nose in the air, clearly a jug full of water, with a speech bubble insisting he is a vase.',
    'A long marching line of ants carrying seeds under the wall; Forewoman Hustlewyn with her acorn hard hat shouting HUP; Ewart rolling his eyes.',
    'Skeeter on his back in the clover pointing at a cloud with a face and a birthday tag reading Flumbleton, Tuesday; Ewart secretly peeking up.',
    'Hustlewyn waving Skeeter over to work; Skeeter pointing at a cloud turning into a duck; Ewart nodding along smugly.',
    'An empty, blazing blue sky with no clouds; the meadow dry; Ewart’s cut-away water level low; Ewart pretending not to care, with a sweat drop.',
    'The ants’ cool storeroom packed with seeds; Skeeter outside with an empty leaf, creaky knees, tongue out.',
    'Skeeter leaning far into Ewart’s narrow neck, legs kicking in the air; the water a tiny puddle far below.',
    'Skeeter trying a too-short grass straw, then pushing Ewart, who wobbles on the very edge of the wall, outraged.',
    'The child in sandals shaking a pebble out; the pebble falling into Ewart with a PLIP; the water level ticking up.',
    'Skeeter dropping in pebbles with name labels, Pebbalina and Clive; Ewart looking affronted.',
    'Skeeter straining to shove a big rock; Ewart wobbling wildly; Hustlewyn holding up one finger: one at a time.',
    'A rhythm of plips: Skeeter, the child and a few ants passing named pebbles up a line; the water climbing through the cut-away.',
    'Water brimming at Ewart’s lip; Skeeter drinking; ants queuing to sip; Ewart blushing pink with pride.',
    'Autumn leaves; Skeeter gathering seeds one by one, each with a tiny name tag; ants amazed.',
    'Snowy wall; Skeeter’s small seed pile beside the ants’ big one; everyone cosy in the storeroom while Skeeter names snow clouds through a window.',
    'Ewart full of pebbles and water to the brim, a little bird drinking from him, Ewart beaming.',
    'Spring; one daisy in Ewart’s neck and a sign reading Thursdays: Vase; above, a fat cloud with Ewart’s face and a name tag.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 9,
      ask: 'Which pebble should Skeeter drop in first, {name}: a smooth white one, or a speckled brown one?',
      options: [
        {
          icon: '⚪',
          label: 'Smooth white one',
          line: 'Skeeter picks up a smooth white pebble and holds it over the jug.',
        },
        {
          icon: '🟤',
          label: 'Speckled brown one',
          line: 'Skeeter picks up a speckled brown pebble and holds it over the jug.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'How should Skeeter carry his seeds for winter, {name}: in a snail-shell cart, or in a rolled-up leaf?',
      options: [
        {
          icon: '🐌',
          label: 'Snail-shell cart',
          line: '{name} helps Skeeter build a little cart from an empty snail shell.',
        },
        {
          icon: '🍃',
          label: 'Rolled-up leaf',
          line: '{name} helps Skeeter roll a big leaf into a carrying bag.',
        },
      ],
    },
  ],
} satisfies StarterStory;
