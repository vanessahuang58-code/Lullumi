// Made by scripts/library-index.mjs from the stories. Do not edit by hand.
import type { Genre, StarterStory } from './starter/types';

/** A story as the shelf shows it, with its pages loaded only when it is opened. */
export interface LibraryEntry {
  readonly id: string;
  readonly title: string;
  readonly mood: StarterStory['mood'];
  readonly genre?: Genre;
  /** One line for parents on what happens, with `{name}` for the child. */
  readonly blurb: string;
  readonly pages: number;
  readonly load: () => StoryModule;
}

/**
 * Each `load` names this return type, so TypeScript checks every book against
 * one type instead of building a union of a thousand module types.
 */
type StoryModule = Promise<{ readonly default: StarterStory }>;

/** Every starter story, in shelf order. */
export const library: readonly LibraryEntry[] = [
  {
    id: 'forest-that-forgot-to-glow',
    title: 'The Forest That Forgot How to Glow',
    mood: 'bedtime',
    blurb:
      'The Moon Crystal is missing, the magic forest has gone dark, and a trail of silver dust leads to a little dragon who is scared of the dark.',
    pages: 10,
    load: (): StoryModule => import('./starter/forest-that-forgot-to-glow'),
  },
  {
    id: 'haunted-house-pumpkin-street',
    title: 'The Haunted House on Pumpkin Street',
    mood: 'daytime',
    blurb:
      'The silliest monsters in the world live in the crooked house on Pumpkin Street. When a storm blows out their magic pumpkin lantern, they need help from someone who isn’t scary at all.',
    pages: 10,
    load: (): StoryModule => import('./starter/haunted-house-pumpkin-street'),
  },
  {
    id: 'dinosaur-who-ate-the-homework',
    title: 'The Dinosaur Who Ate the Homework',
    mood: 'daytime',
    blurb:
      'A tiny, very hungry dinosaur eats the homework, then the breakfast, then the backpack. Now it wants to ride the school bus too!',
    pages: 8,
    load: (): StoryModule => import('./starter/dinosaur-who-ate-the-homework'),
  },
  {
    id: 'birthday-cake-that-ran-away',
    title: 'The Birthday Cake That Ran Away',
    mood: 'daytime',
    blurb:
      'A pinch of magic sugar gives the biggest birthday cake ever two little legs, and off it runs! A chase past the castle guard, through the park and into the town square.',
    pages: 8,
    load: (): StoryModule => import('./starter/birthday-cake-that-ran-away'),
  },
  {
    id: 'night-the-stars-fell-down',
    title: 'The Night the Stars Fell Down',
    mood: 'bedtime',
    blurb:
      'The Star Keeper’s lantern breaks and the stars tumble down, so the moon can’t find its way. A trip over floating islands, past chatty owls, to a sleepy giant’s cave.',
    pages: 10,
    load: (): StoryModule => import('./starter/night-the-stars-fell-down'),
  },
  {
    id: 'mermaid-who-lost-her-voice',
    title: 'The Mermaid Who Lost Her Voice',
    mood: 'bedtime',
    blurb:
      'Coral the mermaid wakes up without her voice the day before the Ocean Festival. The answer lies with a kind Sea Witch and a hiccuping octopus.',
    pages: 8,
    load: (): StoryModule => import('./starter/mermaid-who-lost-her-voice'),
  },
  {
    id: 'collected-clouds',
    title: 'The Cloud Collector',
    mood: 'daytime',
    blurb:
      'Clouds in jars! Fluffy ones, rainbow ones, one shaped like an elephant. Then the storm cloud gets out, and only a trip up the tallest mountain can calm it.',
    pages: 8,
    load: (): StoryModule => import('./starter/collected-clouds'),
  },
  {
    id: 'secret-garden-kingdom',
    title: 'The Secret Kingdom Inside the Garden',
    mood: 'daytime',
    blurb:
      'A dropped button, a flowerpot, and suddenly everything is giant! A tiny kingdom needs the Golden Dewdrop before sunrise, or a hungry snail will eat the flower palace.',
    pages: 8,
    load: (): StoryModule => import('./starter/secret-garden-kingdom'),
  },
  {
    id: 'penguin-who-wanted-to-be-a-flamingo',
    title: 'The Penguin Who Wanted to Be a Flamingo',
    mood: 'daytime',
    blurb:
      'Pablo the penguin thinks penguins are boring. Pink socks, standing on one leg and a wobbly flamingo costume later, he finds out what makes him special.',
    pages: 8,
    load: (): StoryModule => import('./starter/penguin-who-wanted-to-be-a-flamingo'),
  },
  {
    id: 'robot-who-couldnt-follow-instructions',
    title: 'The Robot Who Couldn’t Follow Instructions',
    mood: 'daytime',
    blurb:
      'Beep the helper robot gets everything wrong: he washes the whole fridge and builds a pancake tower taller than the house. Then he hits maximum power, and the furniture starts to fly!',
    pages: 8,
    load: (): StoryModule => import('./starter/robot-who-couldnt-follow-instructions'),
  },
  {
    id: 'captain-whiskers',
    title: 'Captain Whiskers and the Great Cheese Disaster',
    mood: 'daytime',
    blurb:
      'Someone stole the Golden Cheese Wheel! Captain Whiskers and a nervous crew of mice set sail across a stormy sea of spilled bathwater to catch the thief.',
    pages: 8,
    load: (): StoryModule => import('./starter/captain-whiskers'),
  },
  {
    id: 'christmas-star',
    title: 'The Christmas Star That Went Missing',
    mood: 'bedtime',
    blurb:
      'On Christmas Eve, the star on top of the North Pole’s tallest tree disappears, and Santa can’t find his way without it. A sled ride through snowy villages and candy-cane forests to bring it home.',
    pages: 8,
    load: (): StoryModule => import('./starter/christmas-star'),
  },
  {
    id: 'easter-egg-mystery',
    title: 'The Great Easter Egg Hunt Mystery',
    mood: 'daytime',
    blurb:
      'Every Easter egg in the magical meadow has vanished overnight! Tiny chocolate footprints, a suspicious squirrel and a giant treehouse lead to a very surprising answer.',
    pages: 8,
    load: (): StoryModule => import('./starter/easter-egg-mystery'),
  },
  {
    id: 'halloween-costume-came-alive',
    title: 'The Halloween Costume That Came Alive',
    mood: 'daytime',
    blurb:
      'A silly rhyme in a costume pocket brings every costume in town to life: dancing skeletons, flying capes and a runaway blow-up dinosaur. The undo spell must be found before midnight!',
    pages: 8,
    load: (): StoryModule => import('./starter/halloween-costume-came-alive'),
  },
  {
    id: 'little-lamp-diwali',
    title: 'The Little Lamp That Lost Its Light',
    mood: 'bedtime',
    blurb:
      'The village is getting ready for Diwali, the festival of lights, but one little clay lamp named Deepa can’t shine. Then a gust of wind blows out every light.',
    pages: 8,
    load: (): StoryModule => import('./starter/little-lamp-diwali'),
  },
  {
    id: 'lunar-new-year-dragon',
    title: 'The Baby Dragon and the Lunar New Year Parade',
    mood: 'daytime',
    blurb:
      'The town is ready for Lunar New Year: red lanterns, dumplings and a big dragon parade. But the giant golden dragon has run away, scared of the drums! A little dragon named Lucky leads the search.',
    pages: 8,
    load: (): StoryModule => import('./starter/lunar-new-year-dragon'),
  },
  {
    id: 'moon-who-lost-her-slippers',
    title: 'The Moon Who Lost Her Slippers',
    mood: 'bedtime',
    blurb:
      'The moon can’t sleep because her slippers fell to Earth. One is a hedgehog’s bed, the other a frog’s boat, and only a kind swap will get them back.',
    pages: 8,
    load: (): StoryModule => import('./starter/moon-who-lost-her-slippers'),
  },
  {
    id: 'library-of-lost-yawns',
    title: 'The Library of Lost Yawns',
    mood: 'bedtime',
    blurb:
      'Bedtime, and no yawn will come out. A paper moth leads the way to a library in the clouds, where an owl librarian keeps every yawn ever lost in jars.',
    pages: 8,
    load: (): StoryModule => import('./starter/library-of-lost-yawns'),
  },
  {
    id: 'whale-with-the-hiccups',
    title: 'The Whale With the Hiccups',
    mood: 'bedtime',
    blurb:
      'Every night a sky whale hums the seaside town to sleep, but tonight her lullaby keeps going HIC! Holding her breath fails, a seagull BOO fails, and then the child has a quieter idea.',
    pages: 8,
    load: (): StoryModule => import('./starter/whale-with-the-hiccups'),
  },
  {
    id: 'sock-monster-who-wanted-a-pair',
    title: 'The Sock Monster Who Wanted a Pair',
    mood: 'daytime',
    blurb:
      'Why does one sock from every pair go missing? A trail of fluff leads behind the washing machine to Fuzzwick, a shy monster made of odd socks who only wants a friend.',
    pages: 8,
    load: (): StoryModule => import('./starter/sock-monster-who-wanted-a-pair'),
  },
  {
    id: 'dinosaur-under-the-bed',
    title: 'The Dinosaur Under the Bed',
    mood: 'bedtime',
    genre: 'funny',
    blurb:
      'There’s a dinosaur under the bed, and he’s more scared than anyone. A firefly night-light goes wonderfully wrong, and the whole bedroom starts to glow.',
    pages: 10,
    load: (): StoryModule => import('./starter/dinosaur-under-the-bed'),
  },
  {
    id: 'pancake-mountain',
    title: 'The Pancake Mountain',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Dream the bunny only wanted one pancake, but the batter won’t stop growing. Soon it’s a buttery mountain to slide down, and it’s leaning toward the village.',
    pages: 10,
    load: (): StoryModule => import('./starter/pancake-mountain'),
  },
  {
    id: 'house-that-whispered',
    title: 'The House That Whispered',
    mood: 'bedtime',
    genre: 'magic',
    blurb:
      'An old crooked house in the woods whispers your name every evening. Inside, paintings blink and something taps upstairs, and it turns out to be the shyest little ghost.',
    pages: 10,
    load: (): StoryModule => import('./starter/house-that-whispered'),
  },
  {
    id: 'slowest-boat-in-the-world',
    title: 'The Slowest Boat in the World',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Your little wooden boat is the slowest one in the Lantern Boat Race. Lumi wants to win, but going slow means you see the glowing river, and the friend who needs help.',
    pages: 10,
    load: (): StoryModule => import('./starter/slowest-boat-in-the-world'),
  },
  {
    id: 'cloud-that-followed-lumi',
    title: 'The Cloud That Followed Lumi',
    mood: 'bedtime',
    genre: 'feelings',
    blurb:
      'A little gray rain cloud is following Lumi the fox everywhere. Running and hiding only make it bigger, so you and Dream find out what is really wrong.',
    pages: 10,
    load: (): StoryModule => import('./starter/cloud-that-followed-lumi'),
  },
  {
    id: 'hedgehog-who-carried-everything',
    title: 'The Hedgehog Who Carried Everything',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Bramble the hedgehog carries a giant backpack full of rocks, broken umbrellas and one lonely roller skate. When a storm makes it too heavy, you help Bramble decide what to keep.',
    pages: 10,
    load: (): StoryModule => import('./starter/hedgehog-who-carried-everything'),
  },
  {
    id: 'carnival-after-midnight',
    title: 'The Carnival After Midnight',
    mood: 'bedtime',
    genre: 'magic',
    blurb:
      'When the midnight bell rings, the sleepy old carnival on the hill lights up all by itself. Someone is running the rides, and it turns out to be a lonely little puppet who wants a friend.',
    pages: 10,
    load: (): StoryModule => import('./starter/carnival-after-midnight'),
  },
  {
    id: 'lantern-that-wouldnt-let-go',
    title: 'The Lantern That Wouldn’t Let Go',
    mood: 'bedtime',
    genre: 'feelings',
    blurb:
      'Lumi carries an old lantern from Grandmother Owl everywhere, even to bath time. When it cracks, you help Lumi find out where memories really live.',
    pages: 10,
    load: (): StoryModule => import('./starter/lantern-that-wouldnt-let-go'),
  },
  {
    id: 'great-spaghetti-escape',
    title: 'The Great Spaghetti Escape',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'One pinch of Extra Lively Sprinkles and Spaghetti Night goes wild: the noodles escape, lasso the town and grow into a giant noodle wave. But what does the spaghetti really want?',
    pages: 10,
    load: (): StoryModule => import('./starter/great-spaghetti-escape'),
  },
  {
    id: 'day-gravity-took-a-nap',
    title: 'The Day Gravity Took a Nap',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'One press of the clock tower’s snooze button and pancakes, cats, ponds and a whole bakery float into the sky. Somebody has to find out why gravity stopped working.',
    pages: 10,
    load: (): StoryModule => import('./starter/day-gravity-took-a-nap'),
  },
  {
    id: 'elephant-who-sneezed-glitter',
    title: 'The Elephant Who Sneezed Glitter',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At Ellie the elephant’s birthday party, one sniff of a sparkly flower starts a storm of glitter sneezes, and the biggest sneeze ever is on its way.',
    pages: 10,
    load: (): StoryModule => import('./starter/elephant-who-sneezed-glitter'),
  },
  {
    id: 'shopping-cart-that-wouldnt-stop',
    title: 'The Shopping Cart That Wouldn’t Stop',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'A normal trip to the supermarket turns wild when Lumi presses the TURBO button on a golden shopping cart. Now it’s scooping up everything in town and racing toward the duck pond!',
    pages: 10,
    load: (): StoryModule => import('./starter/shopping-cart-that-wouldnt-stop'),
  },
  {
    id: 'teapot-who-couldnt-stop-singing',
    title: 'The Teapot Who Couldn’t Stop Singing',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'One Songberry in Grandma Goose’s teapot and the whole tea party bursts into song, until the teapot gets ready to sing the highest note in the world.',
    pages: 10,
    load: (): StoryModule => import('./starter/teapot-who-couldnt-stop-singing'),
  },
  {
    id: 'very-polite-volcano',
    title: 'The Very Polite Volcano',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'On sandcastle day, Lumi gives Rumble the tiny volcano a whole bottle of fizzy soda. Now every polite little burp blows a bubble big enough to float away the beach.',
    pages: 10,
    load: (): StoryModule => import('./starter/very-polite-volcano'),
  },
  {
    id: 'birthday-balloon-that-grew',
    title: 'The Birthday Balloon That Grew and Grew',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At your birthday party, Lumi gives one last balloon “just one more puff.” Soon it’s carrying you, your friends and the whole cake over the town, and it keeps on growing.',
    pages: 10,
    load: (): StoryModule => import('./starter/birthday-balloon-that-grew'),
  },
  {
    id: 'star-who-couldnt-fall-asleep',
    title: 'The Star Who Couldn’t Fall Asleep',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'One little star is wide awake while the whole sky sleeps. So you, Lumi and Dream share your bedtime with Twinkle, one cozy step at a time.',
    pages: 10,
    load: (): StoryModule => import('./starter/star-who-couldnt-fall-asleep'),
  },
  {
    id: 'moonmoths-lost-lullaby',
    title: 'The Moonmoths’ Lost Lullaby',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'The wind has scattered the Moonmoths’ lullaby across the forest, and nobody can sleep. You, Lumi and Dream go looking for its five lost notes.',
    pages: 10,
    load: (): StoryModule => import('./starter/moonmoths-lost-lullaby'),
  },
  {
    id: 'pillow-fort-that-floated-away',
    title: 'The Pillow Fort That Floated Away',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'On a rainy evening, your cozy pillow fort lifts off and floats out of the window, past cloud sheep, to the island where dreams are made.',
    pages: 10,
    load: (): StoryModule => import('./starter/pillow-fort-that-floated-away'),
  },
  {
    id: 'night-train-to-dreamland',
    title: 'The Night Train to Dreamland',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'A tiny train made of moonlight pulls up on your windowsill. Luna the star pup is the conductor, and every passenger gets off at their very own dream.',
    pages: 10,
    load: (): StoryModule => import('./starter/night-train-to-dreamland'),
  },
  {
    id: 'sheep-who-wouldnt-be-counted',
    title: 'The Sheep Who Wouldn’t Be Counted',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'When you count sheep to fall asleep, sheep number four sits down and won’t jump. Woolly is the sleepiest sheep in the flock, and has never had a bedtime of its own.',
    pages: 10,
    load: (): StoryModule => import('./starter/sheep-who-wouldnt-be-counted'),
  },
  {
    id: 'sleepy-snow-globe',
    title: 'The Sleepy Snow Globe',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'One gentle shake of your snow globe and you’re inside its tiny village, where nobody can sleep until the swirling snow settles.',
    pages: 10,
    load: (): StoryModule => import('./starter/sleepy-snow-globe'),
  },
  {
    id: 'blanket-made-of-night-sky',
    title: 'The Blanket Made of Night Sky',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Your favorite old blanket has a hole, and your toes are cold. So you climb a moonbeam ladder to ask Granny Moon to mend it with a little piece of the sky.',
    pages: 10,
    load: (): StoryModule => import('./starter/blanket-made-of-night-sky'),
  },
  {
    id: 'lighthouse-that-hummed',
    title: 'The Lighthouse That Hummed Lullabies',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Every night the old lighthouse hums the whole bay to sleep. But tonight it has a sore throat, so you, Lumi and Dream hum the lullaby instead.',
    pages: 10,
    load: (): StoryModule => import('./starter/lighthouse-that-hummed'),
  },
  {
    id: 'paintbrush-that-painted-doors',
    title: 'The Paintbrush That Painted Doors',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'On a rainy day, you find a glowing paintbrush in the attic. Every door you paint opens somewhere new, until the paint runs low and you need a door that leads home.',
    pages: 10,
    load: (): StoryModule => import('./starter/paintbrush-that-painted-doors'),
  },
  {
    id: 'well-of-tiny-wishes',
    title: 'The Well of Tiny Wishes',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'Behind the roses is a well no bigger than a teacup, kept by a frog named Pondly. It only grants tiny wishes, but one tiny wish turns out to be just what a baby bird needs.',
    pages: 10,
    load: (): StoryModule => import('./starter/well-of-tiny-wishes'),
  },
  {
    id: 'star-seeds',
    title: 'The Star Seeds',
    mood: 'bedtime',
    genre: 'magic',
    blurb:
      'A shooting star drops a pouch of glowing seeds in your garden, with a note: “The sky has a hole.” You plant them, water them with moonlight and hum them into stars.',
    pages: 10,
    load: (): StoryModule => import('./starter/star-seeds'),
  },
  {
    id: 'kingdom-inside-a-raindrop',
    title: 'The Kingdom Inside a Raindrop',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'Through a magnifying glass, you spot a tiny kingdom inside a raindrop. But the sun is coming out, and the whole kingdom needs to reach the pond before it dries up.',
    pages: 10,
    load: (): StoryModule => import('./starter/kingdom-inside-a-raindrop'),
  },
  {
    id: 'bubble-that-wouldnt-pop',
    title: 'The Bubble That Wouldn’t Pop',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'You blow one perfect bubble that bounces instead of popping. It grows big enough to climb inside, then floats you over mountains, whales and clouds.',
    pages: 10,
    load: (): StoryModule => import('./starter/bubble-that-wouldnt-pop'),
  },
  {
    id: 'clock-that-ran-backwards',
    title: 'The Clock That Ran Backwards',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'Grandma says never to wind her old cuckoo clock backwards, so of course Lumi does. Now spilled cocoa jumps back into cups, rain falls up, and the sunflower is shrinking into a seed.',
    pages: 10,
    load: (): StoryModule => import('./starter/clock-that-ran-backwards'),
  },
  {
    id: 'map-that-drew-itself',
    title: 'The Map That Drew Itself',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'You find an almost-blank treasure map in a bottle. As you walk, it draws itself: through whispering woods, across a river and into a crystal cave, all the way to the X.',
    pages: 10,
    load: (): StoryModule => import('./starter/map-that-drew-itself'),
  },
  {
    id: 'cardboard-rocket',
    title: 'The Cardboard Rocket',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'You, Lumi and Dream turn a giant cardboard box into a rocket, and it actually blasts off! On the moon you meet Mochi the moon rabbit, but then your rocket loses a fin.',
    pages: 10,
    load: (): StoryModule => import('./starter/cardboard-rocket'),
  },
  {
    id: 'lost-baby-penguin',
    title: 'The Lost Baby Penguin',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'A fluffy baby penguin named Pip turns up in your garden, lost and far from home. You, Lumi and Dream sail, ride a whale and brave a snowstorm to take Pip back to the land of ice.',
    pages: 10,
    load: (): StoryModule => import('./starter/lost-baby-penguin'),
  },
  {
    id: 'tallest-tree-in-the-world',
    title: 'The Tallest Tree in the World',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Nobody has ever climbed to the top of the tallest tree in the world. You, Lumi and Dream set out to be the first, past a squirrel bakery and a bird town, all the way into the clouds.',
    pages: 10,
    load: (): StoryModule => import('./starter/tallest-tree-in-the-world'),
  },
  {
    id: 'pirate-ship-in-the-bathtub',
    title: 'The Pirate Ship in the Bathtub',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'At bath time you wish you were tiny, and pop, you, Lumi and Dream land on your toy pirate ship! Captain Quack the rubber duck has a soap treasure map, and a whirlpool is coming.',
    pages: 10,
    load: (): StoryModule => import('./starter/pirate-ship-in-the-bathtub'),
  },
  {
    id: 'jungle-drum-mystery',
    title: 'The Jungle Drum Mystery',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Every afternoon a giant BOOM rolls through the jungle, and nobody knows what makes it. You, Lumi and Dream follow the clues past elephants, monkeys and a gorilla to solve the mystery.',
    pages: 10,
    load: (): StoryModule => import('./starter/jungle-drum-mystery'),
  },
  {
    id: 'luna-and-the-missing-echo',
    title: 'Luna and the Missing Echo',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Every morning, Luna the star pup howls and the Howling Peaks howl back. But today her echo is missing! You, Lumi and Dream climb the snowy mountains to find it.',
    pages: 10,
    load: (): StoryModule => import('./starter/luna-and-the-missing-echo'),
  },
  {
    id: 'deep-sea-teacup-submarine',
    title: 'The Deep Sea Teacup Submarine',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'A giant flowery teacup on the beach turns out to be a submarine! You, Lumi and Dream dive past Coral City to the very bottom of the sea, where a giant squid starts to follow you.',
    pages: 10,
    load: (): StoryModule => import('./starter/deep-sea-teacup-submarine'),
  },
  {
    id: 'porcupine-who-wanted-a-hug',
    title: 'The Porcupine Who Wanted a Hug',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Prickles the porcupine wants a hug more than anything, but everyone who tries says “OUCH!” You, Lumi and Dream try pillows and brushes, then find a much better idea.',
    pages: 10,
    load: (): StoryModule => import('./starter/porcupine-who-wanted-a-hug'),
  },
  {
    id: 'tiger-too-shy-to-roar',
    title: 'The Tiger Too Shy to Roar',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Tomo the little tiger is too shy to roar: whenever he tries, out comes a tiny “mew.” You, Lumi and Dream help him practice for the Jungle Sing-Along, but then Dream goes missing.',
    pages: 10,
    load: (): StoryModule => import('./starter/tiger-too-shy-to-roar'),
  },
  {
    id: 'grumpy-storm-in-dreams-teacup',
    title: 'The Grumpy Storm in Dream’s Teacup',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'When Dream’s sugar-cube tower falls down, she gets so cross that a tiny storm cloud appears in her teacup. And the angrier everyone gets, the bigger the storm grows!',
    pages: 10,
    load: (): StoryModule => import('./starter/grumpy-storm-in-dreams-teacup'),
  },
  {
    id: 'crayon-who-colored-outside-the-lines',
    title: 'The Crayon Who Colored Outside the Lines',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Wiggles the little purple crayon always colors outside the lines. When an ACHOO turns Grandma’s birthday picture into one giant wobble, you help Wiggles see something wonderful in it.',
    pages: 10,
    load: (): StoryModule => import('./starter/crayon-who-colored-outside-the-lines'),
  },
  {
    id: 'bear-who-wouldnt-share-the-swing',
    title: 'The Bear Who Wouldn’t Share the Swing',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Bruno the bear sits on the best swing in the park every single day and won’t let anyone else have a turn. You, Lumi and Dream find out why, and come up with a plan that makes it fun for everyone.',
    pages: 10,
    load: (): StoryModule => import('./starter/bear-who-wouldnt-share-the-swing'),
  },
  {
    id: 'snowman-who-wanted-to-see-summer',
    title: 'The Snowman Who Wanted to See Summer',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'Flurry the snowman loves winter, but he dreams of seeing summer, with flowers, beaches and ice cream. You, Lumi and Dream find a way to bring summer to him, and a surprise when spring comes.',
    pages: 10,
    load: (): StoryModule => import('./starter/snowman-who-wanted-to-see-summer'),
  },
  {
    id: 'leaf-who-didnt-want-to-fall',
    title: 'The Leaf Who Didn’t Want to Fall',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'It’s autumn, and all the leaves are twirling down from the maple tree, except Goldie, who holds on tight because she’s scared. You, Lumi and Dream show her all the wonderful things waiting below.',
    pages: 10,
    load: (): StoryModule => import('./starter/leaf-who-didnt-want-to-fall'),
  },
  {
    id: 'seed-who-was-scared-to-grow',
    title: 'The Seed Who Was Scared to Grow',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'In spring, you, Lumi and Dream plant a garden. The peas and carrots sprout, but the sunflower seed stays hidden underground, because Sunny is scared to grow.',
    pages: 10,
    load: (): StoryModule => import('./starter/seed-who-was-scared-to-grow'),
  },
  {
    id: 'sandcastle-that-wanted-to-swim',
    title: 'The Sandcastle That Wanted to Swim',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'On a hot summer beach day, you build the best sandcastle ever, and it wakes up wanting to swim in the sea! But sandcastles and waves don’t mix, and the tide is coming in.',
    pages: 10,
    load: (): StoryModule => import('./starter/sandcastle-that-wanted-to-swim'),
  },
  {
    id: 'mooncake-and-the-jade-rabbit',
    title: 'The Mooncake and the Jade Rabbit',
    mood: 'bedtime',
    genre: 'seasons',
    blurb:
      'On the night of the Mid-Autumn Festival, Grandma tells the legend of the rabbit in the moon, and then the rabbit waves! You, Lumi and Dream walk up a moonbeam to share a mooncake with the Jade Rabbit and Chang’e.',
    pages: 10,
    load: (): StoryModule => import('./starter/mooncake-and-the-jade-rabbit'),
  },
  {
    id: 'kindness-valentines',
    title: 'The Kindness Valentines',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'On Valentine’s Day, a gust of wind blows your whole stack of homemade cards all over town! Everyone who catches one does something kind, and then something surprising happens.',
    pages: 10,
    load: (): StoryModule => import('./starter/kindness-valentines'),
  },
  {
    id: 'last-night-of-the-year',
    title: 'The Last Night of the Year',
    mood: 'bedtime',
    genre: 'seasons',
    blurb:
      'On New Year’s Eve, you, Lumi and Dream try to stay up until midnight. Then the Old Year, made of starlight, taps on the window to share his memories before he says goodbye.',
    pages: 10,
    load: (): StoryModule => import('./starter/last-night-of-the-year'),
  },
  {
    id: 'rainy-day-puddle-parade',
    title: 'The Rainy Day Puddle Parade',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'It’s raining all day, and you can’t go to the park. Then a raindrop taps on the window with news: today is the Puddle Parade, where every puddle you jump in plays music!',
    pages: 10,
    load: (): StoryModule => import('./starter/rainy-day-puddle-parade'),
  },
  {
    id: 'great-jelly-wobble',
    title: 'The Great Jelly Wobble',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'You make the biggest pink jelly ever for Grandma’s birthday. Then Dream adds the wrong sprinkles, the music starts, and the jelly bounces out of the window and grows bigger with every boing!',
    pages: 12,
    load: (): StoryModule => import('./starter/great-jelly-wobble'),
  },
  {
    id: 'day-the-shoes-walked-away',
    title: 'The Day the Shoes Walked Away',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Dream reads a silly poem from Grandpa’s old book, and suddenly every shoe in town walks out of the door! Boots, slippers and flip-flops march off together, and everyone has to chase them barefoot.',
    pages: 12,
    load: (): StoryModule => import('./starter/day-the-shoes-walked-away'),
  },
  {
    id: 'hiccuping-hot-air-balloon',
    title: 'The Hiccuping Hot-Air Balloon',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'You win a ride in Bessie, a big stripy hot-air balloon. But after she gulps a fizzy pink cloud, Bessie gets the hiccups, and every HIC sends you bouncing across the sky!',
    pages: 12,
    load: (): StoryModule => import('./starter/hiccuping-hot-air-balloon'),
  },
  {
    id: 'haircut-that-grew-a-garden',
    title: 'The Haircut That Grew a Garden',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At the salon, Madame Curl the poodle grabs the wrong bottle and washes your hair with Super-Grow Plant Food! Pop, pop, pop: flowers sprout, bees arrive, and soon there’s an apple tree on your head.',
    pages: 12,
    load: (): StoryModule => import('./starter/haircut-that-grew-a-garden'),
  },
  {
    id: 'giant-carrot-tug-of-war',
    title: 'The Giant Carrot Tug-of-War',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Dream wants carrots for her famous carrot cake, but one carrot won’t come out of the ground. You pull, Lumi pulls, then Grandpa, a cow, three ducks and a whole school class pull too!',
    pages: 12,
    load: (): StoryModule => import('./starter/giant-carrot-tug-of-war'),
  },
  {
    id: 'cookie-jar-that-burped',
    title: 'The Cookie Jar That Burped',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'On a rainy day you bake cookies with Grandma and put them in her old owl cookie jar. But every time someone opens the lid, the jar gives an enormous BURRRP, and the burps keep getting bigger!',
    pages: 12,
    load: (): StoryModule => import('./starter/cookie-jar-that-burped'),
  },
  {
    id: 'fridge-that-snowed',
    title: 'The Fridge That Snowed',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'On the hottest day of summer, you open the fridge for lemonade and out comes snow! Soon the kitchen, the street and the whole town are white, and the snow just won’t stop.',
    pages: 12,
    load: (): StoryModule => import('./starter/fridge-that-snowed'),
  },
  {
    id: 'upside-down-day',
    title: 'The Upside-Down Day',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Lumi blows a dandelion and wishes for a really different day. POP! The whole world flips upside down: pancakes stick to the ceiling, trees hang from the sky, and slides go up!',
    pages: 12,
    load: (): StoryModule => import('./starter/upside-down-day'),
  },
  {
    id: 'goat-who-ate-the-mayors-hat',
    title: 'The Goat Who Ate the Mayor’s Hat',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'It’s the grand opening of the town’s new bridge, until a goat gobbles up the mayor’s fancy hat, runs off with the ribbon, and starts eating everything in sight, even the mayor’s speech!',
    pages: 12,
    load: (): StoryModule => import('./starter/goat-who-ate-the-mayors-hat'),
  },
  {
    id: 'moons-bedtime-bath',
    title: 'The Moon’s Bedtime Bath',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Tonight the moon looks dim and dusty after a whole month of shining, and she’s too tired to reach the lake for her bath. So you, Lumi and Dream fill an old tin bath on the hill.',
    pages: 12,
    load: (): StoryModule => import('./starter/moons-bedtime-bath'),
  },
  {
    id: 'owl-who-read-bedtime-stories',
    title: 'The Owl Who Read Bedtime Stories',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Every night Grandma Hoo the owl reads bedtime stories to the forest babies, but tonight she can’t find her reading glasses anywhere. You, Lumi and Dream go on a quiet, moonlit search.',
    pages: 12,
    load: (): StoryModule => import('./starter/owl-who-read-bedtime-stories'),
  },
  {
    id: 'cloud-pillow-factory',
    title: 'The Cloud Pillow Factory',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Your pillow has gone as flat as a pancake, so a little cloud floats you, Lumi and Dream up to the Cloud Pillow Factory. But the lambs have run out of the most important thing: yawns.',
    pages: 12,
    load: (): StoryModule => import('./starter/cloud-pillow-factory'),
  },
  {
    id: 'turtle-who-carried-the-night',
    title: 'The Turtle Who Carried the Night',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'It’s bedtime, but the sky is still bright pink. Old Shellby the turtle, who carries the night on that starry shell, is too tired to finish the journey, so you pull Shellby along in a little red wagon.',
    pages: 12,
    load: (): StoryModule => import('./starter/turtle-who-carried-the-night'),
  },
  {
    id: 'firefly-lantern-walk',
    title: 'The Firefly Lantern Walk',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'On a warm summer evening the fireflies light your walk up the hill to see the stars. Every firefly glows, except tiny Flick, who tries and tries but can’t make even a flicker.',
    pages: 12,
    load: (): StoryModule => import('./starter/firefly-lantern-walk'),
  },
  {
    id: 'bear-who-couldnt-hibernate',
    title: 'The Bear Who Couldn’t Hibernate',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'The first snow is falling and every animal is tucked in for winter, except Bramble the bear, who tosses and turns all night. Honey milk doesn’t help. Counting snowflakes doesn’t help. What will?',
    pages: 12,
    load: (): StoryModule => import('./starter/bear-who-couldnt-hibernate'),
  },
  {
    id: 'lullaby-garden',
    title: 'The Lullaby Garden',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Every night the flowers in the Lullaby Garden sing the world to sleep. But tonight the wind has blown their song away, and glowing notes are scattered everywhere, from the brook to the owl’s tree.',
    pages: 12,
    load: (): StoryModule => import('./starter/lullaby-garden'),
  },
  {
    id: 'goodnight-quilt',
    title: 'The Goodnight Quilt',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Every square of your patchwork quilt has a little stitched picture. Tonight the sea square ripples, and you, Lumi and Dream tumble inside, as tiny as thimbles, for a journey across the quilt.',
    pages: 12,
    load: (): StoryModule => import('./starter/goodnight-quilt'),
  },
  {
    id: 'dream-boat-on-the-milky-way',
    title: 'The Dream Boat on the Milky Way',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'At bedtime your bed creaks, your blanket rises like a sail, and you float out of the window onto the Milky Way, a river of starlight, where a tiny lost star needs help getting home.',
    pages: 12,
    load: (): StoryModule => import('./starter/dream-boat-on-the-milky-way'),
  },
  {
    id: 'book-that-hatched-a-dragon',
    title: 'The Book That Hatched a Dragon',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'On the dustiest shelf in the library, you find an old book with just one picture: a speckled egg. It wobbles, it cracks, and out pops Pip, a teacup-sized dragon who is very, very hungry for words.',
    pages: 12,
    load: (): StoryModule => import('./starter/book-that-hatched-a-dragon'),
  },
  {
    id: 'wizards-runaway-hat',
    title: 'The Wizard’s Runaway Hat',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'At the village fair, Wizard Wobblebeard gives an enormous sneeze, and his tall magic hat hops away on its own. Everything it bumps goes wonky: bouncy apples, a pink spotty cow, bread that turns into ducks!',
    pages: 12,
    load: (): StoryModule => import('./starter/wizards-runaway-hat'),
  },
  {
    id: 'seashell-that-held-the-sea',
    title: 'The Seashell That Held the Sea',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'You race down to the beach for a day of splashing, but the sea is gone! The boats are sitting on the sand and the crabs are scratching their heads. Then you find a big pink shell, humming to itself.',
    pages: 12,
    load: (): StoryModule => import('./starter/seashell-that-held-the-sea'),
  },
  {
    id: 'rainbow-who-lost-her-colors',
    title: 'The Rainbow Who Lost Her Colors',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'After the storm, the rainbow comes out all grey. The wind shook her colors off, and they’ve splashed all over the land. So you grab buckets and giant paintbrushes and set off to scoop them up.',
    pages: 12,
    load: (): StoryModule => import('./starter/rainbow-who-lost-her-colors'),
  },
  {
    id: 'glass-flower-garden',
    title: 'The Glass Flower Garden',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'Behind a little green door in an old wall, you find a greenhouse full of flowers made of glass. Grandpa Fern the mole says they used to sparkle and sing, but now they’re dull and silent.',
    pages: 12,
    load: (): StoryModule => import('./starter/glass-flower-garden'),
  },
  {
    id: 'wind-who-collected-whistles',
    title: 'The Wind Who Collected Whistles',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'The kettle won’t whistle, the birds can’t tweet and the train is silent! Then the wind whooshes past carrying a big glass jar full of every whistle in the world, and the chase is on.',
    pages: 12,
    load: (): StoryModule => import('./starter/wind-who-collected-whistles'),
  },
  {
    id: 'mirror-that-laughed',
    title: 'The Mirror That Laughed',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'Up in the attic, under a dusty sheet, you find an old mirror that shows a giant nose, teeny legs and ears as long as ladders. It giggles, you giggle, and soon the whole house can’t stop laughing!',
    pages: 12,
    load: (): StoryModule => import('./starter/mirror-that-laughed'),
  },
  {
    id: 'music-box-dancer',
    title: 'The Music Box Dancer',
    mood: 'bedtime',
    genre: 'magic',
    blurb:
      'Every night a tiny dancer twirls in your music box, but tonight there’s no music. Then the dancer blinks, steps out onto the shelf and asks for help: her little gold key is lost.',
    pages: 12,
    load: (): StoryModule => import('./starter/music-box-dancer'),
  },
  {
    id: 'kite-that-pulled-us-across-the-sea',
    title: 'The Kite That Pulled Us Across the Sea',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'On a wild, windy day you find a big blue kite tangled in seaweed. You untangle it, and WHOOSH, a gust lifts the kite, and you, high into the sky and far out over the sea!',
    pages: 12,
    load: (): StoryModule => import('./starter/kite-that-pulled-us-across-the-sea'),
  },
  {
    id: 'lost-city-of-the-ants',
    title: 'The Lost City of the Ants',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'You step into a ring of clover and, pop, shrink to the size of an ant! Scout Ada has an old map to the Lost City of the Ants, and the journey crosses puddle lakes, grass jungles and a snoring beetle.',
    pages: 12,
    load: (): StoryModule => import('./starter/lost-city-of-the-ants'),
  },
  {
    id: 'friendly-yeti-of-frosty-peak',
    title: 'The Friendly Yeti of Frosty Peak',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Socks keep vanishing from the washing lines, and giant footprints lead up Frosty Peak. Everyone whispers about the yeti. So you, Lumi and Dream pack a sled and climb up to find out the truth.',
    pages: 12,
    load: (): StoryModule => import('./starter/friendly-yeti-of-frosty-peak'),
  },
  {
    id: 'camel-and-the-moving-oasis',
    title: 'The Camel and the Moving Oasis',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'You ride Kamal the camel across the hot desert to the oasis for a drink, but it isn’t there! Then you spot it far away, shimmering. You ride closer, and WHOOSH, the whole oasis slides away!',
    pages: 12,
    load: (): StoryModule => import('./starter/camel-and-the-moving-oasis'),
  },
  {
    id: 'secret-tunnel-under-the-garden',
    title: 'The Secret Tunnel Under the Garden',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Under an old flowerpot in the garden, you find a tiny wooden door. Below it is a tunnel lit by glowing roots, with signposts, an underground stream, a mole train and a sign that says “To the Treasure.”',
    pages: 12,
    load: (): StoryModule => import('./starter/secret-tunnel-under-the-garden'),
  },
  {
    id: 'toy-train-to-toybox-kingdom',
    title: 'The Toy Train to Toybox Kingdom',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Toot toot! Your little wooden train grows big enough to ride, and Lumi in a driver’s hat calls, “All aboard!” Next stops: Crayon Station, Rubber Duck Lake, Puzzle Mountain and the Toybox Kingdom.',
    pages: 12,
    load: (): StoryModule => import('./starter/toy-train-to-toybox-kingdom'),
  },
  {
    id: 'great-dinosaur-fossil-hunt',
    title: 'The Great Dinosaur Fossil Hunt',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'At Dino Cliffs, Professor Pebble the tortoise says the biggest dinosaur ever found is buried somewhere close. Grab a brush and a spade: there are teeth, footprints and giant bones to dig up!',
    pages: 12,
    load: (): StoryModule => import('./starter/great-dinosaur-fossil-hunt'),
  },
  {
    id: 'island-that-was-a-turtle',
    title: 'The Island That Was a Turtle',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'You row out to a tiny island with one palm tree for a picnic. Then the island rumbles, the sandwiches bounce, and the whole island starts zooming out to sea, with you on it!',
    pages: 12,
    load: (): StoryModule => import('./starter/island-that-was-a-turtle'),
  },
  {
    id: 'giraffe-who-felt-too-tall',
    title: 'The Giraffe Who Felt Too Tall',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Gigi the giraffe is the tallest animal in the meadow. She bumps her head, she’s always found first at hide-and-seek, and she can’t fit under the tea party table. She wishes she were small.',
    pages: 12,
    load: (): StoryModule => import('./starter/giraffe-who-felt-too-tall'),
  },
  {
    id: 'lion-who-hated-losing',
    title: 'The Lion Who Hated Losing',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'It’s sports day in the jungle, and Leo the lion cub wants to win every race. But when Little Frog wins the sack race, Leo stamps, roars and kicks his sack across the field.',
    pages: 12,
    load: (): StoryModule => import('./starter/lion-who-hated-losing'),
  },
  {
    id: 'little-kangaroos-first-day',
    title: 'The Little Kangaroo’s First Day',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'It’s Kip the joey’s very first day at Bush School, and his tummy is full of butterflies. At the gate, he dives straight back into Mum’s pouch. “I don’t want to go!”',
    pages: 12,
    load: (): StoryModule => import('./starter/little-kangaroos-first-day'),
  },
  {
    id: 'mouse-and-the-new-baby',
    title: 'The Mouse and the New Baby',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Millie the mouse has a new baby brother called Peanut. Everyone coos over him, the presents are all for him, and Mum keeps saying, “Not now, Millie.” Millie feels invisible.',
    pages: 12,
    load: (): StoryModule => import('./starter/mouse-and-the-new-baby'),
  },
  {
    id: 'elephant-who-forgot-to-say-sorry',
    title: 'The Elephant Who Forgot to Say Sorry',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Ellie the elephant can remember everything. But racing to the water hole, she squishes Monkey’s sandcastle and soaks Zebra, and runs off giggling. Later, nobody wants to play with her.',
    pages: 12,
    load: (): StoryModule => import('./starter/elephant-who-forgot-to-say-sorry'),
  },
  {
    id: 'octopus-who-did-too-much',
    title: 'The Octopus Who Did Too Much',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Ollie the octopus has eight arms and says yes to everything: carrying, tidying, baking, painting, juggling, all at once. Then it’s party day, and Ollie says yes to every single job.',
    pages: 12,
    load: (): StoryModule => import('./starter/octopus-who-did-too-much'),
  },
  {
    id: 'new-bunny-at-the-burrow',
    title: 'The New Bunny at the Burrow',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'A new bunny called Clover moves into the burrow on the hill. She has one floppy ear and speaks different words, and the other bunnies whisper but don’t ask her to play.',
    pages: 12,
    load: (): StoryModule => import('./starter/new-bunny-at-the-burrow'),
  },
  {
    id: 'duckling-who-was-always-last',
    title: 'The Duckling Who Was Always Last',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Daisy is the littlest duckling, always last in line, last to swim across the pond and last to breakfast. “Hurry up, Slowpoke!” call her brothers and sisters, and Daisy’s feathers droop.',
    pages: 12,
    load: (): StoryModule => import('./starter/duckling-who-was-always-last'),
  },
  {
    id: 'pumpkin-who-wanted-to-glow',
    title: 'The Pumpkin Who Wanted to Glow',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'For Halloween. In the autumn pumpkin patch, the big round pumpkins get picked one by one. Little lumpy Lumpkin is always left behind, and all he wants is to glow.',
    pages: 12,
    load: (): StoryModule => import('./starter/pumpkin-who-wanted-to-glow'),
  },
  {
    id: 'thank-you-feast',
    title: 'The Thank-You Feast',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'For Thanksgiving. Grandma Hedgehog is having a Thank-You Feast under the old oak tree, and everyone is bringing something delicious. But Little Mouse arrives with empty paws.',
    pages: 12,
    load: (): StoryModule => import('./starter/thank-you-feast'),
  },
  {
    id: 'dreidel-that-spun-too-long',
    title: 'The Dreidel That Spun Too Long',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'For Hanukkah. Grandma Miriam lights the menorah, latkes sizzle and it’s time to play dreidel. You give the little wooden top a spin, and it spins, and spins, and doesn’t stop!',
    pages: 12,
    load: (): StoryModule => import('./starter/dreidel-that-spun-too-long'),
  },
  {
    id: 'reindeer-afraid-of-heights',
    title: 'The Reindeer Who Was Afraid of Heights',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'For Christmas. At the snowy North Pole, the young reindeer are learning to fly for Christmas Eve. But every time little Juniper looks down, her legs go wobbly. She’s scared of heights.',
    pages: 12,
    load: (): StoryModule => import('./starter/reindeer-afraid-of-heights'),
  },
  {
    id: 'holi-color-cloud',
    title: 'The Holi Color Cloud',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'For Holi. Your friend Asha invites you to celebrate the festival of colors, with bowls of bright powder, drums and sweet gujiya. Then a big grey cloud drifts over and rumbles.',
    pages: 12,
    load: (): StoryModule => import('./starter/holi-color-cloud'),
  },
  {
    id: 'breakfast-in-bed-surprise',
    title: 'The Breakfast in Bed Surprise',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'For Mother’s Day. Very early, you tiptoe downstairs to make Mum breakfast in bed. But the flour goes POOF, a pancake sticks to the ceiling and the juice squirts into Dream’s ear!',
    pages: 12,
    load: (): StoryModule => import('./starter/breakfast-in-bed-surprise'),
  },
  {
    id: 'earth-day-garden',
    title: 'The Earth Day Garden',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'For Earth Day. The empty lot on the corner is grey, dusty and full of litter, and a lonely bee can’t find a single flower. Then you spot one tiny dandelion growing in a crack.',
    pages: 12,
    load: (): StoryModule => import('./starter/earth-day-garden'),
  },
  {
    id: 'lantern-that-waited-for-the-moon',
    title: 'The Lantern That Waited for the Moon',
    mood: 'bedtime',
    genre: 'seasons',
    blurb:
      'For Ramadan and Eid. Every evening of Ramadan, Grandma Amina’s little lantern Noor glows in the window. Noor is waiting for one special night: when the new moon appears and Eid begins.',
    pages: 12,
    load: (): StoryModule => import('./starter/lantern-that-waited-for-the-moon'),
  },
  {
    id: 'fib-that-grew-a-long-tail',
    title: 'The Fib That Grew a Long Tail',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Lumi breaks Grandma’s teapot and blames a purple wind. POP! A little Fib appears, and every time the fib is repeated, its tail grows longer, until it wraps up the whole house!',
    pages: 10,
    load: (): StoryModule => import('./starter/fib-that-grew-a-long-tail'),
  },
  {
    id: 'tummy-butterflies',
    title: 'The Tummy Butterflies',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'On the day of the big show, {name}’s tummy feels fluttery, and then real butterflies start flying out! Soon they’re everywhere, and the curtain is about to open.',
    pages: 10,
    load: (): StoryModule => import('./starter/tummy-butterflies'),
  },
  {
    id: 'mistake-museum',
    title: 'The Mistake Museum',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'When {name}’s painting gets a big blue spill, Lumi knows just the place: the Mistake Museum, where the first flat pancake hangs in a golden frame and every “oops” is the start of something.',
    pages: 10,
    load: (): StoryModule => import('./starter/mistake-museum'),
  },
  {
    id: 'chameleon-who-felt-every-color',
    title: 'The Chameleon Who Felt Every Color',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Coco the chameleon changes color with every feeling. At a birthday party he feels so much, so fast, that he turns stripy, spotty and checkered all at once!',
    pages: 10,
    load: (): StoryModule => import('./starter/chameleon-who-felt-every-color'),
  },
  {
    id: 'worry-monster-who-ate-the-what-ifs',
    title: 'The Worry Monster Who Ate the What-Ifs',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Before {name}’s first swimming lesson, purple what-if bubbles start floating up. Mo the Worry Monster gobbles them all, but the more he eats, the more appear, until he’s as round as a balloon!',
    pages: 10,
    load: (): StoryModule => import('./starter/worry-monster-who-ate-the-what-ifs'),
  },
  {
    id: 'badger-and-the-big-mad',
    title: 'The Badger and the Big Mad',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'When their block tower crashes, Bix the badger gets so mad that he puffs up like a balloon. Huff! Huff! Soon he’s as big as a house and bouncing across the park!',
    pages: 10,
    load: (): StoryModule => import('./starter/badger-and-the-big-mad'),
  },
  {
    id: 'firefly-afraid-of-the-dark',
    title: 'The Firefly Who Was Afraid of the Dark',
    mood: 'bedtime',
    genre: 'feelings',
    blurb:
      'Flicker, the tiniest firefly, is scared of the dark. On the night of the Glow Parade, she follows every bright light she can find, until she gets lost in the woods.',
    pages: 10,
    load: (): StoryModule => import('./starter/firefly-afraid-of-the-dark'),
  },
  {
    id: 'puzzle-piece-who-didnt-fit',
    title: 'The Puzzle Piece Who Didn’t Fit',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'When the big farm puzzle is nearly done, one little piece named Pip is left over. He tries the sky, the barn and the pig, but he doesn’t fit anywhere, until {name} looks closely.',
    pages: 10,
    load: (): StoryModule => import('./starter/puzzle-piece-who-didnt-fit'),
  },
  {
    id: 'hippo-and-the-green-frog-feeling',
    title: 'The Hippo and the Green Frog Feeling',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'At the Pond Party, everyone claps for Zara the twirling flamingo. Hattie the hippo feels jealous, and plop! A green frog hops onto her head. Then another, and another!',
    pages: 10,
    load: (): StoryModule => import('./starter/hippo-and-the-green-frog-feeling'),
  },
  {
    id: 'giggle-that-wouldnt-stop',
    title: 'The Giggle That Wouldn’t Stop',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'At quiet story time, Dream’s tummy rumbles and {name} lets out one tiny giggle. BOING! It bounces off the ceiling, and soon giggles are bouncing all over the library!',
    pages: 10,
    load: (): StoryModule => import('./starter/giggle-that-wouldnt-stop'),
  },
  {
    id: 'best-friend-who-moved-to-the-moon',
    title: 'The Best Friend Who Moved to the Moon',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      '{name}’s best friend Benny the bear is moving away, all the way to the moon! {name} hides Benny’s suitcase and ties the rocket down with ribbons, but the rocket goes WHOOSH.',
    pages: 10,
    load: (): StoryModule => import('./starter/best-friend-who-moved-to-the-moon'),
  },
  {
    id: 'sloth-who-was-told-to-hurry',
    title: 'The Sloth Who Was Always Told to Hurry',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Everyone in the forest keeps telling Sami the sloth to hurry up. So Sami tries roller skates. CRASH! But on Moonflower Night, being slow turns out to be a superpower.',
    pages: 10,
    load: (): StoryModule => import('./starter/sloth-who-was-told-to-hurry'),
  },
  {
    id: 'zebra-who-wanted-spots',
    title: 'The Zebra Who Wanted Spots',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Zuri the zebra thinks stripes are boring. So she paints on spots, wobbles on stilts like a giraffe and wears a hose for a trunk, until nobody, not even her mama, knows who she is!',
    pages: 10,
    load: (): StoryModule => import('./starter/zebra-who-wanted-spots'),
  },
  {
    id: 'squirrels-who-fought-over-an-acorn',
    title: 'The Squirrels Who Fought Over an Acorn',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Nutmeg and Hazel both find the same perfect golden acorn. “Mine!” “No, mine!” POP! It flies away, bouncing down the hill and floating down the stream, with two squabbling squirrels in hot pursuit.',
    pages: 10,
    load: (): StoryModule => import('./starter/squirrels-who-fought-over-an-acorn'),
  },
  {
    id: 'boredom-blob',
    title: 'The Boredom Blob',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'On a rainy Saturday, {name} sighs, “I’m bored.” PLOP! A big gray blob lands on the sofa, and everything it touches turns gray, even the cookies!',
    pages: 10,
    load: (): StoryModule => import('./starter/boredom-blob'),
  },
  {
    id: 'thank-you-echo',
    title: 'The Thank-You Echo',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'On a hot hike to Echo Canyon, every grumble comes booming back louder: “TOO HOT! MY PAWS HURT!” Soon the grumbles are so big that the whole canyon starts to rumble.',
    pages: 10,
    load: (): StoryModule => import('./starter/thank-you-echo'),
  },
  {
    id: 'ice-cream-that-fell',
    title: 'The Ice Cream That Fell',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'At the summer fair, {name} gets the biggest ice cream in the world, takes one lick, and… SPLAT! But {name}’s terrible, sad moment turns out to be the best day ever for somebody else.',
    pages: 10,
    load: (): StoryModule => import('./starter/ice-cream-that-fell'),
  },
  {
    id: 'hug-machine',
    title: 'The Hug Machine',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      '{name} and Grandma build Bolt, a little robot who wants to fix every sad feeling. Tickle attack! Balloon blast! MEGA HUG! But fixing Dream’s sadness is trickier than it looks.',
    pages: 10,
    load: (): StoryModule => import('./starter/hug-machine'),
  },
  {
    id: 'night-light-who-felt-forgotten',
    title: 'The Night Light Who Felt Forgotten',
    mood: 'bedtime',
    genre: 'feelings',
    blurb:
      'When {name} gets too big for a night light, Nell the little moon light is packed away in the attic. She feels old and forgotten, until somebody new needs her glow.',
    pages: 10,
    load: (): StoryModule => import('./starter/night-light-who-felt-forgotten'),
  },
  {
    id: 'grumpy-morning-hair',
    title: 'The Grumpy Morning Hair',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      '{name} wakes up grumpy, and {name}’s hair is grumpy too. It has its own frowny face! It throws the brush out of the window, steals the cereal and grows bigger with every grumble.',
    pages: 10,
    load: (): StoryModule => import('./starter/grumpy-morning-hair'),
  },
  {
    id: 'inside-the-beehive',
    title: 'Inside the Beehive',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Professor Bumble the bee shrinks {name}, Lumi and Dream to bee size for a tour of her hive. Meet the queen, sip nectar, learn the waggle dance and watch real honey being made!',
    pages: 10,
    load: (): StoryModule => import('./starter/inside-the-beehive'),
  },
  {
    id: 'hello-planets',
    title: 'Hello, Planets!',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Luna the star pup lands at the window on a sparkly comet and takes {name}, Lumi and Dream on a tour of the Sun and all eight planets, from tiny Mercury to windy blue Neptune.',
    pages: 10,
    load: (): StoryModule => import('./starter/hello-planets'),
  },
  {
    id: 'journey-of-a-raindrop',
    title: 'The Journey of a Raindrop',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Drizzle, a cheeky drop of water, takes {name}, Lumi and Dream on the longest trip in the world: up into the clouds, down as rain and snow, along a river to the sea, and round again.',
    pages: 10,
    load: (): StoryModule => import('./starter/journey-of-a-raindrop'),
  },
  {
    id: 'butterflys-big-change',
    title: 'A Butterfly’s Big Change',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      '{name} finds a tiny egg under a leaf. Out wiggles Munch, a caterpillar who eats and eats and hopes to become a dragon. But something even more amazing is going to happen.',
    pages: 10,
    load: (): StoryModule => import('./starter/butterflys-big-change'),
  },
  {
    id: 'coral-reef-day',
    title: 'A Day on the Coral Reef',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Shelly the sea turtle gives {name}, Lumi and Dream a ride to the coral reef, where clownfish hide in stingy anemones, octopuses change color and parrotfish… poop sand!',
    pages: 10,
    load: (): StoryModule => import('./starter/coral-reef-day'),
  },
  {
    id: 'seeds-that-hitchhike',
    title: 'The Seeds That Hitchhike',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Lumi comes home covered in prickly burrs, and one of them winks! Bertie the burdock seed shows {name} how seeds travel: by parachute, helicopter, POP, squirrel and even bird poop.',
    pages: 10,
    load: (): StoryModule => import('./starter/seeds-that-hitchhike'),
  },
  {
    id: 'how-animals-talk',
    title: 'How Animals Talk',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Grandpa’s magic listening earmuffs turn animal sounds into words! {name} hears prairie dogs warn of hawks, dolphins call each other by name, elephants rumble and whales sing.',
    pages: 10,
    load: (): StoryModule => import('./starter/how-animals-talk'),
  },
  {
    id: 'why-do-we-sleep',
    title: 'Why Do We Sleep?',
    mood: 'bedtime',
    genre: 'learn',
    blurb:
      '“Why do we have to sleep?” asks {name}. Luna the star pup whispers some sleepy secrets: you grow while you sleep, your brain tidies up the day, and dolphins sleep with half their brain!',
    pages: 10,
    load: (): StoryModule => import('./starter/why-do-we-sleep'),
  },
  {
    id: 'sandwich-as-tall-as-a-tower',
    title: 'The Sandwich as Tall as a Tower',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Grandpa’s new Never-Ending Mustard adds a layer with every squirt. Cheese! Pickles! Jam! Soon the sandwich bursts through the roof, past the clouds, and starts to lean over the whole town.',
    pages: 10,
    load: (): StoryModule => import('./starter/sandwich-as-tall-as-a-tower'),
  },
  {
    id: 'popcorn-that-wouldnt-stop-popping',
    title: 'The Popcorn That Wouldn’t Stop Popping',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'On movie night, the popcorn pops and pops and doesn’t stop. It fills the kitchen, pours down the street like snow and rolls toward the cinema in a giant popcorn wave!',
    pages: 10,
    load: (): StoryModule => import('./starter/popcorn-that-wouldnt-stop-popping'),
  },
  {
    id: 'day-the-colors-got-mixed-up',
    title: 'The Day the Colors Got Mixed Up',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At the Town Color Festival, Lumi sneezes into {name}’s magic paints. A-CHOO! Suddenly the grass is purple, bananas are blue, the fire truck is pink and the sun turns icy blue!',
    pages: 10,
    load: (): StoryModule => import('./starter/day-the-colors-got-mixed-up'),
  },
  {
    id: 'pants-that-wouldnt-stop-dancing',
    title: 'The Pants That Wouldn’t Stop Dancing',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At Grandpa’s birthday party, his old sparkly dancing pants start to dance all by themselves! They tango him into the cake, wriggle off and dance away, with the whole town dancing behind them.',
    pages: 10,
    load: (): StoryModule => import('./starter/pants-that-wouldnt-stop-dancing'),
  },
  {
    id: 'bubblegum-bubble-ride',
    title: 'The Bubblegum Bubble Ride',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      '{name} blows a bubble with Grandma’s Super Stretch Bubblegum. It gets bigger and bigger until WHOOSH! It lifts {name}, Lumi and Dream right up into the sky, toward a roof full of cactuses!',
    pages: 10,
    load: (): StoryModule => import('./starter/bubblegum-bubble-ride'),
  },
  {
    id: 'vacuum-that-ate-the-living-room',
    title: 'The Vacuum That Ate the Living Room',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Grandpa’s new robot vacuum, Gobbles, slurps up the crumbs. Then the socks. Then the sofa! Then it zooms outside, gobbling the garden gnome, and heads straight for the bakery!',
    pages: 10,
    load: (): StoryModule => import('./starter/vacuum-that-ate-the-living-room'),
  },
  {
    id: 'snail-who-was-too-fast',
    title: 'The Snail Who Was Too Fast',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At the Great Garden Snail Race, Sid the snail sips Lumi’s Zoom-Zoom Lemonade. ZOOM! He wins in one second, but he can’t stop, and his sparkly slime trail has the whole town slipping and sliding!',
    pages: 10,
    load: (): StoryModule => import('./starter/snail-who-was-too-fast'),
  },
  {
    id: 'great-tooth-fairy-mix-up',
    title: 'The Great Tooth Fairy Mix-Up',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      '{name}’s first tooth falls out! But Twinkle the tooth fairy can’t see very well tonight. She takes the comb, Grandpa’s false teeth and every zipper in the house, and then heads for the crocodile!',
    pages: 10,
    load: (): StoryModule => import('./starter/great-tooth-fairy-mix-up'),
  },
  {
    id: 'mustache-that-ran-away',
    title: 'The Mustache That Ran Away',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Grandpa wakes up from his nap with a magnificent fluffy mustache. Then it wiggles off his lip and runs away! It hops onto the mayor, a dog and a birthday cake, with a magpie close behind.',
    pages: 10,
    load: (): StoryModule => import('./starter/mustache-that-ran-away'),
  },
  {
    id: 'bouncy-castle-that-bounced-away',
    title: 'The Bouncy Castle That Bounced Away',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At {name}’s birthday party, Lumi turns the bouncy castle pump to TOO MUCH BOUNCE. BOING! The whole castle bounces out of the garden, over cars, over the school and all the way to the farm!',
    pages: 10,
    load: (): StoryModule => import('./starter/bouncy-castle-that-bounced-away'),
  },
  {
    id: 'toaster-that-launched-breakfast',
    title: 'The Toaster That Launched Breakfast',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'POP! {name}’s toast sticks to the ceiling. POP! The next slice flies over the roof! Soon waffles are flying like frisbees, bagels are landing as hats and the toaster is getting ready to blast off!',
    pages: 10,
    load: (): StoryModule => import('./starter/toaster-that-launched-breakfast'),
  },
  {
    id: 'otters-who-held-hands',
    title: 'The Otters Who Held Hands',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'At sunset in a quiet bay, a baby otter named Pebble is scared to fall asleep in case she drifts away. Mama otter shares a gentle secret: sea otters hold paws when they sleep.',
    pages: 10,
    load: (): StoryModule => import('./starter/otters-who-held-hands'),
  },
  {
    id: 'moon-garden-tea-party',
    title: 'Tea Party in the Moon Garden',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'When the house is asleep, {name} tiptoes into the garden, where night flowers are opening and Mrs. Prickles the hedgehog is pouring warm honey milk for a very quiet tea party.',
    pages: 10,
    load: (): StoryModule => import('./starter/moon-garden-tea-party'),
  },
  {
    id: 'hush-goes-the-wheat',
    title: 'Hush Goes the Wheat',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'At the end of a summer day, {name} walks into a golden wheat field, where a kind scarecrow hums, harvest mice tuck into tiny nests and the wheat whispers, “Hush… hush… hush.”',
    pages: 10,
    load: (): StoryModule => import('./starter/hush-goes-the-wheat'),
  },
  {
    id: 'dragon-who-snored-too-loud',
    title: 'The Dragon Who Snored Too Loud',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'SNOOORE! Every night, the windows rattle and nobody in the village can sleep. So {name} takes a lantern up the mountain, and finds a little dragon who needs some help getting cozy.',
    pages: 10,
    load: (): StoryModule => import('./starter/dragon-who-snored-too-loud'),
  },
  {
    id: 'night-bakery',
    title: 'The Night Bakery',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'While the whole town sleeps, {name} helps two mouse bakers sift flour like snow, tuck the dough in to rise and bake the morning bread in a glowing brick oven.',
    pages: 10,
    load: (): StoryModule => import('./starter/night-bakery'),
  },
  {
    id: 'giant-cupcake-that-ate-the-town',
    title: 'The Giant Cupcake That Ate the Town',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Dream the bunny pours a whole bottle of fizzy baking powder into a bake-off cupcake, and it grows through the roof and rolls off down the street, sticking to everything in town, until {name} spots one tiny clue.',
    pages: 10,
    load: (): StoryModule => import('./starter/giant-cupcake-that-ate-the-town'),
  },
  {
    id: 'night-the-stars-went-missing',
    title: 'The Night the Stars Went Missing',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'The whole galaxy goes dark, and a trail of golden dust leads {name} and the friends to a shy space dragon with the brightest star stuck inside, and the worst hiccups in the universe.',
    pages: 15,
    load: (): StoryModule => import('./starter/night-the-stars-went-missing'),
  },
  {
    id: 'tiny-planet-couldnt-sleep',
    title: 'The Little Planet That Couldn’t Sleep',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'A tiny planet is spinning too fast to fall asleep, and its little Snoozles are dizzy and tired, until Dream hears a giggle and {name} finds out what is tickling it.',
    pages: 15,
    load: (): StoryModule => import('./starter/tiny-planet-couldnt-sleep'),
  },
  {
    id: 'great-galaxy-bubble',
    title: 'The Great Galaxy Bubble',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Lumi hops into a glowing bubble on a moon picnic, and it scoops up {name} and all the friends and floats off into space. Worse, every laugh makes it bigger!',
    pages: 15,
    load: (): StoryModule => import('./starter/great-galaxy-bubble'),
  },
  {
    id: 'star-queen-and-the-frozen-garden',
    title: 'The Star Queen and the Frozen Garden',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'A frosty speck makes Tobin grumpy and the lonely Star Queen whisks him away, so {name}, Lumi and Tobin’s best friend Wren ride a starlight reindeer to bring him home.',
    pages: 12,
    load: (): StoryModule => import('./starter/star-queen-and-the-frozen-garden'),
  },
  {
    id: 'rapunzel-and-the-comet-tower',
    title: 'Rapunzel and the Comet Tower',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'Rapunzel lives at the top of a doorless tower on a comet, and {name} and Lumi help her build a ribbon ladder and a brave plan to see the world.',
    pages: 12,
    load: (): StoryModule => import('./starter/rapunzel-and-the-comet-tower'),
  },
  {
    id: 'briar-rose-and-the-thirteenth-plate',
    title: 'Briar Rose and the Thirteenth Plate',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'A left-out fairy’s cross wish puts a whole moon castle to sleep for a hundred years, until {name} and Lumi find her and think of the kindest way to wake everyone up.',
    pages: 12,
    load: (): StoryModule => import('./starter/briar-rose-and-the-thirteenth-plate'),
  },
  {
    id: 'beauty-and-the-moon-beast',
    title: 'Beauty and the Moon Beast',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'A big, grumbly Beast lives alone on a moon with his star-roses, until Beauty, {name} and Lumi discover the shy, gentle friend hiding under all that fur.',
    pages: 12,
    load: (): StoryModule => import('./starter/beauty-and-the-moon-beast'),
  },
  {
    id: 'jack-and-the-starstalk',
    title: 'Jack and the Starstalk',
    mood: 'daytime',
    genre: 'fairytales',
    blurb:
      'Five magic beans grow a stalk all the way to the stars, and {name}, Jack and Lumi find a lonely giant at the top who needs friends more than anyone needs his gold.',
    pages: 12,
    load: (): StoryModule => import('./starter/jack-and-the-starstalk'),
  },
  {
    id: 'princess-and-the-moon-pond-frog',
    title: 'The Princess and the Moon-Pond Frog',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'A little frog fetches Princess Marigold’s glowing star-ball from the moon pond, and {name} helps her learn why a promise, even to a frog, is worth keeping.',
    pages: 12,
    load: (): StoryModule => import('./starter/princess-and-the-moon-pond-frog'),
  },
  {
    id: 'superheroes-who-couldnt-agree',
    title: 'The Superheroes Who Couldn’t Agree',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'Super Nova says brains win and Captain Storm says strength wins, until a baby space whale needs both, and Hero {name} helps two rivals become a team.',
    pages: 12,
    load: (): StoryModule => import('./starter/superheroes-who-couldnt-agree'),
  },
  {
    id: 'villain-who-stole-the-giggles',
    title: 'The Villain Who Stole the Giggles',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'Professor Grumbleton’s giant vacuum sucks every giggle out of Star City, so Hero {name}, Lumi and Dream fly to his cloud tower to win them back the silliest way possible.',
    pages: 12,
    load: (): StoryModule => import('./starter/villain-who-stole-the-giggles'),
  },
  {
    id: 'captain-cozy-and-the-wide-awake-town',
    title: 'Captain Cozy and the Wide-Awake Town',
    mood: 'bedtime',
    genre: 'heroes',
    blurb:
      'The Moon has the hiccups and nobody in Snoozeville can sleep, so {name} puts on a blanket cape and becomes Captain Cozy, the hero with quiet superpowers.',
    pages: 12,
    load: (): StoryModule => import('./starter/captain-cozy-and-the-wide-awake-town'),
  },
  {
    id: 'day-of-the-ice-cream-meteor',
    title: 'The Day of the Ice Cream Meteor',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'A giant melting ice cream meteor is about to turn Star City into a milkshake, and Hero {name} spots the one sticky-sweet way to save the day.',
    pages: 12,
    load: (): StoryModule => import('./starter/day-of-the-ice-cream-meteor'),
  },
  {
    id: 'lumi-and-the-lost-super-glow',
    title: 'Lumi and the Lost Super-Glow',
    mood: 'bedtime',
    genre: 'heroes',
    blurb:
      'Lumi decides to be a hero all alone, until the Super-Glow fizzles out on the very night a tiny lost star needs help, and {name} shows Lumi what real superpowers are made of.',
    pages: 12,
    load: (): StoryModule => import('./starter/lumi-and-the-lost-super-glow'),
  },
  {
    id: 'hero-school-test-day',
    title: 'Hero School Test Day',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'It’s Test Day at Hero School, and speedy Zip wants to win alone, until a baby dragon gets stuck on the flagpole and {name} shows what real heroes do.',
    pages: 12,
    load: (): StoryModule => import('./starter/hero-school-test-day'),
  },
  {
    id: 'super-sneeze',
    title: 'The Super Sneeze',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'One sniff of a comet flower gives {name} a sneeze so super it blows hats to the moon, and then it turns out to be exactly what Star City needs.',
    pages: 12,
    load: (): StoryModule => import('./starter/super-sneeze'),
  },
  {
    id: 'tiniest-superhero',
    title: 'The Tiniest Superhero',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'Captain Teacup is a superhero no bigger than a teacup, and everyone says he’s too small, until the Great Clock stops and {name} realizes he’s exactly the right size.',
    pages: 12,
    load: (): StoryModule => import('./starter/tiniest-superhero'),
  },
  {
    id: 'captain-tidy-and-the-mess-monster',
    title: 'Captain Tidy and the Mess Monster',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'The mess in {name}’s room comes alive as a giggling Mess Monster and rolls off through town, so {name} becomes Captain Tidy to find out what it really wants.',
    pages: 12,
    load: (): StoryModule => import('./starter/captain-tidy-and-the-mess-monster'),
  },
  {
    id: 'sidekick-who-saved-the-day',
    title: 'The Sidekick Who Saved the Day',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'Lumi carries the bag for famous Super Gus and nobody ever notices, until the Moon Train runs away and it’s Lumi’s clever memory, with {name}’s help, that saves everyone.',
    pages: 12,
    load: (): StoryModule => import('./starter/sidekick-who-saved-the-day'),
  },
  {
    id: 'superhero-afraid-of-the-dark',
    title: 'The Superhero Who Was Afraid of the Dark',
    mood: 'bedtime',
    genre: 'heroes',
    blurb:
      'Rocket Rex can lift a bus, but he’s scared of the dark, and tonight the Moon Lamp has gone out. {name} and Lumi fly up with him and find out the dark is full of friends.',
    pages: 12,
    load: (): StoryModule => import('./starter/superhero-afraid-of-the-dark'),
  },
  {
    id: 'great-rescue-race',
    title: 'The Great Rescue Race',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'Speedy Turbo says practice is for slowpokes, but {name} trains every day for the Rescue Race, and learns how to be a kind winner too.',
    pages: 12,
    load: (): StoryModule => import('./starter/great-rescue-race'),
  },
  {
    id: 'super-pets-for-a-day',
    title: 'Super Pets for a Day',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      '{name} wishes on a shooting star and the friends wake up with superpowers, which is hilarious chaos until a runaway parade balloon needs them all at once.',
    pages: 12,
    load: (): StoryModule => import('./starter/super-pets-for-a-day'),
  },
  {
    id: 'captain-bubble-wrap',
    title: 'Captain Bubble Wrap',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'Captain Bubble Wrap catches everything that falls in Star City, but everyone keeps popping his bubbles, so when a giant egg starts rolling, {name} finds a way for the town to give back.',
    pages: 12,
    load: (): StoryModule => import('./starter/captain-bubble-wrap'),
  },
  {
    id: 'robot-who-wanted-to-dance',
    title: 'The Robot Who Wanted to Dance',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      'Clank the factory robot hears music for the first time and wants to dance, but every move ends in a CLUNK, until {name} helps Clank find moves nobody else could do.',
    pages: 12,
    load: (): StoryModule => import('./starter/robot-who-wanted-to-dance'),
  },
  {
    id: 'big-robot-race',
    title: 'The Big Robot Race',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      '{name} and Nova build a wobbly toast-popping robot for the Big Robot Race on the moon, and in the middle of the race, {name} has to choose between winning and helping.',
    pages: 12,
    load: (): StoryModule => import('./starter/big-robot-race'),
  },
  {
    id: 'wonky-the-backwards-robot',
    title: 'Wonky the Backwards Robot',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      '{name} builds a robot from junk for Build-a-Bot Day, but Wonky does everything backwards, from un-sweeping the floor to saying goodbye on the way in.',
    pages: 12,
    load: (): StoryModule => import('./starter/wonky-the-backwards-robot'),
  },
  {
    id: 'robot-dog-who-couldnt-fetch',
    title: 'The Robot Dog Who Couldn’t Fetch',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      '{name}’s new robot puppy Sprocket brings back everything except the ball: a shoe, a trumpet, even the mayor’s hat. Then {name} finds out why.',
    pages: 12,
    load: (): StoryModule => import('./starter/robot-dog-who-couldnt-fetch'),
  },
  {
    id: 'giant-robot-afraid-of-mice',
    title: 'The Giant Robot Who Was Afraid of Mice',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      'Mega-Max is as tall as ten houses, but one squeak sends him leaping onto the clock tower. Then a tiny mouse needs his help, and {name} helps them meet properly.',
    pages: 12,
    load: (): StoryModule => import('./starter/giant-robot-afraid-of-mice'),
  },
  {
    id: 'chompy-the-recycling-robot',
    title: 'Chompy the Recycling Robot',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      'Chompy turns old bottles into benches and slides, but when Star City forgets to recycle, the hungry robot starts munching everything in sight, even the mayor’s bike!',
    pages: 12,
    load: (): StoryModule => import('./starter/chompy-the-recycling-robot'),
  },
  {
    id: 'rocket-that-forgot-how-to-land',
    title: 'The Rocket That Forgot How to Land',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      'Zoomer the friendly rocket flies {name}, Lumi and Nova to the moon, then bonks his nose on an asteroid and forgets how to land. A cloud? A giraffe? Not quite!',
    pages: 12,
    load: (): StoryModule => import('./starter/rocket-that-forgot-how-to-land'),
  },
  {
    id: 'robot-who-learned-to-say-sorry',
    title: 'The Robot Who Learned to Say Sorry',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      'Tinker the tidy-up robot knocks over towers, rolls over tails and spills juice, and says “Error. Not my fault.” Until {name} teaches him a brand-new word.',
    pages: 12,
    load: (): StoryModule => import('./starter/robot-who-learned-to-say-sorry'),
  },
  {
    id: 'dinosaur-who-burped-rainbows',
    title: 'The Dinosaur Who Burped Rainbows',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Gumbo the little dinosaur drinks a whole bottle of Rainbow Fizz at the fair, and every burp makes a rainbow. Then the biggest burp of all is coming, and {name} has an idea.',
    pages: 12,
    load: (): StoryModule => import('./starter/dinosaur-who-burped-rainbows'),
  },
  {
    id: 'monster-truck-afraid-of-mud',
    title: 'The Monster Truck Who Was Afraid of Mud',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Mudbuster is the biggest, shiniest monster truck in town, and he has never touched mud. Rain boots, an umbrella, a haystack… then a little lamb gets stuck, and {name} has a plan.',
    pages: 12,
    load: (): StoryModule => import('./starter/monster-truck-afraid-of-mud'),
  },
  {
    id: 'pirate-who-couldnt-say-arrr',
    title: 'The Pirate Who Couldn’t Say Arrr',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Bea wants to be a pirate captain, but every time she tries a growly ARRR, out comes AWWW, AHHH or ARF! Then a big ship gets stuck, and {name} remembers who answered her ARF.',
    pages: 12,
    load: (): StoryModule => import('./starter/pirate-who-couldnt-say-arrr'),
  },
  {
    id: 'ninja-who-was-too-loud',
    title: 'The Ninja Who Was Too Loud',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Kiko the little red panda loves ninja school, but his sandals squeak, his nose sneezes and pots go CLANG. At Grandmaster Bao’s surprise party, {name} finds the perfect job for the loudest ninja.',
    pages: 12,
    load: (): StoryModule => import('./starter/ninja-who-was-too-loud'),
  },
  {
    id: 'alien-who-came-for-pizza',
    title: 'The Alien Who Came for Pizza',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Zib the little alien smells {name}’s pizza from space and lands in the backyard. He eats the box, wears a slice as a hat, then beams up every pizza on the street! Which button sends them back?',
    pages: 12,
    load: (): StoryModule => import('./starter/alien-who-came-for-pizza'),
  },
  {
    id: 'digger-who-dug-to-the-other-side',
    title: 'The Digger Who Dug to the Other Side of the World',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Scoop the little digger, {name} and Storm try to dig all the way to the other side of the world. Worm weddings, a sleepy mole, a dinosaur bone… and then it gets HOT!',
    pages: 12,
    load: (): StoryModule => import('./starter/digger-who-dug-to-the-other-side'),
  },
  {
    id: 'soccer-ball-that-wouldnt-go-in',
    title: 'The Soccer Ball That Wouldn’t Go In',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At the big game, the ball can talk, and it swerves away from every goal! Into the snacks, up a tree, under Nova’s shirt… until {name} finds out what Bouncy is afraid of.',
    pages: 12,
    load: (): StoryModule => import('./starter/soccer-ball-that-wouldnt-go-in'),
  },
  {
    id: 'dragon-who-only-blew-bubbles',
    title: 'The Dragon Who Only Blew Bubbles',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'All the big dragons blow fire, but Pebble only blows bubbles, and tonight he must light the first lantern! Then the rain comes, and {name} remembers what happened to Grandpa Ember.',
    pages: 12,
    load: (): StoryModule => import('./starter/dragon-who-only-blew-bubbles'),
  },
  {
    id: 'thumbelina-and-the-star-swallow',
    title: 'Thumbelina and the Star Swallow',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'A girl no bigger than a thumb is carried far from home. {name} and Lumi shrink as tiny as acorns to help her, and caring for a hurt swallow leads them all to the stars.',
    pages: 12,
    load: (): StoryModule => import('./starter/thumbelina-and-the-star-swallow'),
  },
  {
    id: 'princess-and-the-star-pea',
    title: 'The Princess and the Star Pea',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'A soggy princess knocks at the moon castle on a stormy night. {name} and Lumi help pile twenty mattresses and twenty quilts on one tiny pea. Will she feel it?',
    pages: 12,
    load: (): StoryModule => import('./starter/princess-and-the-star-pea'),
  },
  {
    id: 'twelve-princesses-who-danced-with-the-stars',
    title: 'The Twelve Princesses Who Danced with the Stars',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'Every morning, twelve princesses have holes in their dancing shoes. {name} and Lumi follow them down a secret stair, through silver, gold and glass forests, to a ballroom of stars.',
    pages: 12,
    load: (): StoryModule => import('./starter/twelve-princesses-who-danced-with-the-stars'),
  },
  {
    id: 'goldilocks-and-the-three-moon-bears',
    title: 'Goldilocks and the Three Moon Bears',
    mood: 'daytime',
    genre: 'fairytales',
    blurb:
      'Too hot, too cold, just right! Goldilocks peeks into the moon bears’ cottage, and {name} helps her do the bravest thing of all when the bears come home.',
    pages: 12,
    load: (): StoryModule => import('./starter/goldilocks-and-the-three-moon-bears'),
  },
  {
    id: 'little-red-and-the-kind-wolf',
    title: 'Little Red and the Kind Wolf',
    mood: 'daytime',
    genre: 'fairytales',
    blurb:
      'Little Red, {name} and Lumi carry a basket to Grandma through the glowing Starwood, and a big gray wolf keeps following them. What big teeth he has! But what are they for?',
    pages: 12,
    load: (): StoryModule => import('./starter/little-red-and-the-kind-wolf'),
  },
  {
    id: 'snow-white-and-rose-red-on-the-snowy-moon',
    title: 'Snow White and Rose Red on the Snowy Moon',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'Two sisters, a gentle bear who knocks on a snowy night, and a grumpy little man who never says thank you. {name} and Lumi learn how kindness can break a spell.',
    pages: 12,
    load: (): StoryModule => import('./starter/snow-white-and-rose-red-on-the-snowy-moon'),
  },
  {
    id: 'shoemaker-and-the-star-elves',
    title: 'The Shoemaker and the Star Elves',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'Every morning, beautiful shoes appear on the shoemaker’s bench. Who is making them? {name} and Lumi hide behind the curtain at midnight and see something tiny slide down a moonbeam.',
    pages: 12,
    load: (): StoryModule => import('./starter/shoemaker-and-the-star-elves'),
  },
  {
    id: 'rumpelstiltskin-and-the-stardust-wheel',
    title: 'Rumpelstiltskin and the Stardust Wheel',
    mood: 'daytime',
    genre: 'fairytales',
    blurb:
      'A boastful miller, a greedy king and a room full of straw! A little man spins it into gold, but then Marigold must guess his name. {name} and Lumi follow his footprints into the woods.',
    pages: 12,
    load: (): StoryModule => import('./starter/rumpelstiltskin-and-the-stardust-wheel'),
  },
  {
    id: 'elsie-and-the-falling-stars',
    title: 'Elsie and the Falling Stars',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'Elsie has very little, but on a cold night she gives her bread, her hat, her coat and her scarf to people who need them more. {name} and Lumi watch what the stars do next.',
    pages: 12,
    load: (): StoryModule => import('./starter/elsie-and-the-falling-stars'),
  },
  {
    id: 'mother-holle-and-the-snow-quilts',
    title: 'Mother Holle and the Snow Quilts',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'Lotte’s spindle falls down the well, and {name}, Lumi and Lotte tumble after it into a meadow above the clouds, where kind Mother Holle shakes her quilts to make it snow.',
    pages: 12,
    load: (): StoryModule => import('./starter/mother-holle-and-the-snow-quilts'),
  },
  {
    id: 'twig-the-little-star-swan',
    title: 'Twig, the Little Star Swan',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'Twig is bigger and grayer than the other ducklings, and he honks instead of quacks. {name} and Lumi go with him to find where he belongs, all the way to glowing Star Lake.',
    pages: 12,
    load: (): StoryModule => import('./starter/twig-the-little-star-swan'),
  },
  {
    id: 'kaguya-the-moon-princess',
    title: 'Kaguya, the Moon Princess',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'In a glowing bamboo stalk, {name}, Lumi and old Taro find a tiny girl made of moonlight. Kaguya grows up loved, but every night she looks up at the moon and sighs.',
    pages: 12,
    load: (): StoryModule => import('./starter/kaguya-the-moon-princess'),
  },
  {
    id: 'weaver-girl-and-the-magpie-bridge',
    title: 'The Weaver Girl and the Magpie Bridge',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb:
      'Mei weaves the sunsets, but she is lonely, until she slides down a rainbow and meets Lang the cowherd. When a river of stars keeps them apart, {name} has an idea with wings.',
    pages: 12,
    load: (): StoryModule => import('./starter/weaver-girl-and-the-magpie-bridge'),
  },
  {
    id: 'unicorn-who-lost-her-sparkle',
    title: 'The Unicorn Who Lost Her Sparkle',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      'On the morning of the Moonlight Parade, Twinkle the unicorn wakes up with no sparkle at all! {name} and Dream search the whole valley, until {name} spots one tiny sparkle and works out where it comes from.',
    pages: 12,
    load: (): StoryModule => import('./starter/unicorn-who-lost-her-sparkle'),
  },
  {
    id: 'littlest-fairy-ballerina',
    title: 'The Littlest Fairy Ballerina',
    mood: 'bedtime',
    genre: 'sparkle',
    blurb:
      'Fern the fairy is dancing in her very first Moonflower Ballet, but what if she forgets her steps? {name} notices a little secret that helps her remember.',
    pages: 12,
    load: (): StoryModule => import('./starter/littlest-fairy-ballerina'),
  },
  {
    id: 'mermaid-sleepover',
    title: 'The Mermaid Sleepover',
    mood: 'bedtime',
    genre: 'sparkle',
    blurb:
      'Coral the mermaid invites {name}, Dream and Nova to a sleepover under the sea, with glitter nails, sponge pillow fights and jellyfish nightlights. Then a giant SNORE shakes the shell house!',
    pages: 12,
    load: (): StoryModule => import('./starter/mermaid-sleepover'),
  },
  {
    id: 'princess-poppys-bakery',
    title: 'Princess Poppy’s Bakery',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      'Princess Poppy wants to bake the fluffiest birthday cake ever, so she adds a whole spoonful of magic Star Yeast instead of a pinch. The cake grows… and grows… and floats away!',
    pages: 12,
    load: (): StoryModule => import('./starter/princess-poppys-bakery'),
  },
  {
    id: 'royal-tea-party-and-the-dragon',
    title: 'The Royal Tea Party and the Dragon',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      'Princess Lily’s perfect tea party gets a surprise guest: Cinder the little dragon, who slurps, sneezes smoke and eats a teacup! Then the tea goes cold, and {name} remembers the toasty crumpets.',
    pages: 12,
    load: (): StoryModule => import('./starter/royal-tea-party-and-the-dragon'),
  },
  {
    id: 'great-unicorn-rainbow-race',
    title: 'The Great Unicorn Rainbow Race',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      'Comet is the fastest unicorn in Cloudmeadow, and she says little Willow will never win the Rainbow Race. So {name} helps Willow practice the tricky Cloud Hops every single day.',
    pages: 12,
    load: (): StoryModule => import('./starter/great-unicorn-rainbow-race'),
  },
  {
    id: 'tooth-fairys-first-night',
    title: 'The Tooth Fairy’s First Night',
    mood: 'bedtime',
    genre: 'sparkle',
    blurb:
      'Tilly is a brand-new tooth fairy, and her very first stop is {name}’s house! A goldfish bowl, a toy drum and a sleepy cat later, she meets the one thing tooth fairies never meet: a child who is still awake.',
    pages: 12,
    load: (): StoryModule => import('./starter/tooth-fairys-first-night'),
  },
  {
    id: 'princess-who-loved-muddy-boots',
    title: 'The Princess Who Loved Muddy Boots',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      'Princess Hazel loves trees, frogs and puddles, not puffy gowns. But at the Royal Ball, the peacock steals the Queen’s crown, and only a muddy-boots princess (and a clever croak from {name}) can save the day.',
    pages: 12,
    load: (): StoryModule => import('./starter/princess-who-loved-muddy-boots'),
  },
  {
    id: 'fairy-who-couldnt-fly-yet',
    title: 'The Fairy Who Couldn’t Fly Yet',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      'All the fairies fly up the Great Oak to the Petal Festival, but Bell’s wings are still small and crinkly. So {name}, Dream and Bell start to climb, and meet a caterpillar who can’t fly yet either.',
    pages: 12,
    load: (): StoryModule => import('./starter/fairy-who-couldnt-fly-yet'),
  },
  {
    id: 'unicorn-hair-salon',
    title: 'The Unicorn Hair Salon',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      '{name} and Nova open a hair salon for unicorns, and the fancy Duchess Fluffington wants the fanciest hairdo ever. Then {name} grabs the wrong bottle, and her mane grows… and grows… and GROWS!',
    pages: 12,
    load: (): StoryModule => import('./starter/unicorn-hair-salon'),
  },
  {
    id: 'snowflake-fairy-ball',
    title: 'The Snowflake Fairy Ball',
    mood: 'bedtime',
    genre: 'sparkle',
    blurb:
      'Wisp the snowflake fairy thinks her snowflake is lopsided, so she hides it in her pocket. Then the North Wind sneezes at the Snowflake Ball, and {name} remembers what is in Wisp’s pocket.',
    pages: 12,
    load: (): StoryModule => import('./starter/snowflake-fairy-ball'),
  },
  {
    id: 'sleepy-unicorn-lullaby',
    title: 'The Sleepy Unicorn’s Lullaby',
    mood: 'bedtime',
    genre: 'sparkle',
    blurb:
      'Moonbeam the baby unicorn can’t sleep, because the stars haven’t come out. Old Hoot the star-lighter is snoring! Then Moonbeam yawns, and {name} notices something magical.',
    pages: 12,
    load: (): StoryModule => import('./starter/sleepy-unicorn-lullaby'),
  },
  {
    id: 'new-year-mess-nobody-could-sweep',
    title: 'The New Year Mess Nobody Could Sweep',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'It’s Lunar New Year at Mei’s house in China, and Lumi has just sneezed flour over everything. But on New Year’s Day, nobody is allowed to sweep, or the good luck gets swept away!',
    pages: 12,
    load: (): StoryModule => import('./starter/new-year-mess-nobody-could-sweep'),
  },
  {
    id: 'soup-that-made-everyone-older',
    title: 'The Soup That Made Everyone a Year Older',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On Seollal, Korean New Year, a bowl of rice cake soup makes you a year older. Min-jun wants to be big enough to play with his cousins, so he asks for more soup. And more. And more!',
    pages: 12,
    load: (): StoryModule => import('./starter/soup-that-made-everyone-older'),
  },
  {
    id: 'carp-streamer-that-wouldnt-swim',
    title: 'The Carp Streamer That Wouldn’t Swim',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On Children’s Day in Japan, fish streamers swim in the wind above every house. But today there’s no wind at all, and Haruto’s brand-new little carp just flops!',
    pages: 12,
    load: (): StoryModule => import('./starter/carp-streamer-that-wouldnt-swim'),
  },
  {
    id: 'square-cake-that-kept-going-round',
    title: 'The Square Cake That Kept Going Round',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'For Tet, Vietnamese New Year, Linh’s family makes square rice cakes wrapped in green leaves. But no matter how hard Linh tries, hers keeps coming out round, and rolling away!',
    pages: 12,
    load: (): StoryModule => import('./starter/square-cake-that-kept-going-round'),
  },
  {
    id: 'little-boat-that-kept-floating-back',
    title: 'The Little Boat That Kept Floating Back',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'On Loy Krathong night in Thailand, families float little flower boats down the river under the full moon. But Ploy’s little boat keeps turning around and floating back to shore. Why?',
    pages: 12,
    load: (): StoryModule => import('./starter/little-boat-that-kept-floating-back'),
  },
  {
    id: 'star-lantern-that-was-too-big',
    title: 'The Star Lantern That Was Too Big',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'In the Philippines, every window glows with a star lantern for Christmas. Paolo and Lolo are making one, but Paolo keeps saying “just a little bit bigger,” until it’s stuck in the door!',
    pages: 12,
    load: (): StoryModule => import('./starter/star-lantern-that-was-too-big'),
  },
  {
    id: 'island-where-everyone-whispered',
    title: 'The Island Where Everyone Whispered',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'On Nyepi, the Day of Silence, the whole island of Bali goes quiet: no cars, no lights, only whispers. It’s the perfect day to be still, until Lumi gets the hiccups!',
    pages: 12,
    load: (): StoryModule => import('./starter/island-where-everyone-whispered'),
  },
  {
    id: 'littlest-rider-at-naadam',
    title: 'The Littlest Rider at Naadam',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At Naadam, Mongolia’s big summer festival, children ride in the horse races! Saraa is ready to race her horse, Tsetseg. There’s just one problem: Tsetseg would much rather eat flowers.',
    pages: 12,
    load: (): StoryModule => import('./starter/littlest-rider-at-naadam'),
  },
  {
    id: 'open-house-with-a-hundred-guests',
    title: 'The Open House With a Hundred Guests',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'It’s Hari Raya, the Eid celebration in Malaysia, and Aisyah’s family is having an open house, where everyone is welcome. More and more guests arrive, until the food runs out!',
    pages: 12,
    load: (): StoryModule => import('./starter/open-house-with-a-hundred-guests'),
  },
  {
    id: 'night-the-drummer-lost-his-voice',
    title: 'The Night the Drummer Lost His Voice',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'During Ramadan in Cairo, Uncle Hassan drums down the street before sunrise, calling each family to wake for breakfast. But tonight he has lost his voice, so Laila and {name} offer to help!',
    pages: 12,
    load: (): StoryModule => import('./starter/night-the-drummer-lost-his-voice'),
  },
  {
    id: 'dreams-cousin-the-moon-rabbit',
    title: 'Dream’s Cousin, the Moon Rabbit',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'Dream has a secret: the rabbit on the moon is her cousin! On the night of the Mid-Autumn Festival, he hops down a moonbeam to visit, and gets lost in a fair full of rabbit lanterns.',
    pages: 12,
    load: (): StoryModule => import('./starter/dreams-cousin-the-moon-rabbit'),
  },
  {
    id: 'pot-that-bubbled-over',
    title: 'The Pot That Bubbled Over',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'It’s Pongal, the harvest festival in South India, and Kavya has one important job: watch the pot of sweet rice. She tries everything to stop it bubbling over. But has she heard the job right?',
    pages: 12,
    load: (): StoryModule => import('./starter/pot-that-bubbled-over'),
  },
  {
    id: 'goat-who-ate-the-flower-carpet',
    title: 'The Goat Who Ate the Flower Carpet',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'For Onam in Kerala, India, Anjali’s family has made a beautiful carpet of flowers to welcome a kind old king. Then Bella the goat wanders in, and starts eating it!',
    pages: 12,
    load: (): StoryModule => import('./starter/goat-who-ate-the-flower-carpet'),
  },
  {
    id: 'dandiya-sticks-that-danced-away',
    title: 'The Dandiya Sticks That Danced Away',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'It’s Navratri in Gujarat, India: nine nights of twirling, clicking, spinning dances! Riya can’t wait to dance with her painted dandiya sticks. But when the music starts, they’ve disappeared!',
    pages: 12,
    load: (): StoryModule => import('./starter/dandiya-sticks-that-danced-away'),
  },
  {
    id: 'kitchen-with-room-for-everyone',
    title: 'The Kitchen With Room for Everyone',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'For Vaisakhi, the harvest festival in Punjab, Simran’s family helps in a big free kitchen where anyone can eat. {name} is making the flatbreads. But they keep coming out as stars, ducks and dinosaurs!',
    pages: 12,
    load: (): StoryModule => import('./starter/kitchen-with-room-for-everyone'),
  },
  {
    id: 'day-the-dogs-wore-flowers',
    title: 'The Day the Dogs Wore Flowers',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'During Tihar in Nepal, there’s a whole day for thanking dogs, with flower necklaces and treats! Sujan has made a marigold necklace for his dog, Kalu. But Kalu is nowhere to be found.',
    pages: 12,
    load: (): StoryModule => import('./starter/day-the-dogs-wore-flowers'),
  },
  {
    id: 'rakhi-that-rolled-away',
    title: 'The Rakhi That Rolled Away',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On Raksha Bandhan in India, sisters tie a special bracelet on their brothers’ wrists. Aanya made a sparkly one for her brother, but it rolls away, right into the hands of a cheeky monkey!',
    pages: 12,
    load: (): StoryModule => import('./starter/rakhi-that-rolled-away'),
  },
  {
    id: 'goldfish-and-the-seven-s',
    title: 'The Goldfish and the Seven S’s',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'For Nowruz, the Persian New Year, Darya’s family sets a table with seven special things that start with S. The New Year begins in minutes, and Lumi has just eaten the apple!',
    pages: 12,
    load: (): StoryModule => import('./starter/goldfish-and-the-seven-s'),
  },
  {
    id: 'day-the-children-ran-the-country',
    title: 'The Day the Children Ran the Country',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On Children’s Day in Turkey, kids take charge! Elif is mayor for the day, and her first rule is a silly one: everyone must carry an umbrella. Then the big dance show meets a big rain cloud.',
    pages: 12,
    load: (): StoryModule => import('./starter/day-the-children-ran-the-country'),
  },
  {
    id: 'lost-slipper-in-the-market',
    title: 'The Lost Slipper in the Market',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'In the busy market of Marrakech, in Morocco, Amina gets brand-new pointy yellow slippers. Then a donkey cart bumps past, and one slipper vanishes into the twisty streets!',
    pages: 12,
    load: (): StoryModule => import('./starter/lost-slipper-in-the-market'),
  },
  {
    id: 'kinara-candle-that-went-missing',
    title: 'The Kinara Candle That Went Missing',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'It’s Kwanzaa, and every night Zuri’s family lights one more candle on the kinara. But on the night of the big feast, the red candle has vanished!',
    pages: 12,
    load: (): StoryModule => import('./starter/kinara-candle-that-went-missing'),
  },
  {
    id: 'oh-no-wheres-my-dreidel',
    title: 'Oh No, Where’s My Dreidel?',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      '{name} is spending Hanukkah with Noa’s family in Jerusalem, and has brought a special dreidel from home. But when it’s time to play, the dreidel is gone!',
    pages: 12,
    load: (): StoryModule => import('./starter/oh-no-wheres-my-dreidel'),
  },
  {
    id: 'great-afikoman-hide-and-seek',
    title: 'The Great Afikoman Hide-and-Seek',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At the Passover seder, Grandpa hides a piece of matzah called the afikoman, and the children search for it. But this year, Grandpa hid it so well that even he can’t remember where!',
    pages: 12,
    load: (): StoryModule => import('./starter/great-afikoman-hide-and-seek'),
  },
  {
    id: 'hut-with-a-roof-of-stars',
    title: 'The Hut With a Roof of Stars',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'For Sukkot, Eli’s family has built a little hut in the garden with a roof of leafy branches, and tonight the children are sleeping in it! But the roof is too leafy to see the stars, and something is rustling outside.',
    pages: 12,
    load: (): StoryModule => import('./starter/hut-with-a-roof-of-stars'),
  },
  {
    id: 'kente-cloth-pattern-puzzle',
    title: 'The Kente Cloth Pattern Puzzle',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'In Ghana, Kwame’s grandpa weaves bright strips of kente cloth for the Independence Day parade. Then Lumi chases a butterfly across them, and now the strips are all mixed up!',
    pages: 12,
    load: (): StoryModule => import('./starter/kente-cloth-pattern-puzzle'),
  },
  {
    id: 'yam-too-big-to-carry',
    title: 'The Yam Too Big to Carry',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'It’s the New Yam Festival in Nigeria, and Grandpa has grown the biggest yam ever, as long as a canoe! There’s just one problem: it won’t fit through the gate.',
    pages: 12,
    load: (): StoryModule => import('./starter/yam-too-big-to-carry'),
  },
  {
    id: 'yellow-flowers-of-new-year',
    title: 'The Yellow Flowers of New Year',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'In Ethiopia, New Year comes in September, when yellow daisies cover the hills. Selam wants a big bunch for Grandma, but the flowers in her garden just won’t open!',
    pages: 12,
    load: (): StoryModule => import('./starter/yellow-flowers-of-new-year'),
  },
  {
    id: 'house-that-wanted-patterns',
    title: 'The House That Wanted Patterns',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'In Thandi’s Ndebele village in South Africa, houses are painted with bright, bold patterns. Thandi has drawn her own design in chalk, but overnight the rain washes it all away!',
    pages: 12,
    load: (): StoryModule => import('./starter/house-that-wanted-patterns'),
  },
  {
    id: 'marigold-path',
    title: 'The Marigold Path',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'For Día de los Muertos in Mexico, Sofía’s family remembers Great-Grandma Rosa with photos, candles and stories. But the wind keeps blowing away their path of orange marigold petals.',
    pages: 12,
    load: (): StoryModule => import('./starter/marigold-path'),
  },
  {
    id: 'pinata-that-wouldnt-open',
    title: 'The Piñata That Wouldn’t Open',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At Las Posadas in Mexico, Diego’s neighbors sing from door to door with candles. Then everyone swings at Abuela’s giant star piñata, but it just won’t open!',
    pages: 12,
    load: (): StoryModule => import('./starter/pinata-that-wouldnt-open'),
  },
  {
    id: 'kite-as-big-as-a-house',
    title: 'The Kite as Big as a House',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'In Guatemala, Ana’s town builds giant kites to remember loved ones. Ana wants to fly her own little kite to say hello to Grandpa, but it keeps flopping down.',
    pages: 12,
    load: (): StoryModule => import('./starter/kite-as-big-as-a-house'),
  },
  {
    id: 'fair-of-tiny-wishes',
    title: 'The Fair of Tiny Wishes',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At the Alasitas fair in Bolivia, people buy tiny things for their big wishes. Wara picks a tiny sugar bakery for her mamá, then drops it in a crowd full of tiny things.',
    pages: 12,
    load: (): StoryModule => import('./starter/fair-of-tiny-wishes'),
  },
  {
    id: 'potato-who-wanted-to-be-special',
    title: 'The Potato Who Wanted to Be Special',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At a potato fair high in the mountains of Peru, Killa’s little potato Papita looks plain and lumpy next to all the fancy ones. But Papita has a surprise inside.',
    pages: 12,
    load: (): StoryModule => import('./starter/potato-who-wanted-to-be-special'),
  },
  {
    id: 'square-dance-in-straw-hats',
    title: 'The Square Dance in Straw Hats',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At Festa Junina in Brazil, Lucas leads the big square dance in Grandpa’s straw hat. But the hat is much too big, and soon the whole line is in a giggly tangle.',
    pages: 12,
    load: (): StoryModule => import('./starter/square-dance-in-straw-hats'),
  },
  {
    id: 'steel-drum-that-played-backwards',
    title: 'The Steel Drum That Played Backwards',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At Carnival in Trinidad, Devon plays his steel drum in the parade for the first time. But his song comes out backwards, and soon the whole parade is dancing backwards too!',
    pages: 12,
    load: (): StoryModule => import('./starter/steel-drum-that-played-backwards'),
  },
  {
    id: 'midnight-song-surprise',
    title: 'The Midnight Song Surprise',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'At Christmastime in Puerto Rico, Javier’s family sneaks out at night to surprise Abuela Carmen with a song. But Abuela is so fast asleep that she won’t wake up!',
    pages: 12,
    load: (): StoryModule => import('./starter/midnight-song-surprise'),
  },
  {
    id: 'soup-that-means-freedom',
    title: 'The Soup That Means Freedom',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On New Year’s Day in Haiti, everyone eats pumpkin soup to celebrate freedom. Nadège carries a big pot to Grand-mère on a bumpy bus, but the lid won’t stay on!',
    pages: 12,
    load: (): StoryModule => import('./starter/soup-that-means-freedom'),
  },
  {
    id: 'juneteenth-picnic-parade',
    title: 'The Juneteenth Picnic Parade',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On Juneteenth, Jada pulls a wagon at the front of the parade, carrying the flag and a big red velvet cake. But the wagon squeaks so loudly that the dogs start to howl!',
    pages: 12,
    load: (): StoryModule => import('./starter/juneteenth-picnic-parade'),
  },
  {
    id: 'jingle-dress-dance',
    title: 'The Jingle Dress Dance',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At a powwow, Mia will dance the Ojibwe jingle dress dance for the first time, in the dress her grandma made. But one little silver cone has gone missing!',
    pages: 12,
    load: (): StoryModule => import('./starter/jingle-dress-dance'),
  },
  {
    id: 'maple-taffy-on-the-snow',
    title: 'Maple Taffy on the Snow',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At a sugar shack in Quebec, Félix can’t wait to make maple taffy by pouring hot syrup on snow. But it’s the first warm day of spring, and all the snow has melted!',
    pages: 12,
    load: (): StoryModule => import('./starter/maple-taffy-on-the-snow'),
  },
  {
    id: 'lei-day-flower-chase',
    title: 'The Lei Day Flower Chase',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On Lei Day in Hawaii, Leilani makes a flower lei for her grandma, Tūtū. But as she runs to give it, the flowers drop off one by one!',
    pages: 12,
    load: (): StoryModule => import('./starter/lei-day-flower-chase'),
  },
  {
    id: 'night-the-matariki-stars-came-back',
    title: 'The Night the Matariki Stars Came Back',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'For Matariki, the Māori New Year in New Zealand, Aroha and Koro climb a hill before sunrise to greet a little group of stars. But the sky is full of stars. Which ones are Matariki?',
    pages: 12,
    load: (): StoryModule => import('./starter/night-the-matariki-stars-came-back'),
  },
  {
    id: 'first-foot-at-midnight',
    title: 'First Foot at Midnight',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'At Hogmanay in Scotland, Isla gets to be Granny’s first visitor of the new year, right after midnight. But every clock in the house says a different time!',
    pages: 12,
    load: (): StoryModule => import('./starter/first-foot-at-midnight'),
  },
  {
    id: 'dancing-shoes-that-clicked-too-loud',
    title: 'The Dancing Shoes That Clicked Too Loud',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On Saint Patrick’s Day in Ireland, Niamh dances a light, quiet reel at the village hall. But her shoes go CLICK, CLACK so loudly that everyone gets mixed up!',
    pages: 12,
    load: (): StoryModule => import('./starter/dancing-shoes-that-clicked-too-loud'),
  },
  {
    id: 'bean-in-the-kings-cake',
    title: 'The Bean in the Kings’ Cake',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On Three Kings Day in Spain, Lucía’s family shares a ring cake with a tiny king hidden inside. But they cut the whole cake into crumbs, and nobody can find the little king!',
    pages: 12,
    load: (): StoryModule => import('./starter/bean-in-the-kings-cake'),
  },
  {
    id: 'day-the-whole-city-played-music',
    title: 'The Day the Whole City Played Music',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At the Fête de la Musique in France, the whole city plays music in the streets. But Chloé’s little band can’t be heard, because every band is playing a different song!',
    pages: 12,
    load: (): StoryModule => import('./starter/day-the-whole-city-played-music'),
  },
  {
    id: 'kind-old-lady-with-the-broom',
    title: 'The Kind Old Lady With the Broom',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'In Italy, La Befana flies on her broom on the night of January 5 to fill children’s stockings. But Giulia’s new apartment has no chimney. How will she get in?',
    pages: 12,
    load: (): StoryModule => import('./starter/kind-old-lady-with-the-broom'),
  },
  {
    id: 'everything-turned-orange',
    title: 'The Day Everything Turned Orange',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On King’s Day in the Netherlands, everything turns orange! Daan tries the game where you bite a swinging cake with no hands, but the cake keeps getting away.',
    pages: 12,
    load: (): StoryModule => import('./starter/everything-turned-orange'),
  },
  {
    id: 'crown-of-candles',
    title: 'The Crown of Candles',
    mood: 'bedtime',
    genre: 'cultures',
    blurb:
      'On Lucia Day in Sweden, Astrid leads the singers in a crown of candle lights to bring light into the dark. But in the middle of the dark hall, her crown blinks out!',
    pages: 12,
    load: (): StoryModule => import('./starter/crown-of-candles'),
  },
  {
    id: 'egg-that-needed-one-more-color',
    title: 'The Egg That Needed One More Color',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'In Ukraine, Oksana makes her first pysanka, a painted egg, with her grandma. She keeps adding one more color, until the whole egg turns black!',
    pages: 12,
    load: (): StoryModule => import('./starter/egg-that-needed-one-more-color'),
  },
  {
    id: 'week-of-a-hundred-pancakes',
    title: 'The Week of a Hundred Pancakes',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At Maslenitsa, the pancake week that says goodbye to winter, Masha wants to make a hundred pancakes for her whole street. But every pancake sticks, rips or flies away!',
    pages: 12,
    load: (): StoryModule => import('./starter/week-of-a-hundred-pancakes'),
  },
  {
    id: 'walrus-who-hid-the-last-page',
    title: 'The Walrus Who Hid the Last Page',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Wally the walrus begs {name} NOT to reach the last page, because last pages mean the fun is over. Fish-crate walls, sticky kelp jam and a very wobbly sign later, the last page holds a surprise.',
    pages: 12,
    load: (): StoryModule => import('./starter/walrus-who-hid-the-last-page'),
  },
  {
    id: 'this-book-is-not-sleepy',
    title: 'This Book Is Not Sleepy',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'This book is wide awake and wants to party! Only {name} can calm it down, with a yawn, a whisper, a soft pat and some very slow counting.',
    pages: 12,
    load: (): StoryModule => import('./starter/this-book-is-not-sleepy'),
  },
  {
    id: 'bop-and-bean-share-an-umbrella',
    title: 'Bop and Bean Share One Umbrella',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Tall heron Bop hates getting wet. Round toad Bean loves rain more than anything. They have one umbrella and a long walk to Wimble Pond, until {name} has an idea.',
    pages: 12,
    load: (): StoryModule => import('./starter/bop-and-bean-share-an-umbrella'),
  },
  {
    id: 'gecko-wants-a-turn',
    title: 'Gecko Wants a Turn',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Fig the gecko wants the tire swing RIGHT NOW, and begs, bargains and does a very dramatic flop to get it. Then {name} brings out a little sand timer, and waiting turns into the funny part.',
    pages: 12,
    load: (): StoryModule => import('./starter/gecko-wants-a-turn'),
  },
  {
    id: 'pip-and-tuba-plan-a-surprise',
    title: 'Pippa and Tuba Plan a Surprise',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Tiny, loud Pippa the mouse and huge, quiet Tuba the hippo plan a secret surprise for Lumi’s birthday, with {name} as lookout. But Pippa cannot whisper, and Tuba cannot hide.',
    pages: 12,
    load: (): StoryModule => import('./starter/pip-and-tuba-plan-a-surprise'),
  },
  {
    id: 'please-dont-wake-the-moon-giant',
    title: 'Please Don’t Wake the Moon Giant',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      '{name}’s slipper has flown up to the sleeping Moon Giant. Whisper every page, shush a squeaky comet and help Luna the star pup hold in a sneeze as you tiptoe across the stars to get it back.',
    pages: 12,
    load: (): StoryModule => import('./starter/please-dont-wake-the-moon-giant'),
  },
  {
    id: 'word-that-wouldnt-stay-put',
    title: 'The Word That Wouldn’t Stay Put',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'A very sensible book makes {name} read one silly word out loud, and BLORP jumps off the page! Soon the cat, the toaster and the teapot are all saying it.',
    pages: 12,
    load: (): StoryModule => import('./starter/word-that-wouldnt-stay-put'),
  },
  {
    id: 'moose-is-not-ready',
    title: 'Moose Is Not Ready',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'It’s Big Jump Day at Bramblewick Pond. Burr the porcupine is READY for everything. Moose is not ready for anything. {name} shows Moose how one small step at a time can become the biggest splash ever.',
    pages: 12,
    load: (): StoryModule => import('./starter/moose-is-not-ready'),
  },
  {
    id: 'marble-who-needed-a-tilt',
    title: 'The Marble Who Needed a Tilt',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Mibs, a very polite little marble, is lost on the page. {name} tilts, taps and gently shakes the book to roll Mibs home, counting every bounce on the way.',
    pages: 12,
    load: (): StoryModule => import('./starter/marble-who-needed-a-tilt'),
  },
  {
    id: 'two-snails-disagree',
    title: 'Two Snails Disagree',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Pim says over the rock is fastest. Poppet says around it. So the two snails race to the big strawberry, very, very slowly, with {name} as the judge.',
    pages: 12,
    load: (): StoryModule => import('./starter/two-snails-disagree'),
  },
  {
    id: 'pebble-crab-and-the-echo-shell',
    title: 'The Pebble Crab and the Echo Shell',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Tiny crab Nib finds a curly shell that makes his voice sound enormous, and soon the greedy gulls, a sly seal and a boastful lobster all think a sea giant is guarding his plum. Shout the big, deep chorus with {name}!',
    pages: 12,
    load: (): StoryModule => import('./starter/pebble-crab-and-the-echo-shell'),
  },
  {
    id: 'who-else-fits-in-the-teacup-boat',
    title: 'Who Else Fits in the Teacup Boat?',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      '{name} sails a giant teacup down a lazy river, and a wriggly frog, a goose with far too many buns, a knitting sheep and a very, very polite bear all ask the same question: “Is there room for one more?”',
    pages: 12,
    load: (): StoryModule => import('./starter/who-else-fits-in-the-teacup-boat'),
  },
  {
    id: 'snail-who-rode-a-comet',
    title: 'The Snail Who Rode a Comet',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'Shelby the snail stops to look at everything, which drives a show-off comet bananas, until her slow silver trail is the only way out of a giant pink star cloud. A lilting space voyage for {name} and Luna.',
    pages: 12,
    load: (): StoryModule => import('./starter/snail-who-rode-a-comet'),
  },
  {
    id: 'lost-leaf-boat',
    title: 'The Lost Leaf Boat',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Dot the ladybug can nap anywhere, and today she naps right off the bank on a maple-leaf boat. {name} and Lumi follow her down the brook, from humming summer meadow into a wood turning red and gold.',
    pages: 12,
    load: (): StoryModule => import('./starter/lost-leaf-boat'),
  },
  {
    id: 'witch-who-sneezed-spells',
    title: 'The Witch Who Sneezed Spells',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Kind witch Wenna insists she is FINE, but every sneeze turns something wrong: a purple cat, a noodle broom, a pudding pond. Shout “A-a-a-CHOO! Oh, what will she do?” until {name} spots where all those sneezes are going.',
    pages: 12,
    load: (): StoryModule => import('./starter/witch-who-sneezed-spells'),
  },
  {
    id: 'owl-who-lost-her-hoot',
    title: 'The Owl Who Lost Her Hoot',
    mood: 'bedtime',
    genre: 'mysteries',
    blurb:
      'Forgetful old Orla wakes up and her hoot is gone! {name} and Luna follow clues through the night wood, asking the crickets, the moths and the river, until a soft echo gives the secret away.',
    pages: 12,
    load: (): StoryModule => import('./starter/owl-who-lost-her-hoot'),
  },
  {
    id: 'hungry-rumble-in-the-wood',
    title: 'The Hungry Rumble in the Wood',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'A huge RUMBLE-GRUMBLE shakes Thistledown Wood, and by the time the story has gone round, the monster has spiky ears, a trumpet nose and a drum for a tummy. {name} grabs a notebook and follows the real clues.',
    pages: 12,
    load: (): StoryModule => import('./starter/hungry-rumble-in-the-wood'),
  },
  {
    id: 'tiptoe-through-the-sleeping-town',
    title: 'Tiptoe Through the Sleeping Town',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'A moth-chasing kitten turns up on the doorstep, and {name} and Luna must carry her home through a town that is fast asleep. Whisper the chorus together: “We can’t be loud, we’ll tiptoe through.”',
    pages: 12,
    load: (): StoryModule => import('./starter/tiptoe-through-the-sleeping-town'),
  },
  {
    id: 'monster-who-was-scared-of-kids',
    title: 'The Monster Who Was Scared of Kids',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Grumbo, the very tidy monster under the slide, is terrified of kids: too loud, too sticky, too many! His scariest faces only make them say “Awww!” until {name} notices what Grumbo is really feeling.',
    pages: 12,
    load: (): StoryModule => import('./starter/monster-who-was-scared-of-kids'),
  },
  {
    id: 'whale-who-wanted-legs',
    title: 'The Whale Who Wanted Legs',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Wilma the whale never does anything halfway, so when she wants legs to visit the Fizzlewick Fair, the stilts go sproing, the skates go zoom and the wagon goes SPLOOSH. Then {name} sees what that splash can do.',
    pages: 12,
    load: (): StoryModule => import('./starter/whale-who-wanted-legs'),
  },
  {
    id: 'zibble-zabble-zoo',
    title: 'The Zibble-Zabble Zoo',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Keeper {name} runs a zoo of wonderfully odd creatures on Higgle Hill, but the tiny Zibble is missing! Follow the teeny socks, the empty jam jar and a kazoo-ish zee-zee-zoo to the answer.',
    pages: 12,
    load: (): StoryModule => import('./starter/zibble-zabble-zoo'),
  },
  {
    id: 'hats-on-a-hippo',
    title: 'Hats on a Hippo',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Hildy the hippo needs the perfect hat for the Muddleby parade, but every hat is too tall, too small or too full of bees. So she wears them all, and the tower of hats sways down Puddle Street, until {name} has a breezy idea.',
    pages: 12,
    load: (): StoryModule => import('./starter/hats-on-a-hippo'),
  },
  {
    id: 'what-will-the-wumbleberry-be',
    title: 'What Will the Wumbleberry Be?',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      '{name} plants a stripy seed from Nana’s button tin. On Monday it sprouts, on Tuesday it giggles at the neighbor’s jokes, on Wednesday it grows tiny hats, and the whole street guesses what it will be.',
    pages: 12,
    load: (): StoryModule => import('./starter/what-will-the-wumbleberry-be'),
  },
  {
    id: 'try-it-tib',
    title: 'Try It, Tib!',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Tib the troll eats only beige, and keeps his bridge spotless. {name} offers him rainbow soup in a mug, on a rug, on a log with a frog, even on a kite, and every “NO!” makes a bigger splash.',
    pages: 12,
    load: (): StoryModule => import('./starter/try-it-tib'),
  },
  {
    id: 'road-that-went-every-way',
    title: 'The Road That Went Every Way',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'At the end of the street, {name} finds a thousand roads: up a rainbow, under the sea, through a forest of pencils. Some are bumpy, one is lonely, one goes round in circles, and when a road runs out, {name} draws the next bit.',
    pages: 12,
    load: (): StoryModule => import('./starter/road-that-went-every-way'),
  },
  {
    id: 'socks-have-something-to-say',
    title: 'The Socks Have Something to Say',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      '{name} finds letters in the sock drawer! Lefty misses Righty, Fluffy Bedsock dreams of grass, Holey Sock is sorry about everything, and Party Sock wants MORE PARTIES!!! Can {name} answer every wish?',
    pages: 12,
    load: (): StoryModule => import('./starter/socks-have-something-to-say'),
  },
  {
    id: 'dear-moon-love-night-light',
    title: 'Dear Moon, Love Night-Light',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'A worried little lighthouse night-light writes to the Moon: am I doing a good job? Luna the star pup carries the letters back and forth, and the Moon sends gentle tips, until {name} shows the little light what it lights best.',
    pages: 12,
    load: (): StoryModule => import('./starter/dear-moon-love-night-light'),
  },
  {
    id: 'toys-went-on-strike',
    title: 'The Toys Went on Strike',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      '{name} wakes up to signs on the toy box: the toys are ON STRIKE! Teddy is tired of tea parties, the blocks want to be a rocket, the ball is tired of the dog, and the train is tired of circles. Time for a new play plan.',
    pages: 12,
    load: (): StoryModule => import('./starter/toys-went-on-strike'),
  },
  {
    id: 'postcards-from-a-runaway-kite',
    title: 'Postcards From a Runaway Kite',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      '{name}’s red kite blows away and starts sending postcards: from the Great Wall of China, a Kenyan grassland, the Amazon and Antarctica. It’s having a wonderful time, but it keeps turning left, and it misses home.',
    pages: 12,
    load: (): StoryModule => import('./starter/postcards-from-a-runaway-kite'),
  },
  {
    id: 'vegetables-wrote-a-complaint',
    title: 'The Vegetables Wrote a Complaint',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Under {name}’s dinner plate: OFFICIAL COMPLAINTS. Broccoli is not a tree, Carrot wants to be LOUDER, a tiny Pea is lonely, and Mashed Potato has no complaints at all. Time to throw a party on the plate.',
    pages: 12,
    load: (): StoryModule => import('./starter/vegetables-wrote-a-complaint'),
  },
  {
    id: 'very-rude-rutabaga',
    title: 'I Am a Very Rude Rutabaga',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'A lumpy rutabaga at the Saturday market admits it is rude: it cuts in line and rolls on toes. Then {name} smiles at it anyway, and it starts practicing the hardest word there is.',
    pages: 12,
    load: (): StoryModule => import('./starter/very-rude-rutabaga'),
  },
  {
    id: 'bossy-bagel',
    title: 'The Bossy Bagel',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'A sesame bagel bosses the whole Sunday breakfast table until jam is on the lampshade and toast is in the fruit bowl. {name} has a better plan: everyone picks one thing.',
    pages: 12,
    load: (): StoryModule => import('./starter/bossy-bagel'),
  },
  {
    id: 'sour-little-lemon',
    title: 'The Sour Little Lemon',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'A lemon in {name}’s fruit bowl feels green with envy of the sweet strawberries, and tries everything to be sweet. Then {name}’s lemonade stand needs exactly what only a lemon knows.',
    pages: 12,
    load: (): StoryModule => import('./starter/sour-little-lemon'),
  },
  {
    id: 'brave-little-pea',
    title: 'I Am a Brave Little Pea (Mostly)',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'The smallest pea on {name}’s dinner plate tells the tale of its great escape over Mashed Potato Mountain and across the Gravy River, all the way to the garden.',
    pages: 12,
    load: (): StoryModule => import('./starter/brave-little-pea'),
  },
  {
    id: 'muffin-who-bragged',
    title: 'The Muffin Who Bragged',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'A blueberry muffin brags that it is the best in the bakery, with the tallest top. But when its fluffed-up top sends it tumbling, the plain rolls it called boring and {name} come to the rescue.',
    pages: 12,
    load: (): StoryModule => import('./starter/muffin-who-bragged'),
  },
  {
    id: 'everything-about-moon-moles',
    title: 'Everything You Need to Know About Moon Moles',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Moon moles love pancakes and pancake hats, but you must NEVER give them maple syrup. So of course, at {name}’s pancake party, somebody does.',
    pages: 12,
    load: (): StoryModule => import('./starter/everything-about-moon-moles'),
  },
  {
    id: 'pterodactyl-who-only-ate-circles',
    title: 'The Pterodactyl Who Only Ate Circles',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Pepper the pterodactyl eats only round things: pizzas, pancakes, doughnuts and, one day at noon, the town clock! {name} climbs the hill with a lunchbox full of new shapes.',
    pages: 12,
    load: (): StoryModule => import('./starter/pterodactyl-who-only-ate-circles'),
  },
  {
    id: 'never-feed-a-cloud-a-pickle',
    title: 'Never Feed a Cloud a Pickle',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Rule Three of cloud-keeping: never feed a cloud a pickle. But {name}’s nosy pet cloud, Puff, sniffs the picnic pickle jar, and soon it’s raining pickles all over the park!',
    pages: 12,
    load: (): StoryModule => import('./starter/never-feed-a-cloud-a-pickle'),
  },
  {
    id: 'how-to-throw-a-porcupine-party',
    title: 'How to Throw a Party for a Porcupine',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Step 1: balloons (POP). Step 2: hugs (OUCH). Every step of the party guide goes wrong for Bristle the porcupine, until {name} rewrites the steps with her.',
    pages: 12,
    load: (): StoryModule => import('./starter/how-to-throw-a-porcupine-party'),
  },
  {
    id: 'how-to-catch-a-falling-star',
    title: 'How to Catch a Falling Star',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'A bedtime guide to catching a falling star, with nets, pillows and tiptoes. But {name} and Luna discover the little star doesn’t want to be caught. It wants to be hummed to sleep.',
    pages: 12,
    load: (): StoryModule => import('./starter/how-to-catch-a-falling-star'),
  },
  {
    id: 'monday-seed-sunday-sunflower',
    title: 'Monday Seed, Sunday Sunflower',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Day by day, {name} looks after one stripy seed, from Monday’s planting to Sunday’s giant sunflower, learning why roots go down and why leaves love the sun. And what about that hungry squirrel?',
    pages: 12,
    load: (): StoryModule => import('./starter/monday-seed-sunday-sunflower'),
  },
  {
    id: 'seven-days-of-snacks-for-a-snail',
    title: 'Seven Days of Snacks for a Snail',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Monday, one lettuce leaf. Tuesday, two strawberries. By Saturday, Sir Slowly the very polite snail is nibbling party hats and socks! Can {name} find the one snack that makes everything splendid?',
    pages: 12,
    load: (): StoryModule => import('./starter/seven-days-of-snacks-for-a-snail'),
  },
  {
    id: 'ten-moons-sleeping',
    title: 'Ten Little Moons Go to Sleep',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Ten little moons are bouncing on a cloud bed, and nobody wants to sleep! {name} and Luna count them down, one sleepy moon at a time, until the last little moon sings goodnight.',
    pages: 12,
    load: (): StoryModule => import('./starter/ten-moons-sleeping'),
  },
  {
    id: 'tadpoles-big-week',
    title: 'The Tadpole’s Big Week',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Tadwick the tadpole is growing legs, gulping air and losing his tail, and he’s sure he’s turning into a kangaroo, a balloon or a table! {name} is there every day of his big week to tell him why, and that every change is taking him somewhere good.',
    pages: 12,
    load: (): StoryModule => import('./starter/tadpoles-big-week'),
  },
  {
    id: 'puppy-who-counted-everything',
    title: 'The Puppy Who Counted Everything',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'One nose, two shoes, three bones, four snores! Tally the puppy counts everything, until a hundred bubbles make the whole list topple. {name} shows Tally that some things are just for enjoying.',
    pages: 12,
    load: (): StoryModule => import('./starter/puppy-who-counted-everything'),
  },
  {
    id: 'goodnight-spaceship',
    title: 'Goodnight, Spaceship',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Aboard the cozy little spaceship Snug, {name} and Luna say goodnight to everything: the round window, the green planet, the floating water bubble. But tidy robot Dustpan can’t power down while one stripy sock is floating free!',
    pages: 12,
    load: (): StoryModule => import('./starter/goodnight-spaceship'),
  },
  {
    id: 'goodnight-playground',
    title: 'Goodnight, Playground',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'At sunset, the Hollyhock Street playground gets ready for bed, but the show-off slide wants one last whoosh, and a forgotten red mitten sets the swings swaying. {name} helps tuck in every swing, sandbox and seesaw. Shh, goodnight, sleep tight.',
    pages: 12,
    load: (): StoryModule => import('./starter/goodnight-playground'),
  },
  {
    id: 'i-love-you-more-than-moon-pie',
    title: 'I Love You More Than Moonberry Pie',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'At a sleepover, {name} and Nana play the bedtime game of who loves who more: as big as a whale, as tall as a giraffe, as many as the sprinkles on Nana’s moonberry pie. But Nana really hates to lose, and {name} has one last, unbeatable idea.',
    pages: 12,
    load: (): StoryModule => import('./starter/i-love-you-more-than-moon-pie'),
  },
  {
    id: 'glow-that-stretches',
    title: 'The Glow That Stretches All the Way',
    mood: 'bedtime',
    genre: 'feelings',
    blurb:
      'On a first night away at Grandma’s house, {name} feels very far from home, until Luna shows {name} a golden glow that stretches from heart to heart, over rivers and mountains, all the way to the moon.',
    pages: 12,
    load: (): StoryModule => import('./starter/glow-that-stretches'),
  },
  {
    id: 'hurry-up-moonbeam',
    title: 'Hurry Up, Moonbeam!',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Baby owl Bobbin is tucked in, but Mama Owl is out fetching a moonbeam for his night-light, and she’s taking SO long. {name} keeps Bobbin company with a slow-breathing trick, while everyone shouts, “Hurry up, Moonbeam, hurry up home!”',
    pages: 12,
    load: (): StoryModule => import('./starter/hurry-up-moonbeam'),
  },
  {
    id: 'night-night-noisy-farm',
    title: 'Night-Night, Noisy Farm',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      '“Sleepy Cow, sleepy Cow, what do you hear?” One by one the animals of Hollyhock Farm hear each other getting ready for bed, quieter and quieter, until Owl hears {name} saying goodnight… and one small peep. (Hen has counted her chicks nine times. She keeps getting five.)',
    pages: 12,
    load: (): StoryModule => import('./starter/night-night-noisy-farm'),
  },
  {
    id: 'pajama-parade',
    title: 'The Pajama Parade',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Dad in stripes, Nova the cat in a nightcap, Teddy in polka dots: {name} leads the whole house in a marching, wiggling Pajama Parade that gets slower and slower… all the way to bed.',
    pages: 12,
    load: (): StoryModule => import('./starter/pajama-parade'),
  },
  {
    id: 'goat-is-fine-really',
    title: 'Goat Is Fine. Really.',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Goat is fine. Totally fine. Duck says smile, Pig says jump in the mud, Bee says dance, and the little grey cloud over Goat just gets bigger. Then {name} sits down and says the one thing nobody else did.',
    pages: 12,
    load: (): StoryModule => import('./starter/goat-is-fine-really'),
  },
  {
    id: 'feelings-jar-mix-up',
    title: 'The Feelings Jar Mix-Up',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Dream the bunny labels everything, especially her five glowing feelings jars, until one dandelion sneeze swirls them into a muddy rainbow. {name} sings the sorting song and names each feeling, one by one.',
    pages: 12,
    load: (): StoryModule => import('./starter/feelings-jar-mix-up'),
  },
  {
    id: 'nobody-fixed-it',
    title: 'Nobody Fixed It, and That Was Okay',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'A quiet wave takes {name}’s sand palace. Lumi wants to fix it, Nova wants to laugh, Gully the seagull wants chips. Then Pell, the slowest turtle on the beach, arrives late and simply sits and listens.',
    pages: 12,
    load: (): StoryModule => import('./starter/nobody-fixed-it'),
  },
  {
    id: 'worry-that-grew-wings',
    title: 'The Little Worry That Grew Wings',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'In the toe of a new school shoe, {name} finds a tiny grey moth of a worry. Hidden away, it grows wings and follows {name} everywhere, bigger and greyer, until a talk on Nana’s porch swing shrinks it to a speck of gold.',
    pages: 12,
    load: (): StoryModule => import('./starter/worry-that-grew-wings'),
  },
  {
    id: 'sorry-sandwich',
    title: 'The Sorry Sandwich',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'A tug-of-war over the red truck pops its wobbly wheel off, and {name} and best friend Teo stomp off in opposite directions. Back home, Dad has an idea: a sorry sandwich. Pickles optional.',
    pages: 12,
    load: (): StoryModule => import('./starter/sorry-sandwich'),
  },
  {
    id: 'jelly-the-jealous-jellyfish',
    title: 'Jelly the Jealous Jellyfish',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Jelly the jellyfish has no bones, no brain and a very long list of Things That Are Not Fair. Every time a friend gets a “wow,” she glows jealous green, until {name} reminds her what only she can do.',
    pages: 12,
    load: (): StoryModule => import('./starter/jelly-the-jealous-jellyfish'),
  },
  {
    id: 'the-day-lumi-was-brave-ish',
    title: 'The Day Lumi Was Brave-ish',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Lumi climbs the high board at Lemon Street Pool, tells a joke, and climbs back down. Three times. {name} spots what the jokes are really about, and shares a trick for turning a scary into a surprise.',
    pages: 12,
    load: (): StoryModule => import('./starter/the-day-lumi-was-brave-ish'),
  },
  {
    id: 'kindness-pebbles',
    title: 'The Kindness Pebbles',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'One kind word, one pebble, one PLOP! At Puddingstone Pond, {name}’s kindness ripples from Nova to Storm to a grumpy toad to a very polite beaver… and then, when {name} needs help, it comes all the way back.',
    pages: 12,
    load: (): StoryModule => import('./starter/kindness-pebbles'),
  },
  {
    id: 'hippo-who-danced-differently',
    title: 'The Hippo Who Danced Differently',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Helga the hippo hums when she’s nervous, and at Jungle Dance Day she hums right off her feet. Down by the river, her humming starts a frog beat, and {name} spots the dance that was hers all along.',
    pages: 12,
    load: (): StoryModule => import('./starter/hippo-who-danced-differently'),
  },
  {
    id: 'wobbly-wonder-machine',
    title: 'The Wobbly Wonder Machine',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      '{name} builds a pancake machine that flings breakfast onto the ceiling. With Great-Aunt Ida’s motto and Lumi’s help, every flop becomes the next try.',
    pages: 12,
    load: (): StoryModule => import('./starter/wobbly-wonder-machine'),
  },
  {
    id: 'oops-became-an-owl',
    title: 'Oops Became an Owl',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'A spill of blue ink ruins Nova’s birthday card, until {name} looks closer and sees a wing. One owl later, every oops in the kitchen is turning into something wonderful.',
    pages: 12,
    load: (): StoryModule => import('./starter/oops-became-an-owl'),
  },
  {
    id: 'why-why-wren',
    title: 'Why, Why, Why, Wren?',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Wren the wren’s bath puddle has vanished! {name} and a very impatient little bird test two lids of water, one in the sun and one in the shade, and discover where puddles go and how clouds are made.',
    pages: 12,
    load: (): StoryModule => import('./starter/why-why-wren'),
  },
  {
    id: 'most-perfect-mud-pie',
    title: 'The Most Perfect Mud Pie',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'At the Mud and Crumbs Bakery, {name} wants to make Dad the most perfect mud pie. Then little Wilbur, who pats everything, pats it to pieces, and a walk round the garden changes how it looks.',
    pages: 12,
    load: (): StoryModule => import('./starter/most-perfect-mud-pie'),
  },
  {
    id: 'kind-little-ice-cream-van',
    title: 'The Kind Little Ice-Cream Van',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Dinga the little ice-cream van stops for every hot animal on Buttercup Lane, which makes her late. When a rude, shiny food truck gets stuck in the mud, stopping turns out to be the best thing about her.',
    pages: 12,
    load: (): StoryModule => import('./starter/kind-little-ice-cream-van'),
  },
  {
    id: 'steamroller-who-rolled-too-slow',
    title: 'The Steamroller Who Rolled Too Slow',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Myrtle the steamroller is always last on the road crew, mostly because she stops for every snail. But when the speedy trucks make the new playground path too bumpy for little scooters, slow and steady is just what it needs.',
    pages: 12,
    load: (): StoryModule => import('./starter/steamroller-who-rolled-too-slow'),
  },
  {
    id: 'garbage-trucks-birthday',
    title: 'The Garbage Truck’s Birthday',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Huxley the garbage truck thinks nobody remembers his birthday. But he can’t help straightening every wonky bin lid, and {name} has hidden a surprise under each one.',
    pages: 12,
    load: (): StoryModule => import('./starter/garbage-trucks-birthday'),
  },
  {
    id: 'tow-truck-tilly',
    title: 'Tow Truck Tilly and the Long, Long Line',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Little tow truck Tilly says “No problem!” to everyone: a broken bus, a tractor, a bike, a scooter and a family of ducks who just like the ride. Halfway up Dandelion Hill, {name} helps her say the bravest words of all.',
    pages: 12,
    load: (): StoryModule => import('./starter/tow-truck-tilly'),
  },
  {
    id: 'cool-koala-rainy-rocket-day',
    title: 'Cool Koala and the Rainy Rocket Day',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Rain, a broken rocket ride, a dropped ice cream: Koko the koala meets every mishap at the Space Fair with a song. When {name} gets fed up, Koko shares the song, and even his sleepy habit turns out lucky.',
    pages: 12,
    load: (): StoryModule => import('./starter/cool-koala-rainy-rocket-day'),
  },
  {
    id: 'mellow-moose-missing-hat',
    title: 'Mellow Moose’s Missing Hat',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Mellow Moose’s red hat is gone, and he isn’t worried one bit. {name} follows a trail of red threads through the woods to the coziest answer.',
    pages: 12,
    load: (): StoryModule => import('./starter/mellow-moose-missing-hat'),
  },
  {
    id: 'where-did-blankie-go',
    title: 'Where Did Blankie Go?',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Blankie is missing, and {name} knows exactly where it is. The trouble is, “round-round” is very hard for Dad to understand.',
    pages: 12,
    load: (): StoryModule => import('./starter/where-did-blankie-go'),
  },
  {
    id: 'snuggle-sloth-went-to-the-moon',
    title: 'Snuggle Sloth Went to the Moon',
    mood: 'bedtime',
    genre: 'adventure',
    blurb:
      'Mum tidied so fast that Snuggle Sloth got packed into the toy rocket box, and the rocket box just blasted off. {name}, Mum and Luna have a bedtime rescue to do.',
    pages: 12,
    load: (): StoryModule => import('./starter/snuggle-sloth-went-to-the-moon'),
  },
  {
    id: 'library-book-that-opened-a-volcano',
    title: 'The Library Book That Opened a Volcano',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'A library book about volcanoes blows warm wind, and {name} and Lumi step right through to an island in Hawaii, where a joke-loving ranger answers every why.',
    pages: 12,
    load: (): StoryModule => import('./starter/library-book-that-opened-a-volcano'),
  },
  {
    id: 'the-chalk-door',
    title: 'The Chalk Door',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'On a gray, nothing afternoon, {name} draws a door on the sidewalk, and it opens. Inside, everything {name} draws comes true, including a small chalk dragon who sneezes when happy.',
    pages: 12,
    load: (): StoryModule => import('./starter/the-chalk-door'),
  },
  {
    id: 'year-day-is-called-night',
    title: 'The Year When Day Was Called Night',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'In the future, day is called night, shoes are called hats and breakfast is called bedtime. {name} and Lumi try very hard to fit in.',
    pages: 12,
    load: (): StoryModule => import('./starter/year-day-is-called-night'),
  },
  {
    id: 'treehouse-that-visited-the-dinosaurs',
    title: 'The Treehouse That Visited the Dinosaurs',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      '{name} pulls a question from the Why Jar, and the treehouse spins back to the dinosaurs, where a lost baby ankylosaur needs help finding home.',
    pages: 12,
    load: (): StoryModule => import('./starter/treehouse-that-visited-the-dinosaurs'),
  },
  {
    id: 'glow-crayon-at-midnight',
    title: 'The Glow Crayon at Midnight',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      '{name} can’t sleep, and finds a crayon that draws with light, though it is in a terrible hurry. Together they learn to draw slowly, all the way to dreams.',
    pages: 12,
    load: (): StoryModule => import('./starter/glow-crayon-at-midnight'),
  },
  {
    id: 'crab-with-the-shiniest-shell',
    title: 'The Crab With the Shiniest Shell',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Cora the crab polishes her shell all day and lets no one near it. Then a storm rolls into Periwinkle Cove, and {name} asks her one brave question.',
    pages: 12,
    load: (): StoryModule => import('./starter/crab-with-the-shiniest-shell'),
  },
  {
    id: 'sheep-with-a-squeaky-beep',
    title: 'The Sheep With a Squeaky Beep',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'There was a sheep who said BEEP. Then she found one boot, and things got wobbly. Her name grows on every page, until {name} has to try to say it all in one breath.',
    pages: 12,
    load: (): StoryModule => import('./starter/sheep-with-a-squeaky-beep'),
  },
  {
    id: 'house-that-kept-getting-fuller',
    title: 'The House That Kept Getting Fuller',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'On a rainy day, {name} opens the door to one wet duck, then a goose, a goat, Granny Goat, seven drumming mice and a soggy sheep, until the little red house is ready to burst!',
    pages: 12,
    load: (): StoryModule => import('./starter/house-that-kept-getting-fuller'),
  },
  {
    id: 'snowball-that-rolled-through-town',
    title: 'The Snowball That Rolled Through Town',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      '{name}’s tiny snowball slips away down Hoot Hill and picks up a mitten, a hat, a sled, a snowman and one delighted dog on its way through town!',
    pages: 12,
    load: (): StoryModule => import('./starter/snowball-that-rolled-through-town'),
  },
  {
    id: 'nothing-to-do-machine',
    title: 'The Rainy Day Nothing-to-Do Machine',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Stuck inside on a rainy day, {name} and Dad build a machine that makes nothing. So why does it keep making pirate ships, dragons and forts?',
    pages: 12,
    load: (): StoryModule => import('./starter/nothing-to-do-machine'),
  },
  {
    id: 'never-tell-a-goldfish-a-secret',
    title: 'Never Tell a Goldfish a Secret',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      '{name} tells Gordon the goldfish about Grandma Winifred’s surprise party. By morning, the whole street knows. Who told? (We did warn you.)',
    pages: 12,
    load: (): StoryModule => import('./starter/never-tell-a-goldfish-a-secret'),
  },
  {
    id: 'does-a-penguin-wear-pajamas',
    title: 'Does a Penguin Wear Pajamas?',
    mood: 'bedtime',
    genre: 'learn',
    blurb:
      'At bedtime, {name} has questions. Do penguins wear pajamas? Where do fish sleep? Real sleepy animal facts, and a copycat star pup who gets sleepier with every answer.',
    pages: 12,
    load: (): StoryModule => import('./starter/does-a-penguin-wear-pajamas'),
  },
  {
    id: 'axolotl-who-kept-smiling',
    title: 'The Axolotl Who Kept Smiling',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Lottie the axolotl always looks like she is smiling, so nobody knows when she is sad. {name} learns real axolotl facts and helps Lottie find words for how she feels.',
    pages: 12,
    load: (): StoryModule => import('./starter/axolotl-who-kept-smiling'),
  },
  {
    id: 'mole-who-hoarded-big-words',
    title: 'The Mole Who Hoarded Big Words',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Fussy Ignatius the mole keeps big words in jars and never lets them out. {name} helps him open them one by one, until the whole meadow is using them for tiny things.',
    pages: 12,
    load: (): StoryModule => import('./starter/mole-who-hoarded-big-words'),
  },
  {
    id: 'are-you-sure-youre-a-monster',
    title: 'Are You Sure You’re a Monster?',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Tuft insists to the reader that it is the SCARIEST monster ever. Two tiny teeth, pink claws and a roar that squeaks say otherwise, until {name} finds Tuft the perfect job.',
    pages: 12,
    load: (): StoryModule => import('./starter/are-you-sure-youre-a-monster'),
  },
  {
    id: 'recess-on-the-moon',
    title: 'Recess on the Moon',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      '{name}’s class takes the rocket bus to the moon for recess! Swings go sky-high and hops last forever, but when Tobiah isn’t picked for a game, {name} knows just what to do.',
    pages: 12,
    load: (): StoryModule => import('./starter/recess-on-the-moon'),
  },
  {
    id: 'old-cat-teaches-kitten-to-nap',
    title: 'Old Cat Teaches Kitten to Nap',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Quimby the kitten has never napped. Mags the old cat explains how, one very slow step at a time. Quimby gets every step wrong, until {name} adds the step that works.',
    pages: 12,
    load: (): StoryModule => import('./starter/old-cat-teaches-kitten-to-nap'),
  },
  {
    id: 'somebody-took-the-moons-spoon',
    title: 'Somebody Took the Moon’s Spoon',
    mood: 'bedtime',
    genre: 'mysteries',
    blurb:
      'The Moon’s stirring spoon is missing, and nobody has seen it. Not Owl, not Gray Fox, and certainly not Raccoon, who is holding it. Can {name} help the Moon see what we can all see?',
    pages: 12,
    load: (): StoryModule => import('./starter/somebody-took-the-moons-spoon'),
  },
  {
    id: 'quiet-fox-knows-where-the-acorn-is',
    title: 'The Quiet Fox Knows Where the Acorn Is',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Tibbet the squirrel has lost the giant golden acorn. The fox knows where it is. The fox is not saying. Can {name} read the clues before Tibbet digs up another sandwich?',
    pages: 12,
    load: (): StoryModule => import('./starter/quiet-fox-knows-where-the-acorn-is'),
  },
  {
    id: 'pebble-and-pinecone-go-fishing',
    title: 'Pebble and Pinecone Go Fishing',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Pebble sinks. Pinecone floats. Together they catch a boot, a cloud and a very polite frog. Then {name} arrives with sandwiches and one small, simple idea.',
    pages: 12,
    load: (): StoryModule => import('./starter/pebble-and-pinecone-go-fishing'),
  },
  {
    id: 'all-the-things-your-hands-will-do',
    title: 'All the Things Your Hands Will Do',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'A warm, wondering look at {name}’s own two hands, and everything they will build, pat, plant, paint, hold and help with, while Lumi watches in wonder.',
    pages: 12,
    load: (): StoryModule => import('./starter/all-the-things-your-hands-will-do'),
  },
  {
    id: 'when-you-wake-up-tomorrow',
    title: 'When You Wake Up Tomorrow',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'On a rainy night, a slow, wondering list of everything waiting for {name} tomorrow: the stretching sun, the birds tuning up, puddles like mirrors, a saved seat at school. All of it will wait. Even Nova, who is very bad at waiting.',
    pages: 12,
    load: (): StoryModule => import('./starter/when-you-wake-up-tomorrow'),
  },
  {
    id: 'star-that-picked-you',
    title: 'The Star That Picked You',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Luna tells {name} the story of the night {name} was born, when every star wanted the job of watching over this new little person, and one tiny, wobbly star won with a promise.',
    pages: 12,
    load: (): StoryModule => import('./starter/star-that-picked-you'),
  },
  {
    id: 'how-to-catch-a-snow-sprite',
    title: 'How to Catch a Snow Sprite',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'A very confident expert guide walks {name} through every step of catching a snow sprite. Every step goes wonderfully wrong, mostly because of marshmallows, until {name} finds the one way that works.',
    pages: 12,
    load: (): StoryModule => import('./starter/how-to-catch-a-snow-sprite'),
  },
  {
    id: 'how-to-build-a-trap-for-a-birthday-wish',
    title: 'How to Build a Trap for a Birthday Wish',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Every birthday, the wish flies off in the candle smoke. This year {name} has written instructions to catch it: a jar, a fan, a net, a funnel, a train, a slide and a bell. What could possibly go wrong? (Ozzie the dog hates fans.)',
    pages: 12,
    load: (): StoryModule => import('./starter/how-to-build-a-trap-for-a-birthday-wish'),
  },
  {
    id: 'pumpkin-who-wanted-to-be-picked',
    title: 'The Pumpkin Who Wanted to Be Picked',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'A lumpy, bumpy pumpkin in row nine tells us, honestly, why it never gets picked, and about its three terrible plans to look round. Then {name} hears it counting its bumps.',
    pages: 12,
    load: (): StoryModule => import('./starter/pumpkin-who-wanted-to-be-picked'),
  },
  {
    id: 'grumpy-snowman',
    title: 'The Grumpy Snowman',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'The snowman at number 12 Rookwood Lane is grumpy. Buttons, a hat, a dance and a very good joke all get the same answer: “Hmph.” Then {name} asks the one question nobody else thought to ask.',
    pages: 12,
    load: (): StoryModule => import('./starter/grumpy-snowman'),
  },
  {
    id: 'floor-is-lava-kingdom',
    title: 'The Floor Is Lava Kingdom',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'One rainy Saturday, {name} shouts “The floor is LAVA!” and the living room becomes a bubbling kingdom ruled by Dad, the Lava King. When the King slips into the lava, only {name} and the Good Ship Socks can save him.',
    pages: 12,
    load: (): StoryModule => import('./starter/floor-is-lava-kingdom'),
  },
  {
    id: 'hotel-pillow-fort',
    title: 'Hotel Pillow Fort',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Welcome to Hotel Fluffington, where {name} runs the front desk and Grandpa is the fussiest guest in the world. Too fluffy! No pool! Breakfast at three o’clock! Bring-bring!',
    pages: 12,
    load: (): StoryModule => import('./starter/hotel-pillow-fort'),
  },
  {
    id: 'shrinking-spoon-game',
    title: 'The Shrinking Spoon Game',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Tink! With one tap of a star-handled spoon, {name} shrinks Mum to the size of a peanut. Tiny Mum has a grand adventure on the kitchen table, until the magic spoon goes missing.',
    pages: 12,
    load: (): StoryModule => import('./starter/shrinking-spoon-game'),
  },
  {
    id: 'doctor-teddys-busy-clinic',
    title: 'Doctor Teddy’s Very Busy Clinic',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Next, please! {name} runs a toy clinic with a ripped bunny, a hiccuping dragon and a sad robot. Then little brother Arlo, who copies everything, comes in with a real scraped knee, and {name} knows just what to do.',
    pages: 12,
    load: (): StoryModule => import('./starter/doctor-teddys-busy-clinic'),
  },
  {
    id: 'grocery-store-spy-game',
    title: 'The Grocery Store Spy Game',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'At the shop, {name} and Grandma become secret agents solving clues on the shopping list. But who keeps sneaking bananas into their cart? A real mystery, with a kind surprise at the end.',
    pages: 12,
    load: (): StoryModule => import('./starter/grocery-store-spy-game'),
  },
  {
    id: 'grandmas-taxi-to-nowhere',
    title: 'Grandma’s Taxi to Nowhere',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Beep beep! {name} drives a cardboard taxi, and Grandma wants to go to the jungle, the North Pole and the moon. Her enormous handbag always has the strangest, rightest thing inside. But the last stop she asks for is the best one: home.',
    pages: 12,
    load: (): StoryModule => import('./starter/grandmas-taxi-to-nowhere'),
  },
  {
    id: 'rainy-day-restaurant',
    title: 'The Rainy Day Restaurant',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'On a soggy day, {name} and little Indi open The Soggy Spoon, serving worm spaghetti and cloud soup. Their only customer, Dad, can’t choose anything, and Chef Indi puts sprinkles on everything. Chaos!',
    pages: 12,
    load: (): StoryModule => import('./starter/rainy-day-restaurant'),
  },
  {
    id: 'sleepy-statue-game',
    title: 'The Sleepy Statue Game',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'At bedtime, {name} and Mum play sleepy statues. Each time the little music box winds down, the music gets slower and the statues get sleepier: a cat, the moon, a falling leaf… and one very sleepy bear.',
    pages: 12,
    load: (): StoryModule => import('./starter/sleepy-statue-game'),
  },
  {
    id: 'backyard-camping-on-mars',
    title: 'Backyard Camping on Mars',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      '5, 4, 3, 2, 1… blast off! {name}’s family camps in the back garden, which is Mars tonight. Dad has packed fourteen torches “just in case.” When a real thunderstorm rolls in, the mission is far from over.',
    pages: 12,
    load: (): StoryModule => import('./starter/backyard-camping-on-mars'),
  },
  {
    id: 'big-sister-swap',
    title: 'The Big Sister Swap',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'For one day, {name} and cousin Leela swap: {name} is the big one in charge, and Leela, who has a list for everything, is the little one who wants the red cup, no, the blue cup! Being big turns out to be hard. So does being little.',
    pages: 12,
    load: (): StoryModule => import('./starter/big-sister-swap'),
  },
  {
    id: 'lunas-star-rescue-squad',
    title: 'Luna’s Star Rescue Squad',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'Barnacle the lighthouse cat is stuck on a rock as the tide comes in! Luna calls the Star Rescue Squad, and {name} drives the bubble-boat to the rescue.',
    pages: 12,
    load: (): StoryModule => import('./starter/lunas-star-rescue-squad'),
  },
  {
    id: 'cuddle-crew-missing-purr',
    title: 'The Cuddle Crew and the Missing Purr',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'The mayor’s famous purr has gone missing, and nobody on Muffin Lane can nap! Captain {name} and four super kittens follow the clues to a surprising purr-snatcher.',
    pages: 12,
    load: (): StoryModule => import('./starter/cuddle-crew-missing-purr'),
  },
  {
    id: 'super-snack-squad',
    title: 'The Super Snack Squad Saves the Picnic',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'Hundreds of ants are marching off with the class picnic! {name}, Lumi and Dream suit up with snack gadgets, and save lunch without squishing a single ant.',
    pages: 12,
    load: (): StoryModule => import('./starter/super-snack-squad'),
  },
  {
    id: 'no-job-too-tiny',
    title: 'No Job Too Tiny',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'A dandelion puff shrinks {name} to ant-size, just in time to join Captain Pella’s Tiny Rescue Team for a busy day of very small, very important jobs.',
    pages: 12,
    load: (): StoryModule => import('./starter/no-job-too-tiny'),
  },
  {
    id: 'night-watch-owls',
    title: 'The Night Watch Owls',
    mood: 'bedtime',
    genre: 'heroes',
    blurb:
      'While the town sleeps, {name} puts on owl pajamas and joins the Night Watch Owls for three gentle missions, and a speedy little owl learns to slow down.',
    pages: 12,
    load: (): StoryModule => import('./starter/night-watch-owls'),
  },
  {
    id: 'captain-kindly-and-the-kitten-express',
    title: 'Captain Kindly and the Stuck Kitten Express',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      '{name} is Captain Kindly, conductor of the Kitten Express, taking four kittens to new homes, until the train reaches a broken bridge and a worried little engine gets the hiccups.',
    pages: 12,
    load: (): StoryModule => import('./starter/captain-kindly-and-the-kitten-express'),
  },
  {
    id: 'hero-who-helped-quietly',
    title: 'The Hero Who Helped Quietly',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      'In a town full of loud heroes, {name} follows a soft little hum to Ines, a quiet girl who helps when nobody is looking.',
    pages: 12,
    load: (): StoryModule => import('./starter/hero-who-helped-quietly'),
  },
  {
    id: 'spider-who-knitted-a-bridge',
    title: 'The Spider Who Knitted a Bridge',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Tiny Sasha the spider knits whenever she’s nervous. When the river floods and the bridge washes away, all that knitting turns out to be just what everyone needs, and {name} holds the lantern all night.',
    pages: 12,
    load: (): StoryModule => import('./starter/spider-who-knitted-a-bridge'),
  },
  {
    id: 'rainbow-reef-rescue-crew',
    title: 'The Rainbow Reef Rescue Crew',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      '{name} dives with the Rainbow Reef Crew aboard a pufferfish submarine to help a tangled turtle, a lost clownfish and an octopus who needs a bigger home.',
    pages: 12,
    load: (): StoryModule => import('./starter/rainbow-reef-rescue-crew'),
  },
  {
    id: 'lifeguard-seals',
    title: 'The Lifeguard Seals',
    mood: 'daytime',
    genre: 'heroes',
    blurb:
      '{name} joins the Lifeguard Seals at Sunny Cove with a silver whistle, saving a beach ball, a sandcastle and a sleepy sea turtle, and learning beach safety along the way.',
    pages: 12,
    load: (): StoryModule => import('./starter/lifeguard-seals'),
  },
  {
    id: 'dollhouse-where-every-room-was-a-world',
    title: 'The Dollhouse Where Every Room Was a World',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'On a rainy day at Nana’s, {name} shrinks into her old dollhouse, where every room is a whole world and the attic at the top has lost its light.',
    pages: 12,
    load: (): StoryModule => import('./starter/dollhouse-where-every-room-was-a-world'),
  },
  {
    id: 'craft-box-kitten',
    title: 'The Craft Box Kitten',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'On a Saturday at the kitchen table, {name} makes a kitten out of paper and pom-poms, and it comes to life wanting to glue everything to everything.',
    pages: 12,
    load: (): StoryModule => import('./starter/craft-box-kitten'),
  },
  {
    id: 'shrink-down-to-snack-size',
    title: 'Shrink Down to Snack Size',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'One sneeze from a tin called A Pinch of Small, and {name} and Lumi are snack size in the kitchen, with a cereal lake to cross and a cookie jar to climb before Mum comes in.',
    pages: 12,
    load: (): StoryModule => import('./starter/shrink-down-to-snack-size'),
  },
  {
    id: 'music-box-room',
    title: 'The Music Box Room',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      '{name} steps through a tiny door inside a music box, where a sleepy dancer can’t rest because the little clock is always one tick late.',
    pages: 12,
    load: (): StoryModule => import('./starter/music-box-room'),
  },
  {
    id: 'dollhouse-bakery-surprise',
    title: 'The Dollhouse Bakery Surprise',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      '{name} and big sister Esme are playing bakery when the tiny unicorn baker adds one sprinkle too many, and the fairy queen’s cake flies out the window.',
    pages: 12,
    load: (): StoryModule => import('./starter/dollhouse-bakery-surprise'),
  },
  {
    id: 'sparkle-garden-in-the-dollhouse',
    title: 'The Sparkle Garden in the Dollhouse',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      'The fairy flowers in the dollhouse garden have stopped sparkling, and grumbly Hob the mole can’t think why. {name} finds out what they really need.',
    pages: 12,
    load: (): StoryModule => import('./starter/sparkle-garden-in-the-dollhouse'),
  },
  {
    id: 'mermaid-bathroom',
    title: 'The Bathtub That Became a Mermaid Sea',
    mood: 'bedtime',
    genre: 'sparkle',
    blurb:
      'Uncle Ferdy, who says everything in a pirate voice, is in charge of bath time, and {name}’s tub becomes a sea where a tiny mermaid princess has lost her pearl.',
    pages: 12,
    load: (): StoryModule => import('./starter/mermaid-bathroom'),
  },
  {
    id: 'muddiest-puddle-contest',
    title: 'The Muddiest Puddle Contest',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'The whole village enters the Muddiest Puddle Contest, but by the time it’s {name}’s turn, the puddle is nearly gone, until Grandad’s very long story saves the day.',
    pages: 12,
    load: (): StoryModule => import('./starter/muddiest-puddle-contest'),
  },
  {
    id: 'grandpas-wobbly-boat-day',
    title: 'Grandpa’s Wobbly Boat Day',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Grandpa says his old rowing boat is “perfectly fine”. It wobbles, it spins, it leaks, and a duck moves in, but Grandpa’s fourteen pockets and {name}’s sharp eyes make it the best day on the pond.',
    pages: 12,
    load: (): StoryModule => import('./starter/grandpas-wobbly-boat-day'),
  },
  {
    id: 'badge-for-being-brave',
    title: 'The Badge for Being Brave',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'At the Pinecone Club, today’s badge is for being brave, and Quillon the hedgehog is scared of the dark cave. {name} makes up a brave song, and together they find something wonderful.',
    pages: 12,
    load: (): StoryModule => import('./starter/badge-for-being-brave'),
  },
  {
    id: 'sticker-for-listening',
    title: 'The Sticker for Listening',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At the Acorn Club, nobody listens to the cake recipe, and the result is a salt cake! Only {name} was listening, and calls out each line for everyone to shout back.',
    pages: 12,
    load: (): StoryModule => import('./starter/sticker-for-listening'),
  },
  {
    id: 'squeeze-the-lemon',
    title: 'When You Feel Mad, Squeeze the Lemon',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'When Storm the wolf’s tower falls and her turn gets skipped, {name} teaches her a little lemon song for big mad feelings. By the third mad moment, Storm sings it herself.',
    pages: 12,
    load: (): StoryModule => import('./starter/squeeze-the-lemon'),
  },
  {
    id: 'when-something-new-happens',
    title: 'When Something New Happens',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Dream the bunny’s tummy flips on her first day at music class. {name} teaches her a little song: when something new is near, find one thing you know right here.',
    pages: 12,
    load: (): StoryModule => import('./starter/when-something-new-happens'),
  },
  {
    id: 'grown-ups-come-back',
    title: 'Grown-Ups Come Back',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'On {name}’s first day at nursery, a tiny song helps every time the door jingles: “Grown-ups come back.” {name} even teaches it to a new friend who misses his mum.',
    pages: 12,
    load: (): StoryModule => import('./starter/grown-ups-come-back'),
  },
  {
    id: 'bike-with-no-pedals',
    title: 'The Bike With No Pedals',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Grandpa gives {name} a bike with no pedals. It’s not a bike, it’s a racehorse called Custard! After a crunchy fall into the leaves, {name} glides so far that Grandpa, and his runaway cap, can’t keep up.',
    pages: 12,
    load: (): StoryModule => import('./starter/bike-with-no-pedals'),
  },
  {
    id: 'wiggle-your-wings-little-moth',
    title: 'Wiggle Your Wings, Little Moth',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'A bedtime sing-along with the Moonmoths on {name}’s washing line: wiggle, stretch, tap and sway, each verse slower, until little Smidge, who can never stop wiggling, finds the slowest wiggle of all.',
    pages: 12,
    load: (): StoryModule => import('./starter/wiggle-your-wings-little-moth'),
  },
  {
    id: 'dance-off-at-the-dino-disco',
    title: 'The Dance-Off at the Dino Disco',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At the Dino Disco, everyone shows a move and everyone copies. But Theo the T-Rex, who says sorry to everything, has arms too tiny to flap or clap, until {name} turns his shy finger-twiddle into the Tiny Arm Shuffle.',
    pages: 12,
    load: (): StoryModule => import('./starter/dance-off-at-the-dino-disco'),
  },
  {
    id: 'clap-stomp-wiggle-rocket',
    title: 'Clap, Stomp, Wiggle Rocket',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'The Boogie Bean rocket only flies on dance power! {name} claps to fuel up, stomps to start, counts down from ten and wiggles to steer, while Nova the cat insists that cats don’t wiggle.',
    pages: 12,
    load: (): StoryModule => import('./starter/clap-stomp-wiggle-rocket'),
  },
  {
    id: 'rub-a-dub-submarine',
    title: 'Rub-a-Dub Submarine',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'In the bath, the soap becomes a submarine and {name} is its captain, sailing to the Toe Reef, the Knee Cave and the hair waterfall with a wind-up crab navigator who only swims backwards. Then: cloud towel, and dive into bed.',
    pages: 12,
    load: (): StoryModule => import('./starter/rub-a-dub-submarine'),
  },
  {
    id: 'first-words-farm-parade',
    title: 'The First Words Farm Parade',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Each farm animal brings a word and a sound to the parade, but Lucille the goose keeps honking too early and mixing everyone up. {name} gives her a job, then claps out tricky words like “tractor” and “sunflower”, and leads the parade.',
    pages: 12,
    load: (): StoryModule => import('./starter/first-words-farm-parade'),
  },
  {
    id: 'freeze-dance-at-the-zoo',
    title: 'Freeze Dance at the Zoo',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Keeper Fenna brings a radio to the zoo, and every animal joins the freeze dance. Everyone can freeze except Bongo the monkey, until {name} has a very still idea.',
    pages: 12,
    load: (): StoryModule => import('./starter/freeze-dance-at-the-zoo'),
  },
  {
    id: 'hiccup-hokey-pokey',
    title: 'The Hiccup Hokey-Pokey',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Lumi gets the hiccups in the middle of dance class, and every HIC sends a dance move flying. The cures pile up and topple, and then {name} notices something upside down.',
    pages: 12,
    load: (): StoryModule => import('./starter/hiccup-hokey-pokey'),
  },
  {
    id: 'five-little-frogs-went-to-bed',
    title: 'Five Little Frogs Went to Bed',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Five little frogs on a lily-pad bed say goodnight one by one, each with its own soft sound. When the littlest frog is afraid of the dark water, {name} finds a light in the pond.',
    pages: 12,
    load: (): StoryModule => import('./starter/five-little-frogs-went-to-bed'),
  },
  {
    id: 'brush-brush-brushasaurus',
    title: 'Brush, Brush, Brush-a-Saurus',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Rexford the dinosaur has fifty teeth and has never brushed a single one. {name} brings a giant toothbrush and a song to shout: tops, bottoms, fronts, backs, and SPIT!',
    pages: 12,
    load: (): StoryModule => import('./starter/brush-brush-brushasaurus'),
  },
  {
    id: 'potty-party-parade',
    title: 'The Potty Party Parade',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Little {name} has a brand-new potty, Nana has a song for it, and Teddy, Duck and Lumi all want a pretend turn. There’s an accident that’s totally okay, and one very big, very proud parade.',
    pages: 12,
    load: (): StoryModule => import('./starter/potty-party-parade'),
  },
  {
    id: 'case-of-the-glowing-squid',
    title: 'The Case of the Glowing Squid',
    mood: 'bedtime',
    genre: 'mysteries',
    blurb:
      'The night sea in Moonshell Bay is glowing, and Detectives {name} and Nova dive in to find out why. Follow the clues to a little squid with a big message.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-glowing-squid'),
  },
  {
    id: 'case-of-the-missing-honey',
    title: 'The Case of the Missing Honey',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Every drop of honey has vanished from Mrs. Mirabel’s beehive! Detectives {name} and Dream question a sticky raccoon, a sleepy badger and a very sorry bear, then follow a trail of wax crumbs to the truth.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-missing-honey'),
  },
  {
    id: 'case-of-the-upside-down-sloth',
    title: 'The Case of the Upside-Down Sloth',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Tico the toucan reports a sloth stuck upside down for days! Detectives {name} and Lumi rush to the rescue, but the clues say something much slower is going on.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-upside-down-sloth'),
  },
  {
    id: 'case-of-the-vanishing-chameleon',
    title: 'The Case of the Vanishing Chameleon',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Pomelo the chameleon has vanished from the garden party on Quincefield Lane! Detective {name} searches flowers, tables and hedges, and you can help spot him, if a certain peacock’s tail would just get out of the way.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-vanishing-chameleon'),
  },
  {
    id: 'case-of-the-penguin-pebble-gift',
    title: 'The Case of the Penguin’s Pebble',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Pebbles keep vanishing from the nests at Pebble Point, and everyone blames Osgood the penguin. Detectives {name} and Storm follow the flipper prints to a much kinder answer.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-penguin-pebble-gift'),
  },
  {
    id: 'case-of-the-snoring-mountain',
    title: 'The Case of the Snoring Mountain',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Grumbleback Mountain is snoring, and Inspector Otto the marmot is sure it’s a sleeping giant. Detective {name} follows the clues (steam, warm ground, smelly pools) to a real-life WHOOSH.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-snoring-mountain'),
  },
  {
    id: 'case-of-the-midnight-lights',
    title: 'The Case of the Midnight Lights',
    mood: 'bedtime',
    genre: 'mysteries',
    blurb:
      'Tiny lights are blinking in the meadow after dark. Night detectives {name} and Luna follow the clues in a whisper, and learn how fireflies talk with light.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-midnight-lights'),
  },
  {
    id: 'case-of-the-marching-map',
    title: 'The Case of the Ants’ Marching Map',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'A line of ants marches straight through the picnic, and nobody can find their map. Detective {name} and Nova the cat crack the case, minute by minute, and give the ants a picnic of their own.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-marching-map'),
  },
  {
    id: 'case-of-the-bat-who-slept-all-day',
    title: 'The Case of the Bat Who Slept All Day',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Flit the little bat sleeps all day, every day. Is she sick? Detectives {name} and Dream follow the clues to a real bat secret, and find the one time of day they can all play.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-bat-who-slept-all-day'),
  },
  {
    id: 'case-of-the-dolphin-whistle-code',
    title: 'The Case of the Dolphin Whistle Code',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'The same strange whistle keeps coming from the bay. Is it a secret code? Detective {name} and Captain Juno the pelican crack it, and help a baby dolphin find its mum.',
    pages: 12,
    load: (): StoryModule => import('./starter/case-of-the-dolphin-whistle-code'),
  },
  {
    id: 'cheeky-mouse-and-patient-bear',
    title: 'The Cheeky Mouse and the Patient Bear',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Figgy the mouse is small, loud and visits every day. Horace the bear likes things just so. When Horace catches a cold, {name} helps Figgy take care of him, very LOUDLY.',
    pages: 12,
    load: (): StoryModule => import('./starter/cheeky-mouse-and-patient-bear'),
  },
  {
    id: 'pom-pom-explores-the-kitchen',
    title: 'Pom-Pom Explores the Kitchen',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Pom-Pom, a small fuzzy ball of curiosity, bounces into {name}’s kitchen for the very first time. Brrr, POP, whirr… AH-CHOO! Almost no words, lots of sounds, and a clean-up dance.',
    pages: 12,
    load: (): StoryModule => import('./starter/pom-pom-explores-the-kitchen'),
  },
  {
    id: 'pom-pom-at-the-laundromat',
    title: 'Pom-Pom at the Laundromat',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Pom-Pom sneaks into {name}’s laundry bag and discovers the laundromat: whirling machines, a waving stripy sock, a sea of bubbles and a very fluffy ride in the dryer.',
    pages: 12,
    load: (): StoryModule => import('./starter/pom-pom-at-the-laundromat'),
  },
  {
    id: 'retired-circus-walrus',
    title: 'The Retired Circus Walrus',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Montgomery the walrus used to be in the circus, and now he only wants quiet. Then {name} moves in next door and asks for just one trick. And then another. And then another.',
    pages: 12,
    load: (): StoryModule => import('./starter/retired-circus-walrus'),
  },
  {
    id: 'pom-pom-big-bubble-bath',
    title: 'Pom-Pom and the Very Big Bubble Bath',
    mood: 'bedtime',
    genre: 'funny',
    blurb:
      'Pom-Pom loves to squeeze things, and tonight it’s the whole bottle of bubble bath! Bubbles fill the tub, the hall, the stairs… until {name} and Pom-Pom pop them all, and drift off clean and sleepy.',
    pages: 12,
    load: (): StoryModule => import('./starter/pom-pom-big-bubble-bath'),
  },
  {
    id: 'why-is-the-sky-blue-ask-the-bots',
    title: 'Why Is the Sky Blue? Ask the Bots!',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      '{name} asks why the sky is blue, and five thumb-sized bots blast off to find out: one visits the sun, one rides a light beam, one bounces off the air. Real science in kid words, plus a bonus: why sunsets are orange.',
    pages: 12,
    load: (): StoryModule => import('./starter/why-is-the-sky-blue-ask-the-bots'),
  },
  {
    id: 'marble-run-through-the-house',
    title: 'The Marble Run Through the Whole House',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      '{name} and Lumi build a marble run from the attic to the kitchen. It’s too steep, then too slow, then too bouncy, until one lucky oops gives them the best idea of all.',
    pages: 12,
    load: (): StoryModule => import('./starter/marble-run-through-the-house'),
  },
  {
    id: 'how-does-a-rainbow-get-made',
    title: 'How Does a Rainbow Get Made?',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'After the rain, {name} spots a rainbow and wants to know how it got there. Three easy experiments (a glass of water, a flashlight and mirror, a garden hose) show the real science, and Lumi ends up wearing a rainbow.',
    pages: 12,
    load: (): StoryModule => import('./starter/how-does-a-rainbow-get-made'),
  },
  {
    id: 'where-does-the-garbage-go',
    title: 'Where Does the Garbage Go?',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      '{name} rides along with Hilda the garbage truck to find out where the garbage goes: a magnet crane that grabs cans, bottles that turn into fleece, and a steaming hill where banana peels become soil.',
    pages: 12,
    load: (): StoryModule => import('./starter/where-does-the-garbage-go'),
  },
  {
    id: 'excavator-field-trip',
    title: 'The Excavator Field Trip',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'With a hard hat and a clipboard full of questions, {name} visits a building site with Marisol the builder, meets four friendly machines, presses the big green button and lays the first brick of a brand-new library.',
    pages: 12,
    load: (): StoryModule => import('./starter/excavator-field-trip'),
  },
  {
    id: 'robot-who-asked-why',
    title: 'The Robot Who Asked Why',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      'Querk the robot helper is supposed to do chores, but every chore makes its antenna curl into a question mark. {name} answers each why, with a soap trick and a celery experiment, and shows Querk that asking why is how everyone learns.',
    pages: 12,
    load: (): StoryModule => import('./starter/robot-who-asked-why'),
  },
  {
    id: 'build-a-boat-that-floats',
    title: 'Build a Boat That Floats',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      'Grandma Bev, who never loses, challenges {name} to build a foil boat that carries twenty pennies. A sinking ball, a floating tray and a lot of counting later, there’s a winner, until Lumi climbs aboard.',
    pages: 12,
    load: (): StoryModule => import('./starter/build-a-boat-that-floats'),
  },
  {
    id: 'squishy-science-fair',
    title: 'The Squishy Science Fair',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'At the science fair there’s a fizzing volcano, squishy slime and a clock that runs on potatoes. But when {name}’s bouncy vinegar egg escapes, the whole school gives chase, with the gym teacher calling every bounce.',
    pages: 12,
    load: (): StoryModule => import('./starter/squishy-science-fair'),
  },
  {
    id: 'letter-that-lost-its-sound',
    title: 'The Letter That Lost Its Sound',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'B wakes up and can’t say “buh”! Now the bus is just “us” and the banana is an “anana.” {name} helps B and calm, muffin-loving M find the missing sound, with lots of “Buh! Buh! Buh!” to shout along.',
    pages: 12,
    load: (): StoryModule => import('./starter/letter-that-lost-its-sound'),
  },
  {
    id: 'number-nine-felt-too-big',
    title: 'Number Nine Felt Too Big',
    mood: 'daytime',
    genre: 'learn',
    blurb:
      'Nine is the biggest number in Tallytown and bumps into everything. Little One wishes to be big. When Ten goes to the beach on parade day, {name} helps them discover that together they make ten, and so do lots of other pairs.',
    pages: 12,
    load: (): StoryModule => import('./starter/number-nine-felt-too-big'),
  },
  {
    id: 'starlight-girl-band',
    title: 'The Starlight Girl Band',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      'Nova, Dream and {name} start a band for the Galaxy Song Festival, but the keytar only meows, and on the big night every light goes out. Clap, stomp, wiggle and freeze along!',
    pages: 12,
    load: (): StoryModule => import('./starter/starlight-girl-band'),
  },
  {
    id: 'song-that-chased-away-the-grumbles',
    title: 'The Song That Chased Away the Grumbles',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'Little grey grumble clouds settle on every head in Twinkletown. {name} and Luna discover that two notes sung together turn a grumble pink, so the whole town climbs the clock tower to sing.',
    pages: 12,
    load: (): StoryModule => import('./starter/song-that-chased-away-the-grumbles'),
  },
  {
    id: 'shy-singer-moon-stage',
    title: 'The Shy Singer on the Moon Stage',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Dream the bunny has the loveliest voice on the moon, but she freezes whenever anyone watches. {name} teaches her a breathing trick and a secret: sing to just one friend.',
    pages: 12,
    load: (): StoryModule => import('./starter/shy-singer-moon-stage'),
  },
  {
    id: 'glitter-hair-concert',
    title: 'The Glitter Hair Concert',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      'At the Glitter Hair Concert, every song makes everyone’s hair grow: the fussy lion’s mane, the sheep’s wool, Grandma Opal’s bun and {name}’s curls, until the whole stage is one big sparkly tangle.',
    pages: 12,
    load: (): StoryModule => import('./starter/glitter-hair-concert'),
  },
  {
    id: 'boy-band-of-busy-beavers',
    title: 'The Busy Beaver Boy Band',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Four beavers build a dam by day and play in a band by night, and the whole pond shouts “TOO LOUD!” Until {name} hides in the reeds and hears what the pond really wants.',
    pages: 12,
    load: (): StoryModule => import('./starter/boy-band-of-busy-beavers'),
  },
  {
    id: 'rainbow-microphone',
    title: 'The Rainbow Microphone',
    mood: 'daytime',
    genre: 'sparkle',
    blurb:
      '{name} finds a microphone that turns feelings into colors: sad songs come out blue, happy ones yellow. But Princess Ottilie only ever says “Fine, thank you,” and her song comes out grey.',
    pages: 12,
    load: (): StoryModule => import('./starter/rainbow-microphone'),
  },
  {
    id: 'cowpoke-and-runaway-triceratops',
    title: 'Cowpoke {name} and the Runaway Triceratops',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Baby Trix the triceratops chases a butterfly into echoey Thunder Canyon. Cowpoke {name}, Lumi and a very sneezy raptor saddle up to bring her home, with no ropes, just her favorite song.',
    pages: 12,
    load: (): StoryModule => import('./starter/cowpoke-and-runaway-triceratops'),
  },
  {
    id: 'sticker-critter-who-hatched',
    title: 'The Sticker Critter Who Hatched',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      'On a rainy Saturday, an egg sticker in {name}’s sticker book hatches into Sprig, a tiny critter who needs sunshine, water and naps, even on park days.',
    pages: 12,
    load: (): StoryModule => import('./starter/sticker-critter-who-hatched'),
  },
  {
    id: 'race-car-that-loved-the-slow-lane',
    title: 'The Race Car That Loved the Slow Lane',
    mood: 'daytime',
    genre: 'robots',
    blurb:
      'Zinnia is the fastest race car on Poppyfield Lane, but she’d rather sniff poppies and beep hello to the cows. In the big race, {name} helps her stop for a turtle, and the cows return the favor.',
    pages: 12,
    load: (): StoryModule => import('./starter/race-car-that-loved-the-slow-lane'),
  },
  {
    id: 'loop-de-loop-toy-race',
    title: 'The Loop-de-Loop Toy Race',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      '{name}’s toy cars race round the bedroom: loop-de-loop, slipper jump, Bookshelf Mountain. When little Lugnut flies into the laundry basket, the whole team, and Marvin’s endless counting, come to the rescue.',
    pages: 12,
    load: (): StoryModule => import('./starter/loop-de-loop-toy-race'),
  },
  {
    id: 'dinosaur-day-care',
    title: 'Dinosaur Day Care',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      '{name} helps for a day at a day care for baby dinosaurs, where nobody naps, everybody wants the same leaf and baby Nibs chomps everything in sight.',
    pages: 12,
    load: (): StoryModule => import('./starter/dinosaur-day-care'),
  },
  {
    id: 'monster-truck-tea-party',
    title: 'The Monster Truck Tea Party',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Two huge monster trucks want a fancy tea party, but teacups crunch and cake splats, until {name} teaches them pinky manners.',
    pages: 12,
    load: (): StoryModule => import('./starter/monster-truck-tea-party'),
  },
  {
    id: 'little-puffins-first-fish',
    title: 'Little Puffin’s First Fish',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'On a windy island, little puffin Pebbin tries to catch her very first fish. With her big brother’s patience and {name}’s sharp eyes, she learns to wait for the quiet sea.',
    pages: 12,
    load: (): StoryModule => import('./starter/little-puffins-first-fish'),
  },
  {
    id: 'sleepy-sea-cliff',
    title: 'The Sleepy Sea Cliff',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'At sunset on the sea cliff, {name} and Grandad the lighthouse keeper say goodnight to the seabirds, the seals and the waves, and switch on the light that guides the last little boat home.',
    pages: 12,
    load: (): StoryModule => import('./starter/sleepy-sea-cliff'),
  },
  {
    id: 'hedgehogs-night-walk',
    title: 'Hedgehog’s Night Walk',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'At dusk, {name} walks with Prickle, a hedgehog who stops for every smell, through a sleepy garden, meets a moth, a bat and an owl, and opens the little gap in the fence that leads Prickle home.',
    pages: 12,
    load: (): StoryModule => import('./starter/hedgehogs-night-walk'),
  },
  {
    id: 'fox-cub-who-followed-the-moon',
    title: 'The Fox Cub Who Followed the Moon',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Tansy the fox cub is quite sure the moon is following her. She walks, it walks. She runs, it runs. Then she meets {name}, who knows the moon follows everyone.',
    pages: 12,
    load: (): StoryModule => import('./starter/fox-cub-who-followed-the-moon'),
  },
  {
    id: 'toolbox-of-silly-surprises',
    title: 'The Toolbox of Silly Surprises',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'A bossy, talkative toolbox asks {name} to pick a tool for every problem at the Tree House on Thimble Hill. Every pick is right, but when the toolbox hurries, it hiccups out silly things.',
    pages: 12,
    load: (): StoryModule => import('./starter/toolbox-of-silly-surprises'),
  },
  {
    id: 'ask-the-map-owl',
    title: 'Ask the Map Owl',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'A baby bird has fallen into {name}’s garden, and only Map Owl knows the way home. The trouble is, she keeps forgetting it, so {name} has to shout every place on the map.',
    pages: 12,
    load: (): StoryModule => import('./starter/ask-the-map-owl'),
  },
  {
    id: 'clubhouse-in-the-clouds',
    title: 'The Clubhouse in the Clouds',
    mood: 'daytime',
    genre: 'magic',
    blurb:
      '{name} and Dad turn a big cardboard box into a clubhouse, and it floats up into the clouds. When it drifts too far, Dad’s silly habit of carrying an umbrella everywhere saves the day.',
    pages: 12,
    load: (): StoryModule => import('./starter/clubhouse-in-the-clouds'),
  },
  {
    id: 'snow-day-fort-trouble',
    title: 'The Snow Day Fort Trouble',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'On a snow day, {name} and the kids next door each build a fort and argue whose is best. Snowballs go up… until little Mo’s tiny tunnel gives {name} a much better idea.',
    pages: 12,
    load: (): StoryModule => import('./starter/snow-day-fort-trouble'),
  },
  {
    id: 'beach-day-that-kept-blowing-away',
    title: 'The Beach Day That Kept Blowing Away',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Dad has packed for every weather and planned the perfect beach day, but the wind keeps stealing it: the umbrella, the towel, the hat, even his sandwich. Can {name} work out what the wind really wants?',
    pages: 12,
    load: (): StoryModule => import('./starter/beach-day-that-kept-blowing-away'),
  },
  {
    id: 'grandparents-pretend-parade',
    title: 'The Grandparents’ Day Pretend Parade',
    mood: 'daytime',
    genre: 'seasons',
    blurb:
      'For Grandparents’ Day, {name} plans a pretend parade: Grandma is the Queen, Grandpa is the marching band, and the route goes all the way round the block. But what happens when the band’s knees get tired?',
    pages: 12,
    load: (): StoryModule => import('./starter/grandparents-pretend-parade'),
  },
  {
    id: 'birthday-party-for-the-dog',
    title: 'The Birthday Party for the Dog',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Waffles the dog is three today, and nobody planned a party! {name} makes a sausage-candle cake and biscuit bunting, but the loud party is too much for the birthday dog. What does Waffles really want?',
    pages: 12,
    load: (): StoryModule => import('./starter/birthday-party-for-the-dog'),
  },
  {
    id: 'monster-who-couldnt-share-crayons',
    title: 'The Monster Who Couldn’t Share the Crayons',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Bumpus the big blue monster has one hundred crayons and will not share a single one with {name}. But his picture is missing something, and {name}’s is too.',
    pages: 12,
    load: (): StoryModule => import('./starter/monster-who-couldnt-share-crayons'),
  },
  {
    id: 'baby-brothers-very-loud-day',
    title: 'Baby Brother’s Very Loud Day',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'Baby Arlo cries at breakfast, at the shop and at nap time, and nobody has time for {name}’s tower. When {name} feels left out, a squeeze-and-say helps, and so does the little hum {name} has been humming all day.',
    pages: 12,
    load: (): StoryModule => import('./starter/baby-brothers-very-loud-day'),
  },
  {
    id: 'monster-next-door-bakes-muffins',
    title: 'The Monster Next Door Bakes Muffins',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'A huge furry monster moves in at Number 9 and the whole street hides. But something smells delicious, and only {name} is brave (and cheeky) enough to knock.',
    pages: 12,
    load: (): StoryModule => import('./starter/monster-next-door-bakes-muffins'),
  },
  {
    id: 'little-whales-bath-bubble-song',
    title: 'Little Whale’s Bubble Song',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Little whale Wavey is too excited to sleep, and has the hiccups to prove it! Sing the bubble song along with Wavey to the coral, the crabs and the sleepy seals, slower each time, until the last bubble floats all the way up to {name}’s window.',
    pages: 12,
    load: (): StoryModule => import('./starter/little-whales-bath-bubble-song'),
  },
  {
    id: 'lunchbox-detectives',
    title: 'The Lunchbox Detectives',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Every day at snack time, a cookie vanishes from a lunchbox and a shiny button appears in its place! Detectives {name} and Nova follow crumbs, footprints and a feather to crack the case.',
    pages: 12,
    load: (): StoryModule => import('./starter/lunchbox-detectives'),
  },
  {
    id: 'talking-plush-who-lost-its-voice',
    title: 'The Talking Plush Who Lost Its Voice',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Hooty the plush owl says good morning every day, until today. Dad blames the batteries, big sister Juno grabs her notebook, and {name} remembers how real owls find things.',
    pages: 12,
    load: (): StoryModule => import('./starter/talking-plush-who-lost-its-voice'),
  },
  {
    id: 'last-episode-before-bed',
    title: 'The Last Episode Before Bed',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Tonight this book pretends to be a TV show starring {name}, and it keeps begging for just one more episode. But each episode gets shorter and sleepier, and the book swears it isn’t yawning.',
    pages: 12,
    load: (): StoryModule => import('./starter/last-episode-before-bed'),
  },
  {
    id: 'sushi-who-ran-away',
    title: 'The Sushi Who Ran Away',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'Niko the salmon nigiri is the politest piece of sushi in Tokyo, so when he runs away from the sushi belt, he keeps stopping to bow. {name} and Lumi chase him across the giant crossing and onto a bullet train. Why is he running? He only wants to see Mount Fuji!',
    pages: 12,
    load: (): StoryModule => import('./starter/sushi-who-ran-away'),
  },
  {
    id: 'gingerbread-astronaut',
    title: 'The Gingerbread Astronaut',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Snap the gingerbread spaceman counts down everything, so everyone always knows where he’s running next. He blasts off into space, but a countdown with nobody to shout “Blast off!” is lonely, so {name} flies up in a cookie-tray rocket to bring him home.',
    pages: 12,
    load: (): StoryModule => import('./starter/gingerbread-astronaut'),
  },
  {
    id: 'wise-good-luck-dumpling',
    title: 'The Wise Good-Luck Dumpling',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On New Year’s Eve in Beijing, Laolao hides a lucky coin in one dumpling, and that dumpling wakes up wise. Jin helps a cousin, a grumpy uncle and a little sister who fears fireworks, while {name} and Dream shout “Whoa!” Then comes the biggest question: who should get the luck?',
    pages: 12,
    load: (): StoryModule => import('./starter/wise-good-luck-dumpling'),
  },
  {
    id: 'taco-who-followed-the-mariachis',
    title: 'The Taco Who Followed the Mariachis',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At a street fiesta in Mexico City, Tito the little taco rolls off his plate to follow a mariachi band. He crunches when he’s happy, nervous or sad, and the band frowns at every crunch, until {name} hears that each one lands right on the beat.',
    pages: 12,
    load: (): StoryModule => import('./starter/taco-who-followed-the-mariachis'),
  },
  {
    id: 'croissant-who-couldnt-stop-rolling',
    title: 'The Croissant Who Couldn’t Stop Rolling',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'Bijou the very fussy, very flaky croissant rolls out of a Paris bakery and down the hill, picking up a beret, a paintbrush, a lazy poodle and more, all the way to the Eiffel Tower. {name} follows, and Bijou’s messy flakes turn out to save the day.',
    pages: 12,
    load: (): StoryModule => import('./starter/croissant-who-couldnt-stop-rolling'),
  },
  {
    id: 'pizza-slice-in-the-parade',
    title: 'The Pizza Slice Who Joined the Parade',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      '{name} and Nonno are playing pizza parade in his Naples pizza shop when Fettina, a very easily distracted slice, follows a real parade drum out the door. She has lost her peperone, and in Naples, that isn’t what you think it is!',
    pages: 12,
    load: (): StoryModule => import('./starter/pizza-slice-in-the-parade'),
  },
  {
    id: 'pretzel-tied-in-knots',
    title: 'The Pretzel Who Was Tied in Knots',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'Brezi the pretzel is so worried about the Bread Show that every “What if?” twists him into a tighter knot. {name} makes up a little song to untangle him, and on show day it turns out that twisty is exactly what a pretzel is for.',
    pages: 12,
    load: (): StoryModule => import('./starter/pretzel-tied-in-knots'),
  },
  {
    id: 'the-dancing-churro',
    title: 'The Dancing Churro',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'Rizo is a very dramatic churro in Madrid who wants to dance flamenco, but he’s too long and too bendy: he bonks a fan, tangles a guitar and lands in the hot chocolate. Clap, stomp and twirl along as {name} helps him find a dance that only a churro can do.',
    pages: 12,
    load: (): StoryModule => import('./starter/the-dancing-churro'),
  },
  {
    id: 'bao-afraid-of-the-steam',
    title: 'The Bun Who Was Afraid of the Steam',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'In a busy Hong Kong teahouse, Bobo the little bun hides under her lid whenever she’s scared, and today the big steam is coming. {name} hears her lid rattle, holds it open a crack, and breathes with her until she puffs up into the fluffiest bun of all.',
    pages: 12,
    load: (): StoryModule => import('./starter/bao-afraid-of-the-steam'),
  },
  {
    id: 'mochi-who-stretched-too-far',
    title: 'The Mochi Who Stretched Too Far',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At a New Year mochi-pounding in a snowy Japanese village, Puni the mochi wants to see what’s over THERE, and every “Yoisho!” makes her stretch farther, until she’s stuck across the whole village. {name} remembers a wet-hands secret to bring her back round.',
    pages: 12,
    load: (): StoryModule => import('./starter/mochi-who-stretched-too-far'),
  },
  {
    id: 'pancake-who-flipped-to-the-moon',
    title: 'The Pancake Who Flipped to the Moon',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'Dimple, the sleepiest pancake, puffs up every time she yawns, so when {name} flips mid-yawn, Dimple sails all the way to the moon. A soft goodnight to the craters, the stars and Luna, then a slow moonbeam slide back to a little plate by {name}’s pillow.',
    pages: 12,
    load: (): StoryModule => import('./starter/pancake-who-flipped-to-the-moon'),
  },
  {
    id: 'avocado-who-lost-her-pit',
    title: 'The Avocado Who Lost Her Pit',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'Ava the very dramatic avocado has lost her pit, Nugget! Kitchen detectives {name} and Nova follow a roll trail, three missing toothpicks and a vanished glass of water (after one very wrong guess about a squirrel) to a surprise on the windowsill.',
    pages: 12,
    load: (): StoryModule => import('./starter/avocado-who-lost-her-pit'),
  },
  {
    id: 'baguette-band',
    title: 'The Baguette Band',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'In a little Paris bakery, the fresh bread starts to sing, and {name} conducts a band of baguette drums, a croissant horn and a jam-jar shaker all the way to the morning market.',
    pages: 12,
    load: (): StoryModule => import('./starter/baguette-band'),
  },
  {
    id: 'banana-scared-of-spots',
    title: 'The Banana Who Was Scared of Spots',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Bernadette the banana is perfectly yellow and terrified of brown spots, so she hides in the fridge. Bad idea! {name} teaches her a big banana breath and a sweet secret about spots.',
    pages: 12,
    load: (): StoryModule => import('./starter/banana-scared-of-spots'),
  },
  {
    id: 'onigiri-mountain-hike',
    title: 'The Rice Ball Who Climbed a Mountain',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'A little rice ball rolls out of {name}’s picnic bag and into a singing mouse burrow, then climbs a whole mountain in Japan with {name} to see the sun come up.',
    pages: 12,
    load: (): StoryModule => import('./starter/onigiri-mountain-hike'),
  },
  {
    id: 'empanada-who-kept-a-secret',
    title: 'The Empanada Who Kept a Secret',
    mood: 'daytime',
    genre: 'mysteries',
    blurb:
      'At Sunday lunch in Argentina, Pepa the empanada won’t say what’s inside, and Chimi the jar can’t stand it! {name} follows the clues, a twisty edge and a sprinkle of sugar, to crack the sweetest secret.',
    pages: 12,
    load: (): StoryModule => import('./starter/empanada-who-kept-a-secret'),
  },
  {
    id: 'jollof-rice-party',
    title: 'The Great Jollof Rice Party',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At Nana’s birthday in Ghana, two aunties argue (again!) about whose jollof rice is best, and {name} plays judge. Then the rice wakes up, and it wants a party, not a contest.',
    pages: 12,
    load: (): StoryModule => import('./starter/jollof-rice-party'),
  },
  {
    id: 'waffle-who-wanted-squares',
    title: 'The Waffle Who Collected Squares',
    mood: 'daytime',
    genre: 'funny',
    blurb:
      'Everything you need to know about waffles: they collect squares, and they must NEVER go on a round plate. So of course Grandpa grabs a round one, and {name} has to catch a rolling waffle before it reaches the duck pond.',
    pages: 12,
    load: (): StoryModule => import('./starter/waffle-who-wanted-squares'),
  },
  {
    id: 'marshmallows-in-the-cocoa-sea',
    title: 'The Marshmallows in the Cocoa Sea',
    mood: 'bedtime',
    genre: 'sleepy',
    blurb:
      'In {name}’s bedtime cocoa, five tiny marshmallows finish their busy day and tuck into soft foam pillows one by one, until even the tiniest, who always wants “one more lap,” sings goodnight.',
    pages: 12,
    load: (): StoryModule => import('./starter/marshmallows-in-the-cocoa-sea'),
  },
  {
    id: 'macaron-who-wanted-every-color',
    title: 'The Macaron Who Wanted Every Color',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'Mimi is a plain vanilla macaron who rolls out of a Paris pastry shop to find a color of her own. Chased by a chef, a pigeon, {name} and Lumi, she picks up a stripe at every stop, from the flower market to the twinkling Eiffel Tower.',
    pages: 12,
    load: (): StoryModule => import('./starter/macaron-who-wanted-every-color'),
  },
  {
    id: 'meatball-who-sailed-through-venice',
    title: 'The Meatball Who Sailed Through Venice',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'Polpetto the meatball is TIRED of sitting on spaghetti, so he rolls into a bread boat and sighs his way through the canals of Venice, with {name} and a very damp Nova rowing after him.',
    pages: 12,
    load: (): StoryModule => import('./starter/meatball-who-sailed-through-venice'),
  },
  {
    id: 'rice-cake-who-learned-to-bounce',
    title: 'The Rice Cake Who Learned to Bounce',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At Chuseok, the Korean harvest festival, a shy little half-moon rice cake named Songi is too nervous to join the circle dance under the full moon. {name} and Dream teach it a little song for brave bounces.',
    pages: 12,
    load: (): StoryModule => import('./starter/rice-cake-who-learned-to-bounce'),
  },
  {
    id: 'pancake-stack-who-wanted-the-top',
    title: 'The Pancakes Who All Wanted the Top',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'At an American diner on a Sunday morning, every pancake wants to be on top, under the butter hat. The stack gets taller and wobblier until TIMBER! Then {name} finds a way for everyone to be on top.',
    pages: 12,
    load: (): StoryModule => import('./starter/pancake-stack-who-wanted-the-top'),
  },
  {
    id: 'pineapple-who-learned-to-surf',
    title: 'The Pineapple Who Learned to Surf',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On a beach in Hawaii, Kalo the very relaxed pineapple keeps wiping out, but never stops smiling. {name} and Lumi learn to surf alongside, and {name} spots the one small trick that helps Kalo ride all the way in.',
    pages: 12,
    load: (): StoryModule => import('./starter/pineapple-who-learned-to-surf'),
  },
  {
    id: 'brave-little-samosa',
    title: 'The Brave Little Samosa',
    mood: 'daytime',
    genre: 'cultures',
    blurb:
      'On Diwali night in Mumbai, Tikoni the samosa feels too pointy next to the round and swirly sweets. But when the sea wind blows out every lamp on the balcony, {name} discovers that pointy is exactly what brave looks like.',
    pages: 12,
    load: (): StoryModule => import('./starter/brave-little-samosa'),
  },
  {
    id: 'sparkys-great-big-tale',
    title: 'Sparky’s Great Big Tale',
    mood: 'daytime',
    genre: 'adventure',
    blurb:
      'Sparky the dragon swoops back into Lantern Meadow in a swirl of rainbow smoke, bursting with stories of princesses, mermaids and knights he rescued. His tales get so tangled that everyone has to stop him and ask, “Huh? What happened?”',
    pages: 16,
    load: (): StoryModule => import('./starter/sparkys-great-big-tale'),
  },
  {
    id: 'opal-and-the-grey-day',
    title: 'Opal and the Grey Day',
    mood: 'daytime',
    genre: 'feelings',
    blurb:
      'On a grey day, Lumi and the friends all say “I’m fine,” but nobody is. Then Opal the unicorn trots down a rainbow, because he can feel that the meadow’s energy is low, and helps everyone say what is really wrong.',
    pages: 16,
    load: (): StoryModule => import('./starter/opal-and-the-grey-day'),
  },
  {
    id: 'how-lumis-tail-learned-to-glow',
    title: 'How Lumi’s Tail Learned to Glow',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Long ago, winter in Aurora Woods was one long night. A little fox named Lumi tries to light up the sky alone, until {name} comes along. A legend of how the northern lights began.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/how-lumis-tail-learned-to-glow'),
  },
  {
    id: 'lumi-can-do-it-all-by-myself',
    title: 'Lumi Can Do It All By Myself',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Lumi is throwing a welcome picnic, all alone, and everything is going perfectly. Except the cake. And the blanket. And the lemonade. And the banner in the very tall tree…',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/lumi-can-do-it-all-by-myself'),
  },
  {
    id: 'the-day-lumi-met-luna',
    title: 'The Day Lumi Met Luna',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Lumi wakes with the sun. Luna wakes with the moon. They’ve never met, because one is always asleep, until {name} finds the one time of day that belongs to both of them.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/the-day-lumi-met-luna'),
  },
  {
    id: 'luna-fell-out-of-the-sky',
    title: 'Luna Fell Out of the Sky',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'One night a little star pup leans too far over the edge of the sky and tumbles down into {name}’s meadow. Luna wants to go home, but goodbye turns out to be the hardest part.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/luna-fell-out-of-the-sky'),
  },
  {
    id: 'just-one-more-minute-luna',
    title: 'Just One More Minute, Luna',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Five more minutes. Four more. Three… The Firefly Fair is ending, and Luna the star pup can’t bear it. Can {name} find a way to make goodnight feel less like goodbye?',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/just-one-more-minute-luna'),
  },
  {
    id: 'letters-to-the-moon',
    title: 'Letters to the Moon',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Dream the bunny misses her cousin Yutu, who lives on the moon, so with {name}’s help she writes him letters. But when the moon gets thinner and thinner, the letters stop coming…',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/letters-to-the-moon'),
  },
  {
    id: 'dreams-biggest-binky',
    title: 'Dream’s Biggest Binky',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'This is the cake that Dream baked, for the party that {name} decorated, for Pip the new penguin… who won’t come in. Can Dream’s happiest jump change her mind?',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/dreams-biggest-binky'),
  },
  {
    id: 'please-do-not-hug-nova',
    title: 'Please Do Not Hug Nova',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Nova the cat is soft and fluffy and VERY huggable. Please do not hug Nova. Barnaby didn’t read the rules. Neither did Gumdrop. Can {name} find out what Nova really wants?',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/please-do-not-hug-nova'),
  },
  {
    id: 'nova-of-the-rooftops',
    title: 'Nova of the Rooftops',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'The night was quiet. Too quiet. The lanterns of Lantern Town are vanishing, and Detective Nova (a cat) and her helper {name} follow a trail of wax drips and tiny giggles across the rooftops.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/nova-of-the-rooftops'),
  },
  {
    id: 'storm-is-not-scared-of-thunder',
    title: 'Storm Is NOT Scared of Thunder',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Storm the wolf is big and brave and NOT scared of thunder. She is just checking under the bed. For dust. During the thunderstorm. A sleepover story about a scared kind of brave.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/storm-is-not-scared-of-thunder'),
  },
  {
    id: 'im-here-where-are-you',
    title: 'I’m Here! Where Are You?',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Long before Storm was a big, brave wolf, she was the smallest pup with the squeakiest howl. When a snowstorm scatters the pack, {name} helps her find a howl big enough to bring everyone home.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/im-here-where-are-you'),
  },
  {
    id: 'we-are-not-the-same-moth',
    title: 'We Are Not the Same Moth',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Dot, Dash and Dusk always finish each other’s sentences, and nobody can tell them apart. When they mix up an important message (“bring a bunny in a pot!”), {name} finds out what makes each moth special.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/we-are-not-the-same-moth'),
  },
  {
    id: 'barnaby-is-awake-almost',
    title: 'Barnaby Is Awake (Almost)',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Barnaby the bear falls asleep everywhere, even in his soup. Tonight he wants to stay awake to see the first snowflake, and {name} and the friends try everything to help. Nothing works. Or does it?',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/barnaby-is-awake-almost'),
  },
  {
    id: 'the-grumpy-morning-club',
    title: 'The Grumpy Morning Club',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Barnaby the bear runs the Grumpy Morning Club: no singing, no bouncing, grumble all you like. Then {name} joins, the honey jar is empty, and forty grumpy bees turn up.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/the-grumpy-morning-club'),
  },
  {
    id: 'cheddars-grand-plan-to-eat-the-moon',
    title: 'Cheddar’s Grand Plan to Eat the Moon',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Cheddar the mouse is sure the moon is a giant cheese, and {name} is the helper for his Grand Plan to eat it. Spoon ladders, kites and bouncy mushrooms later, will there be cheese at the top?',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/cheddars-grand-plan-to-eat-the-moon'),
  },
  {
    id: 'grandma-says-the-moon-is-not-cheese',
    title: 'Grandma Says the Moon Is Not Cheese',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      '“Rock.” “Cheese.” “ROCK.” “CHEESE!” At a sleepover in the old windmill, {name} finds out how Cheddar the mouse got his name, and why he’s so sure the moon is cheese.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/grandma-says-the-moon-is-not-cheese'),
  },
  {
    id: 'lotti-and-the-wiggly-letters',
    title: 'Lotti and the Wiggly Letters',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Lotti the axolotl is making the WELCOME sign for the Splash Party, but her letters keep wiggling away in the water. Shout “Try again!” as {name} helps her find letters that stay put.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/lotti-and-the-wiggly-letters'),
  },
  {
    id: 'liberty-is-in-charge',
    title: 'Liberty Is in Charge',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Liberty the eagle is in charge of Kite Day. Nobody said so; she just is. But her jobs all go wrong, until {name} asks a question she has never tried: what is everyone good at?',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/liberty-is-in-charge'),
  },
  {
    id: 'the-roar-that-got-away',
    title: 'The Roar That Got Away',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Rory the lion is gentle, but his roar is huge, and when he’s surprised it bounces away and knocks the hats off giraffes. With belly breaths and {name}’s help, Rory learns where his roar belongs.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/the-roar-that-got-away'),
  },
  {
    id: 'hazel-hears-a-tiny-something',
    title: 'Hazel Hears a Tiny Something',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Hazel the owl hears everything, so the noisy Moonlight Party is far too loud. But under all the BOOMs, she hears a tiny (peep), and only {name} sees her asking for help.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/hazel-hears-a-tiny-something'),
  },
  {
    id: 'pebble-has-ten-ideas',
    title: 'Pebble Has Ten Ideas',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Rain on Sandcastle Day! Pebble the otter has ten ideas to fix it, all at once, and every one goes splashily wrong. Then {name} suggests something new: asking everyone what they like.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/pebble-has-ten-ideas'),
  },
  {
    id: 'a-very-proper-guide-to-being-new',
    title: 'A Very Proper Guide to Being New, by Pip',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Pip the penguin is new in Lantern Meadow, so she has written a very proper guide: arrive early, bow, talk about the ice. None of it goes to plan, until {name} learns her special penguin call.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/a-very-proper-guide-to-being-new'),
  },
  {
    id: 'whats-in-maples-bag',
    title: 'What’s in Maple’s Bag?',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Maple the red panda never goes anywhere without a clinking, clanking bag of treasures. On a mountain hike with {name} and Mochi, every treasure turns out to be just what someone needs.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/whats-in-maples-bag'),
  },
  {
    id: 'mochis-quiet-minute',
    title: 'Mochi’s Quiet Minute',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Everyone is rushing to get ready for Lantern Night, but Mochi the panda sits down for a quiet minute with {name}. When the shy fireflies won’t come, it turns out quiet is exactly what the night needs.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/mochis-quiet-minute'),
  },
  {
    id: 'mossy-takes-the-long-way',
    title: 'Mossy Takes the Long Way',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Everyone rushes over the hill to see the Moon Lily open, but Mossy the hundred-year-old turtle takes the long way, with {name} beside him. Guess who gets lost in the fog, and who knows the way?',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/mossy-takes-the-long-way'),
  },
  {
    id: 'what-if-said-bramble',
    title: 'What If? Said Bramble',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'Bramble the hedgehog worries about everything: rain, getting lost, bears. On the hike to the Big Oak her backpack saves the day, and {name} teaches her a brand-new kind of what-if.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/what-if-said-bramble'),
  },
  {
    id: 'gumdrop-will-not-eat-that',
    title: 'Gumdrop Will Not Eat That',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'At the Lantern Meadow Party, everyone offers Gumdrop the koala their dish, and Gumdrop says no to all of it. Told all in speech bubbles, until {name} asks the question nobody else thought to ask.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/gumdrop-will-not-eat-that'),
  },
  {
    id: 'lulus-secret-blinks',
    title: 'Lulu’s Secret Blinks',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Lulu the firefly’s voice is too tiny to hear, so she and {name} make a secret blinking code. Then Lulu gets the hiccups. Can you read the blinks and help find a lost friend?',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/lulus-secret-blinks'),
  },
  {
    id: 'ripple-has-something-to-say',
    title: 'Ripple Has Something to Say',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'The narrator is trying to tell a calm, quiet story about a beach picnic, but Ripple the dolphin keeps interrupting. When Pip’s bow tie washes away, {name} decides it’s time to let Ripple talk.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/ripple-has-something-to-say'),
  },
  {
    id: 'nori-and-the-staring-fish',
    title: 'Nori and the Staring Fish',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Nori the narwhal tries everything to hide her long, twisty tusk from the staring fish. Then {name} asks what it’s for, and one cold night her tusk is exactly what the lost fish need.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/nori-and-the-staring-fish'),
  },
  {
    id: 'tiny-is-not-tiny',
    title: 'Tiny Is Not Tiny',
    mood: 'daytime',
    genre: 'friends',
    blurb:
      'The narrator insists that Tiny the dinosaur is very, very tiny. Tiny can’t hide behind a bush, though, or a tree, and he wishes he were small. Then {name} notices the truth, and the Great Lantern needs hanging.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/tiny-is-not-tiny'),
  },
  {
    id: 'how-the-lullumi-friends-found-each-other',
    title: 'How the Lullumi Friends Found Each Other',
    mood: 'bedtime',
    genre: 'friends',
    blurb:
      'Long ago, Lantern Meadow was dark and empty, until {name} made a wish. One friend brings the next, and the next, and the count goes up and up, all the way to twenty-five friends and two rare visitors.',
    pages: 16,
    load: (): StoryModule => import('./starter/friends/how-the-lullumi-friends-found-each-other'),
  },
  {
    id: 'six-little-dots',
    title: 'Six Little Dots: The True Story of Louis Braille',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Braille the axolotl tells the true story of the boy she was named after: Louis Braille, who could not see and, at about fifteen, invented a way to read with six little dots. {name} gets to feel the letter A.',
    pages: 12,
    load: (): StoryModule => import('./starter/true-stories/six-little-dots'),
  },
  {
    id: 'the-song-that-sailed',
    title: 'The Song That Sailed: The True Story of Homer the Poet',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Homer the otter sings the true story of the poet he was named after: Homer of ancient Greece, whose giant story-songs were remembered by heart with a beat. {name} claps the beat and hears how Odysseus sailed home.',
    pages: 12,
    load: (): StoryModule => import('./starter/true-stories/the-song-that-sailed'),
  },
  {
    id: 'hypatia-and-the-star-finder',
    title: 'Hypatia and the Star-Finder: The True Story of Hypatia of Alexandria',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Hypa the dolphin tells the true story behind the name Hypa: Hypatia of Alexandria, who asked why about numbers, shapes and stars and became a teacher whose students sailed from far away. {name} learns what a star-finder measures.',
    pages: 12,
    load: (): StoryModule => import('./starter/true-stories/hypatia-and-the-star-finder'),
  },
  {
    id: 'the-olive-tree-school',
    title: 'The Olive Tree School: The True Story of Plato',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Plato the lion tells the true story of the thinker he was named after: Plato of Athens, a young wrestler who learned from Socrates to ask big questions and then started a school under the olive trees. {name} picks a big question to ask.',
    pages: 12,
    load: (): StoryModule => import('./starter/true-stories/the-olive-tree-school'),
  },
  {
    id: 'the-case-of-the-secret-codes',
    title: 'The Case of the Secret Codes: The True Story of Edgar Allan Poe, Puzzle Solver',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Poe the penguin opens a case file to find out where the name Poe comes from: Edgar Allan Poe, the writer who dared newspaper readers to send him secret codes and invented the story detective. {name} helps follow three clues.',
    pages: 12,
    load: (): StoryModule => import('./starter/true-stories/the-case-of-the-secret-codes'),
  },
  {
    id: 'the-creaky-door',
    title: 'The Creaky Door: The True Story of Jane Austen',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Austen the red panda pulls notes out of his bag to tell the true story of the writer he was named after: Jane Austen, who made her family laugh with her stories, hid her pages when a creaky door warned her, and then shared her books with everyone. {name} helps hide the pages.',
    pages: 12,
    load: (): StoryModule => import('./starter/true-stories/the-creaky-door'),
  },
  {
    id: 'pass-it-on',
    title: 'Pass It On: The True Story of Aesop’s Fables',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Cheddar the mouse tells {name} about Aesop, the storyteller of ancient Greece, and how his short animal fables were passed from teller to teller for 2,600 years, all the way to {name}.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/pass-it-on'),
  },
  {
    id: 'the-man-who-asked-why',
    title: 'The Man Who Asked Why: The True Story of Socrates',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Bramble the hedgehog is afraid her question is silly, so she and {name} meet Socrates, the barefoot thinker of ancient Athens who asked “Why?” in the marketplace all day and never wrote a single book.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-man-who-asked-why'),
  },
  {
    id: 'how-to-study-everything',
    title: 'How to Study Everything: The True Story of Aristotle',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Merlin the eagle plans to learn everything by teatime, so he and {name} follow the five steps of Aristotle, the ancient Greek thinker who watched octopuses and bees, sorted the animals, taught a prince and walked while he taught.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/how-to-study-everything'),
  },
  {
    id: 'what-did-teacher-kong-say',
    title: 'What Did Teacher Kong Say? The True Story of Confucius',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Mochi the panda and {name} guess the answers of Confucius, the kind teacher of ancient China who welcomed any student, loved music and taught: do not do to others what you would not want done to you.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/what-did-teacher-kong-say'),
  },
  {
    id: 'turn-turn-little-poem',
    title: 'Turn, Turn, Little Poem: The True Story of Rumi',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Lulu the firefly hums a turning song with {name} and tells of Rumi, the Persian poet whose great friendship filled him with poems about love and joy, and whose followers still turn in a slow, peaceful dance.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/turn-turn-little-poem'),
  },
  {
    id: 'plop-goes-the-frog',
    title: 'Plop! The True Story of Bashō and the Frog',
    mood: 'bedtime',
    genre: 'trueWriters',
    blurb:
      'Hazel the owl, who loves quiet, tells {name} about Bashō, the Japanese poet who named himself after a banana plant, wrote a tiny world-famous poem about a frog and walked for five months with a notebook.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/plop-goes-the-frog'),
  },
  {
    id: 'a-book-full-of-lists',
    title: 'A Book Full of Lists: The True Story of Sei Shōnagon',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Nova the cat tells {name}, with plenty of opinions, about Sei Shōnagon, the witty lady of the Japanese court who filled a gift of precious paper with lists of cute, annoying and heart-thumping things, then invites {name} to make a list too.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/a-book-full-of-lists'),
  },
  {
    id: 'the-girl-who-listened',
    title: 'The Girl Who Listened: The True Story of Murasaki Shikibu',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Stretch the shy giraffe tells {name} about Murasaki Shikibu, the quiet girl in Japan who learned by listening to her brother’s lessons and grew up to write The Tale of Genji, often called one of the world’s first novels.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-girl-who-listened'),
  },
  {
    id: 'bark-rags-and-fishing-nets',
    title: 'Bark, Rags and Fishing Nets: The True Story of Cai Lun',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Mochi the panda wonders where paper comes from, so {name} and Mochi watch Cai Lun in ancient China fill his pot with bark and rags and fishing nets and hemp, and carry the first fine paper to the emperor.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/bark-rags-and-fishing-nets'),
  },
  {
    id: 'clink-clank-print',
    title: 'Clink, Clank, Print! The True Story of Johannes Gutenberg',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Rascal the raccoon wants to make a book, so {name} and Rascal follow Johannes Gutenberg step by step: metal letters, a press borrowed from wine makers, smudgy mistakes, and at last a printed book.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/clink-clank-print'),
  },
  {
    id: 'letters-for-everyone',
    title: 'Letters for Everyone: The True Story of King Sejong the Great',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Hazel the owl asks why Korean letters are made of circles, lines and little boxes, and {name} helps her find out: King Sejong the Great shaped them like the mouth making each sound, so that everyone could learn to read.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/letters-for-everyone'),
  },
  {
    id: 'not-home-yet',
    title: 'Not Home Yet! The True Story of Ibn Battuta',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Merlin the eagle thinks every trip should go there and come straight back, until {name} and Merlin follow Ibn Battuta, who set out from Morocco at twenty-one and kept travelling for about thirty years. Is he going home now? Not yet!',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/not-home-yet'),
  },
  {
    id: 'the-backwards-notebook',
    title: 'The Case of the Backwards Notebook: The True Story of Leonardo da Vinci',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Lumi the fox finds an old notebook nobody can read, and {name} helps follow the clues: mirror writing, bird wings, flying machines and a lady with a little smile all lead to Leonardo da Vinci, who was curious about everything.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-backwards-notebook'),
  },
  {
    id: 'wings-and-numbers',
    title: 'Wings and Numbers: The True Story of Ada Lovelace',
    mood: 'bedtime',
    genre: 'trueWriters',
    blurb:
      'Lulu the firefly glows beside {name} and softly tells the true story of Ada Lovelace, the girl who studied birds and designed a flying machine, then grew up to write steps for a thinking machine: what is often called the first computer program.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/wings-and-numbers'),
  },
  {
    id: 'before-it-happened',
    title: 'Before It Happened: The True Story of Jules Verne',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Nori the narwhal never leaves the ocean, but she tells {name} the true story of Jules Verne, the writer who loved science and maps and imagined moon trips, a great submarine and a race around the world long before they happened.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/before-it-happened'),
  },
  {
    id: 'places-please',
    title: 'Places, Please! The True Story of William Shakespeare',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'The book itself asks {name} to help put on a play, with Tiny the dinosaur bumping about backstage: the true story of William Shakespeare, the glove maker’s son from Stratford who filled the Globe theater with kings, fairies and brand-new words.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/places-please'),
  },
  {
    id: 'the-tiniest-books',
    title: 'The Tiniest Books: The True Story of the Brontë Sisters',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Cheddar the mouse finds a book just his size and tells {name} the true story of Charlotte, Emily and Anne Brontë, who made matchbox-sized books for toy soldiers and grew up to be famous writers.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-tiniest-books'),
  },
  {
    id: 'the-case-of-the-story-maker',
    title: 'The Case of the Story Maker: The True Story of Charles Dickens',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Detective Hazel the owl and {name} follow six clues (old books, a sticky label, worn-out shoes, a raven’s feather, a mirror) to discover where Charles Dickens found his stories.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-case-of-the-story-maker'),
  },
  {
    id: 'safe-water-mark-twain',
    title: 'Safe Water! The True Story of Mark Twain',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Luna the wolf pup tells {name} the true story of Sam Clemens, the river-loving boy who became a steamboat pilot, borrowed the river call “mark twain” for his writing name and wrote Tom Sawyer.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/safe-water-mark-twain'),
  },
  {
    id: 'curtain-up-louisa',
    title: 'Curtain Up, Louisa! The True Story of Louisa May Alcott',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Tiny the dinosaur and Dream the bunny put on a barn play with {name} about Louisa May Alcott, who acted in family plays with her sisters and then turned those sisters into Little Women.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/curtain-up-louisa'),
  },
  {
    id: 'the-tall-boy-and-the-swan',
    title: 'The Tall Boy and the Swan: The True Story of Hans Christian Andersen',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'To cheer up shy, too-tall Stretch the giraffe, {name} hears the true story of Hans Christian Andersen, the shoemaker’s son with a toy theater who followed his dream and wrote The Ugly Duckling.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-tall-boy-and-the-swan'),
  },
  {
    id: 'the-story-collectors',
    title: 'The Story Collectors: The True Story of the Brothers Grimm',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Merlin the eagle and his Big Book of Plans show {name} how two brothers, Jacob and Wilhelm Grimm, collected old fairy tales by listening to storytellers, and then began a giant dictionary.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-story-collectors'),
  },
  {
    id: 'a-poem-and-a-flower',
    title: 'A Poem and a Flower: The True Story of Emily Dickinson',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Quiet Mochi the panda leaves {name} a trail of little notes, each with a flower, telling the true story of Emily Dickinson: her garden, her prize bread and the drawer full of nearly 1,800 poems.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/a-poem-and-a-flower'),
  },
  {
    id: 'the-land-of-blanket-hills',
    title: 'The Land of Blanket Hills: The True Story of Robert Louis Stevenson',
    mood: 'bedtime',
    genre: 'trueWriters',
    blurb:
      'Sleepy Barnaby the bear tells {name} a soft bedtime true story: Robert Louis Stevenson, the boy who made a whole world on his blanket and grew up to draw a treasure map that became Treasure Island.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-land-of-blanket-hills'),
  },
  {
    id: 'a-letter-full-of-rabbits',
    title: 'A Letter Full of Rabbits: The True Story of Beatrix Potter',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Dream the bunny sends {name} a stack of letters telling the true story of Beatrix Potter: a schoolroom full of pets, a picture letter to a sick little boy, and the small book she printed herself.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/a-letter-full-of-rabbits'),
  },
  {
    id: 'fifty-funny-words',
    title: 'Fifty Funny Words: The True Story of Dr. Seuss',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Tiny the clumsy dinosaur bounces {name} through the true story of Dr. Seuss in rhyme: a boy who drew silly animals, a book made from a short list of easy words, and a bet to write a whole book with only fifty.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/fifty-funny-words'),
  },
  {
    id: 'the-blank-page',
    title: 'The Blank Page: The True Story of J. R. R. Tolkien',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Merlin the eagle has a bossy step-by-step plan for making a whole world and reads it to {name}, but the true life of J. R. R. Tolkien keeps proving the steps wrong: made-up languages, Father Christmas letters and one blank page.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-blank-page'),
  },
  {
    id: 'a-boy-a-bear-and-a-zoo',
    title: 'A Boy, a Bear and a Zoo: The True Story of A. A. Milne',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Over breakfast, grumpy-in-the-morning Barnaby the bear tells {name} the true story of A. A. Milne, whose famous stories came from his son’s toy animals and a real, gentle black bear called Winnipeg at the London Zoo.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/a-boy-a-bear-and-a-zoo'),
  },
  {
    id: 'words-that-swing',
    title: 'Words That Swing: The True Story of Langston Hughes',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Lulu the firefly leads {name} in a tap-and-snap sing-along through the true story of Langston Hughes, the Harlem poet who put the beat of jazz and blues into his poems and told children to hold on to their dreams.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/words-that-swing'),
  },
  {
    id: 'the-poet-at-the-window',
    title: 'The Poet at the Window: The True Story of Gwendolyn Brooks',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Hazel the owl, who notices tiny things, whispers {name} the true story of Gwendolyn Brooks, who wrote poems from age seven about what she saw from her porch and her window, and became the first Black author to win the Pulitzer Prize.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-poet-at-the-window'),
  },
  {
    id: 'the-school-under-the-trees',
    title: 'The School Under the Trees: The True Story of Rabindranath Tagore',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Under a shady tree, calm Mochi the panda and {name} ask why after why, and uncover the true story of Rabindranath Tagore of India: the boy who disliked stuffy classrooms, started a school outdoors, and wrote songs two countries sing.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-school-under-the-trees'),
  },
  {
    id: 'the-teacher-who-wrote-lullabies',
    title: 'The Teacher Who Wrote Lullabies: The True Story of Gabriela Mistral',
    mood: 'bedtime',
    genre: 'trueWriters',
    blurb:
      'Luna the wolf pup whispers {name} a sleepy goodnight list that is also a true story: Gabriela Mistral of Chile, the shy village teacher who wrote lullabies for children and became the first Latin American writer to win the Nobel Prize.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-teacher-who-wrote-lullabies'),
  },
  {
    id: 'a-funny-name-for-a-story',
    title: 'A Funny Name for a Story: The True Story of Astrid Lindgren',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'At the foot of a tree, worried Bramble the hedgehog tells {name} the true story of Astrid Lindgren of Sweden, who made up a story when her sick daughter asked about “Pippi Longstocking,” and who climbed trees even as an old lady.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/a-funny-name-for-a-story'),
  },
  {
    id: 'the-case-of-the-candy-box',
    title: 'The Case of the Candy Box: The True Story of E. B. White',
    mood: 'daytime',
    genre: 'trueWriters',
    blurb:
      'Detective Cheddar the mouse and {name} follow five true clues to find out what E. B. White carried from his Maine farm to New York in a candy box, and how a real barn spider led to “Charlotte’s Web.”',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-case-of-the-candy-box'),
  },
  {
    id: 'mansa-musa-and-the-golden-road',
    title: 'Mansa Musa and the Golden Road',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Cheddar the mouse is sure the richest king who ever lived must have had a LOT of cheese. Instead, {name} and Cheddar cross the Sahara with Mansa Musa’s golden caravan and find the treasure he loved even more: a whole city of books.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/mansa-musa-and-the-golden-road'),
  },
  {
    id: 'ashoka-and-the-kindness-pillars',
    title: 'Ashoka and the Kindness Pillars',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Dream the bunny tells the true story of Ashoka, an emperor of India who stopped fighting forever and filled his land with wells, shady trees, kind words carved in stone, and even hospitals for animals. {name} gets to plant a tree and help a sick animal.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/ashoka-and-the-kindness-pillars'),
  },
  {
    id: 'akbar-and-the-clever-court',
    title: 'Akbar and the Clever Court',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Rascal the raccoon tells the true story of Akbar, who became emperor of India at thirteen, loved books he couldn’t read himself, and filled his red stone city with clever friends. {name} tries two of witty Birbal’s famous riddles.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/akbar-and-the-clever-court'),
  },
  {
    id: 'gandhi-and-the-long-walk-to-the-sea',
    title: 'Gandhi and the Long Walk to the Sea',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Bramble the hedgehog, a big worrier, tells the true story of a boy so shy he ran home from school, who grew up to be Mahatma Gandhi and changed India peacefully, with a spinning wheel and a 24-day walk to the sea. {name} walks along.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/gandhi-and-the-long-walk-to-the-sea'),
  },
  {
    id: 'mandela-and-the-rainbow-nation',
    title: 'Mandela and the Rainbow Nation',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Luna the star pup, who counts everyone so nobody is left out, tells the true story of Nelson Mandela, who stood up to unfair rules in South Africa, waited patiently for 27 years, then forgave and brought everyone together. {name} counts along.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/mandela-and-the-rainbow-nation'),
  },
  {
    id: 'martin-luther-king-and-the-big-dream',
    title: 'Martin Luther King Jr. and the Big Dream',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Nova the cat, who likes to be asked before a hug, tells the true story of Martin Luther King Jr., who used his big, warm voice and peaceful marches to change unfair rules, and shared his dream with the whole country. {name} gets to share a dream too.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/martin-luther-king-and-the-big-dream'),
  },
  {
    id: 'abraham-lincoln-and-the-tall-hat',
    title: 'Abraham Lincoln and the Tall Hat',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Stretch the giraffe, the tallest and shyest of the friends, tells the true story of Abraham Lincoln: a log-cabin boy who borrowed every book he could find, kept notes in his tall hat, and grew a beard because an eleven-year-old girl wrote and asked him to. {name} gets to vote on the beard.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/abraham-lincoln-and-the-tall-hat'),
  },
  {
    id: 'teddy-roosevelt-and-the-very-first-teddy-bear',
    title: 'Teddy Roosevelt and the Very First Teddy Bear',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Grumpy-in-the-mornings Barnaby the bear can’t stop smiling about this true story: Teddy Roosevelt, a sickly boy with a bedroom museum, grew up to be president, said no to an unfair bear hunt, and gave the world the teddy bear. {name} visits a White House full of pets.',
    pages: 10,
    load: (): StoryModule =>
      import('./starter/true-stories/teddy-roosevelt-and-the-very-first-teddy-bear'),
  },
  {
    id: 'queen-elizabeth-and-the-golden-age',
    title: 'Queen Elizabeth and the Golden Age',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Bossy Merlin the eagle wants to be in charge of this story, but the true story of Queen Elizabeth I has a surprise for him: the queen who spoke six languages, loved plays and pearls, and ruled England for 45 years always listened first. {name} picks a royal treasure and a part in a play.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/queen-elizabeth-and-the-golden-age'),
  },
  {
    id: 'hatshepsut-and-the-ships-to-punt',
    title: 'Hatshepsut and the Ships to Punt',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Big, clumsy Tiny the dinosaur is often told he’s “too big” for things, so he loves this true story: Hatshepsut, one of the very few women to rule ancient Egypt as pharaoh, wore a pretend beard in her statues and sent ships to the mysterious Land of Punt. {name} sails along.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/hatshepsut-and-the-ships-to-punt'),
  },
  {
    id: 'queen-liliuokalani-and-her-songs',
    title: 'Queen Liliʻuokalani and Her Songs',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Nori the narwhal, who looks different from every sea friend and sings to the waves, tells the true story of Liliʻuokalani, the last queen of Hawaii, who wrote more than 150 songs, including “Aloha ʻOe,” and still helps Hawaiian children today. {name} picks an instrument and sings along.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/queen-liliuokalani-and-her-songs'),
  },
  {
    id: 'prince-shotoku-who-listened-to-ten',
    title: 'Prince Shōtoku Who Listened to Ten',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Hazel the owl gets overwhelmed when too many sounds come at once, so she can’t believe the legend of Prince Shōtoku of Japan, who could understand ten people talking at the same time. {name} learns his very first rule, and helps Hazel listen to one sound at a time.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/prince-shotoku-who-listened-to-ten'),
  },
  {
    id: 'the-kangxi-emperor-and-the-noon-shadow',
    title: 'The Kangxi Emperor and the Noon Shadow',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Quiet Mochi the panda tells the true story of the Kangxi Emperor, who became emperor of China at seven, studied every single day, settled a big argument by testing where a noon shadow would fall, and had a 47,000-word dictionary made. {name} helps with the test.',
    pages: 10,
    load: (): StoryModule =>
      import('./starter/true-stories/the-kangxi-emperor-and-the-noon-shadow'),
  },
  {
    id: 'cyrus-the-great-and-the-paradise-garden',
    title: 'Cyrus the Great and the Paradise Garden',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Opal the unicorn, who listens more than he talks, tells the true story of Cyrus the Great of Persia, who let everyone in his giant empire keep their own ways, let faraway people go home, and planted a garden so lovely it gave us the word “paradise.” {name} writes on clay and plants the garden.',
    pages: 10,
    load: (): StoryModule =>
      import('./starter/true-stories/cyrus-the-great-and-the-paradise-garden'),
  },
  {
    id: 'benito-juarez-the-shepherd-boy-who-learned-to-read',
    title: 'Benito Juárez, the Shepherd Boy Who Learned to Read',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Lumi the fox never, ever asks for help, until this true story: Benito Juárez, a Zapotec shepherd boy who couldn’t read or speak Spanish, walked over the mountains at twelve, asked for help, learned, and became president of Mexico. {name} packs for the walk and learns some Spanish.',
    pages: 10,
    load: (): StoryModule =>
      import('./starter/true-stories/benito-juarez-the-shepherd-boy-who-learned-to-read'),
  },
  {
    id: 'wangari-maathai-and-the-million-trees',
    title: 'Wangari Maathai and the Million Trees',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Tiny Lulu the firefly wonders if a little glow can help at all, until she tells the true story of Wangari Maathai of Kenya, who started planting trees with women all over the country, more than 51 million of them, and won the Nobel Peace Prize. {name} plants a tree by the light of a very small, very brave glow.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/wangari-maathai-and-the-million-trees'),
  },
  {
    id: 'emperor-pedro-and-the-talking-machine',
    title: 'Emperor Pedro and the Talking Machine',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Sparky the dragon usually tells tall tales, but this one’s true: Pedro II became emperor of Brazil at five, took some of Brazil’s first photographs, and was one of the first people ever to hear a telephone talk. {name} snaps a photo and speaks into the very first phone.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/emperor-pedro-and-the-talking-machine'),
  },
  {
    id: 'alfred-the-great-and-the-burnt-cakes',
    title: 'Alfred the Great and the Burnt Cakes',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Dot, Dash and Dusk, the three very different Moonmoths, tell the true story of Alfred the Great: the youngest brother who won a book by learning it by heart, the king who (legend says) burnt the cakes, made peace, invented a candle clock and learned Latin as a grown-up. {name} learns a poem and guards the candle.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/alfred-the-great-and-the-burnt-cakes'),
  },
  {
    id: 'jose-rizal-and-the-other-slipper',
    title: 'José Rizal and the Other Slipper',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Homer the otter has ten ideas at once, just like José Rizal, the Philippines’ national hero: he learned his letters at three, gave away his other slipper, spoke more than ten languages, became an eye doctor and drew one of the first Filipino comics. {name} helps Homer do one idea at a time.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/jose-rizal-and-the-other-slipper'),
  },
  {
    id: 'king-moshoeshoe-and-the-mountain-of-night',
    title: 'King Moshoeshoe and the Mountain of Night',
    mood: 'daytime',
    genre: 'trueLeaders',
    blurb:
      'Cheddar the mouse will NOT share his snacks with grumpy Mr. Nibbles, until he tells the true story of King Moshoeshoe, who made a safe home on a flat-topped mountain, welcomed every family who had lost theirs, and even sent food to an army that came to fight him. {name} packs food for the travellers and tries on a mountain hat.',
    pages: 10,
    load: (): StoryModule =>
      import('./starter/true-stories/king-moshoeshoe-and-the-mountain-of-night'),
  },
  {
    id: 'ancient-egypt-where-cats-were-royal',
    title: 'Ancient Egypt: Where Cats Were Royal',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Nova the cat is thrilled to discover a land where cats were treated like royalty: ancient Egypt, with its flooding Nile, picture writing, giant pyramids, a boy king’s golden treasure and the stone that cracked the code. {name} moves a pyramid block and writes in hieroglyphs.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/ancient-egypt-where-cats-were-royal'),
  },
  {
    id: 'mesopotamia-where-writing-began',
    title: 'Mesopotamia: Where Writing Began',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Rascal the raccoon’s wagon wheel keeps wobbling off, so he visits the land between two rivers, where people built the first cities, invented writing on clay, used some of the first wheels, counted in sixties and wrote the oldest complaint letter ever found. {name} writes on clay and helps fix the wheel.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/mesopotamia-where-writing-began'),
  },
  {
    id: 'indus-valley-the-tidy-cities',
    title: 'The Indus Valley: The Tidy Cities',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Merlin the eagle loves a good plan, so he flies to the Indus Valley, where people built neat brick cities with straight streets, covered drains, bathrooms in houses, a Great Bath, fair matching weights and a writing nobody can read yet. {name} plans a city too.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/indus-valley-the-tidy-cities'),
  },
  {
    id: 'ancient-china-silk-and-kites',
    title: 'Ancient China: Silk, Noodles and Kites',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Dream the bunny misses her family, so she visits ancient China, where people wrote with characters, spun silk from silkworms, ate 4,000-year-old noodles, built the Great Wall, flew the first kites and caught earthquakes with a dragon jar. {name} helps send a kind message home on a kite.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/ancient-china-silk-and-kites'),
  },
  {
    id: 'ancient-greece-games-and-stars',
    title: 'Ancient Greece: Games, Masks and Stars',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Luna the star pup can’t wait for a big race, so she visits ancient Greece, where people gave us the word “alphabet,” the first Olympic Games, theatres with masks, voting, the Parthenon, “Eureka!” and the star pictures we still use. {name} runs the race too, and nobody is left out.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/ancient-greece-games-and-stars'),
  },
  {
    id: 'ancient-rome-roads-and-baths',
    title: 'Ancient Rome: Roads, Baths and Snacks',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Barnaby the bear is grumpy in the morning, so he visits ancient Rome, where people built long straight roads, aqueducts, warm public baths, the Pantheon’s giant dome, Roman numerals and street-food counters. {name} helps Barnaby find out that mornings aren’t so bad.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/ancient-rome-roads-and-baths'),
  },
  {
    id: 'kush-the-kingdom-of-tall-pyramids',
    title: 'Kush: The Kingdom of Tall Pyramids',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Shy Stretch the giraffe visits the kingdom of Kush in ancient Nubia, where people built a giant mud-brick Deffufa, traded gold, drew giraffes on rocks, built more pyramids than Egypt, made iron and were led by tall, strong queens. {name} helps Stretch learn to stand tall.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/kush-the-kingdom-of-tall-pyramids'),
  },
  {
    id: 'the-maya-stargazers-of-the-rainforest',
    title: 'The Maya: Stargazers of the Rainforest',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Lulu the firefly is scared of the dark, so she visits the ancient Maya, who built pyramids in the rainforest, wrote in glyphs, used one of the first zeros, drank frothy chocolate, played with rubber balls and studied the night sky. {name} helps Lulu glow bravely under the stars.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-maya-stargazers-of-the-rainforest'),
  },
  {
    id: 'the-inca-cities-in-the-clouds',
    title: 'The Inca: Cities in the Clouds',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Opal the unicorn loves to listen, so he visits the Inca high in the Andes, who built Machu Picchu, fitted stones like puzzles, wove grass bridges, sent messages with listening runners, counted with knotted strings and grew hundreds of kinds of potatoes. {name} listens too.',
    pages: 10,
    load: (): StoryModule => import('./starter/true-stories/the-inca-cities-in-the-clouds'),
  },
  {
    id: 'polynesian-wayfinders-sailing-by-the-stars',
    title: 'Polynesian Wayfinders: Sailing by the Stars',
    mood: 'daytime',
    genre: 'ancientWorlds',
    blurb:
      'Nori the narwhal loves to sing to the waves, so she sails with the Polynesian wayfinders, who crossed the biggest ocean in double canoes with no maps, following stars, songs, waves, birds and clouds to Hawaiʻi, New Zealand and Rapa Nui. {name} learns to sing the way home.',
    pages: 10,
    load: (): StoryModule =>
      import('./starter/true-stories/polynesian-wayfinders-sailing-by-the-stars'),
  },
  {
    id: 'the-sun-our-very-own-star',
    title: 'The Sun: Our Very Own Star',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Sparky the dragon is sure he’s hotter than the Sun, so he takes {name} to find out: the Sun is a star, a million Earths could fit inside, its light takes eight minutes to reach us, plants turn sunshine into food, and sun storms paint the sky with dancing lights.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/the-sun-our-very-own-star'),
  },
  {
    id: 'the-moon-is-not-cheese',
    title: 'The Moon Is Not Cheese (Sorry, Cheddar)',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Cheddar the mouse is sure the Moon is a giant cheese, so {name} helps him find out the truth: the Moon is rock, it shines with sunlight, it changes shape every month, its craters look like cheese holes, astronauts left footprints there, and it pulls the tides. Then comes a happy surprise.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/the-moon-is-not-cheese'),
  },
  {
    id: 'mercury-and-venus-the-hot-neighbours',
    title: 'Mercury and Venus: The Hot Neighbours',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Nova the cat likes her space, and so do Mercury and Venus, the two planets closest to the Sun. {name} finds out that Mercury is tiny and speedy with birthdays every three months, and Venus is Earth’s sizzling twin, where the Sun rises in the west, and that shines as the evening star.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/mercury-and-venus-the-hot-neighbours'),
  },
  {
    id: 'earth-our-blue-home',
    title: 'Earth: Our Blue Home',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Dream the bunny misses her family, until she remembers that everyone shares one home. {name} explores Earth with Dream: the just-right planet, a blue marble from space, covered in oceans, wrapped in air, hot in the middle, full of life, and ours to take care of together.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/earth-our-blue-home'),
  },
  {
    id: 'mars-the-red-planet',
    title: 'Mars: The Red Planet',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Rascal the raccoon’s robot car keeps getting stuck, so he takes {name} to Mars, the rusty red planet with the biggest volcano and two potato moons, where real robot rovers drive, get stuck, keep trying, and even fly a tiny helicopter.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/mars-the-red-planet'),
  },
  {
    id: 'jupiter-the-giant-planet',
    title: 'Jupiter: The Giant Planet',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Barnaby the bear loves big things, so he takes {name} to Jupiter, the biggest planet of all: a swirly ball of gas with a storm bigger than Earth, days only ten hours long (not nearly enough nap time), and nearly a hundred moons, including volcano Io and icy Europa.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/jupiter-the-giant-planet'),
  },
  {
    id: 'saturn-and-its-sparkly-rings',
    title: 'Saturn and Its Sparkly Rings',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Nori the narwhal looks different, and so does Saturn! {name} sings along to the ringed planet: rings of billions of icy pieces, a planet that would float in a bathtub, a six-sided storm, more moons than any other planet, and the spaceship Cassini that made Saturn sing.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/saturn-and-its-sparkly-rings'),
  },
  {
    id: 'uranus-neptune-and-little-pluto',
    title: 'Uranus, Neptune and Little Pluto',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Shy Stretch the giraffe takes {name} far away to the icy blue planets: Uranus, which rolls on its side and has 21-year seasons; windy Neptune, which was found with maths; and little Pluto with its heart, named by an eleven-year-old girl. Being different is what makes them special.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/uranus-neptune-and-little-pluto'),
  },
  {
    id: 'stars-and-star-pictures',
    title: 'Stars and Star Pictures',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Luna the star pup can hardly wait for dark so she can count every star. With {name}, she finds out that stars are faraway suns, why they twinkle, what their colours mean, the star pictures people see around the world, and that there are far too many stars to count.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/stars-and-star-pictures'),
  },
  {
    id: 'astronauts-and-rockets',
    title: 'Astronauts and Rockets',
    mood: 'daytime',
    genre: 'learnSpace',
    blurb:
      'Merlin the eagle loves plans, and nothing needs a better plan than going to space! {name} learns how rockets work, meets the first people in space, and finds out how astronauts float, sleep, eat tortillas and exercise on a space station that sees sixteen sunrises a day.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/astronauts-and-rockets'),
  },
  {
    id: 'whales-the-giants-of-the-sea',
    title: 'Whales: The Giants of the Sea',
    mood: 'daytime',
    genre: 'learnOceans',
    blurb:
      'Homer the otter’s busy brain spots a whale, and off he goes with {name}! They find out that whales breathe air, that the blue whale is the biggest animal ever, that humpbacks sing, that calves drink milk, and that whales nap standing up. Listening to whale song calms Homer’s busy brain.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/whales-the-giants-of-the-sea'),
  },
  {
    id: 'the-octopus-and-its-eight-arms',
    title: 'The Octopus and Its Eight Arms',
    mood: 'daytime',
    genre: 'learnOceans',
    blurb:
      'Bramble the hedgehog worries and curls into a ball, until she meets an octopus with three hearts, blue blood, eight tasting arms and lots of clever tricks for feeling safe: changing colour, squirting ink, squeezing through tiny gaps and hiding in coconut shells. {name} helps Bramble find a trick of her own.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/the-octopus-and-its-eight-arms'),
  },
  {
    id: 'coral-reefs-and-sea-turtles',
    title: 'Coral Reefs and Sea Turtles',
    mood: 'daytime',
    genre: 'learnOceans',
    blurb:
      'Mimi the turtle likes to take things slowly, so {name} swims along at Mimi’s pace to a coral reef, an underwater city built by tiny animals, with clownfish, sand-making parrotfish and polite fish waiting at a cleaning station, then meets sea turtles who swim all the way home to the beach where they hatched.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/coral-reefs-and-sea-turtles'),
  },
  {
    id: 'glowing-creatures-of-the-deep-sea',
    title: 'Glowing Creatures of the Deep Sea',
    mood: 'daytime',
    genre: 'learnOceans',
    blurb:
      'Lulu the firefly is scared of the dark, but {name} holds her wing, and down {name} and Lulu dive to the deepest, darkest sea, where most animals make their own light: an anglerfish with a glowing fishing rod, sparkly lanternfish, glow-to-hide tummies, a giant squid with dinner-plate eyes, and waves that sparkle blue.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/glowing-creatures-of-the-deep-sea'),
  },
  {
    id: 'tyrannosaurus-rex-the-tyrant-lizard-king',
    title: 'Tyrannosaurus Rex: The Tyrant Lizard King',
    mood: 'daytime',
    genre: 'learnDinosaurs',
    blurb:
      'Tiny the dinosaur is big and clumsy, and his hero is T. rex! With {name}, he finds out how T. rex was as long as a bus, had banana-sized teeth and a giant bite, had tiny but strong arms, a super sniffer and maybe fluffy babies, and meets Sue, the famous skeleton.',
    pages: 10,
    load: (): StoryModule =>
      import('./starter/learning-nook/tyrannosaurus-rex-the-tyrant-lizard-king'),
  },
  {
    id: 'the-long-neck-dinosaurs',
    title: 'The Long-Neck Dinosaurs',
    mood: 'daytime',
    genre: 'learnDinosaurs',
    blurb:
      'Shy Stretch the giraffe meets dinosaurs even taller than he is: the gentle long-necked sauropods, the biggest animals ever to walk on land. {name} finds out about high-reaching Brachiosaurus, whip-tailed Diplodocus, swallowed-whole leaves, airy bones, football-sized eggs and families walking together.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/the-long-neck-dinosaurs'),
  },
  {
    id: 'mary-anning-and-the-fossil-beach',
    title: 'Mary Anning and the Fossil Beach',
    mood: 'daytime',
    genre: 'learnDinosaurs',
    blurb:
      'Hazel the owl loves quiet looking, so she takes {name} to the beach where Mary Anning, a girl in England long ago, found fossils in the cliffs: a giant fish lizard, a long-necked sea reptile some thought was fake, a flying reptile, and even fossil poo! Quiet noticing is a superpower.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/mary-anning-and-the-fossil-beach'),
  },
  {
    id: 'dinosaurs-that-became-birds',
    title: 'Dinosaurs That Became Birds',
    mood: 'daytime',
    genre: 'learnDinosaurs',
    blurb:
      'Merlin the eagle has a very important announcement: he is a dinosaur! He proves it to {name} with fluffy feathered dinosaurs, a turkey-sized Velociraptor, toothy Archaeopteryx, four-winged Microraptor and a dinosaur sitting on its nest. Birds are living dinosaurs, and there are 11,000 kinds!',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/dinosaurs-that-became-birds'),
  },
  {
    id: 'from-the-wheel-to-the-bicycle',
    title: 'From the Wheel to the Bicycle',
    mood: 'daytime',
    genre: 'learnInventions',
    blurb:
      'Rascal the raccoon’s junk bike keeps tipping into the hedge, so {name} helps him learn how bikes were invented: from the wheel to a pedal-less running machine, the bumpy boneshaker, the towering penny-farthing, the safety bicycle, squishy air tyres and a woman who rode around the world.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/from-the-wheel-to-the-bicycle'),
  },
  {
    id: 'the-light-bulb-and-the-long-glow',
    title: 'The Light Bulb and the Long Glow',
    mood: 'daytime',
    genre: 'learnInventions',
    blurb:
      'Lulu the firefly is scared of the dark, so she and {name} fly back in time to see how people lit the night: from candles and gas lamps to glowing bulbs that popped too fast, Joseph Swan’s lit-up house, Thomas Edison’s thousands of tries, Lewis Latimer’s longer-lasting bulbs, and today’s cosy night lights.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/the-light-bulb-and-the-long-glow'),
  },
  {
    id: 'the-telephone-from-wires-to-video-calls',
    title: 'The Telephone: From Wires to Video Calls',
    mood: 'daytime',
    genre: 'learnInventions',
    blurb:
      'Dream the bunny misses her family and wishes she could hear their voices, so {name} helps her discover how people learned to talk across great distances: slow letters, beeping telegraphs, Alexander Graham Bell’s telephone, switchboard operators, spinning dials, a brick-sized mobile phone, and finally a video call home.',
    pages: 10,
    load: (): StoryModule =>
      import('./starter/learning-nook/the-telephone-from-wires-to-video-calls'),
  },
  {
    id: 'the-wright-brothers-first-flight',
    title: 'The Wright Brothers’ First Flight',
    mood: 'daytime',
    genre: 'learnInventions',
    blurb:
      'Sparky the dragon brags that dragons invented flying, then crash-lands with {name} into the true story of Wilbur and Orville Wright: a whirring toy, a bicycle shop, twisting wings like birds, windy Kitty Hawk, 200 tiny test wings, a coin toss and the first 12-second flight in 1903.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/the-wright-brothers-first-flight'),
  },
  {
    id: 'my-heart-goes-thump',
    title: 'My Heart Goes Thump',
    mood: 'daytime',
    genre: 'learnBody',
    blurb:
      'Rory the lion has big feelings that make his heart go THUMP, so he and {name} find out what a heart is: a fist-sized pump that sends blood from nose to toes, goes lub-dub, beats faster when you run, and slows down with a few calm breaths.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/my-heart-goes-thump'),
  },
  {
    id: 'my-busy-brain',
    title: 'My Busy Brain',
    mood: 'daytime',
    genre: 'learnBody',
    blurb:
      'Homer the otter’s brain jumps from shells to fish to bubbles, so he and {name} take a tour of the brain, one thing at a time: the bony helmet, billions of message-sending neurons, super-fast reflexes, the balance helper, practice paths and the dreams it makes at night.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/my-busy-brain'),
  },
  {
    id: 'the-big-food-journey',
    title: 'The Big Food Journey',
    mood: 'daytime',
    genre: 'learnBody',
    blurb:
      'Gumdrop the koala only likes his favourite leaves, so he and {name} follow a snack on its big journey: chomping teeth, tasting tongue, a squeezy food pipe, a sloshing stomach, a long curly tube, and out the other end. Then it’s time for one tiny, brave new bite.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/the-big-food-journey'),
  },
  {
    id: 'my-five-senses',
    title: 'My Five Senses',
    mood: 'daytime',
    genre: 'learnBody',
    blurb:
      'Hazel the owl notices everything, and sometimes it’s too much, so she and {name} explore the five senses one at a time: pupils, eardrums and the tiniest bone, sniffing noses, taste buds and fingertips. Then Hazel shares her calm plan for when the world gets too loud.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/my-five-senses'),
  },
  {
    id: 'thunder-and-lightning',
    title: 'Thunder and Lightning',
    mood: 'daytime',
    genre: 'learnWeather',
    blurb:
      'Luna the wolf pup is NOT scared of thunder (she’s just hiding under a blanket for fun), so she and {name} find out what a storm really is: bumping ice, a giant spark hotter than the Sun, a boom that is only a sound, and a counting trick that tells how far away it is.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/thunder-and-lightning'),
  },
  {
    id: 'where-rain-comes-from',
    title: 'Where Rain Comes From',
    mood: 'daytime',
    genre: 'learnWeather',
    blurb:
      'Mochi the panda loves quiet rainy days, so she and {name} follow a raindrop around the water cycle: up from a puddle as invisible vapour, into a fluffy cloud, down as rain shaped like a bun, back to the sea, and out the other side as a rainbow.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/where-rain-comes-from'),
  },
  {
    id: 'the-four-seasons',
    title: 'The Four Seasons',
    mood: 'daytime',
    genre: 'learnWeather',
    blurb:
      'Maple the red panda doesn’t like sharing his bamboo, so his grandma says to watch how the seasons share with everyone. He and {name} find out why the Earth has seasons: a tilted planet, spring buds, long summer days, crunchy autumn leaves, snowy winters, Christmas at the beach, and places where it’s warm all year.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/the-four-seasons'),
  },
  {
    id: 'snow-ice-and-winter-sleep',
    title: 'Snow, Ice and Winter Sleep',
    mood: 'daytime',
    genre: 'learnWeather',
    blurb:
      'Barnaby the sleepy bear says winter is his favourite season, and he and {name} find out why: six-armed snowflakes, Snowflake Bentley’s first snowflake photo, ice that floats, snow tunnels for mice, clever animal winter plans, and the long, cosy winter sleep of bears.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/snow-ice-and-winter-sleep'),
  },
  {
    id: 'drums-of-west-africa',
    title: 'Drums of West Africa',
    mood: 'daytime',
    genre: 'learnMusic',
    blurb:
      'Rory the lion’s grandpa says, “Let the drum roar for you,” so Rory and {name} visit West Africa: the hand-played djembe with its BOOM, go and PA, a talking drum that copies voices, call and response, griots singing old stories with the kora, and dancers and drummers talking without words.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/drums-of-west-africa'),
  },
  {
    id: 'the-steelpan-of-trinidad',
    title: 'The Steelpan of Trinidad',
    mood: 'daytime',
    genre: 'learnMusic',
    blurb:
      'Nori the narwhal feels shy about looking different, so she and {name} swim to Trinidad and Tobago to meet an instrument that started out different too: music from bamboo and biscuit tins, dents that make notes, old oil drums hammered into steelpans, and steel bands of a hundred players at Carnival.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/the-steelpan-of-trinidad'),
  },
  {
    id: 'sitar-and-tabla-of-india',
    title: 'Sitar and Tabla of India',
    mood: 'daytime',
    genre: 'learnMusic',
    blurb:
      'Opal the unicorn wants every note to be perfect, so he and {name} listen to India’s classical music: a long-necked sitar with strings that sing by themselves, ragas for mornings and rainy days, two little tabla drums you can say out loud (dha, dhin, na!), rhythm circles, and musicians who make up music as they play.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/sitar-and-tabla-of-india'),
  },
  {
    id: 'instruments-around-the-world',
    title: 'Instruments Around the World',
    mood: 'daytime',
    genre: 'learnMusic',
    blurb:
      'The Moonmoths, Dot, Dash and Dusk, are tired of being mixed up, so they fly {name} around the world to meet instruments that are all different too: the didgeridoo, the guzheng, Andean panpipes, the thumb-plucked mbira, the “jumping flea” ukulele and Scottish bagpipes, until they all play together in one band.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/instruments-around-the-world'),
  },
  {
    id: 'van-gogh-and-the-starry-night',
    title: 'Van Gogh and the Starry Night',
    mood: 'daytime',
    genre: 'learnArtists',
    blurb:
      'Nova the cat needs her own quiet space, so she and {name} meet a painter who loved quiet fields and big skies: Vincent van Gogh, who practised every day, found bright colours in sunny France, painted sunflowers for a friend, wrote to his brother Theo and swirled the stars in The Starry Night.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/van-gogh-and-the-starry-night'),
  },
  {
    id: 'frida-kahlo-paints-herself',
    title: 'Frida Kahlo Paints Herself',
    mood: 'daytime',
    genre: 'learnArtists',
    blurb:
      'Braille the axolotl finds reading hard and does it her own way, so she and {name} meet Frida Kahlo, who found her own way to paint: the bright Blue House in Mexico, a mirror above her bed, self-portraits with flowers in her hair, monkeys and parrots, and a painting that went all the way to Paris.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/frida-kahlo-paints-herself'),
  },
  {
    id: 'hokusai-and-the-great-wave',
    title: 'Hokusai and the Great Wave',
    mood: 'daytime',
    genre: 'learnArtists',
    blurb:
      'Mochi the panda likes to draw quietly on her own, so she and {name} meet Hokusai, a Japanese artist who drew every day of his long life: carving woodblocks, printing pictures of snowy Mount Fuji, and making The Great Wave, with its claw-like foam, three little boats and a brand-new blue.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/hokusai-and-the-great-wave'),
  },
  {
    id: 'matisse-paints-with-scissors',
    title: 'Matisse Paints with Scissors',
    mood: 'daytime',
    genre: 'learnArtists',
    blurb:
      'Bramble the hedgehog worries about mistakes, so she and {name} meet Henri Matisse, who started painting in bed, used wild colours that made people call him a wild beast, and, when standing to paint got too hard, picked up scissors and cut out stars, leaves, swimmers and a giant snail.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/matisse-paints-with-scissors'),
  },
  {
    id: 'when-i-feel-angry',
    title: 'When I Feel Angry',
    mood: 'daytime',
    genre: 'learnFeelings',
    blurb:
      'Tiny the dinosaur knocks over Rory’s tower, and Rory ROARS. Together, Rory and {name} learn what anger really is: body clues, a brain alarm that beeps for small things, an anger thermometer, “name it to tame it,” calm-down tools, using words, and saying sorry and building again.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/when-i-feel-angry'),
  },
  {
    id: 'when-i-feel-worried',
    title: 'When I Feel Worried',
    mood: 'daytime',
    genre: 'learnFeelings',
    blurb:
      'Bramble the hedgehog is worried about her first swimming lesson, so she and {name} learn what worry is and what helps: a brain guard that rings too often, snowballing what-ifs, belly breathing, a worry jar, worry-detective questions, sharing with a grown-up, and tiny brave steps into the pool.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/when-i-feel-worried'),
  },
  {
    id: 'when-i-miss-someone',
    title: 'When I Miss Someone',
    mood: 'daytime',
    genre: 'learnFeelings',
    blurb:
      'Dream the bunny misses her grandma, who lives far across the sea, so she and {name} learn what missing someone really means, and what helps: saying it out loud, photos and memories, a drawing in the post, a video call across time zones, waving at the same Moon, and counting the sleeps.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/when-i-miss-someone'),
  },
  {
    id: 'asking-for-help-is-brave',
    title: 'Asking for Help Is Brave',
    mood: 'daytime',
    genre: 'learnFeelings',
    blurb:
      'Lumi the fox likes to do everything alone, until a kite gets stuck in the tallest tree. Lumi and {name} find out that everyone needs help: astronauts have Mission Control, geese take turns at the front, ants carry crumbs together, and asking “Can you help me, please?” is a brave, clever thing to do.',
    pages: 10,
    load: (): StoryModule => import('./starter/learning-nook/asking-for-help-is-brave'),
  },
  {
    id: 'cinderella',
    title: 'Cinderella and the Starlight Ball',
    mood: 'bedtime',
    genre: 'fairytales',
    blurb: 'A pumpkin coach, a moonlight gown and a lost glass slipper at the Starlight Ball.',
    pages: 10,
    load: (): StoryModule => import('./starter/cinderella'),
  },
  {
    id: 'admiral-gustwhistle-cannot-hear-small-things',
    title: 'Admiral Gustwhistle Cannot Hear Small Things',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'A grand eagle in a hat three sizes too big hums over anyone smaller than his hat, so a beetle with a wobbly antenna has a song for that. {name} helps her roll it out, past a very ticklish bull and all the way up to a cloud.',
    pages: 17,
    load: (): StoryModule => import('./fables/admiral-gustwhistle-cannot-hear-small-things'),
  },
  {
    id: 'alastair-buttonbright-pops-another-button',
    title: 'Alastair Buttonbright Pops Another Button',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Alastair Buttonbright names everything after himself, and every boast pops a button off his coat. When he finds a statue that “proves” people beat lions, an old star-counting lioness asks who carved it, and {name} draws a better picture.',
    pages: 16,
    load: (): StoryModule => import('./fables/alastair-buttonbright-pops-another-button'),
  },
  {
    id: 'albertine-humpleby-sees-something-enormous',
    title: 'Albertine Humpleby Sees Something Enormous',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Albertine the camel has written her postcards before she has seen anything. Whelkins the jerboa has a list of worries as long as his ears. Something is bobbing far out at sea, and it looks ENORMOUS. Bob, bob, chant along with {name}: what can it be?',
    pages: 14,
    load: (): StoryModule => import('./fables/albertine-humpleby-sees-something-enormous'),
  },
  {
    id: 'alfonso-scratchwell-would-rather-have-breakfast',
    title: 'Alfonso Scratchwell Would Rather Have Breakfast',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'A hungry, grumpy rooster digs up a giant jewel. His duck pal says they’re rich. He asks if you can eat rich. With {name}’s sharp eyes, the jewel finds the one place it’s truly useful, and everyone gets the treasure they really need.',
    pages: 15,
    load: (): StoryModule => import('./fables/alfonso-scratchwell-would-rather-have-breakfast'),
  },
  {
    id: 'arabella-warbleby-must-never-sing-at-lunchtime',
    title: 'Arabella Warbleby Must Never Sing at Lunchtime',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Rule number one: nightingales love to sing. Rule number two: they must NEVER sing in the daytime. Guess what happens? A blunt postbat, a lonely goose in pearls and {name} bend the rules at lunchtime.',
    pages: 18,
    load: (): StoryModule => import('./fables/arabella-warbleby-must-never-sing-at-lunchtime'),
  },
  {
    id: 'augustin-velvetroar-will-do-anything',
    title: 'Augustin Velvetroar Will Do Anything (Almost)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Augie the lion wants to marry Bryony the porcupine, and her very tidy dad has a list. Comb the mane, trim the claws, sock on the tail, slippers, whispering, cress… The list keeps growing until {name} asks the one question nobody thought of, and a lavender sneeze sends everything flying.',
    pages: 14,
    load: (): StoryModule => import('./fables/augustin-velvetroar-will-do-anything'),
  },
  {
    id: 'auntie-bisi-is-a-very-poorly-lion',
    title: 'Auntie Bisi Is a Very Poorly Lion (Cough, Cough, GOBBLE)',
    mood: 'bedtime',
    genre: 'fablesClever',
    blurb:
      'Auntie Bisi plays a terribly poorly lion under the dining table, and every toy that visits gets gobbled. {name} notices that lots go in and nobody comes out.',
    pages: 15,
    load: (): StoryModule => import('./fables/auntie-bisi-is-a-very-poorly-lion'),
  },
  {
    id: 'auntie-bronwen-teaches-a-sneaky-game',
    title: 'Auntie Bronwen Teaches a Sneaky Game (Aw-hic-OOO!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Auntie Bronwen teaches her lanky wolf pup a cheeky game called Sneaky Paws, and claps when he nabs a strawberry. Then her toast goes missing. And her welly. And her hair peg… Luckily {name} invents a much better game.',
    pages: 14,
    load: (): StoryModule => import('./fables/auntie-bronwen-teaches-a-sneaky-game'),
  },
  {
    id: 'auntie-plumbly-packs-one-more-bite',
    title: 'Auntie Plumbly Packs One More Bite',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'One more nibble, one more bite! Auntie Plumbly the goose has an apron with twelve pockets and a pumpkin “for later”. So when grumpy Grumbletum the cloud rumbles in at bedtime, the cranes float up to the Roost Tree, and the geese go… PLOP. {name} knows what has to go, and nobody guesses why the cloud was rumbling.',
    pages: 16,
    load: (): StoryModule => import('./fables/auntie-plumbly-packs-one-more-bite'),
  },
  {
    id: 'aurelia-highcrest-throws-away-the-untidy-ones',
    title: 'Aurelia Highcrest Throws Away the Untidy Ones',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'A very grand eagle flicks away every feather that isn’t perfect. A sleepy owl keeps everything, even a birthday raisin. And a cheerful magpie down the mountain is collecting something. {name} spots whose feathers they really are.',
    pages: 14,
    load: (): StoryModule => import('./fables/aurelia-highcrest-throws-away-the-untidy-ones'),
  },
  {
    id: 'barnstable-pouchley-is-saving-it-for-later',
    title: 'Barnstable Pouchley Is Saving It for Later',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'A hamster who keeps everything in his cheeks “for later”. A meerkat who measures his porch light with a ruler. One wish each, and whatever one wishes, the other gets two. So they wait… and wait… A hushed goodnight book where {name} spots what Barnstable has been saving all along.',
    pages: 17,
    load: (): StoryModule => import('./fables/barnstable-pouchley-is-saving-it-for-later'),
  },
  {
    id: 'barnstorm-fetlock-falls-in-the-brook-on-purpose',
    title: 'Barnstorm Fetlock Falls in the Brook (On Purpose)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Barnstorm Fetlock, a donkey who sings “Oh woe!” about everything, discovers that a fall in Fizzleford Brook melts his salty, sugary, sherbety load away. So he keeps falling in. On purpose. Until {name} and Granny Chalkhorn try a little bucket test.',
    pages: 16,
    load: (): StoryModule => import('./fables/barnstorm-fetlock-falls-in-the-brook-on-purpose'),
  },
  {
    id: 'bartholomew-woolstrap-caught-one-this-big',
    title: 'Bartholomew Woolstrap Caught One THIS Big',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Bartholomew Woolstrap the yak only wants a fish THIS big for his Brag Board, so every time a teeny tiny fish says “Let me go, let me grow!”, back it goes. SPLOSH! {name} is the only one who notices it’s the same fish every single time.',
    pages: 14,
    load: (): StoryModule => import('./fables/bartholomew-woolstrap-caught-one-this-big'),
  },
  {
    id: 'bartleby-blubbington-would-rather-get-soggy',
    title: 'Bartleby Blubbington Would Rather Get Soggy',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Rule Four: NEVER put Bartleby and Henrietta in the same boat. They have been cross for thirty years over a snowball nobody remembers throwing. So of course there is only one ferry to the Pie Fair, and it has a plug, and Henrietta can sing very, very high. Deckhand {name} points out the obvious.',
    pages: 16,
    load: (): StoryModule => import('./fables/bartleby-blubbington-would-rather-get-soggy'),
  },
  {
    id: 'bartolo-grinwater-comes-from-grand-crocodiles',
    title: 'Bartolo Grinwater Comes From Very Grand Crocodiles (Whirr!)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Bartolo the crocodile says his family are queens, champions and moon-swimmers. Saffi the fennec fox has one question, “Hmm. Then what’s THAT?”, and his bow tie keeps spinning. {name} paints the portrait and finds out the true story is the best one.',
    pages: 17,
    load: (): StoryModule => import('./fables/bartolo-grinwater-comes-from-grand-crocodiles'),
  },
  {
    id: 'bartrum-hushmane-must-never-hear-a-rooster',
    title: 'Bartrum Hushmane Must NEVER Hear a Rooster (Hmm-hmm-HMMM)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Rule one: lions love a big morning roar. Rule three: a lion must NEVER hear a rooster, or his mane boings straight up. So Bartrum hums all day and mishears everything, until {name} meets an elephant the size of a hill who is hiding from a gnat.',
    pages: 18,
    load: (): StoryModule => import('./fables/bartrum-hushmane-must-never-hear-a-rooster'),
  },
  {
    id: 'bellamy-roarwell-and-the-very-last-deckchair',
    title: 'Bellamy Roarwell and the Very Last Deckchair',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'A sunburnt lion and a lifeguard bear both want the last deckchair on a beach with two suns, so they tug, and tug, and SNAP. Guess who strolls up with a flask of tea? {name} helps them finally finish their grabby-paws song.',
    pages: 14,
    load: (): StoryModule => import('./fables/bellamy-roarwell-and-the-very-last-deckchair'),
  },
  {
    id: 'bellows-blusterby-counts-his-puffs',
    title: 'Bellows Blusterby Counts His Puffs',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Bellows the North Wind keeps score of everything, so he bets the sleepy Sun he can blow the cloak off a little mole. Puff one hundred knocks a very proud oak flat on his back, but {name} has been watching the reeds. A warm, slow bedtime story about the strongest kind of gentle.',
    pages: 17,
    load: (): StoryModule => import('./fables/bellows-blusterby-counts-his-puffs'),
  },
  {
    id: 'benedito-stays-cool-as-a-puddle',
    title: 'Benedito Stays Cool as a Puddle',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Benedito the capybara keeps a tangerine on his head and his cool in every splash. Bluffington the cockatoo talks very brave, right up until a gull grabs the mango buns. Then {name} spots why the gull is so hungry, and Bluffington finds out what brave really means.',
    pages: 12,
    load: (): StoryModule => import('./fables/benedito-stays-cool-as-a-puddle'),
  },
  {
    id: 'bettany-splashcroft-has-thought-of-everything',
    title: 'Bettany Splashcroft Has Thought of Everything',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Bettany the kingfisher has a cat bell, a fox fence and a NO BIG FEET sign, all pointing at the land. She would like {name} to stop looking at the sea behind her, please. It is very rude. And it is getting closer.',
    pages: 13,
    load: (): StoryModule => import('./fables/bettany-splashcroft-has-thought-of-everything'),
  },
  {
    id: 'bosco-trowelby-gets-three-tips-and-one-big-fib',
    title: 'Bosco Trowelby Gets Three Tips (and One Big Fib)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Bosco the hippo measures everything in bricks, and the nightingale’s song is a hundred bricks long, so he builds her a little house with a door. No song on Wednesday, none on Thursday. On Friday she trades three tips for her freedom, and on the same day Bosco forgets every one.',
    pages: 13,
    load: (): StoryModule => import('./fables/bosco-trowelby-gets-three-tips-and-one-big-fib'),
  },
  {
    id: 'bramley-meadowbulk-waits-out-the-weather',
    title: 'Bramley Meadowbulk Waits Out the Weather (Poke, Poke, Breathe)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'A huge bull who is scared of thunder shelters in the tidiest cave on the hill, and its goat would like him OUT, please, poke, poke. Bramley has a little song for big feelings. It turns out somebody else needs it too.',
    pages: 15,
    load: (): StoryModule => import('./fables/bramley-meadowbulk-waits-out-the-weather'),
  },
  {
    id: 'brindle-clackworth-walks-perfectly-straight',
    title: 'Brindle Clackworth Walks Perfectly Straight',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Brindle Clackworth, a crab with a whistle and twelve identical charts, is teaching her son to walk straight. She is very good at walking straight. (The pictures disagree.) {name} is the assistant, and asks one small question.',
    pages: 17,
    load: (): StoryModule => import('./fables/brindle-clackworth-walks-perfectly-straight'),
  },
  {
    id: 'brisket-is-guarding-the-hay',
    title: 'Brisket Is Guarding the Hay (He Doesn’t Even Like Hay)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Brisket the scruffy farm dog has one rule: if it’s soft, he’s on it. So when he flops in the hay and won’t let a very hungry ox have any, the thunder gets louder and louder, until {name} asks the question nobody has dared to ask.',
    pages: 13,
    load: (): StoryModule => import('./fables/brisket-is-guarding-the-hay'),
  },
  {
    id: 'bubba-splotch-jumps-before-bedtime',
    title: 'Bubba Splotch Jumps Before Bedtime (HUP!)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'A bath-time game of frogs in a marsh turns real when Mum’s elbow pulls the plug. Now Bubba, who always jumps first, and Pipette, who always asks “How do we get out?”, need a new pond, and {name} and Mum are on the case in their towels.',
    pages: 18,
    load: (): StoryModule => import('./fables/bubba-splotch-jumps-before-bedtime'),
  },
  {
    id: 'busy-tapperly-is-not-resting-yet',
    title: 'Busy Tapperly Is Not Resting Yet',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Tapperly the woodpecker has seventeen tools, ninety-three jobs and absolutely no time to rest. So why does the wisest walrus on the moon keep loosening his fiddle bow? {name} spots the answer long before Tapperly does.',
    pages: 15,
    load: (): StoryModule => import('./fables/busy-tapperly-is-not-resting-yet'),
  },
  {
    id: 'but-the-pot-is-still-empty-said-mrs-crankshaw',
    title: 'But the Pot Is Still Empty, Said Mrs Crankshaw',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'A hungry walrus arrives for supper, and Mrs Crankshaw’s soup pot is empty. Her partridge, her rooster and her goose are all FAR too important to help. True, true. But the pot is still empty! Until {name} finds a job for every important bird.',
    pages: 13,
    load: (): StoryModule => import('./fables/but-the-pot-is-still-empty-said-mrs-crankshaw'),
  },
  {
    id: 'buzzleby-grandsby-made-all-that-dust',
    title: 'Buzzleby Grandsby Made ALL That Dust (Monday to Sunday)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Seven days across the desert, and every day Buzzleby the fly sits on the wagon wheel, shouts a headline and gives himself a medal for all that dust. Morwenna the camel, who is doing all the pulling, is not impressed. Then {name} notices what the dust does without him. (A little of The Fox and the Mosquitoes is tucked inside.)',
    pages: 17,
    load: (): StoryModule => import('./fables/buzzleby-grandsby-made-all-that-dust'),
  },
  {
    id: 'captain-branchleys-antlers-hold-everything',
    title: 'Captain Branchley’s Antlers Hold Everything (Hoof It!)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Captain Branchley of the Bracken Ridge Rescue Crew is very proud of his antlers, which hold a foghorn, a soup flask and a wind-chime, and not at all proud of his knobbly legs. Then a marmot needs rescuing, a storm rolls in, and spotter {name} finds out which part of the captain really saves the day.',
    pages: 12,
    load: (): StoryModule => import('./fables/captain-branchleys-antlers-hold-everything'),
  },
  {
    id: 'captain-buffington-wants-to-know-who-did-it',
    title: 'Captain Buffington Wants to Know Who Did It (HIC!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Captain Buffington is too busy polishing his twelve buttons to watch the sky, so when his boat tips over he blames the Sea. “Not me! Not me!” says the Sea. So who was it? {name} follows the trail of flapping flags, backwards feathers and flying socks to a very sorry little wind.',
    pages: 17,
    load: (): StoryModule => import('./fables/captain-buffington-wants-to-know-who-did-it'),
  },
  {
    id: 'captain-clampworth-checks-your-lunch',
    title: 'Captain Clampworth Checks Your Lunch (TWEET!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'A ribbony kite keeps swooping off with the pigeons’ picnic, so they vote in a hawk with a whistle to guard it. Rule One: he checks every lunch. By eating it. Shout “Coo, coo, what can we do?” along with them, until {name} spots why the kite never lands. With a sleepy little twist from an old fable about bothers you already know.',
    pages: 14,
    load: (): StoryModule => import('./fables/captain-clampworth-checks-your-lunch'),
  },
  {
    id: 'captain-grumbleclap-picks-the-tallest-tree',
    title: 'Captain Grumbleclap Picks the Tallest Tree',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Five Sky Keepers each pick a tree to look after: the tallest, the prettiest, the shiniest, the pointiest… and one wise owl picks a lumpy olive. Only {name} keeps asking the big shout-along question: what can a tree DO? Then the lanterns go out on Lantern Night.',
    pages: 14,
    load: (): StoryModule => import('./fables/captain-grumbleclap-picks-the-tallest-tree'),
  },
  {
    id: 'captain-mcflumph-and-the-fish-who-said-not-now',
    title: 'Captain McFlumph and the Fish Who Said “Not Now”',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Captain Fergus McFlumph, wellies on the wrong feet, wants the fish of Wobble Bay to dance to his snoot-flute right NOW. Not a flip. Not a flop. Not a wibble. Not a hop. It takes {name}, a bossy cod in a shower cap and a very long wait to show him when a dance really happens.',
    pages: 16,
    load: (): StoryModule => import('./fables/captain-mcflumph-and-the-fish-who-said-not-now'),
  },
  {
    id: 'captain-ribbonslips-tail-wants-a-turn',
    title: 'Captain Ribbonslip’s Tail Wants a Turn (Jingle-Jingle!)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Captain Ribbonslip checks her map three times before every rescue, so her own tail grabs the lead and takes the whole squad backwards into a pond, a bramble patch and a washing line. Spotter {name} is the one who looks closely at the tail’s “eye”.',
    pages: 12,
    load: (): StoryModule => import('./fables/captain-ribbonslips-tail-wants-a-turn'),
  },
  {
    id: 'captain-weezie-noseworthy-pantry-patrol',
    title: 'Captain Weezie Noseworthy, Pantry Patrol (Snacks Not Included)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Weezie the weasel is the whole Pantry Patrol (she does all the voices), and every rescue somehow ends with her eating the jam tarts. Then a tiny mouse falls in the rain barrel, and {name} helps Weezie do her first rescue that isn’t about snacks.',
    pages: 15,
    load: (): StoryModule => import('./fables/captain-weezie-noseworthy-pantry-patrol'),
  },
  {
    id: 'cassiopeia-cliffhallow-is-not-a-hen',
    title: 'Cassiopeia Cliffhallow Is NOT a Hen (Alas!)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'A storm has blown a very dramatic eagle into Farmer Crabtree’s henhouse, buttoned into his stripy pyjama top. She swoons. The crows feast. A speckled hen keeps trying to fly (a bit). {name} spots the wiggling feather that changes everything.',
    pages: 17,
    load: (): StoryModule => import('./fables/cassiopeia-cliffhallow-is-not-a-hen'),
  },
  {
    id: 'cedric-noodleby-asks-the-wrong-tool',
    title: 'Cedric Noodleby Asks the Wrong Tool',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      '{name} and Grandma Garnetta are playing Talking Tools on a rainy day when a very hungry, very polite snake slides in. He is far too scared of the loud hammer, so he asks the shiny, quiet file for a snack instead. The file has a heap. The file says “Mine.”',
    pages: 15,
    load: (): StoryModule => import('./fables/cedric-noodleby-asks-the-wrong-tool'),
  },
  {
    id: 'clemmie-has-never-had-a-job',
    title: 'Clemmie Has Never Had a Job',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Kezia from next door is dog-sitting with {name}, doing the dogs’ voices for fun, until grumpy Wilkie’s voice asks a very good question: why does the lazy pug get all the sausages? The answer is in Kezia’s belt bag.',
    pages: 13,
    load: (): StoryModule => import('./fables/clemmie-has-never-had-a-job'),
  },
  {
    id: 'clovella-strawbottom-wants-a-lap',
    title: 'Clovella Strawbottom Wants a Lap (KA-CHOO!)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Frufroo the lapdog sits on a lap and gets a cupcake. Clovella the donkey pulls a cart and gets plain hay. So Clovella decides to be a lapdog too, and she sneezes when she’s excited. Can {name} guess what she gets? (It is not a cupcake.)',
    pages: 13,
    load: (): StoryModule => import('./fables/clovella-strawbottom-wants-a-lap'),
  },
  {
    id: 'cornelius-droopwhistle-has-a-story-about-that',
    title: 'Cornelius Droopwhistle Has a Story About That',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Cornelius the old hound has caught the rolling Moon Cheese for fifty years (forty-nine and a half, says Dashkin the ferret, who times everything). Tonight his wobbly tooth lets it slip. {name} asks the question that changes Dashkin’s mind, and Cornelius’s endless stories turn out to be a map.',
    pages: 15,
    load: (): StoryModule => import('./fables/cornelius-droopwhistle-has-a-story-about-that'),
  },
  {
    id: 'cosmo-bleatley-chews-it-through',
    title: 'Cosmo Bleatley Chews It Through',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Cosmo the little goat has lost his herd, dropped his sunglasses in a stream and gained a frog. Now a lanky wolf in a tiny hat wants Grandma’s blueberry pie. Cosmo just chews… and {name} spots the dusty squeezebox that changes everything.',
    pages: 15,
    load: (): StoryModule => import('./fables/cosmo-bleatley-chews-it-through'),
  },
  {
    id: 'cousin-roz-only-brushes-on-race-day',
    title: 'Cousin Roz Only Brushes on Race Day (Jingle… Hmph)',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Cousin Roz pampers her pony Thistlebelle before the Moon Race, then forgets her for the kite contest. When the next race comes, Thistlebelle simply sits down. {name} has an idea: what about Tuesdays?',
    pages: 17,
    load: (): StoryModule => import('./fables/cousin-roz-only-brushes-on-race-day'),
  },
  {
    id: 'cressida-pottingham-says-and-then',
    title: 'Cressida Pottingham Says “And Then…” (SPLOSH)',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Cressida the pig has a hen who lays one golden egg a night, and a head full of “and then”. One sleepy hen and one very wobbly milk jug later, {name} asks the small question that turns “and then” into “and now”. A soft, funny goodnight under a brand-new milky path of stars.',
    pages: 17,
    load: (): StoryModule => import('./fables/cressida-pottingham-says-and-then'),
  },
  {
    id: 'crispley-snickersnout-meant-to-do-that',
    title: 'Crispley Snickersnout Meant to Do That (PING!)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Seven days, seven ever-sillier grape-grabbing machines, and seven waistcoat buttons pinging off one by one, while a very tall moose keeps asking “Need a hand?” {name} counts the buttons in a jar and asks the one question Crispley has been dodging all week.',
    pages: 18,
    load: (): StoryModule => import('./fables/crispley-snickersnout-meant-to-do-that'),
  },
  {
    id: 'cuthbert-clatterbeak-is-definitely-a-raven',
    title: 'Cuthbert Clatterbeak Is Definitely a Raven',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Everyone asks Raven about the weather, so Cuthbert the crow puts on a cape and a sock for a hat and croaks his deepest KRONK. It comes out as a hiccup. Shout along with {name}: Crow, crow, be a crow!',
    pages: 12,
    load: (): StoryModule => import('./fables/cuthbert-clatterbeak-is-definitely-a-raven'),
  },
  {
    id: 'dabney-dibbs-says-dibs-before-he-looks',
    title: 'Dabney Dibbs Says DIBS! (Before He Looks)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Dabney Dibbs is the longest sausage dog at Barnacle Bay, and he shouts “DIBS!” at anything round before he looks at it. A beach ball, a pebble and a very cross oyster later, {name} finds the calm that gets him unstuck. Shout the DIBS with him!',
    pages: 14,
    load: (): StoryModule => import('./fables/dabney-dibbs-says-dibs-before-he-looks'),
  },
  {
    id: 'dad-the-socks-and-the-lion-who-would-rather-sing',
    title: 'Dad, the Socks and the Lion Who Would Rather Sing',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'A game of shepherds with three socks turns into real moonlit hills, a very proud lion with a “decoration” stuck in his paw, and a moose with a rule book. Dad has to face the Big Roar, and {name} holds his hand.',
    pages: 14,
    load: (): StoryModule => import('./fables/dad-the-socks-and-the-lion-who-would-rather-sing'),
  },
  {
    id: 'dahlia-trotalong-will-not-budge',
    title: 'Dahlia Trotalong Will Not Budge (Hee-Haw, NO!)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Old Grumbleby Fluster piles forty teapots on Dahlia the donkey and never says thank you. So when the drums come over the hill and he begs her to run, Dahlia has just one answer. Sing it with {name}: Hee-haw, NO!',
    pages: 13,
    load: (): StoryModule => import('./fables/dahlia-trotalong-will-not-budge'),
  },
  {
    id: 'dashiell-velvetpaw-goes-a-bit-pink',
    title: 'Dashiell Velvetpaw Goes a Bit Pink',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'A goat who loves signs. A fox who never, ever hurries. One sign glued on with jam. When grumpy Hepzibah tries to get even with cool Dashiell, her prize cotton field turns flamingo pink, and {name} finds the missing word.',
    pages: 12,
    load: (): StoryModule => import('./fables/dashiell-velvetpaw-goes-a-bit-pink'),
  },
  {
    id: 'dashwood-firstwhistle-is-first-to-nap',
    title: 'Dashwood Firstwhistle Is First to Nap (Sour, Sour, Sour!)',
    mood: 'bedtime',
    genre: 'fablesEffort',
    blurb:
      'Dashwood the hare must be FIRST at everything, even first to nap in the middle of a race. Old Pokeley Tortoise plods up the hill saying goodnight to every snail, while grumpy Crabapple Fox calls the grapes at the top sour, sour, sour. A bouncy bedtime rhyme for {name} to chant along.',
    pages: 18,
    load: (): StoryModule => import('./fables/dashwood-firstwhistle-is-first-to-nap'),
  },
  {
    id: 'dear-ants-jolyon-skipwhistle-gives-winter-two-out-of-ten',
    title: 'Dear Ants, Jolyon Skipwhistle Gives Winter Two Out of Ten',
    mood: 'bedtime',
    genre: 'fablesEffort',
    blurb:
      'All summer, Jolyon the grasshopper sends the ants postcards rating his lazy days out of ten, and Forewoman Edna underlines her replies three times. When winter comes, {name}, the slowest snail in the post and a nursery full of babies who will not sleep change everybody’s scores.',
    pages: 12,
    load: (): StoryModule =>
      import('./fables/dear-ants-jolyon-skipwhistle-gives-winter-two-out-of-ten'),
  },
  {
    id: 'dear-crow-love-seraphine',
    title: 'Dear Crow, Love Seraphine (P.S. Glossy)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Seraphine the swallow writes to say her feathers are glossier. Grimshaw the crow writes back IN CAPITAL LETTERS. {name} delivers the post, spots the warning nobody read, and watches a whole winter change two birds’ minds.',
    pages: 14,
    load: (): StoryModule => import('./fables/dear-crow-love-seraphine'),
  },
  {
    id: 'dear-granny-i-am-a-dove-now',
    title: 'Dear Granny, I Am a Dove Now (Love, Jasper)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Jasper Chakworth would do anything for the doves’ honey pudding, even sit in a bucket of white paint. The doves aren’t fooled for long, Granny doesn’t recognise him, and only night postie {name} knows what to write back.',
    pages: 14,
    load: (): StoryModule => import('./fables/dear-granny-i-am-a-dove-now'),
  },
  {
    id: 'dear-jinks-jitterby-look-before-you-grab',
    title: 'Dear Jinks Jitterby, Look Before You Grab (Yours Most Prickly)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Jinks the jerboa needs ten singers for his moonlight concert, and he is in SUCH a hurry that his sign says PRICKETS. Guess who answers it. A bedtime story in notes and letters, where {name} is the one who says: look first!',
    pages: 14,
    load: (): StoryModule => import('./fables/dear-jinks-jitterby-look-before-you-grab'),
  },
  {
    id: 'dear-moon-i-am-brighter-than-you',
    title: 'Dear Moon, I Am Brighter Than You (Love, Lionel)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Lionel Flickerwick, a very polished bedside lamp, writes to the Moon to say he is brighter. The Moon, busy trying to get a nightie that fits, writes back kindly. Then a small puff of wind blows in, and {name} has to help a lamp, a Moon and a knitting Mother Night.',
    pages: 17,
    load: (): StoryModule => import('./fables/dear-moon-i-am-brighter-than-you'),
  },
  {
    id: 'dear-mrs-jarley-the-net-is-heavy',
    title: 'Dear Mrs Jarley, the Net Is HEAVY!!!',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Captain Saltbuckle writes in CAPITALS with three exclamation marks, so when the net feels heavy, the whole of Pebblecombe Bay orders jam jars, bunting and a cake shaped like her. Then she looks inside. A seaside story told in notes, posters and soggy postcards, where {name} asks the one question nobody else does: squish, or clunk?',
    pages: 14,
    load: (): StoryModule => import('./fables/dear-mrs-jarley-the-net-is-heavy'),
  },
  {
    id: 'dear-petalina-love-from-the-tall-one-by-the-shed',
    title: 'Dear Petalina, Love From the Tall One by the Shed',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'A dramatic prize rose and a shy, mop-tasselled amaranth write letters across one garden fence, carried by a worm who stops at all forty-seven aunties on the way. {name} has a faster idea.',
    pages: 18,
    load: (): StoryModule => import('./fables/dear-petalina-love-from-the-tall-one-by-the-shed'),
  },
  {
    id: 'dear-thudlow-love-your-freind',
    title: 'Dear Thudlow, Love From Your Friend (Signed Wrong)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Somebody keeps sending Thudlow the guard dog presents: a biscuit, a squeaky duck, a lullaby cushion. All with lovely bows. All signed “your best friend”. Thudlow keeps the bows and keeps one eye open, and {name} spots the clue that saves the Glowmelon. A daytime story in notes, parcels and purple ink.',
    pages: 16,
    load: (): StoryModule => import('./fables/dear-thudlow-love-your-freind'),
  },
  {
    id: 'delphinia-tallbough-is-the-tallest-oh-no',
    title: 'Delphinia Tallbough Is the Tallest (Oh No)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Delphinia the fir announces her height every morning. Nettleby the bramble just snags socks. When the Festival beavers pick the tallest tree for four hundred lanterns and a frog band, Delphinia gets her wish, and {name} finds out what a bramble is really for.',
    pages: 17,
    load: (): StoryModule => import('./fables/delphinia-tallbough-is-the-tallest-oh-no'),
  },
  {
    id: 'desmond-bramblehorn-counts-to-four',
    title: 'Desmond Bramblehorn Counts to Four (Again)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Desmond Bramblehorn has made the most perfect birthday bouquet in the world, until a thunderstorm squeezes him into a cave full of bonking, nibbling goat kids. Luckily he has a song for that. Several times.',
    pages: 12,
    load: (): StoryModule => import('./fables/desmond-bramblehorn-counts-to-four'),
  },
  {
    id: 'dimity-claybury-floats-home',
    title: 'Dimity Claybury Floats Home (Not Too Close, Bosworth)',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'A little clay pot and a big, booming brass pot float down the Milkwater River at bedtime. Bosworth wants to keep Dimity safe, but every happy BONG makes a wave. A hushed goodnight with {name} and a lantern.',
    pages: 14,
    load: (): StoryModule => import('./fables/dimity-claybury-floats-home'),
  },
  {
    id: 'dimsby-haybottle-is-a-lion-now',
    title: 'Dimsby Haybottle Is a Lion Now (Hee-Haw)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Dimsby the donkey borrows a lion sleep-suit off the washing line and finally gets noticed: best seat, biggest bun, very polite sheep. Then the piglets ask for a roar, and something else pops out. A sleepy Lantern Night story with {name}, a deadpan owl and a lump that turns out to be wonderful.',
    pages: 15,
    load: (): StoryModule => import('./fables/dimsby-haybottle-is-a-lion-now'),
  },
  {
    id: 'do-not-turn-the-page-said-squeaksby-the-cart',
    title: 'Do NOT Turn the Page, Said Squeaksby the Cart',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Squeaksby the cart is carrying a pumpkin the size of a shed up Spiral Hill, and he would like you to know that NOBODY has ever suffered like him. The two oxen doing all the pulling just say “Mm.” It takes {name} to ask them one small question.',
    pages: 13,
    load: (): StoryModule => import('./fables/do-not-turn-the-page-said-squeaksby-the-cart'),
  },
  {
    id: 'dobbin-rollwell-rolls-it-slow',
    title: 'Dobbin Rollwell Rolls It Slow (Your Altitude)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'A very laid-back beetle asks a very grumpy eagle (sorry, Your Altitude) to please leave his hare friend alone. The eagle won’t listen to bugs, so the beetle calmly rolls his eggs somewhere safe. Again. And again. {name} hears the happy ending first.',
    pages: 17,
    load: (): StoryModule => import('./fables/dobbin-rollwell-rolls-it-slow'),
  },
  {
    id: 'doctor-fizzlebog-can-cure-everything-hic',
    title: 'Doctor Fizzlebog Can Cure Everything (Hic!)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'A frog in a polka-dot bow tie claims he can cure everything, but he can’t even cure his own hiccups, and the duck on the fence post has one word to say about it: “Quack.”',
    pages: 15,
    load: (): StoryModule => import('./fables/doctor-fizzlebog-can-cure-everything-hic'),
  },
  {
    id: 'dollop-floatbottom-does-absolutely-nothing',
    title: 'Dollop Floatbottom Does Absolutely Nothing',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'Wellbert catches the fish. Twiddle knits the blankets. Joggles fetches sticks (and tells terrible jokes). Dollop just sits by the stove, so the others stop sharing with Dollop. Then the stove goes out, the toes go cold, and {name} asks who has really been keeping everyone warm.',
    pages: 17,
    load: (): StoryModule => import('./fables/dollop-floatbottom-does-absolutely-nothing'),
  },
  {
    id: 'doodle-zabbington-wants-a-swap',
    title: 'Doodle Zabbington Wants a Swap (Swappity-Swoo!)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Doodle the donkey has four grumbles and only four hooves to count them on, so he asks the Swapperoo for a better job. And a better one. And a better one. Clinkety-clonk! PSSHT! Phew-wee! Can {name} help Doodle see what was growing at home all along?',
    pages: 13,
    load: (): StoryModule => import('./fables/doodle-zabbington-wants-a-swap'),
  },
  {
    id: 'dorabella-dustyknees-and-the-very-big-sigh',
    title: 'Dorabella Dustyknees and the Very Big Sigh',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'A shape as tall as a house is sighing on the dunes, and grumpy Ozzwald the night-watch tortoise has rung the MONSTER bell twice. Only {name} notices that the sound gets bigger every time a shutter slams. A soft, starry bedtime story about getting to know someone big and new.',
    pages: 14,
    load: (): StoryModule => import('./fables/dorabella-dustyknees-and-the-very-big-sigh'),
  },
  {
    id: 'dorian-sortington-puts-everyone-in-the-right-pile',
    title: 'Dorian Sortington Puts Everyone in the Right Pile',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Dorian Sortington labels everything, so a lamb raised by a goat is clearly in the WRONG PILE. Mallow eats the label, sings a little song for mixed-up feelings, and {name} asks Dorian the one question that unsorts everything.',
    pages: 14,
    load: (): StoryModule => import('./fables/dorian-sortington-puts-everyone-in-the-right-pile'),
  },
  {
    id: 'dottie-lumpwhistle-would-like-to-dance',
    title: 'Dottie Lumpwhistle Would Like to Dance, Please',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Everyone claps for Flipwick the dancing gibbon, so Dottie the camel writes a forty-seven-step plan, borrows three hundred peacock feathers and tries it herself. The melons roll. The feathers fly. Then {name} notices what happens to the cranky baby jerboas whenever Dottie hums. A bedtime story in letters, notes and one very honest newspaper.',
    pages: 17,
    load: (): StoryModule => import('./fables/dottie-lumpwhistle-would-like-to-dance'),
  },
  {
    id: 'dougal-flingaloo-jumped-a-zillion-and-two',
    title: 'Dougal Flingaloo Jumped a Zillion and Two (SPLUDGE!)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Dougal the wallaby jumped Glumbledoo Gorge in far-off Zabbadoo. It was ten tails wide. No, twenty. No, a zillion and two! Then {name} spots a very small postcard and fetches some chalk. A galloping, gloopy, purple-puddled rhyme.',
    pages: 13,
    load: (): StoryModule => import('./fables/dougal-flingaloo-jumped-a-zillion-and-two'),
  },
  {
    id: 'dunmore-haybottom-has-the-jealous-hiccups',
    title: 'Dunmore Haybottom Has the Jealous Hiccups',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      '{name} and Granny Uppleby are playing judges at the Barn Dance, and the tiny poodle gets a ten for twirling into laps. So Dunmore the donkey tries the lap (SPLASH) and Cordelia the camel tries the twirl (tangle). Then the poodle goes missing in the dark, and it turns out the farm needs exactly what Dunmore and Cordelia already are.',
    pages: 16,
    load: (): StoryModule => import('./fables/dunmore-haybottom-has-the-jealous-hiccups'),
  },
  {
    id: 'dunstan-plodkin-would-like-to-thank-his-fans',
    title: 'Dunstan Plodkin Would Like to Thank His Fans',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Dunstan the donkey is carrying the Great Starfruit Pie to the fair, and everybody in town is bowing to him. (They are not bowing to him.) He has a speech. It has four parts. Meanwhile a very small goat on a very tall roof is calling a very big dog a fluffball. {name} has a wagon and an idea.',
    pages: 14,
    load: (): StoryModule => import('./fables/dunstan-plodkin-would-like-to-thank-his-fans'),
  },
  {
    id: 'ebenezer-grumpleton-counts-his-complaints',
    title: 'Ebenezer Grumpleton Counts His Complaints',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Ebenezer the camel would like you to know that his hump is full of grumbles, and he counts every one on his saddle beads. Up the hill? Down the hill? Hmph. Then {name} suggests counting something else, and the beads run out.',
    pages: 12,
    load: (): StoryModule => import('./fables/ebenezer-grumpleton-counts-his-complaints'),
  },
  {
    id: 'esme-flitterbank-blows-the-whistle',
    title: 'Esme Flitterbank Blows the Whistle (PHWEEP!)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'This is the pinecone that fell on the hill, and the whistle Esme blew at the pinecone, and the carrot Hobb dropped at the whistle… until a whole hill of jumpy hares runs away forever. Then {name} spots the frogs, who are even more scared of the hares.',
    pages: 17,
    load: (): StoryModule => import('./fables/esme-flitterbank-blows-the-whistle'),
  },
  {
    id: 'esmeralda-plumewright-goes-round-and-round',
    title: 'Esmeralda Plumewright Goes Round and Round',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Esmeralda once led the Great Star Parade. Now she turns a millstone, round and round, and sneezes flour. A soft goodnight book about the old days, the new days, and the bun cart {name} spots coming up the hill.',
    pages: 17,
    load: (): StoryModule => import('./fables/esmeralda-plumewright-goes-round-and-round'),
  },
  {
    id: 'eudora-chewsome-is-not-jealous',
    title: 'Eudora Chewsome Is Not Jealous (She Is)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Eudora the paper-eating goat is definitely not jealous of the donkey’s secret supper, so she tricks him into a muddy ditch. The doctor’s cure is a surprise. So is the supper.',
    pages: 16,
    load: (): StoryModule => import('./fables/eudora-chewsome-is-not-jealous'),
  },
  {
    id: 'everard-trimwhistle-would-like-one-small-stick',
    title: 'Everard Trimwhistle Would Like One Small Stick',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Everard the badger is very tidy, and the Muddlewood is very messy. He only wants one small stick, for a handle. The trees say yes. The Old Oak is now a teapot. A dry, quiet bedtime book where {name} asks the question nobody else did.',
    pages: 15,
    load: (): StoryModule => import('./fables/everard-trimwhistle-would-like-one-small-stick'),
  },
  {
    id: 'everything-about-ignatz-grumblejaw',
    title: 'Everything You Need to Know About Ignatz Grumblejaw (Watch the Tail)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Rule one: wolves love lunch. Rule four: a wolf must NEVER get a sore paw, because then he gets polite, and a polite wolf is up to something. Luckily {name} knows rule three: his tail wags every time he fibs.',
    pages: 18,
    load: (): StoryModule => import('./fables/everything-about-ignatz-grumblejaw'),
  },
  {
    id: 'fandango-floofington-says-floof-is-out',
    title: 'Fandango Floofington Says Floof Is OUT (Snip It! Zip It!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Every fox in Wibbleton Woods copies Fandango’s crazes, so when he bounces into the fair shouting “Floof is OUT!”, out come the scissors. Only {name} notices three burping mothlings with orange whiskers, and Granny Gumbleweed asks the question that stops everything.',
    pages: 12,
    load: (): StoryModule => import('./fables/fandango-floofington-says-floof-is-out'),
  },
  {
    id: 'farmer-bigglesby-shuts-the-gate-on-a-lion',
    title: 'Farmer Bigglesby Shuts the Gate on a Lion (AH-CHOO!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Farmer Bigglesby measures everything, so when a huge, sneezy lion strolls in for a drink, he slams the gate to keep him. Bad idea. Clap, stomp and ROAR along with {name} as the hay flies, a tiny gnat champion picks a fight, and everybody FREEZES.',
    pages: 16,
    load: (): StoryModule => import('./fables/farmer-bigglesby-shuts-the-gate-on-a-lion'),
  },
  {
    id: 'farmer-gubbins-will-do-it-first-thing-tomorrow',
    title: 'Farmer Gubbins Will Do It First Thing Tomorrow',
    mood: 'bedtime',
    genre: 'fablesEffort',
    blurb:
      'Farmer Gubbins will cut his wheat first thing tomorrow. Or the neighbours will. Or the cousins. Or a giant cow from the sky. Mama Lark keeps counting her chicks, {name} keeps chalking up the days, and nobody moves until the pig finally gets muddy.',
    pages: 17,
    load: (): StoryModule => import('./fables/farmer-gubbins-will-do-it-first-thing-tomorrow'),
  },
  {
    id: 'farmer-odo-mudgeberry-promises-everything',
    title: 'Farmer Odo Mudgeberry Promises Everything (Clip-Clop!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'A spotty calf is missing, and the Clip-Clop Crew is on the case! But Farmer Odo the hippo makes enormous promises whenever he gets excited, and on Rumble Hill every one of them comes true, right in front of the biggest, grumpiest bear in the world.',
    pages: 12,
    load: (): StoryModule => import('./fables/farmer-odo-mudgeberry-promises-everything'),
  },
  {
    id: 'farmer-plunkett-says-she-means-it',
    title: 'Farmer Plunkett Says She Means It (This Time)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Farmer Plunkett is far too nice to do any of the things she threatens, and the cranes in pink leg warmers know it. Will she? Won’t she? “She won’t!” Shout along until {name} helps her fill the watering can for real.',
    pages: 12,
    load: (): StoryModule => import('./fables/farmer-plunkett-says-she-means-it'),
  },
  {
    id: 'farmer-tumbleby-sings-a-snake-warm',
    title: 'Farmer Tumbleby Sings a Snake Warm',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Farmer Tumbleby sings about everything, even the frozen stripy “stick” she finds in the snow. She sings it warm. Then it plays Freeze, sneakily, and takes the whole kitchen. Stamp, clap, and help {name} sing it back out!',
    pages: 18,
    load: (): StoryModule => import('./fables/farmer-tumbleby-sings-a-snake-warm'),
  },
  {
    id: 'farmer-yolanda-is-ringing-someone',
    title: 'Farmer Yolanda Is Ringing Someone (Larks on Call!)',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'A yak farmer keeps ringing someone else to cut her wheat, and every time, a tiny lark rescue team panics. Code Yellow! Code Orange! Then {name} follows the phone cord to the end, and finds a sunflower.',
    pages: 14,
    load: (): StoryModule => import('./fables/farmer-yolanda-is-ringing-someone'),
  },
  {
    id: 'fenella-slinkwell-whistles-when-she-fibs',
    title: 'Fenella Slinkwell Whistles When She Fibs',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'A sleepless lion needs a lantern-holder, and Fenella the fox knows just the donkey. Unfortunately for Fenella, she whistles when she fibs, and {name} is listening.',
    pages: 17,
    load: (): StoryModule => import('./fables/fenella-slinkwell-whistles-when-she-fibs'),
  },
  {
    id: 'fenimore-jackaby-writes-very-big',
    title: 'Fenimore Jackaby Writes Very Big',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Fenimore Jackaby is too big for his flock, so he writes in giant letters and flies off to be a raven. The ravens have rules. Lots of rules. Only {name}, reading by lamplight, spots what Fenimore keeps squashing in at the bottom of the page.',
    pages: 13,
    load: (): StoryModule => import('./fables/fenimore-jackaby-writes-very-big'),
  },
  {
    id: 'fennick-plumebottom-will-not-share',
    title: 'Fennick Plumebottom Will Not Share One Single Hair',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Fennick the fox has the biggest tail on the lane and will not share one hair of it. Then Wednesday happens (toffee), Thursday happens (a toothbrush tail), and by Friday he is telling every fox in town to snip theirs. {name} asks one very good question.',
    pages: 17,
    load: (): StoryModule => import('./fables/fennick-plumebottom-will-not-share'),
  },
  {
    id: 'ferdie-puffington-jumped-over-a-palm-tree-jingle',
    title: 'Ferdie Puffington Jumped Over a Palm Tree (JINGLE)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Ferdie the camel’s bells jingle every time he fibs, and they jingle a LOT. Out in the desert, {name} and Ferdie meet Truth herself, an ostrich sweeping sand dunes because nobody in town wants her anymore. Shout JINGLE and POP along!',
    pages: 15,
    load: (): StoryModule => import('./fables/ferdie-puffington-jumped-over-a-palm-tree-jingle'),
  },
  {
    id: 'ferdinand-crumbwhistle-is-stuck-in-tight',
    title: 'Ferdinand Crumbwhistle Is Stuck in Tight',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Ferdinand the fox follows his nose into a hollow oak, eats the squirrels’ whole Moonfeast, and now his head is out, his tummy is in, and the squirrels can’t get home. One more nibble, one more bite! A bouncy bedtime rhyme where {name} helps everyone wait for moonset.',
    pages: 12,
    load: (): StoryModule => import('./fables/ferdinand-crumbwhistle-is-stuck-in-tight'),
  },
  {
    id: 'fidget-hopwick-plays-it-loud',
    title: 'Fidget Hopwick Plays It Loud (Until the Teacup)',
    mood: 'bedtime',
    genre: 'fablesClever',
    blurb:
      'Fidget Hopwick, a grasshopper in an enormous bow tie, only plays songs with a big finish, right under the nose of a sleeping owl. Then the owl says he’s the best fiddler in the sky. Hmm. A hushed, soft goodnight story for {name}.',
    pages: 18,
    load: (): StoryModule => import('./fables/fidget-hopwick-plays-it-loud'),
  },
  {
    id: 'fidgetta-bubbock-wants-a-louder-king',
    title: 'Fidgetta Bubbock Wants a Louder King',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Fidgetta Bubbock is SO bored of her bathtub pond that she asks the knitting cloud for a king. She gets a wooden clog (dull), then a honking goose with a torch who cancels bedtime (much worse). Guess the answer every time, and help {name} find the goose a job where it is never dark.',
    pages: 16,
    load: (): StoryModule => import('./fables/fidgetta-bubbock-wants-a-louder-king'),
  },
  {
    id: 'figgy-wobblethorpe-can-do-that',
    title: 'Figgy Wobblethorpe Can Do That (OOPS)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Figgy the monkey copies a crab, a pelican and a flamingo (OOPS, OOPS, OOPS). Then the star-fishing otters leave their net on the pier. {name} can guess what Figgy sees next, and what happens after that. Luckily, the otters know how to fish a monkey out.',
    pages: 16,
    load: (): StoryModule => import('./fables/figgy-wobblethorpe-can-do-that'),
  },
  {
    id: 'finders-keepers-said-farmer-mossbottle',
    title: 'Finders Keepers, Said Farmer Mossbottle',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Farmer Mossbottle keeps everything, so when a lion with a very particular bedtime routine wanders in, CLANG goes the gate. Who’s that rumbling, crunching and splooshing all night? {name} knows. It’s the LION.',
    pages: 12,
    load: (): StoryModule => import('./fables/finders-keepers-said-farmer-mossbottle'),
  },
  {
    id: 'fitzgerald-flintwhisker-never-washes-up',
    title: 'Fitzgerald Flintwhisker Never Washes Up',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Fitz the fox hates washing up, so he serves Gale the crane soup on a flat plate. Gale serves stew in a tall jar. Then Fitz tricks a bargain-loving goat into a well, and {name} finds the rope that turns everyone’s supper just right. Too flat! Too tall!',
    pages: 16,
    load: (): StoryModule => import('./fables/fitzgerald-flintwhisker-never-washes-up'),
  },
  {
    id: 'fitzwilliam-smirkle-has-a-clever-idea',
    title: 'Fitzwilliam Smirkle Has a Clever Idea (Number 413)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Fitzwilliam the fox has 412 clever ideas in his notebook and is sure he should be Lantern Keeper. But Spoolsby the monkey dances, and wins. So Clever Idea 413 involves a golden pear and a net. Then the wood goes dark, and {name} asks the one question his notebook can’t answer.',
    pages: 13,
    load: (): StoryModule => import('./fables/fitzwilliam-smirkle-has-a-clever-idea'),
  },
  {
    id: 'flapjack-is-the-bravest-pup-at-the-moonfair',
    title: 'Flapjack Is the Bravest Pup at the Moonfair',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Five puppies are VERY brave at barking, tugging, chewing and bouncing on a flat lion balloon. Then the real lion turns up. Pile it up with {name} until it all goes PFFFT, and find out what being brave really means.',
    pages: 12,
    load: (): StoryModule => import('./fables/flapjack-is-the-bravest-pup-at-the-moonfair'),
  },
  {
    id: 'flinders-quiverwhisk-and-the-scroll-of-scary-things',
    title: 'Flinders Quiverwhisk and the Scroll of Scary Things',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Crinkle! Plonk! Honk-hic! Eleven very jumpy hares write down every scary thing, until their scroll is so long it starts chasing them. Then a huge, sensible deer meets a teapot-sized puppy, and a row of frogs turns out to have a list of its own. {name} knows what to do next: nothing at all, very quietly.',
    pages: 16,
    load: (): StoryModule => import('./fables/flinders-quiverwhisk-and-the-scroll-of-scary-things'),
  },
  {
    id: 'florentine-trillsby-grabs-the-prickliest-thing',
    title: 'Florentine Trillsby Grabs the Prickliest Thing',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Florentine the fox sings with her eyes shut, which is lovely, until she is wobbling on a wall over a duck pond and grabs the first thing she touches. Ouch! Clap, stomp and FREEZE as {name} asks the question that makes a grumpy bramble’s day.',
    pages: 14,
    load: (): StoryModule => import('./fables/florentine-trillsby-grabs-the-prickliest-thing'),
  },
  {
    id: 'florizel-flourishby-has-written-again',
    title: 'Florizel Flourishby, Most Dazzling, Has Written Again',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Florizel the peacock keeps writing to tell the crane she is grey. The crane keeps writing back in tiny capitals. Then she flies above the clouds, and {name}, who delivers the post, has to deliver the most important note of all.',
    pages: 18,
    load: (): StoryModule => import('./fables/florizel-flourishby-has-written-again'),
  },
  {
    id: 'fogarty-pufferton-is-the-biggest-fish-on-the-reef',
    title: 'Fogarty Pufferton Is the Biggest Fish on the Reef (Unfortunately)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Fogarty the pufferfish is the biggest fish on the reef, and he will tell you so. PUFF! Then a pelican’s net comes looking for big fish to brush, tiny Ingleby the shrimp slips right through, and {name} asks the question that shrinks a show-off.',
    pages: 12,
    load: (): StoryModule => import('./fables/fogarty-pufferton-is-the-biggest-fish-on-the-reef'),
  },
  {
    id: 'fritzi-flickertail-found-it-first',
    title: 'Fritzi Flickertail Found It First (…We?)',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'Fritzi the lemur finds a silver pick and sings a whole song about it, with no Rasmus in it. Then a gigantic voice yodels over the mountain, and suddenly it’s “WE are in trouble!” Rasmus the okapi takes a very long time to say “…We?” {name} spots the star that solves it.',
    pages: 17,
    load: (): StoryModule => import('./fables/fritzi-flickertail-found-it-first'),
  },
  {
    id: 'fusswell-prickleby-finds-something-wrong',
    title: 'Fusswell Prickleby Finds Something Wrong (PRICKLE!)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Fusswell Prickleby judges Making Day with his nose stuck to a magnifying glass, and everything has something wrong with it. PRICKLE! Until he tries making something himself, and {name} teaches him the ouchy-words song.',
    pages: 13,
    load: (): StoryModule => import('./fables/fusswell-prickleby-finds-something-wrong'),
  },
  {
    id: 'gallantine-gleamflank-says-later',
    title: 'Gallantine Gleamflank Says LATER (PFFT!)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Gallantine the show horse will give Tumpy the donkey an ENORMOUS sack of oats. Later. He has also promised the hen a ride and the goat a ribbon. Later. {name} counts seven laters and asks one tiny question, and then Gallantine finds out what he has been braiding his tail to.',
    pages: 12,
    load: (): StoryModule => import('./fables/gallantine-gleamflank-says-later'),
  },
  {
    id: 'gaskin-broadruff-moves-in-with-the-lions',
    title: 'Gaskin Broadruff Moves In With the Lions (AROOO!)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'His pack calls him “Lion,” so the biggest wolf in Grisewood Forest moves in with the lions. His roar comes out AROOO, his shadow shrinks at noon, and {name} spots the one thing lions never do: wag.',
    pages: 17,
    load: (): StoryModule => import('./fables/gaskin-broadruff-moves-in-with-the-lions'),
  },
  {
    id: 'gaspard-notchworth-is-enormous-at-teatime',
    title: 'Gaspard Notchworth Is Enormous at Teatime',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'At sunset, Gaspard the wolf’s shadow says he’s ENORMOUS, so he tells Team Tall Order he’ll never need rescuing. Then the lioness in charge steps up behind him. Good thing {name} is the Torch Keeper.',
    pages: 12,
    load: (): StoryModule => import('./fables/gaspard-notchworth-is-enormous-at-teatime'),
  },
  {
    id: 'general-winslow-and-the-very-breezy-toupee',
    title: 'General Winslow and the Very Breezy Toupee',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'The mice of Frostpeak keep losing the Great Snowball Showdown, so they pick three generals with enormous banner poles. Then the wind steals General Winslow’s thistledown toupee, the poles meet a very small door, and {name} spots what mice are actually good at. Cool, cool, cool as snow.',
    pages: 16,
    load: (): StoryModule => import('./fables/general-winslow-and-the-very-breezy-toupee'),
  },
  {
    id: 'gilroy-gallivant-has-been-everywhere',
    title: 'Gilroy Gallivant Has Been Everywhere (Show Us Here!)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Gilroy the stork has jumped a moon crater, ridden a shooting star and swum a sea of stars, and he has the patches to prove it. Lots of patches. Heavy patches. Ask “Where have you been?” and help {name} shout back: “Then show us here!”',
    pages: 16,
    load: (): StoryModule => import('./fables/gilroy-gallivant-has-been-everywhere'),
  },
  {
    id: 'ginny-dashwhisker-must-never-stop-for-a-chat',
    title: 'Ginny Dashwhisker Must NEVER Stop for a Chat',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Ginny the post-dog loves a chat more than anything, which is a problem, because the one rule she must never break is: never stop for a chat with the crocodile. {name} helps her keep running past signs, benches and very suspicious prizes.',
    pages: 18,
    load: (): StoryModule => import('./fables/ginny-dashwhisker-must-never-stop-for-a-chat'),
  },
  {
    id: 'gobbleworth-the-sock-goat-wants-one-more-nibble',
    title: 'Gobbleworth the Sock Goat Wants One More Nibble (Maa!)',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Kwesi the babysitter has a stripy sock called Gobbleworth who eats EVERYTHING, especially the one thing he’s asked not to. A bedtime game of Goat and Vine turns into a moonlit hill, and {name} has to decide what to do about tomorrow’s picnic grapes.',
    pages: 15,
    load: (): StoryModule => import('./fables/gobbleworth-the-sock-goat-wants-one-more-nibble'),
  },
  {
    id: 'godfrey-bushwell-might-need-that',
    title: 'Godfrey Bushwell Might Need That (Every Single Hair)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Clemency the gibbon has a chilly back. Godfrey the fox has a tail that sweeps the lane and a den full of things he MIGHT NEED. {name}, the postie with the loudest bell in Tuftwick Wood, delivers every grumpy NO, until spring arrives and Godfrey’s fur starts falling out in thirty-one sacks.',
    pages: 18,
    load: (): StoryModule => import('./fables/godfrey-bushwell-might-need-that'),
  },
  {
    id: 'goodnight-from-the-speckled-keeper',
    title: 'Goodnight From the Speckled Keeper (Not the Peacock)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'The birds of the Nodding Elm need a Night Keeper, and Aurelio the peacock has two hundred tail eyes, every one with a name. Then a magpie asks one small question, and {name} spots a bit of bark that knows everybody’s name. A soft, slow goodnight.',
    pages: 15,
    load: (): StoryModule => import('./fables/goodnight-from-the-speckled-keeper'),
  },
  {
    id: 'goodnight-ottokar-shh-bees',
    title: 'Goodnight, Ottokar Snorrington (Shh, Bees)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Ottokar the bear must say goodnight to everything in the Hum Wood in exactly the right order, so when one sleepy bee bonks his nose, he marches off to tell the WHOLE hive off. Splosh. {name} helps him find a much quieter way to end the night.',
    pages: 17,
    load: (): StoryModule => import('./fables/goodnight-ottokar-shh-bees'),
  },
  {
    id: 'goodnight-thirteen-sheep',
    title: 'Goodnight, Thirteen Sheep',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'There are twelve sheep on Pillow Hill, so why does {name} keep counting thirteen? A sleepless wolf in a zip-up woolly sleepsuit wanted cocoa. He gets grass, a bell and a bubble bath instead. A hushed, funny goodnight book.',
    pages: 15,
    load: (): StoryModule => import('./fables/goodnight-thirteen-sheep'),
  },
  {
    id: 'gordon-thistlebray-is-a-superstar-in-the-barn',
    title: 'Gordon Thistlebray Is a Superstar (in the Barn)',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Gordon Thistlebray has found a golden lyre, and it goes CLONK. Captain {name} and the No-Note-Too-Small Squad race to the rescue, with hoof mittens, a tick-tock backpack and the best ears in the galaxy. Then Gordon discovers he sounds amazing… in his barn.',
    pages: 14,
    load: (): StoryModule => import('./fables/gordon-thistlebray-is-a-superstar-in-the-barn'),
  },
  {
    id: 'grandad-clem-likes-his-puddle',
    title: 'Grandad Clem Likes His Puddle, Thank You (SPLAT!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'In a garden game of frogs, {name} picks the safe, deep paddling pool and Grandad Clem picks the puddle on the wheelbarrow path, because he likes what he likes. Squeak, brrm, SPLAT.',
    pages: 12,
    load: (): StoryModule => import('./fables/grandad-clem-likes-his-puddle'),
  },
  {
    id: 'grandma-has-a-hundred-tricks',
    title: 'Grandma Has a Hundred Tricks (Number One Hundred Is the Good One)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Grandma plays the fox, with a hundred tricks in a notebook and a feather-duster tail. {name} plays the cat, with just one. Then next door’s seven muddy puppies come tumbling in, and Grandma is still on trick three.',
    pages: 12,
    load: (): StoryModule => import('./fables/grandma-has-a-hundred-tricks'),
  },
  {
    id: 'grandpa-ozwald-forgets-where-he-buried-it',
    title: 'Grandpa Ozwald Forgets Where He Buried It',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Grandpa Ozwald the pig goes on a space cruise and leaves a note: there is treasure in the orchard. P.S. He forgets where. So Hortense writes a plan, Dibble crashes paper aeroplanes into things, Lumbert rests his eyes, and {name} helps them dig up a spoon, a welly, a worm and something much better.',
    pages: 12,
    load: (): StoryModule => import('./fables/grandpa-ozwald-forgets-where-he-buried-it'),
  },
  {
    id: 'granny-hootle-says-hmm',
    title: 'Granny Hootle Says Hmm (and Swoopsy Says Later)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Granny Hootle thinks before she speaks. For a long time. Swoopsy the finch can’t wait that long, so nobody hears her warning about the tiny gluevine sprout… until bedtime, when the whole tree is stuck and slow turns out to be exactly the right speed.',
    pages: 16,
    load: (): StoryModule => import('./fables/granny-hootle-says-hmm'),
  },
  {
    id: 'granville-pantrywell-is-just-checking-the-buns',
    title: 'Granville Pantrywell Is Just Checking the Buns',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'The note says one bun each. Granville the raccoon checks all eleven, to be fair, and now his head is out of the cat flap and his tummy isn’t. Then Sproutling the dormouse finds a jar of hazelnuts. A cosy, giggly bedtime of waiting with {name}.',
    pages: 16,
    load: (): StoryModule => import('./fables/granville-pantrywell-is-just-checking-the-buns'),
  },
  {
    id: 'great-aunt-wavely-did-not-do-it',
    title: 'Great-Aunt Wavely Did NOT Do It (Splish, Splash!)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Three river cousins wiggle all the way down Mount Frostytop just to tell the sea she is far too salty. Then {name} dries a bucket of river water in the sun and finds out who really brought the salt. A clapping, stomping, freezing sing-along with a duck on holiday.',
    pages: 15,
    load: (): StoryModule => import('./fables/great-aunt-wavely-did-not-do-it'),
  },
  {
    id: 'grimble-snatchwhistle-is-not-a-tooter',
    title: 'Grimble Snatchwhistle Is NOT a Tooter (TOOT!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Bouncy little Pipsy boings off with the whole picnic, straight into Grimble Snatchwhistle, a snack-snatching wolf who loves his flute a bit too much. One tune, one dance, one more… and {name} hears the TOOT.',
    pages: 13,
    load: (): StoryModule => import('./fables/grimble-snatchwhistle-is-not-a-tooter'),
  },
  {
    id: 'grisby-wrapworth-is-giving-you-a-present',
    title: 'Grisby Wrapworth Is Giving You a Present (You’re Welcome)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Grisby the wolf gives the most generous presents on Lantern Hill: one chewed sock, a soggy pinecone, a whole field of oats he could never eat. Nelly the cart horse’s bell has a few questions. Ding.',
    pages: 13,
    load: (): StoryModule => import('./fables/grisby-wrapworth-is-giving-you-a-present'),
  },
  {
    id: 'grisela-highcrag-counts-the-cracks',
    title: 'Grisela Highcrag Counts the Cracks (Eagles Do Not Say Thank You)',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Rowena the mole can’t walk past anything stuck, not even a very grumpy eagle who insists she is just resting in a net. The eagle never says thank you. But she does keep counting the cracks in a certain wall…',
    pages: 17,
    load: (): StoryModule => import('./fables/grisela-highcrag-counts-the-cracks'),
  },
  {
    id: 'grizzwold-lampwick-says-lights-out',
    title: 'Grizzwold Lampwick Says Lights Out (Honk)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Mr Lampwick the bear likes his hotel quiet and his candles out. Lirabel the swan sings. Wilmetta the goose honks at everything, including the NO HONKING sign. Tonight the goose must go, and it is very, very dark. {name} is a guest. {name} is looking at the goose.',
    pages: 14,
    load: (): StoryModule => import('./fables/grizzwold-lampwick-says-lights-out'),
  },
  {
    id: 'gruffton-furzebottom-must-never-give-away-the-biscuits',
    title: 'Gruffton Furzebottom Must NEVER Give Away the Biscuits',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Gruffton the marmot says he doesn’t even like goats, but he never misses the morning Biscuit Song. Then a blizzard blows in three terribly famous wild goats, and Gruffton breaks the most important rule of all. Luckily {name} is snowed in too.',
    pages: 17,
    load: (): StoryModule =>
      import('./fables/gruffton-furzebottom-must-never-give-away-the-biscuits'),
  },
  {
    id: 'gulliver-droolsworth-must-never-cross-the-bridge-at-noon',
    title: 'Gulliver Droolsworth Must NEVER Cross the Bridge at Noon',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Rule One: Gulliver the bloodhound loves bones. Rule Two: he must have the biggest, so he measures everything. Rule Three: NEVER cross the bridge at noon, because the Other Dog lives in the river… Plus two fishing otters, a very heavy net and one surprising teapot.',
    pages: 14,
    load: (): StoryModule =>
      import('./fables/gulliver-droolsworth-must-never-cross-the-bridge-at-noon'),
  },
  {
    id: 'halloran-mewsley-purrs-at-the-wrong-moment',
    title: 'Halloran Mewsley Purrs at the Wrong Moment (PRRRR!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'The finches have the sniffles, and every day a new visitor climbs the lamppost to “help”: a doctor, a soup nurse, a window cleaner… all purring suspiciously. Count the sneezes down with {name} and shout the finches’ answer: “From in here!”',
    pages: 15,
    load: (): StoryModule => import('./fables/halloran-mewsley-purrs-at-the-wrong-moment'),
  },
  {
    id: 'hannibal-dawnworthy-crows-one-more-each-day',
    title: 'Hannibal Dawnworthy Crows One More Each Day (Knock, Knock)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Monday, one crow. Tuesday, two. By Sunday, Hannibal the rooster is ready for the Seven-Crow Championship, and a fox in a dressing gown is creeping one hill closer every day. Luckily the hollow tree has a doorman, and he is VERY polite.',
    pages: 16,
    load: (): StoryModule => import('./fables/hannibal-dawnworthy-crows-one-more-each-day'),
  },
  {
    id: 'hartley-dashaway-always-brings-things-back',
    title: 'Hartley Dashaway Always Brings Things Back',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Hartley the stag wants to borrow a sack of oats, and Mr Sweetpaw the wolf promises he’ll bring it back. But Mrs Woolhouse the sheep has a big book, a lot of letters, and a funny feeling about that jingling.',
    pages: 16,
    load: (): StoryModule => import('./fables/hartley-dashaway-always-brings-things-back'),
  },
  {
    id: 'hector-yawnwhisker-is-very-very-poorly',
    title: 'Hector Yawnwhisker Is Very, Very Poorly (Ooooh)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'An old lion in pink curlers hangs up a sign saying he is poorly. A goat goes in with soup. Then a hedgehog, a donkey, twins with kazoos and a pig with a pillow. Nobody comes out. {name} and a meerkat with binoculars look at the footprints.',
    pages: 16,
    load: (): StoryModule => import('./fables/hector-yawnwhisker-is-very-very-poorly'),
  },
  {
    id: 'hedda-barleycorn-goes-to-town',
    title: 'Hedda Barleycorn Goes to Town (Clap, Clap, FREEZE!)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Hedda the country mouse sings a song for every job. Quintley the town mouse is always in a hurry and says her peas are plain. So off they go to a grand hotel feast, where the cream puffs are perfect, but a giant floor-polishing machine keeps whirring in and everybody has to FREEZE. Then {name} asks Quintley one very good question.',
    pages: 16,
    load: (): StoryModule => import('./fables/hedda-barleycorn-goes-to-town'),
  },
  {
    id: 'hennabel-buzzbrook-wishes-spots-on-everybody',
    title: 'Hennabel Buzzbrook Wishes Spots on Everybody (Including Hennabel)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Somebody keeps dipping a paw in Hennabel the bee’s perfectly tidy honey jars, so she posts a wish to the sky: itchy purple spots on ANYONE who touches her honey. {name} spots the problem a second too late. Guess who touches Hennabel’s honey most?',
    pages: 16,
    load: (): StoryModule => import('./fables/hennabel-buzzbrook-wishes-spots-on-everybody'),
  },
  {
    id: 'here-is-the-coat-with-twelve-buttons',
    title: 'Here Is the Coat With Twelve Buttons',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'The North Wind bets the sleepy Sun he can blow the coat off Mr. Longstep, the tapir who rings the bedtime bell. But every puff just makes him count and button up tighter. A hushed goodnight walk up Wickwillow Lane, where {name} finds the gentlest way to ring a bell.',
    pages: 15,
    load: (): StoryModule => import('./fables/here-is-the-coat-with-twelve-buttons'),
  },
  {
    id: 'hetty-halfgallop-is-all-racehorse',
    title: 'Hetty Halfgallop Is ALL Racehorse (Shh)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'This book would like to say goodnight, quietly. Hetty the mule would like to gallop, loudly, because she is ALL racehorse and nothing like her slow old donkey papa. Two moons later, {name} finds out which half knows the way home.',
    pages: 18,
    load: (): StoryModule => import('./fables/hetty-halfgallop-is-all-racehorse'),
  },
  {
    id: 'hissop-coilworthy-says-leave-that-knot-alone',
    title: 'Hissop Coilworthy Says Leave That Knot Alone (Hee Hee HISS!)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'A grumpy, ticklish snake begs the reader NOT to let {name} untie him from an eagle. Too late. Then he plots a peppery revenge, and the eagle he got tangled with swoops in to pay a kindness back.',
    pages: 17,
    load: (): StoryModule => import('./fables/hissop-coilworthy-says-leave-that-knot-alone'),
  },
  {
    id: 'hobnella-flapdoodle-cant-see-a-thing',
    title: 'Hobnella Flapdoodle Can’t See a Thing (Clinkety-Clonk!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Hobnella the hippo says good morning to her clock, her rug and her teapot. Then her eyes go foggly, a pack-rat doctor arrives with a bath-sized bag, and every visit her room gets a little roomier (and a lot more buttony). Clinkety-clonk! {name} counts the buttons.',
    pages: 17,
    load: (): StoryModule => import('./fables/hobnella-flapdoodle-cant-see-a-thing'),
  },
  {
    id: 'holbrook-rootworthy-has-never-bent-once',
    title: 'Holbrook Rootworthy Has Never Bent Once',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Holbrook the oak has stood perfectly straight for 312 years, and he would like you to know it. The wiggly reeds are, frankly, undignified. Then a big wind blows in, and Holbrook ends up somewhere he never expected: lying down, being useful, and rather comfy. A gentle, funny bedtime story told by a very proud tree.',
    pages: 12,
    load: (): StoryModule => import('./fables/holbrook-rootworthy-has-never-bent-once'),
  },
  {
    id: 'honey-hollypot-and-captain-fishfinger-swap-every-day',
    title: 'Honey Hollypot and Captain Fishfinger Swap Every Single Day',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      '{name} wants Saturday pancakes every day, so Dad starts a bedtime game of Swap Shop: honey from Buzzing Hill for fish fingers from Sprattling Cove, every single pretend day. By Friday everything is boring, until the dog wakes up and becomes the Wise Old Walrus of the Far Rug.',
    pages: 18,
    load: (): StoryModule =>
      import('./fables/honey-hollypot-and-captain-fishfinger-swap-every-day'),
  },
  {
    id: 'hopgood-hustlewick-cannot-hide-a-glowing-horn',
    title: 'Hopgood Hustlewick Cannot Hide a Glowing Horn (Seven Nights!)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Hopgood the yak is always in a chop-chop hurry, and on Monday he flicks glow paint onto a goat’s horn. A hat, some mud and a crown of daisies later, the whole valley has come to look. {name} has a better idea before slow Farmer Oakapple reaches the top of the hill.',
    pages: 16,
    load: (): StoryModule => import('./fables/hopgood-hustlewick-cannot-hide-a-glowing-horn'),
  },
  {
    id: 'hopwell-jangles-has-no-quiet-button',
    title: 'Hopwell Jangles Has No Quiet Button',
    mood: 'bedtime',
    genre: 'fablesClever',
    blurb:
      'Monday: one loud song. Tuesday: two, with cymbals. By Thursday the sleepy owl upstairs is saying very sweet things about a Grand Golden Hall (it’s a teapot). {name} helps a one-bug band find the one time of day when loud can be lovely.',
    pages: 16,
    load: (): StoryModule => import('./fables/hopwell-jangles-has-no-quiet-button'),
  },
  {
    id: 'how-much-for-quillby-starwing',
    title: 'How Much for Quillby Starwing?',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Quillby the Night Postmaster is sure everyone thinks he’s the finest heron in the sky, so he puts on a fluffy moustache to find out. The wood-carver’s answer is not what he hoped, and {name}’s letter is three nights late. A bouncy bedtime rhyme to shout along with.',
    pages: 12,
    load: (): StoryModule => import('./fables/how-much-for-quillby-starwing'),
  },
  {
    id: 'how-to-be-a-fancy-fly',
    title: 'How to Be a Fancy Fly, by Lady Fizzaline Buzzworth',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Lady Fizz, the fanciest fly on the moon, will teach {name} everything: never work, land on the cake first, sit on the queen. SPLAT. Swish. FLAP. Then winter comes, and there is no step 7.',
    pages: 12,
    load: (): StoryModule => import('./fables/how-to-be-a-fancy-fly'),
  },
  {
    id: 'how-to-be-everything-at-once',
    title: 'How to Be Everything at Once, by Sebastiano Shimmerwick',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'A peacock writes a step-by-step guide to winning the Starlight Song Show. Step two goes HONK-SCRAAAWK. Step five sticks a sock to his tail. Step seven gets stamped NO SWAPS by a yak. Luckily {name} finds the step that was never in the guide.',
    pages: 16,
    load: (): StoryModule => import('./fables/how-to-be-everything-at-once'),
  },
  {
    id: 'how-to-catch-a-hare-by-dunstable-flopjowl',
    title: 'How to Catch a Hare, by Dunstable Flopjowl (Eleven Ribbons)',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'A twelve-step guide by Dunstable Flopjowl, Champion Hound, to catching one small hare. Step 4 involves a squeaky trolley, Step 7 ends in a puddle, and only {name} notices the clock, the lumpy parcel and what Whizzleby is really running for.',
    pages: 17,
    load: (): StoryModule => import('./fables/how-to-catch-a-hare-by-dunstable-flopjowl'),
  },
  {
    id: 'how-to-cure-absolutely-everything',
    title: 'How to Cure Absolutely Everything, by Dr. Lysander Flapsole (Shoemaker)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Lysander Flapsole cannot make a shoe that stays together, so he moves to a new town and sells jam as medicine. His step-by-step guide works perfectly, right up until {name} asks about his flappy boots and the mayor brings out the sneezing pepper.',
    pages: 14,
    load: (): StoryModule => import('./fables/how-to-cure-absolutely-everything'),
  },
  {
    id: 'how-to-deliver-the-queens-golden-spoons',
    title: 'How to Deliver the Queen’s Golden Spoons',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'A step-by-step guide for {name}: take one show-off mule with fourteen bells, one plain mule who talks to his oat sacks, and a chest of golden spoons. Do not jingle through Bramble Gulch. (They jingle through Bramble Gulch.) The raccoons who pop out have a reason, and the soup has a secret.',
    pages: 17,
    load: (): StoryModule => import('./fables/how-to-deliver-the-queens-golden-spoons'),
  },
  {
    id: 'how-to-escape-a-bath-by-ringwald-fiddlesby',
    title: 'How to Escape a Bath, by Ringwald Fiddlesby (100 Tricks, 100 Friends)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Ringwald the raccoon has a hundred tricks on his belt and a hundred pawprints in his Friend Book. Auntie Pomona the cat has one trick and one word. When the bath-crazy Sudsington geese come honking, guess which one {name} needs?',
    pages: 16,
    load: (): StoryModule => import('./fables/how-to-escape-a-bath-by-ringwald-fiddlesby'),
  },
  {
    id: 'how-to-get-every-single-hazelnut',
    title: 'How to Get Every Single Hazelnut Out of the Jar',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Chomperton Puffcheek has written a foolproof guide to emptying the nut jar. Step two: fill your cheeks. Step four: get stuck. Step seven: do not roll down the hill. Luckily {name} knows a step that is not in the guide, and the sloth who owns the shop is still finishing her sentence.',
    pages: 15,
    load: (): StoryModule => import('./fables/how-to-get-every-single-hazelnut'),
  },
  {
    id: 'how-to-get-lucky-without-picking-up-a-saw',
    title: 'How to Get Lucky Without Picking Up a Saw',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Ludmila Chiptooth has a foolproof plan to get lucky: polish the lucky statue, ask it nicely, sing to it… anything but pick up a saw. Then {name} spots two tiny letters on its base, and the statue has a surprise inside.',
    pages: 15,
    load: (): StoryModule => import('./fables/how-to-get-lucky-without-picking-up-a-saw'),
  },
  {
    id: 'how-to-get-seven-goats-out-of-a-cave',
    title: 'How to Get Seven Goats Out of a Cave, by Hortensio Plinkett',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Step one: ask nicely. Step two: lion roars (politely). Step four: the loudest bray on Fennel Hill! Hortensio the donkey is very proud of his fearsome guide, until seven giggling goats and {name} point out what his bray really means.',
    pages: 17,
    load: (): StoryModule => import('./fables/how-to-get-seven-goats-out-of-a-cave'),
  },
  {
    id: 'how-to-keep-the-chompington-goats-out',
    title: 'How to Keep the Chompington Goats Out (Step One: Argue)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'A badger says stone, a beaver says wood, and a sheep who knits her own fleece says wool. The goats eat two of the walls and hop over the third. {name} skips to the step nobody wrote down: ask the goats.',
    pages: 12,
    load: (): StoryModule => import('./fables/how-to-keep-the-chompington-goats-out'),
  },
  {
    id: 'how-to-leave-your-sheep-with-a-tidy-wolf',
    title: 'How to Leave Your Sheep With a Very Tidy Wolf (Step One: Don’t)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Wolfram Neatpaw sweeps the hill, folds the picnic rug and measures every sheep, just admiring. Shepherd Mabbles Haggleby cannot resist a half-price sale. {name} follows the tidiest trail in history, and finds a very surprised, very cool sheep.',
    pages: 15,
    load: (): StoryModule => import('./fables/how-to-leave-your-sheep-with-a-tidy-wolf'),
  },
  {
    id: 'how-to-sing-like-a-grasshopper',
    title: 'How to Sing Like a Grasshopper (by Norbert Thistlewick, Donkey)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Norbert the donkey has written a foolproof guide to singing like a grasshopper. Step 4: eat only dew. Step 5: do NOT think about hay. Step 7: do not fall over. {name} is his helper, and spots why his floppy ear got it all wrong.',
    pages: 16,
    load: (): StoryModule => import('./fables/how-to-sing-like-a-grasshopper'),
  },
  {
    id: 'how-to-win-best-dressed-tree',
    title: 'How to Win Best-Dressed Tree (by Glenda Glossbough)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Glenda the olive tree has a foolproof guide to winning Best-Dressed Tree: keep your leaves, add bells, add MORE bells, and feel sorry for bare old Figgis next door. Step 7 was not supposed to be snow. {name} asks the question that pops her back up.',
    pages: 13,
    load: (): StoryModule => import('./fables/how-to-win-best-dressed-tree'),
  },
  {
    id: 'hubbard-brayworth-is-wonderful-say-it',
    title: 'Hubbard Brayworth Is WONDERFUL (Say It!)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Hubbard the donkey is on trial for a new job, and he needs YOU to shout WONDERFUL. But his nose has smelled cream buns, the laziest donkey on the farm has a hammock, and the tiny farmer is watching which friend he walks to. {name} will need to wiggle, shout and help him try again.',
    pages: 13,
    load: (): StoryModule => import('./fables/hubbard-brayworth-is-wonderful-say-it'),
  },
  {
    id: 'hugo-fluffmane-has-a-careful-list',
    title: 'Hugo Fluffmane Has a Careful List (Tatum Says CHARGE!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Tatum the fox shouts CHARGE and never moves. Hugo the lion checks his careful list twice. When one snowball flies all the way from a faraway peak, Hugo asks the big question: how big is whoever threw it? And {name} finds the answer in the snow.',
    pages: 15,
    load: (): StoryModule => import('./fables/hugo-fluffmane-has-a-careful-list'),
  },
  {
    id: 'humbug-wants-to-fly-before-bedtime',
    title: 'Humbug Wants to Fly Before Bedtime',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Camping in the garden, {name} insists that Humbug the knitted tortoise wants to fly. Big sister Marisa, who makes a noise for everything, does an eagle call so good that a real eagle answers. Up goes Humbug, down comes Humbug, and luckily {name} has thought ahead.',
    pages: 17,
    load: (): StoryModule => import('./fables/humbug-wants-to-fly-before-bedtime'),
  },
  {
    id: 'humphrey-tidyfoot-lends-his-kennel-till-tuesday',
    title: 'Humphrey Tidyfoot Lends His Kennel (Just Till Tuesday)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Humphrey the very tidy bulldog lends his freshly painted kennel to a shaggy sheepdog, just till Tuesday. Then come six puppies, a paddling pool, a drum kit, a trampoline, a bubble bath and Granny. {name} asks the question nobody asked: which Tuesday?',
    pages: 13,
    load: (): StoryModule => import('./fables/humphrey-tidyfoot-lends-his-kennel-till-tuesday'),
  },
  {
    id: 'hushford-loftsway-could-do-that',
    title: 'Hushford Loftsway Could Do That (He Could Not)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Zibba the monkey dances and everybody claps. Hushford the camel could do that. He could not do that. There is fig juice on the tortoise and the tent is on everybody. But it is very late, the babies are wide awake, and {name} has noticed who slept through the whole thing.',
    pages: 17,
    load: (): StoryModule => import('./fables/hushford-loftsway-could-do-that'),
  },
  {
    id: 'huxley-sootbottom-needs-a-housemate',
    title: 'Huxley Sootbottom Needs a Housemate (Not That One)',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'A big, huggy, sneezy bear who makes coal invites a tiny ermine who washes things white to come and live with him. What could go wrong? (Smudge number one. Smudge number two…) Then the Moon sends down her nightcap to be washed, and {name} has the idea that saves the friendship.',
    pages: 18,
    load: (): StoryModule => import('./fables/huxley-sootbottom-needs-a-housemate'),
  },
  {
    id: 'i-am-ashby-scrawnshank-and-i-will-wait-for-the-pie',
    title: 'I Am Ashby Scrawnshank, and I Will Wait for the Pie (GRROWL)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Ashby the thin wolf believes every promise, and his tummy growls at all the wrong moments. A round little house dog promises him a feast, then a cushion for life, but there is a pink ribbon on that porch, and a moon that needs howling at. A cosy bedtime story with pie.',
    pages: 16,
    load: (): StoryModule => import('./fables/i-am-ashby-scrawnshank-and-i-will-wait-for-the-pie'),
  },
  {
    id: 'i-am-bellisande-the-velvet-coat-and-i-believed-him',
    title: 'I Am Bellisande the Velvet Coat, and I Believed Him (HAAA-WOOO!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'A very vain velvet coat tells how a yawning stoat claimed he would turn into the Great Tickle-Wolf, and how {name} spotted the peek that gave the whole trick away.',
    pages: 18,
    load: (): StoryModule => import('./fables/i-am-bellisande-the-velvet-coat-and-i-believed-him'),
  },
  {
    id: 'i-am-bristow-firstley-and-i-am-always-first',
    title: 'I Am Bristow Firstley, and I Am Always First (Ahem)',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'Bristow the boar must be first at everything, and Casimir the lion must make a speech before he drinks. On the hottest night ever, they argue nose to nose over the last little spring, while two buzzards with very long straws quietly slurp it dry. Luckily {name} looks up.',
    pages: 18,
    load: (): StoryModule => import('./fables/i-am-bristow-firstley-and-i-am-always-first'),
  },
  {
    id: 'i-am-celestine-and-i-was-made-for-swans',
    title: 'I Am Celestine, and I Was Made for Swans (Not Monkeys)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Celestine is a very snooty tutu who was made for a swan and got a banana-scented monkey instead. Then a bag of nuts lands on the stage, the ballet goes bananas, and {name} starts the biggest clap of the night.',
    pages: 15,
    load: (): StoryModule => import('./fables/i-am-celestine-and-i-was-made-for-swans'),
  },
  {
    id: 'i-am-corvina-inkwell-and-i-am-not-a-swan',
    title: 'I Am Corvina Inkwell, and I Am Not a Swan (KRUK)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Corvina Inkwell is a raven who can do a squeaky door, a sneezing cat and a very convincing dove. She is also sure that if she washes enough, she will turn into a swan. She is wrong, and she will tell you so herself, with a little help from {name}.',
    pages: 16,
    load: (): StoryModule => import('./fables/i-am-corvina-inkwell-and-i-am-not-a-swan'),
  },
  {
    id: 'i-am-dentworth-and-i-am-not-the-gold-one',
    title: 'I Am Dentworth, and I Am NOT the Gold One',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Dentworth is a dented, rusty, slightly wobbly spade, and he would like you to know he is NOT grumpy. When a buttercup sneeze sends him into the river, an otter offers his mole a gold spade instead, and {name} remembers the one detail that brings him home.',
    pages: 14,
    load: (): StoryModule => import('./fables/i-am-dentworth-and-i-am-not-the-gold-one'),
  },
  {
    id: 'i-am-dudley-plonkhoof-and-i-know-a-shortcut',
    title: 'I Am Dudley Plonkhoof, and I Know a Shortcut',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Dudley Plonkhoof the donkey has a nose like a compass (it points at trees) and a shortcut he will not give up, not even when Granny Hobnail pulls his tail. Then he meets a goat on a very skinny bridge who is just as stubborn. SPLOOSH. A soggy, sleepy bedtime walk the long way home, with {name} holding the lantern.',
    pages: 18,
    load: (): StoryModule => import('./fables/i-am-dudley-plonkhoof-and-i-know-a-shortcut'),
  },
  {
    id: 'i-am-ewart-and-i-am-definitely-a-vase',
    title: 'I Am Ewart, and I Am Definitely a Vase',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Ewart is a jug who insists he is a vase, and he thinks work is beneath him. Then a long, dry summer leaves a cloud-naming grasshopper thirsty, and a pebble from {name}’s sandal starts something: plip, plip, plip.',
    pages: 17,
    load: (): StoryModule => import('./fables/i-am-ewart-and-i-am-definitely-a-vase'),
  },
  {
    id: 'i-am-fidelia-forktail-and-i-did-warn-you',
    title: 'I Am Fidelia Forktail, and I Did Warn You (With Diagrams)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'A swallow sees flax seeds being planted and knows exactly what they will become, so she warns everyone, with twenty-seven pictures and a puppet show. Nobody listens. Then the cherries go red… {name} is the only one who listens, and the one who stops a very big “I told you so.”',
    pages: 16,
    load: (): StoryModule => import('./fables/i-am-fidelia-forktail-and-i-did-warn-you'),
  },
  {
    id: 'i-am-glimmerpool-and-big-ned-whomped-me',
    title: 'I Am Glimmerpool, and Big Ned WHOMPED Me',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Glimmerpool is the clearest, most admirable pond in Dimpledew, and will tell you so, until Big Ned the bear whomps it into mud to catch a fish. Now nobody can see anything, least of all the Moon in her new dress. Can {name} get an impatient bear to sit still?',
    pages: 18,
    load: (): StoryModule => import('./fables/i-am-glimmerpool-and-big-ned-whomped-me'),
  },
  {
    id: 'i-am-gloopsworth-and-i-am-irresistible',
    title: 'I Am Gloopsworth, and I Am Irresistible (Gloop)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Gloopsworth the honey pot just wants a little admiration, so he leans… and leans… and TIPS, and six flies in stripy socks get far more honey than they bargained for. {name} knows exactly what makes honey runny.',
    pages: 16,
    load: (): StoryModule => import('./fables/i-am-gloopsworth-and-i-am-irresistible'),
  },
  {
    id: 'i-am-gretchen-crookhorn-and-i-jump-first',
    title: 'I Am Gretchen Crookhorn, and I Jump First',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Gretchen the ibex has made 4,999 jumps today and looked before none of them. Then a poetry-loving stoat at the bottom of a steamy hole says the water is “warm as a bun”. SPLOOSH. A wry, snowy bedtime story in which {name} keeps count, holds the lantern, and does the one thing Gretchen never does: look.',
    pages: 17,
    load: (): StoryModule => import('./fables/i-am-gretchen-crookhorn-and-i-jump-first'),
  },
  {
    id: 'i-am-old-rindsworth-the-stinkiest-cheese',
    title: 'I Am Old Rindsworth, the Stinkiest Cheese on Pomander Row',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Old Rindsworth is the stinkiest cheese in Moonbury, and proud of it. Lady Nosegay next door is not impressed, and Haldor the capybara promises to move “next week” every week. Then one day she can’t smell a thing, and the cheese is outraged. A smelly, funny tale told by the cheese itself, with {name} stirring the milk and asking the question that changes everything.',
    pages: 16,
    load: (): StoryModule => import('./fables/i-am-old-rindsworth-the-stinkiest-cheese'),
  },
  {
    id: 'i-am-snagworth-and-it-is-not-personal',
    title: 'I Am Snagworth, and It’s Not Personal (Snag!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Ever wondered why brambles grab your socks? Snagworth will tell you, grumpily. It involves a bat who writes her lists upside down, a seagull who always wants one more kettle, and one very small, very full boat. {name} asks the question that turns the whole bush around.',
    pages: 15,
    load: (): StoryModule => import('./fables/i-am-snagworth-and-it-is-not-personal'),
  },
  {
    id: 'i-am-the-shadow-and-i-cost-extra',
    title: 'I Am the Shadow, and Apparently I Cost Extra',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'A donkey’s shadow tells all: a polar bear on holiday wants to sit in it, a receipt-writing stork says it costs extra, and the donkey, who eats paper, has had quite enough. {name} spots what everybody else misses.',
    pages: 18,
    load: (): StoryModule => import('./fables/i-am-the-shadow-and-i-cost-extra'),
  },
  {
    id: 'i-am-the-tail-and-i-want-to-lead',
    title: 'I Am the Tail, and I Want to Lead (Blorp)',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'The Tail of Fitzherbert Longways the millipede is always last, always gets the news wrong and is fed up with the lazy Tummy. Tonight it leads the way home. Backwards. Into a thistle. {name} brings a lantern and the right question.',
    pages: 16,
    load: (): StoryModule => import('./fables/i-am-the-tail-and-i-want-to-lead'),
  },
  {
    id: 'inkerman-murmurpaw-has-a-whisper-for-you',
    title: 'Inkerman Murmurpaw Has a Whisper for You',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Nothing ever happens in the Crumpleberry Tree, so Inkerman Murmurpaw, a news-starved cat with one inky paw, whispers some news of his own. Psst, psst! Soon the eagle won’t fly, the sow won’t dig, and his ink runs dry, until {name} asks the one question nobody thought of.',
    pages: 14,
    load: (): StoryModule => import('./fables/inkerman-murmurpaw-has-a-whisper-for-you'),
  },
  {
    id: 'inspector-slowcombe-and-the-monster-of-muddle-pond',
    title: 'Inspector Slowcombe and the Monster of Muddle Pond',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'A monster has splooshed Muddle Pond, and the world’s slowest detective is on the case. Every time the froglets say “Bigger!”, their mother puffs herself up a bit more, until {name} asks the monster one question that lets all the air out.',
    pages: 15,
    load: (): StoryModule => import('./fables/inspector-slowcombe-and-the-monster-of-muddle-pond'),
  },
  {
    id: 'inspector-swivelhead-and-the-zigzag-sheep',
    title: 'Inspector Swivelhead and the Case of the Zigzag Sheep',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Somebody has snipped Fleecy Fleecely the sheep into zigzags, and she’s far too polite to say who. Inspector Swivelhead, a head-spinning barn owl, and ace assistant {name} follow the tufts to a penny-pincher with forty pockets, and then to a second, even snippier surprise.',
    pages: 17,
    load: (): StoryModule => import('./fables/inspector-swivelhead-and-the-zigzag-sheep'),
  },
  {
    id: 'is-this-your-axe-cosimo-chipperfield',
    title: 'Is This Your Axe, Cosimo Chipperfield?',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Clap, stomp and shout “NO, it’s not!” as a giant catfish offers Cosimo the beaver a gold axe, then a silver one. His pal Hogarth, who sticks MINE on everything, has a much less honest plan. {name} leads the song and spots the clue that sends a basket of plums home.',
    pages: 17,
    load: (): StoryModule => import('./fables/is-this-your-axe-cosimo-chipperfield'),
  },
  {
    id: 'ivo-nabwell-picks-up-things-that-stick',
    title: 'Ivo Nabwell Picks Up Things That Stick',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Things just stick to Ivo the hedgehog: carrots, cabbages, seven peas and a very surprised bug. So Old Moonrake shrinks him into an ant, where nothing sticks at all. Shout along with {name}: Prickle, prickle, pick-a-pea!',
    pages: 14,
    load: (): StoryModule => import('./fables/ivo-nabwell-picks-up-things-that-stick'),
  },
  {
    id: 'jarvis-tuftwhistle-is-definitely-not-grey',
    title: 'Jarvis Tuftwhistle Is Definitely Not Grey (Tchak!)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'A grey jackdaw signs his letters “A Mysterious and Handsome Stranger”, empties the Feather Lost-and-Found and enters the Spring Parade as Lord Shimmerplume of Far Away. Then two hot suns come out, and the mail gets very busy. Only {name} spots what nobody can borrow.',
    pages: 15,
    load: (): StoryModule => import('./fables/jarvis-tuftwhistle-is-definitely-not-grey'),
  },
  {
    id: 'jemima-jinglefeather-is-in-a-hurry',
    title: 'Jemima Jinglefeather Is in a HURRY',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Jemima the jackdaw is far too busy to wait for her wing to finish mending. So off she flies in the night, with grumpy Mr. Mudgely’s knitting still tied to her ankle. A story told in notes, from a bakery goose, a cow, a very cross mole and {name}.',
    pages: 15,
    load: (): StoryModule => import('./fables/jemima-jinglefeather-is-in-a-hurry'),
  },
  {
    id: 'jethro-pocklington-has-never-opened-his-umbrella',
    title: 'Jethro Pocklington Has Never Opened His Umbrella',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Prue the hen digs up a button, a bell, a spoon and a glittering jewel, and throws them all away, because you can’t eat any of them. Jethro the pack rat buries every one and counts them every morning. He has never even opened his umbrella. Then the pile goes FLUMPH, and {name} hears a bell ringing underground.',
    pages: 18,
    load: (): StoryModule => import('./fables/jethro-pocklington-has-never-opened-his-umbrella'),
  },
  {
    id: 'judge-hootworth-does-not-look-up',
    title: 'Judge Hootworth Does Not Look Up',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Judge Hootworth stamps everything FAIR, but he never looks up. So when a snake who keeps saying “Not me” moves into the swallow’s nest right above his desk, it takes {name} to do the one thing nobody in the Hall of Fairness has ever done.',
    pages: 15,
    load: (): StoryModule => import('./fables/judge-hootworth-does-not-look-up'),
  },
  {
    id: 'king-orvil-thunderpudding-says-splendid',
    title: 'King Orvil Thunderpudding Says SPLENDID (Shh!)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'King Orvil wants big and small animals to picnic side by side, and every time it works he shouts SPLENDID so loudly that everyone runs. Team Side-by-Side (a worried hare, a fluffy lamb and {name}) has three missions, and the last one is the King.',
    pages: 15,
    load: (): StoryModule => import('./fables/king-orvil-thunderpudding-says-splendid'),
  },
  {
    id: 'kitto-forkington-would-like-to-be-a-horse',
    title: 'Kitto Forkington Would Like to Be a Horse',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Kitto the sock-collecting kite hears a horse neigh, sees everyone clap, and decides he is a horse now. Ondine the swan says “Mm.” By moonrise his singing voice has gone, and it’s {name} who hears the small silvery whistle that saves the Night Song.',
    pages: 12,
    load: (): StoryModule => import('./fables/kitto-forkington-would-like-to-be-a-horse'),
  },
  {
    id: 'kizzy-scrabblewing-and-the-much-too-tall-jug',
    title: 'Kizzy Scrabblewing and the Much Too Tall Jug',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Peck. Heave. CLONK. Stuck! POP! A very thirsty crow with a satchel of shiny treasures tries everything to reach the lemonade at the bottom of a sleeping hippo’s jug. Then one button goes plink, {name} spots something, and Kizzy has to decide what matters more: her treasures or a drink.',
    pages: 13,
    load: (): StoryModule => import('./fables/kizzy-scrabblewing-and-the-much-too-tall-jug'),
  },
  {
    id: 'lachlan-chinwhisker-counts-the-beards',
    title: 'Lachlan Chinwhisker Counts the Beards (One… Two… Hmph)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Lachlan is the only goat on Crumplecrag with a beard, and he combs it a hundred times every night, OUT LOUD. Then on Monday one nanny goat gets a beard too. On Tuesday, two… Count the beards with {name}, and find out what Lachlan has that nobody can copy.',
    pages: 15,
    load: (): StoryModule => import('./fables/lachlan-chinwhisker-counts-the-beards'),
  },
  {
    id: 'lady-clementina-is-very-busy-on-monday',
    title: 'Lady Clementina Is Very Busy on Monday (and Tuesday, and Wednesday…)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Monday: one sack. Tuesday: a pumpkin. By Thursday Hobnob the donkey is carrying knitting hens and a tuba, and Lady Clementina the horse is far too busy admiring herself in spoons to carry one thing. {name} counts the wobbles. Saturday counts back.',
    pages: 14,
    load: (): StoryModule => import('./fables/lady-clementina-is-very-busy-on-monday'),
  },
  {
    id: 'lady-coobell-has-the-most-chicks',
    title: 'Lady Coobell Has the Most Chicks (Click, Click)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Hiccup, Hum, Fuss, Wobble… Lady Coobell the dove keeps hatching chicks and bragging to the grumpy crow across the street, until her gold cage is so full that something has to give. CLONK!',
    pages: 18,
    load: (): StoryModule => import('./fables/lady-coobell-has-the-most-chicks'),
  },
  {
    id: 'lady-persimmon-has-101-spots',
    title: 'Lady Persimmon Has 101 Spots (and Must NEVER Get Jam on Them)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Everything you need to know about leopards: they LOVE their spots, they name every one, and they must NEVER get jam on them. So of course a river of blackberry jam is coming, and only a fox with eleven pockets (and {name}) has a thing for that.',
    pages: 14,
    load: (): StoryModule => import('./fables/lady-persimmon-has-101-spots'),
  },
  {
    id: 'lanyon-starchley-looks-up-all-week',
    title: 'Lanyon Starchley Looks Up All Week (Seven Sticky Dabs)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'A sleepless llama with a very stiff collar spends a whole week trying to catch a lullaby on a sticky pole, and never once looks down at the grumpy snake napping on the path. {name} does.',
    pages: 18,
    load: (): StoryModule => import('./fables/lanyon-starchley-looks-up-all-week'),
  },
  {
    id: 'lazlo-laterby-will-do-it-later',
    title: 'Lazlo Laterby Will Do It Later',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Lazlo the wolf has written a foolproof guide to getting the biggest bone on Doublesun Farm. Step four: grab it. Step five: get talked into waiting for a feast. Step six: say “later” to absolutely everything. Luckily {name} writes the step that actually works.',
    pages: 17,
    load: (): StoryModule => import('./fables/lazlo-laterby-will-do-it-later'),
  },
  {
    id: 'leander-sandmane-will-not-get-his-paws-wet',
    title: 'Leander Sandmane Will Not Get His Paws Wet',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'A lion in four squeaky yellow boots and a dolphin who hums every lullaby one note wrong promise to help each other anywhere. Then a sleepless bull sits on the lion’s moon hill, and the dolphin can’t climb it. {name} asks the question that turns a sulk into a goodnight.',
    pages: 16,
    load: (): StoryModule => import('./fables/leander-sandmane-will-not-get-his-paws-wet'),
  },
  {
    id: 'leapwell-runs-with-her-eyes-shut',
    title: 'Leapwell Runs With Her Eyes Shut (BONK!)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Babysitter Marguerite says ten minutes of pretend, then bed. But the blanket cave becomes a moonlit wood, where a doe who runs with her eyes shut flees a honking goose choir and bonks straight into a sleepy lion’s nose. {name} is the only one who thinks to open both eyes and look.',
    pages: 15,
    load: (): StoryModule => import('./fables/leapwell-runs-with-her-eyes-shut'),
  },
  {
    id: 'lemuel-crumbsby-is-just-looking',
    title: 'Lemuel Crumbsby Is Just Looking (Snap.)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Lemuel the harbour mouse has had lunch twice. He is not hungry. He is just looking at the sleeping oyster. From closer. And closer. Snap. A very dry seaside story in which {name} saves a pink nose with a sandcastle bucket.',
    pages: 12,
    load: (): StoryModule => import('./fables/lemuel-crumbsby-is-just-looking'),
  },
  {
    id: 'leonidas-sunsoak-stays-cool',
    title: 'Leonidas Sunsoak Stays Cool (Bzzz)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'A gnat with a bottle-cap trophy challenges the coolest lion lifeguard on the beach, and wins the chair. Then he does a victory lap straight into a sticky spider hammock. Easy, breezy: {name} knows what’s slippery.',
    pages: 12,
    load: (): StoryModule => import('./fables/leonidas-sunsoak-stays-cool'),
  },
  {
    id: 'lion-and-mouse',
    title: 'Grumbold Thistlemane Has NOT Lost His Keys',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'A very grumpy lion with a mane full of twigs tells {name} to go away, stop turning pages, and stop pointing at his mane. Then a tiny inventor mouse bounces across his nose, and he ends up needing both of them.',
    pages: 14,
    load: (): StoryModule => import('./fables/lion-and-mouse'),
  },
  {
    id: 'little-mice-is-that-an-apron',
    title: 'Little Mice, Little Mice, Is That an Apron?',
    mood: 'bedtime',
    genre: 'fablesClever',
    blurb:
      'Marjoram Gingersnoot, night-watch cat and champion grumbler, disguises herself as an apron, a flour sack and a moon-bun. Every time, the mice spot the same thing, and so will {name}. A cosy bakery bedtime with a shout-along answer.',
    pages: 12,
    load: (): StoryModule => import('./fables/little-mice-is-that-an-apron'),
  },
  {
    id: 'loftus-highneedle-keeps-his-coat-on',
    title: 'Loftus Highneedle Keeps His Coat On',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Loftus the fir is the tallest tree on the ridge and never takes his green coat off. Twiglet the fig has no leaves at all and names every snowflake Nigel. Then nine sleepy geese pick the tallest tree, the snow comes down, and {name} hears a creak.',
    pages: 18,
    load: (): StoryModule => import('./fables/loftus-highneedle-keeps-his-coat-on'),
  },
  {
    id: 'lord-fancypaw-signs-with-a-swirl',
    title: 'Lord Fancypaw Signs With a Swirl',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'Lord Fancypaw wants the cosiest hollow on the hill, so he sends the three bulls who sleep there some very sneaky notes. Luckily {name} is delivering the post, and the lion simply cannot stop signing everything with his enormous purple swirl.',
    pages: 15,
    load: (): StoryModule => import('./fables/lord-fancypaw-signs-with-a-swirl'),
  },
  {
    id: 'lord-peregrine-snoutley-has-people-for-that',
    title: 'Lord Peregrine Snoutley Has People for That',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Lord Peregrine Snoutley has a heron to butter his toast and curl his tail. So when his boat tips over in the middle of the lake, he offers a giant turtle a golden statue and three geese a sack of pearls he does not have. Kicking? He has people for that. {name} has a fact for him.',
    pages: 16,
    load: (): StoryModule => import('./fables/lord-peregrine-snoutley-has-people-for-that'),
  },
  {
    id: 'lord-sitwell-makes-four-piles',
    title: 'Lord Sitwell Makes Four Piles (He Is Sitting on One)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'A cow, a goat and a sheep team up with Lord Sitwell the lion to pick plums. He does a lot of sitting. Then he shares out the plums, very fairly, for a lion. Luckily {name} knows a rule that makes even lions careful.',
    pages: 14,
    load: (): StoryModule => import('./fables/lord-sitwell-makes-four-piles'),
  },
  {
    id: 'lorenzo-mossby-is-chill-as-a-hill',
    title: 'Lorenzo Mossby Is Chill as a Hill (Until His Tummy Rumbles)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Lorenzo the stag is so laid-back that he lets everyone hang their socks on his antlers. So when he has to rest his ankle in his clover patch, his visitors cheer him up… and eat it. All of it. Chill as a hill? Not on an empty tummy, says {name}.',
    pages: 13,
    load: (): StoryModule => import('./fables/lorenzo-mossby-is-chill-as-a-hill'),
  },
  {
    id: 'lou-breezeby-says-no-big-deal',
    title: 'Lou Breezeby Says No Big Deal (Sir Roderick Says THAT’S IT)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'A very calm mouse borrows one hair from a very big bull’s tail for his harp, and the bull, who can never count past seven, chases him into a wall and gets his horns stuck. {name} helps him reach ten. Easy, breezy!',
    pages: 18,
    load: (): StoryModule => import('./fables/lou-breezeby-says-no-big-deal'),
  },
  {
    id: 'ludlow-bagsworth-needs-a-pillow',
    title: 'Ludlow Bagsworth Needs a Pillow (Not You, Winsome)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Ludlow the wolf has not slept for nine nights, and he would like {name} to help him catch the loud, fluffy lamb who is hiding in the library. He has a plan. He needs you to shake the book. Please. PLEASE.',
    pages: 12,
    load: (): StoryModule => import('./fables/ludlow-bagsworth-needs-a-pillow'),
  },
  {
    id: 'ludovica-thumpwhistle-blows-the-whistle-on-everybody',
    title: 'Ludovica Thumpwhistle Blows the Whistle on Everybody',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Ludovica the kangaroo referee spots every mistake on Bounce Day and pops a note in her pouch. She does not spot her own tail, or the basket on her back filling up with everybody’s missing snacks. Until {name} asks what’s in it.',
    pages: 13,
    load: (): StoryModule =>
      import('./fables/ludovica-thumpwhistle-blows-the-whistle-on-everybody'),
  },
  {
    id: 'lupin-crankworth-cannot-sleep-in-a-borrowed-nightgown',
    title: 'Lupin Crankworth Cannot Sleep in a Borrowed Nightgown',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'A wolf who cannot sleep pinches the Moon’s brand-new nightgown off the washing line, and is very upset when a lion in bunny slippers takes it off his tail. Nobody saw. (Everybody saw.) A dry little bedtime book with a sleepy, honest ending for {name}.',
    pages: 17,
    load: (): StoryModule =>
      import('./fables/lupin-crankworth-cannot-sleep-in-a-borrowed-nightgown'),
  },
  {
    id: 'mabbott-moonbrush-is-too-loud',
    title: 'Mabbott Moonbrush Is Too Loud (Says Who?)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Every night the shepherds of Cowslip Hill ring their very loud Quiet Bell to shush Mabbott the wolf’s lullabies. Then {name} hears what their birthday party sounds like.',
    pages: 12,
    load: (): StoryModule => import('./fables/mabbott-moonbrush-is-too-loud'),
  },
  {
    id: 'madame-loopington-says-yes',
    title: 'Madame Loopington Says YES (Rat-a-Tat, POP!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Madame Loopington the snake only talks by curling into letters, and she curls NO at a big booming badger but YES at a teeny hedgehog with drumsticks. Then come the POP, the SPLOOSH and the snowy doorstep. {name} has an OOMPAH of an idea.',
    pages: 16,
    load: (): StoryModule => import('./fables/madame-loopington-says-yes'),
  },
  {
    id: 'magnifico-grandwhiskers-keeps-all-three-piles',
    title: 'Magnifico Grandwhiskers Keeps All Three Piles (Nod, Please)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Magnifico the lion and Wanda the very polite wild donkey pick sunfigs together, and then Magnifico makes three piles: mine, mine and mine. He would like {name} to nod. {name} would like to turn back a few pages and look at the pictures.',
    pages: 14,
    load: (): StoryModule => import('./fables/magnifico-grandwhiskers-keeps-all-three-piles'),
  },
  {
    id: 'magnolia-grabbity-finds-something-lucky-every-day',
    title: 'Magnolia Grabbity Finds Something Lucky Every Day',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Monday, one sock. Tuesday, two mittens. By Sunday, Magnolia the crow has found a lovely long stripy rope, and the rope is very, very ticklish. {name} helps untie the luckiest knot on the hill.',
    pages: 18,
    load: (): StoryModule => import('./fables/magnolia-grabbity-finds-something-lucky-every-day'),
  },
  {
    id: 'magnus-boldwhiskers-is-not-scared',
    title: 'Magnus Boldwhiskers Is Not Scared (It Says So on His Certificate)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Magnus the lion is not scared of anything. He has a crayon certificate to prove it. Then something outside goes RIBBIT, and he becomes very interested in the dust under his bed. {name} brings the lantern.',
    pages: 12,
    load: (): StoryModule => import('./fables/magnus-boldwhiskers-is-not-scared'),
  },
  {
    id: 'mama-rumbleby-and-the-tiny-peep',
    title: 'Mama Rumbleby and the Tiny Peep (Seven Nights, Seven Steps)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Mama Rumbleby is the biggest rhino by the river, and nothing frightens a Rumbleby. Except a PEEP in the dark. Little Wobbin counts out five excellent reasons to be brave, and none of them work, so {name} tries counting something else: steps.',
    pages: 14,
    load: (): StoryModule => import('./fables/mama-rumbleby-and-the-tiny-peep'),
  },
  {
    id: 'marisol-has-only-one',
    title: 'Marisol Has Only One (and She’s a Lion)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Eleven piglets, three hundred tadpoles, twenty-two chicks… and Marisol the lioness has just one cub. Everyone laughs. Marisol sips her smoothie. Then the wind blows, a bathtub rolls, and {name} learns what one small, calm lion can do.',
    pages: 14,
    load: (): StoryModule => import('./fables/marisol-has-only-one'),
  },
  {
    id: 'marjorie-fernwhistle-is-watching-the-wrong-way',
    title: 'Marjorie Fernwhistle Is Watching (the Wrong Way)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Marjorie the worried doe keeps her one good eye on the meadow, where grumpy Gorsewick the porcupine lives. “What do you see?” “No trouble for me!” But {name} can see what is singing its way in from the sea…',
    pages: 13,
    load: (): StoryModule => import('./fables/marjorie-fernwhistle-is-watching-the-wrong-way'),
  },
  {
    id: 'marzipan-swishwhisker-is-a-lady-now',
    title: 'Marzipan Swishwhisker Is a Lady Now (Nothing to See Here)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Marzipan the cat is not allowed in the bakery kitchen, so she wishes to be a lady baker. She is a lady now. Nothing about her is a cat. (Please ignore the tail.) Then a mouse walks in, and {name} asks the question that changes the sign.',
    pages: 12,
    load: (): StoryModule => import('./fables/marzipan-swishwhisker-is-a-lady-now'),
  },
  {
    id: 'mavis-tinpocket-wears-everybodys-feathers',
    title: 'Mavis Tinpocket Wears Everybody’s Feathers',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Mavis the jackdaw thinks she is plain as porridge, so she borrows a blue feather, a red one and a pink one. Then a very polite fox with a very loud tummy asks her to twirl, to bow and to sing. {name} can guess what falls off next.',
    pages: 16,
    load: (): StoryModule => import('./fables/mavis-tinpocket-wears-everybodys-feathers'),
  },
  {
    id: 'mayor-gloomwater-complains-about-the-sun',
    title: 'Mayor Gloomwater Complains About the Sun (It Says NICE)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Mayor Gloomwater’s thermometer always says NICE, but he says “Too hot.” So when he hears the Sun is having little ones, he marches off to complain. Then {name} asks one small question.',
    pages: 17,
    load: (): StoryModule => import('./fables/mayor-gloomwater-complains-about-the-sun'),
  },
  {
    id: 'mayor-thimbleby-has-a-very-good-plan',
    title: 'Mayor Thimbleby Has a Very Good Plan',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Mrs. Plumptious the enormous orange cat likes to sit on warm mice, for days. Mayor Thimbleby has a forty-seven-step plan to stop her, and forty-six of the steps are snacks. {name} takes the notes and asks the one small question nobody planned for.',
    pages: 13,
    load: (): StoryModule => import('./fables/mayor-thimbleby-has-a-very-good-plan'),
  },
  {
    id: 'mildred-grudgewing-has-a-list',
    title: 'Mildred Grudgewing Has a List (and You Might Be On It)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Mildred the worker bee keeps a list of everyone who annoys her, and the lazy drones napping on her honeycomb are number one. So she flies up to the Cloud Keeper and wishes for the biggest sting in the meadow. It works. She is now stuck to a drone’s bottom. Luckily {name} was listening to the small print.',
    pages: 18,
    load: (): StoryModule => import('./fables/mildred-grudgewing-has-a-list'),
  },
  {
    id: 'millicent-clatterclaw-moves-to-the-meadow',
    title: 'Millicent Clatterclaw Moves to the Meadow (Sideways)',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Millicent the crab finds her beach too beige, so she moves to the meadow and redecorates it, until a short-sighted fox mistakes her for a strawberry. A gentle week of counting what she misses, and a sunset surprise when {name} helps her home.',
    pages: 14,
    load: (): StoryModule => import('./fables/millicent-clatterclaw-moves-to-the-meadow'),
  },
  {
    id: 'minnet-flinderling-and-the-very-loud-bedtime',
    title: 'Minnet Flinderling and the Very Loud Bedtime (La-LAAA!)',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'The bubble-blowing dolphins and the opera-singing whales both want Hush Hollow for bed, and nobody will listen to a sprat. But somebody is waiting up in the dark for them to give up… A soft, funny bedtime book where {name} lifts the lantern.',
    pages: 18,
    load: (): StoryModule => import('./fables/minnet-flinderling-and-the-very-loud-bedtime'),
  },
  {
    id: 'mirabel-shellsby-future-flyer',
    title: 'Mirabel Shellsby, Future Flyer (Forty Feathers and One Big BUMPF)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Mirabel the tortoise sticks forty feathers on her shell and begs the eagle for a flying lesson, while a swallow in a hurry pins up warnings nobody reads. It takes one big BUMPF, one very tangled net and {name} to remind everyone what Mirabel is truly brilliant at.',
    pages: 18,
    load: (): StoryModule => import('./fables/mirabel-shellsby-future-flyer'),
  },
  {
    id: 'morris-burrowbright-can-see-everything',
    title: 'Morris Burrowbright Can See Everything (He Can’t)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Morris Burrowbright the mole insists he can see everything, and waves hello to a sock, salutes a dandelion and reads PIE IN THE WAY. {name} counts the days to the Glimmerfall Picnic, where the lanterns go out and only an honest nose can save the night.',
    pages: 13,
    load: (): StoryModule => import('./fables/morris-burrowbright-can-see-everything'),
  },
  {
    id: 'mossop-puddleby-wakes-up-for-the-crinkle',
    title: 'Mossop Puddleby Wakes Up for the Crinkle',
    mood: 'bedtime',
    genre: 'fablesEffort',
    blurb:
      'Mossop the dog snores through a hundred clangs but wakes for one crinkle of the supper bag. Then the Moon needs a nightgown that fits every night, and {name} has a ring-a-ling idea.',
    pages: 14,
    load: (): StoryModule => import('./fables/mossop-puddleby-wakes-up-for-the-crinkle'),
  },
  {
    id: 'mount-bellowmore-is-making-something-enormous',
    title: 'Mount Bellowmore Is Making Something ENORMOUS',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Mountain, mountain, what will you make? Something ENORMOUS! Bigger than a whale! Bigger than the MOON! Doreen the ant is selling tickets, the whole valley is watching, and only {name} hears the tiny tink-tink-tink coming from inside. Meanwhile, a quiet chrysalis on a twig is not making anything at all. Apparently.',
    pages: 17,
    load: (): StoryModule => import('./fables/mount-bellowmore-is-making-something-enormous'),
  },
  {
    id: 'moxie-kickaby-is-a-rug-now',
    title: 'Moxie Kickaby Is a Rug Now',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Moxie the calf will not learn to pull the little cart, and she needs {name} to help get rid of kind Farmer Bettleby. It works! Then a goose with a whistle turns up. A cheeky, flop-filled story about learning while you’re little, with a sneaky second fable about being careful what you wish away.',
    pages: 14,
    load: (): StoryModule => import('./fables/moxie-kickaby-is-a-rug-now'),
  },
  {
    id: 'moxley-shaggermane-says-not-today',
    title: 'Moxley Shaggermane Says Not Today',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Every day Moxley the bison counts his seven gold coins, and every day he says “Not today” to cocoa, sledging and new boots. Squelch. Then one Friday the tin says zero, a kind alpaca hands him a pebble, and {name} asks the question nobody has dared to ask: what are the coins FOR?',
    pages: 15,
    load: (): StoryModule => import('./fables/moxley-shaggermane-says-not-today'),
  },
  {
    id: 'mrs-thimblebrisk-has-three-watches',
    title: 'Mrs Thimblebrisk Has Three Watches (and No Rooster)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Three sleepy dormice send the dawn-singing rooster on a pretend prize holiday so they can sleep in. Brilliant plan! Except Mrs Thimblebrisk’s three watches can’t agree on anything, and now breakfast is at midnight. Stretch up high and wiggle too!',
    pages: 18,
    load: (): StoryModule => import('./fables/mrs-thimblebrisk-has-three-watches'),
  },
  {
    id: 'mum-alfie-and-the-lion-in-a-napkin',
    title: 'Mum, Alfie and the Lion in a Napkin',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'A rainy-day game of mountain goats turns the sofa into a real cliff, with a goat who nibbles socks and a lion far below who swears the clover is lovely. So why is he wearing a napkin? {name} asks the right question, and little Alfie is furious that somebody else is being the lion.',
    pages: 13,
    load: (): StoryModule => import('./fables/mum-alfie-and-the-lion-in-a-napkin'),
  },
  {
    id: 'mum-the-moon-cart-and-the-fly-who-was-driving',
    title: 'Mum, the Moon Cart and the Fly Who Was Definitely Driving',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      '{name} is NOT sleepy, so Mum invents Moon Cart, and a real mule called Turnip turns up at the window. Then Captain Fizzbert the fly lands on the cart and starts bossing everybody about. A cosy bedtime ride with a very loud passenger.',
    pages: 14,
    load: (): StoryModule => import('./fables/mum-the-moon-cart-and-the-fly-who-was-driving'),
  },
  {
    id: 'mumbles-is-holding-his-biscuit',
    title: 'Mumbles Is Holding His Biscuit (Mmf)',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'Granny Elspeth goes pink at every compliment, and a very polite wolf has a lot of them. Mumbles the sheepdog is trying to warn her, but he has his bedtime biscuit in his mouth. Mmf! Luckily, {name} can hear a tummy rumble. A hushed, funny goodnight book.',
    pages: 17,
    load: (): StoryModule => import('./fables/mumbles-is-holding-his-biscuit'),
  },
  {
    id: 'mungo-clodbury-thanks-everybody-but-the-moth',
    title: 'Mungo Clodbury Thanks Everybody but the Moth',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Farmer Mungo thanks his spade, his gate and a nicely shaped stone, and blames the Luck Moth for every puddle. Then he digs up his long-lost wellie with treasure inside, and {name}, who has spotted a tiny lantern on every page, asks who really put it there.',
    pages: 17,
    load: (): StoryModule => import('./fables/mungo-clodbury-thanks-everybody-but-the-moth'),
  },
  {
    id: 'murgatroyd-snoozewort-blames-his-luck',
    title: 'Murgatroyd Snoozewort Blames His Luck',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Murgatroyd the wombat reads his map upside down, naps anywhere and blames every bonk on bad luck. His luck is a very small, very fed-up ladybird with a rubber stamp. {name} is about to see a lot of stamping.',
    pages: 13,
    load: (): StoryModule => import('./fables/murgatroyd-snoozewort-blames-his-luck'),
  },
  {
    id: 'nana-grumblegrist-says-righto',
    title: 'Nana Grumblegrist Says Righto (SPLOOSH)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Nana Grumblegrist says “Righto!” to every hen, goat, duck and sheep with an opinion, until she and Scoot are carrying an enormous donkey across a very wobbly bridge. Only {name} thinks to ask the donkey.',
    pages: 12,
    load: (): StoryModule => import('./fables/nana-grumblegrist-says-righto'),
  },
  {
    id: 'never-ask-the-pondbottoms-to-build-together',
    title: 'Never Ask the Pondbottoms to Build Together',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Three beaver siblings: one wants it tall, one wants a plan, one wants a snack. Rule three says NEVER ask them to build together. So of course a storm is coming, and Grandpa has a fork, a whistle and a bundle of sticks.',
    pages: 13,
    load: (): StoryModule => import('./fables/never-ask-the-pondbottoms-to-build-together'),
  },
  {
    id: 'never-give-mrs-quiltsby-star-fluff',
    title: 'Never Give Mrs. Quiltsby a Roll of Star-Fluff',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Here is everything you need to know about Mrs. Quiltsby, the capuchin who pads doorknobs. Rule three: NEVER give her star-fluff. Guess what the postman bat just delivered? Soon her favourite twin is a bouncing ball, and only {name} thinks to ask about paws.',
    pages: 14,
    load: (): StoryModule => import('./fables/never-give-mrs-quiltsby-star-fluff'),
  },
  {
    id: 'never-let-the-fleecewells-near-the-coat',
    title: 'Never Let the Fleecewells Near the Coat (Chomperly, NO)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'The Fleecewell sheep give their wool to every hen and snake in the valley. They love acorns. And they must NEVER go near grumpy Ozias’s biscuit-scented coat. Guess what happens. {name} asks the question that fixes it.',
    pages: 12,
    load: (): StoryModule => import('./fables/never-let-the-fleecewells-near-the-coat'),
  },
  {
    id: 'nibblesworth-wants-the-bigger-one',
    title: 'Nibblesworth Wants the Bigger One (A Pea in Peace!)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Nibblesworth the town mouse always takes the bigger one, until a robot polisher, a very sniffy dog and a sneaky fountain show him what his peace-loving cousin Dorrie already knew. Shout the chant with {name}!',
    pages: 17,
    load: (): StoryModule => import('./fables/nibblesworth-wants-the-bigger-one'),
  },
  {
    id: 'no-fox-here-said-elwood-chipwhistle',
    title: 'No Fox Here, Said Elwood Chipwhistle (Peck, Peck, Peck)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Saffy the tangly fox is hiding from three geese with hairbrushes. Elwood the sign-painting woodpecker promises not to say one word, and he doesn’t. He just paints an arrow. A moonlit story in notes and signs, delivered by {name} on the night post.',
    pages: 16,
    load: (): StoryModule => import('./fables/no-fox-here-said-elwood-chipwhistle'),
  },
  {
    id: 'nonna-ottavia-believes-neither-of-you',
    title: 'Nonna Ottavia Believes Neither of You (Order, Order!)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'At a sleepover, Jem the Wolf says his gigantic golden singing moose has been stolen, and Kit the Fox says she never ever took anything. Judge Nonna, a wise old ape in a tea-towel wig, believes neither of them, and Court Helper {name} finds out why.',
    pages: 15,
    load: (): StoryModule => import('./fables/nonna-ottavia-believes-neither-of-you'),
  },
  {
    id: 'not-my-load-said-wellesley-hitchcombe',
    title: 'Not My Load, Said Wellesley Hitchcombe (Wobble, Wobble!)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Wellesley the mule won’t carry ONE melon for tired Lobelia, because it would tip the little bubble on his saddle. So guess who ends up carrying all twelve, plus a snoring donkey? Shout “Not my load!” with {name} all the way up Crater Road.',
    pages: 18,
    load: (): StoryModule => import('./fables/not-my-load-said-wellesley-hitchcombe'),
  },
  {
    id: 'obadiah-crowbellow-and-the-cat-with-reasons',
    title: 'Obadiah Crowbellow and the Cat With a Hundred Reasons',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Isadora the bald cat has a reason why Obadiah the rooster must get off the bakery chimney. And another. And another. Clap, stomp and freeze along until {name} asks what she really wants.',
    pages: 17,
    load: (): StoryModule => import('./fables/obadiah-crowbellow-and-the-cat-with-reasons'),
  },
  {
    id: 'octavian-twelvepoint-hates-his-knees',
    title: 'Octavian Twelvepoint Hates His Knees (Click Goes the Harness)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Octavian the stag adores his antlers and hates his twiggy legs, and he is so busy admiring himself that he munches a wiggle through his neighbour’s forty perfect stripes. The tidy pony wants to get even so badly that he wears a raccoon’s harness without reading the small print. Only {name} asks about it.',
    pages: 18,
    load: (): StoryModule => import('./fables/octavian-twelvepoint-hates-his-knees'),
  },
  {
    id: 'old-alderic-mossmantle-cannot-wish-for-both',
    title: 'Old Alderic Mossmantle Cannot Wish for Both',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'Old Alderic the moose can never say no, so he promises one daughter rain and the other sun, on the very same night. The clouds bump, a tiny cloud called Puddle drips on his nose, and {name} asks the sleepy question that shows him what to wish for instead.',
    pages: 17,
    load: (): StoryModule => import('./fables/old-alderic-mossmantle-cannot-wish-for-both'),
  },
  {
    id: 'old-angus-heatherpatch-swaps-his-sheep-for-the-sea',
    title: 'Old Angus Heatherpatch Swaps His Sheep for the Sea',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Old Angus the badger is fed up with sheep, sheep, SHEEP, so he swaps all his wool for a boat of sticky dates and sails off across a very calm sea. His weather whiskers droop, {name} shouts a warning, and the sea, as everyone learns, has a temper. Remember that!',
    pages: 14,
    load: (): StoryModule => import('./fables/old-angus-heatherpatch-swaps-his-sheep-for-the-sea'),
  },
  {
    id: 'old-ebb-kelpwhisker-keeps-the-holes',
    title: 'Old Ebb Kelpwhisker Keeps the Holes',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'A grumpy old otter who eats his crackers straight out of his fishing net ends up with a net full of holes, and a tiny glow-fish who is sure {name} should wait till it grows up. Spoiler: the holes are the best part.',
    pages: 17,
    load: (): StoryModule => import('./fables/old-ebb-kelpwhisker-keeps-the-holes'),
  },
  {
    id: 'old-leopoldo-hollowmane-can-only-go-mew',
    title: 'Old Leopoldo Hollowmane Can Only Go Mew',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Old Leopoldo Hollowmane’s once-mighty roar now comes out as a tiny “mew”, so the animals he used to scare line up to tease him. Then {name} asks one gentle question, and a crinkled Sorry List turns the evening into the softest bedtime on the plain.',
    pages: 14,
    load: (): StoryModule => import('./fables/old-leopoldo-hollowmane-can-only-go-mew'),
  },
  {
    id: 'old-murdo-is-not-going-to-the-party',
    title: 'Old Murdo Is Not Going to the Party',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'Three very polite wolves in velvet waistcoats have brought a cake that says FRIENDS, and they would love the sheepdogs to come to their party. Just leave the gate open. Old Murdo says no. Sorrel’s tail says yes. {name} says: why are you carrying three enormous pillowcases?',
    pages: 15,
    load: (): StoryModule => import('./fables/old-murdo-is-not-going-to-the-party'),
  },
  {
    id: 'ollerby-thudfoot-is-waiting-for-the-owl',
    title: 'Ollerby Thudfoot Is Waiting for the Owl (Chk-Chk!)',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Ollerby the elephant asks a lucky wooden owl to grow his garden, and ties a knot in his trunk for every wish. Nothing grows, except the knots, while a cheeky squirrel keeps posting things into the owl’s beak. Chk-chk! Plop!',
    pages: 18,
    load: (): StoryModule => import('./fables/ollerby-thudfoot-is-waiting-for-the-owl'),
  },
  {
    id: 'one-good-egg-is-enough-for-a-day',
    title: 'One Good Egg Is Enough for a Day',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Floursie Dumplewick does her sums: if one egg is nice, then two is twice! So her hen Pernilla gets two scoops of corn, then four, then a whole Corn-o-Chute. {name} is the one who spots what the sums left out. A bouncy rhyme to shout along with.',
    pages: 16,
    load: (): StoryModule => import('./fables/one-good-egg-is-enough-for-a-day'),
  },
  {
    id: 'orlando-honeytongue-thinks-everything-is-magnificent',
    title: 'Orlando Honeytongue Thinks Everything Is Magnificent',
    mood: 'bedtime',
    genre: 'fablesClever',
    blurb:
      'Orlando the fox thinks the moons are magnificent, the slug is magnificent, and grumpy Ursula’s singing is very, very magnificent (her blackberry tart even more so). {name} spots the rumbling tummy and keeps the tart from hitting the ground, before a croaky lullaby at bedtime.',
    pages: 13,
    load: (): StoryModule =>
      import('./fables/orlando-honeytongue-thinks-everything-is-magnificent'),
  },
  {
    id: 'ormsby-ormsby-where-is-your-star',
    title: 'Ormsby, Ormsby, Where Is Your Star?',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Ormsby the grumpy wombat catches a star, names it after a cheese, and loses it to a flattering marten on a giant moth. “On purpose,” he insists, all the way home. {name} has a question about the lid.',
    pages: 17,
    load: (): StoryModule => import('./fables/ormsby-ormsby-where-is-your-star'),
  },
  {
    id: 'orsino-pidgeley-has-no-time-to-look',
    title: 'Orsino Pidgeley Has No Time to Look (BONK!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Orsino the post pigeon is far too thirsty and far too fast to look first, so he flies beak-first into a painted fountain and a lemonade poster, and tells you it was your fault for not shouting louder. {name} helps him find the boring old bowl that was the answer all along.',
    pages: 15,
    load: (): StoryModule => import('./fables/orsino-pidgeley-has-no-time-to-look'),
  },
  {
    id: 'orson-mellowby-knows-the-squeezegap',
    title: 'Orson Mellowby Knows the Squeezegap',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Junebug the calf has a whistle, a cardboard tube and LOTS of advice for Orson the very calm bull. Orson has hens on his head, rain on his nose and a secret about the narrow gap. {name} suggests trying a question.',
    pages: 18,
    load: (): StoryModule => import('./fables/orson-mellowby-knows-the-squeezegap'),
  },
  {
    id: 'ottavio-ottavio-whats-on-your-nose',
    title: 'Ottavio, Ottavio, What’s on Your Nose?',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Ottavio the lion is not scared of mice, thank you. He is CROSS, because a mouse on skates keeps using his nose as a shortcut without knocking. So he pays her a biscuit to stop, and soon there are seven mice and a beetle. Shout the answer with {name} before the page turns!',
    pages: 16,
    load: (): StoryModule => import('./fables/ottavio-ottavio-whats-on-your-nose'),
  },
  {
    id: 'ozwin-growlsworth-has-twelve-cacti-and-no-visitors',
    title: 'Ozwin Growlsworth Has Twelve Cacti and No Visitors',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'A grumpy lion who prefers cacti to company slams the door on a mouse with a very big parcel. One week, one thorn, seven knots and three hundred popcorn-munching neighbours later, {name} finds out what was in the parcel.',
    pages: 16,
    load: (): StoryModule => import('./fables/ozwin-growlsworth-has-twelve-cacti-and-no-visitors'),
  },
  {
    id: 'peebles-snicklebeak-keeps-a-book-of-oopsies',
    title: 'Peebles Snicklebeak Keeps a Book of Oopsies',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Cousin Fennywig and {name} are filming a pretend nature show when they find a real hare doing forty-two stretches and a sparrow who writes down everybody’s oopsies. Then a runaway kite ties up the hare, the sparrow laughs and laughs, and a bunch of balloons has other plans.',
    pages: 16,
    load: (): StoryModule => import('./fables/peebles-snicklebeak-keeps-a-book-of-oopsies'),
  },
  {
    id: 'pelly-nodsworth-agrees-with-everybody',
    title: 'Pelly Nodsworth Agrees With Everybody (Mm-hm!)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Pelly the hamster’s cheeks are so full of seeds that all he can say is “Mm-hm!” So he tells a snowy yak that cold is best, and a sunny gecko that warm is best. Then the yak sees him blow hot AND cold at breakfast, and {name} is carrying all the letters.',
    pages: 12,
    load: (): StoryModule => import('./fables/pelly-nodsworth-agrees-with-everybody'),
  },
  {
    id: 'pennella-fidgetbrush-pops-her-umbrella',
    title: 'Pennella Fidgetbrush Pops Her Umbrella (FWUMP!)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Pennella the jumpy fox has an umbrella that pops open every time she gets a fright, and the new lion in the clock tower gives her LOTS of frights. Then {name} works out where the thunder is really coming from, and it turns out the lion is scared of the umbrella.',
    pages: 12,
    load: (): StoryModule => import('./fables/pennella-fidgetbrush-pops-her-umbrella'),
  },
  {
    id: 'percy-dunwiddle-does-not-want-a-velvet-blanket',
    title: 'Percy Dunwiddle Does Not Want a Velvet Blanket (He Does)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Percy the donkey keeps score in chalk: the royal horse has forty-seven nice things and Percy has one. Then comes the Grand Twilight Parade, in the rain, in heavy armour. A dry, deadpan bedtime story about a grump, a bucket of thistles and {name} holding the towel.',
    pages: 16,
    load: (): StoryModule => import('./fables/percy-dunwiddle-does-not-want-a-velvet-blanket'),
  },
  {
    id: 'petronella-roarington-needs-it-quiet',
    title: 'Petronella Roarington Needs It QUIET',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Petronella the lioness needs it QUIET, so she stomps over to tell everyone. Then a sleepwalking bull flattens her Pillow Palace without noticing, and {name} finds three very awkward clues stuck to her slippers.',
    pages: 15,
    load: (): StoryModule => import('./fables/petronella-roarington-needs-it-quiet'),
  },
  {
    id: 'pettibone-lilyworth-says-it-short',
    title: 'Pettibone Lilyworth Says It Short',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Pettibone Lilyworth, the most important frog in the pond, makes long grand speeches at two pebble-skimming boys. They all come out as “Ribbit.” It takes {name} kneeling in the mud to hear what he means.',
    pages: 18,
    load: (): StoryModule => import('./fables/pettibone-lilyworth-says-it-short'),
  },
  {
    id: 'pettifer-snapwing-waits-for-winter-figs',
    title: 'Pettifer Snapwing Waits for Winter Figs (Any Minute Now!)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Pettifer the jackdaw is SURE the winter figs will ripen any minute now. So he brings a stool. And a flask. And a calendar, a telescope, a hot-water bottle and a trumpet… while {name} spots what has been ripe behind him all along.',
    pages: 13,
    load: (): StoryModule => import('./fables/pettifer-snapwing-waits-for-winter-figs'),
  },
  {
    id: 'peverell-hornbeam-is-very-well-hidden',
    title: 'Peverell Hornbeam Is Very Well Hidden',
    mood: 'bedtime',
    genre: 'fablesEffort',
    blurb:
      'Peverell the stag hides from bath time in the ox stall. He covers his eyes, so nobody can see him. The beagles miss him. The goose misses him. The farmer does not. (Also, there is a robin.)',
    pages: 14,
    load: (): StoryModule => import('./fables/peverell-hornbeam-is-very-well-hidden'),
  },
  {
    id: 'philbert-puddingpaw-has-a-badge-for-everything',
    title: 'Philbert Puddingpaw Has a Badge for Everything',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'A game of Forest Rangers with Grandad leads {name} through the hedge to Philbert Puddingpaw, a bear with homemade badges for being kind to daisies, who keeps stepping right past everyone who actually needs a hand. Over!',
    pages: 16,
    load: (): StoryModule => import('./fables/philbert-puddingpaw-has-a-badge-for-everything'),
  },
  {
    id: 'philippa-plainsong-counts-to-three',
    title: 'Philippa Plainsong Counts to Three (BONG!)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Tilda the swallow never sits down. Philippa the nightingale must count to three before she sings, in perfect quiet. So of course Tilda invites her to the noisiest town on the map. One… two… BONG! Shout along with {name}: Come to town, come to town!',
    pages: 14,
    load: (): StoryModule => import('./fables/philippa-plainsong-counts-to-three'),
  },
  {
    id: 'philomel-speckletop-wants-one-more-berry',
    title: 'Philomel Speckletop Wants One More Berry (STUCK!)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Philomel the song thrush can never stop at one berry, and grumpy Mister Gripe has painted the twigs with something sticky. Clap, stomp, freeze and wiggle your toes as {name} and the Hedgerow Band sing her free.',
    pages: 17,
    load: (): StoryModule => import('./fables/philomel-speckletop-wants-one-more-berry'),
  },
  {
    id: 'pim-dabble-packs-nothing-at-all',
    title: 'Pim Dabble Packs Nothing At All',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'A walrus packs a grandfather clock. A flamingo packs forty hats. Pim the wombat packs nothing, because Pim loses everything. Then the ferry sinks (slowly), and {name} finds out whose luggage was the best.',
    pages: 15,
    load: (): StoryModule => import('./fables/pim-dabble-packs-nothing-at-all'),
  },
  {
    id: 'pimbly-will-not-put-down-the-cornflake',
    title: 'Pimbly Will Not Put Down the Cornflake',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Yusra the babysitter and {name} are playing Tiny Rangers when a very proud ant sails into the birdbath on a cornflake. A nosy dove helps her out, and soon the ant gets her chance to tickle a grumpy neighbour into sharing his cherries.',
    pages: 13,
    load: (): StoryModule => import('./fables/pimbly-will-not-put-down-the-cornflake'),
  },
  {
    id: 'pinch-the-eagle-is-only-borrowing',
    title: 'Pinch the Eagle Is Only Borrowing',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Pinch the eagle would like you to know she is an excellent neighbour. The teapot, the traffic cone and the fox family’s blanket in her nest are only borrowed. {name} saw the promise she made, and sees the branch starting to bend.',
    pages: 17,
    load: (): StoryModule => import('./fables/pinch-the-eagle-is-only-borrowing'),
  },
  {
    id: 'pinky-promise-pomfret-ringtail',
    title: 'Pinky Promise, Pomfret Ringtail! (Paws Together)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Pomfret the raccoon has a ribbon on his tail for every pinky promise he has ever made, so why is he up a tree when a grumbly bear in a dressing gown comes sniffing? Luckily {name} knows hedgehogs curl, and a very small ant has been waiting to pay somebody back.',
    pages: 17,
    load: (): StoryModule => import('./fables/pinky-promise-pomfret-ringtail'),
  },
  {
    id: 'pipistrella-quickflit-says-me-too',
    title: 'Pipistrella Quickflit Says Me Too',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Pipistrella the bat says “Me too!” to the Feather Patrol and “Me too!” to the Fur Force, and fibs her way past two grumpy weasel guards. Then a puffin chick is lost in a dark cave, and {name} asks the question that turns two squabbling squads into one.',
    pages: 16,
    load: (): StoryModule => import('./fables/pipistrella-quickflit-says-me-too'),
  },
  {
    id: 'pippin-quickstamp-labels-it-kitten',
    title: 'Pippin Quickstamp Labels It KITTEN (Delvetta Says Hmm)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'A speedy rabbit labels everything by how it looks. A star-nosed mole who can’t see feels first, and is always right. So when a fluffy “KITTEN” turns up in a basket, she has one rule: not near the hens. Then the bunny ears go on, a ball rolls by, and {name} works out what the pup really is.',
    pages: 14,
    load: (): StoryModule => import('./fables/pippin-quickstamp-labels-it-kitten'),
  },
  {
    id: 'pipsalina-fernsby-is-sorry-about-everything',
    title: 'Pipsalina Fernsby Is Sorry About Everything',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Pipsalina the partridge says sorry to everyone, even furniture, so when two cranky roosters bonk her off the perch she is sure it’s all her fault. A very slow pig who tastes mud like soup, a squealing bathtime and {name} help her see that grumpy is not always about you.',
    pages: 14,
    load: (): StoryModule => import('./fables/pipsalina-fernsby-is-sorry-about-everything'),
  },
  {
    id: 'pipwick-pennyroyal-sings-for-a-grump',
    title: 'Pipwick Pennyroyal Sings for a Grump (Peep-Peep-Peep!)',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'A sleepless bear nets a show-off partridge to sing him lullabies forever, so the partridge offers to swap in all his friends instead. Big mistake. {name} brings a lantern and one good question, and everyone shouts the chorus: a friend is a friend you keep!',
    pages: 14,
    load: (): StoryModule => import('./fables/pipwick-pennyroyal-sings-for-a-grump'),
  },
  {
    id: 'please-do-not-blow-on-horace',
    title: 'Please Do Not Blow on Horace Fiddlestone-Plum',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Horace Fiddlestone-Plum, a very dignified fox, is absolutely NOT stuck upside down in a bramble with jam-gnats on his nose. He has one request: do not blow on him. (You will blow on him.) {name} finds the polite way out.',
    pages: 18,
    load: (): StoryModule => import('./fables/please-do-not-blow-on-horace'),
  },
  {
    id: 'pockett-grinwhistle-goes-up-dumbleby-goes-flat',
    title: 'Pockett Grinwhistle Goes Up, Dumbleby Goes Flat',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'HONK! SPLAT! Boing! Pockett the quokka pranks patient Dumbleby the tapir all the way to the fair, jam earring included. Then a bear snuffles out of the ferns, Pockett zooms up a tree, and {name} stays right beside Dumbleby to find out what the bear whispers.',
    pages: 17,
    load: (): StoryModule => import('./fables/pockett-grinwhistle-goes-up-dumbleby-goes-flat'),
  },
  {
    id: 'pretzel-snaffleton-must-never-have-a-bell',
    title: 'Pretzel Snaffleton Must Never Have a Bell',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Rule one: Pretzel the dachshund loves socks. Rule two: he is very sneaky. Rule three: NEVER give him a bell, because he will think it is a medal. {name} is the one who notices what the jingle really means. (Jingle-jingle! Check your socks!)',
    pages: 15,
    load: (): StoryModule => import('./fables/pretzel-snaffleton-must-never-have-a-bell'),
  },
  {
    id: 'primula-hopscotch-has-a-hundred-best-friends',
    title: 'Primula Hopscotch Has a Hundred Best Friends (Thump-Thump)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Primula Hopscotch has handed out a hundred daisy badges, so when four huge, slobbery puppies come galumphing, help should be easy. The horse has her braids, the bull has his nap, the goat has her knees… Sing the thump-thump song with {name}, and meet the grumpy neighbour who never got a badge.',
    pages: 14,
    load: (): StoryModule => import('./fables/primula-hopscotch-has-a-hundred-best-friends'),
  },
  {
    id: 'prince-pemrose-is-perfectly-safe',
    title: 'Prince Pemrose Is Perfectly Safe (Ding-Dong, Cushions)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Queen Florentina dreams of a lion, so she pads her son’s tower with cushions. Lots of cushions. Delivered every day by someone nobody ever looks at. Then Prince Pemrose kicks the one thing without a cushion, and {name} asks who has been ringing the doorbell.',
    pages: 17,
    load: (): StoryModule => import('./fables/prince-pemrose-is-perfectly-safe'),
  },
  {
    id: 'professor-loftwhistle-is-looking-up',
    title: 'Professor Loftwhistle Is Looking Up (Plop)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Professor Loftwhistle the giraffe studies the stars, even in the daytime, and down is simply not interesting. Dimpsey the mole has dug twelve holes. You can probably see where this is going. The professor cannot. {name} can.',
    pages: 13,
    load: (): StoryModule => import('./fables/professor-loftwhistle-is-looking-up'),
  },
  {
    id: 'professor-wadeworth-draws-an-arrow',
    title: 'Professor Wadeworth Draws an Arrow (Help First, Please!)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Minnow the water vole can never stop at one more splash, and Professor Wadeworth the heron can never stop at one more lesson. When Minnow drifts out on a spinning log, the Professor reaches for her chalk instead of a helping wing, until {name} spots a better use for that blackboard.',
    pages: 13,
    load: (): StoryModule => import('./fables/professor-wadeworth-draws-an-arrow'),
  },
  {
    id: 'professor-woolgather-writes-a-very-cross-letter',
    title: 'Professor Woolgather Writes a Very Cross Letter',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'One goat nibbles the lanterns, so the whole parade is cancelled, and Professor Woolgather the llama writes a longer complaint every day of the week. Then one ant nips his toe, and his tail flattens all hundred of them. {name} spots something funny about the ants’ reply.',
    pages: 13,
    load: (): StoryModule => import('./fables/professor-woolgather-writes-a-very-cross-letter'),
  },
  {
    id: 'ptolemy-snuffwick-serves-soup-on-a-plate',
    title: 'Ptolemy Snuffwick Serves Soup on a Plate',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Ptolemy the fennec fox serves soup on a flat plate (he juggled all his bowls). Hester the crane serves stew in a tall jar (on purpose). Two hungry friends, one very stuck pair of ears, and {name} with the idea that saves supper.',
    pages: 15,
    load: (): StoryModule => import('./fables/ptolemy-snuffwick-serves-soup-on-a-plate'),
  },
  {
    id: 'pumbleton-wagglesby-will-build-it-when-its-cold',
    title: 'Pumbleton Wagglesby Will Build It When It’s Cold (Brrr!)',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'In the snow, Pumbleton the very long dog curls up small and plans a house with a snore room and a plum roof. In the sun, he stretches out and says “Pish-posh-wosh!” Meanwhile his kingfisher neighbour is VERY sure her rock house is safe. Shout along with {name}: Brrr-wibbleflap!',
    pages: 16,
    load: (): StoryModule => import('./fables/pumbleton-wagglesby-will-build-it-when-its-cold'),
  },
  {
    id: 'queen-ozzaline-has-fifteen-forks-in-her-hair',
    title: 'Queen Ozzaline Has Fifteen Forks in Her Hair',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Every day the gecko says nicer things, and every day the Queen pins more forks in her hair. Every day the mole says true things, and gets a pinecone to sleep on. By Friday the moon is stuck, and {name} has fifteen forks to count.',
    pages: 14,
    load: (): StoryModule => import('./fables/queen-ozzaline-has-fifteen-forks-in-her-hair'),
  },
  {
    id: 'quentin-tallyworth-counts-every-penny',
    title: 'Quentin Tallyworth Counts Every Single Penny',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Quentin the fox sniffs out the melons, Marlowe the lion lifts them, and every day Marlowe gets more pennies. Quentin has counted. Quentin has a plan. Quentin is about to be stuck to a net, and {name} has to fetch the sneeziest lion in the patch.',
    pages: 16,
    load: (): StoryModule => import('./fables/quentin-tallyworth-counts-every-penny'),
  },
  {
    id: 'quiet-ox-quiet-ox-what-will-you-do',
    title: 'Quiet Ox, Quiet Ox, What Will You Do? (Mm.)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Under two blazing suns, the wasps promise everything, the partridges promise even more, and Old Tolliver the ox just says “Mm.” Guess who gets the last bucket of water? {name} does the looking.',
    pages: 17,
    load: (): StoryModule => import('./fables/quiet-ox-quiet-ox-what-will-you-do'),
  },
  {
    id: 'quimby-scruffle-and-the-pillow-patrol',
    title: 'Quimby Scruffle and the Pillow Patrol',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'The Pillow Patrol rescues a starving star-gazing wolf with toast, cushions and bubble baths. But {name} spots the funny ring in the Commander’s fur, and the rescue mission turns right around.',
    pages: 14,
    load: (): StoryModule => import('./fables/quimby-scruffle-and-the-pillow-patrol'),
  },
  {
    id: 'quince-quickbrush-is-not-hiding',
    title: 'Quince Quickbrush Is Not Hiding (She Is a Cactus)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Quince the lemonade fox is not scared of the new ticket lion. She is just inside a barrel. And then a cactus. And then behind one lemon. Until {name} notices that the lion’s growl has words in it.',
    pages: 17,
    load: (): StoryModule => import('./fables/quince-quickbrush-is-not-hiding'),
  },
  {
    id: 'rafferty-flapsworth-can-carry-anything',
    title: 'Rafferty Flapsworth Can Carry Anything (Probably)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Imelda the eagle needs a helper to carry the picnic up the cliff, and Rafferty the kite can carry the cake, the kettle, the cushions, the telescope, the tuba, a hippo in a hammock AND the moon. The trouble is, every boast makes him float a little higher. {name} asks the one question that brings him down.',
    pages: 16,
    load: (): StoryModule => import('./fables/rafferty-flapsworth-can-carry-anything'),
  },
  {
    id: 'ravella-velvetstep-remembers-who-threw-what',
    title: 'Ravella Velvetstep Remembers Who Threw What',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Ravella the panther twirls with her eyes shut, straight into a muddy ditch. Down the lane, who comes by, and will they drop a bun or a soggy cabbage? {name} guesses each time, and comes up with the rope.',
    pages: 17,
    load: (): StoryModule => import('./fables/ravella-velvetstep-remembers-who-threw-what'),
  },
  {
    id: 'ravelston-talonby-wants-the-bigger-one',
    title: 'Ravelston Talonby Wants the Bigger One (Twitch, Twitch!)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Ravelston the hawk catches tiny Trilla in a game of Catch and Keep, but his tail twitches whenever something bigger strolls by. Luckily {name} knows a song for that.',
    pages: 17,
    load: (): StoryModule => import('./fables/ravelston-talonby-wants-the-bigger-one'),
  },
  {
    id: 'rennick-tattersnoot-is-going-to-tell',
    title: 'Rennick Tattersnoot Is Going to TELL (Ding-a-Ling!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'King Cassius has a stinker of a cold, and Rennick the wolf has a little brass bell for telling on everybody. Ding-a-ling! The fox is late! Then the cure turns out to be the fluffiest fur in the land… Help {name} shout “Ding-a-ling-a-ling! I’m going to TELL!”',
    pages: 14,
    load: (): StoryModule => import('./fables/rennick-tattersnoot-is-going-to-tell'),
  },
  {
    id: 'rexley-plumetop-is-the-best-rooster',
    title: 'Rexley Plumetop Is the Best Rooster in the World (Shh)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Two roosters, one Top Perch. Rexley wins the standing-on-one-leg contest and shouts about it from the barn roof, which is exactly when an eagle who collects the Best of Everything flies past. A bedtime squabble with a very clinky ending.',
    pages: 12,
    load: (): StoryModule => import('./fables/rexley-plumetop-is-the-best-rooster'),
  },
  {
    id: 'rhodric-mudslam-is-not-ticklish',
    title: 'Rhodric Mudslam Is NOT Ticklish (Shout for the Referee!)',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Rhodric Mudslam, Grand Champion rhino, is definitely not ticklish, and he needs {name} to help him shout for the Referee. Again. About a flea. The yak who lives up four hundred steps would like a word.',
    pages: 17,
    load: (): StoryModule => import('./fables/rhodric-mudslam-is-not-ticklish'),
  },
  {
    id: 'ribbleton-snerkworth-ties-a-friendship-knot',
    title: 'Ribbleton Snerkworth Ties a Friendship Knot (SNERK!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Ribbleton the frog snerks before every trick, and today he has tied a “friendship knot” from his toe to a mouse’s tail. Then a squinty hawk who collects string swoops by. Shout along with {name}: Tug-a-tug-a-tangle-O!',
    pages: 12,
    load: (): StoryModule => import('./fables/ribbleton-snerkworth-ties-a-friendship-knot'),
  },
  {
    id: 'rocco-fibbleton-leapt-twelve-barrels',
    title: 'Rocco Fibbleton Leapt Twelve Barrels (Curly-Curl!)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Rocco the monkey has leapt twelve barrels, captained seven ships and has tea with Shinglesnap Point every Tuesday. Funny how his tail curls up every time he says so. A bouncy bedtime rhyme for {name} to shout along with: “Curly-curl, curly-curl!”',
    pages: 16,
    load: (): StoryModule => import('./fables/rocco-fibbleton-leapt-twelve-barrels'),
  },
  {
    id: 'rollo-snitchpocket-whats-in-your-pocket',
    title: 'Rollo Snitchpocket, What’s in Your Pocket?',
    mood: 'bedtime',
    genre: 'fablesClever',
    blurb:
      'Rollo Snitchpocket rattles down Lanternwell Lane in a coat with forty-five pockets, all full of things that were never lost. Then {name} spots something round and golden at the bottom of the wishing well…',
    pages: 13,
    load: (): StoryModule => import('./fables/rollo-snitchpocket-whats-in-your-pocket'),
  },
  {
    id: 'rookby-says-beaks-honour',
    title: 'Rookby Says Beak’s Honour',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Imogen the babysitter and {name} are playing Lighthouse Keepers at bedtime when they spot a real crow tangled in the fairy lights. He promises them a lullaby every night forever. Beak’s honour! But the glow-worm down on the lane has heard “beak’s honour” before.',
    pages: 18,
    load: (): StoryModule => import('./fables/rookby-says-beaks-honour'),
  },
  {
    id: 'rosalie-wishes-out-loud',
    title: 'Rosalie Wishes Out Loud',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Rosalie the babysitter wishes out loud about everything, until a heron from the Wish Post skates up to the door. Soon baby Fergal has a beard and the washing line is following her round the garden.',
    pages: 12,
    load: (): StoryModule => import('./fables/rosalie-wishes-out-loud'),
  },
  {
    id: 'rudy-tumblefrock-swaps-his-coat-for-summer',
    title: 'Rudy Tumblefrock Swaps His Coat for Summer!!!',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Rudy the pig spends every coin he gets, and when one very early swallow lands on his roof, he swaps his forty-pocket coat for flip-flops. Told in letters, receipts and one very firm weather sign, with a sensible P.S. from {name}.',
    pages: 17,
    load: (): StoryModule => import('./fables/rudy-tumblefrock-swaps-his-coat-for-summer'),
  },
  {
    id: 'rudyard-dunemane-sleeps-with-one-eye-open',
    title: 'Rudyard Dunemane Sleeps With One Eye Open (Who Will Stay?)',
    mood: 'bedtime',
    genre: 'fablesClever',
    blurb:
      'A tired, tangled lion needs someone to keep watch so he can sleep. A fierce-looking eagle offers. So does a sweet, fluffy moth who says “darling” a lot. {name} has an idea: try them both first. Then shout along: who will stay till morning light?',
    pages: 16,
    load: (): StoryModule => import('./fables/rudyard-dunemane-sleeps-with-one-eye-open'),
  },
  {
    id: 'rufina-crustwick-is-scrubbing-very-hard',
    title: 'Rufina Crustwick Is Scrubbing Very Hard',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Rufina the raven is the tidiest bird on Poppyseed Row, and she has decided to scrub herself white. Grenville the swan would very much like to be muddy. Bubbles pop, tummies rumble, and {name} spots what was hiding in the black all along.',
    pages: 12,
    load: (): StoryModule => import('./fables/rufina-crustwick-is-scrubbing-very-hard'),
  },
  {
    id: 'rufino-fandangle-knocks-on-the-golden-head',
    title: 'Rufino Fandangle Knocks on the Golden Head (BONG!)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Rufino the fox thinks anything shiny must be clever, so he asks a golden mask to run the show. It never answers, the curtain lands on his head, and only {name} notices the plain little toad whispering every right answer. Shout along: “Who’s thinking inside?”',
    pages: 15,
    load: (): StoryModule => import('./fables/rufino-fandangle-knocks-on-the-golden-head'),
  },
  {
    id: 'rupert-plumtuft-is-extremely-royal',
    title: 'Rupert Plumtuft Is Extremely Royal (Boing)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Rupert the monkey is extremely royal, he says, and his paper crown says BOING. Odessa the fox says “Mm” and eats a pickle. Then Rupert tells a garden of old statues all about his servants, and one of the statues opens an eye.',
    pages: 17,
    load: (): StoryModule => import('./fables/rupert-plumtuft-is-extremely-royal'),
  },
  {
    id: 'rutherford-tanglehorn-is-eating-his-hiding-place',
    title: 'Rutherford Tanglehorn Is Eating His Hiding Place',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Rutherford the stag finds the perfect hiding place: inside kind Auntie Curlicue the grapevine. There is just one problem. He munches when he is nervous. Clap along, freeze, and help {name} shout, “Stop eating your hideout!”',
    pages: 13,
    load: (): StoryModule => import('./fables/rutherford-tanglehorn-is-eating-his-hiding-place'),
  },
  {
    id: 'scrimshaw-pinchbeak-only-bothers-the-soft-ones',
    title: 'Scrimshaw Pinchbeak Only Bothers the Soft Ones (Not Dogs, Never Dogs)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Crow, crow, who will you bother? Scrimshaw Pinchbeak pinches fluff from the gentle sheep, the slow tortoise and the tiny ducklings, but bows and scrapes to the big dog, until a spinning weathervane and a very soft landing show {name} who is really brave.',
    pages: 17,
    load: (): StoryModule => import('./fables/scrimshaw-pinchbeak-only-bothers-the-soft-ones'),
  },
  {
    id: 'scuttles-and-rootle-ruin-the-parade',
    title: 'Scuttles and Rootle Ruin the Straight-Line Parade (Clack! POP!)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'A little crab who can’t walk straight and a little mole who says he can see EVERYTHING team up for the Straight-Line Parade. BONK, PLOP, SPLAT. Then Mama Crab is asked to show how it’s done, and the beach learns two true things at once.',
    pages: 16,
    load: (): StoryModule => import('./fables/scuttles-and-rootle-ruin-the-parade'),
  },
  {
    id: 'seven-plum-pies-and-a-rooster-who-would-not-hush',
    title: 'Seven Plum Pies and a Rooster Who Would Not Hush',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Every night of Pie Week, two possums creep toward seven plum pies, and every night a little rooster practising his whisper crow goes off like an alarm clock. So on Thursday they pop him under a laundry basket. Count the nights with {name} to the big reveal on the seventh pie.',
    pages: 18,
    load: (): StoryModule => import('./fables/seven-plum-pies-and-a-rooster-who-would-not-hush'),
  },
  {
    id: 'sheridan-slickscale-will-not-move',
    title: 'Sheridan Slickscale Will NOT Move (Zzzt! Ticket!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'This is the snail, behind the snake, who will NOT move because his polish is drying, and here comes a goose, five ducklings and a plum cart… while a brand-new wasp warden writes ticket after ticket. Can {name} stop Sheridan from dunking his own shine just to get even?',
    pages: 17,
    load: (): StoryModule => import('./fables/sheridan-slickscale-will-not-move'),
  },
  {
    id: 'sir-algernon-smoothington-bows-too-low',
    title: 'Sir Algernon Smoothington Bows Too Low',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Sir Algernon is the politest knight at the Turnip Fair, but every bow sends his enormous orange wig somewhere new. When a bridge, a goat and a very low bow end in a splash, {name} helps him remember the real last line of Granny’s song.',
    pages: 12,
    load: (): StoryModule => import('./fables/sir-algernon-smoothington-bows-too-low'),
  },
  {
    id: 'sir-ambrose-fogbottom-is-nearly-ready',
    title: 'Sir Ambrose Fogbottom Is Nearly Ready',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Monday: Sir Ambrose the walrus can’t find his glasses. Tuesday: he packs a piano. Wednesday: the map is upside down. And every single day, he asks his sausage dog why HE isn’t ready. {name} counts the days, and asks who really was.',
    pages: 17,
    load: (): StoryModule => import('./fables/sir-ambrose-fogbottom-is-nearly-ready'),
  },
  {
    id: 'sir-cinderwick-must-never-be-bored',
    title: 'Sir Cinderwick Must Never Be Bored',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Rule one: dragons love new things. Rule two: a dragon must never be bored. So when it rains all week, Sir Cinderwick swaps his rug, his kettle and, oops, his oldest friend. His two little salamanders start packing, and only {name} notices.',
    pages: 17,
    load: (): StoryModule => import('./fables/sir-cinderwick-must-never-be-bored'),
  },
  {
    id: 'sir-gnarlwood-thickbark-must-never-have-a-tantrum',
    title: 'Sir Gnarlwood Thickbark Must Never Have a Tantrum',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Rule one: oaks love standing still. Rule two: oaks love their acorns (all of them called Squawksby). Rule three: an oak must NEVER have a tantrum. So when two beavers ask grumpy Sir Gnarlwood for one bare branch, guess what happens, and guess whose twigs {name} picks up.',
    pages: 13,
    load: (): StoryModule => import('./fables/sir-gnarlwood-thickbark-must-never-have-a-tantrum'),
  },
  {
    id: 'sir-gulpwell-wants-a-king',
    title: 'Sir Gulpwell Wants a King (and Gets a Log)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Clap, clap! Stomp, stomp! The frogs want a KING! They get a log (boring), a rumbling mountain (exciting!) that turns out to be one snoring mouse, and then a stork with a whistle who makes everyone stand on one leg. Sing, stomp and freeze along with {name} until the frogs remember what they had all along.',
    pages: 16,
    load: (): StoryModule => import('./fables/sir-gulpwell-wants-a-king'),
  },
  {
    id: 'sir-rodney-rattlebadge-only-wants-footprints',
    title: 'Sir Rodney Rattlebadge Only Wants the Footprints',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Sir Rodney the meerkat has twenty-three bravery badges (he made them all himself) and wants to find a lion. Well. Its footprints. Kids shout “Footprint, footprint, who made you?” on every page, while {name} spots who has been tiptoeing behind them all along.',
    pages: 12,
    load: (): StoryModule => import('./fables/sir-rodney-rattlebadge-only-wants-footprints'),
  },
  {
    id: 'sir-zebulon-whinemore-is-very-heavy-actually',
    title: 'Sir Zebulon Whinemore Is Very Heavy, Actually',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Sir Zebulon Whinemore is a gnat of great importance, and he is quite sure the huge bull he’s sitting on can barely carry him. The bull has not noticed him at all.',
    pages: 12,
    load: (): StoryModule => import('./fables/sir-zebulon-whinemore-is-very-heavy-actually'),
  },
  {
    id: 'skerry-and-spud-have-a-wobbly-feeling',
    title: 'Skerry and Spud Have a Wobbly Feeling (Sniff, One, Two, Three)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Farmer Gordy never waits, so he ate the winter larder in a week. Now he’s snowed in and swapping the hens for pie, the goats for cake and the oxen for trifle. His dogs have a wobbly feeling about who’s next, and {name} reminds them of the last line of their song.',
    pages: 13,
    load: (): StoryModule => import('./fables/skerry-and-spud-have-a-wobbly-feeling'),
  },
  {
    id: 'skiffy-scampwhistle-copies-everybody',
    title: 'Skiffy Scampwhistle Copies Everybody (Except the SPLOOSH)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Skiffy the fox kit copies everybody: every shake, every count, every roar. But when a very grumpy lion flips Mulberta the donkey into the duck pond over a pile of plums, Skiffy decides some things are better not copied. BONK, FWING, SPLOOSH, with {name} in the middle of it.',
    pages: 13,
    load: (): StoryModule => import('./fables/skiffy-scampwhistle-copies-everybody'),
  },
  {
    id: 'snagglewick-is-the-boss-of-the-orchard',
    title: 'Snagglewick Is the Boss of the Orchard (Nobody Asked)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'A pomegranate tree and an apple tree squabble over who is prettiest, until a tiny bramble pops out of the hedge and declares himself the boss. SNAG! Now everybody, {name} included, is in a jam.',
    pages: 16,
    load: (): StoryModule => import('./fables/snagglewick-is-the-boss-of-the-orchard'),
  },
  {
    id: 'sneddon-slyfoot-is-definitely-a-dumpling',
    title: 'Sneddon Slyfoot Is Definitely a Dumpling (A-FLUMPH-CHOO!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Creaky old Sneddon the weasel rolls in flour and pretends to be a dumpling to catch the bakery mice. Little Titch thinks the noisy rooster is the scary one, until old Whiskerdew, with a knot in her tail for every lesson, says: look twice.',
    pages: 15,
    load: (): StoryModule => import('./fables/sneddon-slyfoot-is-definitely-a-dumpling'),
  },
  {
    id: 'squall-gobbleswick-tests-it-first',
    title: 'Squall Gobbleswick Tests It First (GULP!)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Squall the gull is Taster-in-Chief at the pier fair, so he tests a chip, an onion, a doughnut, a corn cob, a jelly lighthouse… and then the Great Fish Loaf meant for everyone. GULP. Now {name} has a very stuck gull and a very cross kite to deal with.',
    pages: 18,
    load: (): StoryModule => import('./fables/squall-gobbleswick-tests-it-first'),
  },
  {
    id: 'squeep-and-bodgett-mopmane-make-a-deal',
    title: 'Squeep and Bodgett Mopmane Make a Deal (SPLOOSH!)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'A cheeky dolphin and a patient lion promise to help each other, then a winking wolf gets a fishbone stuck, steals the honey buns and floats out to sea. Squee! Splosh! Hmmmf! A splashy beach day with {name}.',
    pages: 18,
    load: (): StoryModule => import('./fables/squeep-and-bodgett-mopmane-make-a-deal'),
  },
  {
    id: 'sterling-scrubbington-does-not-push',
    title: 'Sterling Scrubbington Does Not Push',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'A cart of cream buns is stuck in the mud, and Sterling Scrubbington will do anything to get it out, except push. Help is on its way. Very, very slowly.',
    pages: 15,
    load: (): StoryModule => import('./fables/sterling-scrubbington-does-not-push'),
  },
  {
    id: 'sundance-mellowmane-lets-it-slide',
    title: 'Sundance Mellowmane Lets It Slide (Until the Buckles)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Sundance is the coolest horse in the valley. A boar’s mud bath in his pool? No big deal. A second one? No big… deal? But one splat on his braid and he asks the farmer for help, and the farmer has a LOT of buckles. {name} helps undo the whole muddle.',
    pages: 14,
    load: (): StoryModule => import('./fables/sundance-mellowmane-lets-it-slide'),
  },
  {
    id: 'team-steady-pail-and-the-hundred-chickens',
    title: 'Team Steady Pail and the Hundred Imaginary Chickens',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Captain Delphine the goat is carrying the milk to the fair, and planning a hundred chickens, a pony and a hot-air balloon with her name on it. {name} is the Lookout, and spots the sloshing first. Nobody spots what hatches at the end.',
    pages: 13,
    load: (): StoryModule => import('./fables/team-steady-pail-and-the-hundred-chickens'),
  },
  {
    id: 'thaddeus-knobb-wants-no-visitors',
    title: 'Thaddeus Knobb Wants No Visitors',
    mood: 'bedtime',
    genre: 'fablesCareful',
    blurb:
      'A grumpy oak wants to be left alone, so he grows a perfect sitting branch, lovely shade and a hole exactly the size of an owl. Then he complains to a very slow snail. {name} asks the one question he would rather not answer.',
    pages: 13,
    load: (): StoryModule => import('./fables/thaddeus-knobb-wants-no-visitors'),
  },
  {
    id: 'thaxter-dusklewing-is-on-the-winning-team',
    title: 'Thaxter Dusklewing Is on the Winning Team (Whichever One That Is)',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'Thaxter the fruit bat has a jumper with feathers on one side and fur on the other, so he can join whichever team is winning. Then he reads the scoreboard upside down, and {name} asks the one question he can’t answer.',
    pages: 16,
    load: (): StoryModule => import('./fables/thaxter-dusklewing-is-on-the-winning-team'),
  },
  {
    id: 'the-case-of-the-appleless-apple-tree',
    title: 'The Case of the Appleless Apple Tree',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Farmer Crumbleboot, a sneezy rhino, wants to dig up the apple tree that never grows apples. Detective {name} has three clues (a hum, a drip and some petals), one wrong guess, and one real bee fact that changes everything.',
    pages: 12,
    load: (): StoryModule => import('./fables/the-case-of-the-appleless-apple-tree'),
  },
  {
    id: 'the-case-of-the-bonked-walnut-tree',
    title: 'The Case of the Bonked Walnut Tree',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Every morning at five to nine, somebody BONKS Mrs. Grumbleknot, the crankiest walnut tree on the Little Moon. Detective {name} checks green nuts, a tail-shaped scuff and a lot of very brown paws, and the answer is much bigger than one culprit.',
    pages: 17,
    load: (): StoryModule => import('./fables/the-case-of-the-bonked-walnut-tree'),
  },
  {
    id: 'the-case-of-the-camel-in-the-bucket',
    title: 'The Case of the Camel in the Bucket',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Why is Zenobia the camel wearing a bucket on her head and bonking into palm trees? Inspector Gilly Sandhop jumps to a very wrong conclusion. Luckily {name} knows a lot about camels.',
    pages: 14,
    load: (): StoryModule => import('./fables/the-case-of-the-camel-in-the-bucket'),
  },
  {
    id: 'the-case-of-the-fainting-donkey',
    title: 'The Case of the Fainting Donkey',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Every Saturday, Hettie’s salt goes in a sack and comes out half missing. Detective {name} and a crab who can only walk sideways crack the case of a pearl-wearing donkey who faints into brooks. Then come the sponges, a goose, a beaver, two very shocked hedgehogs and one enormous SPLOOSH.',
    pages: 17,
    load: (): StoryModule => import('./fables/the-case-of-the-fainting-donkey'),
  },
  {
    id: 'the-case-of-the-galloping-plodding-growling-grandpa',
    title: 'The Case of the Galloping, Plodding, Growling Grandpa',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Grandpa Crumpacket next door growls at the doorbell, turns round three times before he sits, and lights up for toast. Detective {name} follows the clues back to one snowy night, a very full cottage and three thank-you gifts.',
    pages: 12,
    load: (): StoryModule => import('./fables/the-case-of-the-galloping-plodding-growling-grandpa'),
  },
  {
    id: 'the-case-of-the-glowing-tummies',
    title: 'The Case of the Glowing Tummies (Clack-Clack!)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Somebody is eating Farmer Mudgeworth’s moonbean seeds in perfectly straight lines, and the very ironed capybara is sure it’s the clacking stork on his barn roof. Detective {name} follows twirly footprints to three dancing cranes, a stork who just wanted to join the gang, and some tummies that glow in the dark.',
    pages: 13,
    load: (): StoryModule => import('./fables/the-case-of-the-glowing-tummies'),
  },
  {
    id: 'the-case-of-the-growling-hay',
    title: 'The Case of the Growling Hay (and the Squirrel in a Jar)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'The cows are hungry, the hay is growling, and a jar is rolling around the barn by itself. Junior Detective {name} and a sneezy pig inspector crack the case with real animal facts.',
    pages: 18,
    load: (): StoryModule => import('./fables/the-case-of-the-growling-hay'),
  },
  {
    id: 'the-case-of-the-morning-holes',
    title: 'The Case of the Morning Holes',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Every morning a new hole appears on bare, baking Bald Hill, with a tag that says “Hello, Snufflebert.” Detective {name} and a very jumpy armadillo follow the knitted glove prints to a ninety-nine-year-old pangolin with a basket of acorns, two scooter-mad jackrabbits get a surprise about their favourite tree, and nobody ever finds out who Sir Crumbs is.',
    pages: 18,
    load: (): StoryModule => import('./fables/the-case-of-the-morning-holes'),
  },
  {
    id: 'the-case-of-the-six-hundred-sticky-rooms',
    title: 'The Case of the Six Hundred Sticky Rooms',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'The bees built the honeycomb. The drones say THEY did (they were lying right next to it). It takes a stack of very cross letters, a grumpy wasp judge with a crossword, a suspicious waffle and {name} with a magnifying glass to sort it out.',
    pages: 16,
    load: (): StoryModule => import('./fables/the-case-of-the-six-hundred-sticky-rooms'),
  },
  {
    id: 'the-case-of-the-thistle-munching-lion',
    title: 'The Case of the Thistle-Munching Lion',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'A lion is loose in Puddlemere Marsh, and it eats thistles. Detective {name} and a star-nosed mole who keeps her case notes in her granny’s recipe book follow the clues past a frog who is puffing himself up to lion size, a burp for the history books, and one very loud HEE-HAW.',
    pages: 18,
    load: (): StoryModule => import('./fables/the-case-of-the-thistle-munching-lion'),
  },
  {
    id: 'the-case-of-the-toot-before-the-splash',
    title: 'The Case of the Toot Before the Splash',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Who started the Great Splash at the Sandcastle Fair? A sideways hermit-crab Inspector suspects the foghorn. Junior Detective {name} follows a feather, some webbed footprints and a very brassy TOOT to the top of the lighthouse, where someone is much braver than he is on the ground.',
    pages: 17,
    load: (): StoryModule => import('./fables/the-case-of-the-toot-before-the-splash'),
  },
  {
    id: 'the-case-of-the-wolf-with-fifteen-rules',
    title: 'The Case of the Wolf With Fifteen Rules',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'A wolf with a rule book says a tiny lamb muddied his water. Then that she was rude last year. Then that it was her brother. Detectives {name} and a floating otter follow the clues (and the mud) to what he really wants. Case closed!',
    pages: 14,
    load: (): StoryModule => import('./fables/the-case-of-the-wolf-with-fifteen-rules'),
  },
  {
    id: 'the-loveliest-baby-in-the-mango-wood',
    title: 'The Loveliest Baby in the Mango Wood',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'The Moon Polisher has a silver ribbon for the loveliest baby in the wood, and every parent is scrubbing. Then in comes Tamarind the monkey, late as always, with jug-eared, hiccuping baby Bim. {name} asks the question that hushes the whole clearing.',
    pages: 18,
    load: (): StoryModule => import('./fables/the-loveliest-baby-in-the-mango-wood'),
  },
  {
    id: 'the-nibblecombes-need-taller-hats',
    title: 'The Nibblecombes Need Taller Hats',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'The Nibblecombe mice have lost Acorn Dash to the bendy weasels next door ten times, so Tibby decides they need captains with very tall hats. Papa referees from a deckchair (he’s awake). {name} spots why the captains can’t get home.',
    pages: 14,
    load: (): StoryModule => import('./fables/the-nibblecombes-need-taller-hats'),
  },
  {
    id: 'the-pebbletop-brothers-find-a-comb',
    title: 'The Pebbletop Brothers Find a Comb (Seven Days, Zero Hairs)',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Two very slow, very bald tortoise brothers spend a whole week arguing over a golden comb, until {name} asks the one question nobody thought of.',
    pages: 15,
    load: (): StoryModule => import('./fables/the-pebbletop-brothers-find-a-comb'),
  },
  {
    id: 'the-snow-that-was-not-pretend',
    title: 'The Snow That Was Not Pretend',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      '{name} and Nana are playing pretend snow on a warm day when they meet a boar who labels her jam jar JAM and a pot-bellied fox who says “plenty of time” about everything. Then the Frost Comet arrives early.',
    pages: 16,
    load: (): StoryModule => import('./fables/the-snow-that-was-not-pretend'),
  },
  {
    id: 'the-stew-crew-goes-on-strike',
    title: 'The Stew Crew Goes on Strike',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Captain Clarion keeps a chart of who does the most rescuing, and Big Moodge the walrus cook scores a big fat zero. So the Stew Crew goes on strike. What could possibly go wrong? (Plenty. Luckily {name} is the Noticer.)',
    pages: 13,
    load: (): StoryModule => import('./fables/the-stew-crew-goes-on-strike'),
  },
  {
    id: 'the-turnip-patrol-and-the-squeal-with-a-hiccup',
    title: 'The Turnip Patrol and the Squeal With a Hiccup',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'A piglet is lost at Marrowfield Fair, and the Turnip Patrol keeps racing towards her squeal, only to find Bartimus the goat doing his famous impression. Then {name} hears a squeal with a hiccup in it.',
    pages: 13,
    load: (): StoryModule => import('./fables/the-turnip-patrol-and-the-squeal-with-a-hiccup'),
  },
  {
    id: 'thorley-brayfield-and-the-great-soggy-catastrophe',
    title: 'Thorley Brayfield and the Great Soggy Catastrophe',
    mood: 'bedtime',
    genre: 'fablesEffort',
    blurb:
      'Thorley the donkey gives every tiny trouble an enormous name, so a knee-deep splash becomes the Most Enormous Catastrophe in the History of Donkeys. The frogs, who live in the wet, are not impressed. Then {name} spots what soggy glow-moss does in the dark.',
    pages: 16,
    load: (): StoryModule => import('./fables/thorley-brayfield-and-the-great-soggy-catastrophe'),
  },
  {
    id: 'thornton-is-not-bothered-about-the-back-seat',
    title: 'Thornton Is Not Bothered About the Back Seat (Ding.)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Thornton the lion has a bicycle built for two, a very loud bell and an empty back seat. He is not bothered. He finds a sleeping hare with excellent legs, then spots a gazelle with even better ones. Ding. Ding. Oh dear. Luckily {name} has short legs and lemonade.',
    pages: 18,
    load: (): StoryModule => import('./fables/thornton-is-not-bothered-about-the-back-seat'),
  },
  {
    id: 'thorvald-hurrybottom-skips-to-the-end',
    title: 'Thorvald Hurrybottom Skips to the End',
    mood: 'bedtime',
    genre: 'fablesEnough',
    blurb:
      'Peony the hen lays one golden egg a night, but only after her WHOLE bedtime story. Thorvald the moose skips to the end of everything. Count the days with {name} and see what happens when a moose in a hurry starts skipping pages.',
    pages: 16,
    load: (): StoryModule => import('./fables/thorvald-hurrybottom-skips-to-the-end'),
  },
  {
    id: 'thurston-hayworth-wants-that-stag-gone',
    title: 'Thurston Hayworth Wants That Stag GONE (Giddy-Up-a-Diddle!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Thurston the horse has named all four hundred of his clovers, so when a tap-dancing stag squishes Crinkletta, he lets a fluffy Grabbler saddle him up to chase the stag away. Giddy-up-a-diddle! Now who’s going to fetch the zumbleberry pie?',
    pages: 12,
    load: (): StoryModule => import('./fables/thurston-hayworth-wants-that-stag-gone'),
  },
  {
    id: 'tibbald-pricklemoss-and-the-waltzing-lion',
    title: 'Tibbald Pricklemoss and the Lion Who Waltzes With His Eyes Shut',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'A shy hedgehog lamplighter who names every star, a very dramatic lion who waltzes with his eyes shut, and one cactus that should not have been there. {name} notices the paw, and much later, remembers the voice.',
    pages: 17,
    load: (): StoryModule => import('./fables/tibbald-pricklemoss-and-the-waltzing-lion'),
  },
  {
    id: 'tiddly-glimmerfin-is-just-a-sprat',
    title: 'Tiddly Glimmerfin Is Just a Sprat (That’s All)',
    mood: 'bedtime',
    genre: 'fablesTogether',
    blurb:
      'The dolphins want the Moonpool for splashing, the whales want it for lullabies, and nobody listens to the tiny sprat with the whelk-shell horn. Then the grumpy old whale’s favourite humming shell sinks into a crack only a sprat can fit through, and {name} lights the way down to a glowing anglerfish with a golden test.',
    pages: 16,
    load: (): StoryModule => import('./fables/tiddly-glimmerfin-is-just-a-sprat'),
  },
  {
    id: 'tippet-pepperhoof-floats-on',
    title: 'Tippet Pepperhoof Floats On (Mostly)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'From the top of the lighthouse, laid-back Tippet calls a passing wolf a banana with ears. Down on the pier, with no lighthouse to stand on, it is a very different story… until {name} reads the sign on the old foghorn.',
    pages: 16,
    load: (): StoryModule => import('./fables/tippet-pepperhoof-floats-on'),
  },
  {
    id: 'tolly-mossbray-does-it-too',
    title: 'Tolly Mossbray Does It Too (CLATTER!)',
    mood: 'bedtime',
    genre: 'fablesYourself',
    blurb:
      'Tolly the donkey copies the hen (the gate folds flat), copies the cat (forty rolls escape) and copies the dancing lamp-lighter monkey on the bakery roof. CLATTER! Help {name} guess what Tolly will do next, and find the one thing only Tolly can do.',
    pages: 17,
    load: (): StoryModule => import('./fables/tolly-mossbray-does-it-too'),
  },
  {
    id: 'tortoise-and-hare',
    title: 'Zipsy Zoomtail Stops for a Selfie (Again)',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Zipsy the hare has a nine-hundred-sequin racing cape and a camera on a stick. Barty the tortoise has one cracker and a sea shanty. {name} waves the flag, and one of them stops for four hundred sunflower selfies.',
    pages: 17,
    load: (): StoryModule => import('./fables/tortoise-and-hare'),
  },
  {
    id: 'turn-me-upside-down-said-ozzie-flittermouse',
    title: 'Turn Me Upside Down, Said Ozzie Flittermouse (SQUEAK! TWEET!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Ozzie the bat reads his map upside down and lands in a weasel’s burrow, then another one. To get out he needs {name} to squeak like a mouse, flap like a bird, and keep turning the book over. A wriggly, interactive read where the reader has the final word.',
    pages: 18,
    load: (): StoryModule => import('./fables/turn-me-upside-down-said-ozzie-flittermouse'),
  },
  {
    id: 'two-moustaches-and-a-very-sweet-lion',
    title: 'Two Moustaches and a Very, Very Sweet Lion',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      '{name} and Grandad (in two moustaches) are playing secret agents when the laziest lion on Stardrop Crescent invites a bull to a VERY special dinner. The agents find three clues and no pie, and the lion finds out what happens when you just ask.',
    pages: 14,
    load: (): StoryModule => import('./fables/two-moustaches-and-a-very-sweet-lion'),
  },
  {
    id: 'twyla-jinglehoof-cant-stand-still',
    title: 'Twyla Jinglehoof Can’t Stand Still (FREEZE!)',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Twyla Jinglehoof has a song about the poor old ox, who works all day while she wiggles in the buttercups. She is being saved for something special. It turns out to be standing perfectly still for three hours with a fly on her nose. Clap, stomp, wiggle and FREEZE along with {name}.',
    pages: 17,
    load: (): StoryModule => import('./fables/twyla-jinglehoof-cant-stand-still'),
  },
  {
    id: 'ulysses-glimmerdome-has-a-moon-on-his-head',
    title: 'Ulysses Glimmerdome Has a Moon on His Head (Hic!)',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'Ulysses the lighthouse walrus polishes his bald head so well that a lost firefly mistakes it for the moon. Every swat only bonks his own head, until {name} asks the one quiet question that changes everything.',
    pages: 16,
    load: (): StoryModule => import('./fables/ulysses-glimmerdome-has-a-moon-on-his-head'),
  },
  {
    id: 'uncle-fitzroy-says-this-tree-is-useless',
    title: 'Uncle Fitzroy Says This Tree Is Useless (Swish, Swish)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Old Umbra the tree gives Pipkin the armadillo a swing, a hat and a safe catch, and fans grumpy Uncle Fitzroy all through his nap. “Technically,” says Uncle, “a tree with no fruit is useless.” ROLLY-ROLL, BOINK, SIZZLE, and {name} starts counting…',
    pages: 17,
    load: (): StoryModule => import('./fables/uncle-fitzroy-says-this-tree-is-useless'),
  },
  {
    id: 'uncle-rufus-forecasts-heavy-grumps',
    title: 'Uncle Rufus Forecasts Heavy Grumps',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Burnt toast, pouring rain and a wellie floating out to sea: Uncle Rufus the lighthouse yak forecasts heavy grumps. So he tells {name} why the Grumblies barge in all together, and the two become Goodie Spotters. There is a seal waving in every window. Uncle Rufus has not noticed.',
    pages: 15,
    load: (): StoryModule => import('./fables/uncle-rufus-forecasts-heavy-grumps'),
  },
  {
    id: 'uncle-teodor-and-the-chicks-with-teeth',
    title: 'Uncle Teodor and the Chicks With Teeth (Snip, Snap!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Egg Hospital at Uncle Teodor’s allotment gets real when Queenie the hen, who sits on anything round, hatches four very un-fluffy chicks with very pointy teeth. Luckily {name} knows how to lead a parade.',
    pages: 13,
    load: (): StoryModule => import('./fables/uncle-teodor-and-the-chicks-with-teeth'),
  },
  {
    id: 'valentino-fanfare-would-like-a-new-voice',
    title: 'Valentino Fanfare Would Like a New Voice, Please',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'A peacock thinks he sings beautifully (in his echoey grotto, he does). Outside, it’s MAY-AWWW. So he needs {name} to shout the swapping words and trade his tail for a nightingale’s voice. What could possibly go wrong?',
    pages: 13,
    load: (): StoryModule => import('./fables/valentino-fanfare-would-like-a-new-voice'),
  },
  {
    id: 'vashti-rollaway-and-the-lazy-treasure',
    title: 'Detective Vashti Rollaway and the Case of the Lazy Treasure',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Three capybaras would like their uncle’s buried treasure found, please, without getting out of the mud bath. Detective Vashti Rollaway is the size of a button, {name} has a very good question, and a giant moose would just like to know if anybody has tried pushing.',
    pages: 16,
    load: (): StoryModule => import('./fables/vashti-rollaway-and-the-lazy-treasure'),
  },
  {
    id: 'vincenzo-plushwool-looks-in-every-spoon',
    title: 'Vincenzo Plushwool Looks in Every Spoon',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Vincenzo the llama has the fluffiest topknot in the mountains and admires it in every spoon, teapot and trumpet. His little sister Fluffalina has scruffy wool and the calmest song in Highpuff. When a tiny goat gets lost, {name} finds a much better use for Vincenzo’s pocket mirror.',
    pages: 12,
    load: (): StoryModule => import('./fables/vincenzo-plushwool-looks-in-every-spoon'),
  },
  {
    id: 'wallop-slurpwell-will-drink-the-whole-pond',
    title: 'Wallop Slurpwell Will Drink the Whole Pond (Slurp!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'A giant bone is lying at the bottom of Gurglebottom Pond, and big, shaggy Wallop has a BIG plan: drink the pond. Tiny Tidbit has measured it. It is nine thousand slurps. Go BIG or go home… or maybe, with a little help from {name}, go smart.',
    pages: 17,
    load: (): StoryModule => import('./fables/wallop-slurpwell-will-drink-the-whole-pond'),
  },
  {
    id: 'walter-peerwell-did-not-see-that-coming',
    title: 'Walter Peerwell Did Not See That Coming',
    mood: 'bedtime',
    genre: 'fablesClever',
    blurb:
      'Walter Peerwell the pangolin can see everybody’s tomorrow. He just can’t see his own front door. A soft, smiley goodnight walk through the Moon Market with {name}, ending with five surprise guests asleep in a pair of slippers.',
    pages: 12,
    load: (): StoryModule => import('./fables/walter-peerwell-did-not-see-that-coming'),
  },
  {
    id: 'wellington-puddingham-is-very-important-here',
    title: 'Wellington Puddingham Is VERY Important Here (Back Door, Seven O’Clock)',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Wellington the spaniel writes to invite his friend to the Starlight Supper, signed “Head of the Kitchen”. He is not Head of the Kitchen. Told in letters, notes and one very fibby postcard, with {name} stirring the custard and helping write the letter that fixes everything.',
    pages: 13,
    load: (): StoryModule => import('./fables/wellington-puddingham-is-very-important-here'),
  },
  {
    id: 'wendeline-twitchwhisker-has-no-claws',
    title: 'Wendeline Twitchwhisker Has No Claws (But Wait and See)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Wendeline the hare makes a brave speech about turns in the shade, and the lions just yawn: “Words have no claws, bunnies.” With a little song, some very scared frogs and {name} beside her, Wendeline finds out what her long ears can do.',
    pages: 16,
    load: (): StoryModule => import('./fables/wendeline-twitchwhisker-has-no-claws'),
  },
  {
    id: 'whatever-you-do-dont-say-itchy',
    title: 'Whatever You Do, Don’t Say Itchy',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Twitchly Hopperton, champion flea, has one rule for {name}: never say the word “itchy.” Somebody says it anyway. A very small book about a very small pest who finds out why the farmer loves the big hardworking ox, and not him. Yet.',
    pages: 17,
    load: (): StoryModule => import('./fables/whatever-you-do-dont-say-itchy'),
  },
  {
    id: 'who-will-bell-barnabus-bristlebrow',
    title: 'Who Will Bell Barnabus Bristlebrow?',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'The mice of Crumb Hollow all agree the snoring lion needs a bell. Who will bell him? “Not me!” “Not me!” “Not me!” Only tiny, hiccupy Pindrop says “I will”, and {name} goes too, straight up the hill to the lion who is absolutely NOT ticklish.',
    pages: 18,
    load: (): StoryModule => import('./fables/who-will-bell-barnabus-bristlebrow'),
  },
  {
    id: 'why-sell-it-florin-glibwhistle',
    title: 'Why Sell It, Florin Glibwhistle? (Wink, Wink)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Florin Glibwhistle swears his stone gnome brings gold every Tuesday (wink, wink), and a little hedgehog is about to spend her whole jar of savings. The loud mole shouts, the slow tortoise measures, and Chief Noticer {name} asks the one small question that saves the day.',
    pages: 15,
    load: (): StoryModule => import('./fables/why-sell-it-florin-glibwhistle'),
  },
  {
    id: 'wigby-primpsby-has-forty-brushes-and-no-oats',
    title: 'Wigby Primpsby Has Forty Brushes and No Oats',
    mood: 'bedtime',
    genre: 'fablesKindness',
    blurb:
      'The night before the Starlight Parade, Wigby the ferret brushes, braids and bows Haverly the carthorse with all forty of his named brushes. So what is that rumbling? Not thunder. {name} lifts the lantern and finds a very empty oat bucket.',
    pages: 15,
    load: (): StoryModule => import('./fables/wigby-primpsby-has-forty-brushes-and-no-oats'),
  },
  {
    id: 'wigmore-grandby-chomp-is-very-important',
    title: 'Wigmore Grandby-Chomp Is Very Important (He Says So)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Wigmore the monkey is the Mayor of Shellbury, owns the lighthouse and is best friends with Barnacle Bend. Norma the sea-bus dolphin has heard it all before. {name} rides along, and is very good at looking at Norma. Norma is very good at looking back.',
    pages: 13,
    load: (): StoryModule => import('./fables/wigmore-grandby-chomp-is-very-important'),
  },
  {
    id: 'wigsby-biscuitheel-chased-a-lion-oops',
    title: 'Wigsby Biscuitheel Chased a Lion (Oops)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'When a lion runs away holding his ears, tiny Wigsby the donkey is sure it’s because he is terrifying, so off he gallops to chase it. Lots of clip-clops, one very big yawn, a cake landing on a rooster and two oven mitts later, {name} works out who the lion was really running from.',
    pages: 12,
    load: (): StoryModule => import('./fables/wigsby-biscuitheel-chased-a-lion-oops'),
  },
  {
    id: 'wilberforce-slobberknot-is-your-best-pal-probably',
    title: 'Wilberforce Slobberknot Is Your Best Pal (Probably)',
    mood: 'daytime',
    genre: 'fablesTogether',
    blurb:
      'Wilberforce the enormous fluffy dog brings presents, licks ears, chases, and grabs scarves, all before lunch. Daffodella the very proper hare would like to know which kind of neighbour he is. {name}, the new Letter Carrier, reads the clues on every envelope and spots the real problem.',
    pages: 17,
    load: (): StoryModule => import('./fables/wilberforce-slobberknot-is-your-best-pal-probably'),
  },
  {
    id: 'wilfred-grizzlecoat-has-always-had-this-pillow',
    title: 'Wilfred Grizzlecoat Has Always Had This Pillow',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'Wilfred the wolf can’t sleep, so he borrows a glowing pillow that has always been his. It says DROWSABELLE on it. Then a lion who never stops brushing his teeth borrows it from him, and Wilfred has some very strong feelings about fairness. A dry, quiet bedtime story with a turnip in it.',
    pages: 16,
    load: (): StoryModule => import('./fables/wilfred-grizzlecoat-has-always-had-this-pillow'),
  },
  {
    id: 'wilmot-brambleshanks-says-say-aaah',
    title: 'Wilmot Brambleshanks Says “Say Aaah!” (He Grows Marrows)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'Wilmot the wolf is the best gardener on Radish Row, so naturally he decides to be a doctor. One hen in a pot, two leaning geese and four hedge-shaped sheep later, a very ticklish donkey teaches him otherwise. Meanwhile, {name} keeps an eye on the marrow he forgot.',
    pages: 15,
    load: (): StoryModule => import('./fables/wilmot-brambleshanks-says-say-aaah'),
  },
  {
    id: 'wimbley-puddock-tries-a-tiny-bit',
    title: 'Wimbley Puddock Tries a Tiny Bit (FIZZ!)',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Monday, one fizz. Tuesday, two fizzes. Wimbley the guinea pig keeps touching the fizzwort on his gate just a tiny bit, until a crunchy old donkey and {name} show him how to be bold.',
    pages: 12,
    load: (): StoryModule => import('./fables/wimbley-puddock-tries-a-tiny-bit'),
  },
  {
    id: 'winifred-pottlewick-takes-her-house-to-the-party',
    title: 'Winifred Pottlewick Takes Her House to the Party',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Long ago, before tortoises had shells, Winifred Pottlewick missed the Cloud Moose’s big party to stay home. The Moose is NOT happy. Knock, knock along with {name} to find out who’s at home, and why it’s worth a FREEZE!',
    pages: 18,
    load: (): StoryModule => import('./fables/winifred-pottlewick-takes-her-house-to-the-party'),
  },
  {
    id: 'winnow-hopwhistle-stamps-everything-urgent',
    title: 'Winnow Hopwhistle Stamps Everything URGENT',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Winnow the hare stamps everything URGENT, even her own ear, so a squabble over a sunny rock turns into a Very Big Quarrel. Luckily {name} is the hill’s postie, and {name} thinks to turn the eagle’s letter over.',
    pages: 12,
    load: (): StoryModule => import('./fables/winnow-hopwhistle-stamps-everything-urgent'),
  },
  {
    id: 'wizzle-plopkins-jumps-first',
    title: 'Wizzle Plopkins Jumps First (ZIBBLE-ZOO!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Wizzle the frog jumps into everything: ZIBBLE-ZOO! His brother Thurlow measures everything first. When their pond goes flumph, they float off with {name} in two pots (one brass and very huggy, one clay and rather cracky), and find a well that is deep, deep, deep. Guess who jumps in first? Not Wizzle.',
    pages: 16,
    load: (): StoryModule => import('./fables/wizzle-plopkins-jumps-first'),
  },
  {
    id: 'wolf-really-this-time-love-jory-fibbins',
    title: 'WOLF!!! Really This Time!!! (Love, Jory Fibbins)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Jory writes “WOLF!!!” notes for fun until nobody in Lower Bleating believes a word. So when a lumpy sheep with a long grey tail starts gobbling the Sunday oatcakes, only {name}, the village postie, remembers a very odd envelope.',
    pages: 16,
    load: (): StoryModule => import('./fables/wolf-really-this-time-love-jory-fibbins'),
  },
  {
    id: 'wolfgang-gulpaloo-gobbles-it-all',
    title: 'Wolfgang Gulpaloo Gobbles It All (HORK!)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Wolfgang Gulpaloo never chews and never says thank you, until a zoodlepop stick gets stuck sideways and only a tall crane in stripy knee-socks can reach it. Shout HORK with {name}!',
    pages: 18,
    load: (): StoryModule => import('./fables/wolfgang-gulpaloo-gobbles-it-all'),
  },
  {
    id: 'woof-by-the-gate-said-mrs-woolbottom',
    title: 'Woof by the Gate, Said Mrs Woolbottom (It Rhymes, So It’s True!)',
    mood: 'bedtime',
    genre: 'fablesClever',
    blurb:
      'Mrs Woolbottom believes anything that rhymes, so when three charming wolves recite a poem about friendship, off go the noisy sheepdogs for a sleepover. {name} has spotted three empty wheelbarrows and some lip-licking. Shout WOOF BY THE GATE and save the giant melons of Moonmelon Hill!',
    pages: 18,
    load: (): StoryModule => import('./fables/woof-by-the-gate-said-mrs-woolbottom'),
  },
  {
    id: 'wynnie-spadewhistle-digs-into-a-dragon',
    title: 'Wynnie Spadewhistle Digs Right Into a Dragon (Dig-a-Dabble-Doo!)',
    mood: 'daytime',
    genre: 'fablesEnough',
    blurb:
      'Wynnie the fox can never stop a dig-song halfway, so {name} and Wynnie dig straight into the cave of a sleepless dragon who has guarded his gold for a hundred years and never once used a penny of it.',
    pages: 17,
    load: (): StoryModule => import('./fables/wynnie-spadewhistle-digs-into-a-dragon'),
  },
  {
    id: 'wystan-howlbottom-cannot-whisper',
    title: 'Wystan Howlbottom Cannot Whisper (PSST! Nope!)',
    mood: 'daytime',
    genre: 'fablesClever',
    blurb:
      'Wystan the wolf really, truly thinks Bibi the goat should come down off the cliff and leave the picnic behind. Unfortunately his whisper is louder than his shout. A cheeky, noisy romp for {name}, with a sticky surprise in the brambles.',
    pages: 17,
    load: (): StoryModule => import('./fables/wystan-howlbottom-cannot-whisper'),
  },
  {
    id: 'you-never-know-said-captain-gwennie-spratley',
    title: 'You Never Know, Said Captain Gwennie Spratley',
    mood: 'daytime',
    genre: 'fablesEffort',
    blurb:
      'Captain Gwennie Spratley has never caught a fish, so she packs a net, a jingly rod, some very bored worms, a bagpipe, a wooden duck, a jelly, a ladder and one teeny umbrella. You never know! Then the pile goes SPLOOSH, and {name} finds out what an empty boat is good for.',
    pages: 16,
    load: (): StoryModule => import('./fables/you-never-know-said-captain-gwennie-spratley'),
  },
  {
    id: 'yours-hopefully-ossian-wolf',
    title: 'Yours Hopefully, Ossian Wolf',
    mood: 'bedtime',
    genre: 'fablesTruth',
    blurb:
      'A tired badger mum writes that the wolf can have Tibble’s crumble if Tibble won’t sleep. Unfortunately, a very polite wolf reads the note, and he would like his crumble, please.',
    pages: 17,
    load: (): StoryModule => import('./fables/yours-hopefully-ossian-wolf'),
  },
  {
    id: 'zeb-stripesby-is-not-scared-of-splashes',
    title: 'Zeb Stripesby Is Not Scared of Splashes (SPLOOOOSH!)',
    mood: 'daytime',
    genre: 'fablesCareful',
    blurb:
      'Every day at three, a mystery SPLOOSH soaks the Zangaroo Jungle, and Zeb Stripesby, the floomiest tiger, marches off to zap it and zonk it. A cicada who tests things first and {name}, who spots three little seeds, find a much friendlier answer.',
    pages: 15,
    load: (): StoryModule => import('./fables/zeb-stripesby-is-not-scared-of-splashes'),
  },
  {
    id: 'zebedee-wobblesock-shouts-wolf',
    title: 'Zebedee Wobblesock Shouts WOLF! (Fibble-Fobble)',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Zebedee Wobblesock is so bored minding sheep that he shouts “WOLF!” for fun, and the whole village gallops up the hill with a ladle, a bathtub and a trombone. Twice. Then a real, very shivery wolf turns up, and only {name} is listening.',
    pages: 18,
    load: (): StoryModule => import('./fables/zebedee-wobblesock-shouts-wolf'),
  },
  {
    id: 'zelda-longsnoot-sniffs-an-empty-jar',
    title: 'Zelda Longsnoot Sniffs an Empty Jar (Ding! Out!)',
    mood: 'daytime',
    genre: 'fablesKindness',
    blurb:
      'Brannock the beaver wants to throw everything out. Zelda the anteater says this empty jam jar smells pink. {name} finds the tiny tail print that proves her right, and a very grumpy beaver has to rethink his bell.',
    pages: 18,
    load: (): StoryModule => import('./fables/zelda-longsnoot-sniffs-an-empty-jar'),
  },
  {
    id: 'ziggy-slatewing-stays-cool-mostly',
    title: 'Ziggy Slatewing Stays Cool (Mostly)',
    mood: 'daytime',
    genre: 'fablesYourself',
    blurb:
      'An eagle lifts a giant pumpkin, so Ziggy the very cool jackdaw decides to lift something too. A turnip (no). A cabbage (SPLASH). A fluffy cloud that turns out to be a ticklish ram. No flap, no fuss, sing along with {name}!',
    pages: 14,
    load: (): StoryModule => import('./fables/ziggy-slatewing-stays-cool-mostly'),
  },
  {
    id: 'zippity-fleck-says-it-is-only-a-smidge',
    title: 'Zippity Fleck Says It’s Only a Smidge',
    mood: 'daytime',
    genre: 'fablesTruth',
    blurb:
      'Zippity Fleck, a flea in a top hat, nips a grumpy giant “just a smidge”. One nip spills the tea, two lose the specs, three bring down the pudding. ITCH-A-MA-ZITCH! A galloping rhyme where {name} finds the bounce in a very small flea.',
    pages: 13,
    load: (): StoryModule => import('./fables/zippity-fleck-says-it-is-only-a-smidge'),
  },
];
