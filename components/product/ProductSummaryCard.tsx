import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types/product';

export default function ProductSummaryCard({ product }: { product: Product }) {
  return (
    <Link
  href={`/product/${product.id}`}
  className="group block overflow-hidden rounded-xl bg-white/90 dark:bg-white/5 shadow-card border border-gray-100/80 dark:border-white/10 card-transition hover:-translate-y-0.5 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-brand-500/50"
      aria-label={`View details for ${product.name}`}
    >
      <div className="relative h-48 w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 400px, 100vw"
          className="object-cover card-transition group-hover:scale-[1.02]"
          priority
        />
      </div>
      <div className="p-4">
        <div className="text-sm text-brand-700">{product.category}</div>
        <h3 className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-gray-600 dark:text-gray-300">{product.short}</p>
        <div className="mt-3 inline-flex items-center gap-2 text-brand-600">
          <span className="font-medium">Know More</span>
          <span aria-hidden>→</span>
        </div>
      </div>
    </Link>
  );
}
