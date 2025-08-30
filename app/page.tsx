import products from '@/data/products.json';
import ProductGrid from '@/components/product/ProductGrid';

export default function HomePage() {
  return (
    <div>
      <section className="mb-6">
  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Product Showcase</h1>
  <p className="text-gray-600 dark:text-gray-300">Click a product to explore details in modular cards.</p>
      </section>
      <ProductGrid products={products as any} />
    </div>
  );
}
