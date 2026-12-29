import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Rexford! Fifty teeth!',
  'Snip! Mash! Stuck pinecone!',
  'Never brushed. Too chatty!',
  '{name} has a brush!',
  'Brush-a-saurus! Tops!',
  'Bottoms! Scrub, scrub!',
  'Tiny germs! Shoo, shoo!',
  'Fronts! Round and round!',
  'Pink gums. Soft, soft.',
  'Backs! Ah… ah… CHOO!',
  'Tongue out! Bleh!',
  '“Done yet?” Not yet!',
  'Sing! Rexford hums!',
  'Spit! SPLOOSH!',
  'Pull! POP! Bye, pinecone!',
  'Shiny smile! Ding!',
  'Wiggle, wiggle! Baby tooth!',
  'Your turn! Tops!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Rexford. He’s a big green dinosaur. He has fifty teeth! But they’re yellow and yucky.',
  'Teeth are for eating! Rexford bites a leaf with his front teeth. Snip! He mashes it with his back teeth. Mash, mash! But look, there’s a pinecone stuck in his teeth!',
  'Rexford loves to talk. He talks all day! “I never brush my teeth,” he says. “I’m too busy talking!”',
  '{name} brings him a toothbrush. It’s as big as a broom! And {name} brings a lot of toothpaste.',
  'Say it with {name}! “Brush, brush, brush-a-saurus!” First they brush the tops of his teeth. Scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now they brush the bottoms. Scrub, scrub! All the sticky stuff comes off.',
  'That sticky stuff is full of germs. Germs are living things too small to see. They love sugar! If they stay, they can make a hole in a tooth. “A hole? Oh no!” says Rexford. Scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now they brush the fronts. Go in little circles. Round and round!',
  '“Brush, brush, brush-a-saurus!” See the pink part around the teeth? Those are his gums. They hold his teeth. {name} brushes them very softly.',
  'Now they brush way in the back. That tickles! Ah… ah… CHOO! Rexford sneezes, and toothpaste foam goes everywhere!',
  'Germs hide on your tongue too! They can make your breath smell bad. “Stick it out!” says {name}. Bleh! Brush, brush! Now Rexford’s breath smells good.',
  '“Can I stop now?” asks Rexford. More foam flies out! “Not yet,” says {name}. “You have to brush for two minutes.”',
  'That’s a long time for Rexford! So {name} has an idea. “I’ll sing the song two times. You brush until I’m done!”',
  'They did it! Now it’s time to spit. SPLOOSH! All the foam comes out, like a big fountain!',
  'But the pinecone is still stuck! A brush can’t fit between two teeth. So {name} uses a long string, back and forth. POP! Out comes the pinecone!',
  'Rexford smiles. Ding! Now all fifty teeth are clean and white and shiny!',
  'What about your teeth, {name}? First you have baby teeth. Then they fall out, and big teeth grow in. Those have to last a very long time. So brush them well!',
  'Rexford is so happy that he wants to brush everything! He brushes the rocks. He brushes the trees! Now it’s your turn to brush!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Way down in the valley of giant ferns lives Rexford, a big green dinosaur with fifty teeth. Fifty! But they’re fuzzy and yellow.',
  'Teeth have different jobs. Rexford’s front teeth bite. Snip! His back teeth mash. Mash, mash! Your teeth work the same way. But yours don’t have a pinecone stuck in them.',
  'Rexford talks and talks and talks. “I’ve never brushed, not once,” he says. “My mouth is always busy chatting! Did I tell you about my pinecone?”',
  'So {name} brings one: a toothbrush as big as a broom, and a tube of toothpaste as long as a canoe.',
  'Ready? Everybody shout: “Brush, brush, brush-a-saurus!” First, the tops, where food likes to hide. Scrub, scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now the bottoms. Why brush? Sticky stuff called plaque grows on teeth, and brushing sweeps it away.',
  'That sticky stuff is full of germs, tiny living things too small to see. They love sugar. When they eat it, they can make a little hole in a tooth. That’s a cavity! “Not in MY tooth!” says Rexford.',
  '“Brush, brush, brush-a-saurus!” Now the fronts, in tiny circles. Round and round, round and round, like little wheels.',
  '“Brush, brush, brush-a-saurus!” Now the gums, the soft pink part that hugs your teeth. Brush them gently, as if you’re petting a kitten.',
  'Now the backs, way, way in. That tickles! Rexford’s nose twitches. Ah… ah… CHOO! Foam lands on every fern in the valley.',
  'Don’t forget the tongue! Germs hide there too, and they can make your breath smell. “Stick it out!” says {name}. “Like thith?” says Rexford. Just like that!',
  '“Is that enough? Can I talk now?” asks Rexford, and foam flies out with every word. Not yet! Dentists say brush for two whole minutes, two times a day.',
  'But Rexford can’t stop chatting for two whole minutes! Then {name} has an idea. “Our song takes one minute. I’ll sing it twice, and you hum along!”',
  'They sing it twice, all the way through. Then, spit out the foam! SPLOOSH! A big minty fountain sprays up over the ferns.',
  'But one thing is still stuck: the pinecone! A brush can’t reach between teeth. For that you need floss, a kind of string. {name} slides a long vine back and forth. POP! Out it comes!',
  'Rexford smiles. Ding! Fifty shiny teeth. And here’s a true fact: lots of dinosaurs grew new teeth when old ones fell out.',
  'Do kids grow new teeth too? Yes, but only one time! You have twenty baby teeth. They wiggle and fall out, and bigger teeth grow in. Those ones have to last, so take good care of them.',
  'Rexford is so proud that he brushes everything: the rocks, the logs, even the tops of the trees. Now it’s your turn. Tops!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Way down in the valley of giant ferns, by the old smoky volcano, lives Rexford, a big green dinosaur with fifty teeth. Fifty! But they’re fuzzy and yellow, with bits of leaf stuck in them.',
  'Teeth have different jobs, you know. Rexford’s front teeth bite. Snip! His back teeth mash. Mash, mash! Yours work just the same way. But yours probably don’t have a pinecone stuck in them.',
  'Rexford talks and talks and talks, about clouds, about rocks, about his pinecone. “I’ve never brushed, not once,” he says. “My mouth is always busy chatting! When would I brush?”',
  'So {name} brings one: a toothbrush as big as a broom, with bristles like a hedge, and a tube of toothpaste as long as a canoe. Squeeeeze!',
  'Ready? Everybody shout: “Brush, brush, brush-a-saurus!” First, the tops of the teeth, the bumpy chewing parts, where food likes to hide. Scrub, scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now the bottoms. Why do we brush? Sticky stuff called plaque grows on our teeth every day, and brushing sweeps it away.',
  'Plaque is full of germs, tiny living things too small to see. When you eat something sweet, the germs have a party. They make a sour stuff called acid, and it can wear a little hole in a tooth. That’s a cavity. “Not in MY teeth!” says Rexford.',
  '“Brush, brush, brush-a-saurus!” Now the fronts, in tiny circles. Round and round, like little wheels. True fact: the outside of your teeth is the hardest thing in your whole body!',
  '“Brush, brush, brush-a-saurus!” Now the gums, the soft pink part that hugs your teeth and helps to hold them in. Don’t scrub! Brush gently, as if you’re petting a kitten.',
  'Now the backs, way, way in, where it’s dark. That tickles! Rexford’s nose twitches. Ah… ah… ah… CHOO! Foam lands on every fern in the valley.',
  'Don’t forget the tongue! It’s bumpy, so germs can hide there, and they can make your breath smell. “Stick it out!” says {name}. “Like thith?” says Rexford. “Can I thtill talk?” Yes, he can.',
  '“Is that enough? Can I talk now? I have so much to say!” asks Rexford, and minty foam flies out with every word. Not yet! Dentists say to brush for two whole minutes, two times every day.',
  'But two minutes without chatting feels so, so long to Rexford. Then {name} has an idea. “Our brushing song takes one minute. I’ll sing it twice, and you can hum along. Humming is almost talking!”',
  'They sing it twice, all the way through, tops, bottoms, fronts and backs. Then, spit out the foam! SPLOOSH! A big minty fountain sprays up over the ferns.',
  'But one thing is still stuck: the pinecone! A brush can’t reach the thin gaps between teeth. That’s a job for floss, which is a special string. {name} uses a long, clean vine and slides it back and forth. POP! Out flies the pinecone!',
  'Rexford smiles. Ding! Fifty shiny teeth, clean as snow. And here’s a true fact: lots of dinosaurs grew brand-new teeth whenever old ones wore out or fell out.',
  '“Do you grow new teeth too?” Rexford asks {name}. Yes, but only one time! Kids have twenty baby teeth. One by one, they wiggle and fall out, and grown-up teeth come in. Those ones have to last your whole life. “Then we’d better keep singing,” says Rexford.',
  'Rexford is so proud that he brushes everything: the rocks, the logs, a surprised turtle, even the tops of the trees. Now it’s your turn. Ready? Tops!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Way down in the valley of giant ferns, by the old smoky volcano, lives Rexford, a big green dinosaur with fifty teeth. Fifty! But they’re fuzzy and yellow, with bits of leaf and one whole pinecone stuck in them.',
  'Teeth have different jobs, you know. Rexford’s front teeth bite. Snip! His back teeth mash. Mash, mash! Feel your own teeth with your tongue: thin ones in front, bumpy ones in back. Yours work just the same way. But yours probably don’t have a pinecone stuck in them.',
  'Rexford talks and talks and talks, about clouds, about rocks, and mostly about his pinecone. “I’ve never brushed, not once,” he says. “My mouth is always busy chatting! When would I even brush?”',
  'So {name} brings one: a toothbrush as big as a broom, with bristles like a hedge, and a tube of toothpaste as long as a canoe. Squeeeeze! Out comes a blob the size of a beach ball.',
  'Ready? Everybody shout: “Brush, brush, brush-a-saurus!” First, the tops of the teeth, the bumpy chewing parts, where crumbs and bits of food like to hide. Scrub, scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now the bottoms. Why do we brush? Because a sticky, invisible stuff called plaque grows on our teeth every single day, and brushing sweeps it away.',
  'Plaque is full of germs, tiny living things too small to see. When you eat something sweet, the germs have a party. They make a sour stuff called acid, and it can wear a little hole in a tooth. That’s a cavity. Every time you brush, the party’s over. “Not in MY teeth!” says Rexford.',
  '“Brush, brush, brush-a-saurus!” Now the fronts, in tiny circles. Round and round, like little wheels. True fact: the shiny outside of your teeth is the hardest thing in your whole body!',
  '“Brush, brush, brush-a-saurus!” Now the gums, the soft pink part that hugs your teeth and helps to hold them in. Don’t scrub! Brush gently, as if you’re petting a kitten. Healthy gums keep teeth strong.',
  'Now the backs, way, way in, where it’s dark and nobody looks. That tickles! Rexford’s nose twitches. Ah… ah… ah… CHOO! Minty foam lands on every fern in the valley.',
  'Don’t forget the tongue! It’s bumpy, so germs can hide there, and they can make your breath smell. “Stick it out!” says {name}. “Like thith?” says Rexford. “Can I thtill talk?” Yes, he can. Of course he can.',
  '“Is that enough? Can I talk now? I have so much to tell you!” asks Rexford, and minty foam flies out with every single word. Not yet! Dentists say to brush for two whole minutes, two times every day: morning and night.',
  'But two whole minutes without chatting feels so, so long to Rexford. Then {name} has an idea. “Our brushing song takes exactly one minute. I’ll sing it twice, and you can hum along. Humming is almost like talking!”',
  'They sing it twice, all the way through: tops, bottoms, fronts and backs. Then, spit out the foam! SPLOOSH! A big minty fountain sprays up high over the ferns.',
  'But one thing is still stuck: the pinecone! A brush can’t reach the thin gaps between teeth. That’s a job for floss, which is a special string. {name} uses a long, clean vine and slides it back and forth. POP! Out flies the pinecone! “My pinecone!” says Rexford. “I’ll keep it on a shelf.”',
  'Rexford smiles. Ding! Fifty shiny teeth, clean as fresh snow. And here’s a true fact: lots of dinosaurs kept growing brand-new teeth whenever their old ones wore out or fell out.',
  '“Do you grow new teeth too?” Rexford asks {name}. Yes, but only one time! Kids have twenty baby teeth. One by one, they wiggle and fall out, and grown-up teeth come in. Those ones have to last your whole life, so take very good care of them. “Then we’d better keep singing,” says Rexford.',
  'Rexford is so proud that he brushes everything in sight: the rocks, the logs, one very surprised turtle, even the tops of the tallest trees. Now it’s your turn, {name}. Ready? Tops!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Way down in the valley of giant ferns, by the old smoky volcano, lives Rexford, a big green dinosaur with fifty teeth. Fifty! But they’re fuzzy and yellow, with bits of leaf, a twig and one whole pinecone stuck in them.',
  'Teeth have different jobs, you know. Rexford’s front teeth bite. Snip! His back teeth mash. Mash, mash! Feel your own teeth with your tongue: thin ones in front, bumpy ones in back. Yours work just the same way, cutting first and grinding after. But yours probably don’t have a pinecone stuck in them.',
  'Rexford talks and talks and talks, about clouds, about rocks, and mostly about the pinecone that has been stuck in his teeth since Tuesday. “I’ve never brushed, not once,” he says. “My mouth is always far too busy chatting! When would I even brush?”',
  'So {name} brings one: a toothbrush as big as a broom, with bristles like a garden hedge, and a tube of toothpaste as long as a canoe. Squeeeeze! Out comes a minty blob the size of a beach ball.',
  'Ready? Everybody shout it with me: “Brush, brush, brush-a-saurus!” First, the tops of the teeth, the bumpy chewing parts, where crumbs and sneaky bits of food like to hide. Scrub, scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now the bottoms. Why do we brush at all? Because a sticky, invisible stuff called plaque grows on our teeth every single day, and brushing sweeps it away before it can cause trouble.',
  'Plaque is full of germs, tiny living things too small to see. When you eat something sweet, the germs have a party. They make a sour stuff called acid, and it can wear a little hole in a tooth. That’s a cavity. Every time you brush, the party’s over. “Not in MY teeth!” says Rexford, and for almost three seconds he forgets to say anything else.',
  '“Brush, brush, brush-a-saurus!” Now the fronts, in tiny circles. Round and round, like little wheels on a toy train. True fact: the shiny outside layer of your teeth, called enamel, is the hardest thing in your whole body!',
  '“Brush, brush, brush-a-saurus!” Now the gums, the soft pink part that hugs your teeth and helps to hold them in. Don’t scrub! Brush gently, as if you’re petting a kitten. Healthy gums keep teeth strong. Under them, every tooth has a long root, like a tree.',
  'Now the backs, way, way in, where it’s dark and nobody ever looks. That tickles! Rexford’s nose starts to twitch. Ah… ah… ah… CHOO! Minty foam lands on every single fern in the valley, like snow.',
  'Don’t forget the tongue! It’s bumpy, so germs can hide there, and they can make your breath smell. “Stick it out!” says {name}. “Like thith?” says Rexford. “Can I thtill talk?” Yes, he can. Of course he can. Nothing on earth could stop him.',
  '“Is that enough? Can I talk now? I have so much to tell you, mostly about the pinecone!” asks Rexford, and minty foam flies out with every single word. Not yet! Dentists say to brush for two whole minutes, two times every day: morning and night.',
  'But two whole minutes without chatting feels so, so, so long to Rexford. Then {name} has an idea, a simple one. “Our brushing song takes exactly one minute to sing. I’ll sing it twice, and you can hum along. Humming is almost like talking!”',
  'They sing it twice, all the way through, loud and proud: tops, bottoms, fronts and backs. Then, spit out the foam! SPLOOSH! A big minty fountain sprays up high over the tops of the ferns.',
  'But one thing is still stuck: the pinecone! A brush can’t reach the thin gaps between teeth. That’s a job for floss, which is a special string. {name} uses a long, clean vine and slides it back and forth. POP! Out flies the pinecone! “My pinecone!” says Rexford. “I’ll keep it on a shelf.” He is already thinking of things to say about it.',
  'Rexford smiles the biggest smile in the valley. Ding! Fifty shiny teeth, clean as fresh snow. And here’s a true fact: lots of dinosaurs kept growing brand-new teeth their whole lives, whenever the old ones wore out.',
  '“Do you grow new teeth too?” Rexford asks {name}. Yes, but only one time! Kids have twenty baby teeth. One by one, they wiggle and fall out, and grown-up teeth come in. Those ones have to last your whole life, so take very good care of them. No spares! “Then we’d better keep singing,” says Rexford.',
  'Rexford is so proud that he brushes everything in sight: the rocks, the logs, one very surprised turtle, even the leafy tops of the tallest trees. Now it’s your turn, {name}. Get your brush. Ready? Tops!',
];

export default {
  id: 'brush-brush-brushasaurus',
  title: 'Brush, Brush, Brush-a-Saurus',
  mood: 'daytime',
  genre: 'learn',
  voice: 'sing-along',
  touches: ['shout-along', 'ask-why'],
  blurb:
    'Rexford the dinosaur has fifty teeth and has never brushed a single one. {name} brings a giant toothbrush and a song to shout: tops, bottoms, fronts, backs, and SPIT!',
  lesson: 'Brushing for two minutes, twice a day, keeps a smile strong and bright.',
  artStyle:
    'Loud, happy picture-book art in thick acrylic paint and bold black brush outlines, with big shout-along lettering that bounces across the pages: a prehistoric valley of giant curly ferns, a gently smoking volcano, mossy logs and round boulders. Rexford is a huge, gentle lime-green dinosaur with a cream belly, tiny arms, a long wriggly tail and fifty big square teeth, first fuzzy and yellow with a pinecone stuck in them, then gleaming white. A toothbrush as big as a broom with a hedge of blue bristles, a canoe-long toothpaste tube and clouds of minty foam everywhere. Bright, cheerful palette of lime, sky blue, mint and sunny yellow.',
  scenes: [
    'Rexford grinning with fifty fuzzy yellow teeth, a pinecone stuck in them.',
    'Rexford munching a crunchy fern, showing his front teeth and back teeth, the pinecone stuck between them.',
    'Rexford talking and talking, waving tiny arms.',
    '{name} arriving with a broom-sized toothbrush and a canoe-long toothpaste.',
    '{name} scrubbing the tops of Rexford’s teeth; big shout-along letters.',
    'Scrubbing the bottom teeth, with tiny plaque blobs being swept away.',
    'Tiny round germs having a sugary picnic on one big tooth, a little hole beginning; Rexford looking worried.',
    'Brushing the front teeth in little circles like wheels.',
    '{name} brushing gently where Rexford’s teeth meet his pink gums.',
    'Rexford sneezing minty foam over the whole valley.',
    'Rexford sticking out his enormous pink tongue while {name} brushes it.',
    'Rexford chattering, minty foam flying with every word.',
    '{name} with a bright idea, holding up two fingers.',
    'A huge minty SPLOOSH fountain over the ferns.',
    '{name} pulling a long vine between two of Rexford’s teeth; the pinecone popping out.',
    'Rexford’s gleaming white smile with a sparkle.',
    '{name} showing a wobbly baby tooth to Rexford, who is leaning close to look.',
    'Rexford brushing the tops of the trees and a surprised turtle.',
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
      ask: 'What flavor of toothpaste should {name} pick for Rexford: cool mint or pink strawberry?',
      options: [
        {
          icon: '🌿',
          label: 'Cool mint',
          line: '{name} picks cool mint. Rexford says, “Ooh, tingly!”',
        },
        {
          icon: '🍓',
          label: 'Pink strawberry',
          line: '{name} picks pink strawberry. Rexford says, “Ooh, yummy!”',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How can {name} help Rexford keep brushing: march in place, or count his teeth?',
      options: [
        {
          icon: '🥁',
          label: 'March in place',
          line: '{name} and Rexford march in place. Ten seconds later, Rexford stops.',
        },
        {
          icon: '🔢',
          label: 'Count his teeth',
          line: '{name} counts teeth: one, two, three… Rexford yawns and stops.',
        },
      ],
    },
  ],
} satisfies StarterStory;
