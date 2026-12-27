import { Asset } from 'expo-asset';

import leaping from '@/assets/brand/opening/leaping.webp';
import night from '@/assets/brand/opening/night.webp';
import puff from '@/assets/brand/opening/puff.webp';
import spark from '@/assets/brand/opening/spark.webp';
import star from '@/assets/brand/opening/star.webp';
import striding from '@/assets/brand/opening/striding.webp';
import { brand, sans } from '@/theme/palette';

import type { StarTapProps } from './StarTap';

/** The clouds a star hides behind: the middle, in percent of the sky, and when it peeks out. */
const clouds = [
  { left: 20, top: 45, wait: 0.2 },
  { left: 78, top: 42, wait: 2.1 },
  { left: 50, top: 56, wait: 1.1 },
  { left: 17, top: 74, wait: 3 },
  { left: 83, top: 73, wait: 0.7 },
] as const;

/** The stars that zoom across the sky and out again: how high, and when. */
const zooms = [
  { top: 29, wait: 1.4, back: false },
  { top: 50, wait: 3.6, back: true },
  { top: 66, wait: 5.6, back: false },
] as const;

const total = clouds.length + zooms.length;

/**
 * A little game while a page loads, or while there's no internet: stars peek out from behind
 * clouds and zoom through the sky, and when all are caught the astronaut kid cheers.
 *
 * Most of a slow wait is for the app's scripts, and without internet there are none, so the game
 * works without any: each star is a checkbox, the styles do the rest, and "Again" resets the form.
 *
 * It fills the waiting place, and makes room for itself where that is one short line in a page.
 * It comes in after a second, so a quick page never flashes it.
 */
export function StarTap({ text, now }: StarTapProps) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className={now ? 'star-tap-room star-tap-now' : 'star-tap-room'} />
      <form className={now ? 'star-tap star-tap-now' : 'star-tap'} autoComplete="off">
        <Art source={night} className="star-tap-sky" />
        {/* The count starts here: it can't come in from the form, which keeps its own sizes. */}
        <span className="star-tap-kid">
          <Art source={striding} className="star-tap-ask" />
          <Art source={leaping} className="star-tap-cheer" />
        </span>
        {clouds.map(({ left, top, wait }, n) => (
          <span key={n} className="star-tap-cloud" style={{ left: `${left}%`, top: `${top}%` }}>
            <Star n={n} className="star-tap-peek" wait={wait} />
            {/* In front, so a hidden star can't be caught through it. */}
            <Art source={puff} />
          </span>
        ))}
        {zooms.map(({ top, wait, back }, n) => (
          <span
            key={n}
            className={back ? 'star-tap-zoom star-tap-back' : 'star-tap-zoom'}
            style={{ top: `${top}%`, animationDelay: `${wait}s` }}
          >
            <Star n={clouds.length + n} />
          </span>
        ))}
        {/* After the stars, so it can count the caught ones. */}
        <div className="star-tap-words">
          <b className="star-tap-ask">Catch all the stars!</b>
          <b className="star-tap-cheer">You caught them all!</b>
          {/* `Waiting` already says it to screen readers. */}
          <span aria-hidden>{text}</span>
          <b className="star-tap-count">
            <Art source={star} />
          </b>
        </div>
        <button type="reset" className="star-tap-cheer star-tap-again">
          Again!
        </button>
      </form>
    </>
  );
}

function Star({
  n,
  className = '',
  wait = 0,
}: {
  readonly n: number;
  readonly className?: string;
  readonly wait?: number;
}) {
  return (
    <span className={`star-tap-star ${className}`} style={{ animationDelay: `${wait}s` }}>
      <input type="checkbox" aria-label={`Star ${n + 1}`} />
      <Art source={star} className="star-tap-body" />
      <Art source={spark} className="star-tap-spark" />
    </span>
  );
}

/** A picture that lets the app's own scripts load first. */
function Art({ source, className }: { readonly source: number; readonly className?: string }) {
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

/** Once every star is caught. */
const all = '.star-tap:not(:has(input:not(:checked)))';

const css = `
.star-tap{position:absolute;inset:0;overflow:hidden;container-type:size;background:${brand.night};color:${brand.moonlight};font-family:${sans};text-align:center;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;animation:star-tap-in .5s 1s both}
.star-tap-room{height:0;animation:star-tap-room .5s 1s both}
.star-tap-now{animation-delay:0s}
.star-tap img{pointer-events:none}
.star-tap-sky{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.star-tap-words{pointer-events:none;position:absolute;top:4%;left:16px;right:16px;font-size:17px;line-height:1.35}
.star-tap-words b{font-size:clamp(24px,6vmin,36px)}
.star-tap-words>span{display:block;opacity:.9}
.star-tap .star-tap-count{display:flex;justify-content:center;align-items:center;gap:4px;margin-top:4px;font-size:24px}
.star-tap-count img{width:34px;height:34px}
.star-tap-kid{counter-reset:caught}
.star-tap input:checked{counter-increment:caught}
.star-tap-count::after{content:counter(caught) " / ${total}"}
.star-tap-cloud{position:absolute;width:clamp(96px,36vmin,200px);width:clamp(96px,36cqmin,200px);aspect-ratio:300/220;translate:-50% -50%}
.star-tap .star-tap-cloud>img{position:absolute;inset:0;width:100%;height:100%;pointer-events:auto}
.star-tap-star{position:absolute;left:18%;bottom:12%;width:64%;aspect-ratio:1}
.star-tap-peek{animation:star-tap-peek 4.6s ease-in-out infinite both}
.star-tap-zoom{position:absolute;left:0;width:100%;height:0;pointer-events:none;animation:star-tap-zoom 7s linear infinite both}
.star-tap-back{animation-name:star-tap-back}
.star-tap-zoom .star-tap-star{left:50%;bottom:auto;width:clamp(68px,20vmin,120px);width:clamp(68px,20cqmin,120px);translate:-50% -50%;pointer-events:auto;animation:star-tap-spin 3s linear infinite}
.star-tap-star:has(input:checked),.star-tap-zoom:has(input:checked){animation-play-state:paused}
.star-tap-star input{position:absolute;inset:-12%;width:124%;height:124%;margin:0;opacity:0;cursor:inherit;z-index:1}
.star-tap-star img{position:absolute;inset:0;width:100%;height:100%}
.star-tap-star input:focus-visible+img{outline:3px solid ${brand.moonlight};border-radius:50%}
.star-tap-star input:checked{pointer-events:none}
.star-tap-star input:checked+img{animation:star-tap-pop .35s ease-in forwards}
.star-tap-spark{opacity:0}
.star-tap-star input:checked~.star-tap-spark{animation:star-tap-spark .7s .15s ease-out}
.star-tap-kid{position:absolute;left:50%;bottom:3%;height:24%;aspect-ratio:360/460;translate:-50% 0;animation:star-tap-float 4s ease-in-out infinite alternate}
.star-tap-kid img{width:100%;height:100%}
.star-tap .star-tap-cheer{display:none}
${all} .star-tap-ask{display:none}
${all} .star-tap-cheer{display:revert;animation:star-tap-cheer .6s ease-out}
.star-tap .star-tap-again{position:absolute;left:0;right:0;margin:auto;width:fit-content;top:36%;min-height:56px;padding:0 32px;border:0;border-radius:28px;background:${brand.moonlight};color:${brand.night};font:700 22px ${sans};cursor:inherit}
@keyframes star-tap-in{from{opacity:0;visibility:hidden}to{opacity:1;visibility:visible}}
@keyframes star-tap-room{to{height:min(420px,62vh)}}
@keyframes star-tap-float{from{transform:translateY(-4%) rotate(-5deg)}to{transform:translateY(4%) rotate(6deg)}}
@keyframes star-tap-peek{0%,30%,100%{transform:scale(.8)}42%,82%{transform:translateY(-68%) rotate(-8deg)}62%{transform:translateY(-74%) rotate(8deg)}}
@keyframes star-tap-zoom{0%{transform:translate(-75%,20px)}30%{transform:translate(0,-24px)}60%,100%{transform:translate(75%,30px)}}
@keyframes star-tap-back{0%{transform:translate(75%,-24px)}30%{transform:translate(0,24px)}60%,100%{transform:translate(-75%,-30px)}}
@keyframes star-tap-spin{to{transform:rotate(360deg)}}
@keyframes star-tap-pop{40%{transform:scale(1.25);opacity:1}to{transform:scale(0);opacity:0}}
@keyframes star-tap-spark{from{transform:scale(.4);opacity:1}to{transform:scale(1.9) rotate(60deg);opacity:0}}
@keyframes star-tap-cheer{0%{transform:scale(.6)}45%{transform:scale(1.12) translateY(-10%)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.star-tap *{animation:none!important}.star-tap-peek{transform:translateY(-68%)}.star-tap-back{transform:translateX(18%)}.star-tap-star input:checked~img{opacity:0}}
`;
