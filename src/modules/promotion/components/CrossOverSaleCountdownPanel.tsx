'use client';

import { isDefined } from 'macgamingdb-shared/utils/isDefined';
import { useSecondsUntilSaleEnds } from '@/modules/promotion/hooks/useSecondsUntilSaleEnds';
import { splitCountdown } from '@/modules/promotion/utils/splitCountdown';

type CountdownTileProps = {
  value: string;
  unit: string;
};

const CountdownTile = ({ value, unit }: CountdownTileProps) => (
  <div className="flex min-w-14 flex-col items-center rounded-xl bg-white/[0.06] px-2 py-2">
    <span className="text-2xl leading-none font-semibold text-white tabular-nums">
      {value}
    </span>
    <span className="mt-1 text-[10px] uppercase tracking-wider text-gray-500">
      {unit}
    </span>
  </div>
);

export const CrossOverSaleCountdownPanel = () => {
  const secondsRemaining = useSecondsUntilSaleEnds();

  if (!isDefined(secondsRemaining) || secondsRemaining === 0) return null;

  const { hours, minutes, seconds } = splitCountdown({ secondsRemaining });

  return (
    <div>
      <p className="mb-2 text-center text-xs font-semibold uppercase tracking-wider text-cyan-300">
        Offer ends in
      </p>
      <div className="flex items-center justify-center gap-2">
        <CountdownTile value={hours} unit="Hours" />
        <CountdownTile value={minutes} unit="Minutes" />
        <CountdownTile value={seconds} unit="Seconds" />
      </div>
    </div>
  );
};
