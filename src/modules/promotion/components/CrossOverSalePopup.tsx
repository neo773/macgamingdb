'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import { Picture } from 'macgamingdb-ui/display/Picture';
import { Button } from 'macgamingdb-ui/input/Button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from 'macgamingdb-ui/feedback/Dialog';
import { trackEvent } from '@/modules/analytics/utils/trackEvent';
import { CROSSOVER_SALE } from '@/modules/promotion/constants/CROSSOVER_SALE';
import { CrossOverSaleCountdownPanel } from '@/modules/promotion/components/CrossOverSaleCountdownPanel';
import { useIsCrossOverSalePromotionVisible } from '@/modules/promotion/hooks/useIsCrossOverSalePromotionVisible';
import { dismissCrossOverSalePromotion } from '@/modules/promotion/utils/dismissCrossOverSalePromotion';

const SELLING_POINTS = [
  `${CROSSOVER_SALE.crossOverPlayablePercent}% of CrossOver reports rate games playable or better`,
  'No Windows license, no virtual machine',
  'Runs on your Mac, no cloud streaming',
];

const dismissPopup = () => {
  dismissCrossOverSalePromotion({
    dismissedStorageKey: CROSSOVER_SALE.popupDismissedStorageKey,
  });
};

export const CrossOverSalePopup = () => {
  const isVisible = useIsCrossOverSalePromotionVisible({
    dismissedStorageKey: CROSSOVER_SALE.popupDismissedStorageKey,
  });

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) return;
    dismissPopup();
  };

  const handleOpenAutoFocus = (event: Event) => {
    event.preventDefault();
  };

  const handleDealClick = () => {
    trackEvent({ name: 'crossover-sale-click', data: { source: 'popup' } });
    dismissPopup();
  };

  return (
    <Dialog open={isVisible} onOpenChange={handleOpenChange}>
      <DialogContent
        onOpenAutoFocus={handleOpenAutoFocus}
        className="max-w-sm gap-0 overflow-hidden rounded-3xl border-cyan-300/35 bg-[#0b0d0e] p-6 sm:max-w-sm"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-cyan-400/10 blur-3xl"
        />
        <div className="relative">
          <div className="mb-4 flex items-center gap-3">
            <Picture
              src="/images/crossover.png"
              alt="CrossOver"
              className="size-14 shrink-0 rounded-2xl shadow-lg shadow-black/60"
            />
            <div>
              <p className="text-sm font-semibold text-white">CrossOver</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Cyber Monday · 75% off
              </p>
            </div>
          </div>

          <DialogTitle className="text-xl leading-snug font-semibold text-white">
            Unlock {CROSSOVER_SALE.playableGameCount}+ Windows games on your Mac
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm text-gray-400">
            Based on real player reports on MacGamingDB.
          </DialogDescription>

          <ul className="mt-4 space-y-2 text-sm text-gray-300">
            {SELLING_POINTS.map((sellingPoint) => (
              <li key={sellingPoint} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-cyan-300" />
                {sellingPoint}
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <CrossOverSaleCountdownPanel />
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <Button size="lg" className="w-full" asChild>
              <a
                href={CROSSOVER_SALE.storeUrl}
                target="_blank"
                rel="noopener sponsored"
                onClick={handleDealClick}
              >
                Get 75% off
                <ArrowUpRight />
              </a>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="w-full"
              onClick={dismissPopup}
            >
              Not now
            </Button>
          </div>

          <p className="mt-4 text-center text-xs text-gray-500">
            *Affiliate link. Supports this site &amp; Mac gaming through
            CodeWeavers&apos; contributions to Wine.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
