import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Roll it slow, {name}.',
  'Skipsy hops. “Hide me!”',
  '“Your Altitude!” Grr.',
  '“Please, Mr. Eagle.” “NO!”',
  'Swoop! Skipsy is stuck!',
  'Climb, climb. Three eggs.',
  'Roll, roll, roll. Safe!',
  'SQUAWK! Empty nest!',
  'Higher nest. Roll again!',
  'To the clouds!',
  'Queen Cumula. Soft lap.',
  'Buzz! Dobbin flies!',
  'Plop! Mud! Roll, roll!',
  '“Listen to small ones.”',
  '“Sorry, Skipsy. Sorry, Dobbin.”',
  'Crack! Hello, eaglets!',
  '“Dad!” Roll it slow.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dobbin is a tiny beetle. He rolls a ball of mud. “Roll it slow, let it go,” he sings. {name} watches him.',
  'Here comes Skipsy. She’s a hare, and she’s scared. “Please hide me!” she says. “The eagle is coming!”',
  'Down comes Aldous the eagle. He’s very big and very grumpy. “You didn’t bow to me, Skipsy!” he says.',
  '“Please leave Skipsy alone,” says Dobbin. But Aldous just laughs. “I don’t listen to little bugs!”',
  'Swoop! Aldous picks up Skipsy. He puts her on top of Lonely Peak. It’s a tall, tall mountain. Now she can’t get down!',
  'Dobbin wants Aldous to listen. So he climbs up to the eagle’s nest. There are three eggs in it!',
  'Dobbin rolls the eggs out, very slowly. They roll into soft moss down below. They’re safe and warm.',
  '“Where are my eggs?” shouts Aldous. “They’re safe,” says Dobbin. “But Skipsy is still stuck. Please help her.” “NO!” says Aldous.',
  'Aldous makes a new nest, way up high. It takes Dobbin two days to climb it! Roll, roll, roll. The eggs are in the moss again!',
  'So Aldous flies his eggs up to the Queen of the Clouds. “No bug can get up here!” he says.',
  'The Queen holds the eggs in her soft lap. She’s very careful with them.',
  'But beetles have wings! Dobbin flies up, up, up to the clouds. He takes his ball of mud with him.',
  'Plop! The mud lands on the Queen. “Oh!” she says, and she stands up. The eggs roll off and float down on a cloud. They’re safe in the moss!',
  '“Why did you do that?” asks the Queen. Dobbin tells her about Skipsy. “Aldous, you have to listen to everyone,” she says. “Even if they’re small.”',
  'Aldous feels bad. He flies to the mountain and brings Skipsy down. “I’m sorry, Skipsy,” he says. “I’m sorry, Dobbin.”',
  'Crack, crack, crack! {name} hears it first. The eggs open! Three baby eagles are in the moss.',
  'Now the baby eagles roll mud balls too! They call Dobbin “Uncle,” and they call Aldous “Dad.” Roll it slow!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Dobbin Rollwell, a tiny beetle in Bluebell Hollow. He rolls a mud ball called Clodbert. “Roll it slow, let it go,” he sings.',
  'Skipsy Bounceaway the hare bounds up, counting her hops and losing count. “Hide me! Aldous is coming!”',
  'Down lands Aldous Cragmantle, the grumpiest eagle around. “Call me Your Altitude!” he says. Nobody ever does. It makes him grumpier.',
  '“Please leave Skipsy be, Mr. Eagle,” says Dobbin, calm as a pond. “It’s YOUR ALTITUDE! And I don’t listen to bugs!”',
  'Swoop! Aldous scoops up Skipsy and plonks her on top of Lonely Peak. “Stay up there and learn some manners!”',
  '“Roll it slow, let it go,” sings Dobbin. But this time he does not let it go. He climbs to the eagle’s nest. Three speckled eggs!',
  'Dobbin rolls them out, one, two, three, slow and gentle, down a mossy slope, into a soft bed of moss. Safe and snug.',
  'SQUAWK! “My eggs!” “They’re safe and snug,” says Dobbin. “But Skipsy is still stuck.” “I don’t take orders from bugs!”',
  'Aldous builds a higher nest. It takes Dobbin two whole days to climb it. Roll, roll, roll. The eggs are snug in the moss again.',
  'So Aldous flies his eggs up to Queen Cumula of the Clouds, who keeps the weather. “No bug can reach them here.”',
  'Queen Cumula holds the three eggs in her soft cloud lap, as gently as a whisper.',
  'But here is a true thing: beetles can fly! Dobbin opens his shell, unfolds his wings, and buzzes up with Clodbert.',
  'Plop! Clodbert lands in the Queen’s lap. “Oh! Mud!” She stands up. The eggs roll off, onto a rain cloud, and drift down into the moss.',
  'Dobbin tells the Queen all about Skipsy. Queen Cumula frowns at Aldous. “Nobody is too small to be listened to,” she says.',
  'Aldous goes pink under his feathers. He flies to Lonely Peak and carries Skipsy down. “Sorry, Skipsy. Sorry… Dobbin.”',
  '{name} hears it first. Crack, crack, crack! Three fluffy eaglets hatch in the moss. The first thing they see is Dobbin.',
  'Now the eaglets roll tiny mud balls. They call Dobbin “Uncle.” They call Aldous “Dad.” And Aldous likes that much better. Roll it slow!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Dobbin Rollwell, a tiny green beetle in Bluebell Hollow. He rolls a mud ball called Clodbert. He names every mud ball. He is never in a hurry. “Roll it slow, let it go,” he sings.',
  'Skipsy Bounceaway the hare comes bounding up, counting her hops out loud and losing count. “Forty-two, forty-eight… hide me, Dobbin! Aldous is coming!”',
  'Down lands Aldous Cragmantle, the grumpiest eagle in the sky, chest puffed out. “Call me Your Altitude!” he says. Nobody ever does. That is why he is so grumpy.',
  '“Please leave Skipsy be, Mr. Eagle,” says Dobbin, calm as a pond. Aldous glares. “It’s YOUR ALTITUDE! And I don’t listen to bugs. Bugs are far too small.”',
  'Swoop! Aldous scoops Skipsy up and plonks her on top of Lonely Peak, the tallest, pointiest rock in the hollow. “Stay up there,” he says, “and learn some manners!”',
  '“Roll it slow, let it go,” sings Dobbin. But this time, he does not let it go. He climbs, slow and steady, up to the eagle’s nest. Inside are three speckled eggs.',
  'Dobbin rolls them out, one, two, three, slow and gentle, the way he rolls Clodbert, down a mossy slope and into a soft bed of moss. Safe and snug.',
  'SQUAWK! “My eggs!” cries Aldous. “They’re safe and snug in the moss,” says Dobbin. “But Skipsy is still stuck.” “I don’t take orders from bugs!” Aldous snaps.',
  'Aldous builds a higher nest. It takes Dobbin two whole days to climb it, humming all the way. Roll, roll, roll. The eggs are snug in the moss again. “Skipsy is still stuck.”',
  'So Aldous flies his eggs right up to the sky, to Queen Cumula of the Clouds, who keeps the weather. “Please mind these,” he says. “No bug can reach them up here.”',
  'Queen Cumula is big and soft and grey, like a pillow full of rain. She holds the three eggs in her cloud lap, as gently as a whisper.',
  'But here is a true thing about beetles: they can fly! Dobbin opens his shiny shell, unfolds two thin wings, and buzzes up, up, up, holding Clodbert tight.',
  'Plop! Clodbert lands right in the Queen’s lap. “Oh! Mud!” She jumps up to shake it off. The eggs roll out, onto a rain cloud, and drift gently down into the moss.',
  'Dobbin calmly tells the Queen all about Skipsy on Lonely Peak. Queen Cumula frowns a stormy frown at Aldous. “Nobody,” she rumbles, “is too small to be listened to.”',
  'Aldous goes pink under all his feathers. He flies to Lonely Peak and carries Skipsy carefully down. “Sorry, Skipsy,” he mumbles. “And sorry… Dobbin.” Skipsy hops a hundred happy hops.',
  '{name} hears it first. Crack, crack, crack! Three fluffy eaglets hatch in the moss bed. The very first thing they see is a tiny beetle and a mud ball.',
  'Now the eaglets roll tiny mud balls everywhere. They call Dobbin “Uncle.” They call Aldous “Dad,” not Your Altitude, and he likes it much better. Roll it slow, let it go!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Dobbin Rollwell, a tiny green beetle who lives in Bluebell Hollow. He rolls a mud ball called Clodbert. He names every single mud ball. He is never, ever in a hurry. “Roll it slow, let it go,” he sings.',
  'Skipsy Bounceaway the hare comes bounding up the hollow, counting her hops out loud and losing count, as usual. “Forty-two, forty-eight, ninety… hide me, Dobbin! Aldous is coming!”',
  'Down lands Aldous Cragmantle, the grumpiest eagle in the whole sky, with his chest puffed out. “Call me Your Altitude!” he says. Nobody ever does. That is exactly why he is so grumpy.',
  '“Please leave Skipsy be, Mr. Eagle,” says Dobbin, calm as a pond on a still day. Aldous glares down his hooked beak. “It’s YOUR ALTITUDE! And I don’t listen to bugs. Bugs are far too small.”',
  'Swoop! Aldous scoops Skipsy up and plonks her on top of Lonely Peak, the tallest, pointiest rock in the whole hollow. “Stay up there,” he calls, “and learn some manners for once!”',
  '“Roll it slow, let it go,” sings Dobbin. But this time, he does not let it go. Not this time. He climbs, slow and steady, all the way up to the eagle’s nest. Inside are three speckled eggs.',
  'Dobbin rolls them out, one, two, three, slow and gentle, exactly the way he rolls Clodbert, down a long mossy slope and into a soft, deep bed of moss. Safe and snug. Not even a wobble.',
  'SQUAWK! “My eggs!” cries Aldous. “They’re safe and snug in the moss,” says Dobbin calmly. “But Skipsy is still stuck up on Lonely Peak.” “I don’t take orders from bugs!” Aldous snaps.',
  'Aldous builds a higher nest. It takes Dobbin two whole days to climb it, humming all the way. Roll, roll, roll. The eggs are snug in the moss again. “Skipsy,” says Dobbin, “is still stuck.”',
  'So Aldous flies his eggs right up into the sky, to Queen Cumula of the Clouds, who keeps the weather. “Please mind these, Your Cloudiness,” he says. “No bug can possibly reach them up here.”',
  'Queen Cumula is big and soft and grey, like an enormous pillow full of rain. She holds the three eggs in her cloud lap, as gently as a whisper, and hums a thundery little hum.',
  'But here is a true thing about beetles: they can fly! Dobbin opens his shiny shell, unfolds two thin, crinkly wings tucked underneath, and buzzes up, up, up, holding Clodbert tight.',
  'Plop! Clodbert lands right in the middle of the Queen’s lap. “Oh! Mud!” She jumps up to shake it off. The eggs roll out, onto a fluffy rain cloud, and drift gently all the way down into the moss.',
  'Dobbin calmly tells the Queen all about Skipsy, stuck on Lonely Peak. Queen Cumula frowns a dark, stormy frown at Aldous. “Nobody,” she rumbles, “is ever too small to be listened to.”',
  'Aldous goes pink under all his feathers. He flies to Lonely Peak and carries Skipsy carefully down. “Sorry, Skipsy,” he mumbles. “And sorry… Dobbin.” Skipsy hops a hundred happy hops, and counts them all wrong.',
  '{name} hears it first. Crack, crack, crack! Three fluffy eaglets hatch in the moss bed. And the very first thing they see in the whole world is a tiny beetle and his mud ball.',
  'Now the eaglets roll tiny mud balls all over the hollow. They call Dobbin “Uncle.” They call Aldous “Dad,” not Your Altitude, and he finds he likes that much, much better. Roll it slow, let it go!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Dobbin Rollwell, a tiny green beetle who lives in Bluebell Hollow, under a sky where a ringed planet floats by in the daytime. He rolls a mud ball called Clodbert. He names every single one. He is never, ever in a hurry. “Roll it slow, let it go,” he sings.',
  'Skipsy Bounceaway the hare comes bounding up the hollow, counting her hops out loud and losing count, as she always does. “Forty-two, forty-eight, ninety-something… hide me, Dobbin! Aldous is coming!”',
  'Down lands Aldous Cragmantle, the grumpiest eagle in the whole sky, with his chest puffed out like a cushion. “Call me Your Altitude!” he says. Nobody ever does. That is exactly why he is so very grumpy.',
  '“Please leave Skipsy be, Mr. Eagle,” says Dobbin, calm as a pond on a still day. Aldous glares down his hooked yellow beak. “It’s YOUR ALTITUDE! And I don’t listen to bugs. Bugs are far, far too small to matter.”',
  'Swoop! Aldous scoops Skipsy up and plonks her on top of Lonely Peak, the tallest, pointiest rock in the whole hollow, where only clouds and eagles go. “Stay up there,” he calls, “and learn some manners for once!”',
  '“Roll it slow, let it go,” sings Dobbin. But this time, he does not let it go. Not this time. He climbs, slow and steady, one tiny foot after another, all the way up to the eagle’s nest. Inside are three speckled eggs.',
  'Dobbin rolls them out, one, two, three, slow and gentle, exactly the way he rolls Clodbert, down a long mossy slope and into a soft, deep bed of moss he has fluffed up specially. Safe and snug. Not even a wobble.',
  'SQUAWK! “My eggs!” cries Aldous, flapping in circles. “They’re safe and snug in the moss,” says Dobbin calmly. “But Skipsy is still stuck up on Lonely Peak.” “I do NOT take orders from bugs!” Aldous snaps.',
  'Aldous builds a higher nest, right at the top of a crag. It takes Dobbin two whole days to climb it, humming all the way. Roll, roll, roll. The eggs are snug in the moss again. “Skipsy,” says Dobbin, “is still stuck.”',
  'So Aldous flies his eggs right up into the sky, to Queen Cumula of the Clouds, who keeps the weather. “Please mind these, Your Cloudiness,” he says, bowing. “No bug can possibly reach them up here.”',
  'Queen Cumula is big and soft and grey, like an enormous pillow full of rain, with a crown of tiny lightning sparks. She holds the three eggs in her cloud lap, as gently as a whisper, and hums a thundery little hum.',
  'But here is a true thing about beetles: they can fly! Dobbin opens his shiny shell like two little doors, unfolds two thin, crinkly wings tucked underneath, and buzzes up, up, up, holding Clodbert tight.',
  'Plop! Clodbert lands right in the middle of the Queen’s lap. “Oh! Mud!” She jumps up to shake it off. The eggs roll out, bounce onto a fluffy rain cloud, and drift gently all the way down into the moss.',
  'Dobbin calmly tells the Queen all about Skipsy, stuck on Lonely Peak for days with no snacks. Queen Cumula frowns a dark, stormy frown at Aldous. “Nobody,” she rumbles, “is ever too small to be listened to.”',
  'Aldous goes pink under all his feathers, right down to his claws. He flies to Lonely Peak and carries Skipsy carefully down. “Sorry, Skipsy,” he mumbles. “And sorry… Dobbin.” Skipsy hops a hundred happy hops, and counts them all wrong.',
  '{name} hears it before anyone else. Crack, crack, crack! Three fluffy eaglets hatch in the moss bed. And the very first thing they see in the whole wide world is a tiny green beetle and his mud ball.',
  'Now the eaglets roll tiny mud balls all over the hollow, and name every one. They call Dobbin “Uncle.” They call Aldous “Dad,” not Your Altitude, and he finds he likes that much, much better. Roll it slow, let it go!',
];

export default {
  id: 'dobbin-rollwell-rolls-it-slow',
  title: 'Dobbin Rollwell Rolls It Slow (Your Altitude)',
  mood: 'daytime',
  genre: 'fablesKindness',
  voice: 'cool-and-calm',
  touches: ['small-outsmarts-big', 'grumpy-heart', 'ask-why'],
  source: { tale: 'The Eagle and the Beetle', origin: "Aesop's Fables (Townsend no. 304)" },
  blurb:
    'A very laid-back beetle asks a very grumpy eagle (sorry, Your Altitude) to please leave his hare friend alone. The eagle won’t listen to bugs, so the beetle calmly rolls his eggs somewhere safe. Again. And again. {name} hears the happy ending first.',
  lesson:
    'Never ignore someone because they’re small: everybody deserves to be listened to, and the smallest friend can make the biggest difference.',
  artStyle:
    'Cheerful cut-paper collage with painted tissue and stamped textures, in fresh greens, bluebell blues, buttercup yellow and stormy lilac, with a pale ringed planet always floating in the daytime sky: Bluebell Hollow is a soft green dip full of bluebells and moss, overlooked by Lonely Peak, a tall pointy grey rock like a stone needle, and a craggy cliff with a big stick nest. Dobbin Rollwell is a tiny round beetle with a shiny emerald shell, droopy relaxed eyes and a little contented smile, always pushing a brown mud ball with his back legs; each mud ball has a tiny name label (Clodbert is the main one). Skipsy Bounceaway is a lanky sandy hare with very long ears and a counting-board of chalk tally marks she carries, all of them wrong. Aldous Cragmantle is a big brown eagle with a white head, a puffed-out chest, a hooked yellow beak and one feather sticking up in a permanent huff. Queen Cumula of the Clouds is an enormous soft grey cloud with a kind face and a crown of tiny lightning sparks. The three eagle eggs are cream with brown speckles; the eaglets are fluffy white puffballs. The child watches from the bluebells.',
  scenes: [
    'Bluebell Hollow under a ringed planet: tiny Dobbin pushing his mud ball Clodbert, with a little name label, singing.',
    'Skipsy the hare bounding in, chalk tally marks all wrong, ears flying, looking over her shoulder.',
    'Aldous landing in a huff, chest puffed, one feather sticking up, pointing at himself.',
    'Tiny Dobbin standing in front of Skipsy, calm; Aldous glaring down his beak.',
    'Aldous swooping off with Skipsy and plonking her on the pointy top of Lonely Peak.',
    'Dobbin climbing the cliff slowly, one tiny foot at a time, to a big stick nest with three speckled eggs.',
    'Dobbin rolling the eggs one by one down a mossy slope into a soft moss bed.',
    'Aldous flapping in circles over an empty nest; Dobbin calmly pointing to the eggs safe in the moss.',
    'An even taller crag with a higher nest; Dobbin at the top, humming; eggs back in the moss.',
    'Aldous flying the three eggs up to a huge soft grey cloud with a kind face.',
    'Queen Cumula cradling three eggs in her cloud lap, a crown of tiny lightning sparks.',
    'Dobbin’s shell opening like two little doors, crinkly wings out, buzzing upward holding Clodbert.',
    'Clodbert plopping into the cloud lap; the Queen jumping up; eggs drifting down on a little rain cloud into the moss.',
    'Queen Cumula frowning a stormy frown at a shrinking Aldous; Dobbin talking calmly.',
    'Aldous, pink-faced, carrying Skipsy down from Lonely Peak; Skipsy hopping happily.',
    'The child crouching by the moss bed as three eggs crack and three fluffy eaglets look straight at Dobbin.',
    'Three eaglets rolling tiny named mud balls; Aldous with them, smiling, his huffy feather finally lying flat.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Skipsy is stuck on Lonely Peak! What should {name} send up to her on a balloon?',
      options: [
        {
          icon: '🥕',
          label: 'A carrot',
          line: '{name} ties a carrot to a balloon. Up it floats to Skipsy.',
        },
        {
          icon: '🍪',
          label: 'A biscuit',
          line: '{name} ties a biscuit to a balloon. Up it floats to Skipsy.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Dobbin is flying up to the clouds! What should {name} shout?',
      options: [
        {
          icon: '📣',
          label: 'Go, Dobbin, go!',
          line: '“Go, Dobbin, go!” shouts {name}.',
        },
        {
          icon: '🎵',
          label: 'Sing his song',
          line: '“Roll it slow, let it go!” sings {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
