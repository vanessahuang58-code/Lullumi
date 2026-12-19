import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about instruments from around the world, guided by the
// Moonmoths, Dot, Dash and Dusk, three sisters who want to be seen one by
// one, not as a bunch: instruments can be hit, blown, or plucked and bowed;
// the didgeridoo of Aboriginal Australians is a long wooden tube hollowed out
// by termites, played with buzzing lips and circular breathing; the Chinese
// guzheng is a zither with many strings over a long wooden board, played for
// more than two thousand years; panpipes of the Andes mountains are tubes of
// different lengths, short for high notes and long for low; the mbira of
// Zimbabwe has metal keys plucked with the thumbs, often set inside a gourd
// to sound louder; the ukulele grew from small guitars brought to Hawaii by
// Portuguese workers from Madeira in 1879, and its name is often said to mean
// "jumping flea"; bagpipes are played in Scotland and many other countries,
// with a bag of air squeezed under the arm and drones that hum; in a band or
// orchestra, every different sound has its own part.
//
// Facts checked against: Smithsonian Folkways and the Smithsonian National
// Museum of the American Indian; National Museum of Australia, "Didjeridu";
// The Metropolitan Museum of Art, "Zheng," "Siku," "Mbira" and "Ukulele";
// Britannica, "bagpipe" and "ukulele."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Dot! I’m Dash! I’m Dusk!',
  'Hit! Blow! Pluck!',
  'Buzz! A long, long tube!',
  'Plink! So many strings!',
  'Toot! Little pipes!',
  'Thumbs go plink!',
  'Strum! Four strings!',
  'Squeeze! Hummm!',
  'All together! A band!',
  'My own sound! Night, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Dot. I’m Dash. And I’m Dusk. We’re the Moonmoths! We’re not the same. Let’s find different sounds!',
  'You can hit some instruments, blow some, and pluck some. Dot hits, Dash blows, Dusk plucks!',
  'In Australia, people play the didgeridoo. It’s a long wooden tube. Buzz your lips! Brrrr!',
  'In China, people play the guzheng. It has lots of strings on a long wooden board. Plink!',
  'In the mountains of South America, people play panpipes. Short pipes are high. Long pipes are low!',
  'In Zimbabwe, people play the mbira. You pluck little metal keys with your thumbs. Plink, plonk!',
  'In Hawaii, people play the ukulele. It has four strings. Strum, strum!',
  'In Scotland, people play bagpipes. Squeeze the bag, and it hums and sings!',
  'When different instruments play together, they make a band. Every sound has its own part!',
  'Every instrument is different, and so are we! Dot, Dash and Dusk say goodnight, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Dot. I’m Dash. And I’m Dusk. We’re the Moonmoths! People mix us up all the time, but we’re three different moths. Dot is bouncy, Dash is speedy, and Dusk is dreamy. Let’s fly around the world and find instruments that are all different too!',
  'Instruments come in families. Some you hit, like drums. Some you blow, like flutes. Some you pluck or bow, like guitars and violins. Dot loves hitting, Dash loves blowing, and Dusk loves plucking!',
  'In Australia, Aboriginal people have played the didgeridoo for a very, very long time. It’s a long wooden tube, hollowed out by termites! You buzz your lips into it. Brrrrr!',
  'In China, people have played the guzheng for more than two thousand years. It has lots of strings stretched over a long wooden board. Plink, plink! It sounds like flowing water.',
  'In the Andes mountains of South America, people play panpipes. They’re a row of tubes tied together. You blow across the top. Short pipes sing high. Long pipes sing low!',
  'In Zimbabwe, people play the mbira. It has little metal keys on a wooden board, and you pluck them with your thumbs. Some sit inside a big gourd to sound louder. Plink, plonk!',
  'In Hawaii, people play the ukulele, a little guitar with four strings. Its name is often said to mean “jumping flea,” because fingers jump about when you play. Strum, strum!',
  'In Scotland, people play bagpipes. You blow into a bag, squeeze it under your arm, and the pipes hum and sing at the same time. Hummmm!',
  'When lots of different instruments play together, they make a band or an orchestra. Every instrument has its own part. If one were missing, you’d notice!',
  'Every instrument is different, and that’s what makes the music beautiful. Dot, Dash and Dusk are different too. Can you tell us apart now? Goodnight, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Dot. I’m Dash. And I’m Dusk. We’re the Moonmoths! People mix us up all the time and just call us “the moths,” but we’re three different moths. Dot is bouncy and has spots, Dash is speedy and has stripes, and Dusk is dreamy and has swirls. Let’s fly around the world and find instruments that are all different too!',
  'Instruments come in families. Some you hit or shake, like drums and maracas. Some you blow, like flutes and trumpets. Some you pluck or bow, like guitars and violins. Dot loves hitting, Dash loves blowing, and Dusk loves plucking. See? Different!',
  'In Australia, Aboriginal people have played the didgeridoo for a very, very long time. It’s a long wooden tube made from a tree branch hollowed out by termites! You buzz your lips into it, and it drones. Brrrrr! Skilled players breathe in through their nose while they keep blowing, so the sound never stops.',
  'In China, people have played the guzheng for more than two thousand years. It has lots of strings stretched over a long, curved wooden board, with little bridges under each string. Players pluck with finger picks. Plink, plink! It can sound like flowing water or falling rain.',
  'In the Andes mountains of South America, in places like Peru and Bolivia, people play panpipes. They’re a row of tubes, often made of cane, tied together. You blow across the top, like blowing over a bottle. Short pipes sing high. Long pipes sing low!',
  'In Zimbabwe, people play the mbira. It has little metal keys on a wooden board, and you pluck them with your thumbs. Some are placed inside a big gourd to make them sound louder. Plink, plonk! The mbira is played at special family gatherings.',
  'In Hawaii, people play the ukulele, a little guitar with four strings. It grew from small guitars that Portuguese workers brought to Hawaii long ago. Its name is often said to mean “jumping flea,” because fingers jump about so quickly when you play. Strum, strum!',
  'In Scotland, people play bagpipes, and lots of other countries have bagpipes too. You blow into a bag, squeeze it under your arm, and the pipes play a tune while the long drones hum the same note all the time. Hummmm!',
  'When lots of different instruments play together, they make a band or an orchestra. The drums keep the beat, the flutes sing high, and the strings fill in the middle. Every instrument has its own part. If one were missing, you’d notice!',
  'Every instrument is different, and that’s what makes the music beautiful. Dot, Dash and Dusk are different too. Spots, stripes and swirls! Can you tell us apart now? Goodnight from all three of us, one at a time: goodnight, goodnight, goodnight, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Dot. I’m Dash. And I’m Dusk. We’re the Moonmoths! People mix us up all the time and just call us “the moths,” but we’re three different moths. Dot is bouncy and has spots, Dash is speedy and has stripes, and Dusk is dreamy and has swirls. Let’s fly around the world and find instruments that are all different, just like us!',
  'Instruments come in families. Percussion instruments you hit or shake, like drums and maracas. Wind instruments you blow, like flutes and trumpets. String instruments you pluck or bow, like guitars and violins. Dot loves percussion, Dash loves wind, and Dusk loves strings. See? Different!',
  'In Australia, Aboriginal people have played the didgeridoo for a very, very long time. It’s a long wooden tube made from a eucalyptus branch hollowed out by termites! You buzz your lips into it, and it drones. Brrrrr! Skilled players breathe in through their nose while they keep blowing, called circular breathing, so the sound never stops.',
  'In China, people have played the guzheng for more than two thousand years. It has lots of strings stretched over a long, curved wooden board, with little movable bridges under each string. Players pluck with finger picks and press the strings to bend the notes. Plink, plink! It can sound like flowing water or falling rain.',
  'In the Andes mountains of South America, in places like Peru and Bolivia, people play panpipes, called siku. They’re a row of tubes, often made of cane, tied together. You blow across the top, like blowing over a bottle. Short pipes sing high, and long pipes sing low. Sometimes two players share the notes, taking turns!',
  'In Zimbabwe, people play the mbira. It has little metal keys on a wooden board, and you pluck them with your thumbs and a finger. Some are placed inside a big gourd to make them sound louder. Plink, plonk! The mbira is played at special family gatherings, and its music goes round and round.',
  'In Hawaii, people play the ukulele, a little guitar with four strings. It grew from small guitars that Portuguese workers from the island of Madeira brought to Hawaii in 1879. Its name is often said to mean “jumping flea,” because fingers jump about so quickly when you play. Strum, strum!',
  'In Scotland, people play bagpipes, and lots of other countries, from Ireland to Spain to India, have bagpipes too. You blow into a bag, squeeze it under your arm, and one pipe plays a tune while the long drones hum the same note all the time. Hummmm!',
  'When lots of different instruments play together, they make a band or an orchestra. The drums keep the beat, the flutes sing high, and the strings fill in the middle. Every instrument has its own part. If one were missing, you’d notice, even if it was the quietest one!',
  'Every instrument is different, and that’s what makes the music beautiful. Dot, Dash and Dusk are different too. Spots, stripes and swirls! Bouncy, speedy and dreamy! Can you tell us apart now? Goodnight from all three of us, one at a time: goodnight, goodnight, goodnight, {name}!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Dot. I’m Dash. And I’m Dusk. We’re the Moonmoths! People mix us up all the time and just call us “the moths,” as if we were one moth in three pieces. But we’re three different moths. Dot is bouncy and has spots, Dash is speedy and has stripes, and Dusk is dreamy and has swirls. Let’s fly around the world and find instruments that are all different, just like us!',
  'Instruments come in families. Percussion instruments you hit or shake, like drums and maracas. Wind instruments you blow, like flutes and trumpets. String instruments you pluck or bow, like guitars and violins. Every instrument makes something wiggle, called a vibration, which makes the sound. Dot loves percussion, Dash loves wind, and Dusk loves strings. See? Different!',
  'In Australia, Aboriginal people have played the didgeridoo for a very, very long time. It’s a long wooden tube made from a eucalyptus branch hollowed out by termites! You buzz your lips into it, and it drones. Brrrrr! Skilled players breathe in through their nose while they keep blowing out, called circular breathing, so the sound never stops. Some can copy animal calls on it.',
  'In China, people have played the guzheng for more than two thousand years. It has lots of strings, often twenty-one, stretched over a long, curved wooden board, with little movable bridges under each string. Players pluck with finger picks and press the strings to bend the notes. Plink, plink! It can sound like flowing water or falling rain.',
  'In the Andes mountains of South America, in places like Peru and Bolivia, people play panpipes, called siku. They’re a row of tubes, often made of cane, tied together. You blow across the top, like blowing over a bottle. Short pipes sing high, and long pipes sing low. Often two players share the notes between them, taking turns, so the tune only works if they listen to each other!',
  'In Zimbabwe, the Shona people play the mbira. It has little metal keys on a wooden board, and you pluck them with your thumbs and a finger. Some are placed inside a big gourd to make them sound louder, and bottle tops add a buzzy sizzle. Plink, plonk! The mbira is played at special family gatherings, and its music goes round and round.',
  'In Hawaii, people play the ukulele, a little guitar with four strings. It grew from small guitars that Portuguese workers from the island of Madeira brought to Hawaii in 1879. Hawaii’s king, Kalākaua, loved it. Its name is often said to mean “jumping flea,” because fingers jump about so quickly when you play. Strum, strum!',
  'In Scotland, people play bagpipes, and lots of other countries, from Ireland to Spain to India, have bagpipes too. You blow into a bag, squeeze it under your arm, and one pipe, called the chanter, plays a tune while the long drones hum the same note all the time. Hummmm! Bagpipes are loud enough to hear across a valley.',
  'When lots of different instruments play together, they make a band or an orchestra. The drums keep the beat, the flutes sing high, and the strings fill in the middle. Every instrument has its own part, written just for it. If one were missing, you’d notice, even if it was the quietest one!',
  'Every instrument is different, and that’s what makes the music beautiful. Dot, Dash and Dusk are different too. Spots, stripes and swirls! Bouncy, speedy and dreamy! We love being a team, and we love being seen one by one. Can you tell us apart now? Goodnight from all three of us, one at a time: goodnight, goodnight, goodnight, {name}!',
];

export default {
  id: 'instruments-around-the-world',
  title: 'Instruments Around the World',
  mood: 'daytime',
  genre: 'learnMusic',
  blurb:
    'The Moonmoths, Dot, Dash and Dusk, are tired of being mixed up, so they fly {name} around the world to meet instruments that are all different too: the didgeridoo, the guzheng, Andean panpipes, the thumb-plucked mbira, the “jumping flea” ukulele and Scottish bagpipes, until they all play together in one band.',
  lesson:
    'True facts: instruments can be grouped as percussion (hit or shake), wind (blow) and strings (pluck or bow), and all make sound by vibrating; Aboriginal Australians play the didgeridoo, a eucalyptus branch hollowed by termites, often using circular breathing; the Chinese guzheng is a zither with many strings and movable bridges, over two thousand years old; Andean panpipes (siku) have short pipes for high notes and long pipes for low, often shared between two players; the Shona mbira of Zimbabwe has metal keys plucked with the thumbs, often in a gourd resonator; the ukulele grew from small guitars brought to Hawaii by Madeiran workers in 1879, and its name is popularly said to mean “jumping flea”; bagpipes have a chanter and drones and are played in Scotland and many other countries; in an orchestra each instrument has its own part. Also: everyone wants to be seen as themselves.',
  artStyle:
    'Joyful, round-the-world music picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at a starry night), with a world-map palette: ocean blue, sunset orange, jade green, earthy red and moonlight silver, with a little border of tiny instruments. The Moonmoths are three small, soft, glowing moths who are easy to tell apart: Dot is bouncy with round spots, Dash is speedy with stripes, and Dusk is dreamy with swirls. Each page shows one country and one instrument, with players drawn with warmth and dignity in their own surroundings: a didgeridoo in the red Australian outback, a guzheng by a misty Chinese lake, panpipes high in the Andes, an mbira in a gourd in Zimbabwe, a ukulele on a Hawaiian beach, bagpipes on green Scottish hills, then all the instruments together in one big band under the stars.',
  scenes: [
    'The three Moonmoths, Dot with spots, Dash with stripes and Dusk with swirls, waving to the child under a big moon.',
    'Three instrument families: a drum for Dot, a flute for Dash and a guitar for Dusk, each moth beside her favourite.',
    'A didgeridoo player in the red Australian outback, a long wooden tube with dot patterns, sound buzzing out.',
    'A guzheng with many strings beside a misty lake in China, a player plucking, notes floating like ripples.',
    'Panpipes made of cane tubes high in the Andes mountains, a llama nearby and snowy peaks behind.',
    'An mbira with metal keys set inside a big round gourd in Zimbabwe, thumbs plucking, a family gathering nearby.',
    'A ukulele player strumming on a sunny Hawaiian beach, palm trees and waves behind.',
    'A bagpiper on green Scottish hills, the bag squeezed under the arm and long drones humming.',
    'All the instruments from the journey playing together in one big band, each one clearly different.',
    'The three Moonmoths glowing one by one under the stars, the child waving goodnight to each of them.',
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
      ask: 'Which Moonmoth should {name} play with first: Dot with a drum, or Dash with a flute?',
      options: [
        {
          icon: '🥁',
          label: 'Dot and a drum',
          line: '{name} drums with Dot. Boom, boom! Then off we fly to a very long, very old instrument.',
        },
        {
          icon: '🪈',
          label: 'Dash and a flute',
          line: '{name} toots a flute with Dash. Toot, toot! Then off we fly to a very long, very old instrument.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which instrument should {name} play in the world band: the ukulele, or the panpipes?',
      options: [
        {
          icon: '🪕',
          label: 'Ukulele',
          line: '{name} picks up the ukulele. Strum, strum! Now everyone joins in together.',
        },
        {
          icon: '🎶',
          label: 'Panpipes',
          line: '{name} picks up the panpipes. Toot, toot! Now everyone joins in together.',
        },
      ],
    },
  ],
  voice: 'pals-dialogue',
  touches: ['collect-them', 'opposite-pals', 'talks-to-reader'],
} satisfies StarterStory;
