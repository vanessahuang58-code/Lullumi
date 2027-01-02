import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pat, pat! Fiesta!',
  'Ta-ta-taaa! CRUNCH!',
  'Clap, clap! Stomp, stomp!',
  'Taco! CRUNCH!',
  'FREEZE! …CRUNCH.',
  'Sad little Tito.',
  '{name} hears it!',
  'Shake, shake, CRUNCH!',
  'Dance, dance, dance!',
  'FREEZE! CRUNCH! Go!',
  'Doña Chela sings! So LOUD!',
  'Tito, in the band!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a big street party in Mexico. Doña Chela is making tacos. Pat, pat! She pats the dough flat with her hands, and she sings.',
  'Ta-ta-taaa! Here comes a band with trumpets! Tito the taco is so excited! When he’s excited, he goes CRUNCH! And he rolls right off the plate.',
  'Tito wants to follow the band. {name}, Lumi and Doña Chela follow Tito. Clap, clap! Stomp, stomp!',
  'Tito wants to play in the band too! When I say “Taco,” you say “CRUNCH!” Taco! CRUNCH! But the band doesn’t like it. He’s too crunchy!',
  'The music stops. FREEZE! Nobody moves. Tito tries to be very quiet. But he can’t. CRUNCH!',
  'Now Tito is sad. He sits down by the fountain. “I crunch all the time,” he says. “I’m too loud to be in a band.”',
  'But {name} listens to him. The big guitar goes BOOM, and Tito goes CRUNCH. BOOM-crunch! BOOM-crunch! He’s right on the beat, just like a drum!',
  '{name} shakes the maracas. Tito crunches too. Shake, shake, CRUNCH! Shake, shake, CRUNCH! It sounds so good! Clap with them!',
  'Now the band wants to play with Tito! He crunches, and they all play along. Everyone dances! Wiggle, spin and stomp!',
  'FREEZE! The music stops, and nobody moves. Then Tito crunches on purpose. CRUNCH! And the band starts to play again!',
  'Doña Chela sings too. She’s very loud and a little bit silly. But nobody minds. It’s a party!',
  'Now Tito is in the band. He has his own tiny hat, and he sits on top of the big guitar. CRUNCH!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Pat, pat, pat! At a street fiesta in Mexico City, Doña Chela presses fresh corn tortillas and hums very loudly. Paper flags flutter overhead.',
  'Ta-ta-taaa! A mariachi band marches past. Tito the little taco gets so excited that he goes CRUNCH, and rolls right off the plate!',
  'Clap, clap! Stomp, stomp! Follow the band! Tito the taco is the crunchiest in the land! Behind Tito come {name}, Lumi and Doña Chela.',
  'Tito wants to join the band. Let’s help him sing! When I say “Taco,” you say “CRUNCH!” Taco! CRUNCH! But the violins frown. Too crunchy!',
  'At the plaza fountain, the music suddenly stops. FREEZE! Everyone freezes like statues. Tito freezes too, except… CRUNCH. Oh, Tito.',
  'Tito sits on the edge of the fountain. “I crunch when I’m happy. I crunch when I’m nervous. I’m too crunchy for a band.”',
  'But {name} has been listening. Every crunch lands exactly on the boom of the big guitarrón. BOOM-crunch! BOOM-crunch! Tito has rhythm!',
  '{name} shakes the maracas, and Tito crunches along. Shake, shake, CRUNCH! Shake, shake, CRUNCH! Clap with them!',
  'The band starts a new song, and Tito keeps the beat. Dance break! Wiggle your shoulders! Spin around! Stomp your feet!',
  'The music stops. FREEZE! Everyone freezes. This time, Tito crunches on purpose: CRUNCH! And the whole band starts again!',
  'Doña Chela sings along, very loud and very wobbly. The trumpets smile. At a fiesta, the loudest singer is always welcome.',
  'Now Tito wears a tiny sombrero and rides on the guitarrón. Clap, clap! Stomp, stomp! Follow the band! Tito the taco is the crunchiest in the land!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Pat, pat, pat! At a street fiesta in Mexico City, Doña Chela presses fresh corn tortillas and cooks them on a hot, flat pan. She hums very loudly, and not quite in tune. Paper flags of pink and green flutter overhead.',
  'Ta-ta-taaa! A mariachi band marches past in wide sombreros and suits with shiny silver buttons. Tito, the littlest corn taco on the plate, gets so excited that he goes CRUNCH, and rolls right off!',
  'Clap, clap! Stomp, stomp! Follow the band! Tito the taco is the crunchiest in the land! Down the street rolls Tito, and right behind come {name}, Lumi and Doña Chela, spatula in hand.',
  'Past the market, past towers of mangoes and papayas, Tito tries to sing with the band. Help him! When I say “Taco,” you say “CRUNCH!” Taco! CRUNCH! Taco! CRUNCH! But the violins frown. Too crunchy!',
  'At the plaza fountain, the music suddenly stops. “FREEZE!” Everyone freezes like statues, even the pigeons. Tito freezes too, as hard as he can, except… CRUNCH. Everyone turns to look. Oh, Tito.',
  'Tito sits on the edge of the fountain. “I crunch when I’m happy,” he sighs. “I crunch when I’m nervous. I even crunch when I’m sad.” CRUNCH. “See? I’m too crunchy for a band.”',
  'But {name} has been listening carefully. Every crunch lands exactly on the boom of the guitarrón, the giant guitar with the deep, round voice. BOOM-crunch! BOOM-crunch! “Tito,” says {name}, “you’ve got rhythm!”',
  '{name} shakes a pair of maracas from the market stall, and Tito crunches along. Shake, shake, CRUNCH! Shake, shake, CRUNCH! Can you clap it too? Clap, clap, CLAP!',
  'The band starts a brand-new song, and this time Tito keeps the beat. Dance break! Wiggle your shoulders! Spin around! Stomp your feet like the dancers in the plaza! Lumi twirls until everything looks wobbly.',
  'The music stops. “FREEZE!” Everyone freezes. Then Tito crunches, on purpose this time: CRUNCH! It’s the signal! The trumpets blast, the violins sing, and the whole plaza starts dancing again!',
  'Doña Chela sings along, very loud and very wobbly, and nobody minds one bit. The trumpets smile at her. At a fiesta, the loudest singer is always welcome, and so is the crunchiest taco.',
  'Now Tito wears a tiny sombrero and rides on top of the guitarrón, the band’s newest member. Clap, clap! Stomp, stomp! Follow the band! Tito the taco is the crunchiest in the land!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Pat, pat, pat! At a street fiesta in Mexico City, Doña Chela presses balls of corn dough into fresh tortillas and cooks them on a hot, flat pan. She hums very loudly, and not quite in tune. Paper flags of pink and green flutter overhead.',
  'Ta-ta-taaa! A mariachi band marches past in wide sombreros and suits with shiny silver buttons. Tito, the littlest corn taco on the plate, gets so excited that he goes CRUNCH, wobbles, and rolls right off the edge!',
  'Clap, clap! Stomp, stomp! Follow the band! Tito the taco is the crunchiest in the land! Down the street rolls Tito, and right behind come {name}, Lumi and Doña Chela, spatula in hand, still humming.',
  'Past the market, past towers of mangoes, papayas and limes, Tito tries to sing with the band. Help him! When I say “Taco,” you say “CRUNCH!” Taco! CRUNCH! Taco! CRUNCH! But the violins frown. The quiet part was supposed to be quiet.',
  'At the plaza fountain, the music suddenly stops. “FREEZE!” Everyone freezes like statues, even the pigeons, even the balloon seller. Tito freezes too, as hard as he can, except… CRUNCH. Everyone turns to look. Oh, Tito.',
  'Tito sits on the edge of the fountain. “I crunch when I’m happy,” he sighs. “I crunch when I’m nervous. I even crunch when I’m sad.” CRUNCH. “See? There it goes again. I’m just too crunchy for a band.”',
  'But {name} has been listening carefully all along. Every crunch lands exactly on the boom of the guitarrón, the giant guitar with the deep, round voice. BOOM-crunch! BOOM-crunch! “Tito,” says {name}, “that’s not a mistake. That’s rhythm!”',
  '{name} shakes a pair of painted maracas from the market stall, and Tito crunches along. Shake, shake, CRUNCH! Shake, shake, CRUNCH! The guitarrón player raises one eyebrow, then nods. Can you clap it too? Clap, clap, CLAP!',
  'The band starts a brand-new song, and this time Tito keeps the beat. Dance break! Wiggle your shoulders! Spin around! Stomp your feet like the dancers in the plaza! Lumi twirls and twirls until the fountain looks wobbly.',
  'The music stops. “FREEZE!” Everyone freezes. Then Tito crunches, on purpose this time: CRUNCH! It’s the signal! The trumpets blast, the violins sing, and the whole plaza starts dancing again, grandmas and babies too!',
  'Doña Chela sings along, very loud and very wobbly, and nobody minds one bit. The trumpet player even hands her a song sheet. At a fiesta, the loudest singer is always welcome, and so is the crunchiest taco.',
  'Now Tito wears a tiny sombrero and rides on top of the guitarrón, the band’s newest member, in charge of crunching. Clap, clap! Stomp, stomp! Follow the band! Tito the taco is the crunchiest in the land! Shall we sing it once more? CRUNCH!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Pat, pat, pat! At a street fiesta in Mexico City, Doña Chela presses balls of corn dough into fresh tortillas and cooks them on a hot, flat pan called a comal. She hums very loudly, and not quite in tune. Paper flags of pink and green, cut into lacy patterns, flutter overhead.',
  'Ta-ta-taaa! A mariachi band marches past in wide sombreros and suits with rows of shiny silver buttons, playing trumpets, violins and guitars. Tito, the littlest taco dorado on the plate, fried golden and crispy, gets so excited that he goes CRUNCH, wobbles, and rolls right off the edge!',
  'Clap, clap! Stomp, stomp! Follow the band! Tito the taco is the crunchiest in the land! Down the street rolls Tito, and right behind come {name}, Lumi and Doña Chela, spatula in hand, humming louder than ever.',
  'Past the market, past towers of mangoes, papayas and bright green limes, Tito tries to sing with the band. Help him! When I say “Taco,” you say “CRUNCH!” Taco! CRUNCH! Taco! CRUNCH! But the violins frown. The quiet, gentle part of the song was supposed to stay quiet.',
  'At the plaza fountain, the music suddenly stops. “FREEZE!” Everyone freezes like statues, even the pigeons, even the balloon seller with his balloons in the air. Tito freezes too, as hard as a little taco can, except… CRUNCH. Everyone turns to look. Oh, Tito.',
  'Tito sits on the edge of the fountain, his shell drooping. “I crunch when I’m happy,” he sighs. “I crunch when I’m nervous. I even crunch when I’m sad.” CRUNCH. “See? There it goes again. I’m just too crunchy for a band. Bands need quiet people.”',
  'But {name} has been listening carefully all along. Every crunch lands exactly on the boom of the guitarrón, the giant round-backed guitar with the deep, warm voice that keeps the band together. BOOM-crunch! BOOM-crunch! “Tito,” says {name}, “that’s not a mistake. That’s rhythm!”',
  '{name} shakes a pair of painted maracas from the market stall, and Tito crunches along. Shake, shake, CRUNCH! Shake, shake, CRUNCH! The guitarrón player, the biggest man in the band, raises one eyebrow, then gives a tiny nod. Can you clap it too? Clap, clap, CLAP!',
  'The band starts a brand-new song, and this time Tito keeps the beat, crunching right on time. Dance break! Wiggle your shoulders! Spin around! Stomp your heels like the dancers in the plaza! Lumi twirls and twirls until the fountain, the pigeons and the whole sky look wobbly.',
  'The music stops. “FREEZE!” Everyone freezes. Then Tito crunches, on purpose this time, as loud as he likes: CRUNCH! It’s the signal! The trumpets blast, the violins sing, and the whole plaza starts dancing again, grandmas, babies and the balloon seller too!',
  'Doña Chela sings along, very loud and very wobbly, and nobody minds one bit. The trumpet player even hands her a song sheet, upside down, and she sings that too. At a fiesta, the loudest singer is always welcome, and so is the crunchiest taco.',
  'Now Tito wears a tiny sombrero and rides on top of the guitarrón, the band’s newest member, in charge of crunching. Clap, clap! Stomp, stomp! Follow the band! Tito the taco is the crunchiest in the land! Shall we sing it once more, all together? Taco! CRUNCH!',
];

export default {
  id: 'taco-who-followed-the-mariachis',
  title: 'The Taco Who Followed the Mariachis',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'sing-along',
  touches: ['silly-food', 'dance-break'],
  blurb:
    'At a street fiesta in Mexico City, Tito the little taco rolls off his plate to follow a mariachi band. He crunches when he’s happy, nervous or sad, and the band frowns at every crunch, until {name} hears that each one lands right on the beat.',
  lesson: 'The thing that makes you different might be exactly what the band needs.',
  artStyle:
    'Bold, joyful cut-paper collage with painted textures, in hot pink, marigold, turquoise and lime: a sunny Mexico City street strung with lacy cut-paper flags, a tortilla stand with a round flat pan, a market of stacked mangoes and papayas, a stone plaza with a splashing fountain and pigeons. The mariachi band wear wide embroidered sombreros and dark suits with silver buttons, with violins, trumpets and a huge round-backed guitarrón. Tito is a small, crispy, golden-fried corn taco (a taco dorado) with a frilly lettuce collar, round eyes and an open grin; later he wears a tiny sombrero. Doña Chela is a round, cheerful cook in a striped apron, always mid-hum with a spatula. Lumi is a small orange fox with a white-tipped tail. Musical, bouncy and bright, nothing scary.',
  scenes: [
    'A street fiesta under cut-paper flags; Doña Chela pressing tortillas.',
    'The mariachi band marching past; Tito crunching and rolling off the plate.',
    'Tito rolling after the band, {name}, Lumi and Doña Chela behind.',
    'The market stalls; violinists frowning at Tito’s crunch.',
    'The plaza fountain, everyone frozen like statues; one crunch.',
    'Tito drooping on the edge of the fountain.',
    '{name} listening, music notes from the guitarrón and Tito lining up.',
    '{name} shaking painted maracas, Tito crunching along.',
    'A dance break: everyone wiggling and stomping, Lumi twirling.',
    'Everyone frozen mid-dance as Tito crunches the signal.',
    'Doña Chela singing loudly from an upside-down song sheet.',
    'Tito in a tiny sombrero riding the guitarrón.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'How should {name} follow the band?',
      options: [
        {
          icon: '👏',
          label: 'Clapping along',
          line: '{name} follows the band, clap, clap, clapping!',
        },
        {
          icon: '🥾',
          label: 'Stomping along',
          line: '{name} follows the band, stomp, stomp, stomping!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which maracas should {name} pick from the market stall?',
      options: [
        {
          icon: '🌺',
          label: 'Pink with flowers',
          line: '{name} picks pink maracas painted with flowers.',
        },
        {
          icon: '🦜',
          label: 'Green with parrots',
          line: '{name} picks green maracas painted with parrots.',
        },
      ],
    },
  ],
} satisfies StarterStory;
