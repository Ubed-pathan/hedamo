import Card from '@/components/Card';

export default function PriceCard({ pricing }: { pricing: { mrp: number; sale?: number; currency: string } }) {
  const price = pricing.sale ?? pricing.mrp;
  const showSale = pricing.sale && pricing.sale < pricing.mrp;
  return (
    <Card title="Pricing">
      <div className="flex items-end gap-3">
        <div className="text-3xl font-bold text-gray-900 dark:text-white">
          {pricing.currency} {price.toFixed(2)}
        </div>
        {showSale && (
          <div className="text-sm text-gray-500 dark:text-gray-400 line-through">
            {pricing.currency} {pricing.mrp.toFixed(2)}
          </div>
        )}
      </div>
    </Card>
  );
}
