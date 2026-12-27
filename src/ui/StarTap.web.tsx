import { Asset } from 'expo-asset';

import leaping from '@/assets/brand/opening/leaping.webp';
import night from '@/assets/brand/opening/night.webp';
import spark from '@/assets/brand/opening/spark.webp';
import star from '@/assets/brand/opening/star.webp';
import striding from '@/assets/brand/opening/striding.webp';
import { brand, sans } from '@/theme/palette';

import type { StarTapProps } from './StarTap';

/** Where each star floats: the middle, in percent of the sky. Clear of the words and the kid. */
const stars = [
  [15, 36],
  [50, 34],
  [84, 38],
  [32, 52],
  [68, 55],
  [13, 69],
  [87, 72],
] as const;

/**
 * A little game while a page loads: tap all the stars and the astronaut kid cheers. Most of a
 * slow wait is for the app's scripts, so the game works without any: each star is a checkbox,
 * the styles do the rest, and "Again" resets the form.
 *
 * It fills the waiting place, and makes room for itself where that is one short line in a page.
 * It comes in after a second, so a quick page never flashes it.
 */
export function StarTap({ text }: StarTapProps) {
  return (
    <>
      <div className="star-tap-room" />
      <form className="star-tap" autoComplete="off">
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <Art source={night} className="star-tap-sky" />
        <p className="star-tap-words">
          <b className="star-tap-ask">Tap all the stars!</b>
          <b className="star-tap-cheer">You caught them all!</b>
          {/* `Waiting` already says it to screen readers. */}
          <span aria-hidden>{text}</span>
        </p>
        {stars.map(([left, top], n) => (
          <span
            key={n}
            className="star-tap-star"
            style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${n * -0.7}s` }}
          >
            <input type="checkbox" aria-label={`Star ${n + 1}`} />
            <Art source={star} className="star-tap-body" />
            <Art source={spark} className="star-tap-spark" />
          </span>
        ))}
        <span className="star-tap-kid">
          <Art source={striding} className="star-tap-ask" />
          <Art source={leaping} className="star-tap-cheer" />
        </span>
        <button type="reset" className="star-tap-cheer star-tap-again">
          Again!
        </button>
      </form>
    </>
  );
}

/** A picture that lets the app's own scripts load first. */
function Art({ source, className }: { readonly source: number; readonly className: string }) {
  return (
    <img
      src={Asset.fromModule(source).uri}
      alt=""
      draggable={false}
      fetchPriority="low"
      className={className}
    />
  );
}

const css = `
.star-tap{position:absolute;inset:0;overflow:hidden;background:${brand.night};color:${brand.moonlight};font-family:${sans};text-align:center;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;animation:star-tap-in .5s 1s both}
@keyframes star-tap-room{to{height:min(420px,62vh)}}
.star-tap-room{height:0;animation:star-tap-room .5s 1s both}
.star-tap img{pointer-events:none}
.star-tap-sky{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.star-tap-words{position:absolute;top:5%;left:16px;right:16px;margin:0;font-size:17px}
.star-tap-words b{font-size:clamp(24px,6vmin,38px);line-height:1.3}
.star-tap-words span{display:block;opacity:.85}
.star-tap-star{position:absolute;width:clamp(68px,18vmin,130px);aspect-ratio:1;translate:-50% -50%;animation:star-tap-float 5s ease-in-out infinite alternate}
.star-tap-star input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:inherit;z-index:1}
.star-tap-star img{position:absolute;inset:0;width:100%;height:100%}
.star-tap-star input:focus-visible+img{outline:3px solid ${brand.moonlight};border-radius:50%}
.star-tap-star input:checked{pointer-events:none}
.star-tap-star input:checked+img{animation:star-tap-pop .35s ease-in forwards}
.star-tap-spark{opacity:0}
.star-tap-star input:checked~.star-tap-spark{animation:star-tap-spark .7s .15s ease-out}
.star-tap-kid{position:absolute;left:50%;bottom:5%;height:26%;aspect-ratio:360/460;translate:-50% 0;animation:star-tap-float 4s ease-in-out infinite alternate}
.star-tap-kid img{width:100%;height:100%}
.star-tap .star-tap-cheer{display:none}
.star-tap:not(:has(input:not(:checked))) .star-tap-ask{display:none}
.star-tap:not(:has(input:not(:checked))) .star-tap-cheer{display:revert;animation:star-tap-cheer .6s ease-out}
.star-tap .star-tap-again{position:absolute;left:50%;top:48%;translate:-50% -50%;min-height:56px;padding:0 32px;border:0;border-radius:28px;background:${brand.moonlight};color:${brand.night};font:700 22px ${sans};cursor:inherit}
@keyframes star-tap-in{from{opacity:0;visibility:hidden}to{opacity:1;visibility:visible}}
@keyframes star-tap-float{from{transform:translateY(-5%) rotate(-5deg)}to{transform:translateY(7%) rotate(6deg)}}
@keyframes star-tap-pop{40%{transform:scale(1.25);opacity:1}to{transform:scale(0);opacity:0}}
@keyframes star-tap-spark{from{transform:scale(.4);opacity:1}to{transform:scale(1.9) rotate(60deg);opacity:0}}
@keyframes star-tap-cheer{0%{transform:scale(.6)}45%{transform:scale(1.12) translateY(-10%)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.star-tap-star,.star-tap-kid,.star-tap .star-tap-cheer,.star-tap-star input:checked~img{animation:none!important}.star-tap-star input:checked~img{opacity:0}}
`;
