import { useSyncExternalStore } from 'react';
import { computeSecondsUntilSaleEnds } from '@/modules/promotion/utils/computeSecondsUntilSaleEnds';

const TICK_INTERVAL_MILLISECONDS = 1000;

const subscribe = (callback: () => void) => {
  const intervalId = window.setInterval(callback, TICK_INTERVAL_MILLISECONDS);
  return () => window.clearInterval(intervalId);
};

const getServerSnapshot = () => undefined;

export const useSecondsUntilSaleEnds = () =>
  useSyncExternalStore(
    subscribe,
    computeSecondsUntilSaleEnds,
    getServerSnapshot,
  );
