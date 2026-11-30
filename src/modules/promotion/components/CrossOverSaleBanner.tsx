'use client';

import { X } from 'lucide-react';
import { Picture } from 'macgamingdb-ui/display/Picture';
import { trackEvent } from '@/modules/analytics/utils/trackEvent';
import { CROSSOVER_SALE } from '@/modules/promotion/constants/CROSSOVER_SALE';
import { CrossOverSaleCountdown } from '@/modules/promotion/components/CrossOverSaleCountdown';
import { useIsCrossOverSalePromotionVisible } from '@/modules/promotion/hooks/useIsCrossOverSalePromotionVisible';
import { dismissCrossOverSalePromotion } from '@/modules/promotion/utils/dismissCrossOverSalePromotion';

const dismissBanner = () => {
  dismissCrossOverSalePromotion({
    dismissedStorageKey: CROSSOVER_SALE.bannerDismissedStorageKey,
  });
};

const handleDealClick = () => {
  trackEvent({ name: 'crossover-sale-click', data: { source: 'banner' } });
};

export const CrossOverSaleBanner = () => {
  const isVisible = useIsCrossOverSalePromotionVisible({
    dismissedStorageKey: CROSSOVER_SALE.bannerDismissedStorageKey,
  });

  if (!isVisible) return null;

  return (
    <div className="sticky top-0 z-40 border-b border-cyan-300/20 bg-[#0b0d0e]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 py-2 pr-10 pl-4 text-sm">
        <Picture
          src="/images/crossover.png"
          alt="CrossOver"
          className="size-6 shrink-0 rounded-md"
        />
        <p className="text-gray-300">
          <span className="font-semibold text-cyan-300">
            75% off<span className="hidden sm:inline"> CrossOver</span>
          </span>
          <span className="hidden sm:inline">
            {' '}
            · Unlock {CROSSOVER_SALE.playableGameCount}+ Windows games on your
            Mac
          </span>
        </p>
        <CrossOverSaleCountdown />
        <a
          href={CROSSOVER_SALE.storeUrl}
          target="_blank"
          rel="noopener sponsored"
          onClick={handleDealClick}
          className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-black transition-colors hover:bg-cyan-100"
        >
          Get deal
        </a>
      </div>
      <button
        type="button"
        aria-label="Dismiss CrossOver sale banner"
        onClick={dismissBanner}
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-gray-500 transition-colors hover:text-white"
      >
        <X className="size-4" />
      </button>
    </div>
  );
};
