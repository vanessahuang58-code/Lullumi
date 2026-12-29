// Where a style came from, said openly on its fun-fact star page (Vanessa 12-21: we are
// inspired, not copying, so we say so).
// pd: true = the quoted artwork is public domain, so the book can name it and show it
// (every pd entry quotes one specific work; match.mjs checks this).
// pd: false = the artists' work is still under copyright: name them as "artists like ...",
// never show their pictures, and never word it as if they made or approve our books.
// No pd = a living picture-book artist or studio inspired it: we credit the kind of art,
// not their name, so we don't seem tied to their brand (Vanessa 12-21).
// Lesser-known artists get a one-line credit too (Vanessa 12-21); styles with no entry grew
// from a technique or a craft, not one artist or artwork.
export const inspiration = {
  4: { by: '1960s Saturday-morning TV cartoons' },
  5: { pd: false, by: 'Hergé, the Belgian comic artist who made the clear line famous' },
  12: {
    pd: true,
    by: 'busy crowd pictures, all the way back to Pieter Bruegel\'s painting "Children\'s Games" (1560)',
  },
  17: { pd: true, by: 'Beatrix Potter\'s pictures for "The Tale of Peter Rabbit" (1902)' },
  19: { pd: true, by: 'Claude Monet\'s painting "Impression, Sunrise" (1872)' },
  20: { by: 'hand-painted backgrounds in Japanese animated films' },
  22: { pd: true, by: 'Sesshū Tōyō\'s ink painting "Landscape of the Four Seasons" (about 1470)' },
  27: { pd: false, by: 'E. H. Shepard, who drew the first Winnie-the-Pooh books' },
  28: {
    by: 'fast, scratchy pen drawings splashed with watercolour, a favourite of British picture books',
  },
  29: { pd: true, by: 'Gustave Doré\'s pictures for "The Fairy Tales of Perrault" (1862)' },
  36: { pd: false, by: 'Eric Carle' },
  40: {
    by: 'stop-motion films made with real plasticine models, moved a tiny bit for every frame',
  },
  50: { pd: false, by: 'the 1920s and 1930s cartoonists Otto Messmer and Ub Iwerks' },
  53: { by: 'quiet, funny modern picture books with flat, earthy shapes' },
  59: { pd: true, by: 'Albrecht Dürer\'s woodcut "Rhinoceros" (1515)' },
  66: {
    pd: true,
    by: 'Ernst Haeckel\'s detailed science pictures in "Art Forms in Nature" (1904)',
  },
  71: {
    pd: true,
    by: 'the "Hamzanama" paintings made for the Emperor Akbar in India (about 1570)',
  },
  73: {
    pd: true,
    by: 'Fan Kuan\'s painting "Travellers among Mountains and Streams" (about 1000)',
  },
  74: { pd: true, by: 'Katsushika Hokusai\'s print "The Great Wave off Kanagawa" (about 1831)' },
  100: {
    pd: true,
    by: 'Johannes Hevelius\'s star atlas "Uranographia" (1690), which drew animals in the sky',
  },
  101: { pd: false, by: 'Roy Lichtenstein' },
  102: {
    pd: true,
    by: 'Cubist painters, for example Juan Gris\'s painting "Portrait of Pablo Picasso" (1912)',
  },
  108: { pd: true, by: 'Alphonse Mucha\'s poster paintings "The Seasons" (1896)' },
  111: { pd: true, by: 'the Roman floor mosaic "Cave Canem" ("Beware of the dog") in Pompeii' },
  113: { pd: true, by: 'John Constable\'s painting "Study of Cumulus Clouds" (1822)' },
  114: {
    pd: true,
    by: 'the Roman wall painting "Garden Room of the Villa of Livia" (about 30 BC)',
  },
  118: {
    pd: true,
    by: 'Georges de La Tour\'s candlelit painting "The Magdalen with the Smoking Flame" (about 1640)',
  },
  119: { pd: true, by: 'Henri Matisse\'s painting "Woman with a Hat" (1905)' },
  120: { pd: true, by: 'Georges Seurat\'s painting "A Sunday on La Grande Jatte" (1884)' },
  122: { pd: true, by: 'Eugène Boudin\'s painting "The Beach at Trouville" (1865)' },
  128: {
    pd: true,
    by: 'John Gould\'s bird pictures in "The Zoology of the Voyage of H.M.S. Beagle" (1841), from Charles Darwin\'s trip',
  },
  130: { pd: true, by: 'John Tenniel\'s pictures for "Alice\'s Adventures in Wonderland" (1865)' },
  148: { pd: true, by: 'Anna Atkins\'s sun-printed book "Photographs of British Algae" (1843)' },
  153: {
    pd: true,
    by: 'Maria Sibylla Merian\'s book of paintings "Metamorphosis of the Insects of Suriname" (1705)',
  },
  155: { pd: true, by: 'Thomas Bewick\'s wood engravings in "A History of British Birds" (1797)' },
  172: { pd: true, by: 'the hand-painted "Book of Kells" from about 1,200 years ago' },
  181: { pd: true, by: 'Vincent van Gogh\'s painting "The Starry Night" (1889)' },
  190: { by: '1920s Art Deco design, like the Chrysler Building in New York (1930)' },
  191: { pd: true, by: 'Wassily Kandinsky\'s painting "Composition VIII" (1923)' },
  196: { pd: false, by: 'Clement Hurd, who painted "Goodnight Moon"' },
  197: { pd: false, by: 'Anna Dewdney, who painted the Llama Llama books' },
  198: { by: 'shimmering foil printed into picture books, a trick from the 1990s' },
  199: { by: 'funny picture books drawn with wobbly pencil and soft flat colour' },
  200: { by: 'simple cartoon picture books where huge feelings fit in a few lines' },
  201: { by: 'comics that kids draw themselves, and the funny comic books that copy that look' },
  202: { by: 'gentle family cartoons on TV today' },
  203: { by: 'rhyming picture books full of curly, wobbly, impossible towns' },
  204: { pd: false, by: 'Ezra Jack Keats, who made "The Snowy Day"' },
  205: { by: 'rhyming woodland picture books with bright, bold-outlined animals' },
  206: { by: 'picture books that mix simple watercolour, pencil scribbles and gentle jokes' },
  207: { by: 'picture books made from cut, hand-painted paper shapes' },
  208: { by: 'softly glowing digital portraits in modern picture books' },
  209: { pd: false, by: 'Jerry Pinkney, who painted golden, true-to-life animals and children' },
  219: { pd: true, by: 'Gustav Klimt\'s "Tree of Life" in the Stoclet Frieze (1909)' },
};

// The sentence the star page adds to the fun fact.
export function inspirationLine(n) {
  const i = inspiration[n];
  if (!i) return '';
  return `This style was inspired by ${i.pd === false ? 'artists like ' : ''}${i.by}.`;
}
