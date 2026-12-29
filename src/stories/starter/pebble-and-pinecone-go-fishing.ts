import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pebble. Pinecone.',
  'Off to fish.',
  'Pebble: plop. Down.',
  'Pinecone: bob. Up.',
  'A boot.',
  'A cloud? Gone.',
  '“Hello,” says Frog.',
  'No fish.',
  '{name}! Sandwiches!',
  'Crust on the line.',
  'Nibble, nibble. A fish!',
  'Good friends.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Pebble is a little stone. Pebble is heavy. Pinecone is a pinecone, and very light. They’re best friends.',
  'Today they go to the pond to catch a fish. {name} will come later with some sandwiches.',
  'Pebble leans over to look for fish. Plop! Pebble falls in. Pebble is heavy, so Pebble goes down to the bottom. “It’s wet,” says Pebble.',
  'Pinecone looks for Pebble. Plop! Pinecone falls in too. But Pinecone is light, so Pinecone floats on top. “It’s wet here too,” says Pinecone.',
  'They climb out, onto the dock. They put the fishing line in the water. Something is on it! They pull and pull. It’s not a fish. It’s a boot!',
  'Pinecone sees a cloud in the water. Pinecone scoops it up in a bucket. But it was only a reflection! Now it’s just a bucket of water.',
  'They pull up the line again. It’s a frog! “Please put me back,” says Frog. So they put Frog back. “Thank you.”',
  'They sit down. “We are not good at fishing,” says Pinecone. “No,” says Pebble.',
  'Here comes {name} with the sandwiches! {name} looks at the two wet friends. Pebble goes down. Pinecone floats. That gives {name} an idea!',
  '{name} ties them both to the line. Heavy Pebble pulls it down to where the fish are. Light Pinecone stays on top. They put some bread on the end.',
  'A little fish comes to eat the bread! It pulls on the line, and Pinecone bobs up and down. “Look! A fish!” says Pebble.',
  'They let the fish swim away. Then they eat their sandwiches. They are not good at fishing. But they are very good at being friends.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Pebble. Pebble is round and heavy. This is Pinecone. Pinecone is pointy and light, and always in a hurry. They are best friends.',
  'They walk to Mudge Pond to go fishing. Pebble carries the rod. Pinecone carries the bucket. {name} will come later, with sandwiches.',
  'Pebble leans over the dock to look for fish. Plop. Pebble sinks to the bottom. “How is it down there?” “Wet.”',
  'Pinecone hurries over to look for Pebble. Too fast. Plop. Pinecone floats on top. “How is it up there?” “Also wet.” “Okay.” Pinecones are very light, you see.',
  'Pebble climbs out. They cast the line. Something is on it! They pull and pull. It is a boot. “Not a fish.” “No.”',
  'Pinecone sees a cloud in the water. Pinecone scoops it into the bucket. Then the bucket is just water. “Where did it go?” It was only the sky, looking at itself in the pond.',
  'The line jiggles. It is a frog. “Good afternoon,” says Frog. “Would you kindly put me back?” They do. “Thank you.”',
  'They sit on the dock. One boot. One cloud, sort of. One frog, returned. “We are not good at fishing.” “No.”',
  '{name} arrives with sandwiches. {name} looks at Pebble, who sinks. {name} looks at Pinecone, who floats. {name} has an idea.',
  '{name} ties Pebble near the end of the line, to go down. Pinecone goes higher up, to bob on top. No hook. Just a crust. Now the line can reach the fish.',
  'Down in the green water, a little fish nibbles the crust. Pinecone bobs. Bob, bob. “Look,” says Pebble. “A fish.”',
  'They eat sandwiches on the dock. The boot gets one too. They are not good at fishing. They are very good at this. “Very good at being friends,” says Pinecone.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Pebble. Pebble is round and gray and heavy. This is Pinecone. Pinecone is brown and pointy and light, and always in a hurry. They do not look alike. They are best friends anyway.',
  'They walk down Long Lane to Mudge Pond to go fishing. Pebble carries the rod. Pinecone carries the bucket. The bucket is bigger than Pinecone. {name} will come later, with sandwiches.',
  'Pebble leans over the edge of the dock to look for fish. Plop. Pebble sinks straight to the muddy bottom. “How is it down there?” calls Pinecone. “Wet,” says Pebble.',
  'Pinecone hurries over to look for Pebble. Too fast. Plop. Pinecone does not sink. Pinecone floats on top and spins slowly. “How is it up there?” “Also wet,” says Pinecone. “Okay.”',
  'Pebble rolls out up the muddy bank. They cast the line together. Something is on it! They pull and pull and pull. It is a boot. “That is not a fish.” “No. It is a boot.”',
  'Pinecone sees a fluffy white cloud in the water. Pinecone scoops it carefully into the bucket. Then they look in the bucket. It is just water. “Where did it go?” Pebble points up. “There.”',
  'The line jiggles. They pull. It is a frog, holding on with both hands. “Good afternoon,” says Frog. “Would you kindly put me back?” They put Frog back. “Thank you.” “You are welcome.”',
  'They sit on the end of the dock. They have caught one boot. One cloud, sort of. One very polite frog, returned. “We are not good at fishing,” says Pinecone. “No,” says Pebble.',
  'Here comes {name}, down Long Lane, with a basket of sandwiches. {name} looks at Pebble, who sinks. {name} looks at Pinecone, who floats. {name} looks at the fishing line. {name} has an idea.',
  '{name} ties Pebble near the end of the line, to go down. {name} ties Pinecone higher up, to bob on top. There is no hook. On the very end, {name} puts a sandwich crust.',
  'Down in the green water, a small silver fish swims up and nibbles the crust. Up on top, Pinecone bobs. Bob, bob, bob. “Look,” says Pebble, from the bottom. “A fish.” “I see it,” says Pinecone.',
  'They eat sandwiches on the dock in the sun. Pebble’s sandwich is a bit wet. The boot gets one too. They are not good at fishing. “We are good at this,” says Pinecone. “Yes,” says Pebble.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Pebble. Pebble is round and gray and heavy. This is Pinecone. Pinecone is brown and pointy and light, and always in a hurry. They do not look alike at all. They are best friends anyway. Today they are going fishing.',
  'They walk down Long Lane to Mudge Pond. Pebble carries the fishing rod. Pinecone carries the bucket. The bucket is bigger than Pinecone. {name} will come later, with sandwiches. That is the plan.',
  'Pebble leans over the edge of the dock to look for fish. Further. A little further. Plop. Pebble sinks straight to the muddy bottom. “How is it down there?” calls Pinecone. “Wet,” says Pebble.',
  'Pinecone hurries over to look for Pebble. Too fast. Plop. Pinecone does not sink. Pinecone floats on top and spins in a slow circle. “How is it up there?” “Also wet,” says Pinecone. “Okay,” says Pebble.',
  'Pebble rolls out, up the muddy bank. They cast the line together. Something is on it! Something big! They pull and pull and pull. It is a boot. “That is not a fish.” “No. That is a boot.”',
  'Pinecone sees a fluffy white cloud in the pond. Pinecone scoops it very carefully into the bucket. Then they both look into the bucket. It is just water. “Where did it go?” Pebble points up. “There.”',
  'The line jiggles. They pull. It is a frog, holding on with both hands. “Good afternoon,” says Frog. “Would you kindly put me back? I have errands.” They put Frog back. “Thank you.” “You are welcome.”',
  'They sit at the end of the dock. So far they have caught one boot. One cloud, sort of. One very polite frog, returned. “We are not good at fishing,” says Pinecone. There is a long pause. “No,” says Pebble.',
  'Here comes {name}, down Long Lane, with a basket of sandwiches. {name} looks at Pebble, who sinks. {name} looks at Pinecone, who floats. {name} looks at the fishing line. Then {name} has an idea.',
  '{name} ties Pebble gently near the end of the line, to go down deep. {name} ties Pinecone higher up, to bob on top. There is no hook at all. On the very end, {name} puts a soft sandwich crust.',
  'Down in the green water, a small silver fish swims up and nibbles the crust. Nibble, nibble. Up on top, Pinecone bobs. Bob, bob, bob. “Look,” says Pebble, from the bottom. “A fish.” “I see it,” says Pinecone.',
  'They eat sandwiches on the warm dock. Pebble’s sandwich is a little wet. The boot gets one too. Frog waves. They are still not good at fishing. “We are good at this, though,” says Pinecone. “Yes,” says Pebble.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Pebble. Pebble is round and gray and heavy, and does not hurry. This is Pinecone. Pinecone is brown and pointy and light, and always hurries. They do not look alike at all. They are best friends anyway. Today they are going fishing.',
  'They walk down Long Lane to Mudge Pond. Pebble carries the fishing rod. Pinecone carries the bucket. The bucket is bigger than Pinecone, so mostly the bucket carries Pinecone. {name} will come later, with sandwiches. That is the plan.',
  'Pebble leans over the edge of the dock to look for fish. Further. A little further. A little too far. Plop. Pebble sinks straight to the muddy bottom. “How is it down there?” calls Pinecone. There is a pause. “Wet,” says Pebble.',
  'Pinecone hurries over to look for Pebble. Too fast. Plop. Pinecone does not sink. Pinecone floats on top of the pond and spins in a slow, wobbly circle. “How is it up there?” calls Pebble. “Also wet,” says Pinecone. “Okay,” says Pebble.',
  'Pebble rolls out, slowly, up the muddy bank. They cast the line together. Something is on it! Something big and heavy! They pull and pull and pull. It is a boot. A brown boot with no laces. “That is not a fish.” “No. That is a boot.”',
  'Pinecone sees a fluffy white cloud floating in the pond. Pinecone scoops it very, very carefully into the bucket. Then they both lean over and look into the bucket. It is just water. “Where did it go?” Pebble points straight up. “There.”',
  'The line jiggles. They pull. It is a frog, holding on with both hands. “Good afternoon,” says Frog. “Would you kindly put me back? I have errands to run.” They put Frog back in the reeds. “Thank you very much.” “You are welcome.”',
  'They sit at the end of the dock with their feet over the water. So far they have caught one boot. One cloud, sort of. One very polite frog, returned. “We are not good at fishing,” says Pinecone. There is a long, long pause. “No,” says Pebble.',
  'Here comes {name}, down Long Lane, with a basket of sandwiches. {name} looks at Pebble, who sinks. {name} looks at Pinecone, who floats. {name} looks at the empty fishing line, dripping in the sun. Then {name} has an idea, a very simple one.',
  '{name} ties Pebble gently near the end of the line, to go down deep where the fish are. {name} ties Pinecone higher up, to bob on top and show when something happens. There is no hook at all. On the very end, {name} puts a soft sandwich crust.',
  'Down in the cool green water, a small silver fish swims up and nibbles the crust. Nibble, nibble. Up on top, Pinecone bobs. Bob, bob, bob. “Look,” says Pebble, from the bottom of the pond. “A fish.” “I see it,” says Pinecone. “Hello, fish.”',
  'They eat sandwiches on the warm dock. Pebble’s sandwich is a little wet. The boot gets one too, just to be fair. Frog waves from the reeds. They are still not good at fishing. “We are good at this, though,” says Pinecone. “Yes,” says Pebble. “We are.”',
];

export default {
  id: 'pebble-and-pinecone-go-fishing',
  title: 'Pebble and Pinecone Go Fishing',
  mood: 'daytime',
  genre: 'funny',
  voice: 'deadpan',
  touches: ['opposite-pals'],
  blurb:
    'Pebble sinks. Pinecone floats. Together they catch a boot, a cloud and a very polite frog. Then {name} arrives with sandwiches and one small, simple idea.',
  lesson: 'Friends who are different can fit together just right.',
  artStyle:
    'Calm, dry, gently funny picture-book art in soft watercolor and graphite on cream paper, with a low horizon, big quiet ponds of space and very small characters: Pebble is a smooth round gray stone with two dot eyes and a tiny flat mouth; Pinecone is a brown, scaly, pointy pinecone with the same dot eyes and a slightly worried tilt. A short wooden dock on Mudge Pond, reeds, lily pads, a red-and-white fishing float, a tin bucket bigger than Pinecone, a laceless brown boot, a small green frog with excellent manners, and a picnic basket of sandwiches. Pond greens, misty blues, stone gray and pinecone brown, with the child’s shirt as the warmest color. Faces barely move; the comedy is in the pauses and the pictures.',
  scenes: [
    'Pebble the round gray stone and Pinecone side by side on a path, looking straight out.',
    'Long Lane down to Mudge Pond: Pebble with a fishing rod, Pinecone half inside a big tin bucket.',
    'Underwater view: Pebble sitting on the muddy bottom among weeds; Pinecone peering down from the dock.',
    'Pinecone floating and spinning on the pond surface; Pebble looking up from below.',
    'Pebble and Pinecone pulling a laceless brown boot out of the pond.',
    'Pinecone holding a bucket of plain water; a white cloud floating in the sky above.',
    'A small green frog holding the line with both hands, saying good afternoon.',
    'Pebble and Pinecone sitting at the end of the dock beside the boot; a long pause.',
    'The child arriving down the lane with a picnic basket, looking thoughtful.',
    'The child tying Pebble low and Pinecone high on the line, a crust on the end; no hook.',
    'Split view: a little silver fish nibbling the crust below, Pinecone bobbing above.',
    'All of them eating sandwiches on the sunny dock; the boot has one too; the frog waving from the reeds.',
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
      ask: 'What sandwiches should {name} make for the fishing trip?',
      options: [
        {
          icon: '🍓',
          label: 'Jam',
          line: 'At home, {name} spreads the jam, slowly. At the pond, nobody has caught anything yet.',
        },
        {
          icon: '🧀',
          label: 'Cheese and pickle',
          line: 'At home, {name} slices the cheese, slowly. At the pond, nobody has caught anything yet.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} do when the fish comes to nibble?',
      options: [
        {
          icon: '👋',
          label: 'Wave hello',
          line: '{name} kneels on the dock and waves down into the water. Very quietly.',
        },
        {
          icon: '🤫',
          label: 'Stay very still',
          line: '{name} kneels on the dock and stays very, very still. Like Pebble.',
        },
      ],
    },
  ],
} satisfies StarterStory;
