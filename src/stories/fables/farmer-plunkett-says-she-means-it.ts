import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Plant, plant, {name}!',
  '“Shoo! Splash!” Nothing.',
  '“Shoo! Scarecrow!” Ha!',
  '“Shoo! Bell!” Ting.',
  'Will she? “She won’t!”',
  '{name}: “Mean it!”',
  'Fill, fill, fill!',
  'SPLOOSH! Soggy cranes!',
  '“She DID!” Flap!',
  '“A crane corner!”',
  'Dig, dig. Promise!',
  'Starpeas! Dance! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is helping Farmer Plunkett plant peas. Here come some big birds called cranes! They want to eat all the peas.',
  '“Go away, or I’ll SPLASH you!” she says. “Will she?” ask the cranes. “No, she won’t!” There’s no water in her can.',
  'The next day, she says, “Go away, or my scarecrow will chase you!” “It won’t!” say the cranes. It’s just made of straw.',
  'The next day, she says, “Go away, or I’ll ring my loud bell!” But she rings it very softly. Ting.',
  'Farmer Plunkett doesn’t want to be mean. So the cranes eat and eat. Now almost all the peas are gone!',
  '“You say things, but you don’t do them,” says {name}. “The cranes know that. You have to mean it!”',
  'So Farmer Plunkett fills up her big can with water. Slosh! This time, it’s full to the top.',
  '“Go away, or I’ll splash you!” “She won’t!” say the cranes. SPLOOSH! She did! They’re all wet!',
  '“She means it now!” says Corabella the crane. They all fly away.',
  'But the cranes are still hungry. “Promise them a corner of their own,” says {name}. “Then they won’t eat yours.”',
  '“I promise,” says Farmer Plunkett. And she really does it! She digs a little garden with seeds for the cranes.',
  'The peas grow tall. The cranes dance in their own corner. “Did she do it?” “Yes, she DID!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} helps Farmer Plunkett plant starpeas. Down glide the cranes, led by Corabella in pink leg warmers.',
  '“Shoo, or I’ll SPLASH you!” shouts Farmer Plunkett. “Will she? Won’t she?” “She won’t!” Her can is empty.',
  'Next day: “Shoo, or my scarecrow will chase you!” “Will she? Won’t she?” “She won’t!” It holds a teacup.',
  'Next day: “Shoo, or I’ll ring my VERY loud bell!” “Will she? Won’t she?” “She won’t!” She rings it softly. Ting.',
  'Farmer Plunkett is too soft to really do it. So the cranes eat and eat, until the field is bare.',
  '{name} notices something. “Your words are empty, just like your watering can. The cranes know it. Mean it!”',
  'So Farmer Plunkett fills her biggest watering can right to the top. Slosh! This time, it is not empty.',
  'Down glide the cranes. “Shoo, or I’ll splash you!” “Will she? Won’t she?” “She won’t!” SPLOOSH! She did! Soggy cranes!',
  'Corabella’s leg warmers drip. “Will she? Won’t she? She WILL!” she squawks. “She means it now!” Off they flap.',
  '{name} feels sorry for the drippy cranes. “Promise them a little corner of their own,” {name} says. “Then keep it.”',
  '“I promise,” says Farmer Plunkett. And this time she really does it: a crane corner, with seeds and a puddle.',
  'The starpeas grow tall and glowing. In their corner, the cranes dance on one leg. “Will she? Won’t she?” “She DID!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Under a ringed planet, {name} helps Farmer Plunkett plant glowing starpeas in Wobbledown Field. Down glide the cranes, led by Corabella in pink leg warmers, pecking up every seed.',
  '“Shoo, or I’ll SPLASH you!” shouts Farmer Plunkett, waving her watering can. Corabella tilts her head. “Will she? Won’t she?” “She won’t!” cry the cranes. The can is empty.',
  'The next day: “Shoo, or my fierce scarecrow will chase you!” “Will she? Won’t she?” “She won’t!” The scarecrow wears her cardigan and holds a teacup. Corabella perches on it.',
  'The next day: “Shoo, or I’ll ring my VERY loud bell!” “Will she? Won’t she?” “She won’t!” Farmer Plunkett hates to upset anyone. She rings it ever so softly. Ting.',
  'Every day she says she will, and every day she doesn’t. So the cranes don’t even look up. They eat and eat, until the field is nearly bare.',
  '{name} notices something. “Your words are empty, just like your watering can,” {name} says. “The cranes know you won’t really do it. You have to mean what you say!”',
  'Farmer Plunkett gulps. Then she fills her biggest watering can right up to the brim. Slosh, slosh! For the very first time, there is something behind her words.',
  'Down glide the cranes. “Shoo, or I’ll splash you!” “Will she? Won’t she?” “She won’t!” The farmer lifts the can. SPLOOSH! She did! Soggy, startled cranes everywhere!',
  'Corabella’s pink leg warmers drip and droop. “Will she? Won’t she? She WILL!” she squawks. “When she says it now, she means it!” And off they flap to the hill.',
  '{name} feels a little sorry for the drippy cranes. “Promise them a small corner of their own,” {name} says. “And then keep your promise, every single word.”',
  '“I promise,” says Farmer Plunkett, firmly. And this time she really does it. She digs a crane corner with seeds and a paddling puddle. The cranes believe her now.',
  'The starpeas grow tall and glowing. In their own corner, the cranes dance on one leg and keep out of the rows. “Will she? Won’t she?” asks {name}. “She DID!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Under a big ringed planet, {name} helps Farmer Plunkett plant glowing starpeas in Wobbledown Field. Then down glide the cranes, led by Corabella in pink leg warmers, gobbling up every seed in the row.',
  '“Shoo, or I’ll SPLASH you!” shouts Farmer Plunkett, waving her daisy-painted watering can. Corabella tilts her long neck. “Will she? Won’t she?” “She won’t!” cry the cranes. And the can is quite empty.',
  'The next day: “Shoo, or my fierce scarecrow will chase you!” “Will she? Won’t she?” “She won’t!” The scarecrow wears her fluffy cardigan and holds a teacup. Corabella perches on its arm for a rest.',
  'The next day: “Shoo, or I’ll ring my VERY loud bell!” “Will she? Won’t she?” “She won’t!” Farmer Plunkett hates to upset anybody, even a crane. She rings the bell ever so softly. Ting.',
  'Every day she says she will, and every day she doesn’t. So now the cranes don’t even look up when she shouts. They eat and eat and eat, until her field is nearly bare.',
  '{name} notices something. “Your words are empty, just like your watering can,” {name} says. “The cranes have worked out that you won’t really do it. You have to mean what you say!”',
  'Farmer Plunkett gulps a big gulp. Then she fills her biggest watering can right up to the brim. Slosh, slosh, slosh! For the very first time, there is something real behind her words.',
  'Down glide the cranes. “Shoo, or I’ll splash you!” “Will she? Won’t she?” “She won’t!” The farmer lifts the heavy can, tips it, and SPLOOSH! She did! Soggy, startled cranes everywhere!',
  'Corabella’s pink leg warmers drip and droop around her ankles. “Will she? Won’t she? She WILL!” she squawks. “When she says something now, she means it!” And off the cranes flap to the hill.',
  '{name} feels a little sorry for the drippy, sulky cranes. “Promise them a small corner of their own,” {name} says. “And then keep your promise, every single word of it.”',
  '“I promise,” says Farmer Plunkett, firmly, without one wobble. And this time she really does it. She digs a crane corner with spare seeds and a paddling puddle. Now the cranes believe her.',
  'The starpeas grow tall and glowing. In their own corner, the cranes dance on one leg and never step into the rows. “Will she? Won’t she?” asks {name}. Everyone shouts, “She DID!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Under a big ringed planet, {name} helps Farmer Plunkett plant glowing starpeas in Wobbledown Field, one neat row at a time. Then down glide the cranes, led by Corabella in pink leg warmers, gobbling up every seed in the row.',
  '“Shoo, or I’ll SPLASH you!” shouts Farmer Plunkett, waving her daisy-painted watering can in the air. Corabella tilts her long, elegant neck. “Will she? Won’t she?” “She won’t!” cry the cranes. And the can is completely empty.',
  'The next day: “Shoo, or my fierce scarecrow will chase you!” “Will she? Won’t she?” “She won’t!” The scarecrow wears her fluffy lilac cardigan and holds a dainty teacup. Corabella perches on its arm for a little rest.',
  'The next day: “Shoo, or I’ll ring my VERY loud bell!” “Will she? Won’t she?” “She won’t!” Farmer Plunkett hates to upset anybody, even a greedy crane. So she rings the enormous bell ever so softly. Ting.',
  'Every single day she says she will, and every single day she doesn’t. So now the cranes don’t even look up when she shouts. They peck and gobble and munch, until her lovely field is nearly bare.',
  '{name} notices something important. “Your words are empty, just like your watering can,” {name} says gently. “The cranes have worked out that you won’t really do it. You have to mean what you say!”',
  'Farmer Plunkett gulps a big, nervous gulp. Then she fills her biggest watering can right up to the brim. Slosh, slosh, slosh! For the very first time all summer, there is something real behind her words.',
  'Down glide the cranes, as cheeky as ever. “Shoo, or I’ll splash you!” “Will she? Won’t she?” “She won’t!” The farmer heaves up the heavy can, tips it, and SPLOOSH! She did! Soggy, startled cranes everywhere!',
  'Corabella’s pink leg warmers drip and droop around her skinny ankles. “Will she? Won’t she? She WILL!” she squawks. “When that farmer says something now, she means it!” And off the cranes flap to the hill.',
  '{name} feels a little sorry for the drippy, sulky cranes huddled on the hill. “Promise them a small corner of their own,” {name} says. “And then keep your promise, every single word of it.”',
  '“I promise,” says Farmer Plunkett, firmly, without one single wobble in her voice. And this time she really does it. She digs a crane corner with spare seeds and a paddling puddle. Now the cranes believe her.',
  'The starpeas grow tall and glowing under the ringed planet. In their own corner, the cranes dance on one leg and never step into the rows. “Will she? Won’t she?” asks {name}. Everyone shouts, “She DID!”',
];

export default {
  id: 'farmer-plunkett-says-she-means-it',
  title: 'Farmer Plunkett Says She Means It (This Time)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'repeat-predict',
  touches: ['shout-along', 'oops-to-wow'],
  source: { tale: 'The Farmer and the Cranes', origin: "Aesop's Fables (Townsend no. 36)" },
  blurb:
    'Farmer Plunkett is far too nice to do any of the things she threatens, and the cranes in pink leg warmers know it. Will she? Won’t she? “She won’t!” Shout along until {name} helps her fill the watering can for real.',
  lesson:
    'If you never do what you say, nobody listens, so say what you mean and mean what you say.',
  artStyle:
    'Bright risograph-style print with grainy overlapping inks in tomato red, sky teal, sunflower yellow and soft lilac, on cream paper. Wobbledown Field is a gently tilted hillside of neat brown rows under a pale sky with a huge ringed planet hanging low; the starpeas are round green pods that glow faintly gold. Farmer Plunkett is a short, round farmer with rosy cheeks, frizzy grey curls tied up with a red spotted hanky, green rubber boots with painted daisies and a matching daisy-painted watering can; she wrings her hands whenever she has to be cross. Corabella is a tall grey crane with a red cap of feathers, a bossy raised beak and fluffy pink leg warmers that droop when wet; the other cranes are slightly smaller and copy her poses. The scarecrow wears Farmer Plunkett’s fluffy lilac cardigan and holds a little teacup, looking more polite than scary. The big brass farm bell hangs from a post. The crane corner at the end has a wooden sign, a paddling puddle and a scatter of seeds.',
  scenes: [
    'Wobbledown Field under a ringed planet: the child and Farmer Plunkett planting glowing starpeas; a line of cranes gliding down, Corabella in front in pink leg warmers.',
    'Farmer Plunkett shouting and waving her daisy watering can; not one drop coming out; cranes chanting, beaks open.',
    'A polite-looking scarecrow in a lilac cardigan holding a teacup; Corabella resting on its arm.',
    'Farmer Plunkett ringing a huge brass bell with one finger, a tiny “ting” drawn small; cranes not even looking up.',
    'The field nearly bare, a few seeds left; cranes with full tummies lounging; Farmer Plunkett wringing her hands.',
    'The child holding up the empty watering can and peering into it, explaining to the farmer.',
    'Farmer Plunkett filling the watering can at a pump, water sloshing over the brim; the child helping.',
    'A big SPLOOSH arc of water over the cranes; feathers sticking up, everyone dripping.',
    'Corabella with soggy drooping leg warmers, squawking; the cranes flapping off to the hill.',
    'The child talking to the farmer, pointing at a far corner of the field; cranes sulking on the hill.',
    'Farmer Plunkett digging a crane corner with a sign, spare seeds and a paddling puddle; cranes watching hopefully.',
    'Tall glowing starpeas in rows; cranes dancing on one leg in their corner; the child and the farmer cheering.',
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
      ask: 'How should {name} help get the water: work the squeaky pump, or carry the bucket?',
      options: [
        {
          icon: '🚰',
          label: 'Work the pump',
          line: '{name} works the squeaky pump. Squeak, gush!',
        },
        {
          icon: '🪣',
          label: 'Carry the bucket',
          line: '{name} carries the bucket. Slosh, slosh!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should the crane corner sign say, {name}: “Cranes Only” or “Welcome, Cranes”?',
      options: [
        {
          icon: '🪧',
          label: 'Cranes Only',
          line: '“Cranes Only!” says {name}, painting the sign.',
        },
        {
          icon: '💛',
          label: 'Welcome, Cranes',
          line: '“Welcome, Cranes!” says {name}, painting the sign.',
        },
      ],
    },
  ],
} satisfies StarterStory;
