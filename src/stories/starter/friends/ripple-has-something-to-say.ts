import type { PageTexts, StarterStory } from '../types';

// A narrator who is trying to tell a calm, quiet story, and a dolphin who
// keeps interrupting it, because he really does have something to say.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Once upon a— “Excuse me!”',
  'A picnic with {name}. “And me!”',
  'Pip’s bow tie. “I have something to say!”',
  'Splash! The bow tie is gone!',
  'Look! Not there. “Excuse me!”',
  'Not in the shell.',
  'Blub-blub! Ripple is full of words.',
  '{name} says, “Let Ripple talk.”',
  'Click, click, click!',
  '“It’s under the rock!”',
  'There it is! “Thank you, Ripple!”',
  '“One more thing!”',
  '“Your picnic is floating!”',
  'Splash! Save the sandwiches!',
  'Ripple tells the end.',
  '“See you tomorrow, {name}!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'One day, at the beach… “Excuse me!” says Ripple the dolphin. Ripple, I’m telling the story! “Oh, sorry,” says Ripple.',
  '{name} was having a picnic on the beach. Pip the penguin and Pebble the otter were there too. “And me! I was in the water!” says Ripple. Yes, and Ripple.',
  'Pip had on her best red bow tie. “I have something to say!” says Ripple. Not now, Ripple!',
  'A big wave came up on the sand. Splash! Then it went back out to sea. Oh no! Pip’s bow tie was gone! The wave took it!',
  'They all looked for it. Pebble looked under the water. It wasn’t there. “Excuse me…” says Ripple. Not now! We’re looking for the bow tie!',
  'Pip looked inside a shell. There was a crab in there! The crab looked back at her. But there wasn’t a bow tie.',
  'Ripple really, really wanted to talk! He was so full of words that bubbles came out of the hole on top of his head. Blub, blub, blub!',
  '“Wait!” said {name}. “Let’s all stop. Let’s listen to Ripple.” So everyone got quiet.',
  '“Thank you!” said Ripple. “I can find things with sound. I go click, click, click! The sound bounces off things and comes back to me. Then I know where they are!”',
  '“My clicks found the bow tie!” said Ripple. “It’s under the big flat rock!” He knew it all this time!',
  'And there it was, right under the rock! “Thank you, Ripple,” said Pip. “We’re sorry we didn’t listen to you.”',
  'Then they went back to their picnic. “Excuse me,” says Ripple. “I have one more thing to say.”',
  'Now we’re listening, Ripple! “The water is coming up the beach,” says Ripple. “It’s taking your picnic away!”',
  'He was right! The sandwiches were floating away! They all ran in and got them back. Splash, splash! Everyone laughed.',
  'Ripple, do you want to tell the end of the story? “Yes, please! We ate wet sandwiches, and it was the best day ever!”',
  'That’s a very good ending, Ripple. “I have one more thing to say!” says Ripple. “See you tomorrow, {name}!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Once upon a time, on a calm and quiet day at Coral Cove— Ripple: “Excuse me!” Ripple, I’m telling the story. Ripple: “Sorry. Carry on.”',
  'On a calm, quiet day at Coral Cove, the friends were having a picnic on the beach: Pip, Pebble and {name}. Ripple: “And me! In the water!” …And Ripple, in the water.',
  'Pip was wearing her very best red bow tie. Ripple: “I have something to say!” Not now, Ripple.',
  'Then a big wave splashed up the sand. When it went back out, Pip’s bow tie was gone! “Oh no!” said Pip. Ripple: “I have something to—” Ripple, this is the exciting part.',
  'Everyone searched. Pebble dived down. Not there. {name} looked under the seaweed. Not there. Ripple: “EXCUSE ME—” We are SEARCHING, Ripple.',
  'Pip looked inside a crab’s shell. The crab looked back at her. Not there. Ripple did a flip in the air, because he was so full of words.',
  'Ripple: “Please! I really, really, REALLY have something to say!” He was so full of words that bubbles came out of his blowhole. Blub-blub-blub.',
  'Then {name} said, “Wait. Maybe we should let Ripple talk.” Everyone stopped. Even I stopped, and I’m the one telling the story.',
  'Ripple: “Thank you! Dolphins can find things with sound. We make little clicks, and the echoes tell us where things are. Click, click, click…”',
  '“…and my clicks say the bow tie is stuck under the big flat rock!” Oh.',
  'And there it was, under the big flat rock, a little bit sandy. Pip put it back on. “Thank you, Ripple,” said Pip. “I’m sorry we didn’t listen.”',
  'And so, everyone went back to their calm, quiet picnic— Ripple: “Excuse me.” …Yes, Ripple? Ripple: “I have one more thing to say.”',
  'We’re listening, Ripple. Ripple: “The tide is coming in. Your picnic is floating away.”',
  'It was! The sandwiches were sailing. The blanket was a raft, and Pebble was riding it. Everyone laughed and splashed and saved the picnic, one soggy sandwich at a time.',
  'Ripple, would you like to tell the ending? Ripple: “Really? Ahem. And then everyone ate soggy sandwiches, and it was the best day ever.”',
  'That’s a very good ending, Ripple. Ripple: “I know. One more thing!” Yes? Ripple: “See you tomorrow, {name}!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Once upon a time, on a calm and quiet day at Coral Cove, where the sea was smooth and blue— Ripple: “Excuse me!” Ripple, I’m telling the story. Ripple: “Sorry. Carry on.”',
  'On a calm, quiet day at Coral Cove, the friends were having a picnic on the beach: Pip the penguin, Pebble the otter and {name}. Ripple: “And me! I’m in the water!” …And Ripple the dolphin, in the water.',
  'Pip was wearing her very best red bow tie, the one she saves for picnics. Ripple: “I have something to say!” Not now, Ripple. Please.',
  'Then a big wave splashed all the way up the sand. When it went back out, Pip’s bow tie was gone! “Oh no!” said Pip. Ripple: “I have something to—” Ripple, this is the exciting part.',
  'Everyone searched. Pebble dived down deep. Not there. {name} looked under the seaweed. Not there. Ripple: “EXCUSE ME—” We are SEARCHING, Ripple.',
  'Pip looked inside a crab’s shell. The crab looked back at her, crossly. Not there. Ripple did a big flip in the air, because he was so full of words he couldn’t keep still.',
  'Ripple: “Please! I really, really, REALLY have something to say!” He was so full of words that bubbles came bursting out of his blowhole. Blub-blub-blub-blub.',
  'Then {name} said, “Wait. Maybe we should let Ripple talk.” Everyone stopped. Even I stopped, and I’m the one telling the story.',
  'Ripple: “Thank you! Dolphins can find things with sound. We make little clicks, and the echoes bounce back and tell us where things are. Click, click, click…”',
  '“…and my clicks say the bow tie is stuck under the big flat rock, right over there!” Oh. Oh, I see.',
  'And there it was, under the big flat rock, a little bit sandy but perfectly fine. Pip put it back on. “Thank you, Ripple,” said Pip. “I’m sorry we didn’t listen.”',
  'And so, everyone went back to their calm, quiet picnic— Ripple: “Excuse me.” …Yes, Ripple? Ripple: “I have one more thing to say.”',
  'We’re listening, Ripple. All of us. Ripple: “The tide is coming in. Your picnic is floating away.”',
  'It was! The sandwiches were sailing out to sea. The blanket was a raft, and Pebble was riding it. Everyone laughed and splashed and saved the picnic, one soggy sandwich at a time.',
  'Ripple, would you like to tell the ending? Ripple: “Really? Me? Ahem. And then everyone ate soggy sandwiches, and it was the best day ever.”',
  'That’s a very good ending, Ripple. Ripple: “I know. One more thing!” Yes? Ripple: “See you tomorrow, {name}!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Once upon a time, on a calm and quiet day at Coral Cove, where the sea was smooth and blue and nothing much happened— Ripple: “Excuse me!” Ripple, I’m telling the story. Ripple: “Sorry. Carry on.”',
  'On a calm, quiet day at Coral Cove, the friends were having a picnic on the warm sand: Pip the penguin, Pebble the otter and {name}. Ripple: “And me! I’m in the water!” …And Ripple the dolphin, in the water.',
  'Pip was wearing her very best red bow tie, the one she saves for special picnics. Ripple: “I have something to say!” Not now, Ripple. Please. We’ve only just started.',
  'Then a big wave splashed all the way up the sand. When it slid back out, Pip’s bow tie was gone! “Oh no!” said Pip. Ripple: “I have something to—” Ripple, this is the exciting part.',
  'Everyone searched. Pebble dived down deep. Not there. {name} looked under the slippery seaweed. Not there. Ripple: “EXCUSE ME—” We are SEARCHING, Ripple. Very hard.',
  'Pip looked inside a crab’s shell. The crab looked back at her, rather crossly. Not there. Ripple did a big flip in the air, and then another one, because he was so full of words he couldn’t keep still.',
  'Ripple: “Please! I really, really, REALLY have something to say!” He was so full of words that bubbles came bursting out of his blowhole and floated away. Blub-blub-blub-blub.',
  'Then {name} said, “Wait. Maybe we should let Ripple talk.” Everyone stopped. Even I stopped, and I’m the one telling the story. It was very quiet.',
  'Ripple: “Thank you! Dolphins can find things with sound. We make little clicks, and the echoes bounce back off things and tell us exactly where they are. Click, click, click…”',
  '“…and my clicks say the bow tie is stuck under the big flat rock, right over there, by the shells!” Oh. Oh, I see. That is useful.',
  'And there it was, under the big flat rock, a little bit sandy but perfectly fine. Pip put it back on and straightened it. “Thank you, Ripple,” said Pip. “I’m sorry we didn’t listen.”',
  'And so, everyone went back to their calm, quiet picnic, and nothing else happened at all— Ripple: “Excuse me.” …Yes, Ripple? Ripple: “I have one more thing to say.”',
  'We’re listening, Ripple. All of us. Every word. Ripple: “The tide is coming in. Your picnic is floating away.”',
  'It was! The sandwiches were sailing out to sea like tiny boats. The blanket was a raft, and Pebble was riding it. Everyone laughed and splashed and saved the picnic, one soggy sandwich at a time.',
  'Ripple, would you like to tell the ending? Ripple: “Really? Me? Ahem. And then everyone ate soggy sandwiches on the sand, and it was the best day ever.”',
  'That’s a very good ending, Ripple. Better than mine. Ripple: “I know. One more thing!” Yes? Ripple: “See you tomorrow, {name}!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Once upon a time, on a calm and quiet day at Coral Cove, where the sea was smooth and blue and absolutely nothing much ever happened— Ripple: “Excuse me!” Ripple, I’m telling the story. Ripple: “Sorry. Carry on.”',
  'On a calm, quiet day at Coral Cove, the friends were having a picnic on the warm, golden sand: Pip the penguin, Pebble the otter and {name}. Ripple: “And me! I’m in the water!” …And Ripple the dolphin, in the water.',
  'Pip was wearing her very best red bow tie, the one she saves for special picnics and important days. Ripple: “I have something to say!” Not now, Ripple. Please. We’ve only just started.',
  'Then a big wave splashed all the way up the sand, further than any wave before it. When it slid back out, Pip’s bow tie was gone! “Oh no!” said Pip. Ripple: “I have something to—” Ripple, this is the exciting part.',
  'Everyone searched. Pebble dived down deep. Not there. {name} looked under the slippery seaweed. Not there. Ripple: “EXCUSE ME—” We are SEARCHING, Ripple. Very, very hard.',
  'Pip looked inside a crab’s shell. The crab looked back at her, rather crossly, and clicked its claws. Not there. Ripple did a big flip in the air, and then another one, because he was so full of words he couldn’t keep still.',
  'Ripple: “Please! I really, really, REALLY have something to say!” He was so full of words that bubbles came bursting out of his blowhole and floated away over the waves. Blub-blub-blub-blub.',
  'Then {name} said, “Wait. Maybe we should let Ripple talk.” Everyone stopped. Even I stopped, and I’m the one telling the story. It was very, very quiet, apart from the waves.',
  'Ripple: “Thank you! Dolphins can find things with sound. We make little clicks, and the echoes bounce back off things and tell us exactly where they are, even in the dark. Click, click, click…”',
  '“…and my clicks say the bow tie is stuck under the big flat rock, right over there, by the pink shells!” Oh. Oh, I see. That is extremely useful.',
  'And there it was, under the big flat rock, a little bit sandy but perfectly fine. Pip put it back on and straightened it very carefully. “Thank you, Ripple,” said Pip. “I’m sorry we didn’t listen.”',
  'And so, everyone went back to their calm, quiet picnic, and nothing else happened at all for the rest of the day— Ripple: “Excuse me.” …Yes, Ripple? Ripple: “I have one more thing to say.”',
  'We’re listening, Ripple. All of us. Every single word. Ripple: “The tide is coming in. Your picnic is floating away.”',
  'It was! The sandwiches were sailing out to sea like tiny boats. The blanket was a raft, and Pebble was riding it like a captain. Everyone laughed and splashed and saved the picnic, one soggy sandwich at a time.',
  'Ripple, would you like to tell the ending? Ripple: “Really? Me? Ahem. And then everyone ate soggy sandwiches on the sand, and it was the best day ever, the end.”',
  'That’s a very good ending, Ripple. Better than mine, to be honest. Ripple: “I know. One more thing!” Yes? Ripple: “See you tomorrow, {name}!”',
];

export default {
  id: 'ripple-has-something-to-say',
  title: 'Ripple Has Something to Say',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'The narrator is trying to tell a calm, quiet story about a beach picnic, but Ripple the dolphin keeps interrupting. When Pip’s bow tie washes away, {name} decides it’s time to let Ripple talk.',
  lesson: 'Everyone deserves a turn to be heard, and listening can solve the problem.',
  artStyle:
    'Bright, splashy seaside picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with playful page design. Ripple is a sleek grey-blue young dolphin with a big grin, often bursting into the page from the edge of the water, his interruptions in big bouncy speech bubbles that push into the narrator’s neat text. Pip is a small penguin in a red bow tie, Pebble a brown otter. Coral Cove: golden sand, a big flat rock, pink shells, seaweed, a cross crab, sonar “click” lines drawn as gentle ripples, a picnic blanket floating like a raft with sandwiches sailing.',
  scenes: [
    'Neat narrator text interrupted by Ripple leaping up from the sea.',
    'The picnic on the sand; Ripple waving from the water.',
    'Pip in her best red bow tie; Ripple bursting to talk.',
    'A big wave washing up; the bow tie gone.',
    'Pebble diving, the child lifting seaweed; Ripple’s speech bubble cut off.',
    'Pip peering into a cross crab’s shell; Ripple flipping.',
    'Ripple blowing a stream of bubbles out of his blowhole.',
    'Everyone stopping and turning to Ripple.',
    'Ripple’s clicks spreading through the water like rings.',
    'The rings pointing to the big flat rock.',
    'The sandy bow tie found; Pip saying thank you.',
    'The narrator about to finish; Ripple raising a fin.',
    'The tide coming in under the picnic.',
    'Pebble riding the floating blanket; sandwiches sailing.',
    'Ripple proudly telling the ending.',
    'Ripple waving goodbye with a splash.',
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
      ask: 'What should {name} share at the picnic: juicy watermelon, or crunchy crackers?',
      options: [
        {
          icon: '🍉',
          label: 'Watermelon',
          line: '{name} shared big slices of juicy watermelon.',
        },
        {
          icon: '🍘',
          label: 'Crackers',
          line: '{name} shared a big bag of crunchy crackers.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Who should dive down to get the bow tie: {name} with Ripple, or Pebble?',
      options: [
        {
          icon: '🐬',
          label: 'Me with Ripple',
          line: '{name} held on to Ripple’s fin, and down they went.',
        },
        {
          icon: '🦦',
          label: 'Pebble',
          line: 'Pebble dived down with a splash, following Ripple’s clicks.',
        },
      ],
    },
  ],
} satisfies StarterStory;
