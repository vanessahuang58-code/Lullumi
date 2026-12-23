import { createContext, use, useState, type ReactNode } from 'react';

/** The world behind the pages: the galaxy, or the fairy tale above the clouds. */
export type SkyTime = 'night' | 'day';

const Chosen = createContext<SkyTime | undefined>(undefined);
const Choose = createContext<(time: SkyTime) => void>(() => {});

/** Holds which world was asked for. None at first: the sky then drifts slowly between them. */
export function SkyTimeProvider({ children }: { readonly children: ReactNode }) {
  const [time, setTime] = useState<SkyTime>();
  return (
    <Choose value={setTime}>
      <Chosen value={time}>{children}</Chosen>
    </Choose>
  );
}

export const useSkyTime = () => use(Chosen);
export const useChooseSky = () => use(Choose);
