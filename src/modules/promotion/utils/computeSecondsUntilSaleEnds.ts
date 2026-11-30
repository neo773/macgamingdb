import { CROSSOVER_SALE } from '@/modules/promotion/constants/CROSSOVER_SALE';

const MILLISECONDS_PER_SECOND = 1000;

export const computeSecondsUntilSaleEnds = () =>
  Math.max(
    0,
    Math.ceil((CROSSOVER_SALE.endsAt - Date.now()) / MILLISECONDS_PER_SECOND),
  );
