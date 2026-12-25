import { line } from '../template';

import type { Recipe } from './types';

/** Big galaxy adventures: a major magical problem; exciting and triumphant at the end. */
export const galaxy: Recipe = {
  kind: 'galaxy',
  tones: ['exciting', 'dreamy', 'happy', 'curious'],
  styles: ['clever', 'together', 'kindness', 'patience'],
  premises: [
    {
      id: 'stars-going-out',
      titles: ['The Night the Stars Went Out', 'Light Up the Sky'],
      blurb: 'One by one, the stars go dark, and only a brave crew can light them again.',
      problem: 'the fading stars',
      goal: 'light up the stars again',
      fixed: 'every star was shining, brighter than ever before',
      trigger: line(
        'The stars went out!',
        'One star blinked out. Then another. Then ten more! {name} gasped. “The stars are going out!” Above them, the sky was getting darker and darker.',
      ),
      grow: [
        line(
          'A message from the sky!',
          'A tiny rocket landed with a bump, and out climbed {friend}. “Quick!” said {friend}. “The Star Lighter is broken, and soon there won’t be any stars left!”',
        ),
        line(
          'Fly to the Star Lighter!',
          'They all squeezed into the little rocket. 3, 2, 1... blast off! They zoomed past the moon, toward a huge lantern floating in space.',
        ),
      ],
      clever: line(
        'Sing to the stars!',
        '{name} noticed the stars twinkled whenever someone hummed. “They need a song!” Everyone sang together, and the Star Lighter flickered back to life.',
      ),
      words: ['stars', 'star', 'dark', 'sky', 'light', 'space', 'night'],
      habitats: ['space', 'sky', 'snow', 'ocean'],
      leansOn: ['friend'],
    },
    {
      id: 'planet-rescue',
      titles: ['The Planet That Lost Its Spin', 'Spin, Little Planet!'],
      blurb: 'A little planet stops spinning, and its day never ends. Can they get it going?',
      problem: 'the stuck planet',
      goal: 'get the little planet spinning again',
      fixed: 'the little planet was spinning again, with day and night just where they should be',
      trigger: line(
        'The planet stopped!',
        'A call came in on the space radio. Beep, beep! It was {friend}, from a tiny planet far away. “Help! Our planet has stopped spinning! Now it’s daytime forever, and nobody can sleep!”',
      ),
      grow: [
        line(
          'Zoom! To the planet!',
          '{name} and {buddy} jumped into {ride} and zoomed off through the stars. Asteroids tumbled past like giant potatoes.',
        ),
        line(
          'Everyone was so tired.',
          'On the planet, everyone was yawning. The sun just sat there, shining and shining. “We haven’t slept for a week,” yawned {friend}.',
        ),
      ],
      clever: line(
        'A little push! Spin!',
        '{name} saw that a big space rock had got stuck against the planet like a doorstop. “If we move the rock, the planet can spin!”',
      ),
      words: ['planet', 'spin', 'world', 'alien', 'space', 'sun'],
      habitats: ['space'],
      leansOn: ['friend', 'ride'],
    },
    {
      id: 'comet-crash',
      titles: ['The Comet Who Couldn’t Steer', 'Watch Out, Comet!'],
      blurb: 'A young comet zooms out of control, and the whole galaxy is in its path.',
      problem: 'the runaway comet',
      goal: 'help the comet steer',
      fixed: 'the comet was flying smooth and steady, waving its sparkly tail',
      trigger: line(
        'A comet! Coming fast!',
        'WHOOSH! A comet zoomed across the sky, wobbling left and right. On its back, holding on tight, was {friend}. “I can’t steer!”',
      ),
      grow: [
        line(
          'Watch out! Planets!',
          'The comet bounced off a moon (boing!) and spun around a planet (whee!), heading straight for a space station full of sleeping astronauts.',
        ),
        line(
          'Faster and faster!',
          '“Comets are new at flying,” said {buddy}. “It’s scared, so it’s going even faster.” Sparks flew everywhere.',
        ),
      ],
      clever: line(
        'Calm words. It slowed!',
        '{name} flew alongside and spoke calmly to the comet. “Breathe with me. In. Out.” The comet slowed, and slowed, and steadied.',
      ),
      words: ['comet', 'fast', 'crash', 'zoom', 'steer', 'meteor', 'asteroid'],
      habitats: ['space', 'sky'],
      leansOn: ['friend'],
    },
    {
      id: 'moon-melting',
      titles: ['The Melting Moon', 'Save the Moon!'],
      blurb: 'The moon is getting smaller every night. A brave crew sets off to find out why.',
      problem: 'the melting moon',
      goal: 'save the moon',
      fixed: 'the moon was round and full and glowing, as good as new',
      trigger: line(
        'The moon is melting!',
        '{name} looked up. The moon was dripping! Little silver drops were falling into the sea. “It’s melting!” cried {buddy}.',
      ),
      grow: [
        line(
          'Up to the moon!',
          'They built a rocket out of a cardboard box, and to everyone’s surprise, it worked! Up they flew. On the moon, {friend} was trying to catch the drips in a bucket.',
        ),
        line(
          'It is too warm!',
          '“Someone turned the sun’s heater up too high,” said {friend}. “If we don’t fix it, there won’t be any moon left!”',
        ),
      ],
      clever: line(
        'An umbrella! Shade!',
        '{name} opened the biggest umbrella anyone had ever seen and held it over the moon. In the cool shade, the drips froze back into place, one by one.',
      ),
      words: ['moon', 'melt', 'melting', 'silver', 'night'],
      habitats: ['space', 'sky', 'ocean', 'snow'],
      leansOn: ['friend'],
    },
    {
      id: 'rainbow-bridge',
      titles: ['The Rainbow That Broke', 'Mend the Rainbow'],
      blurb:
        'The rainbow bridge between two worlds breaks, and a friend is stuck on the other side.',
      problem: 'the broken rainbow',
      goal: 'mend the rainbow bridge',
      fixed: 'the rainbow bridge was whole again, and shining in every color',
      trigger: line(
        'The rainbow broke!',
        'Crack! The rainbow bridge in the sky snapped in two. On the far side, {friend} waved and called, “Help! I can’t get home!”',
      ),
      grow: [
        line(
          'Colors everywhere!',
          'The colors were spilling everywhere. Red puddles, blue splashes, a yellow stripe on {buddy}’s nose. Without its colors, the bridge was fading away.',
        ),
        line(
          'Catch the colors!',
          '“We need every color back,” said {name}. They grabbed buckets and raced through the sky on {ride}, catching colors as they fell.',
        ),
      ],
      clever: line(
        'Red, orange, yellow...',
        '{name} remembered the rainbow song: red, orange, yellow, green, blue, purple. “We have to put them back in the right order!”',
      ),
      words: ['rainbow', 'colors', 'bridge', 'sky', 'cloud'],
      leansOn: ['friend', 'ride'],
    },
    {
      id: 'space-storm',
      titles: ['The Great Space Storm', 'Through the Storm'],
      blurb: 'A giant space storm is coming, and the crew must guide everyone to safety.',
      problem: 'the giant space storm',
      goal: 'guide everyone safely through the storm',
      fixed: 'the storm had passed, and everyone was safe and cheering',
      trigger: line(
        'A space storm is coming!',
        'The alarm at the Star Station went BEEP BEEP BEEP. A giant swirly space storm was coming, and the little space boats were still out flying!',
      ),
      grow: [
        line(
          'Bring the boats home!',
          '{friend} pointed at the screen. “There are ten little boats out there. We have to bring them home before the storm arrives!”',
        ),
        line(
          'The storm is so big!',
          'The storm was enormous, with purple lightning and swirling dust. The little boats were getting lost in the clouds.',
        ),
      ],
      clever: line(
        'A lighthouse! Shine!',
        '{name} had an idea. “A lighthouse! Boats follow lighthouses!” They pointed the biggest lamp out into space and switched it on.',
      ),
      words: ['storm', 'space', 'station', 'boats', 'lightning', 'danger', 'rescue'],
      habitats: ['space', 'sky', 'ocean'],
      leansOn: ['friend'],
    },
    {
      id: 'dragon-egg',
      titles: ['The Star Egg', 'Something Is Hatching!'],
      blurb: 'A glowing egg falls from the sky, and its family is a whole galaxy away.',
      problem: 'the lost star egg',
      goal: 'take the star egg home before it hatches',
      fixed: 'the egg hatched in its family’s nest, and a tiny new star blinked hello',
      trigger: line(
        'An egg fell from the sky!',
        'Plonk! A glowing egg fell from the sky and landed right in {name}’s lap. It was warm, and it was humming a little song.',
      ),
      grow: [
        line(
          'Crack! It will hatch soon!',
          'Crack! A tiny line appeared on the egg. {friend} came running. “That’s a star egg! It has to be home with its family before it hatches!”',
        ),
        line(
          'Home is far, far away.',
          '{friend} pointed to a twinkling spot at the very edge of the galaxy. “There. That’s where it belongs. It’s very, very far.”',
        ),
      ],
      clever: line(
        'Follow the humming!',
        '{name} noticed the egg hummed louder when they flew the right way, and softer when they went wrong. “It knows the way home!”',
      ),
      words: ['egg', 'hatch', 'baby', 'dragon', 'nest', 'family'],
      leansOn: ['friend'],
    },
    {
      id: 'sun-overslept',
      titles: ['The Sun Who Overslept', 'Wake Up, Sun!'],
      blurb: 'The sun won’t wake up, and morning is waiting. Time for a gentle rescue.',
      problem: 'the sleepy sun',
      goal: 'wake the sun up gently',
      fixed: 'the sun was up, stretching and smiling, and morning spilled across the world',
      trigger: line(
        'The sun did not wake up!',
        'The roosters crowed. The alarm clocks rang. But the sun did not come up! The sky stayed dark, and everyone wondered what was wrong.',
      ),
      grow: [
        line(
          'Fly up to the sun!',
          '{friend} landed with a whoosh. “The sun is snoring!” said {friend}. “If it doesn’t wake up, the flowers won’t open and the day won’t start!”',
        ),
        line(
          'Too loud! Too grumpy!',
          'They flew up on {ride}. The roosters tried crowing louder, but the sun just grumbled, “Five more minutes,” and pulled up a cloud blanket.',
        ),
      ],
      clever: line(
        'Breakfast! The sun woke up!',
        '{name} remembered how mornings are easier with a good breakfast. They floated a big warm plate of {food} right under the sun’s nose. Sniff, sniff... the sun opened one eye.',
      ),
      words: ['sun', 'morning', 'wake', 'sleep', 'overslept', 'day'],
      leansOn: ['friend', 'ride', 'food'],
    },
  ],
  middles: [
    line(
      '{pal} joined the crew!',
      'At the space station, {pal} was waiting in a shiny helmet. “I’ve got the map!” said {pal}. The crew was complete.',
    ),
    line(
      'Past the planets!',
      'They flew past planets of every color: a striped one, a spotty one, and one that looked just like a giant marble.',
    ),
    line(
      'A meteor shower! Whee!',
      'A meteor shower sparkled all around them, like flying through fireworks. {buddy} pressed a nose against the window. “Wow!”',
    ),
    line(
      '{pal} knew a shortcut.',
      '“I know a shortcut,” said {pal}, “through the Nebula of Nonsense.” Inside, the clouds were shaped like ducks and spoons. It was very confusing, and very fast.',
    ),
  ],
  tries: [
    line(
      'It did not work!',
      'They tried their first plan, but a gust of stardust blew it all away. “Back to the drawing board,” said {buddy}.',
    ),
    line(
      'The engine sputtered.',
      'Sputter, sputter, clunk. The engine coughed. {name} gave it a pat, and it puffed back to life, just barely.',
    ),
    line(
      'Not strong enough!',
      'They pushed with all their might, but space is very big, and they were very small. It wasn’t enough. Yet.',
    ),
  ],
  climaxes: [
    line(
      'The whole sky shook!',
      'Then the whole sky shook. Stars wobbled. Planets trembled. If they didn’t {goal} right now, the whole galaxy would be in trouble!',
    ),
    line(
      'Now or never!',
      'It was now or never. The galaxy was waiting. {name} stood at the front of the ship, brave and steady. “Let’s do this,” said {name}.',
    ),
    line(
      'Everyone held on tight!',
      'A great wind of stardust roared past. Everyone held on tight. Only one chance left to {goal}!',
    ),
  ],
  aftermaths: [
    line(
      'The galaxy cheered!',
      'All across the galaxy, planets cheered and stars did happy twirls. {friend} gave {name} a shiny star badge.',
    ),
    line(
      'A space party!',
      'There was a space party with floating {food} and music played on {instrument}. Everyone danced, upside down and right way up.',
    ),
    line(
      'Heroes of the stars!',
      '“You saved the day,” said {friend}. {name} blushed. “We all did.” And the stars spelled out a thank-you in the sky.',
    ),
  ],
  endings: [
    {
      line: line(
        'Home again. The end.',
        'The little ship landed softly back home. {name} looked up at the sky, knowing exactly which star was a friend. The end.',
      ),
    },
    {
      line: line(
        'Ready for the next one!',
        '“Same time next week?” called {friend} as the ship zoomed home. {name} laughed. Space was big, and full of adventures. The end.',
      ),
      tones: ['exciting', 'happy'],
    },
    {
      line: line(
        'The stars said goodnight.',
        'That night, the stars twinkled a little brighter over {name}’s window, as if to say, “Thank you, and goodnight.” The end.',
      ),
      tones: ['dreamy', 'curious'],
    },
  ],
};
