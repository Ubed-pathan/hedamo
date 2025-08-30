import Image from 'next/image';
import type { Product } from '@/types/product';
import Card from '@/components/Card';

export default function ProductDetailHeader({ product }: { product: Product }) {
  return (
    <Card className="p-0 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-0">
        <div className="relative h-64 md:h-80">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="p-6 lg:p-8">
          <div className="text-sm text-brand-700">{product.category}</div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {product.name}
          </h1>
          <p className="mt-2 text-gray-700 dark:text-gray-300 leading-relaxed">{product.description}</p>
          <div className="mt-4 inline-flex items-center gap-2 text-brand-600">
            <span className="font-medium">Explore details</span>
            <span aria-hidden>→</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
