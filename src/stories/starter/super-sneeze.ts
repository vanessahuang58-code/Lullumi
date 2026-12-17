import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Lumi, look!” says {name}.',
  '“Ah… ah… ACHOO!”',
  '“Not the van!”',
  '“Hold on, Lumi!”',
  '“A comet flower!”',
  '“Dream! Up there!”',
  '“I can sneeze!”',
  '“Ready, Lumi?”',
  '“ACHOO!” “Whoosh!”',
  '“Yay! Dream!”',
  '“Atchoo.” “All done?”',
  '“Storm, no!” “Ah… ah…”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Lumi, look! A glowing flower!” “Sniff it, {name}!”',
  '“Ah… ah… ACHOO!” “My hat! It’s on the moon!”',
  '“ACHOO!” “The ice cream van is rolling away!”',
  '“Hold on to the lamppost, Lumi!” “I am holding!”',
  '“A comet flower!” says Nova. “It gives super sneezes.”',
  '“Lumi! The balloon floats away!” “Dream is in it!”',
  '“There is no wind.” “My sneeze can be the wind!”',
  '“Aim here,” says Nova. “Ready, Lumi?” “Tickle, tickle!” “Now?” asks Storm.',
  '“Ah… ah… ACHOO!” “Look! The balloon comes back!”',
  '“Thank you, Super Sneezer!” says Dream. “You are welcome!”',
  '“Atchoo.” “Was that it?” “That was it.” “Phew.”',
  '“A medal for {name}!” “Uh-oh. Storm is sniffing it…”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Lumi, look! That flower glows like a tiny comet.” “Ooh! Sniff it, {name}. What does it smell like?” “Cinnamon toast!”',
  '“Lumi… my nose… it tickles.” “Uh-oh.” “Ah… ah… ACHOO!” “Lumi, where is your hat?” “On the MOON!”',
  '“ACHOO!” “The ice cream van is rolling away!” “ACHOO!” “Now all the clouds are gone!” “Sorry, sky!”',
  '“Lumi, hold on to the lamppost!” “I am holding!” “What is that spinning by?” “A very surprised pigeon!”',
  'Nova looks through her magnifying glass. “Just as I thought. A comet flower! One sniff gives you a super sneeze.” “I knew it!”',
  '“Lumi, look at the fair!” “A balloon is floating away!” “Dream is in it!” “And it’s going to the mountains!”',
  '“There is no wind to blow it back.” “Lumi… I have an idea.” “Oh no.” “Oh yes! My sneeze can blow it back!”',
  '“Point this way,” says Nova. Storm holds {name} steady. “Ready, Lumi?” “Ready!” Lumi tickles {name}’s nose with a fluffy tail. “Now?” asks Storm. “Not yet!”',
  '“Ah… ah… ah… ACHOO!” “Look, Lumi! The balloon is floating back, soft as a feather!” “You did it!”',
  'Dream hops out. “Thank you, Super Sneezer!” “Free ice cream for everyone!” calls the ice cream man. “Yay!”',
  '“Atchoo.” “Was that it, {name}?” “That was it. All gone.” “Phew.” “Except the pigeon is still dizzy.”',
  '“A SUPER SNEEZER medal!” “Here, have a tissue.” “Lumi, look. Storm is sniffing the flower.” “Ah… ah…” “Uh-oh! HOLD ON!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Lumi, look over there! That flower glows like a tiny comet that fell out of the sky.” “Ooh, it’s sparkly! Sniff it, {name}. What does it smell like?” “Sniff, sniff. Warm cinnamon toast!”',
  '“Lumi… my nose… it tickles.” “Uh-oh.” “It really tickles.” “Uh-oh, uh-oh.” “Ah… ah… ACHOO!” “Lumi, where did your hat go?” “All the way up to the MOON!” “Sorry!”',
  '“ACHOO!” “The ice cream van is rolling down the street!” “It’s still jingling!” “ACHOO!” “Now every cloud in the sky is gone!” “Sorry, sky!” “Stop saying sorry and stop sneezing!” “I can’t!”',
  '“Lumi, hold on to the lamppost!” “I am holding on!” “What’s that spinning past?” “Hats, umbrellas, newspapers…” “And one very surprised pigeon!” “Hi, pigeon!”',
  'Nova looks at the flower through her magnifying glass. “Just as I thought. That’s a comet flower. They bloom once every hundred years, and one sniff of the pollen gives you a super sneeze.” “A hundred years? Lucky me.” “I always know,” Nova adds. “It’s a gift.”',
  '“Lumi, look at the fair!” “A balloon broke loose!” “And Dream is inside it!” “She’s waving!” “It’s drifting toward the spiky mountains!” “Oh no!”',
  '“There isn’t any wind to blow it back.” “Lumi… I have an idea.” “Is it a good idea?” “My super sneeze can blow it back! I just have to aim really carefully.” “And not too hard!”',
  '“Point a little to the left,” says Nova. Storm holds {name} steady with strong paws. “Ready, Lumi?” “Ready!” “Now?” “Not yet… NOW!” Lumi tickles {name}’s nose with a fluffy tail. Storm, who has never waited for anything in her whole life, whispers, “Can I sniff it after?” “NO!”',
  '“Ah… ah… ah… ACHOO!” “Look, Lumi! It’s like a big warm wind!” “The balloon is coming back!” “Softly, softly…” “Like a feather!” “You did it!”',
  'Dream hops out of the basket, safe and sound. “Thank you, Super Sneezer!” “You’re welcome!” Then the ice cream man drives back up the hill. “Free cones for everyone!” “Yay!”',
  '“Atchoo.” “That was a teeny one.” “Was that the last one, {name}?” “I think so. All gone.” “Phew.” “Star City is quiet again.” “Except the pigeon.” “He’s still a bit dizzy.”',
  '“For you, {name}: a medal that says SUPER SNEEZER!” “And a tissue, just in case.” “Thank you!” “Um, Lumi? Storm is sniffing the comet flower.” “Ah… ah…” “Uh-oh! Everybody, HOLD ON!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Lumi, look over there! That flower glows like a tiny comet that fell right out of the sky.” “Ooh, it’s so sparkly! Go on, sniff it, {name}. What does it smell like?” “Sniff, sniff. Warm cinnamon toast!” “Yum!”',
  '“Lumi… my nose… it tickles.” “Uh-oh.” “It really, really tickles.” “Uh-oh, uh-oh.” “Ah… ah… ACHOO!” “Lumi, where did your hat go?” “All the way up to the MOON!” “It landed on a crater!” “Sorry!”',
  '“ACHOO!” “The ice cream van is rolling down the street!” “And it’s still jingling!” “ACHOO!” “Now every cloud in the sky is gone!” “Sorry, sky!” “Stop saying sorry and stop sneezing!” “I can’t stop!”',
  '“Lumi, hold on to the lamppost!” “I am holding on!” “Everybody in Star City is holding on!” “What’s that spinning past?” “Hats, umbrellas, newspapers…” “And one very surprised pigeon!” “Hi, pigeon!”',
  'Nova studies the flower through her magnifying glass. “Just as I thought. That’s a comet flower. They only bloom once every hundred years, and one sniff of their glittery pollen gives you a super sneeze.” “A hundred years? Lucky me.” “I always know,” Nova adds. “It’s a gift.”',
  '“Lumi, look at the fair!” “A big striped balloon broke loose!” “And Dream is inside it!” “She’s waving her paws!” “It’s drifting toward the spiky mountains!” “Oh no, oh no!”',
  '“There isn’t any wind at all to blow it back.” “Lumi… I have an idea.” “Is it a good idea?” “My super sneeze can blow it back! I just have to aim really, really carefully.” “And not too hard!” “Not too hard.”',
  '“Point a tiny bit to the left,” says Nova. Storm holds {name} steady with her strong paws. “Ready, Lumi?” “Ready!” “Now?” “Not yet…” “Now?” “Not yet… NOW!” Lumi tickles {name}’s nose with a fluffy tail. Storm, who has never waited for anything in her whole life, whispers, “Can I sniff it after?” “NO!”',
  '“Ah… ah… ah… ACHOO!” “Look, Lumi! It’s like a big, warm, gentle wind!” “The balloon is turning around!” “Softly, softly…” “It’s floating back like a feather!” “You did it, {name}!”',
  'Dream hops out of the basket, safe and sound. “Thank you, Super Sneezer!” “You’re very welcome!” Then the ice cream man drives his van back up the hill, still jingling. “Free cones for everyone!” “Yay!”',
  '“Atchoo.” “That was a teeny one.” “Was that the last one, {name}?” “I think so. The super pollen is all gone.” “Phew.” “Star City is calm and quiet again.” “Except the pigeon.” “Yes. He’s still a bit dizzy.”',
  '“For you, {name}: a shiny medal that says SUPER SNEEZER!” “And a tissue, just in case.” “And another tissue.” “Thank you, everyone!” “Um, Lumi? Storm is sniffing the comet flower.” “Ah… ah…” “Uh-oh! Everybody, HOLD ON TIGHT!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Lumi, look over there! That flower glows like a tiny comet that fell right out of the sky.” “Ooh, it’s so sparkly! Go on, sniff it, {name}. What does it smell like?” “Sniff, sniff. Warm cinnamon toast!” “Yum!” The flower twinkles at them.',
  '“Lumi… my nose… it tickles.” “Uh-oh.” “It really, really tickles.” “Uh-oh, uh-oh.” “Ah… ah… ACHOO!” “Lumi, where did your hat go?” “All the way up to the MOON!” “It landed on a crater!” “Sorry!” “Right in the middle of a crater!”',
  '“ACHOO!” “The ice cream van is rolling down the street!” “And it’s still jingling!” “ACHOO!” “Now every cloud in the sky is gone!” “Sorry, sky!” “Stop saying sorry and stop sneezing!” “I can’t stop!”',
  '“Lumi, hold on to the lamppost!” “I am holding on!” “Everybody in Star City is holding on!” “What’s that spinning past?” “Hats, umbrellas, newspapers…” “And one very surprised pigeon!” “Hi, pigeon!” “Bye, umbrella!”',
  'Nova studies the flower through her magnifying glass. “Just as I thought. That’s a comet flower. They only bloom once every hundred years, and one sniff of their glittery pollen gives you a super sneeze.” “A hundred years? Lucky me.” “Then I’d better not sniff it again.” “I always know,” Nova adds. “It’s a gift.”',
  '“Lumi, look at the fair!” “A big striped balloon broke loose!” “And Dream is inside it!” “She’s waving her paws!” “It’s drifting toward the spiky mountains!” “Oh no, oh no!” “We have to help her!”',
  '“There isn’t any wind at all to blow it back.” “Lumi… I have an idea.” “Is it a good idea?” “My super sneeze can blow it back! I just have to aim really, really carefully.” “And not too hard!” “Not too hard.”',
  '“Point a tiny bit to the left,” says Nova. Storm holds {name} steady with her strong paws. “Ready, Lumi?” “Ready!” “Now?” “Not yet…” “Now?” “Not yet… NOW!” Lumi tickles {name}’s nose with a fluffy tail. Lumi giggles. “Sorry, it’s ticklish!” Storm, who has never waited for anything in her whole life, whispers, “Can I sniff it after?” “NO!”',
  '“Ah… ah… ah… ACHOO!” “Look, Lumi! It’s like a big, warm, gentle wind!” “The balloon is turning around!” “Softly, softly…” “It’s floating back like a feather!” “You did it, {name}!” Dream waves from the basket.',
  'Dream hops out of the basket, safe and sound. “Thank you, Super Sneezer!” “You’re very welcome!” Then the ice cream man drives his van back up the hill, still jingling. “Free cones for everyone!” “Yay!” “Chocolate for me, please!”',
  '“Atchoo.” “That was a teeny one.” “Was that the last one, {name}?” “I think so. The super pollen is all gone.” “Phew.” “Star City is calm and quiet again.” “Except the pigeon.” “Yes. He’s still a bit dizzy.”',
  '“For you, {name}: a shiny medal that says SUPER SNEEZER!” “And a tissue, just in case.” “And another tissue.” “Thank you, everyone!” “Um, Lumi? Storm is sniffing the comet flower.” “Ah… ah…” “Uh-oh! Everybody, HOLD ON TIGHT!” “Here we go again!”',
];

export default {
  id: 'super-sneeze',
  title: 'The Super Sneeze',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'One sniff of a comet flower gives {name} a sneeze so super it blows hats to the moon, and then it turns out to be exactly what Star City needs.',
  lesson:
    'Even a strange, messy power can help others when you use it carefully and with your friends.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: a sunny Star City park and fair under a pale purple sky, a sparkly comet flower, huge swirly sneeze-wind lines, whirling hats and leaves and a dizzy pigeon, a rolling ice cream van, a striped balloon drifting toward soft spiky mountains, silly and joyful, never scary. Lumi is a small orange fox with a softly glowing tail; Dream a white bunny with long ears; Nova a fluffy grey cat with a magnifying glass; Storm a calm silver wolf. The child wears a little cape.',
  scenes: [
    'The child and Lumi in a sunny park, sniffing a sparkly flower that glows like a tiny comet.',
    'A giant sneeze blowing Lumi’s hat up to the moon.',
    'The ice cream van rolling down the street; clouds blown out of the sky.',
    'People clinging to lampposts; hats, leaves and a surprised pigeon whirling.',
    'Nova studying the flower through a magnifying glass.',
    'A striped balloon drifting toward the spiky mountains with Dream waving inside.',
    'The child with an idea, pointing at the balloon.',
    'Nova pointing the direction, Storm holding the child steady, Lumi tickling the child’s nose.',
    'A huge, gentle sneeze-wind pushing the balloon back across the sky.',
    'Dream hopping out at the fair; everyone cheering; the ice cream van back.',
    'A teeny-tiny sneeze; everything calm.',
    'The child with a SUPER SNEEZER medal and tissues; Storm sniffing the flower; everyone grabbing lampposts.',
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
      ask: 'How should {name} try to stop the next sneeze: hold the nose tight, or say “bless me” very fast?',
      options: [
        {
          icon: '🤏',
          label: 'Hold the nose',
          line: '{name} holds that nose very tight. It doesn’t work one bit.',
        },
        {
          icon: '🗣️',
          label: '“Bless me!”',
          line: '“Blessmeblessmeblessme!” says {name}, very fast. It doesn’t work one bit.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} tell Dream that help is coming: shout “Hold on!”, or wave a big red flag?',
      options: [
        {
          icon: '📣',
          label: 'Shout “Hold on!”',
          line: '“Hold on, Dream!” shouts {name}. “Help is coming!”',
        },
        {
          icon: '🚩',
          label: 'Wave a flag',
          line: '{name} waves a big red flag, and Dream waves back from the basket.',
        },
      ],
    },
  ],
} satisfies StarterStory;
