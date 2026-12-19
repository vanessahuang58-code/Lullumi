import type { PageTexts, StarterStory } from '../types';

// The true story of Gwendolyn Brooks, told by Hazel the owl as a guessing
// game: every time Gwendolyn notices something, the question is "What did she
// do with it?" and the answer is "She put it in a poem!"

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hazel sees tiny things, {name}.',
  'Gwendolyn looks at the sky.',
  'Seven years old. Poems!',
  'A desk from Papa!',
  'Her poem in a magazine!',
  'She looks out the window.',
  'A book of poems!',
  'Ring, ring! A big prize!',
  'Poems about kids!',
  'What do you see, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hazel the owl notices tiny things. “So did a girl I know, {name},” whispers Hazel.',
  'Little Gwendolyn sat on her porch and watched the clouds.',
  'What did she do? At seven, she wrote a poem!',
  'Her papa gave her a desk with little drawers.',
  'What did she do? She wrote! A magazine printed her poem.',
  'Grown up, she watched her street from her window.',
  'What did she do? She wrote a whole book of poems!',
  'Ring, ring! Gwendolyn won a great big prize.',
  'What did she do next? She wrote poems about children!',
  'What do you notice, {name}? Put it in a poem!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hazel the owl notices tiny things: a crumb, a whisker, a soft sound. “A girl named Gwendolyn noticed things too, {name},” whispers Hazel. “Guess what she did with them!”',
  'About a hundred years ago in Chicago, little Gwendolyn Brooks sat on her back porch. She watched the clouds go by. What did she do with them?',
  'She put them in a poem! Gwendolyn was only seven. Her mother read the rhymes and told her she was going to be a poet.',
  'Her father gave her a desk with little drawers and shelves for books. What did she do at that desk, every single day?',
  'She wrote poems! Notebooks full! When she was thirteen, a magazine for children printed one of her poems.',
  'Gwendolyn grew up and lived in a small apartment. From her window she watched her busy neighborhood. What did she do with all she saw?',
  'She put it in poems! Her first book was about her own neighborhood. It was called “A Street in Bronzeville.”',
  'One day the telephone rang. Gwendolyn had won the Pulitzer Prize! She was the first Black writer ever to win it.',
  'What did she do next? She wrote poems for children! In “Bronzeville Boys and Girls,” each poem is about one child.',
  '“Now you, {name},” whispers Hazel. “Notice one tiny thing today. What will you do with it? Put it in a poem!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hazel the owl notices tiny things: a crumb, a whisker, a soft sound far away. “A girl named Gwendolyn noticed things too, {name},” whispers Hazel. “Every time, I’ll ask what she did with them. See if you can guess!”',
  'About a hundred years ago in Chicago, little Gwendolyn Brooks liked to sit on her back porch. She was quiet and shy. She watched the clouds and the sky change color. What did she do with them?',
  'She put them in a poem! Gwendolyn was only seven when she started writing rhymes. Her mother read them and told her she was going to be a poet. Her mother meant it, too.',
  'Her father gave her a desk of her very own, with little drawers and cubbyholes and a shelf for books. Gwendolyn loved that desk. What did she do there, every single day?',
  'She wrote poems! She filled notebook after notebook. When she was thirteen, a magazine for children printed one of her poems. Soon a newspaper was printing her poems too.',
  'Gwendolyn grew up, got married and lived in a small apartment in a Chicago neighborhood called Bronzeville. From her window she watched neighbors, shopkeepers and children playing. What did she do with all she saw?',
  'She put it in poems! She wrote about the ordinary people on her street, and she made them shine. Her first book was called “A Street in Bronzeville.”',
  'One day in 1950, the telephone rang. Gwendolyn had won the Pulitzer Prize, one of the biggest prizes a writer can win! She was the first Black writer ever to win it.',
  'What did she do next? She wrote poems for children! In “Bronzeville Boys and Girls,” each poem is about one child: a child who runs, or wonders, or dreams, or has a secret hiding place.',
  '“Now you, {name},” whispers Hazel. “Gwendolyn found poems in clouds and porches and people walking by. Notice one tiny thing today. What will you do with it? Put it in a poem!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hazel the owl notices tiny things: a crumb, a whisker, a soft sound far away. Loud noises bother her, so she tells this story in a whisper. “A girl named Gwendolyn noticed things too. Every time she does, {name}, I’ll ask what she did with them. See if you can guess the answer before I turn the page!”',
  'About a hundred years ago in Chicago, little Gwendolyn Brooks liked to sit on the back porch of her family’s house. She was quiet and shy, and happy to be by herself. She watched the clouds, and the sky changing color in the evening. What did she do with them?',
  'She put them in a poem! Gwendolyn was only seven when she started writing rhymes, two lines at a time, then four. Her mother, who had been a teacher, read them and told her she was going to be a poet. Her mother meant it, too. She made sure Gwendolyn had time to write.',
  'Her father loved books and poems as well. He gave Gwendolyn a desk of her very own, with little drawers and cubbyholes and a shelf for her books. Gwendolyn loved that desk. What do you think she did there, every single day?',
  'She wrote poems! At least one a day, sometimes more. She filled notebook after notebook. When she was thirteen, a magazine for children printed one of her poems. By the time she finished school, a Chicago newspaper had printed dozens and dozens of them.',
  'Gwendolyn grew up, got married and lived in a small upstairs apartment in a Chicago neighborhood called Bronzeville. From her window she could look up one street and down another. She watched neighbors, shopkeepers and children playing. What did she do with all she saw?',
  'She put it in poems! She wrote about the ordinary people on her street, their hard days and their happy ones, and she made them shine. In 1945 her first book came out. It was called “A Street in Bronzeville.” People all over the country read it.',
  'One day in 1950, the telephone rang. Gwendolyn had won the Pulitzer Prize for her second book of poems! It is one of the biggest prizes a writer can win, and she was the first Black writer ever to win it. What a surprise! And what did she do next?',
  'She wrote poems for children! In “Bronzeville Boys and Girls,” each poem is named for one child: a child who runs, or wonders, or dreams, or has a secret hiding place. She believed children’s feelings were big enough for poems.',
  '“Later, Gwendolyn held poem contests for children and gave the prizes out of her own pocket,” whispers Hazel. “She found poems in clouds and porches and people walking by. Now you, {name}. Notice one tiny thing today. What will you do with it? Put it in a poem!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hazel the owl notices tiny things: a crumb, a whisker, a soft sound far away, a leaf that has turned a little bit yellow. Loud noises bother her, so she tells this story in a whisper. “A girl named Gwendolyn noticed things too. Every time she does, {name}, I’ll ask what she did with them. It is a true story. See if you can guess the answer before I turn the page!”',
  'About a hundred years ago in Chicago, little Gwendolyn Brooks liked to sit on the back porch of her family’s house. She was quiet and shy, and other children did not always include her, but she was happy to be by herself with her thoughts. She watched the clouds, and the sky changing color in the evening. What did she do with them?',
  'She put them in a poem! Gwendolyn was only seven when she started writing rhymes, two lines at a time, then four, then whole pages. Her mother, who had been a teacher, read them and told her she was going to be a poet, like the famous poets in books. Her mother meant it, too. She made sure Gwendolyn always had time to write.',
  'Her father loved books and poems as well, and he liked to recite them aloud to the family. He gave Gwendolyn a desk of her very own, with little drawers and cubbyholes and a shelf for her books. Gwendolyn loved that desk more than any toy. She kept her notebooks in it. What do you think she did there, every single day?',
  'She wrote poems! At least one a day, sometimes more. She filled notebook after notebook. When she was thirteen, a magazine for children printed one of her poems. As a teenager she even met the poet Langston Hughes, who read her poems and told her to keep writing. By the time she finished school, a Chicago newspaper had printed dozens and dozens of them.',
  'Gwendolyn grew up, got married and lived in a small upstairs apartment in a Chicago neighborhood called Bronzeville. It was a corner building, so from her window she could look up one street and down another. She watched neighbors, shopkeepers, grandmothers and children playing. She said her poems were right there, outside the glass. What did she do with all she saw?',
  'She put it in poems! She wrote about the ordinary people on her street, their hard days and their happy ones, and she chose each word so carefully that she made them shine. In 1945 her first book came out. It was called “A Street in Bronzeville.” People all over the country read it and saw her neighbors the way she did.',
  'One day in 1950, the telephone rang. Gwendolyn had won the Pulitzer Prize for her second book of poems, “Annie Allen”! It is one of the biggest prizes a writer can win in America, and she was the first Black writer ever to win it. What a surprise for a shy girl from the back porch! And what do you think she did next?',
  'She wrote poems for children! In “Bronzeville Boys and Girls,” each poem is named for one child: a child who runs, or wonders, or dreams, or has a secret hiding place, or loves the snow. They are city children, like the ones she saw from her window. She believed that children’s feelings were big enough and important enough for poems.',
  '“For many years, Gwendolyn was the poet of her whole state, Illinois,” whispers Hazel. “She visited schools, held poem contests for children and gave the prizes out of her own pocket. She found poems in clouds and porches and people walking by. Now you, {name}. Notice one tiny thing today. What will you do with it? Put it in a poem!”',
];

export default {
  id: 'the-poet-at-the-window',
  title: 'The Poet at the Window: The True Story of Gwendolyn Brooks',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Hazel the owl, who notices tiny things, whispers {name} the true story of Gwendolyn Brooks, who wrote poems from age seven about what she saw from her porch and her window, and became the first Black author to win the Pulitzer Prize.',
  lesson:
    'True facts: Gwendolyn Brooks wrote poems from age 7, her mother told her she would be a poet, in 1950 she became the first Black author to win a Pulitzer Prize, and she wrote “Bronzeville Boys and Girls,” poems about children. Noticing ordinary things closely is where poems begin.',
  artStyle:
    'Quiet, glowing history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Hazel is a small brown owl with big round amber eyes who perches at the edge of each page, pointing a wingtip at one tiny detail (a cloud, a button, a bird on a wire). The history scenes show Chicago’s South Side from the 1920s to the 1950s in warm brick reds, soft blues and evening golds: a wooden back porch under a wide sky, a girl’s desk with cubbyholes, a second-floor corner window above a lively street of shops, stoops and children skipping rope. Gwendolyn is shown as a thoughtful Black girl with a notebook, then a gentle woman with glasses and a pencil. People are drawn warmly and respectfully; small handwritten lines (not readable words) float up from her notebooks like birds.',
  scenes: [
    'Hazel the small brown owl perched beside the child, pointing a wingtip at one tiny yellow leaf, a finger-to-beak whisper.',
    'A little girl sitting on wooden back-porch steps in 1920s Chicago, chin on her knees, looking up at big evening clouds.',
    'The girl at the kitchen table with a pencil and notebook, her mother reading over her shoulder with a proud smile.',
    'A small wooden desk with little drawers, cubbyholes and a book shelf; the girl’s father setting it down while she claps her hands.',
    'A children’s magazine open on the desk, the girl pointing in delight at a printed page; notebooks piled high beside it.',
    'A second-floor corner window over a lively neighborhood street: shops, stoops, a grandmother with groceries, children skipping rope; the grown woman watching with a pencil.',
    'A slim book of poems on a windowsill, with the street below reflected in the glass; neighbors below waving up.',
    'An old black telephone ringing on a small table, the woman holding the receiver with wide, happy eyes, her young son hugging her waist.',
    'City children on a snowy sidewalk, each doing something different: one running, one gazing at the sky, one tucked in a cozy hiding place; faint poem lines float above each child.',
    'The poet, older, in a classroom handing a ribbon to a beaming child; Hazel and the child reader at the edge of the page with a blank notebook.',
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
      ask: 'A desk of her very own! What would {name} keep in a desk like that: pencils, or secret notebooks?',
      options: [
        {
          icon: '✏️',
          label: 'Pencils',
          line: '“Pencils!” says {name}. Hazel nods. “And what did Gwendolyn do at her desk?”',
        },
        {
          icon: '📓',
          label: 'Secret notebooks',
          line: '“Secret notebooks!” says {name}. Hazel nods. “And what did Gwendolyn do at her desk?”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'A great big prize! How would {name} celebrate: with a happy dance, or a long quiet hug?',
      options: [
        {
          icon: '💃',
          label: 'A happy dance',
          line: '{name} does a happy dance. Hazel claps her wings, very softly. “And then?”',
        },
        {
          icon: '🤗',
          label: 'A quiet hug',
          line: '{name} gives a long quiet hug. Hazel likes that best. “And then?”',
        },
      ],
    },
  ],
  voice: 'repeat-predict',
  touches: ['slow-down', 'ask-why', 'you-can-be'],
} satisfies StarterStory;
