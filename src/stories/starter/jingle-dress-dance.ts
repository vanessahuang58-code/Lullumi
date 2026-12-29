import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Boom, boom! The drum!',
  'Jingle, jingle!',
  'Mia’s new dress.',
  'Oh no! One is gone.',
  'Look, look!',
  'Dance time soon.',
  'Oh, Mia.',
  '{name} hears a jingle.',
  'Lumi’s tail! Found!',
  'Sew, sew.',
  'Dance, Mia! Jingle!',
  'Wag, wag, Lumi.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi go to a powwow. It’s a big party where Native American families dance and sing. The drum goes boom, boom!',
  'The dancers wear special clothes. Mia has a dress that makes a sound. It jingles! Today she will dance in it for the first time.',
  'Grandma made the dress. It has rows of little silver cones on it. When Mia moves, they tap together. Jingle, jingle!',
  'Mia spins around. Oh no! One little cone fell off her dress!',
  'They all look for it in the grass. Where is it?',
  'Hurry! The dancing will start very soon!',
  '“Grandma made each one for me,” says Mia. “I need them all.” She is sad.',
  'Lumi wags. {name} hears a tiny sound. Jingle, jingle! Where does it come from?',
  'It comes from Lumi’s tail! The little cone is stuck in the fluffy fur!',
  'Grandma smiles. She sews the cone back on the dress.',
  'Now Mia dances. Her dress sounds like soft rain. It’s a dance to help people feel better.',
  'Lumi listens to the drum and wags along. Boom, boom!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a powwow, a big gathering of Native American families with dancing, singing and food. The big drum goes boom, boom, like a heartbeat.',
  'Dancers wear their regalia, special clothes made with love. Mia is Ojibwe, and today she will dance the jingle dress dance for the first time.',
  'Her grandma, Nookomis, made Mia’s dress with rows and rows of little silver cones. When Mia moves, they jingle!',
  'Mia twirls to show {name}. Then she stops. Oh no! One little cone has come off her dress!',
  'Everyone looks in the grass, under the chairs and round the food stands. Lumi sniffs everywhere, wagging and wagging.',
  'The singers are getting ready. The dancing will start very soon!',
  '“My dress isn’t whole,” says Mia softly. “Nookomis made every cone for me.”',
  'Then {name} notices something small. Every time Lumi wags, there’s a tiny jingle. Jingle, jingle!',
  'The little cone is caught in Lumi’s fluffy tail! {name} gently pulls it free.',
  'Nookomis smiles and sews the little cone back on, quick as can be.',
  'Mia dances with light, little steps. Her dress sounds like gentle rain. Many people say the jingle dress dance is a dance for healing.',
  'At the edge of the circle, Lumi listens, and Lumi’s tail wags softly to the beat of the drum.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a powwow, a big gathering of Native American families and friends, with dancing, singing, visiting and food. In the middle, the big drum goes boom, boom, like a heartbeat.',
  'Dancers wear their regalia, special clothes made with love and care. Mia is Ojibwe, and today she will dance the jingle dress dance for the very first time.',
  'Her grandma, Nookomis, made Mia’s dress herself, with rows and rows of little silver cones. When Mia moves, they jingle and shimmer in the sun!',
  'Mia twirls to show {name}. Then she stops and looks closely. Oh no! One little cone has come off her dress!',
  'Everyone looks in the grass, under the folding chairs and round the fry bread stand. Lumi sniffs everywhere, wagging and wagging and wagging.',
  'The singers are sitting down at the drum. The dancing will start very soon!',
  '“My dress isn’t whole,” says Mia softly. “Nookomis made every single cone for me.”',
  'Then {name} notices something small. Every time Lumi wags, there’s a tiny sound. Jingle, jingle!',
  'The little silver cone is caught in Lumi’s fluffy tail! {name} gently pulls it free and gives it to Mia.',
  'Nookomis smiles and sews the little cone back on, quick as can be. “There,” she says. “Now you’re ready.”',
  'Mia dances with light, little steps, never crossing her feet. Her dress sounds like gentle rain. Many Ojibwe people say the jingle dress dance began with a dream, as a dance for healing.',
  'At the edge of the circle, Lumi listens very still, and Lumi’s tail wags softly to the beat of the drum.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a powwow, a big gathering of Native American families and friends, with dancing, singing, visiting and food. In the middle of the circle, the big drum goes boom, boom, like a heartbeat.',
  'Dancers wear their regalia, special clothes made with love and care, often by someone in their family. Mia is Ojibwe, and today she will dance the jingle dress dance for the very first time.',
  'Her grandma, Nookomis, made Mia’s dress herself over many evenings, with rows and rows of little silver cones. When Mia moves, they jingle and shimmer in the sun!',
  'Mia twirls to show {name}. Then she stops and looks closely at her dress. Oh no! One little cone has come off!',
  'Everyone helps look: in the grass, under the folding chairs and round the fry bread stand. Lumi sniffs everywhere, wagging and wagging and wagging.',
  'The singers are sitting down around the drum. The dancing will start very soon, and Mia’s family is waiting to watch.',
  '“My dress isn’t whole,” says Mia softly. “Nookomis made every single cone for me, one by one.”',
  'Then {name} notices something small. Every time Lumi wags, there’s a tiny sound from somewhere. Jingle, jingle!',
  'The little silver cone is caught in Lumi’s fluffy tail! {name} gently pulls it free and places it in Mia’s hand.',
  'Nookomis smiles and sews the little cone back on, quick as can be. “There,” she says, patting Mia’s shoulder. “Now you’re ready.”',
  'Mia dances with light, little steps, never crossing her feet. Her dress sounds like gentle rain. Many Ojibwe people say the jingle dress dance began about a hundred years ago with a dream, as a dance for healing.',
  'At the edge of the circle, Lumi listens very still and very proud, and Lumi’s tail wags softly to the beat of the drum.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s a powwow, a big gathering of Native American families and friends, with dancing, singing, visiting and food. In the middle of the circle, the big drum goes boom, boom, like a heartbeat, and the singers’ voices rise high.',
  'Dancers wear their regalia, special clothes made with love and care, often by someone in their family. Mia is Ojibwe, and today she will dance the jingle dress dance in the circle for the very first time.',
  'Her grandma, Nookomis, made Mia’s dress herself over many evenings, with rows and rows of little silver cones, each rolled by hand. When Mia moves, they jingle and shimmer in the sun!',
  'Mia twirls to show {name}. Then she stops and looks closely at her dress, counting the rows. Oh no! One little cone has come off!',
  'Everyone helps look: in the grass, under the folding chairs, round the fry bread stand and behind the cousins’ tent. Lumi sniffs everywhere, wagging and wagging and wagging.',
  'The singers are sitting down around the drum. The dancing will start very soon, and Mia’s whole family is waiting to watch.',
  '“My dress isn’t whole,” says Mia softly. “Nookomis made every single cone for me, one by one.”',
  'Then {name} notices something small. Every time Lumi wags, there’s a tiny sound from somewhere close by. Jingle, jingle!',
  'The little silver cone is caught in Lumi’s fluffy tail! {name} gently pulls it free and places it carefully in Mia’s hand.',
  'Nookomis smiles and sews the little cone back on, quick as can be, with a needle from her pocket. “There,” she says, patting Mia’s shoulder. “Now you’re ready.”',
  'Mia dances with light, little steps, never crossing her feet. Her dress sounds like gentle rain falling. Many Ojibwe people say the jingle dress dance began about a hundred years ago with a dream, as a dance for healing and for hope.',
  'At the edge of the circle, Lumi listens very still and very proud, and Lumi’s tail wags softly, right in time with the beat of the drum.',
];

export default {
  id: 'jingle-dress-dance',
  title: 'The Jingle Dress Dance',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At a powwow, Mia will dance the Ojibwe jingle dress dance for the first time, in the dress her grandma made. But one little silver cone has gone missing!',
  lesson: 'Things made with love are worth taking care of, and listening closely helps.',
  artStyle:
    'Warm, respectful picture-book art with soft gouache and natural light: an outdoor powwow on a summer day with a big circle of grass, a large drum with singers sitting around it, families on folding chairs, a fry bread stand, a girl in a bright jingle dress with rows of small silver cones that shimmer, an elder grandmother sewing with a needle, dancers in colorful regalia. Proud, joyful and gentle, nothing scary, no costumes or stereotypes. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A powwow circle with the big drum and singers.',
    'Dancers in colorful regalia; Mia in her jingle dress.',
    'Nookomis and the rows of little silver cones.',
    'Mia noticing a missing cone.',
    'Everyone searching the grass; Lumi sniffing and wagging.',
    'Singers sitting down at the drum.',
    'Mia speaking softly about her grandma’s cones.',
    'A tiny jingle as Lumi wags.',
    'The silver cone caught in Lumi’s tail.',
    'Nookomis sewing the cone back on.',
    'Mia dancing with light steps in the circle.',
    'Lumi listening at the edge of the circle, tail in time.',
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
      ask: 'What should {name} do while Mia gets ready: listen to the drum, or share some warm fry bread?',
      options: [
        {
          icon: '🥁',
          label: 'Listen to the drum',
          line: '{name} sits close to the circle and feels the drum go boom, boom inside.',
        },
        {
          icon: '🍞',
          label: 'Fry bread',
          line: '{name} shares warm fry bread with honey. Mmm, sticky fingers!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help look: search the grass again, or stop and listen?',
      options: [
        {
          icon: '🔎',
          label: 'Search again',
          line: '{name} searches the grass again, blade by blade. Nothing there.',
        },
        {
          icon: '👂',
          label: 'Stop and listen',
          line: '{name} stops, closes both eyes and listens very carefully.',
        },
      ],
    },
  ],
} satisfies StarterStory;
