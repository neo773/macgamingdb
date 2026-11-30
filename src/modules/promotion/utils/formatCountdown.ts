import { splitCountdown } from '@/modules/promotion/utils/splitCountdown';

type FormatCountdownParams = {
  secondsRemaining: number;
};

export const formatCountdown = ({
  secondsRemaining,
}: FormatCountdownParams) => {
  const { hours, minutes, seconds } = splitCountdown({ secondsRemaining });
  return `${hours}:${minutes}:${seconds}`;
};
