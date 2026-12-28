import type { PageTexts, StarterStory } from './types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'On the big maple tree in {name}’s garden lives a little leaf named Goldie. All summer she was green. But now it’s autumn, and Goldie has turned golden and red, like a tiny flame.',
  'One by one, Goldie’s leaf friends let go. They twirl and float down, down, down. “Come on, Goldie!” they call. But Goldie holds on tight. “No! I don’t want to fall. I don’t know what’s down there!”',
  '{name}, Lumi the fox and Dream the bunny hear a tiny voice up in the tree. “What’s wrong, little leaf?” asks {name}. “I’m scared,” says Goldie. “Up here is all I know.”',
  '“Let us show you what’s down here!” says {name}. They rake the fallen leaves into a giant pile, and then, one, two, three, JUMP! Crunch! Whoosh! The leaves fly up, and everyone laughs.',
  'They show Goldie more. A hedgehog is gathering leaves for a cozy winter bed. A beetle is using a leaf as an umbrella. And the squirrels are playing hide-and-seek in the leaf piles.',
  '“And in spring,” says Dream, “the old leaves help the tree grow brand-new baby leaves. Falling leaves are very important!”',
  'Goldie is still scared. Now she is the very last leaf on the whole tree. Then the wind blows. Whoosh! Goldie holds on as tight as she can.',
  'Then {name} notices something. Goldie’s stem is very thin and tired. The tree wants to rest for the winter. “Goldie, the tree isn’t dropping you,” says {name}. “It’s letting you fly. I’ll catch you.” {name} holds out two hands.',
  'Goldie takes a deep breath, and lets go. She twirls, she spins, she dances in the air. “I’m flying!” she laughs. And she lands softly, right in {name}’s hands.',
  'Goldie becomes the roof of the hedgehog’s cozy winter bed, and the hedgehog snores happily all winter. Lumi’s tail is full of leaves for a week. And in spring, a tiny new leaf waves at {name} from the maple tree.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'On the big maple tree in {name}’s garden lives a little leaf named Goldie. All summer long she was green. But now it’s autumn, and Goldie has turned golden and red, like a tiny flickering flame.',
  'One by one, Goldie’s leaf friends let go. They twirl and float down, down, down. “Come on, Goldie!” they call. But Goldie holds on tight. “No! I don’t want to fall. I don’t know what’s down there!”',
  '{name}, Lumi the fox and Dream the bunny hear a tiny voice up in the tree. “What’s wrong, little leaf?” asks {name}. “I’m scared,” says Goldie. “Up here is all I’ve ever known.”',
  '“Let us show you what’s down here!” says {name}. They rake the fallen leaves into a giant pile, and then, one, two, three, JUMP! Crunch! Whoosh! The leaves fly up, and everyone laughs and laughs.',
  'They show Goldie even more. A hedgehog is gathering leaves for a cozy winter bed. A beetle is using a leaf as an umbrella. And the squirrels are playing hide-and-seek in the leaf piles.',
  '“And in spring,” says Dream, “the old leaves turn into soil and help the tree grow brand-new baby leaves. Falling leaves are very important!”',
  'Goldie is still scared. Now she is the very last leaf on the whole tree. Then the wind starts to blow. Whoosh! Goldie holds on as tight as she possibly can.',
  'Then {name} notices something. Goldie’s stem is very thin and tired. The tree is getting ready to rest for the winter. “Goldie, the tree isn’t dropping you,” says {name}. “It’s letting you fly. I’ll catch you.” {name} holds out two hands.',
  'Goldie takes a deep breath, and lets go. She twirls, she spins, she dances through the air. “I’m flying!” she laughs. And she lands softly, right in {name}’s hands.',
  'Goldie becomes the roof of the hedgehog’s cozy winter bed, and the hedgehog snores happily all winter. Lumi finds leaves in that fluffy tail for a whole week. And in spring, a tiny new leaf waves at {name} from the maple tree.',
];

/** Ages 6-7 at the hardest level and ages 8-9 at the middle level share these words. */
const sixToSevenChallenging: PageTexts = [
  'On the big old maple tree in {name}’s garden lives a little leaf named Goldie. All summer long she was green and fluttery. But now it’s autumn, the air smells crisp, and Goldie has turned golden and red, like a tiny flickering flame.',
  'One by one, Goldie’s leaf friends let go of their branches. They twirl and float down, down, down, like dancers. “Come on, Goldie!” they call. But Goldie holds on tight. “No! I don’t want to fall. I don’t know what’s down there!”',
  '{name}, Lumi the fox and Dream the bunny hear a tiny, shaky voice up in the tree. “What’s wrong, little leaf?” asks {name}, looking up. “I’m scared,” says Goldie. “Up here is all I’ve ever known. What if it’s horrible down there?”',
  '“Let us show you what’s down here!” says {name}. They rake all the fallen leaves into a giant, crunchy pile, and then, one, two, three, JUMP! Crunch! Whoosh! The leaves fly up like confetti, and everyone laughs and laughs.',
  'They show Goldie even more. A hedgehog is busy gathering leaves for a cozy winter bed. A beetle is using a leaf as an umbrella. And the squirrels are playing hide-and-seek in the leaf piles, their tails poking out.',
  '“And in spring,” says Dream, “the old leaves turn into soil and help the tree grow brand-new baby leaves. So falling leaves are very, very important. The tree needs you to fall!”',
  'Goldie is still scared. Now she is the very last leaf on the whole tree, all alone. Then the wind starts to blow. Whoosh! The branches sway. Goldie holds on as tight as she possibly can.',
  'Then {name} notices something. Goldie’s stem is very thin and tired. The tree is getting sleepy, ready to rest all winter. “Goldie, the tree isn’t dropping you,” says {name} softly. “It’s letting you fly. And I’ll catch you, I promise.” {name} holds out two cupped hands.',
  'Goldie takes the deepest breath a leaf can take, and lets go. She twirls, she spins, she swoops and dances through the air. “I’m flying! I’m really flying!” she laughs. And she lands softly, right in {name}’s hands.',
  'Goldie becomes the roof of the hedgehog’s cozy winter bed, and the hedgehog snores happily all winter long. Lumi keeps finding leaves stuck in that fluffy tail for a whole week. And in spring, a tiny new leaf waves at {name} from the maple tree.',
];

export default {
  id: 'leaf-who-didnt-want-to-fall',
  title: 'The Leaf Who Didn’t Want to Fall',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'It’s autumn, and all the leaves are twirling down from the maple tree, except Goldie, who holds on tight because she’s scared. You, Lumi and Dream show her all the wonderful things waiting below.',
  lesson:
    'Change can feel scary, but letting go can be the start of something wonderful, and someone will be there to catch you.',
  artStyle:
    'Warm, crunchy autumn picture-book art with rich watercolor and leaf-litter textures: a big old maple tree in a garden, a little golden-red leaf named Goldie with a tiny face, leaves twirling down like dancers, a giant crunchy leaf pile exploding like confetti, a hedgehog building a cozy leaf bed, a beetle under a leaf umbrella, squirrels hiding with tails poking out, the last leaf on a bare tree in the wind, Goldie dancing down into cupped hands, a tiny green leaf in spring. Golds, reds, oranges and cozy browns under a crisp blue sky. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Gentle, brave and cozy.',
  scenes: [
    'A big maple tree in autumn; Goldie, a little golden-red leaf with a tiny face, on a branch.',
    'Leaves twirling down like dancers, calling to Goldie, who holds on tight.',
    'The child, Lumi the orange fox and Dream the white bunny looking up at Goldie in the tree.',
    'The friends jumping into a giant crunchy leaf pile, leaves flying like confetti.',
    'A hedgehog gathering leaves for a winter bed, a beetle under a leaf umbrella, squirrels hiding in leaf piles.',
    'Dream explaining how old leaves help new baby leaves grow, with a picture of spring buds.',
    'Goldie as the very last leaf on the bare tree, clinging tight as the wind blows.',
    'The child holding out two cupped hands under Goldie, speaking softly.',
    'Goldie twirling and dancing through the air and landing in the child’s hands.',
    'Goldie as the roof of the hedgehog’s cozy bed; Lumi with leaves in that fluffy tail; a tiny new spring leaf on the maple.',
  ],
  text: {
    '2-3': {
      simple: [
        'Goldie the leaf.',
        'Twirl! No!',
        'Scared, Goldie?',
        'Jump! Crunch!',
        'A hedgehog bed!',
        'New leaves!',
        'Whoosh! Hold on!',
        '“I’ll catch you!”',
        'Twirl, twirl! Caught!',
        'Night-night, hedgehog, {name}!',
      ],
      harder: [
        'Goldie is a little gold leaf.',
        'The leaves fall. Not Goldie!',
        'Goldie is scared to fall.',
        'Jump in the leaf pile! Crunch!',
        'A hedgehog makes a leaf bed.',
        'Old leaves help new leaves.',
        'Whoosh! The wind blows!',
        '{name} says, “I’ll catch you!”',
        'Goldie lets go. She dances!',
        'Goldie is a cozy roof, {name}!',
      ],
      challenging: [
        'Goldie the leaf turns red and gold in autumn.',
        'Her friends twirl down. Goldie holds on tight!',
        '“I’m scared,” Goldie tells {name}.',
        'The friends jump in a big leaf pile. Crunch!',
        'A hedgehog uses leaves for a cozy bed.',
        'Old leaves help new spring leaves grow.',
        'Goldie is the last leaf. The wind blows!',
        '“The tree is letting you fly,” says {name}.',
        'Goldie lets go and lands in {name}’s hands!',
        'She becomes a roof for the sleepy hedgehog.',
      ],
    },
    '4-5': {
      simple: [
        'Goldie is a little leaf on a big tree. It’s fall now, so she isn’t green anymore. She is gold and red.',
        'All her leaf friends let go and spin down to the ground. “Come on, Goldie!” But Goldie holds on tight!',
        '{name}, Lumi and Dream hear a tiny voice. “I’m scared to fall,” says Goldie. “I don’t know what’s down there.”',
        '“We’ll show you!” says {name}. They make a big pile of leaves. One, two, three, JUMP! Crunch! It’s so much fun!',
        'A hedgehog comes by. He uses the leaves to make a warm bed for the winter.',
        '“Old leaves help the tree too,” says Dream. “They turn into food for the tree, so it can grow new leaves in spring.”',
        'But Goldie is still scared. Now she is the very last leaf on the tree. Whoosh! The wind blows!',
        '“It’s okay to let go,” says {name}. “It’s like flying! And I’ll be right here to catch you.”',
        'So Goldie lets go. She spins and floats and dances. “I’m flying!” She lands softly in {name}’s hands.',
        '{name} puts Goldie on top of the hedgehog’s bed. Now she keeps him warm! And in spring, a new leaf grows on the tree.',
      ],
      harder: [
        'On the maple tree lives a little leaf named Goldie. Now it’s autumn, and Goldie has turned golden and red.',
        'Her leaf friends twirl down to the ground. “Come on, Goldie!” But Goldie holds on tight. “I don’t want to fall!”',
        '{name}, Lumi and Dream hear a tiny voice. “I’m scared,” says Goldie. “I don’t know what’s down there.”',
        '“Let us show you!” says {name}. They rake a giant leaf pile and jump in. Crunch! Whoosh! Everyone laughs!',
        'A hedgehog makes a cozy winter bed of leaves. A beetle uses a leaf as an umbrella. Squirrels hide in the piles!',
        '“Old leaves turn into food for the tree,” says Dream. “That helps it grow new baby leaves in spring. Falling leaves are important!”',
        'But Goldie is still scared. Now she’s the very last leaf on the tree. Whoosh! The wind blows!',
        '{name} notices Goldie’s stem is thin and tired. “The tree is letting you fly,” says {name}. “I’ll catch you!”',
        'Goldie lets go. She twirls and spins and dances! “I’m flying!” And she lands softly in {name}’s hands.',
        'Goldie becomes the roof of the hedgehog’s bed. Lumi’s tail is full of leaves all week. In spring, a new leaf waves at {name}!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: sixToSevenChallenging,
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: sixToSevenChallenging,
      challenging: [
        'On the big old maple tree in {name}’s garden lives a little leaf named Goldie. All summer long she was green and fluttery, whispering with the other leaves. But now it’s autumn, the air smells crisp and smoky, and Goldie has turned golden and red, like a tiny flickering flame.',
        'One by one, Goldie’s leaf friends let go of their branches. They twirl and float down, down, down, like dancers in swirly skirts. “Come on, Goldie!” they call. But Goldie holds on tight, tighter than ever. “No! I don’t want to fall. I don’t know what’s down there!”',
        '{name}, Lumi the fox and Dream the bunny hear a tiny, shaky voice up in the tree. “What’s wrong, little leaf?” asks {name}, shading both eyes to look up. “I’m scared,” says Goldie. “Up here is all I’ve ever known. What if it’s horrible down there?”',
        '“Let us show you what’s down here!” says {name}. They rake all the fallen leaves into a giant, crunchy, golden pile, as tall as a sofa, and then, one, two, three, JUMP! Crunch! Whoosh! The leaves fly up like confetti, and everyone laughs until they can hardly breathe.',
        'They show Goldie even more. A hedgehog is busy gathering leaves for a cozy winter bed, carrying them on his spikes. A beetle is using a leaf as an umbrella. And the squirrels are playing hide-and-seek in the leaf piles, their fluffy tails poking out and giving them away.',
        '“And in spring,” says Dream, “the old leaves turn into rich, dark soil and help the tree grow brand-new baby leaves. So falling leaves are very, very important. The tree actually needs you to fall!”',
        'Goldie is still scared. Now she is the very last leaf on the whole tree, all alone against the wide grey sky. Then the wind starts to blow. Whoosh! The bare branches sway and creak. Goldie holds on as tight as she possibly can.',
        'Then {name} notices something. Goldie’s stem is very thin and tired. The tree is getting sleepy, ready to rest all winter long. “Goldie, the tree isn’t dropping you,” says {name} softly. “It’s letting you fly. And I’ll catch you, I promise.” {name} holds out two cupped hands.',
        'Goldie takes the deepest breath a leaf can take, and lets go. She twirls, she spins, she swoops and loops and dances through the air, lighter than she’s ever felt. “I’m flying! I’m really flying!” she laughs. And she lands softly, right in {name}’s waiting hands.',
        'Goldie decides to become the roof of the hedgehog’s cozy winter bed, and the hedgehog snores happily underneath all winter long. Lumi keeps finding leaves stuck in that fluffy tail for a whole week. And in spring, a tiny new leaf waves at {name} from the maple tree.',
      ],
    },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} jump back into the leaf pile: a giant cannonball, or a slow backwards flop?',
      options: [
        {
          icon: '💥',
          label: 'A cannonball',
          line: '{name} jumps in again with a giant cannonball. CRUNCH! Leaves fly up higher than the fence.',
        },
        {
          icon: '🍂',
          label: 'A backwards flop',
          line: '{name} flops backwards, slowly, like a sleepy starfish. The leaves crunch softly all around.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} make to show Goldie leaves are fun: a leaf crown, or a leaf boat in a puddle?',
      options: [
        {
          icon: '👑',
          label: 'A leaf crown',
          line: '{name} makes a crown of red and gold leaves. Goldie gasps. “Leaves can be crowns?”',
        },
        {
          icon: '⛵',
          label: 'A leaf boat',
          line: '{name} floats a leaf boat in a puddle, with an acorn for a captain. It sails all the way across!',
        },
      ],
    },
  ],
} satisfies StarterStory;
