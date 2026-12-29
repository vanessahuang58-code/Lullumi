import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Beige, beige, beige!',
  'Rainbow soup!',
  '“Try it, Tib!” “NO!”',
  'Not in a mug!',
  'Not on a log!',
  'Not on a kite!',
  'STOMP! Splash!',
  'Bread! {name} looks.',
  'Dunk!',
  'Sunshine! More!',
  'Everywhere, please!',
  'Rainbow bridge. Yum.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Tib is a troll. He lives under a bridge. He eats just one color of food. Bread, noodles, oatmeal. It’s all beige, a kind of light brown!',
  'One day {name} comes over the bridge with a pot of soup. It’s red and orange and green and purple. It’s rainbow soup!',
  '“Try it, Tib!” says {name}. “Not red! Not green! I’ll eat bread instead!”',
  '“Not in a mug! Not on a rug!” Tib waves his arms. Splash! Soup spills on his clean bridge!',
  '“Will you try it on a log with Wendell the frog?” Wendell eats some. “Yum!” But Tib says no.',
  '“Will you try it on a kite?” Up goes the kite with the soup. Drip, drip! Now there are rainbow spots on the bridge!',
  '“NO, NO, NO!” Tib stomps his foot. STOMP! The pot tips over. Now there’s soup everywhere! And Tib is still hungry.',
  '{name} looks at Tib. He has some of his beige bread in his hand. {name} has an idea!',
  '{name} dips the bread in the soup. “Look, Tib. It’s still your bread! It just has some soup on it.”',
  'Tib takes one tiny bite. His eyes get big. It tastes like sunshine! “MORE!”',
  '“I’ll eat it in a mug! On a rug! With the frog! On a kite!”',
  'There are still rainbow spots on his bridge. But Tib doesn’t clean them off. “It’s art,” he says.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Under Bumbling Bridge lives Tib the troll. He eats beige bread, beige noodles, beige porridge. Beige, beige, beige, and his bridge swept clean!',
  'One day {name} comes over the bridge with a pot of rainbow soup: tomato red, carrot orange, corn yellow, pea green, cabbage purple.',
  '“Try it, Tib!” says {name}. Tib shakes his shaggy head. “Not red! Not green! Not purple! I’ll eat bread instead!”',
  '“Not in a mug! Not on a rug!” Tib waves his arms. Splash! Soup on his clean bridge. Tib sweeps it up, grumbling.',
  '“Try it on a log with Wendell the frog?” Wendell slurps a spoonful. “Yum!” “That frog eats socks,” says Tib.',
  '“Try it on a kite?” Up goes the kite, and drip, drip, splat! Rainbow drops land all over his clean bridge.',
  'Tib stomps. “NO, NO, NO!” STOMP! The pot flips! Soup everywhere! Tib sits down, hungry and grumpy.',
  'Then {name} notices something. Tib is still holding a crust of his beige bread. Hmm!',
  '{name} dunks the crust in the soup. “Look, Tib,” says {name}. “It’s still your bread. It’s just wearing some soup.”',
  'Tib takes one tiny, tiny bite. His eyes go wide. It tastes like sunshine! “MORE!”',
  '“In a mug! On a rug! On a log with the frog! On a kite! I want rainbow soup EVERYWHERE!”',
  'And the rainbow splashes on his bridge? Tib doesn’t sweep them. “Leave them,” he says. “It’s art.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under Bumbling Bridge lives Tib the troll, and Tib eats beige: beige bread, beige noodles, beige porridge with beige crackers. His favorite color is oatmeal. He sweeps his bridge spotless twice a day.',
  'One morning {name} comes over the bridge with a pot of rainbow soup: tomato red, carrot orange, corn yellow, pea green and cabbage purple, all swirling round and round.',
  '“Try it, Tib!” says {name}. Tib squints at it as if it were the sun. “Not red! Not green! Not that purple thing! I’ll eat bread instead! Beige, beige, beige for me!”',
  '“Not in a mug! Not on a rug!” Tib flaps his big hairy arms. Splash! A drop of soup lands on his clean, clean bridge. Tib sweeps it up, grumbling into his beard.',
  '“Then try it on a log with Wendell the frog?” Wendell slurps a whole spoonful. “Delicious!” “That frog,” says Tib, “once ate a sock. That frog is not a judge.”',
  '“Try it on a kite?” Up, up goes the kite with the little cup tied on. Then drip, drip, splat! Rainbow drops rain down all over Tib’s clean bridge.',
  'Tib stomps. “NO, NO, NO!” STOMP! The bridge shakes, and the soup pot flips! Rainbow soup everywhere! Tib sits down with a thump, hungry and grumpier than ever.',
  'Then {name} notices something small. Tib is still holding a crust of his beige bread, the one he always carries in case of emergencies. Hmm!',
  '{name} dunks the crust into what’s left of the soup and holds it up. “Look, Tib,” says {name}. “It’s beige on the outside. Just one tiny bite?”',
  'Tib sniffs. Tib frowns. Tib takes one tiny, tiny bite. Then his eyes go very wide. It tastes like sunshine, warm and bright! “MORE!” says Tib. “MORE, MORE!”',
  '“In a mug! On a rug! On a log with the frog! On a kite way up high! I want rainbow soup EVERYWHERE!” says Tib, and Wendell the frog says, “Told you.”',
  'And the rainbow splashes all over his bridge? Tib looks at them for a long time. Then he puts away his broom. “Leave them,” he says. “It’s art.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Under Bumbling Bridge lives Tib the troll, and Tib eats beige: beige bread, beige noodles, beige porridge with beige crackers on the side. His favorite color is oatmeal. He sweeps his bridge spotless twice a day, three times on Sundays.',
  'One morning {name} comes over the bridge with a big pot of rainbow soup: tomato red, carrot orange, corn yellow, pea green and cabbage purple, all swirling round and round and smelling like a garden.',
  '“Try it, Tib!” says {name}. Tib squints at the soup as if it were the sun. “Not red! Not green! Not that purple thing! I’ll eat bread instead! Beige, beige, beige for me!”',
  '“Not in a mug! Not on a rug!” Tib flaps his big hairy arms. Splash! A drop of soup lands on his clean, clean bridge. Tib sweeps it up at once, grumbling into his beard like a cross kettle.',
  '“Then try it on a log with Wendell the frog?” Wendell slurps a whole spoonful and smacks his lips. “Delicious!” “That frog,” says Tib, “once ate a sock. That frog is not a judge of anything.”',
  '“Try it on a kite?” Up, up goes the kite with a little cup of soup tied on. Then the wind tips it, and drip, drip, splat! Rainbow drops rain down all over Tib’s clean bridge.',
  'Tib stomps. “NO, NO, NO!” STOMP! The whole bridge shakes, and the soup pot flips! Rainbow soup everywhere, on the planks, on the rails, on Tib! He sits down with a thump, hungry and grumpier than ever.',
  'Then {name} notices something small. Tib is still holding a crust of his beige bread, the one he always carries in his pocket in case of emergencies. Hmm!',
  '{name} dunks the crust into what’s left of the soup and holds it up. “Look, Tib,” says {name}. “It’s beige on the outside. Beige! Just one tiny bite?”',
  'Tib sniffs. Tib frowns. Tib takes one tiny, tiny, mouse-sized bite. Then his eyes go very, very wide. It tastes like sunshine, warm and bright and a bit like summer! “MORE!” says Tib. “MORE, MORE!”',
  '“In a mug! On a rug! On a log with the frog! On a kite way up high! I want rainbow soup EVERYWHERE!” shouts Tib, and Wendell the frog folds his arms and says, “Told you.”',
  'And the rainbow splashes all over his bridge? Tib looks at them for a long, long time. Then he puts away his broom. “Leave them,” he says. “It’s art.” His new favorite color is oatmeal with sprinkles.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Under Bumbling Bridge lives Tib the troll, and Tib eats beige: beige bread, beige noodles, beige porridge with beige crackers on the side. His favorite color is oatmeal. He sweeps his bridge spotless twice a day, three times on Sundays, and he names every slice of bread.',
  'One morning {name} comes over the bridge carrying a big pot of rainbow soup: tomato red, carrot orange, corn yellow, pea green and cabbage purple, all swirling round and round and smelling like a whole garden after rain.',
  '“Try it, Tib!” says {name}. Tib squints at the soup as if it were the sun itself. “Not red! Not green! And certainly not that purple thing! I’ll eat bread instead! Beige, beige, beige for me!”',
  '“Not in a mug! Not on a rug!” Tib flaps his big hairy arms. Splash! A single drop of soup lands on his clean, clean bridge. Tib sweeps it up at once, grumbling into his beard like a cross kettle about to boil.',
  '“Then try it on a log with Wendell the frog?” Wendell slurps a whole spoonful and smacks his lips. “Delicious!” “That frog,” says Tib, “once ate a sock. A whole sock. That frog is not a judge of anything.”',
  '“Try it on a kite?” Up, up goes the kite with a little cup of soup tied to its tail. Then the wind gives it a playful tip, and drip, drip, splat! Rainbow drops rain down all over Tib’s clean bridge.',
  'Tib stomps. “NO, NO, NO!” STOMP! The whole bridge shakes, and the soup pot flips! Rainbow soup everywhere, on the planks, on the rails, on Wendell, on Tib! He sits down with a thump, hungry and grumpier than ever.',
  'Then {name} notices something small. Tib is still holding a crust of his beige bread, the one called Gerald, which he always carries in his pocket in case of emergencies. Hmm! Bread. Beige bread.',
  '{name} dunks Gerald into what’s left of the soup and holds the crust up, dripping. “Look, Tib,” says {name} gently. “It’s beige on the outside. Beige! Just one tiny bite, and if you don’t like it, you never have to again.”',
  'Tib sniffs. Tib frowns. Tib takes one tiny, tiny, mouse-sized bite. Then his eyes go very, very wide. It tastes like sunshine, warm and bright and a little bit like summer holidays! “MORE!” says Tib. “MORE, MORE, MORE!”',
  '“In a mug! On a rug! On a log with the frog! On a kite way up high! I want rainbow soup EVERYWHERE, all the time, forever!” shouts Tib, and Wendell the frog folds his little green arms and says, “Told you.”',
  'And the rainbow splashes all over his bridge? Tib looks at them for a long, long time. Then he puts away his broom. “Leave them,” he says. “It’s art.” His new favorite color is oatmeal with sprinkles, and that is a very big change for a troll.',
];

export default {
  id: 'try-it-tib',
  title: 'Try It, Tib!',
  mood: 'daytime',
  genre: 'funny',
  voice: 'nonsense-bounce',
  touches: ['silly-food'],
  blurb:
    'Tib the troll eats only beige, and keeps his bridge spotless. {name} offers him rainbow soup in a mug, on a rug, on a log with a frog, even on a kite, and every “NO!” makes a bigger splash.',
  lesson: 'Trying one tiny bite of something new can surprise you.',
  artStyle:
    'Scratchy, energetic colored-pencil and crayon drawings over warm watercolor washes, with big hand-lettered “NO!” words: a little wooden footbridge over a babbling stream, reeds and stepping stones. Tib is a shaggy, round troll in shades of biscuit and porridge, with a tiny broom, a knitted oatmeal cardigan and very bushy eyebrows; everything he owns is beige, drawn in soft pencil, while the rainbow soup is the only blazing color on the page until it splashes everywhere. Wendell is a small cheerful green frog on a mossy log. The kite is red and yellow with a cup tied to its tail. Comic, warm and grumpy-sweet; Tib is never scary.',
  scenes: [
    'Tib under his spotless beige bridge with beige bread, noodles and porridge, sweeping.',
    'The child crossing the bridge with a pot of swirling rainbow soup.',
    'Tib squinting at the soup with a big “NO!”',
    'Soup in a mug and on a picnic rug; one splash on the clean bridge; Tib sweeping.',
    'Wendell the frog on a log slurping a spoonful; Tib unimpressed.',
    'A kite with a cup of soup dripping rainbow drops over the bridge.',
    'Tib stomping, the pot flipping, rainbow soup everywhere.',
    'Close-up of the beige crust of bread in Tib’s hand; the child noticing.',
    'The child dunking the crust into the soup and holding it out.',
    'Tib’s eyes wide after one tiny bite, sunshine bursting around him.',
    'Tib wanting soup in a mug, on a rug, with the frog and on a kite all at once.',
    'Tib proudly admiring his rainbow-splashed bridge, broom put away.',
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
      ask: 'How should {name} offer the soup next: in a mug, or on a picnic rug?',
      options: [
        {
          icon: '☕',
          label: 'In a mug',
          line: '{name} pours the soup into a big blue mug. “Try it, Tib!”',
        },
        {
          icon: '🧺',
          label: 'On a rug',
          line: '{name} spreads a picnic rug and sets the soup down. “Try it, Tib!”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What beige thing should {name} dunk in the soup: a crust of bread, or a cracker?',
      options: [
        {
          icon: '🍞',
          label: 'A crust of bread',
          line: '{name} reaches for the crust of bread. Dunk!',
        },
        {
          icon: '🍘',
          label: 'A cracker',
          line: '{name} reaches for a cracker, but it crumbles! So the crust of bread it is. Dunk!',
        },
      ],
    },
  ],
} satisfies StarterStory;
