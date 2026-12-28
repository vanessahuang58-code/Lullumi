import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Aloha! Lei Day!',
  'Flowers! Hula!',
  'A lei for Tūtū.',
  'Run! Drop, drop!',
  'Flowers fly away!',
  'Almost gone!',
  'Oh, Leilani.',
  '{name} sees no knot.',
  'Knot! Pick up!',
  'Aloha, Tūtū!',
  'Hugs and hula.',
  'Pretty Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Leilani in Hawaii. It’s Lei Day! Everyone wears flowers.',
  'A lei is a ring of flowers that you wear around your neck. You give it to someone you love.',
  'Leilani makes one for her grandma, Tūtū. She puts white flowers on a long string, one by one.',
  'Then she runs to give it to Tūtū. But the flowers fall off the string behind her! Plop, plop, plop!',
  'The wind blows the flowers away. A bird takes one. A little boy takes one too!',
  'Leilani gets to Tūtū. Oh no! There are only three flowers left on the string!',
  '“My lei is ruined,” says Leilani. She is sad.',
  '{name} looks at the string. There’s no knot at the end! That’s why the flowers slid off!',
  'So they tie a big knot. Then they walk back and pick up all the flowers.',
  'Now the lei is full of flowers again. Leilani puts it on Tūtū. “Aloha!” That can mean hello. It can mean “I love you,” too.',
  'Tūtū gives her a big hug. Then they dance together.',
  'And the little boy gives his flower to Lumi. Lumi wears it all day!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Hawaii, May 1 is Lei Day! Everyone wears flowers, and there’s music and hula dancing in the park.',
  'A lei is a ring of flowers, leaves or shells. In Hawaii, you give a lei with aloha, which means love and kindness.',
  'Leilani makes a lei of sweet white plumeria flowers for her grandma, Tūtū. She threads them on a long string, one by one.',
  'She runs across the park to give it. But behind her, flowers drop off the string, one by one! Plop, plop, plop!',
  'The wind blows them across the grass. A bird takes one for its nest. A little boy puts one in his hair!',
  'When Leilani gets to Tūtū, there are only three flowers left on the string!',
  '“My lei is ruined,” says Leilani, holding up the nearly empty string.',
  'Then {name} notices something small. There’s no knot at the end of the string, so the flowers slid right off!',
  'They tie a big knot and follow the trail of flowers back across the park, picking them up one by one.',
  'Leilani puts the lei gently over Tūtū’s head. “Aloha, Tūtū!”',
  'Tūtū hugs her tight. “The best lei is one made with love,” she says. Then they dance hula together.',
  'And the little boy gives his flower to Lumi, who wears it behind one ear all day. Everyone smiles!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Hawaii, May 1 is Lei Day! Everyone wears flowers, and there’s music, ukuleles and hula dancing in the park under the palm trees.',
  'A lei is a ring of flowers, leaves, seeds or shells. In Hawaii, you give a lei with aloha, a word that means love, kindness and hello all at once.',
  'Leilani makes a lei of sweet-smelling white plumeria flowers for her grandma, Tūtū. She threads them on a long string with a big needle, one by one, all morning.',
  'She runs across the park to give it. But behind her, flowers are dropping off the string, one by one! Plop, plop, plop!',
  'The wind blows them across the grass. A bird takes one for its nest. A little boy picks one up and tucks it in his hair!',
  'When Leilani finally reaches Tūtū, there are only three flowers left on the string!',
  '“My lei is ruined,” says Leilani, holding up the nearly empty string. “All my flowers are gone.”',
  'Then {name} notices something small. There’s no knot at the end of the string, so the flowers slid right off as she ran!',
  'They tie a big, strong knot and follow the trail of white flowers back across the park, picking them up and threading them on again.',
  'Leilani puts the lei gently over Tūtū’s head and gives her a kiss on the cheek. “Aloha, Tūtū!”',
  'Tūtū hugs her tight. “The best lei is one made with love,” she says. Then they dance hula together, swaying like the palm trees.',
  'And the little boy gives his flower to Lumi, who wears it behind one ear all day long, feeling very fancy. Everyone smiles!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Hawaii, May 1 is Lei Day! Everyone wears flowers, and there’s music, strumming ukuleles and hula dancing in the park under the swaying palm trees.',
  'A lei is a ring of flowers, leaves, seeds or shells. In Hawaii, you give a lei with aloha, a word that means love, kindness, hello and goodbye, all at once.',
  'Leilani makes a lei of sweet-smelling white plumeria flowers for her grandma, Tūtū. She threads them on a long string with a big needle, one by one, all morning long.',
  'She runs across the park to give it. But behind her, flowers are dropping off the string, one by one! Plop, plop, plop! She doesn’t even notice.',
  'The wind blows them across the grass. A bird swoops down and takes one for its nest. A little boy picks one up and tucks it proudly in his hair!',
  'When Leilani finally reaches Tūtū, out of breath and smiling, there are only three flowers left on the string!',
  '“My lei is ruined,” says Leilani, holding up the nearly empty string. “All my flowers are gone.”',
  'Then {name} notices something small. There’s no knot at the end of the string, so the flowers slid right off, one by one, as she ran!',
  'They tie a big, strong knot and follow the trail of white flowers back across the park, picking them up and threading them on again. Lumi sniffs out the hidden ones.',
  'Leilani puts the lei gently over Tūtū’s head and gives her a kiss on each cheek. “Aloha, Tūtū!”',
  'Tūtū hugs her tight. “The best lei is one made with love,” she says, “even if it takes two tries.” Then they dance hula together, swaying like the palm trees.',
  'And the little boy gives his flower to Lumi, who wears it behind one ear all day long, feeling very fancy indeed. Everyone smiles!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Hawaii, May 1 is Lei Day! Everyone wears flowers, and there’s music, strumming ukuleles, lei-making contests and hula dancing in the park under the swaying palm trees.',
  'A lei is a ring of flowers, leaves, seeds or shells. In Hawaii, you give a lei with aloha, a word that means love, kindness, hello and goodbye, all at once. Giving one is like giving a hug you can wear.',
  'Leilani makes a lei of sweet-smelling white plumeria flowers for her grandma, Tūtū. She threads them on a long string with a big needle, one by one, all morning long, until it’s perfect.',
  'She runs across the park to give it. But behind her, flowers are dropping off the string, one by one! Plop, plop, plop! She’s so excited that she doesn’t even notice.',
  'The wind blows them across the grass. A bird swoops down and takes one for its nest. A little boy picks one up and tucks it proudly in his hair, and a hula dancer steps carefully around another!',
  'When Leilani finally reaches Tūtū, out of breath and smiling, there are only three flowers left on the long string!',
  '“My lei is ruined,” says Leilani, holding up the nearly empty string. “All my flowers are gone, and I worked so hard.”',
  'Then {name} notices something small. There’s no knot at the end of the string, so the flowers slid right off, one by one, as she ran!',
  'They tie a big, strong knot and follow the trail of white flowers back across the park, picking them up and threading them on again. Lumi sniffs out the ones hiding in the grass.',
  'Leilani puts the lei gently over Tūtū’s head and gives her a kiss on each cheek, the way her family always does. “Aloha, Tūtū!”',
  'Tūtū hugs her tight. “The best lei is one made with love,” she says, “even if it takes two tries.” Then they dance hula together, their hands telling a story of waves and wind.',
  'And the little boy gives his flower to Lumi, who wears it behind one ear all day long, feeling very fancy indeed. Everyone smiles!',
];

export default {
  id: 'lei-day-flower-chase',
  title: 'The Lei Day Flower Chase',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On Lei Day in Hawaii, Leilani makes a flower lei for her grandma, Tūtū. But as she runs to give it, the flowers drop off one by one!',
  lesson: 'Gifts made with love are special, even if they take two tries.',
  artStyle:
    'Bright, breezy Hawaiian-inspired picture-book art with soft tropical gouache: a sunny park by the ocean in Hawaii with palm trees, green mountains and blue sky, people wearing flower leis, ukulele players and hula dancers in a circle, a girl with a long string of white plumeria flowers, a trail of white flowers across the grass, a bird carrying a flower, a grandmother in a flowered dress receiving a lei. Joyful, warm and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A sunny park full of flowers, ukuleles and hula.',
    'Leis of flowers, leaves and shells.',
    'Leilani threading white plumeria flowers on a string.',
    'Flowers dropping off the string as Leilani runs.',
    'Wind, a bird and a little boy with dropped flowers.',
    'Leilani reaching Tūtū with three flowers left.',
    'Leilani holding up the nearly empty string.',
    'The end of the string with no knot.',
    'Following the trail of flowers back across the park.',
    'Leilani placing the lei over Tūtū’s head.',
    'Tūtū and Leilani dancing hula together.',
    'Lumi wearing a flower behind one ear.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What lei should {name} make: one of bright yellow flowers, or one of green leaves?',
      options: [
        {
          icon: '🌼',
          label: 'Yellow flowers',
          line: '{name} makes a lei of bright yellow flowers and wears it proudly.',
        },
        {
          icon: '🌿',
          label: 'Green leaves',
          line: '{name} makes a lei of shiny green leaves and wears it proudly.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Leilani: pick fresh flowers, or borrow someone’s lei?',
      options: [
        {
          icon: '🌺',
          label: 'Fresh flowers',
          line: '{name} looks for fresh flowers, but the plumeria tree is far away.',
        },
        {
          icon: '🙋',
          label: 'Borrow a lei',
          line: '{name} thinks about borrowing one. But Leilani wants to give her own.',
        },
      ],
    },
  ],
} satisfies StarterStory;
