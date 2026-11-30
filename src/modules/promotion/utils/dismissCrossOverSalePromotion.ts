import { type CrossOverSalePromotionParams } from '@/modules/promotion/types/CrossOverSalePromotionParams';

export const dismissCrossOverSalePromotion = ({
  dismissedStorageKey,
}: CrossOverSalePromotionParams) => {
  try {
    localStorage.setItem(dismissedStorageKey, 'true');
  } finally {
    window.dispatchEvent(
      new StorageEvent('storage', { key: dismissedStorageKey }),
    );
  }
};
