import Card from '@/components/Card';

export default function FeaturesCard({ features }: { features: string[] }) {
  return (
    <Card title="Features">
      <ul className="grid grid-cols-2 gap-2">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2 text-gray-700 dark:text-gray-200">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-500" />
            {f}
          </li>
        ))}
      </ul>
    </Card>
  );
}
