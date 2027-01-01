import { WaitingWithGame } from '@/ui/WaitingWithGame';

/** What public/sw.js keeps on the device and shows for any page when there's no internet. */
export function Offline() {
  return <WaitingWithGame text="No internet right now. Lullumi will open as soon as it’s back." />;
}
