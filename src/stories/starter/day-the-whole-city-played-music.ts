import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Music everywhere!',
  'Drums! Horns! Guitars!',
  'Chloé’s little band.',
  'Too loud! Can’t hear!',
  'Bang! Toot! Twang!',
  'What a racket!',
  'Oh, Chloé.',
  '{name} hears bells.',
  'Ding, dang, dong!',
  'Everyone sings!',
  'One big song.',
  'Awoo, Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Chloé in France. It’s the longest day of summer, and today the whole city plays music!',
  'There are bands on every street. They play drums and trumpets and guitars. Anyone can play! Chloé has a little band too.',
  'Chloé and her friends play a song by the bakery.',
  'But nobody can hear them. The other bands are much too loud!',
  'Each band plays its own song. They all want to be the loudest! Lumi covers both ears.',
  'Now it’s just noise. Nobody can hear any song at all!',
  '“Nobody can hear us,” says Chloé. She stops playing.',
  'Then {name} hears the bells at the church. Ding, dang, dong!',
  '“Ding, dang, dong” is part of a song that everyone in France knows! Chloé starts to sing it.',
  'One band hears her and plays it too. Then the next band does. Soon every band plays the same song!',
  'Now it isn’t noise. The whole street sings together. It’s beautiful!',
  'Lumi sings too. Ding, dang, AWOO!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In France, on June 21, the longest day of summer, there’s the Fête de la Musique. On this day, the whole city plays music!',
  'There are drums, trumpets, guitars, accordions and singers on every street corner, and anyone can join in.',
  'Chloé and her friends have a little band with a recorder, a tambourine and a toy piano. They play on the corner by the bakery.',
  'But nobody can hear them! The rock band next door is too loud, and so is the brass band across the street.',
  'Every band plays a different song, louder and louder. Bang! Toot! Twang! Lumi covers both ears.',
  'It’s a big, noisy jumble of music, and nobody can hear anything at all.',
  '“Nobody can hear our song,” says Chloé, putting down her recorder.',
  'Then {name} hears something. Over all the noise, the church bells ring out: ding, dang, dong!',
  '“Ding, dang, dong” is in a song everyone in France knows: “Frère Jacques”! Chloé starts singing it, loud and clear.',
  'The accordion player hears it and joins in. Then the brass band. Then the rock band! One by one, every band plays the same song.',
  'The whole street sings together, in a round, each group starting after the last. It sounds beautiful!',
  'Then Lumi joins in too, with a big, happy howl. Ding, dang, AWOO! Everyone laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In France, on June 21, the longest day of summer, there’s the Fête de la Musique, a music festival. On this day, the whole city plays music, all day and into the night!',
  'There are drums, trumpets, guitars, accordions and singers on every street corner. Big bands and little bands, and anyone can join in.',
  'Chloé and her friends have a little band with a recorder, a tambourine and a toy piano. They set up on the corner by the bakery, ready to play.',
  'But nobody can hear them! The rock band next door is too loud, and so is the brass band across the street, with its giant tuba.',
  'Every band plays a different song, louder and louder, trying to be heard. Bang! Toot! Twang! Oompah! Lumi covers both ears with both paws.',
  'It’s a big, noisy jumble of music, and nobody can hear any song at all. People in the street start to frown.',
  '“Nobody can hear our song,” says Chloé, putting down her recorder.',
  'Then {name} hears something. Over all the noise, from high up in the old church tower, the bells ring out: ding, dang, dong!',
  '“Ding, dang, dong” is in a song everyone in France knows: “Frère Jacques”! Chloé starts singing it, loud and clear, and her band plays along.',
  'The accordion player hears it and joins in. Then the brass band, with the tuba going oompah. Then even the rock band! One by one, every band plays the same song.',
  'The whole street sings together, in a round, each group starting after the last, like waves. It sounds beautiful, and people dance in the street!',
  'Then Lumi joins in too, with a big, happy howl. Ding, dang, AWOO! Everyone laughs and claps for the furry singer.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In France, on June 21, the longest day of summer, there’s the Fête de la Musique, a big music festival. On this day, the whole city plays music, all day long and late into the warm night!',
  'There are drums, trumpets, guitars, accordions and singers on every street corner. Big bands and little bands, grown-ups and kids, and anyone can join in for free.',
  'Chloé and her friends have a little band with a recorder, a tambourine and a toy piano. They set up on the corner by the bakery, under a striped awning, ready to play.',
  'But nobody can hear them! The rock band next door is too loud, and so is the brass band across the street, with its giant shiny tuba.',
  'Every band plays a different song, louder and louder, trying to be heard over the others. Bang! Toot! Twang! Oompah! Lumi covers both ears with both paws.',
  'It’s a big, noisy jumble of music, and nobody can hear any song at all. People in the street start to frown and wander away.',
  '“Nobody can hear our song,” says Chloé, putting down her recorder. “What’s the point of a music day if nobody can hear the music?”',
  'Then {name} hears something. Over all the noise, from high up in the old stone church tower, the bells ring out: ding, dang, dong!',
  '“Ding, dang, dong” is in a song that everyone in France knows: “Frère Jacques”! Chloé starts singing it, loud and clear, and her band plays along.',
  'The accordion player hears it and joins in. Then the brass band, with the tuba going oompah. Then even the rock band! One by one, every band on the street plays the same song.',
  'The whole street sings together, in a round, each group starting a little after the last, like waves on the sea. It sounds beautiful, and people dance in the street!',
  'Then Lumi joins in too, with a big, happy howl in all the wrong places. Ding, dang, AWOO! Everyone laughs and claps for the furry singer.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In France, on June 21, the longest day of summer, there’s the Fête de la Musique, a big music festival. On this day, the whole city plays music, all day long and late into the warm summer night!',
  'There are drums, trumpets, guitars, accordions and singers on every street corner. Big bands and little bands, grown-ups and kids, and anyone can join in for free, whether they’re very good or just beginning.',
  'Chloé and her friends have a little band with a recorder, a tambourine and a toy piano with a few missing keys. They set up on the corner by the bakery, under a striped awning, ready to play.',
  'But nobody can hear them! The rock band next door is too loud, and so is the brass band across the street, with its giant shiny tuba.',
  'Every band plays a different song, louder and louder, trying to be heard over the others. Bang! Toot! Twang! Oompah! Lumi covers both ears with both paws, and a pigeon flies away in a hurry.',
  'It’s a big, noisy jumble of music, and nobody can hear any song at all. People in the street start to frown, cover their ears and wander away.',
  '“Nobody can hear our song,” says Chloé, putting down her recorder. “What’s the point of a music day if nobody can hear any music?”',
  'Then {name} hears something. Over all the noise, from high up in the old stone church tower, the bells ring out for six o’clock: ding, dang, dong!',
  '“Ding, dang, dong” is in a song that everyone in France knows: “Frère Jacques”! Chloé starts singing it, loud and clear, and her band plays along on recorder, tambourine and toy piano.',
  'The accordion player hears it and joins in. Then the brass band, with the tuba going oompah. Then even the rock band, with a big guitar twang! One by one, every band on the street plays the same song.',
  'The whole street sings together, in a round, each group starting a little after the last, like waves rolling across the sea. It sounds beautiful, and people dance and twirl in the street!',
  'Then Lumi joins in too, with a big, happy howl in all the wrong places. Ding, dang, AWOO! Everyone laughs and claps, and the rock band gives Lumi a little bow.',
];

export default {
  id: 'day-the-whole-city-played-music',
  title: 'The Day the Whole City Played Music',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At the Fête de la Musique in France, the whole city plays music in the streets. But Chloé’s little band can’t be heard, because every band is playing a different song!',
  lesson: 'Things sound better, and feel better, when we play together.',
  artStyle:
    'Lively, colorful French picture-book art with loose gouache and summer evening light: a city street in France with stone buildings, iron balconies, flower boxes and a bakery with a striped awning, an old church tower with bells, bands on every corner (a rock band with guitars, a brass band with a big shiny tuba, an accordion player), children with a recorder, a tambourine and a toy piano, people dancing in the street. Joyful, noisy and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A city street full of music on the longest day of summer.',
    'Drums, trumpets, guitars and accordions on every corner.',
    'Chloé’s little band by the bakery.',
    'A loud rock band and a brass band with a big tuba.',
    'Bands playing over each other; Lumi covering both ears.',
    'People frowning and wandering away.',
    'Chloé putting down her recorder.',
    'Church bells ringing in the old tower.',
    'Chloé singing loud and clear.',
    'Every band joining in the same song.',
    'The whole street singing and dancing.',
    'Lumi howling happily; the rock band bowing.',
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
      ask: 'What should {name} play in Chloé’s band: the jingly tambourine, or the toy piano?',
      options: [
        {
          icon: '🪘',
          label: 'Tambourine',
          line: '{name} picks up the tambourine. Jingle, jingle, shake!',
        },
        {
          icon: '🎹',
          label: 'Toy piano',
          line: '{name} sits at the toy piano. Plink, plink, plonk!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help the band be heard: play even louder, or move to a quiet street?',
      options: [
        {
          icon: '📢',
          label: 'Louder',
          line: '{name} plays louder. But the tuba just plays louder too!',
        },
        {
          icon: '🚶',
          label: 'A quiet street',
          line: '{name} looks for a quiet street, but every street is full of music today.',
        },
      ],
    },
  ],
} satisfies StarterStory;
