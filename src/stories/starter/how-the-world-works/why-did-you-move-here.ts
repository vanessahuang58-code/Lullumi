import type { PageTexts, StarterStory } from '../types';

// Why people move to a new country, told by asking the neighbors. Each
// neighbor gives one real reason: work, study, family, hunger, safety.
//
// Facts checked against: United Nations, "Global issues: Migration"; Migration
// Policy Institute, "Top statistics on global migration" (304 million people
// in 2024, 3.7% of the world).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A big truck! Somebody new is here.',
  '“Let’s say hello!” say {name} and Dream.',
  'Mr. Osei came here to bake bread.',
  'He moved. He came from far away.',
  'Dr. Souza came here to learn.',
  'The twins came to be with Grandma.',
  'Mrs. Murphy’s family came on a ship.',
  'Ms. Bird’s family was here first.',
  'Birds move! Whales move! People move, too.',
  'Knock, knock! Hello, Samira!',
  'Samira’s old home was not safe. Now she is safe.',
  'Samira has a little blue cup.',
  '“Marhaba!” That means hello!',
  'Yum! Everybody brings food to share.',
  'Look! We all came to one street.',
  'A big truck! Samira runs to say hello.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Beep, beep! A big truck stops on Maple Street. A girl gets out and sits on a box. Her name is Samira. She looks a little sad.',
  '“She is new here,” says Dream the bunny. “Why do people move?” {name} doesn’t know. “Let’s ask our neighbors,” says {name}. “We can get her a present, too.”',
  'First they go to the bakery. “I moved here to work,” says Mr. Osei. “I bake bread, and this town needed a baker.” He gives them a warm loaf for Samira.',
  '“I came from Ghana, a country far away,” says Mr. Osei. “When you leave one country to live in another one, you are an immigrant. That’s me!”',
  'Next they see Dr. Souza, the animal doctor. “I moved here to go to school,” she says. “I wanted to learn how to help sick pets.” She gives them some honey.',
  'The twins are playing outside. “We moved here to be with our grandma,” says Inés. “She was here, and we were there. We missed her too much!” says Mateo.',
  'Mrs. Murphy is very old. “My family came here a long time ago, on a big ship,” she says. “They were hungry. There was not enough food at home.”',
  'Ms. Bird is planting corn. “My family is Cherokee,” she says. “We didn’t come on a ship. Our people were already living in this land, long before there were any streets.”',
  '“Birds fly to a new place when it gets cold,” says Dream. “Whales swim to find food. So animals move, and people move, too!”',
  'Now they knock on Samira’s door. Samira doesn’t know their words yet. {name} smiles and points. “{name},” says {name}. Samira smiles back. “Samira,” she says.',
  '“There was fighting near our old home,” says Samira’s mom. “It was not safe for us, so we had to leave fast. Here, we are safe.” Dream holds her hand.',
  'Samira could only bring one small bag. She takes out a blue cup. It is from her grandma’s kitchen. When she holds it, she thinks of home.',
  'Samira misses her friends. New words are hard! {name} teaches her to say “hello.” Samira teaches {name} to say “marhaba.” That is how you say hello in Arabic, the language Samira speaks.',
  'That night, all the neighbors put their tables together in the street. Everybody brings food. There is bread and honey, rice and soup. Samira tries some of everything!',
  'Dream has a big map. Everybody puts a string on it, from their old home to Maple Street. So many strings! They all come together in one place.',
  'Beep, beep! Another truck stops on Maple Street. A boy gets out. Samira picks up a loaf of bread and runs to him. “Hello!” she says. “I’m Samira!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Beep, beep, beep! A moving truck backs up to the empty house on Maple Street. A girl climbs out and sits down on a cardboard box. Her name is Samira, and she looks a little bit sad.',
  '“She’s new,” whispers Dream the bunny. “Why do people move to a new place?” That’s a good question, and {name} doesn’t know the answer. “Let’s ask our neighbors,” says {name}. “We can collect some welcome presents on the way.”',
  'The bakery smells wonderful. “I moved here for a job,” says Mr. Osei. “I love to bake, and this town had no baker. Can you believe it? No bread!” He puts a warm loaf in their basket for Samira.',
  '“I was born in Ghana, across the ocean,” says Mr. Osei. “Moving from one country to live in another is called migration. A person who does it is called an immigrant. I’m an immigrant, and I’m a very good baker.”',
  'Dr. Souza is putting a bandage on a duck. “I moved here from Brazil to study,” she says. “The school here teaches animal doctors. I came for the school, and then I stayed for the ducks.” She adds a jar of honey.',
  'Mateo and Inés are twins, and they talk at the same time. “We moved here from Peru because our grandma lives here!” “We only saw her on the phone!” “And you can’t hug a phone!”',
  'Mrs. Murphy has a photo of a big ship. “My great-grandmother sailed here from Ireland,” she says. “The potato plants got sick, and people had nothing to eat. She was brave. She came with one coat and one spoon.”',
  'Ms. Bird is planting corn. “My family is Cherokee,” she says. “Nobody in my family came on a ship. Our people lived in this land for thousands of years before there was a town. This corn is a very old kind.”',
  '“Geese move when winter comes,” says Dream, counting on her paws. “Whales swim a long way to find food. So moving isn’t strange at all. Animals have always done it, and so have people.”',
  'Now the basket is full. Knock, knock! Samira opens the door a tiny bit. She speaks Arabic, and she doesn’t know their words yet. So {name} points and says, “{name}.” Samira points, too. “Samira!” she says, and she smiles.',
  '“We come from Syria,” says Samira’s mom. “There was a war, and our home was not safe. We had to leave quickly.” People who must leave their country to be safe are called refugees. “We are safe now,” she says.',
  'Samira had room for only one special thing. She unwraps a little blue cup from her grandma’s kitchen. It has a chip on one side. When Samira holds it, she can almost smell her grandma’s tea.',
  'A new place is hard at first. Samira misses her friends, and all the words sound strange. So {name} teaches her “hello,” and Samira teaches {name} “marhaba,” which is hello in Arabic. Now they both know two hellos!',
  'That evening, the neighbors push their tables together, right down the middle of the street. There is bread from Mr. Osei, soup from Mrs. Murphy and warm rice from Samira’s mom. The twins eat four bowls.',
  'Dream unrolls a big map. Everybody pins a string on it, from the place their family came from. The strings cross oceans and mountains, and every one of them ends on Maple Street. It looks like a star!',
  'A few weeks later… beep, beep, beep! Another truck stops on Maple Street, and a boy sits down on a box. Samira grabs a warm loaf of bread. She knows just what to do. “Hello!” she calls. “I’m Samira!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Beep, beep, beep! A moving truck backs up to the empty house at the end of Maple Street. Out come two chairs, a rolled-up rug and a girl named Samira. She sits down on a cardboard box and looks at her shoes, as if she isn’t sure they belong here.',
  '“She’s new,” whispers Dream the bunny, and her ears droop, because Dream knows what it is like to miss somebody. “Why would anyone leave home?” {name} doesn’t know. “Let’s ask our neighbors,” says {name}. “We can fill a welcome basket on the way.”',
  'The first stop is the bakery, because it smells the best. “I moved here for work,” says Mr. Osei, with flour up to his elbows. “My cousin wrote to me. She said, ‘This town has no baker!’ I packed that same week.” He puts a warm loaf in the basket.',
  '“I was born in Ghana, in Africa,” he says. “Moving from one place to live in another is called migration. Someone who comes to live in a new country is an immigrant.” He taps the bread. “New people bring new recipes, too. This one is my mother’s.”',
  'Dr. Souza, the animal doctor, is bandaging a duck. “I came from Brazil to study,” she says. “I wanted to be a vet, and there was a very good school here. I planned to go home after that. Then I met my husband, and this duck.” She adds a jar of honey.',
  'Mateo and Inés are twins, so they answer at the same time. “We came from Peru to live with our grandma!” “Before that, we only saw her on a screen!” “And you can’t hug a screen!” Lots of people move for the same reason: to be together with their family.',
  'Mrs. Murphy shows them a brown old photo of a ship. “My great-grandmother came from Ireland,” she says. “A sickness ruined the potato plants, and there wasn’t enough to eat. She crossed the ocean with one coat, one spoon and her sister.” The spoon still hangs on the wall.',
  'Ms. Bird is planting corn in her garden. “My family is Cherokee,” she says. “We didn’t come here from another country. Native people lived all over this land for thousands of years before the ships came. My grandmother’s grandmother grew this very same kind of corn.”',
  'Dream counts on her paws. “Geese fly south when it gets cold. Whales swim across whole oceans to find food. And people move for work, for school, for family, and to find food or safety.” About four out of every hundred people on Earth live in a country they moved to.',
  'Now the basket is so heavy that it takes two to carry it. Knock, knock! The door opens a crack. Samira speaks Arabic, and she doesn’t understand their words yet. So {name} points and says, “{name}.” Samira thinks for a moment. Then she points, too. “Samira!”',
  'Samira’s mother has learned some English, and she tells them the rest. “We are from Syria. There was a war, and our street was not safe, so we left quickly.” People who have to leave their country because of danger are called refugees. “It was a long trip,” she says. “But here, we can sleep.”',
  'When you leave in a hurry, you can’t bring much. Samira brought one special thing: a little blue cup from her grandma’s kitchen. She unwraps it from a sock to show them. It has a chip on the rim, just where her grandma used to rest her thumb.',
  'Moving is hard, even when the new place is nice. Samira misses her best friend, and everybody talks too fast. So {name} teaches her “hello,” slowly. Samira teaches {name} “marhaba,” which is hello in Arabic. {name} says it wrong twice, and they both laugh.',
  'That evening, the neighbors carry out their tables and push them together, all down the middle of the street. There is bread from Mr. Osei, soup from Mrs. Murphy, corn from Ms. Bird, and a mountain of rice from Samira’s mother. Nobody goes home hungry, not even the duck.',
  'After supper, Dream unrolls a big map. Everybody pins a string to the place their family came from, and pulls it to Maple Street. Ms. Bird’s string is the shortest. Samira’s is one of the longest. When they are done, the strings look like a star, with their own street in the middle.',
  'A few weeks later, beep, beep, beep! Another truck backs up to another empty house. A boy sits down on a box and looks at his shoes. Samira knows exactly how that feels. She grabs a warm loaf and runs across the street. “Hello!” she calls. “I’m Samira. Do you like bread?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Beep, beep, beep! A moving truck backs up to the empty house at the end of Maple Street, the one with the crooked mailbox. Out come two chairs, a rolled-up rug and, last of all, a girl named Samira. She sits down on a cardboard box and studies her shoes, as if she isn’t sure they belong on this sidewalk.',
  '“She’s new,” whispers Dream the bunny, and her ears droop. Dream’s own family lives far away, so she knows what missing somebody feels like. “Why would anyone leave their home?” {name} thinks about it and has no idea. “Let’s ask our neighbors,” says {name}. “And let’s take a basket, so we can bring her something from each of them.”',
  'They start at the bakery, because it smells the best. “I moved here for work,” says Mr. Osei, who has flour up to his elbows. “My cousin wrote me a letter that said, ‘This town is lovely, but it has no baker.’ No baker! I packed my rolling pin that same week.” He lays a warm loaf in the basket, wrapped in a cloth.',
  '“I was born in Ghana, in West Africa,” he tells them. “When people move from one place to live in another, we call it migration. When you come to live in a new country, you’re an immigrant there.” He taps the crust. “Immigrants don’t only bring suitcases. We bring songs and jokes and recipes. This bread is my mother’s.”',
  'Next door, Dr. Souza the vet is bandaging a very cross duck. “I came from Brazil to study,” she says. “There was a famous school here for animal doctors. I promised my father I’d be home in five years. That was twenty years ago! I fell in love with my husband, and with my patients.” The duck quacks. She adds a jar of honey.',
  'Mateo and Inés are twins, so they answer at the same time. “We came from Peru to live with our grandma!” “Before that, she was just a face on a screen!” “She read us stories, but the picture always froze at the good part!” “And you can’t hug a screen!” A great many people move for just this reason: they want their family to be together.',
  'Mrs. Murphy takes down a faded photo of a ship. “My great-grandmother sailed here from Ireland,” she says. “A disease had ruined the potatoes, and potatoes were nearly all that poor families had to eat. She was sixteen. She crossed the ocean with one coat, one spoon and her little sister.” The spoon hangs in a frame on the wall, polished bright.',
  'Ms. Bird is on her knees, planting corn. “My family is Cherokee,” she says, “so my story starts right here. Native people lived all across this land for thousands of years before the ships arrived. Later, my people were forced to leave their homes, and that was very wrong. But we kept our language, our stories and our seeds.” She puts a small bag of them in the basket.',
  'Dream counts it up on her paws. “Geese migrate when it gets cold, and whales migrate to find food. People migrate for work, for school, for family, for food and for safety.” It happens all over the world. More than three hundred million people live in a country they moved to. That is about four people out of every hundred.',
  'By now the basket is so heavy that it takes two to carry it. Knock, knock! The door opens just a crack, and one brown eye looks out. Samira speaks Arabic, and their words are only noises to her. So {name} tries something simpler, points and says, “{name}.” There is a long, thinking sort of pause. Then the door opens wide. “Samira!” says Samira.',
  'Samira’s mother speaks some English, and over a cup of tea she tells them the rest. “We are from Syria. There was a war there, and it came too close to our street. We couldn’t wait and we couldn’t pack.” People who must leave their country to escape danger are called refugees. “It was a long journey,” she says. “But last night, we all slept until morning.”',
  'When you leave in a hurry, you have to choose. Samira chose one special thing, and she carried it the whole way inside a sock: a little blue cup from her grandma’s kitchen. There is a chip on the rim, just where her grandma used to rest her thumb. Samira rests her own thumb there now. It fits.',
  'Even a safe, friendly place can feel lonely at first. Samira misses her best friend, and everybody here talks as if they are late for a train. So {name} slows down and teaches her “hello.” Samira teaches {name} “marhaba,” which is hello in Arabic. {name} gets it wrong twice. The second time, Samira laughs so hard that she gets the hiccups.',
  'That evening, all the neighbors carry out their tables and push them together, right down the middle of Maple Street. There is bread from Mr. Osei, soup from Mrs. Murphy, corn from Ms. Bird, and a steaming mountain of rice with almonds from Samira’s mother. The twins eat four bowls each. Nobody goes home hungry, not even the duck.',
  'After supper, Dream unrolls an enormous map. One by one, the neighbors pin a string to the place their family came from and pull it all the way to Maple Street. Mr. Osei’s string crosses an ocean. Ms. Bird’s is the shortest and the oldest. When the last pin goes in, everybody steps back. The strings make a star, and their own small street is in the middle of it.',
  'A few weeks later, beep, beep, beep! Another truck backs up to another empty house. A boy climbs out, sits down on a cardboard box and studies his shoes. Samira is watching from her window, and she remembers exactly how that feels. She grabs a warm loaf of bread and is across the street before the truck has even stopped beeping. “Hello!” she calls. “I’m Samira. Do you like bread?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Beep, beep, beep! A moving truck backs up to the empty house at the end of Maple Street, the one with the crooked mailbox. Out come two chairs, a rolled-up rug, a lamp without a shade and, last of all, a girl named Samira. She sits down on a cardboard box and studies her shoes, as if she isn’t at all sure that they belong on this particular sidewalk.',
  '“She’s new,” whispers Dream the bunny, and her ears droop. Dream’s own family lives very far away, so she is something of an expert at missing people. “Why would anybody leave their home on purpose?” {name} thinks hard about it and has no idea. “Let’s ask our neighbors,” says {name}. “Somebody must know. And let’s take a basket, so that we can bring her a little something from each of them.”',
  'They begin at the bakery, because it smells the best. “I moved here for work,” says Mr. Osei, who has flour all the way up to his elbows. “My cousin wrote me a letter. It said, ‘This is a lovely town, but it has no baker.’ No baker! I read it twice, to be certain. Then I packed my rolling pin that very same week.” He lays a warm loaf in the basket and tucks a cloth around it like a blanket.',
  '“I was born in Ghana, in West Africa,” he tells them. “When people move from one place to live in another, that is called migration. If you leave a country, you are an emigrant from there. When you settle in a new one, you are an immigrant here. So I’m both!” He taps the crust, and it sounds like a drum. “We don’t only bring suitcases, you know. We bring songs and jokes and recipes. This bread is my mother’s.”',
  'Next door, Dr. Souza the vet is bandaging an extremely cross duck. “I came from Brazil to study,” she says. “There was a famous school here for animal doctors, and I promised my father that I would be home again in five years. That was twenty years ago! First I fell in love with my husband, and then with my patients.” The duck tries to bite her. “Most of my patients,” says Dr. Souza, and she adds a jar of honey.',
  'Mateo and Inés are twins, so naturally they answer at the same time. “We came from Peru to live with our grandma!” “Before that, she was just a face on a screen!” “She read us bedtime stories, but the picture always froze at the good part!” “And you can’t hug a screen. We tried!” A great many of the people who move to another country do it for exactly this reason: they want their family to be together in one place.',
  'Mrs. Murphy takes down a faded photograph of a ship. “My great-grandmother sailed here from Ireland,” she says. “A disease had ruined the potatoes year after year, and potatoes were nearly all that poor families had to eat. That time was called the Great Famine. She was sixteen years old, and she crossed the ocean with one coat, one spoon and her little sister.” The spoon hangs in a frame on the wall, polished as bright as a medal.',
  'Ms. Bird is on her knees in the garden, planting corn. “My family is Cherokee,” she says, “so my story doesn’t start with a ship. Native people lived all across this land for thousands of years before the ships arrived. Later, the government forced my people to leave their homes and walk hundreds of miles. That was very wrong. But we kept our language, our stories and our seeds.” She pours a few into a small bag and sets it in the basket.',
  'Dream adds it all up on her paws. “Geese migrate when it gets cold, and whales migrate to find food. People migrate for work, for school and for family, and because of hunger or danger.” She runs out of paws. It happens all over the world, and it always has. Today, more than three hundred million people live in a country they moved to. That sounds enormous, and it is, but it’s only about four people out of every hundred. Most people stay.',
  'By now the basket is so heavy that it takes two to carry it. Knock, knock! The door opens just a crack, and one brown eye looks out. Samira speaks Arabic, and so far their language is only a stream of noises to her. {name} decides to try something simpler, points and says, “{name}.” There is a long, thinking sort of pause. Then the door swings wide open, and a finger points right back. “Samira!” says Samira.',
  'Samira’s mother speaks some English, and over small glasses of sweet tea she tells them the rest. “We are from Syria. There was a war there, and it came too close to our street. We couldn’t wait, and we could hardly pack.” People who must leave their country to escape danger are called refugees, and many countries have promised to help protect them. “It was a long journey,” she says, “with a great deal of waiting. But last night, we all slept until morning.”',
  'When you leave in a hurry, you have to choose what matters. Samira chose one special thing, and she carried it the whole way inside a wool sock: a little blue cup from her grandma’s kitchen. It isn’t worth any money, and there is a chip on the rim, just where her grandma used to rest her thumb while she told stories. Samira rests her own thumb there now. It fits perfectly.',
  'Even a safe and friendly place can feel lonely at first. Samira misses her best friend, the lemon tree outside her window, and knowing what everybody is laughing about. People here talk as if they are late for a train. So {name} slows down and teaches her “hello.” In return, Samira teaches {name} “marhaba,” which is hello in Arabic. {name} gets it wrong twice, and the second time, Samira laughs so hard that she gets the hiccups.',
  'That evening, all the neighbors carry out their tables and push them together, end to end, right down the middle of Maple Street. There is bread from Mr. Osei, soup from Mrs. Murphy, roasted corn from Ms. Bird, and a steaming mountain of rice with toasted almonds from Samira’s mother. The twins eat four bowls each and have to lie down. Nobody goes home hungry, not even the duck, who has forgiven everybody.',
  'After supper, Dream unrolls an enormous map. One by one, the neighbors pin a string to the place their family came from, and pull it all the way to Maple Street. Mr. Osei’s string crosses an ocean. Samira’s crosses a sea, two mountain ranges and an ocean as well. Ms. Bird’s is the shortest and by far the oldest. When the last pin goes in, everybody steps back to look. The strings have made a star, and their own small street is shining in the middle of it.',
  'A few weeks later, beep, beep, beep! Another moving truck backs up to another empty house. A boy climbs out, sits down on a cardboard box and begins to study his shoes. Samira is watching from her window, and she remembers exactly how interesting shoes can be when you don’t know a single person. She grabs a warm loaf of bread, and she is across the street before the truck has even stopped beeping. “Hello!” she calls. “I’m Samira. Do you like bread?”',
];

export default {
  id: 'why-did-you-move-here',
  title: 'Why Did You Move Here?',
  mood: 'daytime',
  genre: 'howWorldWorks',
  voice: 'curious-why',
  touches: ['ask-why', 'big-little-moments'],
  blurb:
    'A new girl sits on a box beside a moving truck. Together, {name} and Dream the bunny go door to door to fill a welcome basket, and every neighbor has a different story to tell about how they came to live there.',
  lesson:
    'True facts: people move to new countries for work, school, family, food or safety; what the words migration, immigrant and refugee mean; and how one friendly hello helps.',
  artStyle:
    'Cut-paper collage with hand-painted papers: a sunny brick street of narrow houses, each front door a different bright color and pattern that hints at where the family came from. Warm tomato red, marigold, sky blue and leaf green on cream. Paper edges and soft shadows show, like a small paper theater. Dream is a white bunny with a pink nose and long ears. Samira has dark curly hair, brown eyes, a yellow sweater and a blue skirt. Kind, everyday, never sad for long.',
  scenes: [
    'A moving truck at an empty brick house with a crooked mailbox; Samira sitting on a cardboard box looking at her shoes; the child and Dream the bunny watching from across the street.',
    'The child and Dream setting off down the street with an empty wicker basket, a row of colorful front doors ahead of them.',
    'Inside a small bakery: Mr. Osei, a cheerful Ghanaian baker with flour up to his elbows, laying a warm loaf in the basket.',
    'Mr. Osei pointing to a framed picture of a sunny town in Ghana above his oven; the child and Dream looking up; loaves on every shelf.',
    'Dr. Souza the vet, a Brazilian woman with a long braid, bandaging the wing of a cross white duck; a jar of honey on the table; the child holding the bandage roll.',
    'Twins Mateo and Inés hugging their small grandmother on the front steps, all three laughing; the child and Dream in front of them with the basket.',
    'Mrs. Murphy, a very old lady with white hair, holding an old brown photo of a ship; an old spoon in a frame on the wall behind her.',
    'Ms. Bird, a Cherokee woman in a blue work shirt, kneeling in her garden and pouring colorful corn seeds into the child’s hands.',
    'The child and Dream resting on a wall with the full basket; geese flying in a V over the rooftops, and a whale-shaped cloud.',
    'Samira’s front door open; the child pointing at the child’s own chest and smiling; Samira pointing at herself and starting to smile.',
    'Samira’s mother pouring tea at a low table among moving boxes; the child, Dream and Samira sitting on the rolled-out rug; a calm evening light.',
    'Close view of Samira holding a small blue cup with a chipped rim, an old gray sock beside it; the child leaning in to look.',
    'The child and Samira sitting on the front steps, both laughing, with a speech bubble shape cut from paper between them; Dream clapping her paws.',
    'A long row of mismatched tables down the middle of the street at dusk, all the neighbors eating together under strings of lights; the duck under the table with a piece of bread.',
    'A big map on a wall with many colored strings that all meet at one point like a star; all the neighbors standing back to look at it.',
    'A new moving truck at another house; a boy sitting on a box; Samira running across the street to him with a loaf of bread, the child and Dream behind her.',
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
      ask: 'What should {name} put in the welcome basket first: a drawing, or a flower?',
      options: [
        {
          icon: '🖍️',
          label: 'A drawing',
          line: '{name} draws a big yellow sun and puts it in the basket. Now for the neighbors!',
        },
        {
          icon: '🌼',
          label: 'A flower',
          line: '{name} picks a yellow flower and puts it in the basket. Now for the neighbors!',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Everybody is having supper together tonight! What should {name} bring: lemonade, or paper lanterns?',
      options: [
        {
          icon: '🍋',
          label: 'Lemonade',
          line: '{name} and Samira squeeze lemons and make a big jug of lemonade.',
        },
        {
          icon: '🏮',
          label: 'Paper lanterns',
          line: '{name} and Samira make paper lanterns to hang above the tables.',
        },
      ],
    },
  ],
} satisfies StarterStory;
