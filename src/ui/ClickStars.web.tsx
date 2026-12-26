import { useReducedMotion } from '@reactive/silk-native';
import { useEffect } from 'react';

import { brand } from '@/theme/palette';

/** The most pieces in the air at once, so fast clicking stays light. */
const maxPieces = 55;

const starsPerClick = 9;
/** The slants each click's meteors streak away at, in degrees, one meteor each. */
const meteorAngles = [
  [20, 50],
  [130, 160],
] as const;
const piecesPerClick = starsPerClick + meteorAngles.length;

const between = (low: number, high: number) => low + Math.random() * (high - low);

const starShape =
  'polygon(50% 0,63% 34%,98% 35%,70% 57%,80% 91%,50% 71%,20% 91%,30% 57%,2% 35%,37% 34%)';

/**
 * A tiny star shower from the tip of the arrow on every click: little gold
 * stars pop out and fall, and two meteors streak away. Drawn straight into the
 * page, outside React, so a click never re-renders anything. None when the
 * device asks for reduced motion, or when a "click" came from the keyboard.
 */
export function ClickStars() {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const sky = document.createElement('div');
    sky.setAttribute('aria-hidden', 'true');
    sky.dataset.testid = 'click-stars';
    sky.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9999';
    document.body.append(sky);

    const fly = (piece: HTMLElement, frames: Keyframe[], duration: number) => {
      sky.append(piece);
      piece.animate(frames, { duration, easing: 'ease-out', fill: 'forwards' }).onfinish = () =>
        piece.remove();
    };

    const shower = ({ clientX: x, clientY: y, detail }: MouseEvent) => {
      if (detail === 0 || sky.childElementCount + piecesPerClick > maxPieces) return;
      for (let i = 0; i < starsPerClick; i++) {
        const size = between(6, 13);
        const star = document.createElement('i');
        star.style.cssText =
          `position:absolute;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;` +
          `clip-path:${starShape};background:${i % 3 === 0 ? brand.moonlight : brand.honey}`;
        // Up and out, then down, as if tossed.
        const out = between(-46, 46);
        const up = between(-34, 4);
        const turn = between(-160, 160);
        fly(
          star,
          [
            { transform: 'translate(0,0) scale(.3)', opacity: 1 },
            {
              transform: `translate(${out * 0.7}px,${up}px) rotate(${turn / 2}deg)`,
              opacity: 1,
              offset: 0.4,
            },
            {
              transform: `translate(${out}px,${up + between(44, 84)}px) rotate(${turn}deg) scale(.4)`,
              opacity: 0,
            },
          ],
          between(950, 1400),
        );
      }
      for (const [low, high] of meteorAngles) {
        const angle = between(low, high);
        const meteor = document.createElement('i');
        meteor.style.cssText =
          `position:absolute;left:${x}px;top:${y}px;width:26px;height:2px;border-radius:2px;transform-origin:0 50%;` +
          `background:linear-gradient(90deg,transparent,${brand.honey} 60%,${brand.moonlight})`;
        const at = (distance: number) => `rotate(${angle}deg) translateX(${distance}px)`;
        fly(
          meteor,
          [
            { transform: at(4), opacity: 0 },
            { transform: at(26), opacity: 1, offset: 0.3 },
            { transform: at(78), opacity: 0 },
          ],
          800,
        );
      }
    };
    // On the way down to the target: buttons keep their clicks from bubbling back up.
    window.addEventListener('click', shower, true);
    return () => {
      window.removeEventListener('click', shower, true);
      sky.remove();
    };
  }, [reduced]);
  return null;
}
