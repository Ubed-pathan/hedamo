import Card from '@/components/Card';

export default function TraceabilityCard({ traceability }: { traceability: { origin: string; harvestDate: string; batch: string } }) {
  return (
    <Card title="Traceability" subtitle="Know your product's journey">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-gray-50 dark:bg-white/5 p-3">
          <div className="text-xs text-gray-500 dark:text-gray-400">Origin</div>
          <div className="font-medium text-gray-900 dark:text-white">{traceability.origin}</div>
        </div>
        <div className="rounded-lg bg-gray-50 dark:bg-white/5 p-3">
          <div className="text-xs text-gray-500 dark:text-gray-400">Harvest</div>
          <div className="font-medium text-gray-900 dark:text-white">{traceability.harvestDate}</div>
        </div>
        <div className="rounded-lg bg-gray-50 dark:bg-white/5 p-3">
          <div className="text-xs text-gray-500 dark:text-gray-400">Batch</div>
          <div className="font-medium text-gray-900 dark:text-white">{traceability.batch}</div>
        </div>
      </div>
    </Card>
  );
}
