import products from '@/data/products.json';
import type { Product } from '@/types/product';
import ProductDetailHeader from '@/components/product/ProductDetailHeader';
import DetailsFilters from '@/components/product/DetailsFilters';
import Link from 'next/link';
import { Suspense } from 'react';

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const product = (products as unknown as Product[]).find((p) => p.id === Number(params.id));
  if (!product) {
    return (
      <div className="text-center">
        <p>Product not found.</p>
        <Link href="/" className="text-brand-600 underline">Go back</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ProductDetailHeader product={product} />

      {/* Client filter wrapper */}
      <Suspense>
        <DetailsFilters product={product} />
      </Suspense>

      <div className="pt-2">
        <Link href="/" className="text-brand-600 hover:text-brand-700">← Back to products</Link>
      </div>
    </div>
  );
}

