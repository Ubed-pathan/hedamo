import Card from '@/components/Card';

function toTitle(text: string) {
  return text.replace(/(^|_|-|\s)([a-z])/g, (_, p1, p2) => `${p1 ? ' ' : ''}${p2.toUpperCase()}`);
}

export default function SpecsCard({ specs }: { specs: Record<string, string> }) {
  return (
    <Card title="Specifications">
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {Object.entries(specs).map(([k, v]) => {
          const values = typeof v === 'string' ? v.split(',').map((s) => s.trim()).filter(Boolean) : [];
          const isList = values.length > 1;
          return (
            <div key={k} className="rounded-lg bg-gray-50 dark:bg-white/5 px-3 py-3">
              <dt className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                {toTitle(k)}
              </dt>
              <dd className="mt-1">
                {isList ? (
                  <div className="flex flex-wrap gap-1.5">
                    {values.map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-full border border-brand-100/60 dark:border-white/10 bg-brand-50 dark:bg-white/10 px-2 py-0.5 text-xs text-brand-700 dark:text-brand-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="font-medium text-gray-900 dark:text-white break-words">{v}</span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </Card>
  );
}
