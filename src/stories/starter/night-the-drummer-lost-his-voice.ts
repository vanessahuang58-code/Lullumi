import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Lanterns glow.',
  'Boom, boom! Wake up!',
  'Croak. No voice!',
  'We can help!',
  'Shh. Nap time.',
  'Boom! Wake up!',
  'Oops! Too early!',
  '{name} sees smiles.',
  'Warm honey drink.',
  'Hello, voice!',
  'Boom, boom. Breakfast!',
  'Wake up, Lumi! Snore.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Laila in Egypt. It’s a special month called Ramadan. Pretty lanterns glow on every street!',
  'In Ramadan, people eat before the sun comes up. So Uncle Hassan walks down the street with a drum. He calls people’s names to wake them up.',
  'But tonight, Uncle Hassan can’t talk. His throat is sore, and he lost his voice!',
  '“We can call the names for you!” says Laila. They practice with the drum. Boom, boom!',
  'They have to get up very early. So Grandpa sets the clock to wake them. Then they take a nap.',
  'Ring! The clock rings. They run out with the drum. Boom, boom! “Wake up, everyone!”',
  'Sleepy people look out of their windows. “It’s the middle of the night!” Oh no! The clock was wrong. It’s too early!',
  'Are the people mad? {name} looks up at them. No! They are all smiling in the lantern light.',
  'Auntie Samira brings Uncle Hassan a warm drink with honey. Honey is good for a sore throat.',
  'He drinks it. Then he sings! His voice is back! Everyone sings with him.',
  'They all nap again. Then Uncle Hassan drums and calls the names. Now it’s the right time to eat!',
  '“Wake up, Lumi!” he calls. But Lumi just snores. Happy Ramadan, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Ramadan in Cairo, in Egypt. Colorful lanterns called fanous glow on every street and balcony.',
  'Laila tells {name} about Uncle Hassan. Before sunrise, he walks the street with his drum, calling families to wake up for their early breakfast.',
  'But tonight, Uncle Hassan comes by with a scarf round his neck. “Croak,” he whispers. He has lost his voice!',
  '“We can call the names for you!” says Laila. They practice with the drum. Boom, boom! Lumi howls along.',
  'Grandpa sets the old clock to ring before sunrise. Then everyone has a nap on the cushions.',
  'Ring, ring! Up they jump! Out they march with lanterns. Boom, boom! “Wake up, Auntie Samira! Wake up, Uncle Karim!”',
  'Windows open. Sleepy faces peek out. “It’s only midnight!” Oh no! The old clock was wrong!',
  'Then {name} notices something. In the lantern light, nobody is cross. Everyone is smiling!',
  'Auntie Samira brings a warm drink of honey and lemon for Uncle Hassan’s sore throat. The neighbors bring sweets.',
  'Uncle Hassan sips it, coughs and… sings! His voice is back! Everyone sings the lantern song together.',
  'Then everyone naps again. Before sunrise, Uncle Hassan drums and calls the names. Time for an early breakfast of beans and bread!',
  'Last of all, he calls, “Wake up, Lumi!” But Lumi just snores. Ramadan Kareem, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Ramadan in Cairo, in Egypt. Colorful lanterns called fanous glow on every street and balcony, and strings of little flags zigzag between the buildings.',
  'Laila tells {name} about Uncle Hassan, the mesaharati. Every night of Ramadan, before sunrise, he walks the street with his drum, calling each family by name so they wake up in time for suhoor, the early breakfast.',
  'But tonight, Uncle Hassan comes by with a woolly scarf round his neck. “Croak,” he whispers sadly. He has lost his voice! Who will call the names?',
  '“We can call the names for you!” says Laila. So they practice with his drum in the courtyard. Boom, boom! “Wake up!” Lumi throws back Lumi’s head and howls along.',
  'Grandpa sets his old wind-up clock to ring before sunrise. Then everyone curls up for a nap on the big soft cushions.',
  'Ring, ring, ring! Up they jump! Out they march with their lanterns swinging. Boom, boom! “Wake up, Auntie Samira! Wake up, Uncle Karim! Wake up, everyone!”',
  'Windows open all along the street. Sleepy faces peek out in pajamas. “It’s only midnight!” Oh no! Grandpa’s old clock was wrong!',
  'Then {name} notices something small. In the warm lantern light, nobody is cross at all. The whole street is awake, and everyone is smiling and waving.',
  'Auntie Samira hurries down with a warm drink of honey and lemon for Uncle Hassan’s sore throat. The neighbors bring sweets, and the children bring their lanterns.',
  'Uncle Hassan sips the honey drink, coughs once and then… sings! His voice is back! Everyone joins in with the old lantern song, all together: “Wahawi ya wahawi!”',
  'Then everyone goes back to bed. Before sunrise, Uncle Hassan drums and calls every name, right on time. Families eat suhoor: warm beans, bread and sweet dates.',
  'Last of all, Uncle Hassan stops by Laila’s window and calls, “Wake up, Lumi!” But Lumi just keeps on snoring. Ramadan Kareem, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Ramadan in Cairo, in Egypt, and the city glows at night. Colorful lanterns called fanous hang on every balcony, and strings of little flags zigzag between the buildings. After sunset, families gather for iftar, the big meal that ends each day’s fast.',
  'Laila tells {name} about Uncle Hassan, the mesaharati. Every night of Ramadan, long before sunrise, he walks the street with his drum, calling each family by name, so they wake up in time to eat suhoor, the early breakfast.',
  'But tonight, Uncle Hassan comes by with a woolly scarf wrapped round his neck. “Croak,” he whispers sadly, pointing at his throat. He has lost his voice! Who will call the names tonight?',
  '“We can call the names for you!” says Laila. So they practice with his drum in the courtyard. Boom, boom! “Wake up!” Lumi throws back Lumi’s head and howls along, which makes everyone laugh.',
  'Grandpa winds up his old brass alarm clock and sets it to ring before sunrise. Then everyone curls up for a nap on the big soft cushions, holding their lanterns.',
  'Ring, ring, ring! Up they jump! Out they march, with their lanterns swinging. Boom, boom! “Wake up, Auntie Samira! Wake up, Uncle Karim! Wake up, everyone, it’s time to eat!”',
  'Windows open all along the street. Sleepy faces peek out, in pajamas and nightcaps. “But it’s only midnight!” calls Uncle Karim. Oh no! Grandpa’s old clock was wrong!',
  'Then {name} notices something small. In the warm lantern light, nobody is cross at all. The whole street is awake, and everyone is smiling and waving at the children.',
  'Auntie Samira hurries downstairs with a warm drink of honey and lemon for Uncle Hassan’s sore throat. The neighbors bring plates of sweets, and the children bring their lanterns.',
  'Uncle Hassan sips the honey drink, coughs once, clears his throat and then… sings! His voice is back! Everyone joins in with the old Ramadan lantern song, all together: “Wahawi ya wahawi!”',
  'Then everyone goes back to bed. Before sunrise, Uncle Hassan drums and calls every name, right on time. Families sit down for suhoor: warm beans, fresh bread and sweet sticky dates.',
  'Last of all, Uncle Hassan stops beneath Laila’s window and calls, “Wake up, Lumi!” But Lumi just keeps on snoring, curled round a lantern. Ramadan Kareem, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Ramadan in Cairo, in Egypt, and the whole city glows at night. Colorful glass lanterns called fanous hang on every balcony, and strings of little paper flags zigzag between the tall buildings. During Ramadan, grown-ups fast from sunrise to sunset, and after sunset, families gather for iftar, a big, happy meal.',
  'Laila tells {name} about Uncle Hassan, the mesaharati of their street. Every night of Ramadan, long before sunrise, he walks the street with his drum, calling each family by name, so they wake up in time to eat suhoor, the early breakfast before the fast begins.',
  'But tonight, Uncle Hassan comes by with a woolly scarf wrapped round and round his neck. “Croak,” he whispers sadly, pointing at his throat. He has lost his voice completely! Who will call the names tonight?',
  '“We can call the names for you!” says Laila. So they practice with his big drum in the courtyard. Boom, boom! “Wake up!” Lumi throws back Lumi’s head and howls along, “Aroooo!”, which makes Uncle Hassan laugh without a sound.',
  'Grandpa winds up his old brass alarm clock, the one with two bells on top, and sets it to ring before sunrise. Then everyone curls up for a nap on the big soft cushions, still holding their lanterns.',
  'Ring, ring, ring! Up they jump! Out they march into the street, with their lanterns swinging. Boom, boom! “Wake up, Auntie Samira! Wake up, Uncle Karim! Wake up, everyone, it’s time for suhoor!”',
  'Windows open all along the street. Sleepy faces peek out, in pajamas and nightcaps, blinking at the lanterns. “But it’s only midnight!” calls Uncle Karim, holding up his watch. Oh no! Grandpa’s old clock was wrong!',
  'Then {name} notices something small. In the warm lantern light, nobody is cross at all. The whole street is awake, the stars are out, and everyone is smiling and waving down at the children.',
  'Auntie Samira hurries downstairs with a warm drink of honey and lemon for Uncle Hassan’s sore throat. The baker brings a basket of sweets, and the children bring their lanterns, so the street fills with colored light.',
  'Uncle Hassan sips the honey drink, coughs once, clears his throat and then… sings! His voice is back! Everyone joins in with the old Ramadan lantern song, all together, the one Egyptian children have sung for a very long time: “Wahawi ya wahawi!”',
  'Then everyone goes back to bed for a while. Before sunrise, Uncle Hassan drums and calls every single name, right on time. Families sit down together for suhoor: warm ful beans, fresh flat bread and sweet sticky dates.',
  'Last of all, Uncle Hassan stops beneath Laila’s window and calls in his big, warm voice, “Wake up, Lumi!” But Lumi just keeps on snoring, curled round a glowing lantern. Ramadan Kareem, {name}!',
];

export default {
  id: 'night-the-drummer-lost-his-voice',
  title: 'The Night the Drummer Lost His Voice',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'During Ramadan in Cairo, Uncle Hassan drums down the street before sunrise, calling each family to wake for breakfast. But tonight he has lost his voice, so Laila and {name} offer to help!',
  lesson:
    'Neighbors take care of each other, and a mistake made with a kind heart can turn into something lovely.',
  artStyle:
    'Warm, glowing Egyptian-inspired picture-book art with rich jewel colors: a narrow Cairo street at night between tall old buildings with carved wooden balconies, colorful glass and tin fanous lanterns hanging everywhere, zigzag strings of little paper flags, children in pajamas carrying lanterns and a big drum, a kind old drummer with a woolly scarf, sleepy neighbors peeking from windows in nightcaps, an old brass alarm clock with two bells, a pre-dawn meal of beans, flat bread and dates. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A Cairo street at night glowing with colorful lanterns.',
    'Uncle Hassan with his drum, walking the street before sunrise.',
    'Uncle Hassan with a woolly scarf, whispering “Croak.”',
    'Practicing with the drum in the courtyard; Lumi howling.',
    'Grandpa setting the brass alarm clock; everyone napping on cushions.',
    'The children marching with lanterns and the drum.',
    'Sleepy neighbors in pajamas at their windows.',
    'The whole street smiling in the lantern light.',
    'Auntie Samira bringing a warm honey drink.',
    'Uncle Hassan singing; everyone singing together.',
    'Families eating an early breakfast before sunrise.',
    'Lumi snoring, curled round a lantern.',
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
      ask: 'Which lantern should {name} carry: one shaped like a star, or one shaped like a crescent moon?',
      options: [
        {
          icon: '⭐',
          label: 'A star lantern',
          line: '{name} picks a glowing star lantern. It shines red and gold.',
        },
        {
          icon: '🌙',
          label: 'A moon lantern',
          line: '{name} picks a glowing crescent moon lantern. It shines blue and gold.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} say sorry to the sleepy street: wave a lantern, or call out a big sorry?',
      options: [
        {
          icon: '🏮',
          label: 'Wave a lantern',
          line: '{name} waves a lantern and calls, “Sorry!” The neighbors lean out to see.',
        },
        {
          icon: '📣',
          label: 'Call out sorry',
          line: '{name} calls, “Sorry, everyone! The clock was wrong!” The neighbors lean out to see.',
        },
      ],
    },
  ],
} satisfies StarterStory;
