"use client";
import { useMemo, useState } from 'react';
import type { Product } from '@/types/product';
import ProductSummaryCard from './ProductSummaryCard';

export default function ProductGrid({ products }: { products: Product[] }) {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return products;
    return products.filter((p) =>
      [p.name, p.category, p.short, p.description]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  }, [q, products]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Browse</h2>
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products..."
            className="w-72 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 px-3 py-2 pl-9 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
          <span className="pointer-events-none absolute left-3 top-2.5 text-gray-400">🔎</span>
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProductSummaryCard key={p.id} product={p} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-sm text-gray-500">No products match your search.</div>
        )}
      </div>
    </div>
  );
}
