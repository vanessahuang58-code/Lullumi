import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}! Big. Little.',
  '“I’m tallest!” “Beetle!”',
  '“Green coat!” “Bare.”',
  'Comb, comb. “Waiting.”',
  'Honk! Honk! Geese!',
  'Snow! “Hello, Nigel!”',
  'Heavy, heavy. Droopy.',
  '“I’m fine!” Creak.',
  '“Bending!” says {name}.',
  'Whump! Splat, goose!',
  '“Come down, geese.”',
  'Snug geese underneath.',
  '“Sorry, little Twiglet.”',
  '“Best roof ever!”',
  'Nigel… Nigel… yawn.',
  '“Thank you, Twiglet.”',
  'Goodnight, sleepy geese.',
  'Goodnight, Nigel. Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} sits on a hill by two trees. Loftus is a tall tree. Twiglet is a very little one.',
  '“I’m the tallest tree here!” says Loftus. “I can see so far!” “I can see a bug,” says Twiglet.',
  '“I keep my green coat on all winter,” says Loftus. Twiglet has no leaves now. They all fell off.',
  '“What are you good for?” asks Loftus. “I grow figs in summer,” says Twiglet. “But it’s winter!” says Loftus.',
  'Honk! Here come some geese. They’re sleepy. They want a tall tree, so they sit on Loftus. “They picked ME!”',
  'It starts to snow. Twiglet likes to name the snowflakes. “That one is Nigel. That one is Nigel too.”',
  'The snow lands on Loftus and his thick green coat. It gets heavy. His branches bend down low.',
  '“I’m fine,” says Loftus. Creeeak! But the snow falls right through Twiglet. There are no leaves to hold it!',
  '“Loftus, your branches are bending!” says {name}. “Maybe a little,” says Loftus. He’s scared that they’ll break.',
  '{name} helps to get the snow off. Whump! But more and more snow comes down.',
  '“Geese, come down,” says Twiglet. “Sit under Loftus. It’s warm there, and he won’t have to hold you up.”',
  'So the geese go and sit under him. It’s like a tent! Now Loftus can stand up tall again.',
  '“I’m sorry, Twiglet,” says Loftus. “I said you weren’t good for anything. But it’s good to be small, too.”',
  '“And you make a very good roof,” says Twiglet. Now Loftus is proud in a nice way.',
  'Now there’s just a little snow. The geese go to sleep. “Nigel… and Nigel…” says Twiglet.',
  '“Thank you for being little,” says Loftus. “Thank you for being big,” says Twiglet.',
  'Goodnight, geese. Goodnight, Twiglet. Goodnight, Loftus.',
  'One last snowflake lands on {name}’s nose. “That one is Nigel,” says Twiglet. Goodnight, Nigel. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Two moons rise over Quillacombe Ridge. {name} sits between two trees: tall Loftus the fir and little Twiglet the fig.',
  '“Look at me,” says Loftus. “Tallest tree on the ridge. I can see the moon market!” “I can see a beetle,” says Twiglet.',
  '“And my green coat stays on all winter. Not like SOME trees.” Twiglet wiggles bare twigs. “My leaves are on holiday.”',
  'Loftus combs his needles with a pinecone. “What are you good for?” “Figs. In summer.” “It isn’t summer.” “Then waiting.”',
  'HONK! A flock of sleepy snow geese wants the tallest tree. They land on Loftus. “They chose ME!” he beams.',
  'Then the snow begins. Twiglet names every flake. “That one is Nigel. That one is Small Nigel. That one is Nigel Again.”',
  'Snow piles up on Loftus’s thick green branches, on top of all the geese. Slowly, the branches start to droop.',
  '“I’m fine,” says Loftus. “Totally fine.” Creeeak. On Twiglet, the snow just falls through. “Ooh, Nigel went right through me.”',
  '{name} hears the lowest branch creak. “Loftus! Your branches are bending!” Loftus gulps. “Maybe they are a little bit heavy.”',
  'WHUMP! A big heap of snow slides off. Loftus sighs. But the snow keeps falling, and the geese keep wriggling.',
  '“Geese,” says Twiglet, “come down under Loftus. Underneath is cosier.” “But they chose ME,” says Loftus. “For being tallest.”',
  'The geese waddle under his low green branches. Inside it is dry, like a tent. Loftus lifts up tall. “Oh. Much better.”',
  '“Twiglet, I’m sorry I said you weren’t good for anything. Small and bare isn’t bad at all.” “Nothing to carry,” says Twiglet.',
  '“And your green coat makes the best roof in the world,” says Twiglet. Loftus glows, a kind, quiet sort of proud.',
  'The snow slows down. The geese tuck their heads under their wings. “Nigel… and Nigel…” whispers Twiglet, yawning.',
  '“Twiglet?” whispers Loftus. “Thank you for being little.” “Thank you for being big,” whispers Twiglet. The moons grow dim.',
  'Goodnight, geese. Goodnight, Twiglet, with no leaves to carry. Goodnight, Loftus, with a roof full of sleepers.',
  'One last snowflake lands on the nose of {name}. “That one,” Twiglet whispers, “is Nigel.” Goodnight, Nigel. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Two moons rise over Quillacombe Ridge, one big and one small. {name} sits between two trees: tall Loftus Highneedle the fir, and little Twiglet the fig, who has no leaves at all.',
  '“Look at me,” booms Loftus. “Tallest tree on the ridge. From up here I can see the moon market!” Twiglet peers at the grass. “From down here I can see a beetle.”',
  '“And my green coat stays on all winter long. Not like SOME trees.” Twiglet wiggles bare twigs. “My leaves are on holiday. They’ll send a postcard.”',
  'Loftus combs his needles with a pinecone. “Honestly, Twiglet, what are you good for?” “Figs. In summer.” “It isn’t summer.” “Then I’m good at waiting.”',
  'HONK! HONK! A flock of sleepy snow geese circles the ridge, looking for the tallest tree. They land on Loftus, one, two, nine. “They chose ME!” he beams.',
  'Then the snow begins, soft and thick. Twiglet names every flake. “That one is Nigel. That one is Small Nigel. And that one is Nigel Again.”',
  'Snow piles up on Loftus’s thick green branches, on top of nine wriggling geese. The geese honk. The snow piles higher. Slowly, the branches start to droop.',
  '“I’m fine,” says Loftus. “Totally fine.” Creeeeak. Over on Twiglet, the snow just falls between the bare twigs. “Ooh,” says Twiglet. “Nigel went right through me.”',
  '{name} hears the lowest branch creak and sees it sagging nearly to the ground. “Loftus! Your branches are bending!” Loftus gulps. “Maybe they are a little bit heavy.”',
  'WHUMP! A big heap of snow slides off, right onto a surprised goose. Loftus sighs with relief. But the snow keeps falling, and the geese keep wriggling.',
  '“Geese,” calls Twiglet, “come down under Loftus. Underneath is cosier.” Loftus frowns. “But they chose ME. They chose me for being the tallest.” “Tallest is windiest,” says Twiglet.',
  'One by one, the geese waddle under his low green branches. Inside, it is dry and still, like a tent. Loftus lifts up tall again. “Oh,” he says. “That is much better.”',
  '“Twiglet, I’m sorry I said you weren’t good for anything. Being small and bare isn’t bad at all.” “It’s lovely,” says Twiglet. “Snow just says hello and keeps going.”',
  '“And your green coat makes the best roof in the whole world,” says Twiglet. Loftus glows, but it is a new sort of proud, a kind and quiet one.',
  'The snow slows down to a few slow flakes. The geese tuck their heads under their wings. “Nigel… and Nigel… and Nigel…” whispers Twiglet, yawning.',
  '“Twiglet?” whispers Loftus. “Thank you for being little.” “Thank you for being big,” whispers Twiglet. Above the ridge, both moons grow dim and soft.',
  'Goodnight, nine sleepy geese. Goodnight, Twiglet, with no leaves to carry. Goodnight, Loftus, with a roof full of sleepers and a little less to say.',
  'One last snowflake drifts down and lands on the nose of {name}. “That one,” Twiglet whispers, “is Nigel.” Goodnight, Nigel. Goodnight, Quillacombe Ridge. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Two moons rise over Quillacombe Ridge, one big and one small. {name} sits between two trees: tall Loftus Highneedle the fir, and little Twiglet the fig, who has no leaves on at all.',
  '“Look at me,” booms Loftus. “Tallest tree on the whole ridge. From up here I can see the moon market!” Twiglet peers down at the grass. “From down here I can see a beetle.”',
  '“And my green coat stays on all winter long. Not like SOME trees.” Twiglet wiggles bare twigs. “My leaves are on holiday,” says Twiglet. “They’ll send a postcard.”',
  'Loftus combs his needles with a pinecone, very carefully. “Honestly, Twiglet, what are you good for?” “Figs. In summer.” “It isn’t summer.” “Then I’m very good at waiting.”',
  'HONK! HONK! A flock of sleepy snow geese circles the ridge, looking for the tallest tree to sleep in. They land on Loftus, one, two, three… nine. “They chose ME!” he beams.',
  'Then the snow begins, soft and thick. Twiglet likes to name every flake. “That one is Nigel. That one is Small Nigel. And that one,” says Twiglet, “is Nigel Again.”',
  'Snow piles up on Loftus’s thick green branches, on top of nine wriggling geese. The geese honk and shuffle. The snow piles higher and higher. Slowly, the branches begin to droop.',
  '“I’m fine,” says Loftus. “Totally fine.” Creeeeak. Over on Twiglet, the snow simply falls between the bare twigs and onto the ground. “Ooh,” says Twiglet. “Nigel went right through me.”',
  '{name} hears the lowest branch creak and sees it sagging nearly to the ground. “Loftus! Your branches are bending!” Loftus gulps. “Well… maybe they are a little bit heavy.”',
  'WHUMP! A big heap of snow slides off, right onto a very surprised goose. Loftus sighs with relief. But the snow keeps falling, and the nine geese keep wriggling on top.',
  '“Geese,” calls Twiglet, “come down under Loftus. Underneath is much cosier.” Loftus frowns. “But they chose ME. They chose me for being the tallest.” “Tallest is windiest,” says Twiglet.',
  'One by one, the geese waddle under his low, sweeping green branches. Inside, it is dry and still, like a secret tent. Loftus lifts up tall again. “Oh,” he says. “That is much, much better.”',
  '“Twiglet, I’m sorry I said you weren’t good for anything. Being small and bare isn’t bad at all.” “It’s lovely,” says Twiglet. “Nothing to carry. Snow just says hello and keeps going.”',
  '“And your green coat makes the best roof in the whole wide world,” says Twiglet. Loftus glows all over, but it is a new sort of proud, a kind and quiet one.',
  'The snow slows down to a few lazy flakes. The geese tuck their heads under their wings and puff up like pillows. “Nigel… and Nigel… and Nigel…” whispers Twiglet, yawning.',
  '“Twiglet?” whispers Loftus. “Thank you for being little.” “Thank you for being big,” whispers Twiglet. Above the ridge, both moons grow dim and soft, like night-lights turned down low.',
  'Goodnight, nine sleepy geese. Goodnight, Twiglet, with no leaves to carry. Goodnight, Loftus, with a roof full of sleepers and, for once, a little less to say.',
  'One last snowflake drifts down and lands on the nose of {name}. “That one,” Twiglet whispers, “is Nigel.” Goodnight, Nigel. Goodnight, Quillacombe Ridge. Goodnight, goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Two moons rise over Quillacombe Ridge, one big and one small. {name} sits between two trees: tall Loftus Highneedle the fir, with a pointy top like a wizard’s hat, and little Twiglet the fig, who has no leaves on at all.',
  '“Look at me,” booms Loftus. “Tallest tree on the whole ridge. From up here I can see the moon market and the comet ferry!” Twiglet peers down at the grass. “From down here I can see a beetle. He’s waving.”',
  '“And my splendid green coat stays on all winter long. Not like SOME trees.” Twiglet wiggles a handful of bare twigs. “My leaves are on holiday,” says Twiglet. “They’ll probably send a postcard.”',
  'Loftus combs his needles with a pinecone, very carefully, one row at a time. “Honestly, Twiglet, what are you even good for?” “Figs. In summer.” “It isn’t summer.” “Then I’m very good at waiting.”',
  'HONK! HONK! A flock of sleepy snow geese circles the ridge, looking for the tallest tree to sleep in. They land on Loftus, one, two, three… nine. “They chose ME!” he beams. “Of course they did.”',
  'Then the snow begins, soft and thick and quiet. Twiglet likes to name every single flake. “That one is Nigel. That one is Small Nigel. That one is Nigel Again. And that one,” says Twiglet, “is also Nigel.”',
  'Snow piles up on Loftus’s thick green branches, on top of nine wriggling geese. The geese honk and shuffle and argue about elbows. The snow piles higher and higher. Slowly, slowly, the branches begin to droop.',
  '“I’m fine,” says Loftus. “Totally fine. Never better.” Creeeeak. Over on Twiglet, the snow simply falls between the bare twigs and onto the ground. “Ooh,” says Twiglet happily. “Nigel went right through me.”',
  '{name} hears the lowest branch creak and sees it sagging nearly to the ground, like a tired umbrella. “Loftus! Your branches are bending!” Loftus gulps. “Well… maybe they are a little bit heavy. Just a smidge.”',
  'WHUMP! A big heap of snow slides off, right onto a very surprised goose, who sneezes. Loftus sighs with relief. But the snow keeps falling, and the nine geese keep wriggling about on top.',
  '“Geese,” calls Twiglet, “come down under Loftus. Underneath is much cosier.” Loftus frowns. “But they chose ME. They chose me for being the tallest and the grandest.” “Tallest is windiest,” says Twiglet gently.',
  'One by one, the geese waddle under his low, sweeping green branches. Inside, it is dry and still and smells of pine, like a secret tent. Loftus lifts up tall again. “Oh,” he says. “That is much, much better.”',
  '“Twiglet, I’m sorry I said you weren’t good for anything. Being small and bare isn’t bad at all.” “It’s lovely,” says Twiglet. “Nothing to carry. The snow just says hello on its way past and keeps going.”',
  '“And your green coat makes the best roof in the whole wide world,” says Twiglet. Loftus glows all over, needle to root, but it is a new sort of proud now, a kind and quiet one.',
  'The snow slows down to a few lazy flakes. The geese tuck their heads under their wings and puff up like pillows. “Nigel… and Nigel… and Nigel…” whispers Twiglet, yawning, too sleepy to think of any other names.',
  '“Twiglet?” whispers Loftus. “Thank you for being little.” “Thank you for being big,” whispers Twiglet. Above the ridge, both moons grow dim and soft, like two night-lights being turned down low, very low.',
  'Goodnight, nine sleepy geese, beak to tail. Goodnight, Twiglet, with no leaves to carry. Goodnight, Loftus, with a roof full of sleepers and, for the first time ever, a little less to say.',
  'One last snowflake drifts down and lands on the nose of {name}. “That one,” Twiglet whispers, “is Nigel.” Goodnight, Nigel. Goodnight, Quillacombe Ridge. Goodnight, two moons. Goodnight, goodnight.',
];

export default {
  id: 'loftus-highneedle-keeps-his-coat-on',
  title: 'Loftus Highneedle Keeps His Coat On',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart', 'kind-heroes'],
  source: {
    tale: 'The Fir-Tree and the Bramble + The Olive-Tree and the Fig-Tree',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Loftus the fir is the tallest tree on the ridge and never takes his green coat off. Twiglet the fig has no leaves at all and names every snowflake Nigel. Then nine sleepy geese pick the tallest tree, the snow comes down, and {name} hears a creak.',
  lesson:
    'Tallest and fanciest isn’t always best. Small and plain can be just right, so never look down on anyone.',
  artStyle:
    'Soft cut-paper collage on deep navy, with snow made of tiny punched paper dots and gentle chalk shading, cosy and quiet like a winter window. Palette: midnight blue, pine green, silver-white snow, warm moon yellow and one pale peach for the smaller moon. Loftus Highneedle is a very tall, narrow fir tree with a pointy top that leans slightly like a nose in the air, thick layered branches that sweep to the ground like a skirt, two round knot-eyes and a pinecone he holds like a comb in one branch. Twiglet is a small, round-shouldered fig tree with completely bare, curly grey twigs, a friendly knot-mouth and one stubborn dried fig hanging on all winter like a tiny bell. The nine snow geese are plump and white with orange beaks and are always squabbling. The child sits on a mossy rock between the trees in a warm coat.',
  scenes: [
    'Two moons rising over a snowy ridge; the child on a rock between tall Loftus the fir and little bare Twiglet the fig.',
    'Loftus stretching tall to see a distant glowing moon market; Twiglet looking down at a tiny beetle who waves.',
    'Loftus fluffing his green branches proudly; Twiglet wiggling bare twigs; a small postcard-shaped leaf drawn in a thought bubble.',
    'Loftus combing his needles with a pinecone; Twiglet’s one dried fig swinging like a bell.',
    'Nine sleepy snow geese spiralling down and landing on Loftus’s branches; Loftus beaming.',
    'Big snowflakes falling; Twiglet pointing at each one, with little name labels drawn in chalk: Nigel, Small Nigel, Nigel Again.',
    'Snow piling on Loftus and the geese; the branches starting to droop; geese squabbling about elbows.',
    'Loftus smiling stiffly while his branches sag; snow falling straight through Twiglet’s bare twigs to the ground.',
    'The child pointing at Loftus’s lowest branch, bent almost to the ground like a tired umbrella.',
    'A heap of snow whumping off Loftus onto a surprised, sneezing goose.',
    'Twiglet calling to the geese and pointing under Loftus’s sweeping branches; Loftus frowning.',
    'The geese tucked in a dry pine-needle tent under Loftus; Loftus standing tall and relieved.',
    'Loftus bowing his top toward Twiglet to say sorry; Twiglet smiling, a snowflake bouncing off a twig.',
    'Loftus glowing softly with a quiet smile; Twiglet admiring his snowy green roof.',
    'Snow slowing; geese with heads tucked under wings; Twiglet yawning mid-name.',
    'The two moons dimming like night-lights; the trees whispering thank-yous across the snow.',
    'A hushed view of the ridge: sleeping geese, bare Twiglet, roof-like Loftus, all still.',
    'One last snowflake landing on the child’s nose, with a tiny chalk label: Nigel.',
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
      ask: 'How should {name} help the heavy branch: give it a gentle shake, or sweep it with a soft broom?',
      options: [
        {
          icon: '🤲',
          label: 'A gentle shake',
          line: '{name} gives the branch a gentle shake.',
        },
        {
          icon: '🧹',
          label: 'A soft broom',
          line: '{name} sweeps the branch with a soft broom.',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'Where should {name} snuggle down: in the goose tent under Loftus, or by Twiglet’s roots?',
      options: [
        {
          icon: '🪿',
          label: 'In the goose tent',
          line: '{name} snuggles into the warm goose tent.',
        },
        {
          icon: '🌱',
          label: 'By Twiglet’s roots',
          line: '{name} snuggles down by Twiglet’s roots.',
        },
      ],
    },
  ],
} satisfies StarterStory;
