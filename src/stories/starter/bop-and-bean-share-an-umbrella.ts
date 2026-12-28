import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Rain!” said Bean.',
  'One umbrella. Hmm.',
  'Up high. Wet Bean! One, two…',
  'Down low. Ouch, neck!',
  '“Not working,” said Bop.',
  'Grump. Grump.',
  '{name} says, “Take turns!”',
  'Bop counts. Fair turns!',
  'Bean’s turn. Hmm…',
  'Up on Bop’s back!',
  'Splish! Splash!',
  'Zero drops. Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bean is a little toad. Bop is a tall bird. “Bop! It is raining!” said Bean. “Hooray!” “Oh dear,” said Bop.',
  'They wanted to walk to Wimble Pond. But they had only one umbrella.',
  'Bop held the umbrella up high, over Bop’s head. Bop was dry. But Bean was down low, and Bean got wet!',
  'So Bop held it down low, over Bean’s head. Now Bean was dry. But Bop had to bend way down. Ouch!',
  '“This is not working,” said Bop. “It is working for me!” said Bean.',
  '“You are wrong,” said Bop. “No, you are,” said Bean. They sat on two stones and did not talk.',
  'Then {name} came by. “You could take turns,” said {name}.',
  'Bop had the first turn. Bop was dry and happy. Bean hopped along in the rain.',
  'Then it was Bean’s turn. Bean thought for a long time. And Bean held the umbrella up over Bop!',
  '“I like to get wet. You like to be dry,” said Bean. “So I will hold it, and you will carry me.” Bean hopped on Bop’s back.',
  'Bean held the umbrella over Bop. And Bean’s feet got wet in the rain. Splish, splash!',
  'They got to the pond. “I am dry!” said Bop. “I am wet!” said Bean. They were both happy.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bop was a tall heron, and Bean was a small toad. “Bop!” said Bean, looking out of the window. “It is raining! Hooray!” “Oh dear,” said Bop.',
  'Bop and Bean had a walk to Wimble Pond to see the new lily pads. But they had only one yellow umbrella.',
  'Bop held the umbrella way up high, where herons keep their heads. Bean got wet. “Forty-one drops on your hat,” said Bop, who counted things when worried.',
  'So Bop held it way down low, where toads keep their heads. Bean was dry. Bop’s long neck got a crick in it.',
  '“This is not working,” said Bop, dripping from the beak. “It is working for me,” said Bean, smiling in a puddle.',
  'Bop sat on one stone. Bean sat on another stone. “You are wrong,” said Bop. “No, you are,” said Bean.',
  'Then {name} came splashing down the path. “You could take turns,” said {name}. Bop and Bean looked at each other.',
  'Bop had the first turn. Bop counted every hop, exactly, not one more. Bop was dry and happy. Bean hopped beside, catching drops.',
  'Then it was Bean’s turn. Bean took the umbrella. Bean thought for a long time. Then Bean held it up… over Bop.',
  '“I love rain,” said Bean. “You love dry. So I will hold it, and you will carry me.” Bean climbed onto Bop’s back.',
  'Bean held the umbrella over Bop’s head and dangled both feet in the rain, splish, splash, all the way to the pond.',
  'At Wimble Pond, Bean jumped in. Bop counted. “Zero drops on me,” said Bop. “We were both right.” {name} smiled, because they were.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bean looked out of the window. Drops were running down the glass. “Bop!” said Bean. “It is raining! Hooray!” Bop looked out of the window too. “Oh dear,” said Bop.',
  'Bop and Bean had a long walk to Wimble Pond to see the new lily pads. Bop had a pair of boots. Bean had a hat. But they had only one yellow umbrella.',
  'Bop held the umbrella way up high, where herons keep their heads. Bop was dry as toast. Bean was wet from hat to toes. “Forty-one drops on your hat,” said Bop, who counted things when worried.',
  '“That is not fair,” said Bop. So Bop held it way down low, where toads keep their heads. Bean was dry. Bop’s long neck got a crick in it.',
  '“This is not working,” said Bop, dripping from the beak. “It is working for me,” said Bean, sitting happily in a puddle. Bop sniffed a wet sniff.',
  'Bop sat on one stone. Bean sat on another stone. “You are wrong,” said Bop. “No, you are,” said Bean. They both folded their arms and were very cross.',
  'Then {name} came splashing down the path in big rain boots. “Hello, you two,” said {name}. “You could take turns.” Bop and Bean looked at each other.',
  'Bop had the first turn. Bop counted every hop, exactly, not one more, because turns should be fair. Bop was dry and happy. Bean hopped beside, catching drops on that wide tongue.',
  'Then it was Bean’s turn. Bean took the umbrella. Bean looked at it. Bean thought for a long, long time. Then Bean held it up… over Bop.',
  '“I love rain,” said Bean. “You love dry. So I will hold the umbrella, and you will carry me.” And Bean climbed carefully onto Bop’s back.',
  'Bean held the umbrella over Bop’s head and dangled both feet out in the rain. Splish, splash, splish, all the way down the path to the pond.',
  'At Wimble Pond, Bean jumped in with a happy plop. Bop counted carefully. “Zero drops on me,” said Bop. “We were both right.” {name} smiled, because they were.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bean looked out of the window. Fat drops were running down the glass. “Bop!” said Bean. “It is raining! Hooray, hooray!” Bop looked out of the window too. “Oh dear,” said Bop. “Oh dear, dear.”',
  'Bop and Bean had a long walk to Wimble Pond to see the new lily pads. Bop had a pair of tall boots that had never once been muddy. Bean had a floppy hat. But they had only one yellow umbrella.',
  'Bop held the umbrella way up high, where herons keep their heads. Bop was as dry as toast. Bean was wet from the floppy hat to the toes. “Forty-one drops on your hat,” said Bop, who always counted things when worried.',
  '“That is not fair,” said Bop. So Bop held it way down low, where toads keep their heads. Now Bean was dry. And Bop’s long, long neck got a crick in it.',
  '“This is not working,” said Bop, dripping from the end of the beak. “It is working for me,” said Bean, sitting happily in a puddle. Bop sniffed a very wet sniff.',
  'Bop sat on one stone. Bean sat on another stone, far away. “You are wrong,” said Bop. “No, you are,” said Bean. They both folded their arms and felt very cross indeed.',
  'Then {name} came splashing down the path in big rain boots. “Hello, you two,” said {name}. “You both want the umbrella. You could take turns.” Bop and Bean looked at each other.',
  'Bop had the first turn. Bop counted every hop out loud, exactly, not one more, because turns should be fair. Bop was dry and happy. Bean hopped beside, catching raindrops on that wide pink tongue.',
  'Then it was Bean’s turn. Bean took the umbrella. Bean looked at it. Bean looked at Bop. Bean thought for a long, long time. Then Bean held it up… over Bop.',
  '“I love rain,” said Bean. “You love dry. So I will hold the umbrella, and you will carry me. Then we both get what we love.” And Bean climbed carefully onto Bop’s back.',
  'Bean held the umbrella over Bop’s head and dangled both feet out in the rain. Splish, splash, splish, all the way down the muddy path to the pond, kicking every drop.',
  'At Wimble Pond, Bean jumped in with a happy plop. Bop counted very carefully. “Zero drops on me,” said Bop. “We were both right.” “Yes,” said Bean. And {name} smiled, because they were.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Bean looked out of the window. Fat drops were running down the glass and drumming on the roof. “Bop!” said Bean. “It is raining! Hooray, hooray!” Bop looked out of the window too. “Oh dear,” said Bop. “Oh dear, dear.”',
  'Bop and Bean had planned a long walk to Wimble Pond to see the brand-new lily pads. Bop had a pair of tall green boots that had never once been muddy. Bean had a floppy hat. But they had only one yellow umbrella.',
  'Bop held the umbrella way up high, where herons keep their heads. Bop was as dry as toast. Bean was wet from the floppy hat all the way down to the toes. “Forty-one drops on your hat,” said Bop, who always counted things when worried. “Lovely,” said Bean.',
  '“That is not fair,” said Bop. So Bop held the umbrella way down low, where toads keep their heads. Now Bean was dry. And Bop’s long, long neck got a crick in it, bent like a question mark.',
  '“This is not working,” said Bop, dripping from the very end of the beak. “It is working for me,” said Bean, sitting happily in a puddle like it was a warm bath. Bop sniffed a very wet sniff.',
  'Bop sat on one stone. Bean sat on another stone, far away. “You are wrong,” said Bop. “No, you are,” said Bean. They both folded their arms and felt very cross indeed, and the rain went on raining.',
  'Then {name} came splashing down the path in big rain boots. “Hello, you two,” said {name}. “You both want the umbrella, but in different ways. You could take turns.” Bop and Bean looked at each other.',
  'Bop had the first turn. Bop counted every hop out loud, exactly, not one hop more, because turns should be fair. Bop was dry and happy, humming about warm socks. Bean hopped along beside, catching raindrops on that wide pink tongue.',
  'Then it was Bean’s turn. Bean took the umbrella. Bean looked at it. Bean looked at Bop. Bean looked at the sky. Bean thought for a long, long time. Then Bean held the umbrella up… over Bop.',
  '“I love rain,” said Bean. “And you love dry. So I will hold the umbrella, and you will carry me. Then we both get what we love.” Bop blinked. And Bean climbed carefully onto Bop’s back.',
  'Bean held the umbrella high over Bop’s head and dangled both feet out in the rain. Splish, splash, splish, all the way down the muddy path to the pond, kicking every single drop.',
  'At Wimble Pond, Bean jumped in with a happy plop. Bop counted very carefully, twice. “Zero drops on me,” said Bop. “We were both right.” “Yes,” said Bean, floating on a lily pad. And {name} smiled, because they were.',
];

export default {
  id: 'bop-and-bean-share-an-umbrella',
  title: 'Bop and Bean Share One Umbrella',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'pals-dialogue',
  touches: ['opposite-pals'],
  blurb:
    'Tall heron Bop hates getting wet. Round toad Bean loves rain more than anything. They have one umbrella and a long walk to Wimble Pond, until {name} has an idea.',
  lesson: 'Two friends can want different things and both be right.',
  artStyle:
    'Quiet, old-fashioned storybook art in soft pencil line and muted watercolor washes, like a well-loved book from a grandparent’s shelf: misty greens, mossy browns, puddle greys and one bright buttercup-yellow umbrella that glows on every page. Bop is a tall, slender grey-blue heron with long knobbly legs, tall green boots and a worried tuft on the head; Bean is a small, round, olive-green toad with a wide smile, gold eyes and a floppy brown hat. A winding muddy path, mossy stones, reeds, and a round pond full of new lily pads. Gentle, funny and calm.',
  scenes: [
    'Bean pressed happily against a rainy window; Bop behind, frowning.',
    'Bop and Bean at the door with one yellow umbrella, a muddy path ahead.',
    'Bop holding the umbrella high, dry; Bean below, soaked and smiling.',
    'Bop bent low under the umbrella, neck in a crick; Bean dry.',
    'Bop dripping from the beak; Bean sitting in a puddle like a bath.',
    'Bop and Bean on two far-apart mossy stones, arms folded.',
    'The child in rain boots splashing down the path toward them.',
    'Bop holding the umbrella, humming; Bean catching raindrops.',
    'Bean holding the umbrella, thinking hard, looking up at Bop.',
    'Bean climbing onto Bop’s back.',
    'Bop walking under the umbrella, Bean on top, feet kicking in the rain.',
    'Bean in the pond on a lily pad; Bop dry on the bank; the child smiling.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'Which silly way should Bop and Bean try next, {name}: sideways or upside down?',
      options: [
        {
          icon: '↔️',
          label: 'Sideways',
          line: 'They try the umbrella sideways. Rain pours in the top.',
        },
        {
          icon: '🙃',
          label: 'Upside down',
          line: 'They try the umbrella upside down. It fills up like a bowl.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How long should each turn be, {name}: ten hops or one puddle?',
      options: [
        {
          icon: '🦘',
          label: 'Ten hops',
          line: '“Ten hops each,” says {name}. “Bop goes first.”',
        },
        {
          icon: '💧',
          label: 'One puddle',
          line: '“One puddle each,” says {name}. “Bop goes first.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
