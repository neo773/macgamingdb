import { describe, expect, it } from 'vitest';
import { formatCountdown } from '@/modules/promotion/utils/formatCountdown';

describe('formatCountdown', () => {
  it('should pad hours, minutes and seconds when each is a single digit', () => {
    const secondsRemaining = 3600 * 5 + 60 * 4 + 3;

    const countdown = formatCountdown({ secondsRemaining });

    expect(countdown).toBe('05:04:03');
  });

  it('should show more than a day as hours when the sale is over 24h away', () => {
    const secondsRemaining = 3600 * 26 + 60 * 30;

    const countdown = formatCountdown({ secondsRemaining });

    expect(countdown).toBe('26:30:00');
  });

  it('should show all zeros when no time remains', () => {
    const countdown = formatCountdown({ secondsRemaining: 0 });

    expect(countdown).toBe('00:00:00');
  });
});
