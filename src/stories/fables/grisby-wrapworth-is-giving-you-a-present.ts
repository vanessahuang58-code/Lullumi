import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Grisby. Big bows.',
  'One sock. For {name}.',
  'Pinecone. Jar. “Welcome.”',
  'Oats! Big bow.',
  'Nelly. Chew, chew.',
  '“For you!” Ding.',
  'Lunch tin. No bow.',
  '“Pie. My favourite.”',
  '“Like oats?” Ding!',
  'Grisby goes home.',
  'Grisby. Pie. Hm.',
  'Half the pie. Bow.',
  '“Thank you!” No ding.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Grisby. He’s a wolf. He loves to give presents with big bows on them.',
  'Here’s a present for {name}. It’s one old sock. Somebody chewed on it! “You’re welcome,” says Grisby.',
  'Here’s a present for the owl. It’s a wet pinecone. “You’re welcome,” says Grisby. He gives away things he doesn’t want.',
  'Grisby finds a field of oats. Horses like oats. But wolves don’t! So he puts a bow on it. It’s a present!',
  'Here comes Nelly, an old horse. She has a bell. It goes ding when someone tells a fib!',
  '“Nelly, I love oats,” says Grisby. He holds his lunch tin very tight. “But I saved them all for you!” Ding.',
  '{name} looks around. There’s a bow on the sock. There’s a bow on the field. But there’s no bow on Grisby’s lunch tin. Hmm.',
  '“What’s in there?” asks {name}. “It’s pie,” says Grisby. “I love pie! I mean… nothing. There’s nothing in there.”',
  '“Grisby, do you really like oats?” asks Nelly. “Yes. A little. No.” Ding, ding, ding!',
  '“You just give away things you don’t want,” says Nelly. “That’s not a real present.” Grisby goes home.',
  'Grisby sits down with his pie. He wants to eat it all. He looks at it for a long time.',
  'Then he cuts the pie in half. He puts a bow on one half. He walks all the way back up the hill.',
  '“This is for Nelly and {name},” he says. “It’s really good.” The bell doesn’t ding! It’s a real present this time.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Grisby Wrapworth. He is a wolf. He loves giving presents, with very big bows. “You’re welcome,” he says.',
  'Here is a present for {name}. It is one sock. It is a bit chewed. “You’re welcome,” says Grisby.',
  'Here is a present for the owl. It is a soggy pinecone. The snail gets an empty jar. “You’re welcome.”',
  'On Lantern Hill, Grisby finds a whole field of oats. He sniffs them. Wolves do not eat oats. He gets his ribbon.',
  'Now the field has a bow. It used all his ribbon. Here comes Nelly Hoofington, an old cart horse. Her bell goes ding.',
  '“Nelly, I saved this whole field for you,” says Grisby, with his lunch tin under his arm. “I did not eat one oat. Not one.” Ding.',
  '{name} looks at the presents. Sock, bow. Pinecone, bow. Jar, bow. Field, bow. Grisby’s lunch tin. No bow.',
  '“Grisby, what is in your lunch tin?” asks {name}. “Nothing,” says Grisby. “Blackberry pie. My favourite. Nothing.”',
  'Nelly chews slowly. “Grisby, if wolves liked oats, how many would be left?” “Lots.” Ding. “Some.” Ding. “…Fewer.”',
  '“Giving away what you don’t want is not a present,” says Nelly. “It is tidying up.” Grisby goes home.',
  'Grisby sits with his blackberry pie. He looks at the pie. The pie looks back. He has no ribbon left.',
  'He walks back up Lantern Hill. He borrows one bow from the oat field. He ties it round half his pie.',
  '“For Nelly and {name}. You’re welcome.” “Thank you, Grisby.” The bell does not ding. “Don’t get used to it.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Grisby Wrapworth. He is a tall grey wolf with a gift tag tied to one ear. He loves giving presents, wrapped in enormous bows. “You’re welcome,” he says.',
  'Here is a present for {name}. It is one sock. It is a little bit chewed. It has a bow on it the size of a cabbage. “You’re welcome,” says Grisby.',
  'Here is a present for the owl. It is a soggy pinecone. Here is a present for the snail. It is an empty jar with no lid. “You’re welcome. You’re welcome.”',
  'On top of Lantern Hill, under the ringed moon, Grisby finds a whole field of golden oats. He sniffs them. He sniffs them again. Wolves do not eat oats. He gets out his ribbon.',
  'Now the whole field has a bow. It took all his ribbon. Clip, clop. Up the hill comes Nelly Hoofington, an old cart horse with fluffy feet. The bell on her collar goes ding.',
  '“Nelly!” says Grisby. “I have saved this whole field of oats, just for you. I did not eat one single oat. Not one. You’re welcome.” Nelly chews. Ding.',
  '{name} looks at all of Grisby’s presents. Sock, bow. Pinecone, bow. Jar, bow. Field, bow. Then {name} looks at the lunch tin under Grisby’s arm. No bow. No bow at all.',
  '“Grisby,” asks {name}, “what is in your lunch tin?” “Nothing,” says Grisby. He holds it a bit tighter. “Blackberry pie. With crunchy sugar on top. My favourite. Nothing.”',
  'Nelly finishes chewing. It takes a while. “Grisby, if wolves liked oats, how many oats would be left?” “Lots,” says Grisby. Ding. “Some.” Ding. “…A few.” Ding, ding.',
  '“Giving away something you don’t want is not really a present,” says Nelly kindly. “It is tidying up.” Grisby says nothing at all. He goes home. He shuts the gate quite loudly.',
  'Grisby sits at his kitchen table with his blackberry pie. He looks at the pie. The pie looks back at him. He has no ribbon left. He used it all on the oats.',
  'So he walks all the way back up Lantern Hill. He borrows one bow from the oat field. He cuts his favourite pie in half. One ear droops. He ties the bow on anyway.',
  '“For Nelly and {name},” says Grisby. “You’re welcome.” “Thank you, Grisby,” they say. The bell does not ding. Not once. “Don’t get used to it,” says Grisby. He is already wrapping the other half.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Grisby Wrapworth. He is a tall grey wolf with a gift tag tied to one ear. It says FROM GRISBY. He loves giving presents, wrapped in enormous bows. “You’re welcome,” he says. Nobody has said thank you yet.',
  'Here is a present for {name}. It is one sock. Only one. It is a little bit chewed. It has a bow on it the size of a cabbage. “You’re welcome,” says Grisby, before anybody can say anything.',
  'Here is a present for the owl. It is a soggy pinecone. Here is a present for the snail. It is an empty jam jar with no lid. “You’re welcome. You’re welcome.” The owl and the snail look at each other.',
  'On top of Lantern Hill, under the ringed moon, Grisby finds a whole field of golden oats. He sniffs them. He sniffs them again, harder. Wolves do not eat oats. Not ever. He gets out his ribbon.',
  'Now the whole field has a bow. It took every bit of ribbon he owns. Clip, clop. Up the hill comes Nelly Hoofington, an old cart horse with feet as fluffy as slippers. The bell on her collar goes ding.',
  '“Nelly!” says Grisby, flinging out his paws. “I have saved this whole field of oats, just for you. I did not eat one single oat. Not one. You’re welcome.” Nelly chews her grass very slowly. Ding.',
  '{name} looks carefully at all of Grisby’s presents. Sock, bow. Pinecone, bow. Jar, bow. Field, bow. Then {name} looks at the lunch tin tucked under Grisby’s arm. No bow. No bow at all. Not even a little one.',
  '“Grisby,” asks {name}, “what is in your lunch tin?” “Nothing,” says Grisby. He holds it a bit tighter. “Blackberry pie. With crunchy sugar on top and a crinkly crust. My favourite. Nothing. Nothing at all.”',
  'Nelly finishes chewing. It takes quite a while. “Grisby, if wolves liked oats, how many oats would be left?” “Lots,” says Grisby. Ding. “Some.” Ding. “…A few.” Ding, ding. “Possibly a crumb.”',
  '“Giving away something you don’t even want is not really a present,” says Nelly kindly. “It is just tidying up.” Grisby says nothing at all. He goes home. He shuts the gate quite loudly. Then he opens it and shuts it again, louder.',
  'Grisby sits at his kitchen table with his blackberry pie. He looks at the pie. The pie looks back at him. He reaches for his ribbon. There is no ribbon. He used every bit of it on the oats.',
  'So he walks all the way back up Lantern Hill, grumbling. He borrows one bow from the oat field. He cuts his favourite pie exactly in half. One ear droops. Then the other. He ties the bow on anyway.',
  '“For Nelly and {name},” says Grisby. “You’re welcome.” “Thank you, Grisby,” they say together. The bell does not ding. Not once. “Don’t get used to it,” says Grisby. He is already wrapping the other half for the owl.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Grisby Wrapworth. He is a tall grey wolf with a gift tag tied to one ear. It says FROM GRISBY, in case anyone forgets. He loves giving presents, wrapped in enormous bows. “You’re welcome,” he says. Nobody has said thank you yet. He says it anyway.',
  'Here is a present for {name}. It is one sock. Only one, and nobody knows where the other one went. It is a little bit chewed. It has a bow on it the size of a cabbage. “You’re welcome,” says Grisby, before anybody can say anything.',
  'Here is a present for the owl. It is a soggy pinecone. Here is a present for the snail. It is an empty jam jar with no lid and a very old sticky smell. “You’re welcome. You’re welcome.” The owl and the snail look at each other.',
  'On top of Lantern Hill, under the ringed moon, Grisby finds a whole field of golden oats, swishing in the breeze. He sniffs them. He sniffs them again, harder. Wolves do not eat oats. Not ever. Not even with honey. He gets out his ribbon.',
  'Now the whole field has a bow. It took every last bit of ribbon he owns. Clip, clop. Clip, clop. Up the hill comes Nelly Hoofington, an old cart horse with feet as fluffy as slippers. The little brass bell on her collar goes ding.',
  '“Nelly!” says Grisby, flinging out his paws like a magician. “I have saved this whole field of oats, just for you. I did not eat one single oat. Not one. You’re welcome.” Nelly chews her grass very, very slowly. Ding.',
  '{name} looks carefully at all of Grisby’s presents, one by one. Sock, bow. Pinecone, bow. Jar, bow. Field, bow. Then {name} looks at the lunch tin tucked tightly under Grisby’s arm. No bow. No bow at all. Not even a little one.',
  '“Grisby,” asks {name}, “what is in your lunch tin?” “Nothing,” says Grisby quickly. He holds it a bit tighter. “Blackberry pie. With crunchy sugar on top and a crinkly golden crust. My absolute favourite. Nothing. Nothing at all.”',
  'Nelly finishes chewing. It takes quite a while. Everybody waits. “Grisby, if wolves liked oats, how many oats would be left in this field?” “Lots,” says Grisby. Ding. “Some.” Ding. “…A few.” Ding, ding. “Possibly one crumb.” Ding.',
  '“Giving away something you don’t even want is not really a present, dear,” says Nelly kindly. “It is just tidying up.” Grisby says nothing at all. He goes home. He shuts the gate quite loudly. Then he opens it and shuts it again, louder, to be sure.',
  'Grisby sits at his kitchen table with his blackberry pie. He looks at the pie. The pie looks back at him, crunchy and purple and perfect. He reaches for his ribbon. There is no ribbon. He used every bit of it on the oats.',
  'So he walks all the way back up Lantern Hill, grumbling the whole way. He borrows one bow from the oat field. He cuts his favourite pie exactly in half, and checks both halves are the same. One ear droops. Then the other. He ties the bow on anyway.',
  '“For Nelly and {name},” says Grisby gruffly. “You’re welcome.” “Thank you, Grisby,” they say together. The bell does not ding. Not once. “Don’t get used to it,” says Grisby. He is already wrapping the other half for the owl. Now he has no pie at all. He seems fine. Mostly.',
];

export default {
  id: 'grisby-wrapworth-is-giving-you-a-present',
  title: 'Grisby Wrapworth Is Giving You a Present (You’re Welcome)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'deadpan',
  touches: ['grumpy-heart'],
  source: { tale: 'The Wolf and the Horse', origin: "Aesop's Fables (Townsend no. 236)" },
  blurb:
    'Grisby the wolf gives the most generous presents on Lantern Hill: one chewed sock, a soggy pinecone, a whole field of oats he could never eat. Nelly the cart horse’s bell has a few questions. Ding.',
  lesson: 'A real present is something you would quite like to keep, and give anyway.',
  artStyle:
    'Dry, deadpan picture-book art in flat gouache with soft pencil edges and lots of empty space, so the jokes live in small details: a quiet hilltop of golden oats under a pale ringed moon, a crooked wooden gate, a tidy wolf kitchen. Muted ochre, sage, oatmeal and dusty plum, with one bright cherry red saved for the bows. Grisby Wrapworth is a tall, thin grey wolf with a long nose, half-closed unimpressed eyes and a brown paper gift tag tied to his left ear reading FROM GRISBY; red ribbon always trails from his coat pocket until it runs out. Nelly Hoofington is a stout old chestnut cart horse with a pale blaze, huge fluffy white feathers on her hooves like slippers, a blue collar with a small brass bell, and a mouth that is always slowly chewing. The owl is small and round and brown; the snail has a lilac shell. Grisby’s lunch tin is a battered green tin that never has a bow until the end. The child is drawn simply, calm and curious.',
  scenes: [
    'Grisby the grey wolf with a gift tag on his ear, holding out a present with an enormous red bow and looking unimpressed.',
    'The child holding one chewed sock with a bow the size of a cabbage; Grisby already walking off.',
    'The owl holding a dripping pinecone and the snail beside an empty jam jar, both in bows, glancing at each other.',
    'Grisby on Lantern Hill under the ringed moon, sniffing a field of golden oats with his nose wrinkled.',
    'The whole oat field tied with one gigantic red bow; Grisby holding an empty ribbon spool; Nelly the cart horse plodding up the hill.',
    'Grisby flinging out his paws at the field; Nelly chewing; a tiny “ding” drawn by her collar bell.',
    'A neat row of all the bowed presents; the child looking at the plain green lunch tin under Grisby’s arm.',
    'Grisby clutching the lunch tin to his chest; a tiny peek of purple pie and sugar crust under the lid.',
    'Nelly chewing slowly; Grisby looking at the huge field; three little “ding” marks floating up from the bell.',
    'Grisby walking home very straight-backed; the gate behind him drawn with small slam lines.',
    'Grisby at his kitchen table facing a perfect blackberry pie; an empty ribbon spool on its side.',
    'Grisby back on the hill, untying one bow from the oat field and slicing the pie exactly in half, both ears drooping.',
    'Nelly and the child holding half a pie with a red bow; no ding from the bell; in the background Grisby wrapping the other half for the owl, with the snail now living happily in its jam jar.',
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
      ask: 'What should {name} do with one chewed sock: wear it, or make it a sock puppet?',
      options: [
        {
          icon: '🧦',
          label: 'Wear it',
          line: '{name} wears the sock on one foot. Grisby has already gone.',
        },
        {
          icon: '🤡',
          label: 'Make a puppet',
          line: '{name} makes the sock into a puppet. Grisby has already gone.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Something is funny here. Should {name} look at the pile of presents, or at Grisby’s lunch tin?',
      options: [
        {
          icon: '🎁',
          label: 'The presents',
          line: '{name} looks at the presents first.',
        },
        {
          icon: '🥧',
          label: 'The lunch tin',
          line: '{name} looks at the lunch tin first, then back at the presents.',
        },
      ],
    },
  ],
} satisfies StarterStory;
