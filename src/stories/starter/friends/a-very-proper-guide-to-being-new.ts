import type { PageTexts, StarterStory } from '../types';

// A polite, formal how-to guide written by Pip herself, chapter by chapter,
// which keeps having to be corrected as her first day goes along.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A Guide to Being New. By Pip.',
  'Rule one: be early. Too early!',
  'Rule two: bow. Bonk! Hi, {name}!',
  'Rule three: talk about ice. No ice!',
  'Flap, flap! Hats fly!',
  'Rule five: wait. Wait. Wait.',
  'Eleven clouds.',
  'Lunch is loud.',
  '“Pip-pip-pirrup!” Nobody hears.',
  '“Pip-pip-pirrup!” It’s {name}!',
  'Everyone calls! Pirrup!',
  'Found!',
  '“May I play?” “Yes!”',
  'Tag! Waddle, waddle!',
  'Hats for everyone!',
  'Pip-pip-pirrup, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A Very Proper Guide to Being New. By Pip the penguin.',
  'Chapter One: be on time. I came forty minutes early. The door was locked.',
  'Chapter Two: bow and say your name. I bowed so low I tipped over. {name} helped me up.',
  'Chapter Three: talk about the weather. “Lovely ice,” I said. “It’s spring,” said Lumi.',
  'Chapter Four: don’t look nervous. My flippers flapped. Everyone’s hats blew off.',
  'Chapter Five: wait to be asked. I waited. Nobody asked me to play.',
  'Waiting can take a long time. I counted eleven clouds.',
  'Chapter Six: lunch. It was loud. Penguins find each other by their calls.',
  'So I did my call: “Pip-pip-pirrup!” Nobody here knew it. Nobody answered.',
  'Then, from across the room: “Pip-pip-pirrup!” It was {name}!',
  'Then Lumi did it. Then Dream. Then everybody. Pip-pip-pirrup!',
  'Chapter Seven: make your call, and let friends find you.',
  'Chapter Eight: you can ask, too. “May I play tag?” I asked. “Yes!”',
  'I was “it.” I waddled. Everyone let me catch them anyway.',
  'Tomorrow I’ll come only twenty minutes early, with hats for everyone.',
  'The End. Signed, Pip. P.S. Pip-pip-pirrup, {name}. That means see you tomorrow.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A Very Proper Guide to Being New. By Pip. (Penguin. Formerly of Frost Bay. Newly of Lantern Meadow.)',
  'Chapter One: Arriving. One must always be on time. I arrived forty minutes early. The door was locked. I waited very properly on the step.',
  'Chapter Two: Hello. One must bow and say one’s full name. “Good morning. I am Pip Pemberton Penguin.” I bowed so low I tipped over. Bonk. {name} helped me up.',
  'Chapter Three: Conversation. One must talk about the weather. “Lovely ice today,” I said to Lumi. “There’s no ice,” said Lumi. “It’s spring.” I had not prepared for spring.',
  'Chapter Four: Never look nervous. But my flippers flap when I am nervous. They flapped. Dream’s paper hat blew off. Then Nova’s. Then every hat in the room. Everyone chased hats.',
  'Chapter Five: Joining In. One must wait to be asked. So I waited. The others played tag. Nobody asked me. They thought I was busy being proper.',
  'Note: waiting to be asked can take a very long time. I counted the clouds. There were eleven. One looked like a fish.',
  'Chapter Six: Lunch. Lunch was very loud. In Frost Bay, every penguin has its own special call, and families find each other by voice, even in a crowd of thousands.',
  'So I did my call, quietly: “Pip-pip-pirrup!” But nobody here knows my call. Nobody answered. I sat alone, holding my fish sandwich, very properly.',
  'Then, from across the room: “Pip-pip-pirrup!” It was {name}! A little wobbly. Quite wrong in the middle. Absolutely perfect.',
  'Then Lumi tried it. Then Dream. Then Nova, in a bored sort of way, but she did it. The whole room was pip-pip-pirruping. I have never felt so properly found.',
  'Chapter Seven, which I am adding now: Being Found. Sometimes you don’t have to go and find friends. You just make your call, and let them find you.',
  'Chapter Eight: Things I Was Wrong About. Bowing: not needed. Ice: only in winter. Waiting to be asked: you may also ask. So I asked. “May I play tag?” “Yes!”',
  'I was “it” first. Penguins are not fast on land. I waddled as fast as I could. Everyone let me catch them anyway. Most improper. Very kind.',
  'Chapter Nine: Tomorrow. Tomorrow I will arrive only twenty minutes early. And I will bring paper hats for everyone, with chin straps.',
  'The End of the Guide. Signed, Pip. P.S. Pip-pip-pirrup, {name}. That means: see you tomorrow.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A Very Proper Guide to Being New. Written by Pip. (Penguin. Formerly of Frost Bay. Newly of Lantern Meadow. Wearer of a very smart bow tie.)',
  'Chapter One: Arriving. One must always be on time. I arrived forty minutes early, to be safe. The door was locked. I waited very properly on the step, with my flippers folded.',
  'Chapter Two: Hello. One must bow and say one’s full name. “Good morning. I am Pip Pemberton Penguin.” I bowed so low that I tipped right over. Bonk. {name} helped me up, which was kind.',
  'Chapter Three: Conversation. One must talk about the weather. “Lovely ice today,” I said to Lumi. “There’s no ice,” said Lumi. “It’s spring.” I had not prepared for spring. At all.',
  'Chapter Four: Never look nervous. But my flippers flap when I am nervous. They flapped. Dream’s paper hat blew off. Then Nova’s. Then every hat in the whole room. Everyone spent ten minutes chasing hats.',
  'Chapter Five: Joining In. One must wait politely to be asked. So I waited. The others played tag. Nobody asked me. They thought I was very busy being proper. I was, a bit.',
  'Note: waiting to be asked can take a very long time. I counted the clouds while I waited. There were eleven. One of them looked a lot like a fish.',
  'Chapter Six: Lunch. Lunch was very, very loud. In Frost Bay, every penguin has its very own special call, and families find each other by voice alone, even in a crowd of thousands.',
  'So I did my call, quietly: “Pip-pip-pirrup!” But nobody here knows my call. Nobody answered. I sat by myself, holding my fish sandwich, very properly, and looked at my feet.',
  'Then, from across the room, came an answer: “Pip-pip-pirrup!” It was {name}! A little wobbly. Quite wrong in the middle part. Absolutely, completely perfect.',
  'Then Lumi tried it. Then Dream. Then Nova, in a bored sort of way, but she did it all the same. Soon the whole room was pip-pip-pirruping. I have never felt so properly found.',
  'Chapter Seven, which I am adding just now: Being Found. Sometimes you don’t have to go and find friends. You just make your own call, and let them find you.',
  'Chapter Eight: Things I Was Wrong About. Bowing: not needed. Ice: only in winter. Waiting to be asked: you may also ask. So I asked. “May I please play tag?” “Yes!” said everyone.',
  'I was “it” first. Penguins are not very fast on land. I waddled as fast as I possibly could. Everyone let me catch them anyway. Most improper. Very, very kind.',
  'Chapter Nine: Tomorrow. Tomorrow I will arrive only twenty minutes early. And I will bring paper hats for everyone, with chin straps, in case of flapping.',
  'The End of the Guide. Signed, Pip. P.S. Pip-pip-pirrup, {name}. In penguin, that means: see you tomorrow.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A Very Proper Guide to Being New. Written by Pip. (Penguin. Formerly of Frost Bay. Newly of Lantern Meadow. Wearer of a very smart red bow tie, which I tied myself, twice.)',
  'Chapter One: Arriving. One must always be on time. I arrived forty minutes early, just to be safe. The door was locked. I waited very properly on the step, with my flippers folded, and practiced my bow.',
  'Chapter Two: Hello. One must bow and say one’s full name. “Good morning. I am Pip Pemberton Penguin.” I bowed so low that I tipped right over onto my beak. Bonk. {name} helped me up, which was extremely kind.',
  'Chapter Three: Conversation. One must always talk about the weather. “Lovely ice today,” I said to Lumi. “There’s no ice,” said Lumi. “It’s spring.” I had not prepared for spring. Not even one bit.',
  'Chapter Four: Never look nervous. But my flippers flap when I am nervous, all by themselves. They flapped. Dream’s paper hat blew off. Then Nova’s. Then every hat in the whole room. Everyone spent ten minutes chasing hats.',
  'Chapter Five: Joining In. One must wait politely to be asked. So I waited. The others played tag, running and shrieking. Nobody asked me. They thought I was much too busy being proper. I was, a bit.',
  'Note: waiting to be asked can take a very, very long time. I counted the clouds while I waited. There were eleven of them. One looked a great deal like a fish. I did not mention it to anyone.',
  'Chapter Six: Lunch. Lunch was very, very loud. In Frost Bay, we have a trick for that. Every penguin has its very own special call, and families find each other by voice alone, even in a crowd of thousands.',
  'So I did my call, quietly: “Pip-pip-pirrup!” But nobody here knows my call. Nobody answered it. I sat by myself, holding my fish sandwich, very properly, and looked at my feet for quite a while.',
  'Then, from across the room, came an answer: “Pip-pip-pirrup!” It was {name}! A little wobbly. Quite wrong in the middle part. Absolutely, completely, entirely perfect.',
  'Then Lumi tried it. Then Dream. Then Nova, in a bored sort of way, but she did it all the same. Soon the whole room was pip-pip-pirruping, louder and louder. I have never in my life felt so properly found.',
  'Chapter Seven, which I am adding just now, in pencil: Being Found. Sometimes you don’t have to go and find friends all by yourself. You just make your own call, and let them find you.',
  'Chapter Eight: Things I Was Wrong About. Bowing: not needed. Ice: only in winter. Waiting to be asked: you may also ask. So I asked, in my politest voice. “May I please play tag?” “Yes!” said everyone at once.',
  'I was “it” first. Penguins are not very fast on land; we are much faster in the water. I waddled as fast as I possibly could. Everyone let me catch them anyway. Most improper. Very, very kind.',
  'Chapter Nine: Tomorrow. Tomorrow I will arrive only twenty minutes early, which is still quite early. And I will bring paper hats for everyone, with chin straps, in case of flapping.',
  'The End of the Guide. Signed, Pip, with a very neat signature. P.S. Pip-pip-pirrup, {name}. In penguin, that means: see you tomorrow.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'A Very Proper Guide to Being New. Written by Pip. (Penguin. Formerly of Frost Bay. Newly of Lantern Meadow. Wearer of a very smart red bow tie, which I tied myself, twice, to be absolutely sure.)',
  'Chapter One: Arriving. One must always be on time. I arrived forty minutes early, just to be safe. The door was locked. I waited very properly on the step, with my flippers folded, and practiced my bow seventeen times.',
  'Chapter Two: Hello. One must bow and say one’s full name. “Good morning. I am Pip Pemberton Penguin.” I bowed so low that I tipped right over onto my beak. Bonk. {name} helped me up, which was extremely kind and not in my guide at all.',
  'Chapter Three: Conversation. One must always talk about the weather. “Lovely ice today,” I said to Lumi. “There’s no ice,” said Lumi. “It’s spring.” I had not prepared for spring. Not even one bit. I had prepared three ice facts.',
  'Chapter Four: Never look nervous. But my flippers flap when I am nervous, all by themselves, like little fans. They flapped. Dream’s paper hat blew off. Then Nova’s. Then every hat in the whole room. Everyone spent ten minutes chasing hats.',
  'Chapter Five: Joining In. One must wait politely to be asked. So I waited. The others played tag, running and shrieking and laughing. Nobody asked me. They thought I was much too busy being proper. I was, a bit.',
  'Note: waiting to be asked can take a very, very long time. I counted the clouds while I waited. There were eleven of them. One looked a great deal like a fish. I did not mention it to anyone, though I wanted to.',
  'Chapter Six: Lunch. Lunch was very, very loud. In Frost Bay, we have a trick for that. Every penguin has its very own special call, and families find each other by voice alone, even in a crowd of many thousands.',
  'So I did my call, quietly: “Pip-pip-pirrup!” But nobody here knows my call. Nobody answered it. I sat by myself at the end of a long table, holding my fish sandwich, very properly, and looked at my feet for quite a while.',
  'Then, from across the room, came an answer: “Pip-pip-pirrup!” It was {name}! A little wobbly. Quite wrong in the middle part. Rather too loud at the end. Absolutely, completely, entirely perfect.',
  'Then Lumi tried it. Then Dream. Then Nova, in a bored sort of way, but she did it all the same. Soon the whole room was pip-pip-pirruping, louder and louder, until the windows hummed. I have never in my life felt so properly found.',
  'Chapter Seven, which I am adding just now, in pencil, in the margin: Being Found. Sometimes you don’t have to go and find friends all by yourself. You just make your own call, as bravely as you can, and let them find you.',
  'Chapter Eight: Things I Was Wrong About. Bowing: not needed. Ice: only in winter. Waiting to be asked: you may also ask. So I asked, in my politest voice. “May I please play tag?” “Yes!” said everyone at once.',
  'I was “it” first. Penguins are not very fast on land; we are much, much faster in the water. I waddled as fast as I possibly could. Everyone let me catch them anyway. Most improper. Very, very kind.',
  'Chapter Nine: Tomorrow. Tomorrow I will arrive only twenty minutes early, which is still quite early, but less. And I will bring paper hats for everyone, with chin straps, in case of flapping.',
  'The End of the Guide. Signed, Pip, with a very neat signature and a small drawing of a fish. P.S. Pip-pip-pirrup, {name}. In penguin, that means: see you tomorrow.',
];

export default {
  id: 'a-very-proper-guide-to-being-new',
  title: 'A Very Proper Guide to Being New, by Pip',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Pip the penguin is new in Lantern Meadow, so she has written a very proper guide: arrive early, bow, talk about the ice. None of it goes to plan, until {name} learns her special penguin call.',
  lesson: 'Being new is hard, and a friend who answers your call makes all the difference.',
  artStyle:
    'Neat, gently comic picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, fresh spring colors). Pip is a small, round penguin in a smart red bow tie, very upright, carrying a little notebook. Each page has a hand-lettered chapter heading at the top like a formal guide, with tiny footnotes and pencil corrections. Lantern Meadow’s little schoolhouse in spring, paper hats flying, a tag game, a long lunch table, sound bubbles saying “Pip-pip-pirrup!” filling the room. Lumi (a small fox with a glowing tail), Dream (a white bunny), Nova (a sleek blue-grey cat).',
  scenes: [
    'The guide’s title page: Pip in her bow tie holding a notebook.',
    'Pip waiting alone on the schoolhouse step, very early.',
    'Pip tipped over from her bow; the child helping her up.',
    'Pip talking about ice; Lumi pointing at spring flowers.',
    'Paper hats flying off as Pip’s flippers flap.',
    'Pip waiting politely at the edge of a tag game.',
    'Pip counting eleven clouds, one shaped like a fish.',
    'A loud, crowded lunch room.',
    'Pip alone with a fish sandwich, a small “Pip-pip-pirrup!” bubble.',
    'The child calling back across the room.',
    'The whole room pip-pip-pirruping; Pip glowing with joy.',
    'Pip writing a new chapter in pencil.',
    'Pip asking to play; everyone saying yes.',
    'Pip waddling as “it” while friends let her catch them.',
    'A pile of paper hats with chin straps.',
    'Pip’s neat signature with a little fish drawing.',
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
      ask: 'How should {name} say hello to Pip: with a bow, or with a wave?',
      options: [
        {
          icon: '🙇',
          label: 'A bow',
          line: '{name} gave a big, wobbly bow back. I was delighted.',
        },
        {
          icon: '👋',
          label: 'A wave',
          line: '{name} gave a big friendly wave. I tried one too, very carefully.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: '{name} answered Pip’s call! What should {name} do next: wave Pip over, or carry lunch over to Pip?',
      options: [
        {
          icon: '🙌',
          label: 'Wave Pip over',
          line: '{name} waved both arms. “Over here, Pip!” I waddled over, beaming.',
        },
        {
          icon: '🍱',
          label: 'Carry lunch over',
          line: '{name} carried a lunch tray over and sat right down beside me.',
        },
      ],
    },
  ],
} satisfies StarterStory;
