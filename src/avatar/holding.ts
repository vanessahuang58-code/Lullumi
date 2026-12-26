import girlHoldStarBlouse from '@/assets/avatar/kids/girl/top-star-blouse-hold.webp';
import girlHoldMoonHoodie from '@/assets/avatar/kids/girl/top-moon-hoodie-hold.webp';
import girlHoldCableKnitSweater from '@/assets/avatar/kids/girl/top-cable-knit-sweater-hold.webp';
import girlHoldFlutterTop from '@/assets/avatar/kids/girl/top-flutter-top-hold.webp';
import girlHoldStarTee from '@/assets/avatar/kids/girl/top-star-tee-hold.webp';
import girlHoldSoftLongSleeve from '@/assets/avatar/kids/girl/top-soft-long-sleeve-hold.webp';
import girlHoldStarSweater from '@/assets/avatar/kids/girl/top-star-sweater-hold.webp';
import girlHoldChunkyCardigan from '@/assets/avatar/kids/girl/top-chunky-cardigan-hold.webp';
import girlHoldBomberJacket from '@/assets/avatar/kids/girl/top-bomber-jacket-hold.webp';
import girlHoldZipHoodie from '@/assets/avatar/kids/girl/top-zip-hoodie-hold.webp';
import girlHoldDenimJacket from '@/assets/avatar/kids/girl/top-denim-jacket-hold.webp';
import girlHoldStarDress from '@/assets/avatar/kids/girl/top-star-dress-hold.webp';
import girlHoldRuffleDress from '@/assets/avatar/kids/girl/top-ruffle-dress-hold.webp';
import girlHoldCollarDress from '@/assets/avatar/kids/girl/top-collar-dress-hold.webp';
import girlHoldPinafore from '@/assets/avatar/kids/girl/top-pinafore-hold.webp';
import girlHoldOveralls from '@/assets/avatar/kids/girl/top-overalls-hold.webp';
import girlHoldLongOveralls from '@/assets/avatar/kids/girl/top-long-overalls-hold.webp';
import girlHoldKarateUniform from '@/assets/avatar/kids/girl/top-karate-uniform-hold.webp';
import girlHoldPirateOutfit from '@/assets/avatar/kids/girl/top-pirate-outfit-hold.webp';
import girlHeldCone from '@/assets/avatar/kids/girl/held-cone.webp';
import girlHeldPop from '@/assets/avatar/kids/girl/held-pop.webp';
import girlHeldStarSword from '@/assets/avatar/kids/girl/held-starSword.webp';
import boyHoldZipHoodie from '@/assets/avatar/kids/boy/top-zip-hoodie-hold.webp';
import boyHoldZipHoodiePattern from '@/assets/avatar/kids/boy/top-zip-hoodie-hold-pattern.webp';
import boyHoldStarJacket from '@/assets/avatar/kids/boy/top-star-jacket-hold.webp';
import boyHoldStarJacketPattern from '@/assets/avatar/kids/boy/top-star-jacket-hold-pattern.webp';
import boyHoldPoloShirt from '@/assets/avatar/kids/boy/top-polo-shirt-hold.webp';
import boyHoldPoloShirtPattern from '@/assets/avatar/kids/boy/top-polo-shirt-hold-pattern.webp';
import boyHoldFleeceDenimJacket from '@/assets/avatar/kids/boy/top-fleece-denim-jacket-hold.webp';
import boyHoldFleeceDenimJacketPattern from '@/assets/avatar/kids/boy/top-fleece-denim-jacket-hold-pattern.webp';
import boyHoldVarsityJacket from '@/assets/avatar/kids/boy/top-varsity-jacket-hold.webp';
import boyHoldVarsityJacketPattern from '@/assets/avatar/kids/boy/top-varsity-jacket-hold-pattern.webp';
import boyHoldFlannelShirt from '@/assets/avatar/kids/boy/top-flannel-shirt-hold.webp';
import boyHoldFlannelShirtPattern from '@/assets/avatar/kids/boy/top-flannel-shirt-hold-pattern.webp';
import boyHoldStarSweatshirt from '@/assets/avatar/kids/boy/top-star-sweatshirt-hold.webp';
import boyHoldStarSweatshirtPattern from '@/assets/avatar/kids/boy/top-star-sweatshirt-hold-pattern.webp';
import boyHoldSportyTee from '@/assets/avatar/kids/boy/top-sporty-tee-hold.webp';
import boyHoldSportyTeePattern from '@/assets/avatar/kids/boy/top-sporty-tee-hold-pattern.webp';
import boyHoldQuarterZipSweater from '@/assets/avatar/kids/boy/top-quarter-zip-sweater-hold.webp';
import boyHoldQuarterZipSweaterPattern from '@/assets/avatar/kids/boy/top-quarter-zip-sweater-hold-pattern.webp';
import boyHoldSuitJacket from '@/assets/avatar/kids/boy/top-suit-jacket-hold.webp';
import boyHoldSuitJacketPattern from '@/assets/avatar/kids/boy/top-suit-jacket-hold-pattern.webp';
import boyHoldWolfPoloLook from '@/assets/avatar/kids/boy/top-wolf-polo-look-hold.webp';
import boyHoldWolfPoloLookPattern from '@/assets/avatar/kids/boy/top-wolf-polo-look-hold-pattern.webp';
import boyHoldKarateUniform from '@/assets/avatar/kids/boy/top-karate-uniform-hold.webp';
import boyHoldPirateOutfit from '@/assets/avatar/kids/boy/top-pirate-outfit-hold.webp';
import boyHoldBasketballSet from '@/assets/avatar/kids/boy/top-basketball-set-hold.webp';
import boyHeldBriefcase from '@/assets/avatar/kids/boy/held-briefcase.webp';
import boyHeldCone from '@/assets/avatar/kids/boy/held-cone.webp';
import boyHeldPirateSword from '@/assets/avatar/kids/boy/held-pirateSword.webp';
import boyHeldPop from '@/assets/avatar/kids/boy/held-pop.webp';

import holdingJson from './holding.json';
import { kidSheets } from './kid-sheets';
import { type Box, type Kid, kidLayers } from './options';

/**
 * Every top again without its open hand, and hands out of their pockets, in the
 * outfits' order. One painted in the same pose keeps the top's own patterns and box.
 */
const tops: Readonly<
  Record<Kid, readonly { readonly sheet: number; readonly pattern?: number }[]>
> = {
  girl: [
    { sheet: girlHoldStarBlouse },
    { sheet: girlHoldMoonHoodie },
    { sheet: girlHoldCableKnitSweater },
    { sheet: girlHoldFlutterTop },
    { sheet: girlHoldStarTee },
    { sheet: girlHoldSoftLongSleeve },
    { sheet: girlHoldStarSweater },
    { sheet: girlHoldChunkyCardigan },
    { sheet: girlHoldBomberJacket },
    { sheet: girlHoldZipHoodie },
    { sheet: girlHoldDenimJacket },
    { sheet: girlHoldStarDress },
    { sheet: girlHoldRuffleDress },
    { sheet: girlHoldCollarDress },
    { sheet: girlHoldPinafore },
    { sheet: girlHoldOveralls },
    { sheet: girlHoldLongOveralls },
    { sheet: girlHoldKarateUniform },
    { sheet: girlHoldPirateOutfit },
  ],
  boy: [
    { sheet: boyHoldZipHoodie, pattern: boyHoldZipHoodiePattern },
    { sheet: boyHoldStarJacket, pattern: boyHoldStarJacketPattern },
    { sheet: boyHoldPoloShirt, pattern: boyHoldPoloShirtPattern },
    { sheet: boyHoldFleeceDenimJacket, pattern: boyHoldFleeceDenimJacketPattern },
    { sheet: boyHoldVarsityJacket, pattern: boyHoldVarsityJacketPattern },
    { sheet: boyHoldFlannelShirt, pattern: boyHoldFlannelShirtPattern },
    { sheet: boyHoldStarSweatshirt, pattern: boyHoldStarSweatshirtPattern },
    { sheet: boyHoldSportyTee, pattern: boyHoldSportyTeePattern },
    { sheet: boyHoldQuarterZipSweater, pattern: boyHoldQuarterZipSweaterPattern },
    { sheet: boyHoldSuitJacket, pattern: boyHoldSuitJacketPattern },
    { sheet: boyHoldWolfPoloLook, pattern: boyHoldWolfPoloLookPattern },
    { sheet: boyHoldKarateUniform },
    { sheet: boyHoldPirateOutfit },
    { sheet: boyHoldBasketballSet },
  ],
};

/** Things in a closed hand: the hand and arm that go under the sleeve, then those over it with the thing. */
const held: Readonly<Record<Kid, Readonly<Record<string, number>>>> = {
  girl: { cone: girlHeldCone, pop: girlHeldPop, starSword: girlHeldStarSword },
  boy: {
    briefcase: boyHeldBriefcase,
    cone: boyHeldCone,
    pirateSword: boyHeldPirateSword,
    pop: boyHeldPop,
  },
};

const boxes = holdingJson as unknown as {
  readonly tops: Readonly<Record<Kid, Readonly<Record<string, Box>>>>;
  readonly held: Readonly<Record<Kid, Readonly<Record<string, Box>>>>;
};

/** The top to draw on a kid whose hand holds something. */
export function topHolding(kid: Kid, outfit: number) {
  const { name, box } = kidLayers[kid].outfits[outfit]!;
  const { sheet, pattern = kidSheets[kid].tops[outfit]!.pattern } = tops[kid][outfit]!;
  return { sheet, pattern, box: boxes.tops[kid][name] ?? box };
}

/** A held thing's sheet, and where it sits on the kid. */
export function heldThing(kid: Kid, name: string) {
  const source = held[kid][name];
  const box = boxes.held[kid][name];
  return source && box ? { source, box } : undefined;
}
