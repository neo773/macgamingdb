import { useSyncExternalStore } from 'react';
import { computeSecondsUntilSaleEnds } from '@/modules/promotion/utils/computeSecondsUntilSaleEnds';
import { type CrossOverSalePromotionParams } from '@/modules/promotion/types/CrossOverSalePromotionParams';

const SALE_END_CHECK_INTERVAL_MILLISECONDS = 1000;

const subscribe = (callback: () => void) => {
  window.addEventListener('storage', callback);
  const intervalId = window.setInterval(
    callback,
    SALE_END_CHECK_INTERVAL_MILLISECONDS,
  );
  return () => {
    window.removeEventListener('storage', callback);
    window.clearInterval(intervalId);
  };
};

const getServerSnapshot = () => false;

export const useIsCrossOverSalePromotionVisible = ({
  dismissedStorageKey,
}: CrossOverSalePromotionParams) => {
  const getSnapshot = () => {
    const isSaleOver = computeSecondsUntilSaleEnds() === 0;
    if (isSaleOver) return false;
    return localStorage.getItem(dismissedStorageKey) !== 'true';
  };

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};
