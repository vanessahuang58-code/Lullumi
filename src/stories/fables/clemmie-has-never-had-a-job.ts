import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dog-sitting day!',
  'Busy Wilkie. Lazy Clemmie.',
  '“Do the voices, {name}!”',
  '“I do EVERYTHING!”',
  '“Treats fall from the sky!”',
  '“Oops. That’s me.”',
  'Tumbril is gone!',
  '“Find him, Clemmie!”',
  'Big eyes? No treat.',
  'Sniff, snort! Found him!',
  'Share! “Hmph. Thanks.”',
  '“Teach, don’t blame.”',
  'Big eyes? Nice try!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Kezia lives next door. Today she takes care of {name} and two dogs. “Snacks for everybody!” she says.',
  'Wilkie is a big dog. He works all day long. Clemmie is a little dog. She sits on a pillow and gets treats.',
  '“Let’s make the dogs talk!” says Kezia. “You can be Clemmie, and I’ll be Wilkie.”',
  'Kezia talks like grumpy Wilkie. “I do ALL the work! Why does SHE get all the treats?”',
  '{name} talks like Clemmie. “Nobody gave me a job! I just sit here, and treats fall down!”',
  'Then Kezia stops. “Who gives her all the treats?” {name} points at her. “Oh,” says Kezia. “It’s me! Oops!”',
  'Oh no! Tumbril the tortoise got out! They have to find him. Wilkie tries to help. But he just lines up the garden gnomes.',
  '“Clemmie has the best nose,” says {name}. “She can sniff and find him! That can be her job!”',
  'Clemmie sits down and makes big eyes. She wants a treat. “Not for sitting,” says Kezia. “You get a treat when you find him!”',
  'Sniff, sniff! Clemmie goes under the bushes. She finds Tumbril! He’s eating strawberries. Now she gets a treat!',
  'Clemmie gives half of her treat to Wilkie. “Hmph,” says Kezia, in Wilkie’s voice. “Thank you.”',
  '“I was mad at Clemmie,” says Kezia. “But nobody ever showed her what to do. Now we did!”',
  '{name} makes big eyes at Kezia. {name} wants a treat too! “Nice try,” says Kezia. “What’s YOUR job?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Saturday, Kezia from next door minds {name} and two dogs. “Rule one,” she says. “Snacks for everybody.”',
  'Wilkie the collie herds hens, fetches the paper and lines up the garden gnomes. Clemmie the pug lies on a cushion.',
  'Every time Clemmie does big eyes, Kezia gives her a treat. “Let’s do their voices,” Kezia says. “You be Clemmie.”',
  'Kezia does a grumpy Wilkie voice. “I herded six hens and straightened eleven gnomes. And SHE gets the sausages?”',
  '{name} does a squeaky Clemmie voice. “Nobody ever gave me a job. I just sit, and treats fall out of the sky.”',
  'Kezia laughs. Then she stops. “Hang on. Who drops the treats?” {name} points. “Oh,” says Kezia. “Me. Oops.”',
  '“Tumbril’s gone!” Every Saturday, the tortoise escapes. Wilkie makes a plan. But the plan is mostly lining up gnomes again.',
  '“Clemmie has the best sniffer,” says {name}. “Could finding be her job?” Kezia grins. “Clemmie, find Tumbril!”',
  'Clemmie sits and does her biggest eyes. Kezia zips the treat bag shut. “Not for sitting,” she says. “For finding.”',
  'Sniff. Snort. Sniff! Clemmie waddles under the hedge and finds Tumbril in the strawberry patch. Now she gets a treat!',
  'Clemmie drops half her treat by Wilkie. “Hmph,” says Kezia, in Wilkie’s voice. “Thank you, I suppose.”',
  '“Wilkie blamed the wrong one,” says Kezia. “Clemmie only did what I taught her. So we taught her something new.”',
  '{name} does big eyes at Kezia. “Nice try,” says Kezia. “What’s your job?” “Doing the voices!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Saturday, Kezia from next door minds {name}, and the Ashgroves’ two dogs too. She wears a belt bag full of dog treats. “Rule one,” she says. “Snacks for everybody.”',
  'Wilkie the collie is busy, busy. He herds the hens, fetches the paper and lines the gnomes up in rows. Clemmie the pug lies on a cushion, snoring like a kettle.',
  'Every time Clemmie sits up and does big eyes, Kezia gives her a treat. “Aww, so polite.” Then Kezia has an idea. “Let’s do their voices. You be Clemmie.”',
  'Kezia does a gruff, grumpy Wilkie voice. “Excuse me. I herded six hens and straightened eleven gnomes. And SHE gets the sausages?” The real Wilkie glares at the treat bag.',
  '{name} does a squeaky, posh Clemmie voice. “Nobody ever gave me a job, darling. I just sit here, and treats fall out of the sky.” Clemmie sneezes, as if to agree.',
  'Kezia laughs. Then she stops laughing. “Hang on. Who drops the treats out of the sky?” {name} points straight at the belt bag. “Oh,” says Kezia. “Me. Oops.”',
  '“Tumbril’s gone!” Every Saturday, the Ashgroves’ tortoise escapes. Wilkie springs into action with a plan. But the plan is mostly lining up the gnomes again, very neatly.',
  '“Clemmie has the best sniffer in the street,” says {name}. “Could finding be her job?” Kezia grins. “Let’s teach her. Clemmie, find Tumbril! Find him!”',
  'Clemmie sits and does her very biggest eyes. Kezia zips up the belt bag. “Not for sitting, Clemmie,” she says gently. “Treats are for finding today.”',
  'Sniff. Snort. Sniff! Clemmie waddles under the hedge, nose down, and finds Tumbril in the strawberry patch with juice on his chin. Now she gets a treat. A big one!',
  'Clemmie trots over and drops half her treat in front of Wilkie. Wilkie stares at it. “Hmph,” says Kezia, in Wilkie’s voice. “Thank you. I suppose.” His tail wags anyway.',
  '“Wilkie was blaming the wrong one,” says Kezia. “Clemmie only did what I taught her. So we taught her something new.” Wilkie flops on the cushion for a rest.',
  'When the Ashgroves come home, {name} sits down and does big eyes at Kezia. “Nice try,” says Kezia. “What’s your job?” “Doing the voices!” Kezia hands over a biscuit.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Saturday, Kezia from next door minds {name}, and the Ashgroves’ two dogs as well. She has a ponytail and a belt bag full of dog treats. “Rule one of dog-sitting,” she says. “Snacks for everybody.”',
  'Wilkie the collie is busy, busy. He herds the hens, fetches the newspaper and lines the garden gnomes up in tidy rows. Clemmie the pug lies on a cushion, snoring like a kettle.',
  'Every time Clemmie sits up and does big, shiny eyes, Kezia gives her a treat. “Aww, so polite.” Then Kezia has an idea. “Let’s do their voices. You be Clemmie, I’ll be Wilkie.”',
  'Kezia does a gruff, grumpy Wilkie voice. “Excuse me. I herded six hens and straightened eleven gnomes before breakfast. And SHE gets the sausages?” The real Wilkie glares at the treat bag.',
  '{name} does a squeaky, posh Clemmie voice. “Nobody ever gave me a job, darling. I simply sit here, and treats fall out of the sky.” Clemmie sneezes, as if she quite agrees.',
  'Kezia laughs. Then she stops laughing. “Hang on a minute. Who drops the treats out of the sky?” {name} points straight at the belt bag. “Oh,” says Kezia, going pink. “Me. Oops.”',
  '“Tumbril’s gone!” Every Saturday, the Ashgroves’ tortoise escapes. Wilkie springs into action with a very detailed plan. Unfortunately, the plan is mostly lining up the gnomes again, extra neatly.',
  '“Clemmie has the best sniffer in the whole street,” says {name}. “Could finding things be her job?” Kezia grins. “Let’s teach her. Clemmie, find Tumbril! Find him, Clemmie!”',
  'Clemmie sits and does her very biggest, shiniest eyes. Kezia zips the belt bag shut. “Not for sitting, Clemmie,” she says gently. “Today, treats are for finding.” Clemmie looks astonished.',
  'Sniff. Snort. Sniff! Clemmie waddles under the hedge, nose to the ground, and finds Tumbril in the strawberry patch with juice dribbling down his chin. Now she gets a treat. A big one!',
  'Clemmie trots over and drops half her treat right in front of Wilkie. Wilkie stares at it. “Hmph,” says Kezia, in Wilkie’s voice. “Thank you. I suppose.” His tail wags anyway.',
  '“Wilkie was blaming the wrong one,” says Kezia. “Clemmie only did what I taught her. So we taught her something new instead.” Wilkie flops onto the cushion for a well-earned rest.',
  'When the Ashgroves come home, {name} sits down and does big, shiny eyes at Kezia. “Nice try,” says Kezia. “What’s your job?” “Doing the voices!” says {name}. Kezia hands over a biscuit.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Saturday, Kezia from next door minds {name}, and the Ashgroves’ two dogs as well. She has a swingy ponytail and a belt bag stuffed with dog treats. “Rule one of dog-sitting,” she announces. “Snacks for everybody, always.”',
  'Wilkie the black-and-white collie is busy, busy, busy. He herds the hens, fetches the newspaper and lines the garden gnomes up in tidy rows. Clemmie the round little pug lies on a velvet cushion, snoring like a kettle.',
  'Every time Clemmie sits up and does big, shiny eyes, Kezia gives her a treat. “Aww, she’s so polite.” Then Kezia has an idea. “Let’s do their voices. You be Clemmie, and I’ll be Wilkie.”',
  'Kezia does a gruff, grumpy Wilkie voice. “Excuse me. I have herded six hens and straightened eleven gnomes, all before breakfast. And SHE gets the sausages?” Behind her, the real Wilkie glares at the treat bag.',
  '{name} does a squeaky, posh Clemmie voice. “Nobody ever gave me a job, darling. I simply sit here looking lovely, and treats fall out of the sky.” Clemmie sneezes loudly, as if she quite agrees.',
  'Kezia laughs. Then she stops laughing. “Hang on a minute. Who exactly drops the treats out of the sky?” {name} points straight at the bulging belt bag. “Oh,” says Kezia, going pink. “Me. Oops.”',
  '“Tumbril’s gone!” Every single Saturday, the Ashgroves’ tortoise escapes. Wilkie springs into action with a very detailed plan. Unfortunately, the plan turns out to be mostly lining up the gnomes again, extra, extra neatly.',
  '“Clemmie has the best sniffer in the whole street,” says {name}. “She can smell a biscuit through a door. Could finding things be her job?” Kezia grins. “Let’s teach her. Clemmie, find Tumbril! Find him, Clemmie!”',
  'Clemmie sits down and does her very biggest, shiniest eyes. Kezia zips the belt bag firmly shut. “Not for sitting, Clemmie,” she says gently. “Today, treats are for finding.” Clemmie looks utterly astonished.',
  'Sniff. Snort. Sniff! Clemmie waddles under the hedge, nose to the ground, and snuffles out Tumbril in the strawberry patch with red juice dribbling down his chin. Now she gets a treat. A big one, and well earned!',
  'Clemmie trots over and drops half her treat right in front of Wilkie’s paws. Wilkie stares at it for a long moment. “Hmph,” says Kezia, in Wilkie’s gruff voice. “Thank you. I suppose.” His tail wags anyway.',
  '“Wilkie was blaming the wrong one,” says Kezia. “Clemmie only did what I taught her. So instead of blaming her, we taught her something new.” And Wilkie flops onto the velvet cushion for a well-earned rest.',
  'When the Ashgroves come home, {name} sits down and does big, shiny eyes at Kezia. “Nice try,” says Kezia. “And what’s your job, then?” “Doing the voices!” says {name}. Kezia laughs and hands over a biscuit.',
];

export default {
  id: 'clemmie-has-never-had-a-job',
  title: 'Clemmie Has Never Had a Job',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'grumpy-heart'],
  source: { tale: 'The Two Dogs', origin: "Aesop's Fables (Townsend no. 101)" },
  blurb:
    'Kezia from next door is dog-sitting with {name}, doing the dogs’ voices for fun, until grumpy Wilkie’s voice asks a very good question: why does the lazy pug get all the sausages? The answer is in Kezia’s belt bag.',
  lesson: 'Don’t blame someone for what they were never taught. Teach them something better.',
  artStyle:
    'Cut-paper collage with torn edges, patterned papers and pencil-crayon detail, like a scrapbook of a sunny back garden. Palette of grass green, brick red, strawberry pink, sky blue and warm biscuit brown. The Ashgroves’ garden has a wobbly fence, a hedge with a gap at the bottom, a strawberry patch, a hen run with six speckled hens and a row of eleven chipped garden gnomes. Kezia is a cheerful teenage girl with a high swingy ponytail, a yellow hoodie and a bulging green belt bag of dog treats. Wilkie is a lean black-and-white border collie with one white sock and serious eyebrows, always mid-task. Clemmie is a round, fawn pug with a black face, a curly tail and enormous shiny eyes, usually on a plum velvet cushion with steam-puff snore lines. Tumbril is a small, high-domed tortoise who always has strawberry juice on his chin. Speech from the pretend voices is shown in wobbly hand-lettered bubbles, Wilkie’s jagged and Clemmie’s curly. The real dogs’ faces always react to what their pretend voices say.',
  scenes: [
    'Kezia with her ponytail and belt bag greeting the child at the Ashgroves’ garden gate; two dogs behind her.',
    'Wilkie the collie herding hens and lining up gnomes, the newspaper in his mouth; Clemmie the pug snoring on a velvet cushion.',
    'Clemmie doing big shiny eyes and getting a treat; Kezia and the child sitting on the grass, ready to do voices.',
    'Kezia doing a gruff Wilkie voice with a jagged speech bubble; the real Wilkie glaring at the belt bag.',
    'The child doing a posh squeaky Clemmie voice with a curly speech bubble; Clemmie sneezing.',
    'Kezia going pink as the child points at the bulging belt bag.',
    'Panic: an empty tortoise pen; Wilkie busily lining gnomes up in a perfect row instead of searching.',
    'The child pointing at Clemmie’s nose; Kezia grinning and calling “Find Tumbril!”.',
    'Clemmie sitting with huge pleading eyes; Kezia zipping the belt bag shut.',
    'Clemmie waddling under the hedge, nose down, and finding Tumbril in the strawberries with juice on his chin.',
    'Clemmie dropping half a treat in front of Wilkie; Wilkie pretending not to care while his tail wags.',
    'Kezia talking to the child; Wilkie flopped on the velvet cushion for a rest while Clemmie stands proudly on guard by Tumbril.',
    'The Ashgroves arriving home; the child doing big shiny eyes at Kezia, who laughs and hands over a biscuit.',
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
      ask: 'Kezia says “Oops.” What should {name} tell her?',
      options: [
        {
          icon: '🙂',
          label: 'Everyone makes oopses',
          line: '“Everybody makes oopses,” says {name}. Then a shout comes from the hedge.',
        },
        {
          icon: '🔧',
          label: 'Let’s fix it!',
          line: '“Let’s fix it,” says {name}. Then a shout comes from the hedge.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Where should {name} tell Clemmie to sniff first: along the hedge, or round the shed?',
      options: [
        {
          icon: '🌿',
          label: 'Along the hedge',
          line: '“Try the hedge!” says {name}. Clemmie snuffles along it.',
        },
        {
          icon: '🛖',
          label: 'Round the shed',
          line: '“Try the shed!” says {name}. Clemmie snuffles round it, then on to the hedge.',
        },
      ],
    },
  ],
} satisfies StarterStory;
