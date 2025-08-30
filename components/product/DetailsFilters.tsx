"use client";
import { useMemo, useState } from 'react';
import FeaturesCard from '@/components/cards/FeaturesCard';
import NutritionCard from '@/components/cards/NutritionCard';
import SpecsCard from '@/components/cards/SpecsCard';
import TraceabilityCard from '@/components/cards/TraceabilityCard';
import PriceCard from '@/components/cards/PriceCard';
import ReviewsCard from '@/components/cards/ReviewsCard';
import type { Product } from '@/types/product';

export default function DetailsFilters({ product }: { product: Product }) {
  const sections = [
    { key: 'features', label: 'Features' },
    { key: 'nutrition', label: 'Nutrition' },
    { key: 'specs', label: 'Specs' },
    { key: 'traceability', label: 'Traceability' },
    { key: 'pricing', label: 'Pricing' },
    { key: 'reviews', label: 'Reviews' },
  ] as const;
  const [active, setActive] = useState<string>('all');
  const visible = useMemo(() => active, [active]);
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button
          className={`rounded-full border px-3 py-1 text-sm card-transition ${
            active === 'all'
              ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
              : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-slate-700'
          }`}
          onClick={() => setActive('all')}
        >
          All
        </button>
        {sections.map((s) => (
          <button
            key={s.key}
            className={`rounded-full border px-3 py-1 text-sm card-transition ${
              active === s.key
                ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-slate-700'
            }`}
            onClick={() => setActive(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {(visible === 'all' || visible === 'features') && <FeaturesCard features={product.features} />}
        {(visible === 'all' || visible === 'nutrition') && <NutritionCard nutrition={product.nutrition} />}
        {(visible === 'all' || visible === 'specs') && <SpecsCard specs={product.specs} />}
        {(visible === 'all' || visible === 'traceability') && (
          <TraceabilityCard traceability={product.traceability} />
        )}
        {(visible === 'all' || visible === 'pricing') && <PriceCard pricing={product.pricing} />}
        {(visible === 'all' || visible === 'reviews') && <ReviewsCard reviews={product.reviews} />}
      </div>
    </div>
  );
}
