import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Twirl, twirl, ta-daa!',
  'Splosh! Stuck!',
  '“Who comes by, {name}?”',
  'Grubbles! Pfffft!',
  'Bevan! A bun!',
  'Grubbles again! Pfffft!',
  'Saffie! A blanket!',
  'Munch. Snuggle. Stronger.',
  '“A rope!” says {name}.',
  'Twirl… up… out!',
  '“What will she bring?”',
  'Strawberries for Bevan!',
  'A twirl for Saffie!',
  'Knock, knock. Grubbles?',
  'Cabbage. “Sorry!”',
  'Splosh! Grubbles stuck!',
  'A bun! Twirl, twirl!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ravella is a panther, a large black cat. She loves to spin around! “Twirl, twirl, ta-daa!”',
  'One day she spins with her eyes shut. SPLOSH! She falls into a deep, muddy ditch. She’s stuck!',
  '{name} sits on the wall. People are coming down the road. What will they drop in the ditch?',
  'Here come the Grubble twins. They drop old cabbage on her! “Ha! You’re all muddy!” Pfffft! That’s not kind.',
  'Who comes next? It’s Bevan, who takes care of goats. He drops a warm bun and some milk for her. That’s so kind!',
  'Who comes next? It’s the Grubble twins again! They drop bits of turnip on her. Pfffft!',
  'Who comes next? It’s little Saffie. She’s kind too. She drops her own blanket, so Ravella won’t be cold.',
  'It’s night. Ravella eats the bun, and drinks the milk. The blanket is so warm. She feels better!',
  '{name} has an idea. “We can tie the blanket to something strong. Then you can climb up it, like a rope!”',
  'Ravella holds on, and she climbs up. She twirls right out of the ditch! Ta-daa!',
  'Now Ravella wants to visit them all. She remembers what each one dropped. What will she bring?',
  'Knock, knock! She goes to see Bevan. She gives his cup back, and it’s full of strawberries!',
  'Knock, knock! She goes to see Saffie. She gives the blanket back, and she shows her how to twirl!',
  'Knock, knock! She goes to see the Grubble twins. They hide under the table! Is she mad?',
  'She just gives them their cabbage back. “I know who threw it,” she says. “We’re sorry,” say the twins.',
  'The next day, SPLOSH! The twins fall in the ditch! Here comes Ravella. What will she drop?',
  'She drops a bun, and a rope to climb! “When someone is stuck,” she says, “be kind. Throw a bun!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ravella Velvetstep, a glossy black panther, twirls everywhere she goes on Fernlow Hill. “Twirl, twirl, ta-daa!”',
  'One misty morning she twirls with her eyes shut, right off the path. SPLOSH! Into the deep, muddy ditch. Stuck!',
  '{name} sits on the wall, minding the goats. Down the lane, who comes by? What will they drop in the ditch?',
  'The Grubble twins! “Ha! A muddy panther!” They drop soggy cabbage leaves and blow raspberries. Pfffft! Pfffft!',
  'Down the lane, who comes by? Bevan the goat boy. He drops a warm bun and a cup of milk.',
  'Down the lane, who comes by? The Grubble twins again! They drop turnip peel. “Serves you right!” Pfffft!',
  'Down the lane, who comes by? Little Saffie. She drops her own woolly blanket, the one with ducks on.',
  'Night falls. Ravella eats the bun, drinks the milk and snuggles under the duck blanket. She feels stronger.',
  'In the morning, {name} has an idea. “Ravella, if we tie the blanket to something strong, it can be a rope!”',
  'Ravella grabs the blanket, twirls once for luck, and spins herself right up and out of the ditch. “Ta-daa!”',
  'Everyone whispers. Up the lane, where will she go? And what will Ravella bring to the door?',
  'Knock, knock. Bevan’s door! She brings his cup back, washed and full of wild strawberries.',
  'Knock, knock. Saffie’s door! She brings the duck blanket back, folded, and teaches Saffie a twirl.',
  'Knock, knock. The Grubble twins’ door! The twins hide under the table, shaking. What will she bring?',
  'Their cabbage leaves, in a neat pile. “I remember who threw what,” says Ravella. “We’re sorry,” whisper the twins.',
  'Next day, SPLOSH! The Grubble twins slip into the very same ditch. Down the lane, who comes by? Ravella!',
  'She drops a bun and the duck-blanket rope. “Next time someone is stuck,” she says, “throw a bun.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ravella Velvetstep is a glossy black panther who thinks she is the finest dancer on Fernlow Hill. She twirls down lanes, over bridges and round the pump. “Twirl, twirl, ta-daa!”',
  'One misty morning, she twirls with her eyes shut, because that looks more elegant. Right off the path. SPLOSH! Into the deep, muddy ditch. The sides are too slippy. Stuck!',
  '{name} sits on the stone wall, minding the goats. “Help!” calls Ravella. Down the lane, who comes by? And what will they drop in the ditch? Can you guess?',
  'The Grubble twins! “Ha! A muddy panther!” They drop soggy cabbage leaves on her head and blow raspberries. Pfffft! Pfffft! Ravella’s whiskers droop.',
  'Down the lane, who comes by? Bevan the goat boy, whistling. He drops a warm bun and a cup of goat’s milk. “Hold on, Ravella.”',
  'Down the lane, who comes by? The Grubble twins again! They drop turnip peel and pull silly faces. “Serves you right for showing off!” Pfffft!',
  'Down the lane, who comes by? Little Saffie, sucking her thumb. She looks at Ravella for a long time. Then she drops her own woolly blanket, the one with ducks on.',
  'Night falls under the ringed planet. Ravella eats the bun, drinks the milk and snuggles under the duck blanket. Bit by bit, she feels warm and strong again.',
  'In the morning, {name} has an idea. “Ravella! If we tie one end of the blanket to something strong, it can be a rope. Then you can climb!”',
  'Ravella grabs the blanket in her teeth, does one tiny twirl for luck, and spins herself up, up and out of the ditch. She lands in a perfect pose. “Ta-daa!”',
  'The whole village whispers behind the curtains. Up the lane, where will she go? And what will Ravella bring to the door? The Grubble twins gulp.',
  'Knock, knock. Bevan’s door! Ravella brings his cup back, washed and shiny, full to the top with wild strawberries. “Thank you for the bun,” she purrs.',
  'Knock, knock. Saffie’s door! Ravella brings back the duck blanket, washed and neatly folded. Then she teaches Saffie a real twirl, right there on the doorstep.',
  'Knock, knock. The Grubble twins’ door! The twins are hiding under the kitchen table, knees knocking. What will Ravella bring to them? Nobody can guess.',
  'Their cabbage leaves, in a neat, soggy pile. “I remember who threw buns and who threw cabbage,” says Ravella. The twins go red. “We’re sorry,” they whisper. “We were scared.”',
  'The very next day, the twins chase a goat along the lane. SPLOSH! Into the same muddy ditch. Down the lane, who comes by? Ravella, twirling!',
  'She drops a bun and the duck-blanket rope. “Next time someone is stuck,” says Ravella, “throw a bun, not a cabbage.” And the twins climb out, laughing, to learn a twirl.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ravella Velvetstep is a glossy black panther who thinks she is the finest dancer on Fernlow Hill. She twirls down lanes, over bridges and round the village pump. “Twirl, twirl, ta-daa!” The goats are not impressed.',
  'One misty morning, she twirls with her eyes shut, because that looks more elegant. Right off the path. SPLOSH! Into the deep, muddy ditch by the goat field. The sides are far too slippy. Stuck!',
  '{name} sits on the stone wall, minding the goats. “Help!” calls Ravella, very muddily. Down the lane, who comes by? And what will they drop in the ditch? Can you guess?',
  'The Grubble twins! “Ha! A muddy panther!” They drop soggy cabbage leaves right on her head and blow enormous raspberries. Pfffft! Pfffft! Ravella’s elegant whiskers droop.',
  'Down the lane, who comes by? Bevan the goat boy, whistling a tune. He drops a warm currant bun and a cup of goat’s milk. “Hold on, Ravella,” he calls. “Somebody will think of something.”',
  'Down the lane, who comes by? The Grubble twins again, back for more fun! They drop turnip peel and pull silly faces. “Serves you right for showing off!” Pfffft!',
  'Down the lane, who comes by? Little Saffie, sucking her thumb. She looks at Ravella for a long, long time. Then she drops her very own woolly blanket, the one with yellow ducks on.',
  'Night falls under the ringed planet. Ravella eats the currant bun, drinks the milk and snuggles under the duck blanket. Bit by bit, she feels warm and strong again. She even hums.',
  'In the morning, {name} has an idea. “Ravella! If we tie one end of the blanket to something strong, it can be a rope. Then you can climb out, one paw at a time!”',
  'Ravella grabs the blanket in her teeth, does one tiny twirl for luck, and spins herself up, up and out of the ditch. She lands in a perfect pose, dripping. “Ta-daa!”',
  'The whole village whispers behind the curtains. Up the lane, where will she go? And what will Ravella bring to the door? The Grubble twins gulp, very loudly.',
  'Knock, knock. Bevan’s door! Ravella brings his cup back, washed and shiny, heaped with wild strawberries from the top of the hill. “Thank you for the bun,” she purrs.',
  'Knock, knock. Saffie’s door! Ravella brings back the duck blanket, washed, dried and neatly folded. Then she teaches Saffie a real twirl, right there on the doorstep. Saffie wobbles beautifully.',
  'Knock, knock. The Grubble twins’ door! The twins are hiding under the kitchen table, knees knocking like spoons. What will Ravella bring to them? Nobody can guess, not even {name}.',
  'Their cabbage leaves, in a neat, soggy pile. “I remember who threw buns and who threw cabbage,” says Ravella quietly. The twins go red to their ears. “We’re sorry,” they whisper. “We were scared.”',
  'The very next day, the twins chase a runaway goat along the lane. SPLOSH! Straight into the same muddy ditch. Down the lane, who comes by? Can you guess? Ravella, twirling!',
  'She drops a currant bun and the duck-blanket rope. “Next time someone is stuck,” says Ravella, “throw a bun, not a cabbage.” And the twins climb out, laughing, to learn a twirl.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Ravella Velvetstep is a glossy black panther who believes she is the finest dancer on all of Fernlow Hill. She twirls down lanes, over bridges and round the village pump. “Twirl, twirl, ta-daa!” The goats are not impressed. Not even slightly.',
  'One misty morning, she twirls with her eyes shut, because that looks so much more elegant. Right off the path she goes. SPLOSH! Into the deep, muddy ditch by the goat field. The sides are far too slippy to climb. Stuck!',
  '{name} is sitting on the stone wall, minding the goats and eating an apple. “Help!” calls Ravella, very muddily. Down the lane, who comes by? And what will they drop in the ditch? Can you guess?',
  'The Grubble twins, in matching muddy wellies! “Ha! A muddy panther!” They drop soggy cabbage leaves right on her head and blow enormous raspberries. Pfffft! Pfffft! Ravella’s elegant whiskers droop like wet string.',
  'Down the lane, who comes by? Bevan the goat boy, whistling a wobbly tune. He drops a warm currant bun and a cup of creamy goat’s milk. “Hold on, Ravella,” he calls down. “Somebody will think of something.”',
  'Down the lane, who comes by? The Grubble twins again, back for more fun! They drop turnip peel and pull their silliest faces. “Serves you right for showing off!” Pfffft! Ravella sinks a little lower into the mud.',
  'Down the lane, who comes by? Little Saffie, sucking her thumb. She looks down at Ravella for a long, long time. Then, without a word, she drops in her very own woolly blanket, the one with yellow ducks on.',
  'Night falls under the ringed planet, and the ditch is cold and quiet. Ravella eats the currant bun, drinks the milk and snuggles under the duck blanket. Bit by bit, she feels warm and strong again. She even hums.',
  'In the morning, {name} climbs down off the wall with an idea. “Ravella! If we tie one end of the blanket to something strong, it can be a rope. Then you can climb out, one paw at a time!”',
  'Ravella grabs the blanket in her teeth, does one tiny twirl for luck, and spins herself up, up and out of the ditch in a long, swooping spiral. She lands in a perfect pose, dripping mud. “Ta-daa!”',
  'The whole village peeks and whispers behind the curtains. Up the lane, where will she go? And what will Ravella bring to the door? Over at the Grubbles’ cottage, the twins gulp, very loudly indeed.',
  'Knock, knock. Bevan’s door! Ravella brings his cup back, washed and shiny, heaped high with wild strawberries from the very top of the hill. “Thank you for the bun,” she purrs. “It was delicious, and it was kind.”',
  'Knock, knock. Saffie’s door! Ravella brings back the duck blanket, washed, dried and folded into a perfect square. Then she teaches Saffie a real twirl, right there on the doorstep. Saffie wobbles beautifully, and they both bow.',
  'Knock, knock. The Grubble twins’ door! The twins are hiding under the kitchen table, their knees knocking like spoons. What will Ravella bring to them? Nobody can guess, not even {name}, who has followed along to see.',
  'Their cabbage leaves, in a neat, soggy pile on the doormat. “I remember who threw buns and who threw cabbage,” says Ravella quietly. The twins go red right to their ears. “We’re sorry,” they whisper. “We laughed because we were scared.”',
  'The very next day, the twins chase a runaway goat along the lane, not looking where they are going. SPLOSH! Straight into the very same muddy ditch. Down the lane, who comes by? Can you guess? Ravella, twirling!',
  'She drops a currant bun and the duck-blanket rope. “Next time someone is stuck,” says Ravella, “throw a bun, not a cabbage.” And the twins climb out, muddy and laughing, to take their very first twirling lesson.',
];

export default {
  id: 'ravella-velvetstep-remembers-who-threw-what',
  title: 'Ravella Velvetstep Remembers Who Threw What',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'repeat-predict',
  touches: ['shout-along', 'kind-heroes'],
  source: { tale: 'The Panther and the Shepherds', origin: "Aesop's Fables (Townsend no. 299)" },
  blurb:
    'Ravella the panther twirls with her eyes shut, straight into a muddy ditch. Down the lane, who comes by, and will they drop a bun or a soggy cabbage? {name} guesses each time, and comes up with the rope.',
  lesson: 'Be kind to someone who is stuck. Kindness is remembered, and one day it might be you.',
  artStyle:
    'Chunky gouache with dry-brush texture and bold, flat shapes, like a folk-art village sign. Palette of meadow green, cabbage green, mud brown, warm cottage cream and buttercup yellow, with a pale ringed planet always hanging in the sky. Fernlow Hill is a steep village of white cottages with red doors, a stone wall, a village pump, a wooden fence post, an old apple tree and one deep, muddy ditch beside the goat field. Ravella Velvetstep is a long, glossy black panther with gold eyes, a coat that shines with blue highlights, and a very long tail she uses in every ballet pose; she twirls on her back paws and gets muddier as the story goes on. Bevan is a lanky goat boy in a patched green jumper who always whistles. Saffie is a tiny girl in a red pinafore who sucks her thumb and carries a cream woolly blanket covered in yellow ducks. The Grubble twins are two round-faced boys in matching striped jumpers and muddy wellies, with sticking-up hair. The goats are fluffy, white and unimpressed. The child sits on the stone wall with an apple. Lively, warm and funny, with the twins hiding very badly behind things.',
  scenes: [
    'Ravella the panther twirling on her back paws over a little bridge; three unimpressed goats watching.',
    'Ravella twirling with eyes shut off the path, mid-air above a deep muddy ditch, then SPLOSH.',
    'The child on the stone wall with an apple and goats; Ravella peeking up from the ditch, mud on her nose.',
    'The Grubble twins in muddy wellies dropping soggy cabbage leaves on Ravella’s head, blowing raspberries.',
    'Bevan the goat boy whistling, lowering a warm bun and a cup of milk into the ditch.',
    'The Grubble twins back again, dropping turnip peel and pulling silly faces.',
    'Little Saffie sucking her thumb, dropping her yellow-duck blanket into the ditch.',
    'Night under the ringed planet: Ravella snuggled under the duck blanket, eating the bun, humming.',
    'Morning: the child tying the blanket to something sturdy as a rope.',
    'Ravella spiralling up out of the ditch with the blanket in her teeth, landing in a perfect pose, dripping mud.',
    'Villagers peeking from behind curtains; the Grubble twins gulping at their window.',
    'Ravella at Bevan’s red door with his cup heaped with wild strawberries.',
    'Ravella teaching Saffie a twirl on the doorstep, the folded duck blanket on the step.',
    'The Grubble twins hiding very badly under the kitchen table, knees knocking; Ravella knocking at the door; the child following.',
    'A neat soggy pile of cabbage leaves on the doormat; the twins red-eared, saying sorry.',
    'The twins chasing a runaway goat and falling SPLOSH into the same ditch; Ravella twirling down the lane.',
    'Ravella dropping a bun and the duck-blanket rope; the twins climbing out laughing; everyone twirling together.',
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
      ask: 'Who will come down the lane first: someone kind or someone cheeky? What does {name} guess?',
      options: [
        {
          icon: '💛',
          label: 'Someone kind',
          line: '“Someone kind,” guesses {name}. Footsteps come closer…',
        },
        {
          icon: '😜',
          label: 'Someone cheeky',
          line: '“Someone cheeky,” guesses {name}. Footsteps come closer…',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} tie the blanket rope: to the fence post, or to the old apple tree?',
      options: [
        {
          icon: '🪵',
          label: 'The fence post',
          line: '{name} ties the blanket tight to the fence post and drops the other end in.',
        },
        {
          icon: '🍎',
          label: 'The apple tree',
          line: '{name} ties the blanket tight to the old apple tree and drops the other end in.',
        },
      ],
    },
  ],
} satisfies StarterStory;
