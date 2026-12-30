import { Asset } from 'expo-asset';
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

import leaping from '@/assets/brand/star-game/leaping.webp';
import night from '@/assets/brand/star-game/night.webp';
import puff from '@/assets/brand/star-game/puff.webp';
import spark from '@/assets/brand/star-game/spark.webp';
import star from '@/assets/brand/star-game/star.webp';
import striding from '@/assets/brand/star-game/striding.webp';
import { openedAtNight } from '@/modes/nightAtOnce';
import { brand, sans } from '@/theme/palette';

import { NightFriend, nightFriendCss, pickNightFriend } from './NightFriend';
import type { StarTapProps } from './StarTap';
import { useHydrated } from './useHydrated';

/** The clouds a star hides behind: the middle, in percent of the sky, and how far into a round's
    `peek` it comes out. */
const clouds = [
  { left: 20, top: 45, wait: 0.04 },
  { left: 78, top: 42, wait: 0.46 },
  { left: 50, top: 56, wait: 0.24 },
  { left: 17, top: 74, wait: 0.65 },
  { left: 83, top: 73, wait: 0.15 },
] as const;

/** The stars that zoom across the sky and out again: how high, and which way. */
const zooms = [
  { top: 29, way: 'over' },
  { top: 50, way: 'back' },
  { top: 66, way: 'over' },
  { top: 38, way: 'loop' },
  { top: 58, way: 'back' },
  { top: 33, way: 'loop' },
  { top: 46, way: 'over' },
] as const;

/**
 * Each round is harder: seconds for a star to peek and to zoom, how many zoom, and how far up and
 * down they swing. A wide screen gives the zooming ones more time to cross. A missed star always
 * comes again, so little fingers can win the last one too.
 */
const rounds = [
  { title: 'Catch all the stars!', peek: 4.6, zoom: 9, zooming: 3, swing: 1 },
  { title: 'You did it! Now faster!', peek: 3.1, zoom: 5.4, zooming: 4, swing: 1.6 },
  { title: 'Wow! Even more stars!', peek: 2.8, zoom: 4.9, zooming: 5, swing: 2.2 },
  { title: 'Look out, wild stars!', peek: 2.5, zoom: 4.5, zooming: 6, swing: 2.8 },
  { title: 'Super fast stars!', peek: 2.2, zoom: 4.1, zooming: 7, swing: 3.4 },
] as const;

/** Seconds the astronaut kid cheers before the next round's stars come. */
const cheer = 1.6;

/**
 * A little game while a book opens: stars peek out from behind clouds and zoom through the sky. When
 * all are caught the astronaut kid cheers, and a faster round begins.
 *
 * Most of a slow wait is for the app's scripts, so the game works without any: each
 * star is a checkbox, the styles do the rest, and "Again" resets the form. Every round's stars are
 * there from the start, out of sight until the round before is won.
 *
 * It fills the waiting place, after half a second. At first there is only the kid in the night sky,
 * so a book that opens quickly gets a picture, not a game that flashes by. Night mode is for winding
 * down, so there a friend sits on a cloud instead.
 */
export function StarTap({ text, night: isNight }: StarTapProps) {
  const time = isNight === undefined ? '' : isNight ? ' star-tap-night' : ' star-tap-day';
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <form className={`star-tap${time}`} autoComplete="off" ref={usePlayOn()}>
        <Art source={night} className="star-tap-sky" />
        <NightFriend
          text={text}
          sky={<Art source={night} className="star-tap-sky" />}
          cloud={<Art source={puff} />}
          art={(source, className) => <Art source={source} className={className} late />}
        />
        {/* The counts start here: they can't come in from the form, which keeps its own sizes. */}
        <span className="star-tap-kid">
          {rounds.map((_, n) => (
            <span key={n} className={`star-tap-turn star-tap-${n}`}>
              <Art source={striding} />
              {n > 0 && <Art source={leaping} />}
            </span>
          ))}
          <Art source={leaping} className={`star-tap-won star-tap-${rounds.length}`} />
        </span>
        <div className="star-tap-game">
          {clouds.map(({ left, top, wait }, c) => (
            <span key={c} className="star-tap-cloud" style={{ left: `${left}%`, top: `${top}%` }}>
              {rounds.map(({ peek }, n) => (
                <Star
                  key={n}
                  n={c}
                  className={`star-tap-peek star-tap-${n}`}
                  style={{ animationDuration: `${peek}s`, animationDelay: after(n, wait * peek) }}
                />
              ))}
              {/* In front, so a hidden star can't be caught through it. */}
              <Art source={puff} />
            </span>
          ))}
          {rounds.map(({ zoom, zooming, swing }, n) =>
            zooms.slice(0, zooming).map(({ top, way }, z) => (
              <span
                key={`${n} ${z}`}
                className={`star-tap-zoom star-tap-${way} star-tap-${n}`}
                style={
                  {
                    top: `${top}%`,
                    '--zoom': `${zoom}s`,
                    '--from': after(n, 0),
                    '--turn': (z + 0.5) / zooming,
                    '--swing': swing,
                  } as CSSProperties
                }
              >
                <Star n={clouds.length + z} />
              </span>
            )),
          )}
        </div>
        {/* After the stars, so it can count the caught ones. */}
        <div className="star-tap-words">
          <div className="star-tap-game">
            {rounds.map(({ title }, n) => (
              <b key={n} className={`star-tap-turn star-tap-${n}`}>
                {title}
              </b>
            ))}
            <b className={`star-tap-won star-tap-${rounds.length}`}>You caught them all!</b>
          </div>
          {/* `Waiting` already says it to screen readers. */}
          <span aria-hidden>{text}</span>
          <div className="star-tap-game">
            {rounds.map((_, n) => (
              <b key={n} className={`star-tap-count star-tap-turn star-tap-${n}`}>
                <Art source={star} />
              </b>
            ))}
          </div>
        </div>
        <button type="reset" className={`star-tap-won star-tap-again star-tap-${rounds.length}`}>
          Again!
        </button>
      </form>
    </>
  );
}

/** The game that is just making way for another one: how far each piece had moved, and which stars
    were caught. */
let leaving: { readonly moves: readonly CSSNumberish[][]; readonly caught: boolean[] } | undefined;

/**
 * Once the app's scripts run, the page's own game makes way for one the app draws. The new one goes
 * on where the old one was, so a child who is playing notices nothing.
 */
function usePlayOn() {
  // The page's own wait has its friend already.
  const [isAnother] = useState(useHydrated());
  const ref = useRef<HTMLFormElement>(null);
  useLayoutEffect(() => {
    const form = ref.current!;
    const pieces = [form, ...form.querySelectorAll('*')];
    const stars = [...form.querySelectorAll('input')];
    // Tests have no moves.
    const movesOf = (piece: Element) => piece.getAnimations?.() ?? [];
    if (leaving) {
      const { moves, caught } = leaving;
      stars.forEach((star, n) => (star.checked = caught[n] ?? false));
      pieces.forEach((piece, p) =>
        movesOf(piece).forEach((move, m) => (move.currentTime = moves[p]?.[m] ?? 0)),
      );
    } else if (isAnother) pickNightFriend();
    return () => {
      leaving = {
        moves: pieces.map((piece) => movesOf(piece).map((move) => move.currentTime ?? 0)),
        caught: stars.map((star) => star.checked),
      };
      // The next game comes in the same step, or not at all.
      queueMicrotask(() => (leaving = undefined));
    };
  }, [isAnother]);
  return ref;
}

/** A delay from the start of round `n`, whose stars let the kid cheer first. */
const after = (n: number, seconds: number) => `${(seconds + (n > 0 ? cheer : 0)).toFixed(2)}s`;

function Star({
  n,
  className = '',
  style,
}: {
  readonly n: number;
  readonly className?: string;
  readonly style?: CSSProperties;
}) {
  return (
    <span className={`star-tap-star ${className}`} style={style}>
      <input type="checkbox" aria-label={`Star ${n + 1}`} />
      <Art source={star} className="star-tap-body" />
      <Art source={spark} className="star-tap-spark" />
    </span>
  );
}

/**
 * A picture that doesn't wait for the app's scripts. Otherwise Safari asks for it only after them,
 * and shows nothing move until then. All of the game's together are about 85 KB.
 */
function Art({
  source,
  className,
  late,
}: {
  readonly source: number;
  readonly className?: string;
  /** Fetched only once it shows. */
  readonly late?: boolean;
}) {
  return (
    <img
      src={Asset.fromModule(source).uri}
      alt=""
      draggable={false}
      fetchPriority="high"
      loading={late ? 'lazy' : undefined}
      className={className}
    />
  );
}

/**
 * How far from its middle a star can be tapped, in percent of its picture: a circle just past the
 * tips of its points, which reach 34, so the outer glow still catches nothing. While pressed, the
 * star stands still and its hit area is three times as wide and above the clouds, so the press
 * counts even when the pointer slides off before letting go.
 */
const reach = 40;

/** Class `star-tap-n` is for round n: its stars, its words, its kid. After the last comes the win. */
const perRound = rounds
  .map(({ zooming }, n) => {
    const playing = `:has(.star-tap-${n} input:not(:checked))`;
    // Caught stars still cost drawing time. The round just won stays for its last star's pop.
    const roundBefore = ['peek', 'zoom']
      .map((move) => `.star-tap-${move}.star-tap-${n - 1}`)
      .join();
    return `
.star-tap${playing} .star-tap-${n + 1}{display:none}
.star-tap:not(${playing}) .star-tap-turn.star-tap-${n}{display:none}
.star-tap:not(${playing}) :is(${roundBefore}){display:none}
.star-tap-${n} input:checked{counter-increment:caught-${n}}
.star-tap-count.star-tap-${n}::after{content:counter(caught-${n}) " / ${clouds.length + zooming}"}`;
  })
  .join('');

/** By night; before the app knows, the page's own mark says so. */
const atNight = `:is(.star-tap-night,.${openedAtNight} .star-tap:not(.star-tap-day))`;

const css = `
.star-tap{position:absolute;inset:0;overflow:hidden;container-type:size;background:${brand.night};color:${brand.moonlight};font-family:${sans};text-align:center;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;animation:star-tap-in .4s .5s both}
.star-tap-game{animation:star-tap-in .5s 1.6s both}
.star-tap>.star-tap-game{position:absolute;inset:0}
.star-tap img{pointer-events:none}
.star-tap-sky{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.star-tap-words{pointer-events:none;position:absolute;top:4%;left:16px;right:16px;font-size:17px;line-height:1.35}
.star-tap-words b{font-size:clamp(24px,6vmin,36px)}
.star-tap-words>span{display:block;opacity:.9}
.star-tap .star-tap-count{display:flex;justify-content:center;align-items:center;gap:4px;margin-top:4px;font-size:24px}
.star-tap-count img{width:34px;height:34px}
.star-tap-kid{counter-reset:${rounds.map((_, n) => `caught-${n}`).join(' ')}}
.star-tap-cloud{position:absolute;width:clamp(96px,36vmin,200px);width:clamp(96px,36cqmin,200px);aspect-ratio:300/220;translate:-50% -50%}
.star-tap .star-tap-cloud>img{position:absolute;inset:0;width:100%;height:100%;pointer-events:auto}
.star-tap-star{position:absolute;left:18%;bottom:12%;width:64%;aspect-ratio:1}
.star-tap-peek{animation:star-tap-peek ease-in-out infinite both}
.star-tap-zoom{position:absolute;left:0;width:100%;height:0;pointer-events:none;--lap:calc(var(--zoom)*var(--far,1));animation:star-tap-over var(--lap) calc(var(--from) + var(--turn)*var(--lap)) linear infinite both}
@container (min-width:700px){.star-tap-zoom{--far:1.7}}
.star-tap-back{animation-name:star-tap-back}
.star-tap-loop{animation-name:star-tap-loop}
.star-tap-zoom .star-tap-star{left:50%;bottom:auto;width:clamp(80px,22vmin,130px);width:clamp(80px,22cqmin,130px);translate:-50% -50%;animation:star-tap-spin 3s linear infinite}
.star-tap-star:has(input:checked,input:active),.star-tap-zoom:has(input:checked,input:active){animation-play-state:paused}
.star-tap-star input{position:absolute;inset:0;width:100%;height:100%;margin:0;appearance:none;clip-path:circle(${reach}%);opacity:0;cursor:inherit;z-index:1}
.star-tap-star input:active{clip-path:none;scale:3}
.star-tap-zoom:has(input:active){z-index:1}
.star-tap:has(input:active) .star-tap-cloud>img{pointer-events:none}
.star-tap-zoom .star-tap-star input{pointer-events:auto}
.star-tap-star img{position:absolute;inset:0;width:100%;height:100%}
.star-tap-star input:focus-visible+img{outline:3px solid ${brand.moonlight};border-radius:50%}
.star-tap-star input:checked{pointer-events:none}
.star-tap-star input:checked+img{opacity:0;animation:star-tap-pop .35s ease-in}
.star-tap-spark{opacity:0}
.star-tap-star input:checked~.star-tap-spark{animation:star-tap-spark .7s .15s ease-out}
.star-tap-kid{position:absolute;left:50%;bottom:3%;height:24%;aspect-ratio:360/460;translate:-50% 0;animation:star-tap-float 4s ease-in-out infinite alternate}
.star-tap-kid img{position:absolute;inset:0;width:100%;height:100%}
.star-tap-turn>img:nth-child(2){opacity:0;animation:star-tap-cheer ${cheer}s ease-out}
.star-tap-turn>img:first-child:not(:last-child){animation:star-tap-wait ${cheer}s}
.star-tap-words .star-tap-turn:not(.star-tap-count){animation:star-tap-won .6s ease-out}
.star-tap-won{animation:star-tap-won .6s ease-out}
.star-tap .star-tap-again{position:absolute;left:0;right:0;margin:auto;width:fit-content;top:36%;min-height:56px;padding:0 32px;border:0;border-radius:28px;background:${brand.moonlight};color:${brand.night};font:700 22px ${sans};cursor:inherit}${perRound}
${atNight}>:not(.night-friend){display:none!important}
.star-tap:not(${atNight})>.night-friend{display:none}
${nightFriendCss}@supports not selector(:has(*)){.star-tap-turn:not(.star-tap-0),.star-tap-peek:not(.star-tap-0),.star-tap-zoom:not(.star-tap-0),.star-tap .star-tap-won{display:none}}
@keyframes star-tap-in{from{opacity:0;visibility:hidden}to{opacity:1;visibility:visible}}
@keyframes star-tap-float{from{transform:translateY(-4%) rotate(-5deg)}to{transform:translateY(4%) rotate(6deg)}}
@keyframes star-tap-peek{0%,30%,100%{transform:scale(.8)}42%,82%{transform:translateY(-68%) rotate(-8deg)}62%{transform:translateY(-74%) rotate(8deg)}}
@keyframes star-tap-over{0%{transform:translate(-75%,calc(var(--swing)*20px))}45%{transform:translate(0,calc(var(--swing)*-24px))}90%,100%{transform:translate(75%,calc(var(--swing)*30px))}}
@keyframes star-tap-back{0%{transform:translate(75%,calc(var(--swing)*-24px))}45%{transform:translate(0,calc(var(--swing)*24px))}90%,100%{transform:translate(-75%,calc(var(--swing)*-30px))}}
@keyframes star-tap-loop{0%{transform:translate(-75%,0)}30%{transform:translate(15%,calc(var(--swing)*20px))}44%{transform:translate(22%,calc(var(--swing)*-20px))}60%{transform:translate(-15%,calc(var(--swing)*-14px))}90%,100%{transform:translate(75%,calc(var(--swing)*10px))}}
@keyframes star-tap-spin{to{transform:rotate(360deg)}}
@keyframes star-tap-pop{from{opacity:1}40%{transform:scale(1.25);opacity:1}to{transform:scale(0);opacity:0}}
@keyframes star-tap-spark{from{transform:scale(.4);opacity:1}to{transform:scale(1.9) rotate(60deg);opacity:0}}
@keyframes star-tap-wait{0%,99%{opacity:0}}
@keyframes star-tap-cheer{0%{transform:scale(.6)}30%{transform:scale(1.12) translateY(-10%)}60%{transform:none}80%{transform:translateY(-8%)}0%,99%{opacity:1}}
@keyframes star-tap-won{0%{transform:scale(.6)}45%{transform:scale(1.12) translateY(-10%)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.star-tap *{animation:none!important}.star-tap-peek{transform:translateY(-68%)}.star-tap-back{transform:translateX(18%)}.star-tap-loop{transform:translateX(-18%)}.star-tap-star input:checked~img{opacity:0}}
`;
