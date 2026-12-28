import type { PageTexts, StarterStory } from '../types';

// How passports, borders, visas and becoming a citizen work, told by the
// child's own passport, who badly wants a stamp.
//
// Facts checked against: USA.gov, "Become a U.S. citizen through
// naturalization"; Congressional Research Service IF12322, "Naturalization:
// Policy Overview and Selected Trends" (usually five years with a green card,
// three when married to a citizen; form, interview, English and civics tests,
// oath at a public ceremony); National Geographic, "A history of the passport"
// (the king of Persia's letters of safe passage for Nehemiah).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am a passport. I belong to {name}!',
  'I have a picture inside. It’s {name}!',
  'Old Passport has lots of stamps. I have none.',
  'A trip! A trip! We’re going to see Grandpa!',
  'The officer looks at my picture. “Yes! It’s you!”',
  'Up, up, up! We fly very far.',
  'A new country has its own rules.',
  '“May I come in?” “Yes, you may.”',
  'Beep! No stamp? Oh no.',
  'Hello, Grandpa! We ride a train.',
  'THUNK! A stamp! My very own stamp!',
  '“Welcome home!”',
  'Auntie Bea lives next door. She wants to be a citizen here!',
  'Auntie Bea reads and learns.',
  '“I promise!” Everybody claps!',
  'A new passport! “Hello! Your stamps will come.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello! I am a passport. I look like a little blue book. I belong to {name}. Right now, I live in a dark drawer, with some tape and an old button.',
  'You need a passport to visit another country. Look inside me! There is a picture of {name}. There is a name and a birthday, too. I tell people, “This is really {name}!”',
  'Old Passport lives in the drawer, too. He has been to many countries, and each one put a stamp in him. A stamp is a little ink picture. My pages are empty. I want a stamp!',
  'Then the drawer opens. It’s {name}! “We’re going to visit Grandpa,” says {name}. “He lives in another country, so I need you!” Hooray! Now I will get a stamp!',
  'At the airport, an officer opens me up. She looks at my picture. Then she looks at {name}. “You have a new haircut,” she says. “But yes, it’s you! Have a good trip.”',
  'We fly up in an airplane. {name} looks down at the ground. Where one country stops and the next one starts, there is a border. But {name} can’t see any line at all!',
  'A country is a bit like a house. The people who live there make the rules. They say who can come in, and how long they can stay. That is why visitors knock first.',
  'We wait in a long line. The man in front of us has a special paper called a visa. It means his visit was checked before he came, and they said, “Yes, you may come.”',
  'Now it’s our turn! An officer puts me on a machine. Beep! “Welcome!” she says, and she gives me back. Wait. Where is my stamp? “We use a computer now,” says the officer.',
  'Grandpa gives {name} a big hug. I am squashed in the pocket, and I am sad. No stamp! The next day, Grandpa says, “Let’s take a train to see my friend. She lives in the next country.”',
  'The train stops at the border. A man with a big hat opens me up. He takes out a stamp and presses it down hard. THUNK! It’s a little green train. My very first stamp!',
  'Then we fly back home. An officer looks at me and smiles at {name}. “Welcome home,” she says. Those are the best words of the whole trip. I can’t wait to show Old Passport!',
  'Our neighbor Auntie Bea comes to see my stamp. She was born in Jamaica, but she has lived here for years. “I want to be a citizen here,” she says. A citizen is someone who belongs to a country.',
  'To be a citizen, Auntie Bea has to fill in papers. She has to learn about our country and answer questions, too. So {name} helps her practice every day after school.',
  'Today is the big day! Auntie Bea lifts up her hand and makes a promise to help our country and follow its laws. Now she is a citizen! Everybody claps, and Auntie Bea cries happy tears.',
  'One day, I hear a tiny voice at Auntie Bea’s house. It’s a brand-new passport! “I don’t have any stamps,” it says. “Don’t worry,” I tell it. “First comes the trip. Then comes the THUNK!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Good morning. I am a passport. I look like a small blue book with gold letters on my front, and I belong to {name}. It’s a very important job. At least, it will be, when somebody lets me out of this drawer.',
  'A passport is a book that says who you are when you visit another country. Open me up! Here’s a picture of {name}, with a name, a birthday and a long number. It all means, “This is really {name}, and here is the country {name} belongs to.”',
  'Next to me in the drawer lies Old Passport. He’s wrinkled, and he has nineteen stamps. “When I went to a new country, they stamped me,” he says. “THUNK! Lovely sound.” I look at my own pages. Empty, empty, empty.',
  'Then one day, light! The drawer slides open, and in comes a hand. “There you are!” says {name}. “We’re going to see Grandpa. He lives in another country, so I can’t go without you.” Did you hear that, Old Passport? They can’t go without ME.',
  'At the airport, an officer opens me and looks at my picture. Then she looks at {name}. My picture is old, and {name} has grown. I hold my breath. “New haircut!” says the officer. “But it’s you, all right. Have a good trip.”',
  'Up we go, above the clouds. {name} looks out of the window to find the border. A border is the place where one country ends and the next one begins. On a map, it’s a line. But down there, {name} sees only hills and rivers.',
  'So why have borders? Well, a country is a bit like a house. The people who live there make the rules, and they decide who comes in and how long they stay. When you visit a house, you knock. When you visit a country, you show your passport.',
  'The line for visitors is very long. The man in front of us has a special page in his passport, called a visa. “I asked for it before my trip,” he says. “They checked my papers and said yes.” Some visitors need a visa, and some don’t.',
  'At last, it’s our turn. I open my pages wide. Here it comes! The officer puts me on a little glass window. Beep. “Welcome! Enjoy your visit,” she says. Beep? BEEP? “We don’t use stamps anymore,” she explains. “The computer remembers you.”',
  'Grandpa hugs {name} so hard that I get bent. I don’t mind. I’m busy being gloomy. But the next morning, Grandpa has an idea. “Let’s take the train to see my friend Lotte,” he says. “She lives over the border.” Another border?',
  'The train stops in the mountains, and an officer in a big hat comes down the aisle. He opens me to a clean page. He takes something out of his bag. He lifts it up high, and… THUNK! A little green train, right in the middle. My very own stamp!',
  'Soon it’s time to fly home. At our own airport, the officer looks at my cover, then at {name}, and she smiles. “Welcome home,” she says. I’ve thought about it a lot, and those two words are even better than a THUNK.',
  'Our neighbor Auntie Bea wants to see my stamp. “I still have my passport from Jamaica,” she says. “I’ve lived and worked here for a long time. Now I’d like to be a citizen.” A citizen is a full member of a country, who can stay forever and help choose its leaders.',
  'Some people are citizens from the day they’re born. Others, like Auntie Bea, ask to join. She fills in a long form. Then she studies, because somebody will ask her questions about our country. {name} quizzes her every day. She even studies in the bathtub.',
  'On the big day, a room is full of people from all over the world. Auntie Bea raises her right hand, and they all make the same promise together, to be loyal to this country and follow its laws. Now they are citizens! Auntie Bea laughs and cries at the same time.',
  'A few weeks later, I get to visit Auntie Bea’s kitchen. There, on the table, sits a brand-new passport. It’s so shiny! “I don’t have a single stamp,” it whispers. “I know that feeling,” I say. “Don’t you worry. First comes the trip. Then comes the THUNK.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Good morning. I am a passport. I look like a small blue book with gold letters on the front, and I belong to {name}. It is a very important job. At least, it will be, as soon as somebody lets me out of this drawer. So far I have spent my whole life beside a roll of tape and a button.',
  'Let me explain what I do. A passport is a book that proves who you are when you go to another country. Open me up, and you’ll find a photo of {name}, a birthday and a long number. I also say which country {name} belongs to. It’s as if my country is saying, “This one is ours. Please be kind.”',
  'My neighbor in the drawer is called Old Passport. He is wrinkled, he smells of coffee, and he has nineteen stamps. “Whenever I went into a new country, an officer stamped me,” he says. “THUNK! It’s the finest sound in the world.” I look at my own pages. Empty. Empty. All the way to the back, empty.',
  'Then, one morning, light! The drawer slides open, and in comes a hand I know. “There you are!” says {name}. “We’re flying to see Grandpa. He lives in another country, so I can’t go without you.” I would like you to notice those words, Old Passport. {name} can’t go without ME.',
  'At the airport, an officer opens me and looks at my photo. Then she looks at {name}. Then at the photo again. The trouble is that children grow, and photos don’t. I hold my breath, which is hard for a book. “New haircut,” says the officer at last. “But it’s you, all right. Have a wonderful trip.”',
  'Up we go, over the clouds. {name} presses a nose to the window to look for the border. A border is the place where one country ends and the next one begins. On a map, it’s a thick black line. But from up here there are only hills, rivers and one very long goat path. The line is something people have agreed on.',
  'Then why do we need one? Think of a country as a big house. The people who live in it make the rules together, and one of the things they decide is who may come in, and for how long. When you visit a house, you knock. When you visit a country, you show your passport. It’s a kind of knocking.',
  'The line for visitors goes around the corner. The man in front of us has something special glued in his passport. It’s a visa. “I had to ask for it months ago,” he says. “They read my papers, asked me some questions and said yes.” A visa is permission to come. Some visitors need one, and some don’t. It depends on the country.',
  'At last, it’s our turn. I open my pages wide. This is it! The officer lays me down on a little glass window. Beep. “Welcome! Enjoy your visit,” she says, and she hands me back. Beep? Is that all? “Lots of countries don’t use stamps now,” she explains. “The computer remembers you.” I don’t want to be remembered. I want to be THUNKED.',
  'Grandpa hugs {name} so hard that I get bent in the pocket. I don’t complain. I’m busy being gloomy. But the next morning, over toast, Grandpa holds up two tickets and says, “How about a train ride? My friend Lotte lives just over the border, in the next country.” Over the border? The NEXT country? I stop being gloomy at once.',
  'High in the mountains, the train slows down, and an officer in a tall hat comes along the aisle. He turns to a clean page. He opens his bag. He takes out something small with a wooden handle, breathes on it, lifts it up, and… THUNK! There it is, still wet: a little green train, right in the middle. My first stamp. I may cry. Ink runs, so I don’t.',
  'After many hugs, we fly home. At our own airport, there’s a shorter line, for people who live here. The officer looks at my cover, and at {name}, and smiles. “Welcome home,” she says. I have thought about this a good deal since then. Those two little words might be even better than a THUNK.',
  'Our neighbor Auntie Bea comes over to admire my stamp. “My passport is from Jamaica, where I was born,” she says. “But I’ve lived and worked here for years. I have a card that says I may stay. Now I want to be a citizen.” A citizen is a full member of a country, who can vote for its leaders and carry its passport.',
  'Many people are citizens from the day they’re born. Others, like Auntie Bea, choose it, and that takes work. In the United States, you usually have to live here for five years first. You fill in a long form. Then an officer asks you questions about the country. {name} holds up question cards every afternoon, and Auntie Bea even studies in the bathtub.',
  'On the big day, the room is full of people who were born all over the world. Auntie Bea has a new hat. Everybody raises their right hand, and they say the same promise out loud, all together: to be loyal to this country and to follow its laws. And that’s it! They are citizens. Auntie Bea laughs and cries, and squashes {name} in a hug.',
  'A few weeks later, {name} takes me along to Auntie Bea’s kitchen. There on the table, beside the teapot, lies a brand-new passport. It is so shiny that I can see myself in it. “I haven’t got a single stamp,” it whispers. “I know,” I say kindly. “It’s hard at first. But don’t you worry. First comes the trip. Then comes the THUNK.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Good morning. Allow me to introduce myself. I am a passport. I look like a small blue book with gold letters on the front, and I belong to {name}. It’s an extremely important job. At least, it will be, as soon as somebody lets me out of this drawer. So far, I have spent my entire life between a roll of tape and a button that nobody can match to a shirt.',
  'Let me explain what I do. A passport is a small book that proves who you are when you travel to another country. Inside me there’s a photo of {name}, a birthday, a long number and the name of the country {name} belongs to. When I’m handed over, it’s as if a whole country leans across the counter and says, “This one is ours. Please look after {name}.”',
  'My neighbor in the drawer is Old Passport. He’s wrinkled, he smells of coffee, and he has nineteen stamps, which he mentions every day. “Each time I entered a new country, an officer stamped me,” he sighs. “THUNK! It’s the finest sound in the world.” I turn over my own pages. Empty. Empty. Empty, all the way to the back.',
  'Then, one morning, there is light! The drawer slides open, and in comes a hand I know very well. “There you are!” says {name}. “We’re flying to see Grandpa. He lives in another country, so I can’t go without you.” I would like you to listen to that again, Old Passport. {name} can go without a toothbrush. {name} can’t go without ME.',
  'At the airport, an officer opens me up and looks at my photo. Then she looks at {name}. Then she looks at the photo again. The trouble is that children grow, and photos don’t. That’s why a child’s passport has to be replaced every few years. I hold my breath, which isn’t easy for a book. “New haircut,” she says at last. “But it’s you, all right. Have a wonderful trip.”',
  'Up we go, high above the clouds. {name} presses a nose to the window, hunting for the border. A border is the place where one country ends and the next begins. On a map, it’s a bold black line. From up here, there are only hills, a river and one very long goat path. The line isn’t painted on the ground. It’s something that people have agreed on, and everybody remembers it.',
  'Then why bother with one? Think of a country as an enormous house. The people who live there make its rules together, and one of the things they decide is who may come in, for how long, and what they may do there. When you visit a house, you knock. When you visit a country, you show your passport. If you ask me, I am the politest knock in the world.',
  'The line for visitors goes twice around the hall. The man in front of us has something fancy glued into his passport. It’s a visa. “I asked for it months ago,” he says. “I had to show where I work and how long I plan to stay, and then I waited for them to decide.” A visa is permission to come. Some travelers need one and others don’t. It depends on where they’re from and where they’re going.',
  'At last, it’s our turn. I open my pages as wide as they’ll go. This is it! The officer lays me face down on a small glass window. Beep. “Welcome! Enjoy your visit,” she says, and hands me back. Beep? Is that all? “Lots of countries have stopped using stamps,” she explains. “The computer keeps track now.” How very modern. I have waited my whole life for a THUNK, and I got a beep.',
  'Grandpa hugs {name} so hard that I get bent in the pocket. I don’t complain. I’m too busy being gloomy. But the next morning, over toast and jam, Grandpa holds up two tickets and says, “Who would like a train ride? My friend Lotte lives just over the border, in the next country.” Over the border? The NEXT country? I stop being gloomy so fast that I nearly fall into the jam.',
  'High up in the mountains, the train slows down, and an officer in a tall hat comes along the aisle. He turns to a clean page. He opens his leather bag. He takes out something small with a wooden handle, breathes on it, lifts it up, and… THUNK! There it is, still wet and shining: a little green train with the date underneath. My first stamp. I would cry, but ink runs.',
  'After a great many hugs, we fly home. At our own airport, there’s a separate line for the people who belong here. The officer looks at my cover, then at {name}, and her whole face changes. “Welcome home,” she says. I’ve thought about it a good deal since then. A country has to let its own citizens come back. It’s one of the best things about having one. It might even beat a THUNK.',
  'Our neighbor Auntie Bea comes over to admire my stamp. “My own passport is from Jamaica, where I was born,” she says. “But I’ve lived and worked here for years. I have a green card, which means I may stay. Now I’d like to be a citizen.” A citizen is a full member of a country. Citizens can vote for its leaders, carry its passport, and always come home to it.',
  'Many people are citizens from the day they’re born. Others, like Auntie Bea, choose to be, and that takes patience. In the United States, most people must live here for five years with a green card first. They fill in a very long form. Then an officer asks them questions about history and how the government works. {name} holds up question cards every afternoon. Auntie Bea even studies in the bathtub, and card nine will never be the same.',
  'On the big day, the room is full of people who were born all over the world. There are grandfathers in suits, soldiers in uniform, and Auntie Bea in a tremendous hat. Everybody raises their right hand. Together they say an oath, which is a very serious promise, to be loyal to this country and to follow its laws. And that’s it! They are citizens. Auntie Bea laughs and cries at once, and {name} disappears into a hug.',
  'A few weeks later, {name} takes me along to Auntie Bea’s kitchen. There on the table, beside the teapot, lies a brand-new passport, so shiny that I can see my own creases in it. “I haven’t got a single stamp,” it whispers. I remember that feeling. “It’s hard at first,” I say, in a voice that sounds a lot like Old Passport’s. “But don’t you worry. First comes the trip. Then comes the THUNK.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Good morning. Allow me to introduce myself. I am a passport. I look like a small blue book with gold letters on the front, and I belong to {name}. It’s an extremely important position. At least, it will be, just as soon as somebody lets me out of this drawer. So far, I have spent my entire life squeezed between a roll of tape and a button that nobody has ever been able to match to a shirt.',
  'Let me explain what I do. A passport is a small book that proves who you are when you travel to another country. Inside me there’s a photo of {name}, a birthday, a long number and the name of the country {name} belongs to. The idea is very old. Thousands of years ago, a king of Persia gave a traveler letters asking other rulers to let him pass safely. I’m that letter, with better binding. I say, “This one is ours. Please look after {name}.”',
  'My neighbor in the drawer is Old Passport. He’s wrinkled, he smells of coffee, and he has nineteen stamps, a fact that he mentions daily. “Each time I entered a new country, an officer stamped me with the date,” he sighs. “THUNK! It’s the finest sound in the world.” Then he tells me about all nineteen, in order. When he falls asleep, I turn over my own pages. Empty. Empty. Empty, all the way to the back cover.',
  'Then, one morning, there is light! The drawer slides open, and in comes a hand I know very well. “There you are!” says {name}. “We’re flying to see Grandpa. He lives in another country, so I can’t go without you.” I would like you to listen to that sentence again, Old Passport. {name} can go without a toothbrush. {name} can go without matching socks, and usually does. But {name} can’t go without ME.',
  'At the airport, an officer opens me up and looks at my photo. Then she looks at {name}. Then she looks at the photo again, for rather a long time. The trouble is that children grow, and photos don’t, which is why a child’s passport has to be replaced more often than a grown-up’s. I hold my breath, which isn’t easy for a book. “New haircut,” she says at last. “But it’s you, all right. Same eyebrows. Have a wonderful trip.”',
  'Up we go, high above the clouds. {name} presses a nose to the window, hunting for the border. A border is the place where one country ends and the next begins. On a map, it’s a bold black line. From up here, there’s only a range of hills, a silver river and one very long goat path. Sometimes a border follows a river, and sometimes it follows nothing at all. It isn’t painted on the ground. It’s an agreement, and it works because people remember it. The goats have not been told.',
  'Then why bother with one? Think of a country as an enormous house. The people who live there make its rules together, and one of the things they decide is who may come in, how long they may stay, and whether they may work there. People don’t always agree about what those rules should be, and they argue about them a lot. But the idea is simple. When you visit a house, you knock. When you visit a country, you show your passport. I am, if you ask me, the politest knock in the world.',
  'The line for visitors goes twice around the hall and back again. The man in front of us has something fancy glued into his passport. It’s a visa. “I applied for it months ago,” he says. “I had to show where I work, why I’m coming and when I plan to leave, and then I waited for them to decide.” A visa is permission to come. Some travelers need one and others don’t. It depends on which country they belong to and which one they’re visiting, so it isn’t the same for everybody.',
  'At last, it’s our turn. I open my pages as wide as they’ll go. This is it! This is the moment! The officer lays me face down on a small glass window. Beep. “Welcome! Enjoy your visit,” she says, and she hands me back. Beep? Is that all? “Lots of countries have stopped using stamps,” she explains kindly. “The computer keeps track of who comes in and who goes out.” How very modern. I have waited my entire life for a THUNK, and what I got was the noise a microwave makes.',
  'Grandpa hugs {name} so hard that I get bent in the pocket. I don’t complain. I am too busy being gloomy, and I’m rather good at it. But the next morning, over toast and jam, Grandpa holds up two tickets. “Who would like a train ride?” he says. “My friend Lotte lives just over the border, in the next country.” Over the border? The NEXT country? I stop being gloomy so suddenly that I slide off the table and very nearly land in the jam.',
  'High up in the mountains, the train slows down, and an officer in a tall hat comes swaying along the aisle. He turns to a clean page. He opens his leather bag. He takes out something small with a wooden handle, breathes on it, lifts it up, and… THUNK! There it is, still wet and shining: a little green train, with the date curving underneath it. My first stamp. I would like to cry, but I’m told that ink runs. So I simply lie open on {name}’s knee, all the way through the mountains, until I’m dry.',
  'After a great many hugs, we fly home. At our own airport, there’s a separate line for the people who belong here. The officer looks at my cover, then at {name}, and her whole face changes. “Welcome home,” she says. I’ve thought about it a good deal since then. Other countries can say yes or no to a visitor. But your own country has to let you come back, even if you’ve lost your hat, spent all your money and brought home far too much cheese. That might just be better than a THUNK.',
  'Our neighbor Auntie Bea comes over to admire my stamp. “My own passport is from Jamaica, where I was born,” she says. “But I’ve lived and worked here for years. I have a green card, which means that I may stay. Now I’d like to be a citizen.” A citizen is a full member of a country. Citizens can vote for its leaders, serve on a jury in its courts and carry its passport. “I already love the place,” says Auntie Bea. “I’d like to have a say in it.”',
  'Many people are citizens from the day they’re born. Others, like Auntie Bea, choose to be, and that takes patience. The long word for it is naturalization. In the United States, most people must live here with a green card for five years first. They fill in a very long form and have their fingerprints taken. Then an officer interviews them and asks questions about history and how the government works. {name} holds up question cards every afternoon. Auntie Bea even studies in the bathtub, and card nine will never be the same.',
  'On the big day, the room is full of people who were born all over the world. There are grandfathers in suits, soldiers in uniform, and Auntie Bea in a tremendous hat. Everybody raises their right hand. Together they say an oath, which is a very serious promise, to be loyal to this country and to defend its laws. For a second, it’s completely quiet. And that’s it! They’re citizens. Auntie Bea laughs and cries at once, and {name} disappears entirely into a hug.',
  'A few weeks later, {name} takes me along to Auntie Bea’s kitchen. There on the table, beside the teapot, lies a brand-new passport, so shiny that I can see my own creases in it. I have quite a few now. “I haven’t got a single stamp,” it whispers. Oh, I remember that feeling. “It’s hard at first,” I tell it, in a voice that sounds suspiciously like Old Passport’s. “But don’t you worry. Did I ever tell you about my little green train? No? Well, settle down. First comes the trip. Then comes the THUNK.”',
];

export default {
  id: 'passport-with-no-stamps',
  title: 'The Passport With No Stamps',
  mood: 'daytime',
  genre: 'howWorldWorks',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'shout-along'],
  blurb:
    'A brand-new passport is stuck in a drawer with a roll of tape, and all it wants is one stamp. Then {name} takes it on a trip, and the first border goes beep.',
  lesson:
    'True facts: what passports, borders and visas are for, and how someone who was born in another country can become a citizen (the steps shown are the United States’).',
  artStyle:
    'Vintage travel-poster art with a soft print grain: big simple shapes, bold flat color and long clean shadows, like posters in an old train station. Teal, coral, cream and deep navy, with gold for the letters on the cover. The passport is a small navy-blue book with a plain gold star, two tiny eyes, thin arms and a very expressive cover that bends with its moods. Old Passport is faded maroon, creased, with round reading glasses. No real country’s crest, flag or stamp is shown.',
  scenes: [
    'Inside a dim drawer: the small blue passport sitting up between a roll of tape and a big button, waving; a thin stripe of light above.',
    'The passport proudly holding itself open to show a page with a photo of the child and blank lines.',
    'Old Passport, faded and creased with reading glasses, showing off pages covered with colorful stamps; the little passport looking at its own empty page.',
    'The drawer wide open and full of light; the child’s smiling face and hand reaching in; the passport throwing its arms up.',
    'An airport counter: a friendly officer holding the open passport beside the child’s face to compare; the passport holding its breath.',
    'The child at an airplane window with the passport peeking out of a pocket; far below, green hills, a river and a winding path, with no line anywhere.',
    'A playful picture of a country as one enormous house with a wide front door, hills and trees inside its rooms, and the tiny child knocking with the passport in hand.',
    'A long winding line of travelers with suitcases; the man in front showing the child a decorated page glued in his passport.',
    'The passport lying face down on a glowing glass scanner, looking shocked; a kind officer smiling; the child waiting.',
    'Breakfast at Grandpa’s kitchen table; Grandpa holding up train tickets; the passport beside the jam jar suddenly sitting up straight.',
    'Inside a mountain train: an officer in a tall hat pressing a stamp down on the open passport with a big burst of motion; the child delighted.',
    'The home airport: an officer with a warm smile handing the passport back to the child under a big sunny window; Grandpa’s gift bag in the child’s hand.',
    'The child’s kitchen: Auntie Bea, a Jamaican woman with a bright yellow dress and a big laugh, bending down to admire the green train stamp.',
    'Auntie Bea at a table full of papers and books, the child holding up a question card with a picture on it; the passport helping to hold a pencil.',
    'A big bright room full of people from all over the world with their right hands raised; Auntie Bea in the middle in an enormous hat, the child beaming beside her.',
    'Auntie Bea’s table with a teapot: the little blue passport, now a bit creased, putting an arm around a shiny brand-new passport.',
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
      ask: 'We’re packing for the trip! What should {name} take for Grandpa: a drawing, or some cookies?',
      options: [
        {
          icon: '🖼️',
          label: 'A drawing',
          line: '{name} rolls up a drawing for Grandpa and packs it next to me. Off we go!',
        },
        {
          icon: '🍪',
          label: 'Some cookies',
          line: '{name} packs a box of cookies for Grandpa. I get crumbs on me. Off we go!',
        },
      ],
    },
    {
      afterPage: 14,
      ask: 'Auntie Bea’s big day is here! What should {name} have waiting at home for her: flowers, or a big balloon?',
      options: [
        {
          icon: '💐',
          label: 'Flowers',
          line: '{name} puts a big bunch of flowers on Auntie Bea’s table, for when she gets home.',
        },
        {
          icon: '🎈',
          label: 'A big balloon',
          line: '{name} ties a big red balloon to Auntie Bea’s gate, for when she gets home.',
        },
      ],
    },
  ],
} satisfies StarterStory;
