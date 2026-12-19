import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the telephone, guided by Dream the bunny, who
// misses her far-away family: long ago, letters took weeks; the telegraph
// sent dots and dashes (Morse code) along wires; in 1876 Alexander Graham
// Bell patented the telephone and called "Mr. Watson, come here"; Bell's
// mother and wife were deaf and he taught deaf students; operators connected
// calls by hand at switchboards; dials and buttons came next; the first
// mobile phone call was made in 1973 on a phone the size of a brick; today
// video calls let us see faces far away. A tin-can phone shows how sound
// travels along a string.
//
// Facts checked against: Library of Congress, "Alexander Graham Bell Family
// Papers"; Smithsonian National Museum of American History, "The Telephone"
// and "Samuel Morse's telegraph"; Britannica, "telephone" and "Martin Cooper";
// Science Museum Group, "Telephone switchboard operators."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Dream. I miss my family.',
  'Letters! So slow!',
  'Beep! Beep-beep!',
  '“Come here!”',
  'Listen to sounds!',
  'Plug in! Hello!',
  'Spin the dial!',
  'A phone like a brick!',
  'I can see you!',
  'Hello, family! Hello, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. I miss my family far away. I wish I could hear their voices.',
  'Long ago, people wrote letters. A letter could take weeks to arrive!',
  'Then came the telegraph. It sent beeps along wires: dots and dashes!',
  'Alexander Graham Bell invented the telephone. Now voices could travel along wires!',
  'Bell’s mother and wife couldn’t hear. He spent his life learning about sound.',
  'People called operators helped connect calls by plugging in cables. Hello!',
  'Later, phones had dials to spin, then buttons to press.',
  'The first phone you could carry around was as big as a brick!',
  'Now we can make video calls and see faces far away!',
  'I called my family, and I could see them smile! Hello, {name}! Let’s call someone you love.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far away. I wish I could hear their voices right now. How did people learn to talk to someone far away? Let’s find out.',
  'Long ago, if you wanted to talk to someone far away, you wrote a letter. A letter could take days or even weeks to arrive, carried by horses and ships!',
  'Then came the telegraph. It sent beeps along long wires, in a code of short dots and long dashes, called Morse code. Beep, beeeep, beep!',
  'In 1876, Alexander Graham Bell invented the telephone, so voices could travel along wires! His first words on it were, “Mr. Watson, come here. I want to see you.”',
  'Bell’s mother and his wife were deaf. He taught deaf students and spent his whole life learning how sound and voices work.',
  'At first, people called operators connected every call by hand, plugging cables into a big board with lots of holes. “Hello, who would you like to call?”',
  'Later, phones had round dials you spun with your finger, then buttons to press. Ring, ring!',
  'In 1973, someone made the first call on a phone you could carry around. It was as big and heavy as a brick!',
  'Now phones fit in a pocket, and we can make video calls to see faces on the other side of the world!',
  'I video-called my family, {name}, and I could see them wave and smile! My ears are perking up. Who would you like to call?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far, far away. When I feel sad, I try to do something kind. Right now, I wish I could just hear their voices. How did people learn to talk to someone far away? Let’s find out together.',
  'Long ago, if you wanted to talk to someone far away, you wrote a letter. A letter could take days, weeks or even months to arrive, carried by people on horses, trains and sailing ships. Then you waited a long time for the answer!',
  'In the 1840s came the telegraph. It sent electric beeps along long wires on poles, in a code of short dots and long dashes, called Morse code. Each letter had its own pattern. Messages could zip across a country in minutes! Beep, beeeep, beep!',
  'But the telegraph couldn’t carry voices. In 1876, Alexander Graham Bell invented the telephone, which turned voices into electricity, sent them along a wire, and turned them back into sound. His first words on it were to his helper: “Mr. Watson, come here. I want to see you.”',
  'Bell cared so much about sound because his mother and his wife were deaf. He taught deaf students to communicate and spent his whole life learning how sound and voices work. Other inventors were working on telephones too!',
  'At first, people called operators connected every call by hand. They sat at a big board with lots of holes, and plugged cables in to connect one phone to another. “Hello, who would you like to call?” Many operators were young women.',
  'Later, phones had round dials you spun with your finger for each number, then buttons to press, so you could call without an operator. Ring, ring! Some families had just one phone, on the wall.',
  'In 1973, an engineer named Martin Cooper made the first call on a mobile phone, walking down a street in New York. His phone was as big and heavy as a brick, and the battery lasted only about half an hour!',
  'Now phones fit in a pocket, and we can send messages, photos and voices around the world in a second. We can even make video calls and see the faces of people on the other side of the world!',
  'I video-called my family, {name}, and I could see them wave and smile, and my little cousins made funny faces. My ears are perking right up. Talking to someone you love is the best invention. Who would you like to call?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far, far away, and the wind keeps blowing in their direction. When I feel sad, I try to do something kind. Right now, I wish I could just hear their voices. How did people learn to talk to someone far away? Let’s find out together.',
  'Long ago, if you wanted to talk to someone far away, you wrote a letter. A letter could take days, weeks or even months to arrive, carried by people on horses, trains and sailing ships. Then you waited all over again for the answer! People kept special letters for years.',
  'In the 1840s came the telegraph. Samuel Morse and others used it to send electric beeps along long wires on poles, in a code of short dots and long dashes, called Morse code. Each letter had its own pattern. Messages could zip across a whole country in minutes! Beep, beeeep, beep!',
  'But the telegraph couldn’t carry voices. In 1876, Alexander Graham Bell got a patent for the telephone, which turned the wobbles of a voice into wobbles of electricity, sent them along a wire, and turned them back into sound at the other end. His first words on it were to his helper in the next room: “Mr. Watson, come here. I want to see you.”',
  'Bell cared so much about sound because his mother and his wife were deaf. He taught deaf students to communicate and spent his whole life studying how sound and voices work. Other inventors, like Elisha Gray and Antonio Meucci, were working on telephones at the same time too!',
  'At first, people called operators connected every call by hand. They sat at a big switchboard with rows of holes, and plugged cables in to connect one phone to another. “Number, please?” Thousands of operators, many of them young women, kept the world talking.',
  'Later, phones had round dials you spun with your finger for each number, clicking back each time, then buttons to press, so you could call without an operator. Ring, ring! Many families had just one phone, often on the kitchen wall, with a curly cord.',
  'In 1973, an engineer named Martin Cooper made the first call on a handheld mobile phone, walking down a street in New York. His phone was as big and heavy as a brick, took ten hours to charge, and the battery lasted only about half an hour!',
  'Now phones fit in a pocket, and we can send messages, photos and voices around the world in less than a second, through wires under the sea and signals from satellites in space. We can even make video calls and see the faces of people on the other side of the world!',
  'I video-called my family, {name}, and I could see them wave and smile, and my little cousins made funny faces and showed me a drawing. My ears are perking right up. Talking to someone you love might be the best invention of all. Who would you like to call?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Dream the bunny. Today my ears are floppy, because I miss my family far, far away, and the wind keeps blowing in their direction like it wants to carry a message. When I feel sad, I try to do something kind. Right now, I wish I could just hear their voices. How did people learn to talk to someone far away? Let’s find out together.',
  'Long ago, if you wanted to talk to someone far away, you wrote a letter. A letter could take days, weeks or even months to arrive, carried by people on horses, trains and sailing ships. Then you waited all over again for the answer! People kept special letters tied with ribbon for years, and read them again and again.',
  'In the 1840s came the telegraph. Samuel Morse and others used it to send electric beeps along long wires on poles, in a code of short dots and long dashes, called Morse code. Each letter had its own pattern, and skilled operators could tap and hear messages very fast. Soon wires even crossed the ocean floor. Messages could zip across a whole country in minutes! Beep, beeeep, beep!',
  'But the telegraph couldn’t carry voices. In 1876, Alexander Graham Bell got a patent for the telephone, which turned the tiny wobbles of a voice into wobbles of electricity, sent them along a wire, and turned them back into sound at the other end. His first words on it were to his helper in the next room: “Mr. Watson, come here. I want to see you.” Watson heard every word!',
  'Bell cared so much about sound because his mother and his wife were deaf. He taught deaf students to communicate and spent his whole life studying how sound and voices work. Other inventors, like Elisha Gray and Antonio Meucci, were working on telephones at the same time, and people still argue about who was first. Big inventions often have many parents.',
  'At first, people called operators connected every call by hand. They sat at a big switchboard with rows of holes, and plugged cables in to connect one phone to another, very fast. “Number, please?” Thousands of operators, many of them young women, kept whole cities talking, day and night.',
  'Later, phones had round dials you spun with your finger for each number, clicking back each time, so machines could connect calls automatically. Then came buttons to press. Ring, ring! Many families had just one phone, often on the kitchen wall, with a curly cord that got stretched across the room for private chats.',
  'In 1973, an engineer named Martin Cooper made the first call on a handheld mobile phone, walking down a street in New York. He called a rival company to say he’d done it! His phone was as big and heavy as a brick, took ten hours to charge, and the battery lasted only about half an hour.',
  'Now phones fit in a pocket, and we can send messages, photos and voices around the world in less than a second, through cables under the sea and signals bouncing off satellites in space. We can even make video calls and see the faces of people on the other side of the world, as if they were in the room.',
  'I video-called my family, {name}, and I could see them wave and smile, and my little cousins made funny faces and showed me a drawing they made for me. My ears are perking right up. Talking to someone you love, even from far away, might be the best invention of all. Who would you like to call?',
];

export default {
  id: 'the-telephone-from-wires-to-video-calls',
  title: 'The Telephone: From Wires to Video Calls',
  mood: 'daytime',
  genre: 'learnInventions',
  blurb:
    'Dream the bunny misses her family and wishes she could hear their voices, so {name} helps her discover how people learned to talk across great distances: slow letters, beeping telegraphs, Alexander Graham Bell’s telephone, switchboard operators, spinning dials, a brick-sized mobile phone, and finally a video call home.',
  lesson:
    'True facts: letters once took weeks to arrive; the telegraph (1840s) sent Morse code along wires; Alexander Graham Bell patented the telephone in 1876 and called, “Mr. Watson, come here. I want to see you”; Bell’s mother and wife were deaf and he taught deaf students; other inventors such as Elisha Gray and Antonio Meucci worked on telephones; operators connected calls at switchboards; dials and buttons came later; Martin Cooper made the first handheld mobile phone call in 1973; today video calls connect people worldwide.',
  artStyle:
    'Tender, cosy history-of-inventions picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a keepsake palette: letter cream, telephone red, brass gold, soft blue and warm pink, with a little curly-phone-cord border. Dream is a soft white bunny with long ears that flop when she is sad and perk up when she is being kind; she narrates from a corner of each page. The pages show Dream looking at a family photo, an envelope travelling by horse and sailing ship, a telegraph key tapping dots and dashes, Bell speaking into his first telephone and Watson listening in the next room, Bell teaching deaf students with hand signs, operators plugging cables into a big switchboard, an old rotary dial phone on a kitchen wall, a brick-sized mobile phone on a city street, a video call on a tablet with faces from far away, and Dream waving at her family on screen with the child. Peaceful.',
  scenes: [
    'Dream the bunny with floppy ears holding a photo of her faraway family; the child sitting close beside her.',
    'A letter travelling a long way: on a horse, on a train and on a sailing ship across the sea.',
    'A brass telegraph key tapping dots and dashes, beeps flying along wires on tall poles; the child tapping along.',
    'Alexander Graham Bell speaking into his first telephone, and Mr. Watson in the next room hearing the words.',
    'Bell teaching deaf students with hand signs and pictures of sound waves on a chalkboard; his kind face.',
    'Telephone operators at a big switchboard plugging cables into rows of holes.',
    'An old rotary dial telephone with a curly cord on a kitchen wall; the child spinning the dial.',
    'Martin Cooper on a New York street talking into a mobile phone as big as a brick; people staring.',
    'A family making a video call on a tablet, faces on the screen from the other side of the world.',
    'Dream waving happily at her family on a video call, her ears perked up, the child waving too.',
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
      ask: 'The telegraph lets {name} send a message in beeps. What should {name} tap: a quick “Hi,” or a long “I love you”?',
      options: [
        {
          icon: '👋',
          label: 'A quick “Hi”',
          line: '{name} taps a quick “Hi”: beep-beep-beep-beep, beep-beep! Sent!',
        },
        {
          icon: '💌',
          label: '“I love you”',
          line: '{name} taps a long “I love you,” beep by beep. It takes a while, but it’s sent!',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Dream is calling her family! What should {name} show them on the video call: a happy wave, or a silly face?',
      options: [
        {
          icon: '👋',
          label: 'A happy wave',
          line: '{name} gives a big happy wave. Everyone on the screen waves back!',
        },
        {
          icon: '🤪',
          label: 'A silly face',
          line: '{name} makes a silly face. Everyone on the screen laughs and makes one back!',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'feelings-strategy', 'big-little-moments'],
} satisfies StarterStory;
