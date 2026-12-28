import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Mine!” “Mine?”',
  'Contest, {name}!',
  'Wobble… FLOP.',
  'BEST ROOSTER!',
  'Swoop! “Best?”',
  'Too quiet.',
  'Lantern, {name}! Go!',
  '“Help!”',
  'Tell the truth.',
  '“I’m not the best.”',
  'Room for two.',
  'Goodnight, roosters.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There are two roosters, Rexley and Pennick, but one best spot to sleep. “It’s mine!” says Rexley. “Um… mine?” says Pennick.',
  '“Let’s have a contest,” says {name}. “You both stand on one leg. The one who doesn’t fall down gets the spot!”',
  'Pennick looks up, and he counts the stars. Wobble, wobble… FLOP! He falls down. So Rexley wins.',
  'Rexley flies up on the roof. “I’m the BEST rooster in the WORLD!” he yells. But everyone’s asleep!',
  'A big eagle hears him. “Did you say BEST? I collect the best things!” Scoop! She takes Rexley away!',
  'Now Pennick gets the best spot. But he can’t sleep. “It’s too big,” he says. “And it’s too quiet.”',
  '“I miss Rexley,” he says. {name} holds up a light. “Then let’s go up to Crag Top!”',
  'There he is! He’s up on the eagle’s shelf, next to the best rock and the best spoon. “Help, Pennick!”',
  '“No, he has to stay,” says the eagle. “He’s the best rooster in the world. He said so!” Uh-oh.',
  '“I’m not the best,” says Rexley. “I’m just loud!” “Oh,” says the eagle. So she flies them all home.',
  '“You can have the best spot, Pennick,” says Rexley. “We can both fit,” says Pennick. He moves over.',
  'So they sleep side by side. “Goodnight, Rexley.” “Goodnight, Pennick.” “Goodnight, {name}.” Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Moonlight on Hennaby Farm. There’s one Top Perch by the round window. “Mine!” says Rexley. “Um… mine?” says Pennick.',
  '“I have medals!” says Rexley. Clink, clink. “I have… a star book,” says Pennick. {name} says, “Contest! Stand on one leg!”',
  '“Easy,” says Rexley. Pennick counts stars. “One, two, three…” Wobble, wobble… FLOP. “Oh.” Rexley wins.',
  'Rexley flaps onto the barn roof. “I’M THE BEST ROOSTER IN THE WORLD!” “Shh!” says Pennick. “Everyone’s asleep!”',
  'A huge shadow. An eagle in purple mittens swoops down from Crag Top. “Did somebody say BEST? I collect best things!” Scoop! “Hey!”',
  'Pennick climbs onto the Top Perch at last. He wiggles. He sighs. “It’s too big. And too quiet.”',
  '“I miss the clinking,” says Pennick. {name} holds up a lantern. “Then let’s go and find him.”',
  'High on Crag Top, Rexley sits on a shelf between the Best Pebble and the Best Teaspoon. “Pennick! Help!”',
  '“He stays,” says Dame Grizelda. “He’s the best rooster in the world. He said so.” Rexley gulps. “Ah.”',
  '“I’m not the best,” says Rexley. “I’m just loud. Pennick is the best friend.” “Oh, bother,” says the eagle, and flies them all home.',
  '“The Top Perch is yours,” says Rexley. Pennick shuffles over. “It fits two. If you take off your medals.”',
  'Clink. The medals go in a pile. “Goodnight, Rexley.” “Goodnight, Pennick.” “Goodnight, {name}.” Shh…',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Moonlight falls on Hennaby Farm. In the henhouse there is one Top Perch, right by the round window where you can see the stars. “Mine!” says Rexley. “Um… mine?” says Pennick.',
  '“I have medals!” says Rexley, puffing his chest. Clink, clink. “I have… a star-counting book,” says Pennick. {name} yawns. “Let’s have a contest. Whoever stands on one leg longest wins!”',
  '“Easy,” says Rexley. Pennick lifts one foot and looks out of the window. “One star, two stars, three stars…” Wobble, wobble… FLOP into the straw. “Oh.” Rexley wins.',
  'Rexley flaps all the way up to the weathervane on the barn roof. “I’M THE BEST ROOSTER IN THE WHOLE WORLD!” “Shh!” says Pennick from below. “Everyone’s trying to sleep!”',
  'A huge shadow slides across the moon. An eagle in purple knitted mittens swoops down. “Did somebody say BEST? I collect the best of everything!” Scoop! “Hey! Put me DOWN!”',
  'Pennick climbs onto the Top Perch at last. He wiggles left. He wiggles right. He sighs. “It’s too big,” he says. “And too quiet. Nobody is boasting at all.”',
  '“I miss the clinking,” Pennick says. “Isn’t that silly?” {name} picks up a lantern. “It isn’t silly. Come on. Let’s go and find him.”',
  'High on Crag Top, in a nest full of shelves, Rexley sits between the Best Pebble, the Best Teaspoon and the Best Button. “Pennick! You came! Help!”',
  '“He stays,” says Dame Grizelda Hookwing, folding her mittens. “He’s the best rooster in the world. He told everybody.” Rexley gulps. “Ah. About that.” {name} whispers, “Tell the truth.”',
  '“I’m not the best,” says Rexley. “I’m just the loudest. Pennick is the best friend.” The eagle sighs. “Not the best? Oh, bother.” And she flies them all home.',
  'Back in the henhouse, Rexley points at the Top Perch. “It’s yours. You won the friend contest.” Pennick shuffles over. “It fits two. If you take off your medals.”',
  'Clink. Clink. The medals go in a little pile. “Goodnight, Rexley.” “Goodnight, Pennick.” “Goodnight, {name}.” The stars twinkle. Pennick counts them, very, very quietly. Shh…',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Moonlight falls on Hennaby Farm. In the henhouse there is only one Top Perch, right by the round window where you can see every star. “Mine!” says Rexley. “Um… mine?” says Pennick.',
  '“I have medals!” says Rexley, puffing out his chest. Clink, clink. “Best Crow. Best Strut.” “I have… a star-counting book,” says Pennick. {name} yawns. “Contest! Whoever stands on one leg longest wins!”',
  '“Easy peasy,” says Rexley. Pennick lifts one foot and gazes out of the window. “One star, two stars, three stars, four…” Wobble, wobble… FLOP into the straw. “Oh.” Rexley wins.',
  'Rexley flaps all the way up to the weathervane on the barn roof. “I’M THE BEST ROOSTER IN THE WHOLE WIDE WORLD!” “Shh!” hisses Pennick from below. “Everyone’s trying to sleep!”',
  'A huge shadow slides across the moon. An enormous eagle in purple knitted mittens swoops down. “Did somebody say BEST? I collect the best of everything!” Scoop! “Hey! Put me DOWN, please!”',
  'Pennick climbs onto the Top Perch at last. He wiggles left. He wiggles right. He sighs a long sigh. “It’s too big,” he says. “And much too quiet. Nobody is boasting at all.”',
  '“I miss the clinking,” Pennick says in a tiny voice. “Isn’t that silly?” {name} picks up the barn lantern. “It isn’t silly at all. Come on. Let’s go and find him.”',
  'High on Crag Top, in a nest full of neat little shelves, Rexley sits between the Best Pebble, the Best Teaspoon and the Best Button. Each one has a label. “Pennick! You came! Help!”',
  '“He stays,” says Dame Grizelda Hookwing, folding her mittens. “He’s the best rooster in the world. He told the whole farm.” Rexley gulps. “Ah. About that.” {name} whispers, “Just tell the truth.”',
  '“I’m not the best,” says Rexley. “I’m just the loudest. Pennick is the best friend in the world.” The eagle sighs. “Not the best? Oh, bother.” And she flies them all gently home.',
  'Back in the henhouse, Rexley points at the Top Perch. “It’s yours. You win the being-a-good-friend contest.” Pennick shuffles over. “It fits two, you know. If you take off your medals.”',
  'Clink. Clink. Clink. The medals go in a little pile. “Goodnight, Rexley.” “Goodnight, Pennick.” “Goodnight, {name}.” The stars twinkle. Pennick counts them, very, very quietly. Shh…',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Moonlight falls softly on Hennaby Farm. In the henhouse there is only one Top Perch, right beside the little round window where you can see every single star. “Mine!” says Rexley Plumetop. “Um… mine?” says Pennick Softscratch.',
  '“I have medals!” says Rexley, puffing out his chest. Clink, clink. “Best Crow. Best Strut. Best Standing Still.” “I have… a star-counting book,” says Pennick. {name} yawns. “Contest! Whoever stands on one leg longest wins!”',
  '“Easy peasy,” says Rexley, not wobbling at all. Pennick lifts one foot and gazes out of the window. “One star, two stars, three stars, four…” Wobble, wobble… FLOP, right into the straw. “Oh.” Rexley wins.',
  'Rexley flaps all the way up to the weathervane on the barn roof, medals jangling. “I’M THE BEST ROOSTER IN THE WHOLE WIDE WORLD!” “Shh!” hisses Pennick from below. “Everyone’s trying to sleep, Rexley!”',
  'A huge shadow slides across the moon. An enormous eagle in purple knitted mittens swoops down. “Did somebody say BEST? How wonderful. I collect the best of everything!” Scoop! “Hey! Put me DOWN, please! Politely!”',
  'Pennick climbs onto the Top Perch at last. He wiggles left. He wiggles right. He fluffs his feathers and sighs a long sigh. “It’s too big,” he says to nobody. “And much too quiet. Nobody is boasting at all.”',
  '“I miss the clinking,” Pennick says in a tiny voice. “Isn’t that silly? He’s so annoying.” {name} picks up the old barn lantern. “It isn’t silly at all. Annoying friends are still friends. Let’s go and find him.”',
  'High on Crag Top, in a nest full of neat little shelves, Rexley sits between the Best Pebble, the Best Teaspoon and the Best Button. Each one has a label in curly writing. “Pennick! You came! Help!”',
  '“He stays,” says Dame Grizelda Hookwing, folding her mittens. “He is the best rooster in the world. He told the whole farm, very loudly.” Rexley gulps. “Ah. Yes. About that.” {name} whispers, “Just tell the truth.”',
  '“I’m not the best,” says Rexley, and his feathers droop. “I’m just the loudest. Pennick is the best friend in the world.” The eagle sighs. “Not the best? Oh, bother.” And she flies them all gently home.',
  'Back in the henhouse, Rexley points at the Top Perch. “It’s yours. You win the being-a-good-friend contest, and that’s the only one that counts.” Pennick shuffles over. “It fits two, you know. If you take off your medals.”',
  'Clink. Clink. Clink. The medals go in a little pile on the straw. “Goodnight, Rexley.” “Goodnight, Pennick.” “Goodnight, {name}.” The stars twinkle in the round window. Pennick counts them, very, very quietly. Shh…',
];

export default {
  id: 'rexley-plumetop-is-the-best-rooster',
  title: 'Rexley Plumetop Is the Best Rooster in the World (Shh)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'grumpy-heart'],
  source: { tale: 'The Fighting Cocks and the Eagle', origin: 'Aesop’s Fables (Townsend no. 72)' },
  blurb:
    'Two roosters, one Top Perch. Rexley wins the standing-on-one-leg contest and shouts about it from the barn roof, which is exactly when an eagle who collects the Best of Everything flies past. A bedtime squabble with a very clinky ending.',
  lesson:
    'Showing off can land you in a pickle. Being a good friend matters more than being the best.',
  artStyle:
    'Soft ink-and-wash bedtime pictures on creamy paper, with loose brown ink lines and gentle washes of indigo, moonlight silver and warm lantern amber, plenty of quiet empty sky so the two roosters’ speech bubbles can breathe. Hennaby Farm is a small red barn with a wonky weathervane, a henhouse with one round window full of stars, and a single polished Top Perch. Rexley Plumetop is a big, puffy chestnut-and-gold rooster with a tall red comb and a row of bottle-cap medals on ribbons across his chest (each with a tiny scratched word: CROW, STRUT, STILL), always mid-swagger. Pennick Softscratch is small, round and speckled grey, with a stubby tail and a little blue star-counting notebook under one wing. Dame Grizelda Hookwing is an enormous brown eagle with a white head, a kindly but very determined face and purple knitted mittens on her talons; her nest on Crag Top is lined with neat shelves of labelled treasures. The child carries an old barn lantern.',
  scenes: [
    'Inside the moonlit henhouse: Rexley and Pennick both pointing at one polished Top Perch under the round star window.',
    'Rexley puffing out his chest full of bottle-cap medals; Pennick holding up a little star notebook; the child yawning, holding up one finger for a contest.',
    'Both roosters on one leg: Rexley perfectly still and smug, Pennick gazing at the stars and toppling into the straw.',
    'Rexley on the barn-roof weathervane, beak wide, medals jangling; Pennick below with wings over his ears, shushing.',
    'A huge eagle in purple knitted mittens swooping across the moon and scooping up a startled Rexley.',
    'Pennick alone on the big Top Perch, looking small, wiggling, with an empty silent henhouse around him.',
    'The child holding up the barn lantern beside a sad Pennick at the henhouse door; a hill called Crag Top in the distance.',
    'The eagle’s nest on Crag Top with labelled shelves: Rexley sitting between the Best Pebble, the Best Teaspoon and the Best Button.',
    'Dame Grizelda folding her mittened talons; Rexley gulping; the child whispering in his ear.',
    'Rexley with drooping feathers, pointing at Pennick; then the eagle gliding home with the roosters and the child on her back under the stars.',
    'Back in the henhouse: Rexley offering the Top Perch; Pennick shuffling over to make room.',
    'Both roosters side by side on the Top Perch, a little pile of medals on the straw below, Pennick quietly counting stars, the child’s lantern glowing low.',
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
      ask: 'Rexley is shouting on the roof. What should {name} do?',
      options: [
        {
          icon: '🤫',
          label: 'Shh, Rexley!',
          line: '“Shh, Rexley!” whispers {name}. But Rexley only shouts louder.',
        },
        {
          icon: '🙉',
          label: 'Cover your ears',
          line: '{name} covers both ears. But Rexley only shouts louder.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} and Pennick get up to Crag Top?',
      options: [
        {
          icon: '🌾',
          label: 'Climb the hay bales',
          line: '{name} and Pennick climb a wobbly tower of hay bales, all the way up to Crag Top.',
        },
        {
          icon: '✨',
          label: 'Follow the fireflies',
          line: 'A trail of fireflies lights the path, and {name} and Pennick climb all the way up to Crag Top.',
        },
      ],
    },
  ],
} satisfies StarterStory;
