import { line as l } from '../template';

import type { Twist } from './types';

/**
 * Twists: the turn on page 7 that changes what everyone thought. `fits` names
 * the kinds of trouble it suits ('any' suits all); `calm` ones may be told at bedtime.
 */
export const twists: readonly Twist[] = [
  {
    id: 'lonely',
    name: 'Just lonely',
    wildness: 'everyday',
    fits: ['creature', 'rival', 'fear'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the trouble-maker wasn\'t being mean. They were lonely and didn\'t know how to say "play with me".',
      'So the plan changes from stopping them to including them.',
    ],
    lines: [
      l(
        'It was lonely!',
        'Then {name} understood. Whoever was behind {problem} was not being mean. They were lonely, and did not know how to say “play with me.”',
      ),
      l(
        'Play together!',
        'So instead of trying to stop them, {name} asked them to join in. Maybe together they could {goal}.',
      ),
    ],
  },
  {
    id: 'baby-lost',
    name: 'A lost little one',
    wildness: 'everyday',
    fits: ['creature', 'fear', 'night'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      'Twist: the big scary noise is a baby animal, lost and calling for its family.',
      'Now the job is helping it get home.',
    ],
    anyPlot: true,
    settles: l('Home again.', 'And the little lost one was snuggled up with its family again.'),
    lines: [
      l(
        'A baby!',
        'Then they heard a tiny cry. A baby animal was lost nearby, calling and calling for its family!',
      ),
      l(
        'Help it too.',
        '“Don’t worry, little one,” said {name}. “We’ll help you find your family.” The little one stopped crying and held on tight.',
      ),
    ],
  },
  {
    id: 'upside-map',
    name: 'Upside-down plans',
    wildness: 'everyday',
    fits: ['journey', 'search', 'build'],
    styles: ['clever'],
    calm: false,
    outline: [
      'Twist: the map (or the instructions) was upside down the whole time.',
      'Everything they did "wrong" was actually right for the real plan.',
    ],
    lines: [
      l('Upside down!', '{buddy} turned the map around. “It was upside down the whole time!”'),
      l('The right way up.', 'Now everything they had done “wrong” made perfect sense.'),
    ],
  },
  {
    id: 'in-pocket',
    name: 'In your pocket',
    wildness: 'everyday',
    fits: ['search'],
    styles: ['patience', 'clever'],
    calm: true,
    outline: [
      "Twist: what they were looking for was in a pocket, under a hat or stuck to someone's back the whole time.",
      'Laughter, then a new question: then what was making the clues?',
    ],
    lines: [
      l(
        'In the pocket!',
        'Then {name} put a paw in a pocket. There it was! It had been there all along!',
      ),
      l('Ha ha ha!', 'Everyone laughed. But then, what had made all those clues?'),
    ],
  },
  {
    id: 'quirk-saves',
    name: 'The quirk saves the day',
    wildness: 'everyday',
    fits: ['any'],
    styles: ['clever', 'together'],
    calm: true,
    outline: [
      "Twist: the friend's annoying habit (humming, messiness, too many questions) is exactly what this moment needs.",
      'The thing everyone grumbled about becomes the plan.',
    ],
    lines: [
      l(
        'That helps! Hooray!',
        'And the funny little habit everyone had grumbled about? It was exactly what they needed now!',
      ),
      l(
        'A funny habit helps!',
        'The thing that had made everyone grumble became the whole plan to {goal}.',
      ),
    ],
  },
  {
    id: 'gift-gone-wrong',
    name: 'A surprise gone wrong',
    wildness: 'everyday',
    fits: ['object', 'event', 'build', 'search'],
    styles: ['kindness'],
    calm: true,
    outline: [
      "Twist: the whole mess began as someone's secret surprise for the hero.",
      'Now they have to rescue the surprise without spoiling it.',
    ],
    lines: [
      l('A surprise!', 'The whole muddle had started as someone’s secret surprise for {name}!'),
      l('Save the surprise!', 'Now they had to fix it without spoiling the surprise.'),
    ],
  },
  {
    id: 'same-worry',
    name: 'Same worry',
    wildness: 'everyday',
    fits: ['fear', 'rival', 'event', 'creature'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      'Twist: the friend (or rival) was hiding the very same worry.',
      'Two worried people are braver than one.',
    ],
    anyPlot: true,
    lines: [
      l('Same worry!', '{friend} whispered, “I’m worried too.” They had the very same worry!'),
      l(
        'Braver together.',
        'Two worried friends together were braver than one. They held paws and kept going.',
      ),
    ],
  },
  {
    id: 'misheard-word',
    name: 'One wrong word',
    wildness: 'everyday',
    fits: ['message', 'event', 'build', 'wish'],
    styles: ['clever'],
    calm: false,
    outline: [
      'Twist: someone misheard one word, and everything since has been for the wrong thing.',
      'They have to decide: start over, or make the wrong thing work.',
    ],
    lines: [
      l(
        'One wrong word!',
        'Someone had heard one word wrong! Everything so far had been for the wrong thing.',
      ),
      l(
        'Make it work!',
        'Should they start again, or make the wrong thing work? They chose to make it work.',
      ),
    ],
  },
  {
    id: 'helper-stuck',
    name: 'The helper is stuck too',
    wildness: 'everyday',
    fits: ['journey', 'search'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      'Twist: the wise helper they came to ask is stuck with the same problem.',
      'They stop asking for help and start helping.',
    ],
    lines: [
      l(
        'The helper is stuck!',
        'The wise helper they had come to ask was stuck too, with the very same problem!',
      ),
      l('Help the helper.', 'So they stopped asking for help and started helping.'),
    ],
  },
  {
    id: 'tiny-fits',
    name: 'Only the tiny one fits',
    wildness: 'everyday',
    fits: ['journey', 'search', 'build', 'event'],
    styles: ['together'],
    calm: false,
    outline: [
      'Twist: the way through is so small only the littlest one can go.',
      'The littlest one has to be brave, and everyone cheers them on.',
    ],
    anyPlot: true,
    needs: ['journey', 'search'],
    lines: [
      l('So small!', 'The only way through was so small that only the littlest one could fit.'),
      l(
        'Be brave, little one!',
        'Everyone cheered as the littlest one squeezed through, one wiggle at a time.',
      ),
    ],
  },
  {
    id: 'fixed-itself',
    name: 'It fixed itself',
    wildness: 'everyday',
    fits: ['event', 'build', 'object'],
    styles: ['patience'],
    calm: true,
    outline: [
      'Twist: the problem had already fixed itself, and all their rushing made a brand new mess.',
      'Now the job is to undo the rushing, slowly.',
    ],
    lines: [
      l(
        'Wait. Look!',
        'Then {name} looked again. {problem} was already getting better on its own! All their rushing was only making a new mess.',
      ),
      l('Slowly now.', 'So they stopped rushing, and undid the mess slowly and carefully.'),
    ],
  },
  {
    id: 'returning-it',
    name: 'Just giving it back',
    wildness: 'everyday',
    fits: ['fear', 'creature'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the thing following them only wanted to give back something they dropped.',
      'They turn around and say hello.',
    ],
    lines: [
      l(
        'Here you go!',
        'The one following them only wanted to give back something they had dropped!',
      ),
      l('Thank you!', 'They turned around and said hello, and thank you.'),
    ],
  },
  {
    id: 'swapped-bags',
    name: 'The big mix-up',
    wildness: 'everyday',
    fits: ['search', 'object', 'message'],
    styles: ['clever', 'kindness'],
    calm: true,
    outline: [
      "Twist: two bags (or boxes, or letters) got swapped. Someone else has theirs, and they have someone else's.",
      'Find the other person and swap back.',
    ],
    lines: [
      l(
        'A mix-up!',
        'Two bags had been swapped! Someone else had theirs, and they had someone else’s.',
      ),
      l('Swap back!', 'So they went to find the other person and swap back.'),
    ],
  },
  {
    id: 'telephone',
    name: 'Whisper chain',
    wildness: 'everyday',
    fits: ['message'],
    styles: ['clever', 'together'],
    calm: false,
    outline: [
      'Twist: the message changed a little every time it was passed on, until it said something silly.',
      'They trace it back, person by person.',
    ],
    lines: [
      l(
        'A muddled message!',
        'The message had changed a little each time it was passed on. Now it said something very silly!',
      ),
      l('Go back.', 'They traced it back, friend by friend, to hear what it really said.'),
    ],
  },
  {
    id: 'hungry',
    name: 'Somebody was hungry',
    wildness: 'everyday',
    fits: ['creature', 'search', 'object'],
    styles: ['kindness', 'clever'],
    calm: true,
    outline: [
      'Twist: the whole mystery was just someone very, very hungry.',
      'Fixing it means sharing a snack, not catching anyone.',
    ],
    lines: [
      l(
        'Just hungry!',
        'Then {name} heard a loud GRUMBLE. Somebody in the middle of all this was just very, very hungry!',
      ),
      l('Share a snack.', 'Maybe fixing things would start with sharing a snack.'),
    ],
  },
  {
    id: 'recipe-swap',
    name: 'Salt, not sugar',
    wildness: 'everyday',
    fits: ['build', 'event'],
    styles: ['clever', 'together'],
    calm: false,
    outline: [
      "Twist: one ingredient got swapped (salt for sugar, glue for paint), and that's why nothing worked.",
      'They need a new idea that uses the mistake.',
    ],
    lines: [
      l(
        'Salt, not sugar!',
        'One thing had been swapped by mistake: salt instead of sugar! That was why nothing worked.',
      ),
      l('A new idea.', 'They needed a new idea, one that used the mistake.'),
    ],
  },
  {
    id: 'borrowed',
    name: 'Borrowed, not stolen',
    wildness: 'everyday',
    fits: ['search', 'object'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: a friend borrowed it to make something special, and forgot to ask.',
      'Hurt feelings, a sorry, and a shared project.',
    ],
    lines: [
      l('Just borrowed!', 'A friend had borrowed it to make something special, and forgot to ask.'),
      l(
        'Sorry. Share?',
        'There was a sorry, and a hug, and then they made the special thing together.',
      ),
    ],
  },
  {
    id: 'hiding-shy',
    name: 'Not lost, hiding',
    wildness: 'everyday',
    fits: ['search', 'creature'],
    styles: ['patience', 'kindness'],
    calm: true,
    outline: [
      "Twist: the lost one isn't lost; they are hiding because they feel embarrassed.",
      'Finding them takes gentleness, not searching.',
    ],
    lines: [
      l(
        'Not lost. Hiding!',
        'The lost one was not lost at all. They were hiding, because they felt embarrassed.',
      ),
      l('Gently, gently.', 'Finding them would take gentleness, not searching.'),
    ],
  },
  {
    id: 'home-flooded',
    name: 'Nowhere else to go',
    wildness: 'everyday',
    fits: ['creature', 'weather'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      'Twist: the "invaders" aren\'t invading. Their home got flooded (or knocked over) and they had nowhere to go.',
      'Everyone helps build them a new home.',
    ],
    lines: [
      l(
        'No home!',
        'Then {name} found out why {problem} had started: someone’s little home had been knocked over, and they had nowhere to go.',
      ),
      l(
        'A new home.',
        'So everyone helped build them a new home, and then they could all {goal} together.',
      ),
    ],
  },
  {
    id: 'rival-helping',
    name: 'The rival was helping',
    wildness: 'everyday',
    fits: ['rival', 'event'],
    styles: ['together'],
    calm: false,
    outline: [
      'Twist: the rival has been secretly working toward the same goal all along.',
      'Two teams become one.',
    ],
    lines: [
      l('Helping all along!', 'The rival had been working toward the very same goal all along!'),
      l('One team.', 'Two teams became one team.'),
    ],
  },
  {
    id: 'lose-win',
    name: 'Losing, winning',
    wildness: 'everyday',
    fits: ['rival', 'event'],
    styles: ['kindness'],
    calm: false,
    outline: ['Twist: stopping to help means they will surely lose the race.', 'They stop anyway.'],
    anyPlot: true,
    settles: l('Not too late!', 'And stopping to help had not made them too late after all.'),
    lines: [
      l(
        'Stop to help?',
        'Then someone fell over in the middle of everything. Stopping to help would mean they might not {goal} in time.',
      ),
      l('They stopped.', 'They stopped to help anyway.'),
    ],
  },
  {
    id: 'admire-copy',
    name: 'Copying because they admire',
    wildness: 'everyday',
    fits: ['rival', 'creature'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the copycat copies because they think the hero is the most amazing person ever.',
      'Annoyed turns into flattered, then into teaching.',
    ],
    lines: [
      l(
        'A big fan!',
        'The copycat copied because they thought {name} was the most amazing person ever.',
      ),
      l('Let me show you.', 'Annoyed turned into flattered, and flattered turned into teaching.'),
    ],
  },
  {
    id: 'too-proud',
    name: 'Too proud to ask',
    wildness: 'everyday',
    fits: ['creature', 'fear', 'rival'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      'Twist: the grumpy one needed help all along but was too proud to ask.',
      'The hero finds a way to help without making them feel small.',
    ],
    anyPlot: true,
    lines: [
      l(
        'Too proud to ask.',
        'Then {name} noticed something. {friend} had been trying to do the hardest part all alone, too proud to ask for help.',
      ),
      l(
        'Help kindly.',
        '{name} helped without making anyone feel small, and the hardest part got much easier.',
      ),
    ],
  },
  {
    id: 'everyone-new',
    name: 'Everybody is new',
    wildness: 'everyday',
    fits: ['fear', 'event'],
    styles: ['together', 'kindness'],
    calm: true,
    outline: [
      "Twist: it's everyone's first time. Even the one who looked so sure.",
      'They figure it out together.',
    ],
    lines: [
      l('Everyone is new!', 'It was everyone’s first time. Even the one who looked so sure!'),
      l('Learn together.', 'So they figured it out together.'),
    ],
  },
  {
    id: 'wrong-day',
    name: 'Wrong day',
    wildness: 'everyday',
    fits: ['event'],
    styles: ['clever', 'patience'],
    calm: false,
    outline: [
      "Twist: they rushed all day for the big event, and it's tomorrow.",
      'A whole free day, and a chance to make it even better.',
    ],
    lines: [
      l('Wrong day!', 'They had rushed all day for the big event. But it was tomorrow!'),
      l('A free day!', 'Now they had a whole free day to make it even better.'),
    ],
  },
  {
    id: 'grown-up-goof',
    name: 'The grown-up goofed',
    wildness: 'everyday',
    fits: ['event', 'build', 'message', 'search'],
    styles: ['kindness', 'clever'],
    calm: true,
    outline: [
      'Twist: the grown-up in charge made the mistake, and is embarrassed about it.',
      'The hero helps the grown-up fix it, kindly.',
    ],
    lines: [
      l(
        'Oops, said the grown-up.',
        'Then {helper} came hurrying over, very pink in the face. “I think this muddle might be my mistake,” came a small, sorry voice.',
      ),
      l('It’s okay!', '“Everybody makes mistakes,” said {name}. “Let’s fix it together.”'),
    ],
  },
  {
    id: 'pet-did-it',
    name: 'The pet did it',
    wildness: 'everyday',
    fits: ['search', 'object', 'creature'],
    styles: ['patience', 'kindness'],
    calm: true,
    outline: [
      'Twist: the family pet has been collecting things in a secret pile.',
      'They follow the pet to its treasure stash.',
    ],
    lines: [
      l('The pet did it!', 'The pet had been collecting things in a secret pile!'),
      l('Follow the pet!', 'They followed the pet, very quietly, to its treasure.'),
    ],
  },
  {
    id: 'weather-helps',
    name: 'The rain helped',
    wildness: 'everyday',
    fits: ['weather', 'journey', 'build'],
    styles: ['patience'],
    calm: false,
    outline: [
      'Twist: the rain (or wind, or snow) that ruined the plan is exactly what they need for a better one.',
      'They stop fighting the weather and use it.',
    ],
    anyPlot: true,
    needs: ['weather'],
    lines: [
      l(
        'The weather helps!',
        'Then {name} had a thought. The wild weather that had made everything harder was exactly what they needed!',
      ),
      l('Use it!', 'They stopped fighting the weather and started using it to {goal}.'),
    ],
  },
  {
    id: 'lonely-giant',
    name: 'The sleeping hill',
    wildness: 'magical',
    fits: ['creature', 'fear', 'journey'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      "Twist: the hill they've been climbing is a sleeping giant, and they just tickled it awake.",
      'Now they have a very large, very sleepy new friend to deal with.',
    ],
    anyPlot: true,
    settles: l('Back to sleep.', 'The giant gave one huge, happy yawn and went back to sleep.'),
    lines: [
      l(
        'A sleeping giant!',
        'A big hill nearby gave a rumble and a yawn. It was a sleeping giant, and all their bustle had woken it up!',
      ),
      l(
        'Hello, giant!',
        'The giant blinked at them. “Can I help?” it rumbled softly. Now they had a very big, very sleepy new friend.',
      ),
    ],
  },
  {
    id: 'shadow',
    name: 'Own shadow',
    wildness: 'magical',
    fits: ['fear', 'creature', 'night'],
    styles: ['clever', 'patience'],
    calm: true,
    outline: [
      'Twist: the shape following them is their own shadow, who wanted to go on an adventure too.',
      'The shadow joins the team, which is very useful in the dark.',
    ],
    anyPlot: true,
    settles: l(
      'Shadow dance!',
      'The shadow did a happy little dance, then went back to following {name} around.',
    ),
    lines: [
      l(
        'A shadow friend!',
        'For a while now, {name} had felt someone following. At last {name} turned around. It was {name}’s own shadow, who wanted to help too!',
      ),
      l(
        'Come along!',
        'The shadow joined the team. Shadows are very handy for sneaking up on problems.',
      ),
    ],
  },
  {
    id: 'many-small',
    name: 'Many little ones',
    wildness: 'magical',
    fits: ['creature', 'fear'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      "Twist: the one big monster is really twenty tiny creatures standing on each other's shoulders.",
      'They wobble apart, and each one is shy.',
    ],
    lines: [
      l(
        'Lots of little ones!',
        'The big monster was twenty tiny creatures standing on each other’s shoulders!',
      ),
      l('So shy!', 'They wobbled apart, and every single one was shy.'),
    ],
  },
  {
    id: 'too-literal',
    name: 'Exactly what you said',
    wildness: 'magical',
    fits: ['wish', 'object'],
    styles: ['clever'],
    calm: false,
    outline: [
      'Twist: the magic does exactly what you say, word for word. "I want it raining cats and dogs" meant real kittens and puppies.',
      'They must choose their words very, very carefully.',
    ],
    settles: l(
      'Cozy kittens!',
      'And the kittens and puppies? Every one of them found a cozy lap to curl up in.',
    ),
    lines: [
      l(
        'Exactly as said!',
        'Then the magic did exactly what someone said, word for word. Someone said “it’s raining cats and dogs,” and down came kittens and puppies!',
      ),
      l(
        'Careful words!',
        'Giggling, they caught every kitten and puppy. To {goal}, they would have to choose their words very carefully.',
      ),
    ],
  },
  {
    id: 'backwards-magic',
    name: 'Magic works backwards',
    wildness: 'magical',
    fits: ['object', 'wish', 'build'],
    styles: ['clever'],
    calm: false,
    outline: [
      'Twist: the magic works backwards. Shouting makes it smaller, running makes you slower, whispering makes it grow.',
      'They have to do everything the opposite way.',
    ],
    anyPlot: true,
    settles: l(
      'Right way round!',
      'By the end of the day, the magic had turned the right way round again.',
    ),
    lines: [
      l(
        'Backwards magic!',
        'Then they found out the magic worked backwards! Shouting made things smaller. Whispering made them grow.',
      ),
      l('The opposite way.', 'To {goal}, they would have to do everything the opposite way.'),
    ],
  },
  {
    id: 'two-halves',
    name: 'Two halves',
    wildness: 'magical',
    fits: ['search', 'object', 'rival'],
    styles: ['together'],
    calm: true,
    outline: [
      'Twist: they and someone else each hold half of the magic thing. Neither half works alone.',
      'They need to find and team up with the other half.',
    ],
    lines: [
      l('Only half!', 'They only had half of the magic thing. Someone else had the other half!'),
      l('Find the other half.', 'Neither half worked alone. They needed to team up.'),
    ],
  },
  {
    id: 'echo-talks',
    name: 'The echo talks back',
    wildness: 'magical',
    fits: ['journey', 'night', 'search'],
    styles: ['clever', 'patience'],
    calm: true,
    outline: [
      'Twist: the echo starts answering with new words of its own, and it knows the way.',
      "They follow the echo's riddles.",
    ],
    anyPlot: true,
    settles: l(
      'Goodbye, echo!',
      '“Goodbye!” called {name}. “Goodbye!” called the echo, in its very own words.',
    ),
    lines: [
      l(
        'The echo talks!',
        '{name} called out, “Hello?” And the echo answered with brand-new words of its own: a friendly riddle!',
      ),
      l('A riddle!', 'They solved it together, and it gave them a brand-new idea.'),
    ],
  },
  {
    id: 'song-key',
    name: 'Open with a song',
    wildness: 'magical',
    fits: ['object', 'journey', 'night', 'build'],
    styles: ['together', 'patience'],
    calm: true,
    outline: [
      "Twist: the door won't open with a key; it opens only with a song (or a laugh, or a yawn).",
      'They have to make the right sound together.',
    ],
    lines: [
      l('Open with a song!', 'The door would not open with a key. It opened only with a song.'),
      l('Sing together.', 'They had to find the right song and sing it together.'),
    ],
  },
  {
    id: 'ask-it',
    name: 'Nobody asked',
    wildness: 'magical',
    fits: ['creature', 'object'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the magical thing could talk all along. Nobody ever asked it what it wanted.',
      'They listen, and its answer changes everything.',
    ],
    lines: [
      l(
        'It can talk!',
        'The magic thing could talk all along. Nobody had ever asked what it wanted.',
      ),
      l('Listen.', 'So they asked, and listened. The answer changed everything.'),
    ],
  },
  {
    id: 'invisible-helper',
    name: 'Invisible friend',
    wildness: 'magical',
    fits: ['creature', 'search', 'night'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      'Twist: someone invisible has been helping them all along, leaving the clues.',
      "They find a way to say thank you to someone they can't see.",
    ],
    anyPlot: true,
    settles: l('Thank you!', 'Somewhere nearby, the invisible helper giggled one last time.'),
    lines: [
      l(
        'An invisible helper!',
        'Then {name} noticed little things moving all by themselves. Someone invisible had been helping all along!',
      ),
      l(
        'Thank you!',
        '“Thank you,” whispered {name} to the empty air. The air gave a happy little giggle.',
      ),
    ],
  },
  {
    id: 'trade-treasure',
    name: 'The trade',
    wildness: 'magical',
    fits: ['object', 'wish', 'journey'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the only way to get it is to give away something they love.',
      'A hard, kind choice.',
    ],
    anyPlot: true,
    lines: [
      l(
        'A hard choice.',
        'Then they found out the only way to {goal} was to give away something {name} loved very much.',
      ),
      l(
        'A kind choice.',
        'It was a hard choice. {name} gave away a favorite shiny marble, and felt warm all the way down to the toes for being kind.',
      ),
    ],
  },
  {
    id: 'size-swap',
    name: 'Big and small',
    wildness: 'magical',
    fits: ['journey', 'search', 'build'],
    styles: ['clever'],
    calm: false,
    outline: [
      'Twist: the hero suddenly shrinks (or grows) and sees the whole problem from a new size.',
      'From down there (or up there), the answer is obvious.',
    ],
    anyPlot: true,
    settles: l('Big again!', 'Pop! {name} grew back to just the right size.'),
    lines: [
      l(
        'Tiny!',
        'Pop! Suddenly {name} shrank down tiny. From down there, everything looked different.',
      ),
      l('Now it’s clear!', 'From down there, {name} could see something nobody tall had noticed.'),
    ],
  },
  {
    id: 'old-friend',
    name: 'An old friend',
    wildness: 'magical',
    fits: ['creature', 'journey', 'message'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the stranger is someone the hero helped long ago, now grown up.',
      'Kindness comes back around.',
    ],
    lines: [
      l('An old friend!', 'The stranger was someone {name} had helped long ago, all grown up now!'),
      l('Kindness comes back.', 'Kindness had come all the way back around.'),
    ],
  },
  {
    id: 'toy-alive',
    name: 'The toy was awake',
    wildness: 'magical',
    fits: ['object', 'search', 'night'],
    styles: ['kindness', 'clever'],
    calm: true,
    outline: [
      'Twist: a favorite toy has been awake the whole time, quietly trying to help.',
      'Now the toy joins in out loud.',
    ],
    anyPlot: true,
    settles: l(
      'Shh, toy.',
      'The toy gave {name} a wink and went back to being a quiet pocket toy.',
    ),
    lines: [
      l(
        'The toy is awake!',
        'Then a little voice piped up from {name}’s pocket. A favorite toy had been awake the whole time, quietly trying to help!',
      ),
      l('Join in!', 'Now the toy joined in out loud. “I have an idea,” it squeaked.'),
    ],
  },
  {
    id: 'wish-giver-wish',
    name: 'A wish for the wish-giver',
    wildness: 'magical',
    fits: ['wish', 'creature'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the one who grants wishes has a wish of their own that nobody ever asked about.',
      'The hero uses their last wish for the wish-giver.',
    ],
    lines: [
      l(
        'A wish of its own!',
        'The one who granted wishes had a wish of its own, and nobody had ever asked.',
      ),
      l('A wish for you.', '{name} used the very last wish for the wish-giver.'),
    ],
  },
  {
    id: 'feeling-weather',
    name: 'The sad cloud',
    wildness: 'magical',
    fits: ['weather', 'fear', 'creature'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      "Twist: the storm is a cloud's big feeling: it is sad (or cross, or overexcited).",
      'They help the cloud with its feeling, and the weather changes.',
    ],
    anyPlot: true,
    needs: ['weather'],
    lines: [
      l(
        'A sad cloud!',
        'Then {name} looked up. The wild weather came from a cloud with a big feeling. The cloud was sad!',
      ),
      l(
        'Help the cloud.',
        'They helped the cloud with its big feeling, and slowly the weather began to change.',
      ),
    ],
  },
  {
    id: 'map-alive',
    name: 'The map wanders',
    wildness: 'magical',
    fits: ['journey', 'search'],
    styles: ['patience', 'kindness'],
    calm: false,
    outline: [
      'Twist: the map is alive and keeps redrawing itself because it is ticklish.',
      'They have to calm the map down to read it.',
    ],
    lines: [
      l('A ticklish map!', 'The map was alive, and it kept wiggling because it was ticklish!'),
      l('Calm down, map.', 'They had to calm the map down before they could read it.'),
    ],
  },
  {
    id: 'reflection',
    name: 'The mirror friend',
    wildness: 'magical',
    fits: ['rival', 'fear', 'creature', 'search'],
    styles: ['kindness'],
    calm: true,
    outline: [
      "Twist: the rival is the hero's reflection, stepped out of the mirror, doing everything the hero does.",
      'To change the reflection, the hero must change first.',
    ],
    lines: [
      l(
        'The mirror friend!',
        'The rival was {name}’s own reflection, stepped right out of the mirror!',
      ),
      l('Change first.', 'To change the reflection, {name} had to change first.'),
    ],
  },
  {
    id: 'spell-sneeze',
    name: 'Magic hiccups',
    wildness: 'magical',
    fits: ['object', 'wish', 'creature', 'build'],
    styles: ['clever', 'patience'],
    calm: false,
    outline: [
      'Twist: the magic has the hiccups. Every hiccup turns something into something else.',
      'They try every hiccup cure there is.',
    ],
    anyPlot: true,
    settles: l(
      'Just a spoon.',
      'And the spoon? It was a spoon again, though it still smelled a little fishy.',
    ),
    lines: [
      l(
        'Magic hiccups!',
        'Then the magic got the hiccups! Every hiccup turned something into something else. Hic! A spoon became a fish.',
      ),
      l(
        'Hiccup cures!',
        'They tried every hiccup cure there is, and the hiccups got smaller and smaller.',
      ),
    ],
  },
  {
    id: 'path-chooses',
    name: 'The path chooses',
    wildness: 'magical',
    fits: ['journey'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the path only appears for people who are being kind to each other.',
      'They must stop arguing to see the way.',
    ],
    anyPlot: true,
    lines: [
      l(
        'A kind path!',
        'The path ahead kept vanishing. Then they saw why: it only appeared for friends who were being kind to each other.',
      ),
      l(
        'No more arguing.',
        'So they were extra kind to each other, and there was the path, shining.',
      ),
    ],
  },
  {
    id: 'dream-real',
    name: "Last night's dream",
    wildness: 'magical',
    fits: ['night', 'fear', 'wish'],
    styles: ['patience'],
    calm: true,
    outline: [
      "Twist: the strange thing is last night's dream, which forgot to leave in the morning.",
      'They help the dream find its way back to dreamland.',
    ],
    lines: [
      l(
        'A leftover dream!',
        'The strange thing was last night’s dream, which had forgotten to leave in the morning!',
      ),
      l('Back to dreamland.', 'They helped the dream find its way back to dreamland.'),
    ],
  },
  {
    id: 'moon-creature',
    name: 'The moon is shy',
    wildness: 'cosmic',
    fits: ['night', 'journey', 'creature', 'search'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the moon is a giant shy creature that hid behind a cloud because someone laughed at its craters.',
      'They have to coax the moon back out.',
    ],
    lines: [
      l(
        'The moon is shy!',
        'The moon was hiding behind a cloud, because someone had laughed at its craters.',
      ),
      l('Come out, moon.', 'So they told the moon how lovely its craters were.'),
    ],
  },
  {
    id: 'gravity-off',
    name: 'Gravity switched off',
    wildness: 'cosmic',
    fits: ['object', 'wish', 'weather', 'build'],
    styles: ['clever', 'together'],
    calm: false,
    outline: [
      'Twist: someone switched gravity off. Everything floats: cups, cats, grandmas, the pond.',
      'Up is now a direction you can walk.',
    ],
    anyPlot: true,
    settles: l(
      'Gently down!',
      'Then gravity switched back on, and everything drifted gently down, cups, cats and grandmas too.',
    ),
    lines: [
      l(
        'Everything floats!',
        'Then, of all things, somebody switched gravity off! Cups, cats and grandmas all floated up.',
      ),
      l(
        'Float on!',
        'Up was now a direction you could walk. They would have to {goal} while floating!',
      ),
    ],
  },
  {
    id: 'star-lost',
    name: 'A star fell down',
    wildness: 'cosmic',
    fits: ['night', 'journey', 'search', 'creature'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      'Twist: the light they were following is a little star that fell out of the sky and wants to go home.',
      'Now they need a way to put a star back.',
    ],
    lines: [
      l(
        'A fallen star!',
        'The light they were following was a little star that had fallen out of the sky.',
      ),
      l('Put it back.', 'Now they needed a way to put a star back.'),
    ],
  },
  {
    id: 'planet-pudding',
    name: 'The pudding planet',
    wildness: 'cosmic',
    fits: ['journey', 'build', 'search'],
    styles: ['clever'],
    calm: false,
    outline: [
      'Twist: the "ground" they landed on is a planet made of wobbly pudding, and it\'s ticklish.',
      'Every step makes the planet giggle and bounce them higher.',
    ],
    lines: [
      l(
        'A pudding planet!',
        'The ground went wibble-wobble. They had landed on a planet made of pudding, and it was ticklish!',
      ),
      l('Boing!', 'Every step made the planet giggle and bounce them higher.'),
    ],
  },
  {
    id: 'time-backwards',
    name: 'Time runs backwards',
    wildness: 'cosmic',
    fits: ['event', 'object', 'build', 'wish'],
    styles: ['clever', 'patience'],
    calm: false,
    outline: [
      'Twist: time starts running backwards. The cake un-bakes, the tower un-builds, the yawn goes back in.',
      'They must fix things before the morning un-happens.',
    ],
    anyPlot: true,
    settles: l('Tick, tock!', 'And time? It started running forwards again, just as it should.'),
    lines: [
      l(
        'Time goes backwards!',
        'Then time started running backwards! A yawn went back in. A sneeze went back up a nose.',
      ),
      l('Fix it fast!', 'They had to {goal} before the whole day un-happened!'),
    ],
  },
  {
    id: 'sky-swap',
    name: 'Sky and sea swap',
    wildness: 'cosmic',
    fits: ['weather', 'night', 'journey', 'wish'],
    styles: ['clever', 'together'],
    calm: false,
    outline: [
      'Twist: the sky and the sea swapped places. Fish swim above the clouds; birds paddle in the waves.',
      'They must help everyone get home the wrong way up.',
    ],
    anyPlot: true,
    settles: l('Swoosh, back!', 'With another great swoosh, the sky and the sea swapped back.'),
    lines: [
      l(
        'Sky and sea swapped!',
        'Then, with a great big swoosh, the sky and the sea swapped places! Fish swam above the clouds, and birds paddled in the waves.',
      ),
      l(
        'Upside-down help.',
        'It was very confusing, and very beautiful. They would have to {goal} the wrong way up!',
      ),
    ],
  },
  {
    id: 'house-spaceship',
    name: 'The house can fly',
    wildness: 'cosmic',
    fits: ['journey', 'build', 'night', 'fear'],
    styles: ['together', 'clever'],
    calm: false,
    outline: [
      'Twist: the house was a spaceship all along, and the hero just pressed the button.',
      "Now they're in orbit and must learn to steer a house.",
    ],
    lines: [
      l(
        'The house can fly!',
        'The house was a spaceship all along! {name} pressed the button, and whoosh, up they went!',
      ),
      l('Steer the house!', 'Now they had to learn to steer a house through the stars.'),
    ],
  },
  {
    id: 'aliens-mistake',
    name: 'Aliens got it wrong',
    wildness: 'cosmic',
    fits: ['creature', 'message', 'fear'],
    styles: ['kindness', 'clever'],
    calm: false,
    outline: [
      'Twist: the visitors from space think a lost sock is the leader of Earth.',
      'The hero must kindly explain Earth to them.',
    ],
    lines: [
      l(
        'Aliens!',
        'Visitors from space had come. They thought a lost sock was the leader of Earth!',
      ),
      l('Explain kindly.', '{name} had to kindly explain Earth to them.'),
    ],
  },
  {
    id: 'constellations-move',
    name: 'The star pictures walked off',
    wildness: 'cosmic',
    fits: ['night', 'search', 'creature'],
    styles: ['together', 'patience'],
    calm: true,
    outline: [
      'Twist: the star pictures in the sky climbed down to play, and now the sky is empty.',
      'Each one must be gently coaxed back up before morning.',
    ],
    lines: [
      l(
        'The star pictures left!',
        'The star pictures had climbed down from the sky to play. Now the sky was empty!',
      ),
      l('Back up, please.', 'Each one had to be gently coaxed back up before morning.'),
    ],
  },
  {
    id: 'comet-ride',
    name: 'Catch a comet',
    wildness: 'cosmic',
    fits: ['journey', 'event', 'search'],
    styles: ['patience', 'clever'],
    calm: false,
    outline: [
      "Twist: the only ride fast enough is a passing comet, and comets don't stop.",
      'They have to hop on at exactly the right moment.',
    ],
    lines: [
      l(
        'A comet ride!',
        'Then a comet came zooming past. It was the only ride fast enough. And comets never stop!',
      ),
      l('Hop on!', 'They hopped on at exactly the right moment, and whoosh, off they flew.'),
    ],
  },
  {
    id: 'colors-escape',
    name: 'The colors ran away',
    wildness: 'cosmic',
    fits: ['object', 'wish', 'weather', 'build'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      'Twist: all the colors ran away from the world because nobody said thank you to them.',
      'The world is grey until the colors feel welcome again.',
    ],
    lines: [
      l(
        'The colors ran away!',
        'All the colors had run away, because nobody ever said thank you to them.',
      ),
      l('Thank you, colors!', 'The world was grey until the colors felt welcome again.'),
    ],
  },
  {
    id: 'sun-cold',
    name: 'The sun caught a cold',
    wildness: 'cosmic',
    fits: ['weather', 'night', 'creature'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      "Twist: the sun caught a cold. Every sneeze is a sunbeam firework; between sneezes it's chilly.",
      'Someone has to take soup to the sun.',
    ],
    lines: [
      l(
        'The sun has a cold!',
        'The sun had caught a cold! Every sneeze was a firework of sunbeams.',
      ),
      l('Soup for the sun.', 'Somebody had to take soup to the sun.'),
    ],
  },
  {
    id: 'black-hole-lonely',
    name: 'The hole that collects',
    wildness: 'cosmic',
    fits: ['search', 'creature', 'journey'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: all the missing things went down a little hole in space that collects things because it wants company.',
      'They visit the hole and give it something better than stolen things: friends.',
    ],
    lines: [
      l(
        'A lonely little hole!',
        'All the missing things had gone down a little hole in space that collected things, because it wanted company.',
      ),
      l('Real friends.', 'They visited the hole and gave it something better: friends.'),
    ],
  },
  {
    id: 'words-float',
    name: 'Words float away',
    wildness: 'cosmic',
    fits: ['message', 'event'],
    styles: ['clever', 'patience'],
    calm: false,
    outline: [
      'Twist: every word anyone says floats out as a bubble and drifts off before anyone hears it.',
      'They must find another way to talk: drawings, dances, hugs.',
    ],
    anyPlot: true,
    settles: l(
      'Pop, pop!',
      'Then the word bubbles popped, and everyone could hear each other again.',
    ),
    lines: [
      l(
        'Words float away!',
        'Then every word anyone said floated out as a bubble and drifted off before anyone could hear it!',
      ),
      l('Talk another way.', 'They had to find another way to talk: drawings, dances and hugs.'),
    ],
  },
  {
    id: 'giant-hand',
    name: 'We are the tiny world',
    wildness: 'cosmic',
    fits: ['journey', 'object', 'search'],
    styles: ['kindness'],
    calm: true,
    outline: [
      "Twist: their whole town is a tiny world inside a snow globe on a giant child's shelf.",
      'They send a message up to the giant, very politely.',
    ],
    lines: [
      l(
        'A snow globe town!',
        'Their whole town was a tiny world inside a snow globe on a giant child’s shelf!',
      ),
      l('A polite message.', 'They sent a very polite message up to the giant.'),
    ],
  },
  {
    id: 'night-sleepy',
    name: 'Night fell asleep',
    wildness: 'cosmic',
    fits: ['night', 'event'],
    styles: ['patience', 'kindness'],
    calm: true,
    outline: [
      'Twist: Night is a person, and she fell asleep before she could come out.',
      'They must wake Night up very, very gently.',
    ],
    lines: [
      l(
        'Night fell asleep!',
        'Night was a person, and she had fallen asleep before she could come out!',
      ),
      l('Wake up, Night.', 'They had to wake Night up very, very gently.'),
    ],
  },
  {
    id: 'planet-hiccup',
    name: 'The planet has hiccups',
    wildness: 'cosmic',
    fits: ['journey', 'object', 'creature'],
    styles: ['clever', 'patience'],
    calm: false,
    outline: [
      "Twist: the earthquake-y wobbles are a small planet's hiccups.",
      'Hiccup cures, but for a planet.',
    ],
    lines: [
      l('A hiccuping planet!', 'The wobbles were a small planet’s hiccups! Hic! Wobble. Hic!'),
      l('Planet hiccup cures!', 'They tried hiccup cures, but for a planet.'),
    ],
  },
  {
    id: 'dust-bunnies',
    name: 'Space dust bunnies',
    wildness: 'cosmic',
    fits: ['search', 'creature', 'night'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      'Twist: the stardust is alive. Little dust bunnies made of stars are nibbling the moon.',
      'They need a better snack for the dust bunnies.',
    ],
    lines: [
      l(
        'Star bunnies!',
        'The stardust was alive! Little bunnies made of stars were nibbling the moon!',
      ),
      l('A better snack.', 'They needed to find the star bunnies a better snack.'),
    ],
  },
  {
    id: 'rainbow-broke',
    name: 'The rainbow snapped',
    wildness: 'cosmic',
    fits: ['weather', 'build', 'journey'],
    styles: ['together'],
    calm: false,
    outline: [
      'Twist: the rainbow bridge they were crossing snapped in two, and the colors are leaking.',
      'Everyone holds a color to patch it.',
    ],
    lines: [
      l(
        'The rainbow snapped!',
        'The rainbow bridge they were crossing snapped in two, and the colors were leaking!',
      ),
      l('Hold a color each.', 'Everyone held a color to patch it.'),
    ],
  },
  {
    id: 'baby-sibling',
    name: 'The baby did it',
    wildness: 'everyday',
    fits: ['creature', 'search', 'night'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      'Twist: the littlest one in the family was behind it, trying to join in.',
      'They find a way for the little one to help for real.',
    ],
    anyPlot: true,
    settles: l(
      'Little helper.',
      'And the littlest one? Still helping proudly, right to the very end.',
    ),
    lines: [
      l(
        'The littlest one!',
        'Then {name} noticed someone very small tagging along behind: the littlest one, who only wanted to join in.',
      ),
      l(
        'Let the little one help.',
        '“You can help us,” said {name}. The little one beamed and stood up very tall.',
      ),
    ],
  },
  {
    id: 'no-instructions',
    name: 'No instructions',
    wildness: 'everyday',
    fits: ['build', 'object'],
    styles: ['clever', 'together'],
    calm: false,
    outline: [
      'Twist: the instructions were for something completely different.',
      'They throw away the instructions and follow their own ideas.',
    ],
    anyPlot: true,
    needs: ['build'],
    lines: [
      l(
        'Wrong instructions!',
        '{buddy} turned the instructions over. “These are for a bird feeder!” No wonder nothing worked.',
      ),
      l(
        'Their own ideas.',
        '“Then let’s use our own ideas,” said {name}, and everyone started talking at once.',
      ),
    ],
  },
  {
    id: 'old-photo',
    name: 'The old picture',
    wildness: 'everyday',
    fits: ['search', 'object', 'message'],
    styles: ['clever', 'kindness'],
    calm: true,
    outline: [
      'Twist: an old picture shows this has happened before, long ago.',
      'Whoever fixed it then left a hint for next time.',
    ],
    anyPlot: true,
    lines: [
      l(
        'An old picture!',
        'Tucked in a corner was an old, old picture. It showed the very same muddle, long, long ago!',
      ),
      l(
        'A hint from long ago.',
        'On the back was a note in wobbly writing: “Be patient, and be kind.” So they were.',
      ),
    ],
  },
  {
    id: 'sleeping-guard',
    name: 'The guard is asleep',
    wildness: 'everyday',
    fits: ['journey', 'night', 'search'],
    styles: ['patience', 'kindness'],
    calm: true,
    outline: [
      'Twist: the grumpy guard blocking the way is simply very, very sleepy.',
      'They help the guard have a proper nap, and the way opens.',
    ],
    lines: [
      l(
        'The guard is sleepy.',
        'The guard who would not let them pass gave a huge yawn. He was not grumpy. He was just very, very sleepy.',
      ),
      l(
        'A nap for the guard.',
        'So they tucked a pillow behind the guard’s head and hummed softly. Snore. The way was open.',
      ),
    ],
  },
  {
    id: 'two-same',
    name: 'Two of them',
    wildness: 'everyday',
    fits: ['search', 'object', 'rival'],
    styles: ['kindness', 'clever'],
    calm: false,
    outline: [
      'Twist: there are two of the same thing, and both belong to someone.',
      'Now they have to find out which one is whose.',
    ],
    lines: [
      l('There are two!', 'Then {name} gasped. There were TWO of them, exactly the same!'),
      l('Which is which?', 'Which was which? They looked for one tiny difference.'),
    ],
  },
  {
    id: 'note-left',
    name: 'The note they missed',
    wildness: 'everyday',
    fits: ['message', 'search', 'event'],
    styles: ['clever', 'patience'],
    calm: true,
    outline: [
      'Twist: someone left a note explaining everything, and it fell behind the cupboard.',
      'Reading it changes the whole plan.',
    ],
    lines: [
      l(
        'A note!',
        'Behind a cupboard was a note that had fallen down. It explained everything about {problem}!',
      ),
      l(
        'Read it!',
        '{name} read it out loud, slowly. “Oh,” said everyone. That changed the whole plan.',
      ),
    ],
  },
  {
    id: 'too-many-cooks',
    name: 'Too many helpers',
    wildness: 'everyday',
    fits: ['build', 'event'],
    styles: ['together'],
    calm: false,
    outline: [
      'Twist: the problem is that everyone is helping at once, in different directions.',
      'They need one plan, not ten.',
    ],
    anyPlot: true,
    lines: [
      l(
        'Too many helpers!',
        'Everyone was helping. Everyone was pulling a different way. That was the real problem!',
      ),
      l('One plan!', '“Stop!” said {name}. “Let’s make one plan, and each do one part.”'),
    ],
  },
  {
    id: 'shortcut-long',
    name: 'The shortcut is long',
    wildness: 'everyday',
    fits: ['journey'],
    styles: ['patience'],
    calm: true,
    outline: [
      'Twist: the shortcut takes three times as long, but passes something wonderful.',
      'They are late, but they bring something back.',
    ],
    anyPlot: true,
    lines: [
      l(
        'The long shortcut.',
        'The shortcut was not short at all. But it went past the most wonderful thing {name} had ever seen.',
      ),
      l('Slow is good.', 'They took their time, and they were glad they did.'),
    ],
  },
  {
    id: 'teacher-learns',
    name: "The grown-up can't either",
    wildness: 'everyday',
    fits: ['rival', 'creature', 'event'],
    styles: ['kindness'],
    calm: false,
    outline: [
      "Twist: the expert can't do it either, and is scared to say so.",
      'Everyone learns together, expert included.',
    ],
    lines: [
      l(
        'Even the expert!',
        'The expert went pink. “I can’t do it either,” came a whisper. “I was scared to say.”',
      ),
      l('Learn together.', '“Then we’ll learn together,” said {name}. And they all did.'),
    ],
  },
  {
    id: 'saved-it',
    name: 'Saved for you',
    wildness: 'everyday',
    fits: ['object', 'search', 'event'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the missing thing was being kept safe for the hero all along.',
      'Someone was looking after it the whole time.',
    ],
    lines: [
      l(
        'It was kept safe.',
        'There it was, wrapped up carefully. Someone had been keeping it safe for {name} all along!',
      ),
      l('Someone cared.', '{name} felt warm all the way down to the toes.'),
    ],
  },
  {
    id: 'wrong-twin',
    name: 'Wrong one',
    wildness: 'everyday',
    fits: ['creature', 'rival', 'message'],
    styles: ['kindness', 'clever'],
    calm: false,
    outline: [
      'Twist: they have been talking to the wrong one all along: a twin, a cousin, a look-alike.',
      'Everything they said makes sense now, and is very funny.',
    ],
    lines: [
      l(
        'The wrong one!',
        'Wait. This was not the friend they knew at all. It was a twin, who looked exactly the same and had no idea what anyone was talking about!',
      ),
      l(
        'Oops! Ha!',
        'Everybody laughed so hard they had to sit down. Then they started again, properly.',
      ),
    ],
  },
  {
    id: 'plan-b-better',
    name: 'Plan B is better',
    wildness: 'everyday',
    fits: ['event', 'build', 'journey', 'weather'],
    styles: ['patience', 'clever'],
    calm: true,
    outline: [
      'Twist: the plan is ruined, but the back-up plan is far more fun.',
      'Nobody remembers plan A by the end.',
    ],
    anyPlot: true,
    lines: [
      l(
        'Plan A is gone.',
        'Plan A was ruined. Completely. But {buddy} had a plan B, and it was even more fun.',
      ),
      l('Plan B!', '“Plan B!” cheered everyone, and nobody remembered plan A at all.'),
    ],
  },
  {
    id: 'listening',
    name: 'It wanted to be heard',
    wildness: 'everyday',
    fits: ['creature', 'fear', 'message'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      'Twist: the noise was someone trying to tell them something important.',
      'They stop and listen properly for the first time.',
    ],
    lines: [
      l(
        'It was talking!',
        'The noise was not just noise. Someone was trying to tell them something!',
      ),
      l('Listen.', 'So everyone stopped and listened, very carefully, for the first time.'),
    ],
  },
  {
    id: 'map-was-drawing',
    name: "A child's drawing",
    wildness: 'everyday',
    fits: ['journey', 'search'],
    styles: ['kindness', 'clever'],
    calm: false,
    outline: [
      'Twist: the treasure map was a little child\'s drawing, and the "treasure" is the child\'s favorite spot.',
      'They visit the spot, and see why it is treasure.',
    ],
    lines: [
      l(
        'A drawing!',
        'The map was not a real map. A little one had drawn it with crayons, to show a favorite secret spot!',
      ),
      l('The secret spot.', 'So they went to the secret spot, and they saw why it was treasure.'),
    ],
  },
  {
    id: 'sleepwalker',
    name: 'Sleepwalking',
    wildness: 'everyday',
    fits: ['night', 'search', 'creature', 'fear'],
    styles: ['patience', 'kindness'],
    calm: true,
    outline: [
      'Twist: the mysterious night wanderer is someone sleepwalking.',
      'They guide the sleepwalker gently back to bed.',
    ],
    lines: [
      l(
        'Sleepwalking!',
        'The one wandering in the night was fast asleep, with eyes closed, walking and snoring at the same time!',
      ),
      l('Back to bed.', 'Very gently, they took a paw and led the sleepwalker back to bed.'),
    ],
  },
  {
    id: 'helped-before',
    name: 'Kindness comes back',
    wildness: 'everyday',
    fits: ['creature', 'journey', 'rival'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      'Twist: the stranger who could help is someone the hero was kind to earlier today.',
      'The small kindness from page one comes back.',
    ],
    anyPlot: true,
    settles: l(
      'Bye, squirrel!',
      'The squirrel flicked its tail and scampered home, happy to have helped.',
    ),
    lines: [
      l(
        'It’s them!',
        'Then a squirrel came scampering up. {name} had helped this very squirrel that morning!',
      ),
      l('Kindness comes back.', '“You helped me,” said the squirrel. “Now I will help you.”'),
    ],
  },
  {
    id: 'reverse-roles',
    name: 'They were scared of us',
    wildness: 'everyday',
    fits: ['fear', 'creature'],
    styles: ['kindness'],
    calm: false,
    outline: [
      'Twist: the thing they are scared of is even more scared of them.',
      'Now the hero must be the brave, gentle one.',
    ],
    lines: [
      l(
        'It is scared too!',
        'Then {name} saw it was shaking. It was even more scared of them than they were of it!',
      ),
      l('Be gentle.', '{name} knelt down and spoke softly. “It’s all right. We’re friendly.”'),
    ],
  },
  {
    id: 'clock-wrong',
    name: 'The clock was wrong',
    wildness: 'everyday',
    fits: ['event', 'night'],
    styles: ['patience', 'clever'],
    calm: false,
    outline: [
      'Twist: the clock is wrong. They have much more time (or much less) than they thought.',
      'Everything has to be planned again.',
    ],
    lines: [
      l(
        'The clock is wrong!',
        'Then {buddy} looked again. The clock had stopped! They had much more time than they thought.',
      ),
      l('Slow down.', 'Everyone sat down, took a breath, and made a calmer plan.'),
    ],
  },
  {
    id: 'gift-for-them',
    name: 'It was for them',
    wildness: 'everyday',
    fits: ['event', 'build', 'message'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: all the busy secret work was a surprise for the hero.',
      'The hero helps finish their own surprise without letting on.',
    ],
    lines: [
      l(
        'It is for {name}!',
        'The secret was out. All the whispering and hiding was a surprise for {name}!',
      ),
      l(
        'Pretend not to know.',
        '{name} pretended not to know, and helped, and grinned the whole time.',
      ),
    ],
  },
  {
    id: 'bigger-family',
    name: 'A whole family',
    wildness: 'everyday',
    fits: ['creature', 'search'],
    styles: ['together', 'kindness'],
    calm: true,
    outline: [
      'Twist: the one little visitor has a whole family waiting nearby.',
      'Now they need room for everyone.',
    ],
    lines: [
      l(
        'A whole family!',
        'Out from the bushes came a brother, a sister, a grandma and eleven cousins!',
      ),
      l('Room for all.', '“We’ll need more room,” laughed {name}. So they made some.'),
    ],
  },
  {
    id: 'already-friends',
    name: 'Pen pals',
    wildness: 'everyday',
    fits: ['rival', 'creature', 'fear'],
    styles: ['kindness'],
    calm: false,
    outline: [
      'Twist: the stranger is the pen pal the hero has been writing to all year.',
      'They finally meet, and it is a little shy and lovely.',
    ],
    lines: [
      l(
        'A pen pal!',
        'The stranger held up a letter in {name}’s own handwriting. It was the pen pal {name} had been writing to all year!',
      ),
      l('At last!', 'They were shy for one minute. Then they could not stop talking.'),
    ],
  },
  {
    id: 'rule-changed',
    name: 'Read the rules',
    wildness: 'everyday',
    fits: ['event', 'rival', 'build'],
    styles: ['clever'],
    calm: false,
    outline: [
      'Twist: the rules say something nobody bothered to read.',
      'The small print makes the impossible possible.',
    ],
    lines: [
      l(
        'Read the rules!',
        '{buddy} read the rules all the way to the end. “Look! It says we can do it together!”',
      ),
      l('Together is allowed.', 'Nobody had read that part before. Everything changed.'),
    ],
  },
  {
    id: 'lost-glasses',
    name: 'Just needed glasses',
    wildness: 'everyday',
    fits: ['search', 'fear', 'creature'],
    styles: ['kindness', 'clever'],
    calm: true,
    outline: [
      "Twist: the confusing helper just lost their glasses and can't see a thing.",
      'Find the glasses, and everything makes sense.',
    ],
    lines: [
      l(
        'No glasses!',
        '“Is that you?” said the helper, talking to a lamp. The helper had lost their glasses!',
      ),
      l(
        'Find the glasses.',
        'The glasses were on top of the helper’s head. Now everything made sense.',
      ),
    ],
  },
  {
    id: 'got-smaller',
    name: 'Outgrown',
    wildness: 'everyday',
    fits: ['object', 'build', 'creature'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      "Twist: the problem is simply that someone has grown, and the old thing doesn't fit any more.",
      'They find the old thing a new owner.',
    ],
    lines: [
      l(
        'It got too small!',
        'Nothing was broken. Someone had simply grown, and the old thing did not fit anymore.',
      ),
      l('A new owner.', 'So they found a littler someone who would love it just as much.'),
    ],
  },
  {
    id: 'wish-wrong-person',
    name: "Someone else's wish",
    wildness: 'magical',
    fits: ['wish', 'object', 'creature'],
    styles: ['kindness', 'clever'],
    calm: false,
    outline: [
      "Twist: the magic is granting someone else's wish, not the hero's.",
      'They find whose wish it is and help it come true properly.',
    ],
    lines: [
      l(
        'Not {name}’s wish!',
        'Then they found out the magic was granting somebody else’s wish, in the wrong place!',
      ),
      l('Whose wish?', 'If they found whoever had made the wish, maybe they could {goal}.'),
    ],
  },
  {
    id: 'painting-door',
    name: 'Into the picture',
    wildness: 'magical',
    fits: ['journey', 'object', 'search'],
    styles: ['clever', 'patience'],
    calm: true,
    outline: [
      'Twist: the answer is inside a painting, and the painting has a door.',
      'They step into the painted world.',
    ],
    lines: [
      l('A door in a picture!', 'In the painting on the wall was a tiny door. It creaked open.'),
      l(
        'In they go.',
        'One by one, they stepped inside the painting, where everything was made of soft brushstrokes.',
      ),
    ],
  },
  {
    id: 'kind-dragon',
    name: 'The dragon is a baker',
    wildness: 'magical',
    fits: ['creature', 'fear', 'journey'],
    styles: ['kindness'],
    calm: false,
    outline: [
      'Twist: the dragon everyone avoids just wants someone to taste its baking.',
      'They taste it. It is delicious (mostly).',
    ],
    lines: [
      l(
        'A baker dragon!',
        'The dragon held out a tray. “Would you like a muffin?” it asked shyly. It only wanted someone to try its baking!',
      ),
      l('Yum. Mostly.', 'They each took a bite. Mostly delicious. A tiny bit smoky.'),
    ],
  },
  {
    id: 'shrinking-words',
    name: 'Kind words grow',
    wildness: 'magical',
    fits: ['message', 'wish', 'fear'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      'Twist: grumbly words make things shrink, kind words make them grow.',
      'Everyone has to talk very kindly to fix it.',
    ],
    anyPlot: true,
    lines: [
      l(
        'Words do magic!',
        'Then they found out a secret. Every grumbly word made things worse. Every kind word made them better!',
      ),
      l('Speak kindly.', 'So everyone said the kindest things they could think of.'),
    ],
  },
  {
    id: 'keys-garden',
    name: 'Plant it',
    wildness: 'magical',
    fits: ['object', 'search', 'build'],
    styles: ['patience'],
    calm: false,
    outline: [
      'Twist: the lost thing was a seed, and someone planted it.',
      'Now it has grown into a whole tree of them.',
    ],
    lines: [
      l(
        'It grew!',
        'Someone had planted it, and now there was a whole tree of them, all jingling!',
      ),
      l('Pick one.', 'They picked just the one they needed and left the rest to grow.'),
    ],
  },
  {
    id: 'friendly-ghost',
    name: 'The shy ghost',
    wildness: 'magical',
    fits: ['night', 'fear', 'creature'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: the spooky sounds come from a tiny shy ghost practicing saying boo.',
      'They help it practice, and it gets the giggles.',
    ],
    lines: [
      l('A tiny ghost!', 'It was a teeny ghost, practicing its “boo.” It came out as “boop.”'),
      l('Boop!', 'They helped it practice. “Boop!” it said, and everyone got the giggles.'),
    ],
  },
  {
    id: 'mixed-potions',
    name: 'Potions mixed up',
    wildness: 'magical',
    fits: ['object', 'build', 'wish'],
    styles: ['clever', 'together'],
    calm: false,
    outline: [
      'Twist: two magic potions got mixed: the growing one and the giggling one.',
      'Things grow every time someone laughs.',
    ],
    anyPlot: true,
    settles: l(
      'One last giggle.',
      'And the laughing-growing potion? It wore off with one last giggle.',
    ),
    lines: [
      l(
        'Mixed-up magic!',
        'Then two magic potions splashed together. Now everything grew whenever someone laughed!',
      ),
      l('Don’t laugh!', 'Which made everyone want to laugh even more. Hee... oh no.'),
    ],
  },
  {
    id: 'wind-carried',
    name: 'The wind borrowed it',
    wildness: 'magical',
    fits: ['search', 'message', 'weather'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      'Twist: the wind carried it off, and the wind can talk.',
      'They ask the wind nicely to bring it back.',
    ],
    lines: [
      l(
        'The wind took it!',
        '“I borrowed it,” whooshed the wind. “I thought it would like to fly.”',
      ),
      l('Ask nicely.', '“Please may we have it back?” asked {name}. The wind thought about it.'),
    ],
  },
  {
    id: 'fairy-door',
    name: 'Tiny neighbors',
    wildness: 'magical',
    fits: ['search', 'creature', 'build'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: tiny people live behind the skirting board, and they have been borrowing things.',
      'A deal is made: borrowing is fine if you ask.',
    ],
    lines: [
      l(
        'Tiny people!',
        'Behind a tiny door lived tiny people! They had been borrowing things for their tiny house.',
      ),
      l(
        'Just ask.',
        '“You can borrow,” said {name}. “Just ask first.” The tiny people bowed very politely.',
      ),
    ],
  },
  {
    id: 'book-characters',
    name: 'Out of the book',
    wildness: 'magical',
    fits: ['object', 'search', 'night'],
    styles: ['clever', 'kindness'],
    calm: false,
    outline: [
      "Twist: a character climbed out of a storybook and can't get back in.",
      'They have to find the right page.',
    ],
    lines: [
      l(
        'Out of a book!',
        'A little character had climbed right out of a storybook and could not get back in!',
      ),
      l(
        'Find the page.',
        'They flipped through the book, looking for the empty spot on the right page.',
      ),
    ],
  },
  {
    id: 'time-pause',
    name: 'Everyone froze',
    wildness: 'magical',
    fits: ['event', 'object', 'wish'],
    styles: ['patience', 'kindness'],
    calm: false,
    outline: [
      'Twist: everyone except the hero has frozen still, mid-move.',
      'The hero has to fix it alone, with all the time in the world.',
    ],
    anyPlot: true,
    settles: l(
      'Moving again!',
      'Then everyone started moving again, and nobody knew time had stopped at all.',
    ),
    lines: [
      l(
        'Everyone froze!',
        'Suddenly everyone stopped still, in the middle of whatever they were doing. Everyone but {name}!',
      ),
      l('Plenty of time.', '{name} took a deep breath. There was plenty of time to think.'),
    ],
  },
  {
    id: 'magic-made-sad',
    name: 'The magic is tired',
    wildness: 'magical',
    fits: ['wish', 'object', 'creature'],
    styles: ['kindness'],
    calm: true,
    outline: [
      "Twist: the magic isn't broken, it's tired. Nobody ever let it rest.",
      'They give the magic a day off.',
    ],
    anyPlot: true,
    needs: ['wish'],
    lines: [
      l(
        'The magic is tired.',
        'Then {name} understood. The magic was not broken. It was tired! Nobody had ever let it rest.',
      ),
      l(
        'A little rest.',
        'So they let the magic have a little nap, and tried the ordinary way for once.',
      ),
    ],
  },
  {
    id: 'giant-shoe',
    name: "A giant's lost shoe",
    wildness: 'magical',
    fits: ['journey', 'search', 'build'],
    styles: ['kindness', 'together'],
    calm: false,
    outline: [
      "Twist: the strange building they've been exploring is a giant's lost shoe.",
      'Somewhere, a giant is hopping about with one cold foot.',
    ],
    lines: [
      l(
        'It’s a shoe!',
        'The odd round house with the laces was not a house. It was a giant’s lost shoe!',
      ),
      l('A giant hops.', 'Far away, someone very big was hopping about with one cold foot.'),
    ],
  },
  {
    id: 'switch-voices',
    name: 'Swapped voices',
    wildness: 'magical',
    fits: ['creature', 'message', 'rival'],
    styles: ['clever'],
    calm: false,
    outline: [
      "Twist: two friends' voices swapped, so everything is coming out of the wrong mouth.",
      'They have to work together to swap back.',
    ],
    lines: [
      l(
        'Voices swapped!',
        '{buddy} opened wide to speak, and out came a squeaky little voice that was not {buddy} at all! Two friends had swapped voices!',
      ),
      l('Swap back!', 'They tried saying the same word at the same moment, to swap them back.'),
    ],
  },
  {
    id: 'invisible-ink',
    name: 'Secret writing',
    wildness: 'magical',
    fits: ['message', 'search'],
    styles: ['clever', 'patience'],
    calm: true,
    outline: [
      'Twist: the blank page has secret writing that shows only in moonlight (or with a warm breath).',
      'They wait for the moon.',
    ],
    lines: [
      l(
        'Secret writing!',
        'The blank page was not blank. In the moonlight, silver words began to glow.',
      ),
      l('Read it.', 'Slowly, they read the shining words, one at a time.'),
    ],
  },
  {
    id: 'heart-key',
    name: 'The key is a hug',
    wildness: 'magical',
    fits: ['object', 'journey', 'build'],
    styles: ['kindness'],
    calm: true,
    outline: [
      "Twist: the lock doesn't open with a key. It opens with a hug.",
      'Someone has to hug a door.',
    ],
    lines: [
      l('A hug opens it!', 'On the lock were tiny words: “Opens with a hug.”'),
      l('Hug the door.', 'So {name} hugged the door. Click! It swung open.'),
    ],
  },
  {
    id: 'reflection-swap',
    name: 'Through the puddle',
    wildness: 'magical',
    fits: ['wish', 'fear', 'journey'],
    styles: ['kindness', 'clever'],
    calm: false,
    outline: [
      'Twist: the hero falls into a puddle and comes out in the world on the other side.',
      'Everything there is the same but sparkly, and they need a way back.',
    ],
    lines: [
      l(
        'Into the puddle!',
        'Splash! {name} fell into a puddle and came out on the other side, in a world just the same but sparkly!',
      ),
      l('A way back.', 'It was lovely. But they needed a way back home.'),
    ],
  },
  {
    id: 'robot-moon',
    name: 'The moon is a machine',
    wildness: 'cosmic',
    fits: ['night', 'object', 'build'],
    styles: ['clever', 'kindness'],
    calm: false,
    outline: [
      'Twist: the moon is an enormous old machine, and one cog is stuck.',
      'They climb inside the moon to fix it.',
    ],
    lines: [
      l(
        'The moon is a machine!',
        'The moon creaked open like a door. Inside were cogs and wheels, and one of them was stuck!',
      ),
      l('Climb in!', 'So they climbed inside the moon to help it turn again.'),
    ],
  },
  {
    id: 'gravity-flip',
    name: 'Upside-down sky',
    wildness: 'cosmic',
    fits: ['journey', 'weather', 'build'],
    styles: ['together', 'clever'],
    calm: false,
    outline: [
      'Twist: gravity flips, and everyone falls up onto the clouds.',
      'They have to get back down without a ladder.',
    ],
    anyPlot: true,
    settles: l(
      'Bounce, down!',
      'Then everything flipped back, and everyone bounced gently down from the clouds.',
    ),
    lines: [
      l(
        'Falling up!',
        'Then, whoops! Everything flipped, and everyone fell UP, landing softly on the clouds.',
      ),
      l(
        'Get back down.',
        'The clouds were bouncy, but they still had to {goal}, and that was down there.',
      ),
    ],
  },
  {
    id: 'star-train',
    name: 'The star train',
    wildness: 'cosmic',
    fits: ['journey', 'night', 'event'],
    styles: ['patience', 'kindness'],
    calm: true,
    outline: [
      'Twist: a train made of starlight stops right in front of them.',
      'It goes exactly where they need, if they have a ticket.',
    ],
    anyPlot: true,
    settles: l('Toot, toot!', 'The star train tooted goodbye and chugged off into the night.'),
    lines: [
      l('A star train!', 'Ding ding! A train made of starlight stopped right in front of them.'),
      l(
        'All aboard!',
        '“All aboard,” said the conductor, a very old owl. The train could take them exactly where they needed to go.',
      ),
    ],
  },
  {
    id: 'planet-pet',
    name: 'A pet planet',
    wildness: 'cosmic',
    fits: ['creature', 'search', 'object'],
    styles: ['kindness'],
    calm: false,
    outline: [
      'Twist: the bouncing ball is a baby planet, and it follows the hero like a puppy.',
      'They have to take it back to its family of planets.',
    ],
    lines: [
      l(
        'A baby planet!',
        'The bouncy ball was a baby planet! It rolled after {name} like a puppy.',
      ),
      l(
        'Take it home.',
        '“Your family must miss you,” said {name}. The little planet wobbled sadly.',
      ),
    ],
  },
  {
    id: 'alien-postcard',
    name: 'Postcard from space',
    wildness: 'cosmic',
    fits: ['message', 'search', 'creature'],
    styles: ['kindness', 'clever'],
    calm: false,
    outline: [
      'Twist: the strange message is a postcard from a little alien who wants a pen pal.',
      'They write back, in drawings.',
    ],
    lines: [
      l(
        'A postcard from space!',
        'The strange message was a postcard from a little alien. It said, in wiggly letters: “Be my friend?”',
      ),
      l('Write back!', 'They wrote back with drawings, because pictures work on every planet.'),
    ],
  },
  {
    id: 'milky-way-spill',
    name: 'The Milky Way spilled',
    wildness: 'cosmic',
    fits: ['night', 'weather', 'build'],
    styles: ['together'],
    calm: true,
    outline: [
      'Twist: someone tipped over the Milky Way, and stars are pouring down like sugar.',
      'Everyone scoops stars back with spoons and cups.',
    ],
    lines: [
      l(
        'Stars pouring down!',
        'Somebody had tipped over the Milky Way! Stars were pouring down like sugar.',
      ),
      l(
        'Scoop them up!',
        'Everyone grabbed a spoon or a cup and scooped the stars back, very gently.',
      ),
    ],
  },
  {
    id: 'space-whale',
    name: 'The sky whale',
    wildness: 'cosmic',
    fits: ['journey', 'creature', 'night'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      'Twist: the dark cloud is a giant whale swimming through the sky.',
      'It offers them a ride, if they sing to it.',
    ],
    anyPlot: true,
    settles: l('Bye, whale!', 'The sky whale sang one last low song and swam off into the clouds.'),
    lines: [
      l(
        'A sky whale!',
        'Then a big dark cloud blinked. It was a giant whale, swimming slowly through the sky.',
      ),
      l('Sing to it.', 'The whale would help them, it said, if they sang it a song. So they sang.'),
    ],
  },
  {
    id: 'gravity-hug',
    name: 'Pulled close',
    wildness: 'cosmic',
    fits: ['creature', 'fear'],
    styles: ['kindness'],
    calm: false,
    outline: [
      'Twist: things keep being pulled toward a little creature because it is so lonely it has its own gravity.',
      'A friend makes the pull go gentle.',
    ],
    lines: [
      l(
        'It pulls things in!',
        'Things kept rolling toward the little creature. It was so lonely that it pulled things close, like a tiny planet!',
      ),
      l('Be its friend.', 'When {name} sat down beside it, the pull went soft and gentle.'),
    ],
  },
  {
    id: 'moon-melt',
    name: 'Melting moon',
    wildness: 'cosmic',
    fits: ['night', 'weather', 'object'],
    styles: ['clever', 'together'],
    calm: true,
    outline: [
      'Twist: the moon got too close to the sun and is melting like ice cream.',
      'Someone needs to cool the moon down.',
    ],
    lines: [
      l(
        'The moon is melting!',
        'The moon had drifted too near the sun. It was melting like ice cream, drip, drip!',
      ),
      l('Cool it down.', 'Everyone blew, and fanned, and fetched snow to cool the moon.'),
    ],
  },
  {
    id: 'comet-tail',
    name: 'A comet lost its tail',
    wildness: 'cosmic',
    fits: ['object', 'search', 'journey'],
    styles: ['kindness', 'clever'],
    calm: false,
    outline: [
      "Twist: the glittering string they found is a comet's lost tail.",
      'A bald, embarrassed comet is looking everywhere for it.',
    ],
    lines: [
      l(
        'A comet’s tail!',
        'The sparkly string was a comet’s tail! Somewhere, a comet was zooming about without one.',
      ),
      l(
        'Give it back.',
        'A little comet whizzed by, looking very embarrassed. They held up its tail.',
      ),
    ],
  },
  {
    id: 'rocket-sneeze',
    name: 'Sneeze-powered',
    wildness: 'cosmic',
    fits: ['journey', 'build'],
    styles: ['clever'],
    calm: false,
    outline: [
      'Twist: the only way to get the rocket going is a huge sneeze.',
      'They need something to tickle a nose.',
    ],
    lines: [
      l(
        'Sneeze power!',
        'The rocket would not start. “It runs on sneezes,” said {buddy}, reading the label.',
      ),
      l('Tickle a nose!', 'So they found a feather. Ah... ah... ACHOO! Off they went!'),
    ],
  },
  {
    id: 'sun-and-moon-swap',
    name: 'Sun and moon swap',
    wildness: 'cosmic',
    fits: ['night', 'event', 'weather'],
    styles: ['kindness', 'together'],
    calm: false,
    outline: [
      "Twist: the sun and the moon swapped jobs for a day, and neither is good at the other's.",
      'Everyone helps them each do the job they love.',
    ],
    lines: [
      l(
        'Sun and moon swapped!',
        'The sun and the moon had swapped jobs! Now the moon was trying to be bright, and the sun was trying to be sleepy.',
      ),
      l('Help them swap back.', 'Neither one was any good at it. Everyone helped them swap back.'),
    ],
  },
  {
    id: 'galaxy-library',
    name: 'The library of stars',
    wildness: 'cosmic',
    fits: ['search', 'message', 'journey'],
    styles: ['patience', 'clever'],
    calm: true,
    outline: [
      'Twist: every star is a book, and the answer is written in one of them.',
      'They have to find the right star to read.',
    ],
    anyPlot: true,
    settles: l('Back on the shelf.', '{name} put the star-book back on its shelf in the sky.'),
    lines: [
      l(
        'Every star is a book!',
        'Then {name} looked closer at the stars. Every star was a little glowing book, and the answer was written in one of them!',
      ),
      l('Which star?', 'They searched the shelves of the sky for the right one.'),
    ],
  },
  {
    id: 'living-crayons',
    name: 'Drawings come alive',
    wildness: 'cosmic',
    fits: ['build', 'object', 'wish'],
    styles: ['together', 'kindness'],
    calm: false,
    outline: [
      'Twist: everything they draw comes to life, wobbly lines and all.',
      'Their wobbly drawings are the ones who help.',
    ],
    anyPlot: true,
    settles: l(
      'Back on the paper!',
      'At the end of the day, the drawings waved goodbye and hopped back onto the paper.',
    ),
    lines: [
      l(
        'Drawings come alive!',
        'Then {name} found a box of crayons. Everything {name} drew hopped off the paper! A wobbly cat. A wonky boat.',
      ),
      l(
        'Draw a helper!',
        'So they drew the best helper they could. It was wobbly, but it was wonderful.',
      ),
    ],
  },
  {
    id: 'gravity-ghost-planet',
    name: 'The quiet planet',
    wildness: 'cosmic',
    fits: ['journey', 'fear', 'creature'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      "Twist: the empty planet isn't empty. Everyone there is just very, very quiet.",
      'They whisper, and the planet whispers back.',
    ],
    lines: [
      l(
        'It isn’t empty!',
        'The planet looked empty. But it was full of people who were very, very quiet.',
      ),
      l('Whisper.', 'So {name} whispered hello. A hundred tiny whispers said hello back.'),
    ],
  },
  {
    id: 'cloud-sheep',
    name: 'Cloud sheep',
    wildness: 'cosmic',
    fits: ['weather', 'creature', 'search'],
    styles: ['patience', 'kindness'],
    calm: true,
    outline: [
      'Twist: the clouds are sheep, and their shepherd has lost them.',
      'They herd the cloud-sheep back across the sky.',
    ],
    lines: [
      l(
        'Cloud sheep!',
        'The clouds said “baa!” They were sheep, and their shepherd had lost them!',
      ),
      l('Herd them home.', 'Gently, they waved the fluffy cloud-sheep home across the sky.'),
    ],
  },
  {
    id: 'dream-swap-cosmic',
    name: 'Dreams in the wrong beds',
    wildness: 'cosmic',
    fits: ['night', 'wish', 'fear'],
    styles: ['kindness'],
    calm: true,
    outline: [
      'Twist: everyone in town got the wrong dream last night. The dog dreamed of mail; the mail carrier dreamed of bones.',
      'They sort the dreams out, one by one.',
    ],
    lines: [
      l(
        'Wrong dreams!',
        'Everyone had the wrong dream last night! The dog dreamed about letters, and the mail carrier dreamed about bones.',
      ),
      l('Sort them out.', 'One by one, they posted each dream back to the right pillow.'),
    ],
  },
  {
    id: 'tiny-sun',
    name: 'A pocket sun',
    wildness: 'cosmic',
    fits: ['object', 'search', 'weather'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      'Twist: the warm glowing pebble is a tiny sun, newly born.',
      'It needs to be taken to the sky to grow.',
    ],
    lines: [
      l('A tiny sun!', 'The warm, glowing pebble was a tiny sun, just born!'),
      l('Up it goes.', 'It needed the sky to grow up in. So they made a plan to take it there.'),
    ],
  },
  {
    id: 'up-is-down-town',
    name: 'The town on the ceiling',
    wildness: 'cosmic',
    fits: ['journey', 'wish', 'build'],
    styles: ['clever', 'together'],
    calm: false,
    outline: [
      'Twist: there is a whole town living on the ceiling, upside down.',
      'They visit, and must learn to walk on the ceiling.',
    ],
    lines: [
      l('A ceiling town!', 'Way up on the ceiling was a whole little town, upside down!'),
      l(
        'Walk up there.',
        'They learned to walk on the ceiling. It made them very dizzy and very giggly.',
      ),
    ],
  },
  {
    id: 'starfish-stars',
    name: 'Stars went swimming',
    wildness: 'cosmic',
    fits: ['night', 'search', 'creature'],
    styles: ['kindness', 'together'],
    calm: true,
    outline: [
      'Twist: the missing stars went down to the sea to be starfish for a night.',
      'They ask the stars, kindly, to come home before morning.',
    ],
    lines: [
      l(
        'The stars went swimming!',
        'The missing stars were at the beach, pretending to be starfish!',
      ),
      l('Home by morning.', '“You can play,” said {name}, “but please be home before morning.”'),
    ],
  },
  {
    id: 'bubble-world',
    name: 'Inside a bubble',
    wildness: 'cosmic',
    fits: ['journey', 'object', 'weather'],
    styles: ['patience', 'clever'],
    calm: false,
    outline: [
      'Twist: they are floating inside a giant soap bubble over the town.',
      'They must land before it pops.',
    ],
    anyPlot: true,
    settles: l('Pop!', 'The bubble floated down and landed with a soft little pop.'),
    lines: [
      l(
        'In a bubble!',
        'Bloop! Suddenly they were floating inside a giant soap bubble, high over everything!',
      ),
      l('Land gently.', 'They had to land before it popped. Nobody move too fast!'),
    ],
  },
  {
    id: 'volcano-hiccup',
    name: 'Polite volcano',
    wildness: 'cosmic',
    fits: ['weather', 'creature', 'event'],
    styles: ['kindness', 'patience'],
    calm: false,
    outline: [
      'Twist: the rumbling is a very polite volcano trying not to burp at the party.',
      'They find it a quiet place to let out one tiny burp.',
    ],
    lines: [
      l(
        'A polite volcano!',
        'The rumbling was a volcano trying very hard not to burp in front of everyone!',
      ),
      l(
        'Excuse me!',
        'They found it a quiet corner. Burp! “Excuse me,” said the volcano, blushing pink.',
      ),
    ],
  },
  {
    id: 'time-traveller',
    name: 'From tomorrow',
    wildness: 'cosmic',
    fits: ['message', 'creature', 'event'],
    styles: ['kindness', 'clever'],
    calm: false,
    outline: [
      'Twist: the strange visitor is the hero, from tomorrow, with a tip.',
      'The tip is not what they expected.',
    ],
    lines: [
      l(
        'From tomorrow!',
        'Then a visitor appeared who looked just like {name}, only one day older. “I’m from tomorrow,” said the visitor. “I have a tip.”',
      ),
      l('A tip!', 'The tip was: “Bring a snack.” That was all. But it turned out to matter a lot.'),
    ],
  },
  {
    id: 'big-dipper-spoon',
    name: 'Borrow the big spoon',
    wildness: 'cosmic',
    fits: ['night', 'build', 'object'],
    styles: ['clever', 'together'],
    calm: true,
    outline: [
      'Twist: the star picture shaped like a big spoon really is a spoon, and they can borrow it.',
      'Stirring with a spoon of stars fixes everything.',
    ],
    lines: [
      l(
        'A spoon of stars!',
        'The stars shaped like a big spoon came loose. It was a real spoon, and they could borrow it!',
      ),
      l(
        'Stir!',
        'They stirred with the star-spoon, slow and steady, and everything began to sparkle.',
      ),
    ],
  },
  {
    id: 'snack-break',
    name: 'Just needed a snack',
    wildness: 'everyday',
    fits: ['any'],
    styles: ['patience'],
    calm: true,
    outline: [
      'Twist: everyone was simply tired and hungry; after a snack and a rest, the answer is obvious.',
      'They come back with fresh eyes.',
    ],
    anyPlot: true,
    lines: [
      l(
        'Snack time!',
        '“Wait,” said {buddy}. “I think we’re just tired and hungry.” So everyone sat down for a snack and a rest.',
      ),
      l(
        'Fresh eyes!',
        'After the snack, they looked again with fresh eyes, and suddenly the answer seemed easy.',
      ),
    ],
  },
  {
    id: 'shooting-star',
    name: 'The shooting star',
    wildness: 'cosmic',
    fits: ['any'],
    styles: ['together', 'kindness'],
    calm: true,
    outline: [
      'Twist: a shooting star zooms past, and everyone makes the very same wish at the very same time.',
      'A wish made by everyone together is extra strong.',
    ],
    anyPlot: true,
    lines: [
      l(
        'A shooting star!',
        'Whoosh! A tiny shooting star zipped right past them, sparkling. Everyone made a wish at the very same moment. It was the same wish!',
      ),
      l(
        'A strong wish.',
        'A wish made by everyone together is extra strong. The air began to sparkle.',
      ),
    ],
  },
  {
    id: 'still-moment',
    name: 'A quiet moment',
    wildness: 'everyday',
    fits: ['any'],
    styles: ['patience', 'clever'],
    calm: true,
    outline: [
      'Twist: in all the hurry, everyone stops for one still, quiet moment.',
      'Being still makes thinking much easier.',
    ],
    anyPlot: true,
    lines: [
      l(
        'Shh. Listen.',
        'Then {name} stopped and listened. In all the hurry, nobody had noticed how quiet and still it was.',
      ),
      l('Just breathe.', 'For one moment, everyone just breathed. It made thinking much easier.'),
    ],
  },
  {
    id: 'slow-tortoise',
    name: 'The tortoise with good questions',
    wildness: 'everyday',
    fits: ['any'],
    styles: ['clever', 'patience'],
    calm: true,
    outline: [
      'Twist: a very slow, very old tortoise stops by to help.',
      'It does not know the answer, but its questions get everyone thinking in new ways.',
    ],
    anyPlot: true,
    settles: l('Bye, tortoise!', 'The tortoise waved goodbye, very, very slowly.'),
    lines: [
      l(
        'A slow visitor.',
        'Then a kind old tortoise came by, very slowly. “Can I help?” the tortoise asked.',
      ),
      l(
        'Good questions!',
        'The tortoise did not know the answer. But it asked such good questions that everyone started thinking in new ways.',
      ),
    ],
  },
  {
    id: 'hum-along',
    name: 'The humming song',
    wildness: 'everyday',
    fits: ['any'],
    styles: ['together', 'kindness'],
    calm: true,
    outline: [
      'Twist: one friend starts humming, and soon everyone hums along.',
      'The song makes everyone braver.',
    ],
    anyPlot: true,
    lines: [
      l('Hum, hum.', '{buddy} started to hum a little song. Soon everyone was humming along.'),
      l(
        'A brave song.',
        'Humming made everyone feel braver, and the next part did not seem so hard.',
      ),
    ],
  },
  {
    id: 'lucky-ladybug',
    name: 'The lucky ladybug',
    wildness: 'everyday',
    fits: ['any'],
    styles: ['kindness', 'patience'],
    calm: true,
    outline: [
      'Twist: a ladybug lands on the hero, which everyone says means good luck.',
      'Maybe it does, maybe it does not, but smiling helps.',
    ],
    anyPlot: true,
    lines: [
      l(
        'A ladybug!',
        'A tiny ladybug landed right on the tip of {name}’s nose. “That means good luck!” whispered {buddy}.',
      ),
      l('Smile!', 'Maybe it did, and maybe it didn’t. But everyone smiled, and smiling helped.'),
    ],
  },
];
