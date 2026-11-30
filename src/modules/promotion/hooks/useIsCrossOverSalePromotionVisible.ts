import { useSyncExternalStore } from 'react';
import { CROSSOVER_SALE } from '@/modules/promotion/constants/CROSSOVER_SALE';
import { type CrossOverSalePromotionParams } from '@/modules/promotion/types/CrossOverSalePromotionParams';

const subscribe = (callback: () => void) => {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
};

const getServerSnapshot = () => false;

export const useIsCrossOverSalePromotionVisible = ({
  dismissedStorageKey,
}: CrossOverSalePromotionParams) => {
  const getSnapshot = () => {
    const isSaleOver = Date.now() >= CROSSOVER_SALE.endsAt;
    if (isSaleOver) return false;
    return localStorage.getItem(dismissedStorageKey) !== 'true';
  };

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};
