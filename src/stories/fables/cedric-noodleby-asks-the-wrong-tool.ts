import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rain! Shed time, {name}!',
  '“BONK!” “Excusssse me!”',
  'A snake! Rumble, rumble.',
  'BONK! Knot!',
  'Shiny file. Ooh.',
  '“I never give.”',
  '“Mine.”',
  'Scrape, scrape. Rumble!',
  'Look, {name}! Walnuts!',
  'Loud. But kind!',
  'BONK! A snack!',
  'Crunch. Yum!',
  '“I could… give?”',
  'Sharp pencil! Draw!',
  'Ask a giver, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s raining. {name} and Grandma are in the shed with all the tools. They make the tools talk. It’s a funny game!',
  '{name} is the hammer. “BONK!” says {name}. Then they hear a new voice. “Excussse me!” Who said that?',
  'It’s a long green snake! He comes in through the cat’s little door. “I’m Cedric,” he says. “I’m ssso hungry!”',
  'BONK! The big hammer hits something, all by itself! The tools are real! Cedric is so scared that he ties himself in a knot.',
  '“That hammer is too loud and ssscary,” says Cedric. “But look at that shiny file. He’s quiet. He looks nice. I’ll ask him for food.”',
  'A file is a tool that scrapes things. “Do you have a snack?” asks Cedric. “No,” says the file. “I take things. I never give.”',
  '“That was nice,” says the file. “But still no!” Then he takes the last pea that Cedric has! “It’s mine now,” he says.',
  'Scrape, scrape! The file takes a button. He takes a bit of a pencil. He keeps it all. And poor Cedric is still hungry.',
  '{name} looks at the hammer. There are nut shells all around him. And there are three little mice asleep, with big full tummies!',
  '“That’s Big Bonk,” says Grandma. “He’s loud, but he’s kind. He opens nuts for the mice every day!”',
  'Now Cedric isn’t so scared. “Do you have a snack for me?” he asks. “YES!” says Bonk. BONK! He opens up a nut.',
  'Crunch, crunch! Cedric is so happy. “I’m sorry I’m so loud,” says Bonk. “It’s the only way I can talk!”',
  'The file sits all alone with his things. He looks sad. “Could I give something too?” he asks.',
  'He thinks hard. Scrape, scrape! He makes a pencil nice and sharp. Now {name} can draw a picture of everyone!',
  '“The loud one was kind, and the quiet one wasn’t,” says {name}. “You can’t tell just by looking!” Grandma smiles. “Let’s have cocoa!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s raining on Puddlecup Lane. In Grandma Garnetta’s bike shed, {name} and Grandma play Talking Tools. “I’m Wrench!” Grandma squeaks.',
  '{name} does the hammer voice. “BONK!” Grandma laughs. Then a real voice hisses from the cat flap: “Excusssse me…”',
  'In slides a long green snake with a stripy tummy. “Cedric Noodleby. I’m ssso hungry!” His tummy rumbles so hard the screws rattle.',
  '“Well,” says Grandma, “pretend just got real.” BONK! The old hammer cracks something on the bench. Cedric ties himself in a knot.',
  '“That hammer is too ssscary,” Cedric whispers. “But that shiny file on the shelf looks quiet and kind. I’ll ask him.”',
  '“Mister Rasperley, could you ssspare a snack?” The file whispers, “I take. I keep. I never give.” “Is that rude?” asks {name}.',
  'The file says, “Lovely. Still no.” Then he scrapes Cedric’s last saved pea onto his heap. “Mine.” “Files only take,” says Grandma.',
  'Cedric asks again and again. Scrape, scrape. The heap grows: the pea, a button, a pencil tip. Cedric’s tummy rumbles a tune.',
  'Then {name} spots something by the hammer: walnut shells! And three little shed mice with round, full tummies, snoozing. “Grandma, look!”',
  '“Ah,” says Grandma. “Big Bonk is loud, but he cracks walnuts for the mice every day.” “So loud isn’t mean?” “Nope. Watch what they do.”',
  'Cedric unknots. “Excuse me, Mister Bonk. Do you have a ssspare snack?” “CERTAINLY!” booms Bonk. BONK! A walnut cracks open.',
  'Crunch! Cedric’s tummy stops rumbling, and the screws stop rattling. “Sorry I’m loud,” says Bonk. “I only have one volume.”',
  'Up on the shelf, the file sits alone with his heap. “Nobody asks me for anything I’d give,” he sniffs. “What could you give?” asks {name}.',
  'The file thinks very hard. “I could… sharpen that pencil?” Scrape, scrape! Now {name} can draw everyone. The file keeps one shaving. Just one.',
  '“Don’t ask a taker for a snack,” says {name}, “and don’t judge a hammer by its BONK.” Grandma laughs. “Cocoa time!” BONK, agrees Bonk.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s raining on Puddlecup Lane, so no bike rides today. In Grandma Garnetta’s bike shed, {name} and Grandma play Talking Tools. Grandma holds up a wrench. “I’m Wrench, and I’m VERY tight,” she squeaks.',
  '{name} picks up the big old hammer and does a deep voice. “BONK! I’m Big Bonk!” Grandma snorts with laughter. Then a real voice hisses from the cat flap: “Excusssse me…”',
  'In slides a long green snake with a stripy yellow tummy. “Cedric Noodleby,” he says. “I’m ssso hungry!” His tummy rumbles so hard that all the jars of screws rattle on the shelf.',
  '“Well,” says Grandma, not even surprised, “pretend just got real.” BONK! Big Bonk, the dented old hammer, really does crack something on the bench. Cedric jumps and ties himself in a knot.',
  '“That hammer is far too ssscary,” Cedric whispers, untangling. He points his tail at a long, shiny file on the top shelf. “But that one looks quiet and kind. I’ll ask him.”',
  '“Mister Rasperley, could you ssspare a little snack?” The file answers in a smooth, polite whisper. “I take. I keep. I never give.” “Grandma, is that rude?” asks {name}.',
  'The file smiles. “Lovely. Still no.” Then he scrapes Cedric’s last saved pea right onto his heap. “Mine.” Grandma shakes her head. “That’s files for you, love. They only ever take.”',
  'But Cedric keeps asking. Scrape, scrape. The file’s heap grows: the pea, a button, a curl of metal, the tip of Grandma’s pencil. And Cedric’s tummy rumbles a whole tune.',
  'Then {name} spots something under Big Bonk’s bench: walnut shells! And three little shed mice with round, full tummies, snoozing in a flowerpot. “Grandma, look!”',
  '“Ah,” says Grandma. “Big Bonk is loud, but he cracks walnuts for those mice every morning.” “So loud doesn’t mean mean?” “Nope. And shiny doesn’t mean kind. Watch what they do.”',
  'Cedric slowly unknots. “Excuse me, Mister Bonk. Do you have a ssspare snack?” “A SNACK? CERTAINLY!” booms Bonk. BONK! Cedric knots up again, but there on the bench is a walnut, cracked open.',
  'Crunch, crunch! Cedric’s tummy stops rumbling, and the jars of screws stop rattling. “Sorry I’m so loud,” booms Bonk. “I only have one volume.” Cedric laughs so hard he ties a bow.',
  'Up on the shelf, the file sits alone with his heap of bits. “Nobody ever asks me for anything I’d actually give,” he sniffs. “Well, what could you give?” asks {name}.',
  'The file thinks very hard. “I could… sharpen that pencil?” Scrape, scrape! The pencil is pointy again, and {name} draws everyone, even Mister Rasperley. The file keeps one shaving. Just one.',
  '“So don’t ask a taker for a snack,” says {name}, “and don’t judge a hammer by its BONK.” Grandma laughs. “Same time next rainy day? Now, cocoa!” BONK, agrees Big Bonk.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s raining on Puddlecup Lane, so there are no bike rides today. In Grandma Garnetta’s cluttered bike shed, {name} and Grandma play Talking Tools. Grandma holds up a wrench. “I’m Wrench, and I’m VERY tight,” she squeaks.',
  '{name} picks up the big old hammer and does a deep, booming voice. “BONK! I’m Big Bonk!” Grandma snorts so hard her tea goes up her nose. Then a real voice hisses from the cat flap: “Excusssse me…”',
  'In slides a long green snake with a stripy yellow tummy and a polite little bow. “Cedric Noodleby,” he says. “I’m ssso hungry!” His tummy rumbles so hard that all the jars of screws rattle on the shelf.',
  '“Well,” says Grandma, not one bit surprised, “pretend just got real.” BONK! Big Bonk, the dented old hammer, really does crack something on the bench. Cedric jumps and ties himself in a tight knot.',
  '“That hammer is far too ssscary,” Cedric whispers, untangling himself. He points his tail at a long, shiny file lying on the top shelf. “But that one looks quiet and kind. I’ll ask him.”',
  '“Mister Rasperley, could you ssspare a little snack?” The file answers in a smooth, polite whisper. “I take. I keep. I never give.” {name} tugs Grandma’s sleeve. “Grandma, is that rude?”',
  'The file smiles. “Lovely. Still no.” Then he scrapes Cedric’s last saved pea right onto his heap. “Mine.” Grandma shakes her head. “That’s files for you, love. They scrape a bit off everything. They only ever take.”',
  'But Cedric keeps asking, nicer and nicer. Scrape, scrape. The file’s heap grows: the pea, a button, a curl of metal, the tip of Grandma’s pencil. And Cedric’s tummy rumbles a whole tune, with a chorus.',
  'Then {name} spots something under Big Bonk’s bench: a little pile of walnut shells! And three small shed mice with round, full tummies, snoozing in a cracked flowerpot. “Grandma, look!”',
  '“Ah,” says Grandma. “Big Bonk is loud, but he cracks walnuts for those mice every single morning.” “So loud doesn’t mean mean?” “Nope. And shiny doesn’t mean kind. Watch what someone does.”',
  'Cedric slowly unknots. “Excuse me, Mister Bonk. Do you have a ssspare snack?” “A SNACK? CERTAINLY!” booms Bonk. BONK! Cedric knots up again, but there on the bench is a walnut, cracked neatly open.',
  'Crunch, crunch! Cedric’s tummy stops rumbling, and the jars of screws finally stop rattling. “Sorry I’m so loud,” booms Bonk. “I only have one volume.” Cedric laughs so hard he ties himself in a bow.',
  'Up on the shelf, the file sits all alone with his heap of bits. “Nobody ever asks me for anything I’d actually give,” he sniffs. “Well, what could you give?” asks {name}.',
  'The file thinks very, very hard. “I could… sharpen that pencil?” Scrape, scrape! The pencil is pointy again, and {name} draws everyone, even Mister Rasperley, looking proud. The file keeps one shaving. Just one.',
  '“So don’t ask a taker for a snack,” says {name}, “and don’t judge a hammer by its BONK.” Grandma laughs. “Same time next rainy day? Now, cocoa!” BONK, agrees Big Bonk, as quietly as he can.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s raining cats, dogs and buckets on Puddlecup Lane, so there are no bike rides today. In Grandma Garnetta’s cluttered bike shed, {name} and Grandma play Talking Tools. Grandma holds up a wrench. “I’m Wrench, and I’m VERY tight,” she squeaks.',
  '{name} picks up the big old hammer and does a deep, booming voice. “BONK! I’m Big Bonk, and I’m in charge!” Grandma snorts so hard her tea goes up her nose. Then a real voice hisses from the cat flap: “Excusssse me…”',
  'In slides a long green snake with a stripy yellow tummy and very good manners. “Cedric Noodleby,” he says, with a polite little bow. “I’m ssso hungry!” His tummy rumbles so hard that all the jars of screws rattle on the shelf.',
  '“Well,” says Grandma, not one bit surprised, “pretend just got real.” BONK! Big Bonk, the dented old hammer with a chipped handle, really does crack something on the bench. Cedric jumps and ties himself in a tight knot.',
  '“That hammer is far too ssscary and noisy,” Cedric whispers, untangling himself. He points his tail at a long, shiny file lying on the top shelf. “But that one looks so quiet and kind and polished. I’ll ask him.”',
  '“Mister Rasperley, could you possibly ssspare a little snack?” The file answers in a smooth, silky whisper. “I take. I keep. I never give.” {name} tugs Grandma’s sleeve and whispers, “Grandma, is that rude?”',
  'The file smiles a thin smile. “Lovely. Still no.” Then he scrapes Cedric’s last saved pea right onto his heap. “Mine.” Grandma shakes her head. “That’s files for you, love. They scrape a little bit off everything. They only ever take.”',
  'But Cedric keeps asking, nicer and nicer. Scrape, scrape. The file’s heap grows taller: the pea, a button, a curl of metal, the tip of Grandma’s pencil. And Cedric’s empty tummy rumbles a whole tune, with a chorus and a drum solo.',
  'Then {name} spots something under Big Bonk’s bench: a little pile of walnut shells! And three small shed mice with round, full tummies, snoozing in a cracked flowerpot with their paws in the air. “Grandma, look!”',
  '“Ah,” says Grandma, smiling. “Big Bonk is loud, but he cracks walnuts for those mice every single morning.” “So loud doesn’t mean mean?” “Nope. And shiny doesn’t mean kind. Don’t watch how someone looks. Watch what someone does.”',
  'Cedric slowly unknots himself. “Excuse me, Mister Bonk. Do you have a ssspare snack?” “A SNACK? CERTAINLY!” booms Bonk. BONK! Cedric knots up all over again, but there on the bench is a fat walnut, cracked neatly open.',
  'Crunch, crunch! Cedric’s tummy stops rumbling, and the jars of screws finally stop rattling. “Sorry I’m so loud,” booms Bonk. “I only have one volume, you see.” Cedric laughs so hard that he ties himself into a neat bow.',
  'Up on the shelf, the file sits all alone with his heap of bits and bobs. “Nobody ever asks me for anything I’d actually give,” he sniffs, sounding a bit lonely. “Well, what could you give?” asks {name}.',
  'The file thinks very, very hard, which takes a while. “I could… sharpen that pencil?” Scrape, scrape! The pencil is pointy again, and {name} draws everyone, even Mister Rasperley, looking proud. The file keeps one shaving. Just one.',
  '“So don’t ask a taker for a snack,” says {name}, “and don’t judge a hammer by its BONK.” Grandma laughs and hangs up her apron. “Same time next rainy day? Now, cocoa!” BONK, agrees Big Bonk, as quietly as he possibly can.',
];

export default {
  id: 'cedric-noodleby-asks-the-wrong-tool',
  title: 'Cedric Noodleby Asks the Wrong Tool',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'objects-with-feelings', 'grumpy-heart'],
  source: { tale: 'The Viper and the File', origin: "Aesop's Fables (Townsend no. 296)" },
  blurb:
    '{name} and Grandma Garnetta are playing Talking Tools on a rainy day when a very hungry, very polite snake slides in. He is far too scared of the loud hammer, so he asks the shiny, quiet file for a snack instead. The file has a heap. The file says “Mine.”',
  lesson:
    'Don’t ask someone who only takes to give, and look at what friends do, not how loud or shiny they are.',
  artStyle:
    'Chunky, cosy risograph-style prints in three overlapping inks (tomato red, teal and mustard) with visible grain and slightly off-register edges, so the shed feels warm and handmade. A rainy day outside the window: grey streaks and puddles on Puddlecup Lane. Grandma Garnetta’s bike shed is crammed with wheels hanging from hooks, a workbench, an old radio, a cracked flowerpot, a striped deckchair, a cat flap and shelves of rattling screw jars. Grandma Garnetta is a tall, round-cheeked grandmother with a silver plait, a grease smudge on her nose, a red-and-white spotted headscarf and a canvas apron with bulging pockets. Cedric Noodleby is a long, slim green grass snake with a stripy yellow tummy and big, worried, eyelash-y eyes; when startled he ties himself into knots, and when he laughs, into a bow. Big Bonk is a big, battered claw hammer with a dented face, a chipped wooden handle, bushy eyebrows painted on and a huge booming mouth; every BONK is drawn as a big jagged word. Mister Rasperley is a long, shiny steel file with a thin, polite smile and half-closed eyes, sitting on the top shelf beside his growing heap of taken things (a pea, a button, metal curls, a pencil tip). The three shed mice are tiny and brown with round full tummies. Funny, warm and busy, with lots to spot.',
  scenes: [
    'Rain streaming down the shed window; inside, the child and Grandma Garnetta playing with tools, Grandma holding a wrench up and doing a squeaky voice.',
    'The child holding the big dented hammer and booming; Grandma snorting tea; a green snake’s head poking through the cat flap.',
    'Cedric the long green snake sliding in with a polite bow; screw jars rattling on the shelf from his rumbling tummy.',
    'Big Bonk BONKing on the bench with a huge jagged word; Cedric leaping and tying himself into a knot; Grandma unbothered.',
    'Cedric pointing his tail up at the shiny file on the top shelf; the file glinting, smiling a thin polite smile.',
    'The file beside his small heap, whispering; the child tugging Grandma’s sleeve with a doubtful face.',
    'The file scraping Cedric’s last pea onto his heap; Cedric’s face falling; Grandma shaking her head.',
    'The file’s heap now taller: pea, button, metal curls, pencil tip; Cedric’s tummy drawn with little musical notes coming out.',
    'Under Big Bonk’s bench: walnut shells and three round-tummied mice asleep in a cracked flowerpot, paws in the air; the child pointing.',
    'Grandma kneeling by the child, explaining; in the background Big Bonk gently cracking a walnut for a mouse.',
    'Cedric, half-knotted with fright, facing Big Bonk; a BONK, and a walnut cracked neatly open on the bench.',
    'Cedric munching happily, tied in a laughing bow; Big Bonk grinning; screw jars finally still.',
    'Mister Rasperley alone on the top shelf with his heap, looking a little lonely; the child looking up at him.',
    'The file sharpening a pencil, curls of shaving flying; the child drawing everyone on a big sheet of paper; the file tucking one shaving aside.',
    'Grandma hanging up her apron, the child at the door with the drawing; Cedric curled on the deckchair; Big Bonk trying to BONK quietly (a very small jagged word).',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Cedric wants to ask the file again. What should {name} suggest: say please very, very nicely, or sing a hungry song?',
      options: [
        {
          icon: '🙏',
          label: 'Say please nicely',
          line: 'Cedric says, “Pretty please, with sprinkles on top?”',
        },
        {
          icon: '🎵',
          label: 'Sing a hungry song',
          line: 'Cedric sings, “Rumble, rumble, tum-tum-tee, is there a snack for hungry me?”',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Cedric is shaking. How should {name} help Cedric meet Big Bonk: hold the tip of Cedric’s tail, or count to three together?',
      options: [
        {
          icon: '🤝',
          label: 'Hold his tail tip',
          line: '{name} holds the very tip of Cedric’s tail, nice and steady.',
        },
        {
          icon: '3️⃣',
          label: 'Count to three',
          line: '{name} and Cedric count together: one, two, three!',
        },
      ],
    },
  ],
} satisfies StarterStory;
