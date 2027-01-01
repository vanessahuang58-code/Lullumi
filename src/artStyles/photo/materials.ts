/** What a picture can be made with: how families say it, and how a painter is told. */
export const materials = {
  watercolor: {
    label: 'Watercolor',
    paint:
      'soft watercolor on textured paper, wet washes that bleed at the edges, colors pooling and fading, light pencil lines here and there',
  },
  inkwash: {
    label: 'Pen and paint',
    paint:
      'lively hand-drawn pen lines that change in thickness, fine hatching for shadows, loose washes of watercolor over the ink',
  },
  pencil: {
    label: 'Pencil',
    paint:
      'colored pencil on grainy paper, many soft layers of small strokes, visible pencil grain, gentle shading and soft edges',
  },
  crayon: {
    label: 'Crayon or chalk',
    paint:
      'thick wax crayon and oil pastel on rough paper, waxy streaks with paper showing through, chunky wobbly outlines, bold scribbled fills',
  },
  thickpaint: {
    label: 'Thick paint',
    paint:
      'thick paint with visible brush strokes and ridges, colors dabbed and swirled side by side, soft painted edges instead of outlines',
  },
  gouache: {
    label: 'Smooth, matte paint',
    paint:
      'matte gouache with solid, chalky color, rounded painted shapes, dry-brush texture, small painted details on top',
  },
  flat: {
    label: 'Flat, simple shapes',
    paint:
      'clean flat shapes with crisp edges, few outlines, simple forms, large calm areas of one color with a little grain',
  },
  comic: {
    label: 'Comic ink',
    paint:
      'confident black ink outlines, thick around the figures and thin inside, flat bright color with one step of shadow, lively poses',
  },
  cute: {
    label: 'Soft and round cartoon',
    paint:
      'soft rounded cartoon shapes, smooth thick outlines in a darker shade of each color, gentle pastel shading, rosy cheeks',
  },
  cutpaper: {
    label: 'Cut paper',
    paint:
      'layered cut and torn paper, hand-painted paper textures, crisp scissor edges, small real shadows between the layers',
  },
  fabric: {
    label: 'Fabric or wool',
    paint:
      'handmade fabric and wool, felt shapes with visible stitches, woven and fuzzy textures, buttons and yarn, soft real shadows',
  },
  threed: {
    label: '3D, like clay or toys',
    paint:
      'rounded three-dimensional figures like handmade clay and toys, soft studio light, real shadows, a miniature set',
  },
  print: {
    label: 'Stamped or printed',
    paint:
      'carved linocut block print, flat cut shapes in a few solid inks, each ink printed slightly out of line, pale carved lines between the shapes, speckled uneven ink',
  },
  glow: {
    label: 'Soft and glowing',
    paint:
      'smooth soft painting full of glowing light, gentle gradients, hazy edges, bright lights against deep color',
  },
  pattern: {
    label: 'Lots of patterns',
    paint:
      'flat decorative figures filled with small repeated patterns, fine even lines, ornamental borders of leaves and flowers',
  },
} as const;

export type Material = keyof typeof materials;
