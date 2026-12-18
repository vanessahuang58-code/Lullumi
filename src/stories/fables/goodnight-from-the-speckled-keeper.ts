import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is {name}.',
  'Here are the birds.',
  'Here is Aurelio. Fwip!',
  '“Ooh!”',
  'Here is Zita.',
  '“What if wind?”',
  '“Um… look lovely?”',
  'Oh. Hmm.',
  'The bark moves!',
  'Here is Clodagh.',
  '“Moss. Hum. Churr.”',
  'Clodagh! Yes!',
  'Aurelio learns names.',
  'Goodnight, birds.',
  'Goodnight, {name}. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here is the Nodding Elm. Here is {name}, come to watch.',
  'Here are the birds. Who will be the Night Keeper?',
  'Here is Aurelio the peacock. Fwip! “Choose me. Look!”',
  'Every bird says, “Ooh.” Aurelio for Night Keeper!',
  'Here is Zita the magpie. “One question, please.”',
  '“If the Night Wind shakes a nest, what will you do?”',
  '“I will… look lovely?” says Aurelio. Hush.',
  'Aurelio knows his tail eyes’ names, but no birds’ names.',
  '{name} sees a bit of bark move from nest to nest.',
  'Here is Clodagh the nightjar. She whispers every bird’s name.',
  '“I tuck the nest with moss. I hum. I churr.”',
  'Every bird chooses Clodagh. Aurelio votes first.',
  'Aurelio learns every bird’s name, one by one.',
  'Goodnight, wrens. Goodnight, duck. Goodnight, Zita. Goodnight, Aurelio.',
  'Goodnight, {name}. Goodnight, Custard Moon. Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is Lull Hollow. Here is the Nodding Elm, under the Custard Moon. And here is {name}, come for the big vote.',
  'Here are the birds, in every nest. Tonight they must choose a Night Keeper, to watch over the tree while they sleep.',
  'Here is Aurelio Shimmerly the peacock. Fwip! Out fans his tail. “Here is Gregory, here is Bartlemy,” he says, naming every eye.',
  '“Ooh,” say the birds. “So shiny. So swishy.” Soon everybody is whispering, “Aurelio for Night Keeper!”',
  'Here is Zita Quizzick the magpie, holding an acorn-cup microphone. “Excuse me,” she says. “One question for the peacock, please.”',
  '“If the Night Wind comes and shakes a nest, what will you do?” Aurelio blinks. “I will… fan my tail?”',
  '“And if a chick has a bad dream?” asks Zita. “I will… look lovely?” says Aurelio. The tree goes very quiet.',
  'Aurelio looks at the birds. He knows the name of every eye on his tail. But he does not know one bird’s name.',
  'Then {name} notices something. A bit of bark is moving along the branches, stopping at every nest, very softly.',
  'Here is Clodagh Churrwell the nightjar, speckled just like bark. “Goodnight, Wren twins. Goodnight, old Quackmore,” she whispers. She knows every name.',
  '“If the Night Wind comes,” says Clodagh, “I tuck the nest with moss. If a chick dreams, I hum. If there’s trouble, I churr.”',
  'Every bird chooses Clodagh. Aurelio votes first. “A keeper should be picked for what she does,” he says, “not for her feathers.”',
  'Then Aurelio folds his tail. Instead of naming his eyes, he asks every bird its name, one by one, and remembers.',
  'Here is Clodagh on her rounds. Goodnight, Wren twins. Goodnight, Quackmore. Goodnight, Zita. Goodnight, Aurelio, and all your eyes.',
  'Goodnight, {name}. Goodnight, Nodding Elm. Goodnight, Custard Moon. Here is the whole tree, still and safe. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is Lull Hollow, where the grass is silver. Here is the Nodding Elm, under the round Custard Moon. And here is {name}, come quietly for the big vote.',
  'Here are the birds, in every nest and on every branch: wrens, finches, an owl and old Quackmore the duck. Tonight they must choose a Night Keeper, to watch over the tree while they sleep.',
  'Here is Aurelio Shimmerly the peacock. Fwip! Out fans his great tail, full of shining eyes. “Here is Gregory, here is Bartlemy, here is Little Nubb,” he says. He has named every single eye.',
  '“Ooh,” sigh the birds. “So shiny. So swishy.” Aurelio turns slowly so everyone can see. Soon the whole tree is whispering, “Aurelio for Night Keeper! Aurelio for Night Keeper!”',
  'Here is Zita Quizzick the magpie, who reports the news of Lull Hollow into an acorn-cup microphone. “Excuse me,” she says, holding it up. “One question for the peacock, please.”',
  '“If the Night Wind comes and shakes a nest, what will you do?” Aurelio blinks his real eyes. Then he fans his tail again. “I will… fan my tail at it?”',
  '“And if a chick has a bad dream?” asks Zita. Aurelio thinks very hard. “I will… look lovely?” he says. Nobody says ooh. The whole tree goes very, very quiet.',
  'Aurelio looks at all the birds in all the nests. He knows the name of every eye on his tail. But he does not know the name of a single bird. His feathers droop.',
  'Then {name} notices something. A little piece of bark is moving along the branches. It stops at every nest, leans in, and moves on, very softly, very slowly.',
  'Here is Clodagh Churrwell the nightjar, speckled brown just like bark. Everyone always thought she was a knot in the wood. “Goodnight, Wren twins. Goodnight, old Quackmore,” she whispers. She knows every name.',
  '“If the Night Wind comes,” says Clodagh softly, “I tuck the nest with moss. If a chick has a bad dream, I hum. And if there’s real trouble, I churr to wake the grown-ups.”',
  'Every bird chooses Clodagh, and Aurelio votes first. “A keeper should be picked for what she does,” he says, “not for how fancy her feathers are. Even mine.”',
  'Then Aurelio folds his great tail neatly away. Instead of naming his eyes, he asks every bird its name, one by one, and says each one twice, so he will remember.',
  'Here is Clodagh on her first rounds. Goodnight, Wren twins. Goodnight, Quackmore. Goodnight, Zita, microphone tucked away. Goodnight, Aurelio, who whispers each name back to her.',
  'Goodnight, {name}. Goodnight, Nodding Elm. Goodnight, Custard Moon. Here is the whole tree, still and safe, with one speckled keeper watching. Shh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is Lull Hollow, where the grass turns silver at night. Here is the Nodding Elm, under the round, custard-yellow moon. And here is {name}, come quietly for the big vote.',
  'Here are the birds, in every nest and on every branch: wrens and finches, a sleepy owl, and old Quackmore the duck. Tonight they must choose a Night Keeper, to watch over the tree while everyone sleeps.',
  'Here is Aurelio Shimmerly the peacock. Fwip! Out fans his magnificent tail, full of shining eyes. “Here is Gregory, here is Bartlemy, here is Little Nubb,” he says, touching each one. He has named every single eye.',
  '“Ooh,” sigh the birds. “So shiny. So swishy.” Aurelio turns slowly, so that everyone gets a good look. Soon the whole tree is whispering, “Aurelio for Night Keeper! Aurelio for Night Keeper!”',
  'Here is Zita Quizzick the magpie, who reports the news of Lull Hollow into an acorn-cup microphone. “Excuse me,” she says, holding it up politely. “Just one question for the peacock, please.”',
  '“If the Night Wind comes rattling and shakes a nest, what will you do?” Aurelio blinks his two real eyes. Then he fans his tail again, a little bigger. “I will… fan my tail at it?”',
  '“And if a chick has a bad dream about thunder?” asks Zita. Aurelio thinks very hard. “I will… look lovely?” he says. Nobody says ooh. The whole tree goes very, very quiet.',
  'Aurelio looks around at all the birds in all the nests. He knows the name of every eye on his tail. But he does not know the name of a single bird. Slowly, his feathers droop.',
  'Then {name} notices something nobody else has. A little piece of bark is moving along the branches. It stops at every nest, leans in close, and moves on, very softly, very slowly.',
  'Here is Clodagh Churrwell the nightjar, speckled brown and grey just like bark. Everyone always thought she was a knot in the wood. “Goodnight, Wren twins. Goodnight, old Quackmore,” she whispers. She knows every single name.',
  '“If the Night Wind comes,” says Clodagh softly, “I tuck the wobbly nest with moss. If a chick has a bad dream, I hum until it’s gone. And if there’s real trouble, I churr to wake the grown-ups.”',
  'Every bird chooses Clodagh, and Aurelio votes first. “A keeper should be picked for what she can do,” he says, “not for how fancy her feathers are. Not even feathers as fancy as mine.”',
  'Then Aurelio folds his great tail neatly away. Instead of naming his eyes, he asks every bird its name, one by one, and says each name twice, very carefully, so he will always remember.',
  'Here is Clodagh on her first rounds. Goodnight, Wren twins. Goodnight, Quackmore, snoring. Goodnight, Zita, microphone tucked under a wing. Goodnight, Aurelio, who whispers every name back, just to be sure.',
  'Goodnight, {name}. Goodnight, Nodding Elm. Goodnight, round Custard Moon. Here is the whole tree, still and safe, with one speckled keeper softly watching over it all. Shh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is Lull Hollow, where the grass turns silver at night and the crickets play very quietly. Here is the Nodding Elm, under the round, custard-yellow moon. And here is {name}, come on tiptoes for the big vote.',
  'Here are the birds, in every nest and on every branch: wrens and finches, a sleepy owl, and old Quackmore the duck in her bucket nest. Tonight they must choose a Night Keeper, to watch over the tree while everybody sleeps.',
  'Here is Aurelio Shimmerly the peacock. Fwip! Out fans his magnificent tail, a shimmering wheel of green and blue eyes. “Here is Gregory, here is Bartlemy, here is Little Nubb,” he says, touching each one. He has named every single eye, all two hundred of them.',
  '“Ooh,” sigh the birds. “So shiny. So swishy.” Aurelio turns slowly on the branch, so that everyone gets a good long look. Soon the whole tree is whispering, “Aurelio for Night Keeper! Aurelio for Night Keeper!”',
  'Here is Zita Quizzick the magpie, who reports all the news of Lull Hollow into an acorn-cup microphone. “Excuse me,” she says, holding it up very politely. “Before anybody votes, just one question for the peacock, please.”',
  '“If the Night Wind comes rattling through the branches and shakes a nest, what will you do?” Aurelio blinks his two real eyes. Then he fans his tail again, a little bigger, as if that were an answer. “I will… fan my tail at it?”',
  '“And if a chick has a bad dream about thunder?” asks Zita gently. Aurelio thinks very, very hard. “I will… look lovely?” he says. Nobody says ooh this time. The whole tree goes very, very quiet, like a held breath.',
  'Aurelio looks around at all the birds in all the nests. He knows the name of every eye on his tail, from Gregory to Little Nubb. But he does not know the name of a single bird in the tree. Slowly, his feathers droop.',
  'Then {name} notices something nobody else has spotted. A little piece of bark is moving along the branches. It stops at every nest, leans in close, tucks something in, and moves on, very softly, very slowly, all the way round the tree.',
  'Here is Clodagh Churrwell the nightjar, speckled brown and grey exactly like bark. Everyone always thought she was a knot in the wood, and sometimes sat on her. “Goodnight, Wren twins. Goodnight, old Quackmore,” she whispers. She knows every single name.',
  '“If the Night Wind comes,” says Clodagh softly, “I tuck the wobbly nest with moss. If a chick has a bad dream, I hum until it floats away. And if there is real trouble, I churr, loud and long, to wake the grown-ups.”',
  'Every bird chooses Clodagh, and Aurelio votes first. “A keeper should be picked for what she can do,” he says, “not for how fancy her feathers are. Not even feathers as fancy as mine. And mine are extremely fancy.”',
  'Then Aurelio folds his great tail neatly away, like a closed fan. Instead of naming his eyes, he hops from nest to nest and asks every bird its name, one by one, and says each name twice, very carefully, so he will always remember.',
  'Here is Clodagh on her very first rounds. Goodnight, Wren twins. Goodnight, Quackmore, snoring in your bucket. Goodnight, Zita, microphone tucked under a wing. Goodnight, Aurelio, who whispers every name back, just to be sure.',
  'Goodnight, {name}. Goodnight, Nodding Elm. Goodnight, round Custard Moon. Here is the whole tree, still and safe and sleeping, with one small speckled keeper softly watching over it all. Shh.',
];

export default {
  id: 'goodnight-from-the-speckled-keeper',
  title: 'Goodnight From the Speckled Keeper (Not the Peacock)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'hushed-list',
  touches: ['slow-down', 'small-outsmarts-big'],
  source: { tale: 'The Peacock and the Magpie', origin: 'Aesopic tradition' },
  blurb:
    'The birds of the Nodding Elm need a Night Keeper, and Aurelio the peacock has two hundred tail eyes, every one with a name. Then a magpie asks one small question, and {name} spots a bit of bark that knows everybody’s name. A soft, slow goodnight.',
  lesson: 'Choose a helper for what they can do, not for how fancy they look.',
  artStyle:
    'Hushed night-time watercolor on rough paper with soft ink linework, in deep indigo, moss green, silver and warm custard yellow, the colors growing darker and quieter page by page until the last spread is almost all calm blue. The Nodding Elm is a huge old tree whose top bends gently, dotted with nests, a little bucket nest for the duck, and a round custard-yellow moon behind it. Aurelio Shimmerly is a tall blue peacock with a small crest of feather-tufts and a vast green-and-gold tail of eyes; when he names them, tiny hand-lettered labels float by a few eyes (Gregory, Bartlemy, Little Nubb). Zita Quizzick is a black-and-white magpie with a glossy blue-green tail, holding an acorn-cup microphone on a twig. Clodagh Churrwell is a small nightjar, mottled brown and grey exactly like bark, with a wide gentle mouth and half-closed eyes, so well hidden that the reader must hunt for her on early pages (she is drawn on a branch in every spread from the first). Old Quackmore is a round white duck in a bucket nest; the Wren twins are two tiny brown wrens. The child wears soft pyjamas and a cardigan.',
  scenes: [
    'Lull Hollow at dusk: the Nodding Elm under a custard-yellow moon; the child tiptoeing up the silver grass. Clodagh is hidden on a branch, looking like a knot.',
    'Birds peeking from every nest: wrens, finches, a sleepy owl, old Quackmore in a bucket nest; a little sign on the trunk reads “Night Keeper Vote”.',
    'Aurelio the peacock fanning his enormous tail, with tiny labels floating by three eyes: Gregory, Bartlemy, Little Nubb.',
    'All the birds leaning out with dreamy faces, whispering; Aurelio turning slowly like a show.',
    'Zita the magpie holding up an acorn-cup microphone on a twig toward Aurelio.',
    'A wisp of wind curling round a nest; Aurelio fanning his tail at it with a puzzled look.',
    'Aurelio frozen mid-pose; every bird quiet and still, the moon behind.',
    'Aurelio’s tail drooping as he looks at a row of nests whose names he does not know.',
    'The child pointing at a piece of bark that is clearly walking along a branch to a nest.',
    'Clodagh the nightjar revealed, speckled like bark, leaning into the Wren twins’ nest with a whisper.',
    'Clodagh tucking moss round a wobbly nest, humming to a chick, a small dotted “churr” line drifting out.',
    'Every bird raising one wing for Clodagh; Aurelio’s wing up first and highest.',
    'Aurelio, tail folded like a closed fan, hopping nest to nest, saying names twice; little labels now float by the birds instead of his tail.',
    'Clodagh on her first rounds by moonlight: wrens asleep, Quackmore snoring in the bucket, Zita’s microphone tucked under a wing, Aurelio whispering names back.',
    'The whole tree asleep in deep blue, one small speckled keeper watching; the child curled at the roots, eyes closing.',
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
      ask: 'What should {name} do while everyone whispers: clap softly for Aurelio, or wait and listen?',
      options: [
        {
          icon: '👏',
          label: 'Clap softly',
          line: '{name} claps softly. Then a small voice calls out.',
        },
        {
          icon: '👂',
          label: 'Wait and listen',
          line: '{name} waits and listens. Then a small voice calls out.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} whisper to the walking bark: “Hello?” or “Who are you?”',
      options: [
        {
          icon: '👋',
          label: 'Hello?',
          line: '“Hello?” whispers {name}. The bark blinks.',
        },
        {
          icon: '❓',
          label: 'Who are you?',
          line: '“Who are you?” whispers {name}. The bark blinks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
