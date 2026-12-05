import type { Promo } from '@/types/promo';
import type { PromoCategory } from '@/utils/promoUtils';
import { PromoListItem } from './PromoListItem';
import ServerEmptyDiscountState from './ServerEmptyDiscountState';

interface PromoListSectionProps {
  promos: Promo[];
  variant: PromoCategory;
  nowMs: number;
  emptyTitle: string;
  emptyDescription: string;
}

export function PromoListSection({
  promos,
  variant,
  nowMs,
  emptyTitle,
  emptyDescription,
}: PromoListSectionProps) {
  if (promos.length === 0) {
    const emptyStateType = variant === 'event' ? 'events' : variant;
    return (
      <ServerEmptyDiscountState
        type={emptyStateType}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {promos.map((promo) => (
        <PromoListItem
          key={promo.id}
          promo={promo}
          variant={variant}
          nowMs={nowMs}
        />
      ))}
    </div>
  );
}
