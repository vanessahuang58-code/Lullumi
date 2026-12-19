import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about drumming in West Africa, guided by Rory the lion,
// whose big feelings come out as big roars: West Africa has many countries,
// such as Mali, Guinea, Senegal, Ghana and Nigeria, and drums are played at
// weddings, naming days and harvest festivals; the djembe is a goblet-shaped
// drum carved from one piece of wood with a goatskin head, played with bare
// hands; it has three main sounds, bass, tone and slap; some say its name
// comes from a saying meaning "everyone gather together in peace"; the
// hourglass-shaped talking drum is squeezed under the arm to make its notes
// rise and fall like a voice, copying languages such as Yoruba; music often
// uses call and response; griots are storytellers and musicians who keep
// history in songs, playing the kora (a harp-lute with 21 strings and a gourd
// body) and the balafon (a wooden xylophone with gourds); dancers and drummers
// answer each other.
//
// Facts checked against: Smithsonian Folkways, "Djembe" and "The Talking Drum";
// The Metropolitan Museum of Art, "Kora" and "Balafon"; Britannica, "griot,"
// "talking drum" and "djembe."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'ROAR! Hi, {name}! I’m Rory!',
  'Drums for parties!',
  'A big drum! Hands!',
  'BOOM! Go! Pa!',
  'Come, come! Together!',
  'The drum talks!',
  'I play. You play!',
  'Songs and stories!',
  'Dance, dance, dance!',
  'Soft drum. Night, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'ROAR! Oops. Hi, {name}. I’m Rory the lion. My feelings are SO big. Grandpa says, “Let the drum roar for you!”',
  'In West Africa, people play drums at weddings, birthdays and harvest parties.',
  'This drum is a djembe. It’s carved from wood, and you play it with your hands.',
  'Hit the middle: BOOM! Hit the edge: go! Slap it: PA!',
  'When the djembe plays, everyone comes to play and dance together.',
  'The talking drum can go high and low, just like a voice talking!',
  'One drummer plays. Everyone plays back. That’s call and response!',
  'Storytellers sing old stories and play a harp made from a big round gourd.',
  'Dancers and drummers follow each other. Stomp, spin, clap!',
  'My big feelings came out in the drum. Now I play soft and slow. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'ROAR! Oops, sorry. Hi, {name}. I’m Rory the lion. My feelings are SO big, and they come out as roars. My grandpa says, “Let the drum roar for you!” So let’s visit West Africa, where drums are everywhere!',
  'West Africa has many countries, like Mali, Guinea, Senegal, Ghana and Nigeria. People play drums at weddings, naming days and harvest festivals. Drums mean, “Let’s celebrate!”',
  'This drum is called a djembe. It’s shaped like a big cup, carved from one piece of wood, with goat skin stretched over the top. You play it with your bare hands!',
  'A djembe makes three main sounds. Hit the middle with a flat hand: BOOM! Hit near the edge: go! Slap the edge with loose fingers: PA!',
  'Some people say the name djembe comes from words meaning “everyone gather together in peace.” When it plays, people come to drum, sing and dance together.',
  'This is a talking drum. It’s shaped like an hourglass, with strings down the sides. Squeeze it under your arm, and the notes go high and low, just like a voice talking!',
  'One drummer plays a pattern, and everyone plays it back. That’s called call and response. Singers do it too! The leader sings, and everyone answers.',
  'Griots are storytellers and musicians. They remember long-ago stories and sing them. Some play the kora, a harp made from a big round gourd, with lots of strings.',
  'Drummers and dancers talk to each other. When the drums change, the dancers change. When the dancers jump, the drums jump too! Stomp, spin, clap!',
  'My big feelings went into the BOOM, and now they feel smaller. So I play soft and slow, like a heartbeat. Boom... boom... Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'ROAR! Oops, sorry. Hi, {name}. I’m Rory the lion. My feelings are SO big, and sometimes they burst out as roars that scare my friends. My grandpa says, “Let the drum roar for you!” So let’s visit West Africa, where drums are everywhere!',
  'West Africa is a big part of Africa with many countries, like Mali, Guinea, Senegal, Ghana and Nigeria. People play drums at weddings, naming days for new babies, and harvest festivals. Drums mean, “Let’s celebrate together!”',
  'This drum is called a djembe. It’s shaped like a big goblet, carved from one piece of wood, with goat skin stretched tight over the top with ropes. You play it with your bare hands, no sticks!',
  'A djembe makes three main sounds. Hit the middle with a flat hand: BOOM! That’s the bass. Hit near the edge: go! That’s the tone. Slap the edge with loose fingers: PA! That’s the slap. Boom, go, PA!',
  'Some people say the name djembe comes from a saying that means “everyone gather together in peace.” When the djembe plays in the village, people come from every house to drum, sing and dance.',
  'This is a talking drum. It’s shaped like an hourglass, with strings down the sides. Squeeze it under your arm, and the notes slide high and low, just like a voice! In languages like Yoruba, a word can change meaning when you say it higher or lower, so the drum can almost talk.',
  'One drummer plays a pattern, and everyone plays it back. That’s called call and response. Singers do it too! The leader sings a line, and everyone answers. Everyone gets a turn to join in.',
  'Griots are storytellers and musicians. They remember long-ago stories of kings, families and heroes, and sing them so nobody forgets. Some play the kora, a harp made from a big gourd with twenty-one strings. Others play the balafon, a wooden xylophone.',
  'Drummers and dancers talk to each other. When the lead drummer plays a new pattern, the dancers change their steps. When the dancers leap, the drums leap too! Stomp, spin, clap!',
  'My big feelings went into the BOOM, and now they feel smaller and calmer. So I play soft and slow, like a heartbeat. Boom... go... boom... go... A drum can be loud and proud, or gentle and sleepy. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'ROAR! Oops, sorry. Hi, {name}. I’m Rory the lion. My feelings are SO big, and sometimes they burst out as roars that scare my friends. My grandpa says, “Let the drum roar for you!” So let’s visit West Africa, where drums have been part of life for hundreds and hundreds of years!',
  'West Africa is a big part of Africa with many countries, like Mali, Guinea, Senegal, Ghana and Nigeria, and many languages and peoples. People play drums at weddings, naming days for new babies, and harvest festivals. Drums mean, “Let’s celebrate together!”',
  'This drum is called a djembe. It’s shaped like a big goblet, carved from one piece of hardwood, with goat skin stretched tight over the top and pulled firm with ropes. You play it with your bare hands, no sticks! It first came from the Mandinka people.',
  'A djembe makes three main sounds. Hit the middle with a flat hand: BOOM! That’s the deep bass. Hit near the edge with flat fingers: go! That’s the round tone. Slap the edge with loose, floppy fingers: PA! That’s the sharp slap. Boom, go, PA!',
  'Some people say the name djembe comes from a saying that means “everyone gather together in peace.” When the djembe plays in the village square, people come from every house to drum, sing, clap and dance, from grandmas to babies.',
  'This is a talking drum. It’s shaped like an hourglass, with leather strings down the sides. Squeeze it under your arm, and the notes slide high and low, just like a voice! In languages like Yoruba, a word can change its meaning when you say it higher or lower, so a good drummer can make the drum almost speak.',
  'One drummer plays a pattern, and everyone plays it back. That’s called call and response. Singers do it too! The leader sings a line, and everyone answers. It means everybody gets to join in, and nobody is left out.',
  'Griots are storytellers and musicians. For hundreds of years, they have remembered stories of kings, families and heroes, and sung them so nobody forgets. Some play the kora, a harp made from a big gourd with twenty-one strings. Others play the balafon, a wooden xylophone with little gourds underneath.',
  'Drummers and dancers talk to each other. When the lead drummer plays a new pattern, the dancers change their steps. When the dancers leap, the drums leap too! It’s like a conversation without words. Stomp, spin, clap!',
  'My big feelings went into the BOOM, and now they feel smaller and calmer. So I play soft and slow, like a heartbeat. Boom... go... boom... go... A drum can be loud and proud, or gentle and sleepy, and so can I. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'ROAR! Oops, sorry. Hi, {name}. I’m Rory the lion. My feelings are SO big, and sometimes they burst out as roars that scare my friends, even when I don’t mean them to. My grandpa says, “Let the drum roar for you!” So let’s visit West Africa, where drums have been part of life for hundreds and hundreds of years!',
  'West Africa is a big part of Africa with many countries, like Mali, Guinea, Senegal, Ghana and Nigeria, and hundreds of languages and peoples. People play drums at weddings, naming days for new babies, harvest festivals and big family gatherings. Drums mean, “Let’s celebrate together!”',
  'This drum is called a djembe. It’s shaped like a big goblet, carved from one piece of hardwood, with goat skin stretched tight over the top and pulled firm with ropes. You play it with your bare hands, no sticks! It first came from the Mandinka people, and now it’s played all over the world.',
  'A djembe makes three main sounds. Hit the middle with a flat hand: BOOM! That’s the deep bass. Hit near the edge with flat fingers: go! That’s the round tone. Slap the edge with loose, floppy fingers: PA! That’s the sharp slap. Mix them up, and you have a rhythm. Boom, go, PA!',
  'Some people say the name djembe comes from a saying that means “everyone gather together in peace.” When the djembe plays in the village square, people come from every house to drum, sing, clap and dance, from grandmas to babies. Music is something you do together, not just something you listen to.',
  'This is a talking drum. It’s shaped like an hourglass, with leather strings down the sides. Squeeze it under your arm, and the notes slide high and low, just like a voice! In languages like Yoruba, a word can change its meaning when you say it higher or lower, so a good drummer can make the drum almost speak, and even send messages from village to village.',
  'One drummer plays a pattern, and everyone plays it back. That’s called call and response. Singers do it too! The leader sings a line, and everyone answers. You can hear call and response in lots of music today, from gospel to jazz to pop, and it means everybody gets to join in.',
  'Griots are storytellers and musicians. For hundreds of years, they have remembered stories of kings, families and heroes, and sung them so nobody forgets. Some play the kora, a harp made from a big gourd covered in cowhide, with twenty-one strings. Others play the balafon, a wooden xylophone with little gourds underneath that make each note ring.',
  'Drummers and dancers talk to each other. When the lead drummer plays a new pattern, the dancers change their steps. When the dancers leap, the drums leap too! It’s like a conversation without any words. Stomp, spin, clap!',
  'My big feelings went into the BOOM, and now they feel smaller and calmer. So I play soft and slow, like a heartbeat. Boom... go... boom... go... A drum can be loud and proud, or gentle and sleepy, and so can I. Big feelings need somewhere safe to go. Goodnight, {name}.',
];

export default {
  id: 'drums-of-west-africa',
  title: 'Drums of West Africa',
  mood: 'daytime',
  genre: 'learnMusic',
  blurb:
    'Rory the lion’s grandpa says, “Let the drum roar for you,” so Rory and {name} visit West Africa: the hand-played djembe with its BOOM, go and PA, a talking drum that copies voices, call and response, griots singing old stories with the kora, and dancers and drummers talking without words.',
  lesson:
    'True facts: drums are played at weddings, naming ceremonies and harvest festivals across West Africa (Mali, Guinea, Senegal, Ghana, Nigeria and more); the djembe, from the Mandinka people, is a goblet-shaped drum carved from one piece of wood with a goatskin head, played with bare hands, with three main sounds (bass, tone, slap); a popular saying links its name to “everyone gather together in peace”; the hourglass talking drum changes pitch when squeezed and can imitate tonal languages like Yoruba; call and response is central to the music; griots are hereditary storytellers and musicians who play the 21-string kora and the balafon xylophone; dancers and drummers respond to each other. Also: big feelings can go into music.',
  artStyle:
    'Warm, rhythmic music-around-the-world picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, ending at a soft evening), with a savanna-sunset palette: warm terracotta, golden yellow, deep indigo, leaf green and kente-inspired stripes, with a little drum-pattern border. Rory is a young lion with a fluffy golden mane that puffs up when he has big feelings and lies flat when he is calm. People are shown with warmth and dignity in their own clothes, smiling and making music together. The pages show Rory roaring by accident with his grandpa, a festive village square, a carved wooden djembe with ropes, hands making BOOM, go and PA, families gathering, an hourglass talking drum squeezed under an arm, a leader and a group in call and response, a griot playing the kora with a balafon nearby, dancers leaping with drummers, and Rory drumming softly under the evening stars.',
  scenes: [
    'Rory the lion with his mane puffed up after a roar, his grandpa handing him a drum; the child smiling beside them.',
    'A festive West African village square with colourful cloth, a naming-day celebration and drummers ready to play.',
    'A carved wooden djembe shaped like a goblet, with goat skin on top and ropes down the sides.',
    'The child’s hands on the djembe making three sounds, with the words BOOM, go and PA bouncing out.',
    'Families from every house coming to the square to drum, sing and dance together, from grandmas to babies.',
    'A drummer squeezing an hourglass-shaped talking drum under the arm, little speech-bubble notes rising and falling.',
    'A lead drummer playing a call and a happy group of kids drumming the answer back, Rory joining in.',
    'A griot singing an old story while playing the kora, a big round gourd harp, with a wooden balafon beside him.',
    'Dancers leaping and spinning while the drummers watch and answer, dust and joy in the golden light.',
    'Rory drumming softly under the evening stars, mane smooth and calm, the child resting a head on his side.',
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
      ask: 'Which djembe sound should {name} play first: a deep BOOM, or a sharp PA?',
      options: [
        {
          icon: '🥁',
          label: 'Deep BOOM',
          line: '{name} plays a deep BOOM in the middle of the drum. People hear it and come to join in!',
        },
        {
          icon: '👋',
          label: 'Sharp PA',
          line: '{name} plays a sharp PA on the edge of the drum. People hear it and come to join in!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Rory drums a call. How should {name} answer: loud and fast, or soft and slow?',
      options: [
        {
          icon: '⚡',
          label: 'Loud and fast',
          line: '{name} answers loud and fast. Everyone cheers! An old storyteller smiles and picks up a big round harp.',
        },
        {
          icon: '🐢',
          label: 'Soft and slow',
          line: '{name} answers soft and slow. Everyone sways! An old storyteller smiles and picks up a big round harp.',
        },
      ],
    },
  ],
  voice: 'sing-along',
  touches: ['feelings-strategy', 'shout-along', 'dance-break'],
} satisfies StarterStory;
