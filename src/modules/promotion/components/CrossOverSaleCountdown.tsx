'use client';

import { Clock } from 'lucide-react';
import { isDefined } from 'macgamingdb-shared/utils/isDefined';
import { useSecondsUntilSaleEnds } from '@/modules/promotion/hooks/useSecondsUntilSaleEnds';
import { formatCountdown } from '@/modules/promotion/utils/formatCountdown';

export const CrossOverSaleCountdown = () => {
  const secondsRemaining = useSecondsUntilSaleEnds();

  if (!isDefined(secondsRemaining) || secondsRemaining === 0) return null;

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-0.5 text-xs font-semibold text-gray-200">
      <Clock className="size-3.5 text-cyan-300" />
      <span className="sr-only">Ends in </span>
      <time className="tabular-nums">
        {formatCountdown({ secondsRemaining })}
      </time>
    </span>
  );
};
