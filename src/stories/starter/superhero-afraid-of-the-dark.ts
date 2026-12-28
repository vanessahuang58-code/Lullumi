import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rocket Rex can fly!',
  'But Rex is scared of the dark.',
  'Uh-oh. The Moon Lamp is out.',
  'It’s so dark! Hold hands.',
  '“Fly up, Rex!” Gulp.',
  '“We’ll come too,” says {name}.',
  'Up, up, holding hands.',
  'What’s that? Just a cloud!',
  'Breathe in. Breathe out.',
  'Flutter! Just Moonmoths!',
  'They light the way.',
  'The moon! Soft and dusty.',
  'Push! Click! Light!',
  '“The dark has friends!”',
  'Flashlight off! One, two, three.',
  'One night-light. Goodnight!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Rocket Rex is a little green dinosaur. He is a superhero! He is very strong, and he can fly super fast.',
  'But Rex has a secret. He is scared of the dark. At night, he sleeps with three night-lights on.',
  'There is a big lamp on the moon. It lights up the whole city at night. But one night, the lamp goes out! Now it is all dark!',
  'Nobody can see where they are going. “Hold hands, everyone!” says a grandma. That helps.',
  'The Mayor calls Rex. “Rocket Rex, please fly up to the moon and turn the lamp back on!” Gulp! It is very dark up there.',
  '{name} and Lumi find Rex under his blanket. “I’m scared,” he says. “It’s okay to be scared,” says {name}. “We’ll come with you.”',
  'They hold hands and fly up, up, up into the dark. Rex is so scared that his knees shake.',
  'There’s something big in the dark! “A monster!” says Rex. They fly closer. It’s just a cloud!',
  '“Here’s what I do when I’m scared,” says {name}. “I breathe slowly. Then I name three things I can see.” Rex tries it. “I see stars. I see the moon. I see Lumi’s tail!” He feels a little better.',
  'Flutter, flutter! Something flies by. Rex jumps! But it’s just the Moonmoths. They are little moths, and they are his friends.',
  'The Moonmoths glow like tiny lamps. They fly in front to show the way to the moon.',
  'They land on the moon. It’s soft and dusty. Rex lets go of {name}’s hand and takes a step, all by himself!',
  'They find the big lamp. The switch is very hard to push. So they all push it together. Click! The light comes on! Now the city is bright again.',
  'Rex looks at the dark sky. He sees stars and Moonmoths and friends. “The dark isn’t scary,” he says. “It’s full of friends!”',
  'On the way home, Rex turns off his flashlight. Click! He counts, “One, two, three!” He did it! He was brave in the dark.',
  'At home, Rex turns off two of his night-lights. He keeps one on, and that’s okay. Goodnight, Rex!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Rocket Rex is a little green dinosaur superhero. He can fly faster than a rocket and lift a bus with his tiny arms!',
  'But Rex has a secret. He is scared of the dark. Every night he sleeps with three night-lights and a flashlight.',
  'One night, the big Moon Lamp that lights up Star City flickers, fizzles and goes out. Everything is dark!',
  'Nobody can see a thing. The baker says hello to a coat, because he thinks it’s a person! “Hold hands, everyone,” says a grandma. That helps.',
  'The Mayor calls on the hero phone. “Rocket Rex! Please fly up to the moon and switch the lamp back on!” Rex gulps. It’s very dark up there.',
  '{name} and Lumi the fox find Rex hiding under his blanket. “I’m scared,” he whispers. “That’s okay,” says {name}. “We’ll come with you.”',
  'So up they fly together, holding hands, into the big dark sky. Rex’s knees knock, knock, knock.',
  'There’s a big, dark shape up ahead. “A monster!” squeaks Rex. They fly closer. No, it’s only a cloud! It looks like a slipper.',
  '{name} shows him a brave trick. “Breathe in slowly, and out slowly. Now name three things you can see.” Stars. The moon. Lumi’s glowing tail. Rex feels a little better.',
  'Then, flutter, flutter! Something swoops past. Rex jumps! But it’s only a family of friendly Moonmoths, glowing softly.',
  'The Moonmoths fly ahead in a long glowing line, like little lanterns, showing the way to the moon.',
  'They land on the moon. Poof! It’s soft and dusty. Rex takes one step. Then he takes another, all by himself.',
  'At the Moon Lamp, the big switch is stiff. Rex, {name} and Lumi push together. Click! Light pours down over Star City.',
  'Rex looks down at the night sky. He sees stars and Moonmoths. “The dark isn’t empty at all,” he says. “It’s full of friends.”',
  'On the way home, Rex takes out his flashlight. “I want to try something,” he says. Click. Off. “One, two, three,” they count. Click. On. “I did it!”',
  'Back home, Rex switches off two of his night-lights. He keeps one on, and that’s okay. Goodnight, brave Rex.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Rocket Rex is a little green dinosaur superhero with a lightning-bolt cape. He can fly faster than a rocket, and he can lift a whole bus with his tiny arms!',
  'But Rex has a secret that nobody knows. He is scared of the dark. Every night he sleeps with three night-lights, a flashlight and his door open a crack.',
  'One night, right at bedtime, the big Moon Lamp that lights up Star City flickers, fizzles and goes out. Every street goes dark, every window goes dark, everything goes dark!',
  'Nobody can see a thing. The baker says hello to a coat. A cat sits down on another cat. “Hold hands, everyone,” says a grandma. That helps.',
  'The hero phone rings. It’s the Mayor. “Rocket Rex! Please fly up to the moon and switch the Moon Lamp back on!” Rex looks out at the darkness and gulps a very big gulp.',
  '{name} and Lumi the fox find Rex hiding under his blanket, shaking. “I’m scared of the dark,” he whispers. “That’s okay,” says {name} kindly. “Lots of people are. We’ll come with you.”',
  'So up they fly together, holding hands, into the big, dark sky. Rex’s knees knock, knock, knock, and his tail curls up tight.',
  'There’s a big, dark shape up ahead. “A monster!” squeaks Rex. Lumi holds up a glowing tail. It’s a cloud. It looks like a slipper.',
  '{name} shows him a brave trick. “Breathe in slowly, and out slowly. Now name three things you can see.” Rex looks. “Stars. The moon. Lumi’s glowing tail.” He feels a little better.',
  'Then, flutter, flutter! Something swoops past in the dark. Rex jumps! But when he looks, it’s only a family of Moonmoths, soft and fuzzy and glowing gently, like tiny lamps.',
  'The Moonmoths fly ahead in a long, glowing line, like a string of lanterns, showing them the way all the way up to the moon.',
  'They land on the moon. Poof! It’s soft and dusty. It’s also very, very quiet. Rex takes one step. Then he takes another, all by himself.',
  'At the Moon Lamp, the big switch is stiff and old. Rex pushes, {name} pushes, Lumi pushes, and even the Moonmoths push. Click! Soft silver light pours down over Star City.',
  'Rex looks back down at the night sky, at the twinkling stars and the glowing Moonmoths. “The dark isn’t empty at all,” he says. “It’s full of friends.”',
  'On the way home, Rex takes out his flashlight. “I want to try something,” he says. “Will you count with me?” Click. Off. “One, two, three,” they count. Click. On. “I did it!”',
  'Back home in bed, Rex switches off two of his night-lights. He keeps one on, and that’s perfectly okay. Being brave doesn’t mean never being scared. Goodnight, Rocket Rex.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Rocket Rex is a little green dinosaur superhero with a lightning-bolt cape. He can fly faster than a rocket, and he can lift a whole bus with his tiny arms, which surprises everybody!',
  'But Rex has a secret that nobody knows. He is scared of the dark. Every night he sleeps with three night-lights, a flashlight under his pillow and his door open a crack.',
  'One night, right at bedtime, the big Moon Lamp that lights up Star City flickers, fizzles and goes out. Every street goes dark, every window goes dark, everything goes dark!',
  'Nobody can see a thing. The baker shakes hands with a coat stand. A cat sits down on another cat. All down the street, people reach out until they find a hand to hold. But where’s Rocket Rex?',
  'The hero phone rings. It’s the Mayor. “Rocket Rex! Please fly up to the moon and switch the Moon Lamp back on!” Rex looks out of the window at the darkness and gulps a very big gulp.',
  '{name} and Lumi the fox find Rex hiding under his blanket, shaking like a leaf. “I’m scared of the dark,” he whispers. “That’s okay,” says {name} kindly. “Lots of people are. We’ll come with you.”',
  'So up they fly together, holding hands, into the big, dark, quiet sky. Rex’s knees knock, knock, knock, and his tail curls up tight like a spring.',
  'Then Rex stops. “There’s something there,” he squeaks. “It’s big. It’s got a LUMP.” “Let’s look at it together,” says {name}. Lumi shines a glowing tail. It’s a cloud, shaped like a slipper.',
  '{name} shows him a brave trick. “Breathe in slowly, and out slowly. Now name three things you can see.” Rex looks around. “Stars. The moon. Lumi’s glowing tail.” He feels a little bit better.',
  'Then, flutter, flutter! Something swoops past in the dark. Rex jumps! But when he looks, it’s only a family of Moonmoths, soft and fuzzy and glowing gently, like tiny flying lamps.',
  'The Moonmoths fly ahead in a long, glowing line, like a string of party lanterns, showing them the way all the way up to the moon.',
  'Poof. They land on the moon, and their feet sink into dust as soft as flour. In front of them stands the Moon Lamp, tall and dark. Rex lets go of {name}’s hand. He takes one step on his own.',
  'At the Moon Lamp, the big switch is stiff and old. Rex pushes, {name} pushes, Lumi pushes, and even the little Moonmoths push. Click! Soft silver light pours down over Star City.',
  'Rex looks back down at the night sky, at the twinkling stars and the glowing Moonmoths waving goodbye. “The dark isn’t empty at all,” he says. “It’s full of friends.”',
  'On the way home, Rex takes out his flashlight. “Will you count with me?” Click. He switches it off. “One,” says {name}. “Two,” says Lumi. “Three,” whispers Rex. Click. He switches it on again.',
  'Back home in bed, Rex switches off two of his night-lights. He keeps one on, and that’s perfectly okay. Being brave doesn’t mean never being scared. It means trying anyway. Goodnight, Rocket Rex.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Rocket Rex is a little green dinosaur superhero with a lightning-bolt cape. He can fly faster than a rocket, and he can lift a whole bus with his tiny arms, which surprises everybody, including the bus driver!',
  'But Rex has a secret that nobody knows. He is scared of the dark. Every night he sleeps with three night-lights, a flashlight under his pillow and his bedroom door open just a crack.',
  'One night, right at bedtime, the big Moon Lamp that lights up Star City flickers, fizzles and goes out with a sad little pop. Every street goes dark, every window goes dark, everything goes dark!',
  'Nobody can see a thing. The baker shakes hands with a coat stand. A cat sits down on another cat. All down the street, people reach out until they find a hand to hold. It’s a bit nicer that way. But where’s Rocket Rex?',
  'The hero phone rings. It’s the Mayor. “Rocket Rex! Please fly up to the moon and switch the Moon Lamp back on!” Rex looks out of the window at all that darkness and gulps a very big gulp.',
  '{name} and Lumi the fox find Rex hiding under his blanket, shaking like a leaf in the wind. “I’m scared of the dark,” he whispers. “That’s okay,” says {name} kindly. “Lots of people are. We’ll come with you.”',
  'So up they fly together, holding hands, into the big, dark, quiet sky. Rex’s knees knock, knock, knock, and his tail curls up as tight as a spring.',
  'Then Rex stops. “There’s something there,” he squeaks. “It’s big. It’s got a LUMP.” “Let’s look at it together,” says {name}. Lumi shines a glowing tail. It’s a cloud, a fat, sleepy one, shaped like a slipper.',
  '{name} shows him a brave trick. “Breathe in slowly, and out slowly. Now name three things you can see.” Rex looks around. “Stars. The moon. Lumi’s glowing tail.” He feels a little bit better already.',
  'Then, flutter, flutter! Something swoops past in the dark. Rex jumps! But when he looks, it’s only a family of Moonmoths, soft and fuzzy and glowing gently, like tiny flying lamps.',
  'The Moonmoths fly ahead in a long, glowing line, like a string of party lanterns, showing them the way, all the way up to the silvery moon.',
  'Poof. They land on the moon, and their feet sink into dust as soft as flour. In front of them stands the Moon Lamp, tall and dark. Rex lets go of {name}’s hand. He takes one step on his own, and then another.',
  'At the Moon Lamp, the big switch is stiff and old and creaky. Rex pushes, {name} pushes, Lumi pushes, and even the little Moonmoths push. Click! Soft silver light pours down over Star City like warm milk.',
  'Rex looks back down at the night sky, at the twinkling stars and the glowing Moonmoths waving goodbye. “The dark isn’t empty at all,” he says. “It’s full of friends I just couldn’t see.”',
  'On the way home, Rex takes out his flashlight. “Will you count with me?” Click. He switches it off. “One,” says {name}. “Two,” says Lumi. “Three,” whispers Rex. Click. He switches it on again, and he can’t stop smiling.',
  'Back home in bed, Rex switches off two of his night-lights. He keeps one on, and that’s perfectly okay. Being brave doesn’t mean never being scared. It means trying anyway, with friends beside you. Goodnight, Rocket Rex.',
];

export default {
  id: 'superhero-afraid-of-the-dark',
  title: 'The Superhero Who Was Afraid of the Dark',
  mood: 'bedtime',
  genre: 'heroes',
  blurb:
    'Rocket Rex can lift a bus, but he’s scared of the dark, and tonight the Moon Lamp has gone out. {name} and Lumi fly up with him and find out the dark is full of friends.',
  lesson:
    'It’s okay to feel scared; being brave means trying anyway, and slow breaths and good friends help.',
  artStyle:
    'Soft, glowing galaxy picture-book art with a gentle comic-book touch, in watercolor and gouache: Star City at night under a deep indigo sky, a big round Moon Lamp, a little green dinosaur hero with a lightning-bolt cape, cozy bedroom night-lights, glowing fuzzy Moonmoths in a lantern line, soft silver moonlight, calm and reassuring, never scary. Lumi is a small orange fox with a softly glowing tail. The child wears a little cape.',
  scenes: [
    'Rocket Rex, a little green dinosaur in a lightning-bolt cape, lifting a bus with his tiny arms.',
    'Rex in bed with three night-lights and a flashlight; door open a crack.',
    'The Moon Lamp flickering out; Star City going dark.',
    'A dark street in Star City with neighbors at their doors feeling their way; a baker shaking hands with a coat stand, a grandmother holding a child’s hand, warm candles just being lit.',
    'Rex on the hero phone with the Mayor, gulping.',
    'The child and Lumi finding Rex shaking under his blanket.',
    'The child, Lumi and Rex flying up into the dark sky, holding hands.',
    'A big dark shape ahead in the night sky, Rex hiding behind the child; in the glow of Lumi’s tail it is turning out to be a plump cloud shaped like a slipper.',
    'The child showing Rex how to breathe slowly; stars, moon and Lumi’s glowing tail.',
    'A family of fuzzy glowing Moonmoths swooping past; Rex jumping, then smiling.',
    'The Moonmoths flying in a glowing lantern line toward the moon.',
    'The child, Lumi and Rex landing on the soft, dusty moon in the dark, Rex’s three-toed footprints behind them; Moonmoths circling the tall unlit Moon Lamp.',
    'Everyone pushing a big stiff switch; silver light pouring over Star City.',
    'Rex looking down at a starry sky full of glowing friends.',
    'Rex, the child and Lumi floating home slowly above the lit city; Rex switching off his flashlight with one tiny claw, his face calm in the starlight.',
    'Rex in bed with one night-light on, smiling sleepily; the child yawning.',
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
      ask: 'What should {name} give Rex for courage: a pocket-sized star light, or a cozy blanket cape?',
      options: [
        {
          icon: '⭐',
          label: 'Pocket star light',
          line: '{name} gives Rex a little star light to keep in his pocket. It glows warm and gold.',
        },
        {
          icon: '🧣',
          label: 'Blanket cape',
          line: '{name} ties Rex’s soft blanket on like a cape. It feels like a hug.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} say to the glowing Moonmoths: “Hello, friends!” or “Can you help us find the way?”',
      options: [
        {
          icon: '👋',
          label: '“Hello, friends!”',
          line: '“Hello, friends!” says {name}. The Moonmoths flutter happily.',
        },
        {
          icon: '🧭',
          label: '“Can you help us?”',
          line: '“Can you help us find the way?” asks {name}. The Moonmoths flutter happily.',
        },
      ],
    },
  ],
} satisfies StarterStory;
