import Card from '@/components/Card';

export default function NutritionCard({ nutrition }: { nutrition: Record<string, string | number> }) {
  return (
    <Card title="Nutrition">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(nutrition).map(([k, v]) => (
          <div key={k} className="rounded-lg border border-gray-100 dark:border-white/10 bg-white dark:bg-white/5 p-3 text-center">
            <div className="text-xs uppercase text-gray-500 dark:text-gray-400">{k}</div>
            <div className="text-lg font-semibold text-gray-900 dark:text-white">{v}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
