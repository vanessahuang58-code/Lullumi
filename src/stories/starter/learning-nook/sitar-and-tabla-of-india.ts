import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Indian classical music, guided by Opal the
// unicorn, a good listener who wants every note to be perfect: India's
// classical music has roots thousands of years old, with northern
// (Hindustani) and southern (Carnatic) styles; the sitar has a long wooden
// neck, a round body made from a dried gourd and curved metal frets, and is
// plucked with a wire pick worn on a finger; some of its strings are never
// plucked but ring by themselves (sympathetic strings); a raga is a set of
// notes with its own mood, and some ragas are for morning, evening or the
// rainy season; the tabla is a pair of drums, a smaller wooden one and a
// bigger metal or clay one, each with a black circle that helps it ring;
// players learn rhythms by speaking sounds called bols, like dha, dhin, ta
// and na; a tala is a rhythm cycle, such as sixteen beats, that goes round
// and round; Ravi Shankar played the sitar around the world and taught many
// musicians; musicians make up parts as they play, within the raga.
//
// Facts checked against: Smithsonian Folkways, "Hindustani Music"; The
// Metropolitan Museum of Art, "Sitar" and "Tabla"; Britannica, "raga,"
// "tala," "sitar," "tabla" and "Ravi Shankar."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Opal. Shh. Listen!',
  'Very old music!',
  'A sitar! Long neck!',
  'Strings that sing alone!',
  'Morning song! Night song!',
  'Two little drums!',
  'Dha! Dhin! Na!',
  'Round and round!',
  'Practise, practise!',
  'Night song. Night, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. I want every note to be perfect! Let’s listen to music from India.',
  'India’s music is very, very old. People have sung and played it for thousands of years.',
  'This is a sitar. It has a long neck, lots of strings and a round body made from a gourd.',
  'Some strings aren’t even plucked! They hum along all by themselves. Shimmer!',
  'Each tune has a feeling. Some are for mornings, and some are for night!',
  'These two drums are called tabla. You play them with your fingers and hands.',
  'Tabla players say the sounds out loud first: dha, dhin, na! Then they play them.',
  'The beats go round and round in a circle, like a wheel.',
  'Musicians practise for years. They listen, try and try again.',
  'They make up music as they play. It doesn’t have to be perfect. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. I’m a good listener, but I want every note I play to be perfect. If one goes wrong, I stop. Today, let’s listen to music from India. Shh!',
  'India’s classical music is very, very old. Its roots go back thousands of years, to ancient songs. In the north and in the south, people play it in different ways.',
  'This is a sitar. It has a long wooden neck, curved metal bars called frets, and a round body made from a dried gourd. You pluck it with a little wire pick on your finger.',
  'Here’s a magic trick: some of the sitar’s strings are never plucked. When the other strings play, they hum along all by themselves. Shimmer!',
  'A raga is a set of notes with its own feeling. Some ragas are for early morning, some are for evening, and some are for the rainy season!',
  'These two drums are called tabla. The small one is wood, and the big one is metal or clay. Each has a black circle that makes it ring. You play with your fingers and palms.',
  'Tabla players learn by saying the sounds out loud first: dha, dhin, ta, na! If you can say it, you can play it.',
  'The beats go round and round in a circle, called a tala. One favourite has sixteen beats. Listeners clap and wave to keep count.',
  'Ravi Shankar played the sitar all over the world and taught lots of musicians. Students practise with their teachers for many years.',
  'Musicians make up music as they play, inside the raga. Not every note has to be perfect. It has to be listened to. Let’s play a night raga. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. I’m a very good listener, but I want every note I play to be perfect. If one goes a tiny bit wrong, I stop and won’t play anymore. Today, let’s listen to the music of India, where listening is the most important thing of all. Shh!',
  'India’s classical music is very, very old. Its roots go back thousands of years, to ancient songs sung in temples. In the north of India and in the south, people play it in different ways, with different instruments.',
  'This is a sitar. It has a long wooden neck, curved metal bars called frets, and a big round body made from a dried gourd, a kind of pumpkin. You pluck it with a little wire pick worn on your finger. Its sound bends and slides like a voice.',
  'Here’s a magic trick: underneath, the sitar has extra strings that are never plucked. When the top strings play, these hidden strings ring along all by themselves. They’re called sympathetic strings. Shimmer!',
  'A raga is a set of notes with its own feeling, like a colour or a mood. Some ragas are for early morning, some are for the evening, and some are for the rainy season! A musician picks the raga that fits the time.',
  'These two drums are called tabla. The small one is wood, and the big one is metal or clay. Each has a black circle in the middle that helps it ring. You play with your fingertips and palms, and you can slide your hand to make the big drum go wooo!',
  'Tabla players learn by saying the sounds out loud first, called bols: dha, dhin, ta, na, tirakita! If you can say the rhythm, you can play it. Try saying it fast!',
  'The beats go round and round in a circle, called a tala. One favourite has sixteen beats. Listeners clap and wave their hands to keep count, and everyone smiles when the circle comes back to beat one.',
  'Ravi Shankar was a famous sitar player who played all over the world and taught lots of musicians, even rock stars. In India, students practise with their teachers, called gurus, for many years.',
  'Here’s the surprise: musicians make up a lot of the music as they play, inside the raga. Not every note has to be perfect. It has to be listened to. Let’s play a calm night raga. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. I’m a very good listener, but I want every note I play to be perfect. If one goes a tiny bit wrong, my horn droops and I don’t want to play anymore. Today, let’s listen to the music of India, where listening is the most important thing of all. Shh!',
  'India’s classical music is very, very old. Its roots go back thousands of years, to ancient chanted songs. In the north of India, it’s called Hindustani music, and in the south, Carnatic music. They share ideas but use different instruments and styles.',
  'This is a sitar. It has a long wooden neck, curved metal bars called frets, and a big round body made from a dried gourd, a kind of pumpkin. You pluck it with a little wire pick worn on your finger, and pull the strings sideways to make notes bend and slide like a singing voice.',
  'Here’s a magic trick: underneath, the sitar has a whole row of extra strings that are never plucked. When the top strings play, these hidden strings ring along all by themselves. They’re called sympathetic strings, and they make the sitar shimmer!',
  'A raga is a set of notes with its own feeling, like a colour or a mood. Some ragas are for early morning, some are for the evening, and some are for the rainy season! A musician picks the raga that fits the time, then slowly explores it, note by note.',
  'These two drums are called tabla. The small one, for the right hand, is wood, and the big one, for the left hand, is metal or clay. Each has a black circle in the middle that helps it ring. You play with your fingertips and palms, and you can slide your hand on the big drum to make it go wooo!',
  'Tabla players learn by saying the sounds out loud first, called bols: dha, dhin, ta, na, tirakita! If you can say the rhythm, you can play it. Some tabla players speak a whole fast rhythm out loud before playing it, and the audience cheers!',
  'The beats go round and round in a circle, called a tala. A favourite one, teental, has sixteen beats. Listeners clap and wave their hands to keep count, and everyone smiles when the circle comes back to the first beat, called sam.',
  'Ravi Shankar was a famous sitar player who played all over the world and taught lots of musicians, even rock stars like George Harrison of the Beatles. In India, students learn from their teachers, called gurus, by listening and copying for many, many years.',
  'Here’s the surprise: musicians make up a lot of the music as they play, inside the raga’s rules. Not every note has to be perfect. Every note has to be listened to. My horn feels lighter already. Let’s play a calm night raga. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. I’m a very good listener, but I want every note I play to be perfect. If one goes a tiny bit wrong, my horn droops and I don’t want to play anymore. Today, let’s listen to the music of India, where listening closely is the most important skill of all. Shh!',
  'India’s classical music is very, very old. Its roots go back thousands of years, to ancient chanted songs. In the north of India, it’s called Hindustani music, and in the south, Carnatic music. They share big ideas, like ragas and rhythm cycles, but use different instruments and styles.',
  'This is a sitar. It has a long wooden neck, curved metal bars called frets that can be moved, and a big round body made from a dried gourd, a kind of pumpkin. You pluck it with a little wire pick worn on your finger, and pull the strings sideways to make notes bend and slide like a singing voice.',
  'Here’s a magic trick: underneath, the sitar has a whole row of extra strings that are never plucked. When the top strings play, these hidden strings ring along all by themselves, because they’re tuned to the same notes. They’re called sympathetic strings, and they make the sitar shimmer like a halo of sound!',
  'A raga is a set of notes with its own feeling, like a colour or a mood. Some ragas are for early morning, some are for the evening, and some, like Raga Megh Malhar, are linked with the monsoon rains! A musician picks the raga that fits the time, then slowly explores it, note by note, before the drums come in.',
  'These two drums are called tabla. The small one, for the right hand, is wood, and the big one, for the left hand, is metal or clay. Each has a black circle in the middle, made from a special paste, that helps it ring with a clear note. You play with your fingertips and palms, and you can slide your wrist on the big drum to make it go wooo!',
  'Tabla players learn by saying the sounds out loud first, called bols: dha, dhin, ta, na, tirakita! If you can say the rhythm, you can play it. Some tabla players speak a whole lightning-fast rhythm out loud before playing it on the drums, and the audience cheers!',
  'The beats go round and round in a circle, called a tala. A favourite one, teental, has sixteen beats in four groups of four. Listeners clap and wave their hands to keep count, and everyone smiles when the circle comes back to the first beat, called sam, sometimes with a big flourish.',
  'Ravi Shankar was a famous sitar player who played all over the world and taught lots of musicians, even rock stars like George Harrison of the Beatles. In India, students learn from their teachers, called gurus, by listening and copying for many, many years. Practice isn’t about never making mistakes. It’s about listening.',
  'Here’s the surprise: musicians make up a lot of the music as they play, inside the raga’s rules, like having a conversation. Not every note has to be perfect. Every note has to be listened to. My horn feels lighter already. Let’s play a calm night raga together. Goodnight, {name}.',
];

export default {
  id: 'sitar-and-tabla-of-india',
  title: 'Sitar and Tabla of India',
  mood: 'daytime',
  genre: 'learnMusic',
  blurb:
    'Opal the unicorn wants every note to be perfect, so he and {name} listen to India’s classical music: a long-necked sitar with strings that sing by themselves, ragas for mornings and rainy days, two little tabla drums you can say out loud (dha, dhin, na!), rhythm circles, and musicians who make up music as they play.',
  lesson:
    'True facts: Indian classical music has roots thousands of years old, with Hindustani (north) and Carnatic (south) traditions; the sitar has a long neck, movable curved frets and a gourd body, is played with a wire finger pick, and has sympathetic strings that ring on their own; a raga is a set of notes with its own mood, and some are linked to times of day or the monsoon; the tabla is a pair of drums (a wooden right-hand drum and a metal or clay left-hand drum), each with a black paste circle; players learn rhythms by speaking bols such as dha, dhin, ta and na; a tala is a rhythm cycle such as 16-beat teental, returning to sam; Ravi Shankar took the sitar around the world and taught George Harrison; musicians improvise within the raga. Also: listening matters more than perfection.',
  artStyle:
    'Graceful, glowing music picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at a calm evening), with a marigold-and-dusk palette: marigold orange, saffron yellow, peacock blue, deep plum and warm teak brown, with a little paisley-and-note border. Opal is a small white unicorn with a pearly mane and a horn that droops when he worries about mistakes and lifts when he relaxes. Musicians are shown with warmth and dignity in their own clothes, sitting on rugs to play. The pages show Opal stopping mid-note, an old temple courtyard, a sitar with its long neck and gourd body, hidden strings shimmering, a sunrise and a rain cloud for different ragas, a pair of tabla with black circles, speech bubbles saying dha and dhin, a circle of sixteen beats, a teacher and student practising, and Opal and the child listening to a night raga under the stars.',
  scenes: [
    'Opal the unicorn with a drooping horn after a wrong note, a little bell beside him; the child sitting and listening.',
    'An old courtyard in India at sunrise, musicians sitting on a rug, flowers and lamps around them.',
    'A sitar up close: a long wooden neck, curved frets and a big round body made from a gourd, a wire pick on a finger.',
    'Hidden strings under the sitar’s neck shimmering with little sparkles as the top strings are plucked.',
    'Three little scenes for ragas: a sunrise, a glowing evening and a monsoon rain cloud over green fields.',
    'A pair of tabla drums, one small wooden and one big metal, each with a black circle, fingers tapping.',
    'Speech bubbles floating up saying dha, dhin, ta and na, the child saying them out loud with Opal.',
    'A big circle of sixteen beats like a clock, listeners clapping and waving, a star on the first beat.',
    'A smiling teacher and a young student practising sitar together on a rug, many years of practice books beside them.',
    'Opal and the child under a starry sky, listening to a calm night raga, Opal’s horn lifted and glowing softly.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Which raga should {name} ask the sitar player for: a bright morning raga, or a dreamy rainy-day raga?',
      options: [
        {
          icon: '🌅',
          label: 'Morning raga',
          line: '{name} asks for a bright morning raga. The sitar sings, and a tabla player sits down to join in.',
        },
        {
          icon: '🌧️',
          label: 'Rainy-day raga',
          line: '{name} asks for a dreamy rainy-day raga. The sitar sings, and a tabla player sits down to join in.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which tabla sound should {name} say first: a big DHA, or a tiny na?',
      options: [
        {
          icon: '🥁',
          label: 'Big DHA',
          line: '{name} says DHA and plays it. Now, can we count it round in a circle?',
        },
        {
          icon: '🤏',
          label: 'Tiny na',
          line: '{name} says na and taps it. Now, can we count it round in a circle?',
        },
      ],
    },
  ],
  voice: 'cool-and-calm',
  touches: ['slow-down', 'oops-to-wow', 'talks-to-reader'],
} satisfies StarterStory;
