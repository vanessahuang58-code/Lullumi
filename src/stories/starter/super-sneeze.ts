import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A sparkly flower. Sniff!',
  'ACHOO! Whoosh!',
  'ACHOO! Off goes the van!',
  'Hold on tight!',
  '“Super pollen!” says Nova.',
  'Uh-oh! Dream’s balloon!',
  '{name} has an idea.',
  'Tickle, tickle, Lumi!',
  'Ah… ah… ACHOO!',
  'Dream is safe! Hooray!',
  'Atchoo. All gone.',
  'Luna sniffs… uh-oh!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi find a sparkly flower in the park. Sniff, sniff!',
  'ACHOO! A super sneeze blows Lumi’s hat right up to the moon!',
  'ACHOO! The next sneeze blows the ice cream van down the street!',
  'People hold on to lampposts. Leaves and hats fly everywhere!',
  'Nova says, “That was a comet flower. It has super pollen!”',
  'Then, oh no! Dream’s balloon is floating toward the spiky mountains!',
  '{name} says, “My sneeze can blow it back! I just need to aim.”',
  'Nova points the way. Lumi tickles {name}’s nose with a fluffy tail.',
  'Ah… ah… ACHOO! The balloon whooshes back, safe and sound.',
  'Dream hops out. “Thank you, Super Sneezer!” Everyone cheers.',
  'One last sneeze, a teeny-tiny “atchoo.” The super pollen is gone.',
  'Then Luna sniffs the flower. “Ah… ah…” Uh-oh! Everyone runs!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'One sunny morning, {name} and Lumi the fox find a sparkly flower in the park. It smells like cinnamon. Sniff, sniff!',
  'Then {name}’s nose tickles. ACHOO! The sneeze is so big it blows Lumi’s hat all the way to the moon!',
  'ACHOO! The next one blows the ice cream van down the street. ACHOO! It blows every cloud out of the sky!',
  'All over Star City, people hold on to lampposts, and hats and leaves and newspapers whirl around.',
  'Nova the cat looks at the flower. “That’s a comet flower,” she says. “Its pollen gives you a super sneeze!”',
  'Then Dream the bunny’s balloon breaks loose at the fair, and it drifts toward the spiky mountains, with Dream inside!',
  'There’s no wind to blow it back. But {name} has an idea. “My super sneeze can do it! I just need to aim.”',
  'Nova works out which way to point. Lumi waits for just the right moment, then tickles {name}’s nose with a fluffy tail.',
  'Ah… ah… ACHOO! The sneeze whooshes across the sky and pushes Dream’s balloon gently back to the fair.',
  'Dream hops out, safe and sound. “Thank you, Super Sneezer!” Everyone cheers, and the ice cream van comes back too.',
  'Then {name} does one last, teeny-tiny sneeze. Atchoo. The super pollen is gone, and everything is calm again.',
  'Everyone gives {name} a medal and a tissue. Then Luna sniffs the comet flower. “Ah… ah…” Uh-oh! Everyone hold on!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'One sunny morning, {name} and Lumi the fox are playing in the park when they spot a sparkly flower that glows like a tiny comet. It smells like cinnamon toast. Sniff, sniff!',
  'Then {name}’s nose starts to tickle. Ah… ah… ACHOO! The sneeze is so enormous that it blows Lumi’s hat right off and all the way up to the moon!',
  'ACHOO! The next one blows the ice cream van rolling down the street, jingling all the way. ACHOO! The one after that blows every single cloud right out of the sky.',
  'All over Star City, people grab on to lampposts and trees. Hats, leaves, newspapers and one very surprised pigeon go whirling round and round.',
  'Nova the cat examines the flower through her magnifying glass. “Just as I thought. That’s a comet flower. One sniff of its pollen gives you a super sneeze!”',
  'Just then, at the Star City Fair, a big striped balloon breaks loose from its rope, and it starts drifting toward the spiky mountains, with Dream the bunny inside!',
  'There’s no wind at all to blow it back. Everyone looks worried. But {name} has an idea. “My super sneeze can blow it back! I just need to aim it really carefully.”',
  'So Nova works out exactly which way {name} should point. Luna holds {name} steady. And Lumi waits for just the right moment, then tickles {name}’s nose with a fluffy tail.',
  'Ah… ah… ah… ACHOO! The sneeze whooshes across the sky like a warm, gentle wind, and pushes Dream’s balloon all the way back to the fair.',
  'Dream hops out, safe and sound. “Thank you, Super Sneezer!” The whole fair cheers, and the ice cream man drives his van back, still jingling.',
  'Then {name} does one last, teeny-tiny sneeze. Atchoo. That’s it. The super pollen is all gone, and Star City is calm again.',
  'The mayor gives {name} a shiny medal that says SUPER SNEEZER, and everyone gives {name} a tissue. Then Luna leans over to sniff the comet flower. “Ah… ah…” Uh-oh! Everybody, hold on!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'One sunny morning, {name} and Lumi the fox are playing in the park when they spot a sparkly flower that glows like a tiny comet. It smells like warm cinnamon toast. Sniff, sniff!',
  'Then {name}’s nose starts to tickle. Ah… ah… ACHOO! The sneeze is so enormous that it blows Lumi’s hat right off and all the way up to the moon, where it lands on a crater!',
  'ACHOO! The next one blows the ice cream van rolling down the street, jingling all the way. ACHOO! The one after that blows every single cloud right out of the sky.',
  'All over Star City, people grab on to lampposts and trees. Hats, leaves, newspapers, umbrellas and one very surprised pigeon go whirling round and round.',
  'Nova the cat examines the flower through her magnifying glass. “Just as I thought. That’s a comet flower. One sniff of its glittery pollen gives you a super sneeze!”',
  'Just then, at the Star City Fair, a big striped balloon breaks loose from its rope, and it starts drifting slowly toward the spiky mountains, with Dream the bunny inside!',
  'There’s no wind at all to blow it back. Everyone looks worried. But {name} has an idea. “My super sneeze can blow it back! I just need to aim it really, really carefully.”',
  'So Nova works out exactly which way {name} should point. Luna holds {name} steady with her strong paws. And Lumi waits for just the right moment, then tickles {name}’s nose with a fluffy tail.',
  'Ah… ah… ah… ACHOO! The sneeze whooshes across the sky like a warm, gentle wind, and pushes Dream’s balloon all the way back to the fair, as softly as a feather.',
  'Dream hops out, safe and sound. “Thank you, Super Sneezer!” The whole fair cheers, and the ice cream man drives his van back up the hill, still jingling.',
  'Then {name} does one last, teeny-tiny sneeze. Atchoo. That’s it. The super pollen is all gone, and Star City is calm and quiet again.',
  'The mayor gives {name} a shiny medal that says SUPER SNEEZER, and everyone gives {name} a tissue, just in case. Then Luna leans over to sniff the comet flower. “Ah… ah…” Uh-oh! Everybody, hold on tight!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'One sunny morning, {name} and Lumi the fox are playing in the park when they spot a sparkly flower that glows like a tiny comet fallen from the sky. It smells like warm cinnamon toast. Sniff, sniff!',
  'Then {name}’s nose starts to tickle. Ah… ah… ACHOO! The sneeze is so enormous that it blows Lumi’s hat right off and all the way up to the moon, where it lands neatly on a crater!',
  'ACHOO! The next one blows the ice cream van rolling down the street, jingling all the way. ACHOO! The one after that blows every single cloud right out of the sky, leaving it bare and blue.',
  'All over Star City, people grab on to lampposts and trees. Hats, leaves, newspapers, umbrellas and one very surprised pigeon go whirling round and round like a merry-go-round.',
  'Nova the cat examines the flower through her magnifying glass. “Just as I thought. That’s a comet flower. They only bloom once every hundred years, and one sniff of their glittery pollen gives you a super sneeze!”',
  'Just then, at the Star City Fair, a big striped balloon breaks loose from its rope, and it starts drifting slowly toward the spiky mountains, with Dream the bunny inside, waving her paws!',
  'There’s no wind at all to blow it back. Everyone looks worried. But {name} has an idea. “My super sneeze can blow it back! I just need to aim it really, really carefully, and not too hard.”',
  'So Nova works out exactly which way {name} should point. Luna holds {name} steady with her strong paws. And Lumi waits for just the right moment, then tickles {name}’s nose with a fluffy tail.',
  'Ah… ah… ah… ACHOO! The sneeze whooshes across the sky like a warm, gentle wind, and pushes Dream’s balloon all the way back to the fair, as softly as a feather floating down.',
  'Dream hops out, safe and sound. “Thank you, Super Sneezer!” The whole fair cheers, and the ice cream man drives his van back up the hill, still jingling, and hands out free cones.',
  'Then {name} does one last, teeny-tiny sneeze. Atchoo. That’s it. The super pollen is all gone, and Star City is calm and quiet again, apart from the pigeon, who is still a bit dizzy.',
  'The mayor gives {name} a shiny medal that says SUPER SNEEZER, and everyone gives {name} a tissue, just in case. Then Luna leans over to sniff the comet flower. “Ah… ah…” Uh-oh! Everybody, hold on tight!',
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
    'Bright, bold galaxy comic-book picture art in glowing gouache: a sunny Star City park and fair under a pale purple sky, a sparkly comet flower, huge swirly sneeze-wind lines, whirling hats and leaves and a dizzy pigeon, a rolling ice cream van, a striped balloon drifting toward soft spiky mountains, silly and joyful, never scary. Lumi is a small orange fox with a softly glowing tail; Dream a white bunny with long ears; Nova a fluffy grey cat with a magnifying glass; Luna a small grey wolf pup with a glowing gold star on her head. The child wears a little cape.',
  scenes: [
    'The child and Lumi in a sunny park, sniffing a sparkly flower that glows like a tiny comet.',
    'A giant sneeze blowing Lumi’s hat up to the moon.',
    'The ice cream van rolling down the street; clouds blown out of the sky.',
    'People clinging to lampposts; hats, leaves and a surprised pigeon whirling.',
    'Nova studying the flower through a magnifying glass.',
    'A striped balloon drifting toward the spiky mountains with Dream waving inside.',
    'The child with an idea, pointing at the balloon.',
    'Nova pointing the direction, Luna holding the child steady, Lumi tickling the child’s nose.',
    'A huge, gentle sneeze-wind pushing the balloon back across the sky.',
    'Dream hopping out at the fair; everyone cheering; the ice cream van back.',
    'A teeny-tiny sneeze; everything calm.',
    'The child with a SUPER SNEEZER medal and tissues; Luna sniffing the flower; everyone grabbing lampposts.',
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
