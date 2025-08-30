import Card from '@/components/Card';
import type { Review } from '@/types/product';

export default function ReviewsCard({ reviews }: { reviews: Review[] }) {
  return (
    <Card title="User Reviews">
      <ul className="space-y-3">
        {reviews.map((r, i) => (
          <li key={i} className="rounded-lg border border-gray-100 dark:border-white/10 p-3">
            <div className="flex items-center justify-between">
              <div className="font-medium text-gray-900 dark:text-white">{r.user}</div>
              <div className="text-amber-500" aria-label={`Rating ${r.rating} of 5`}>
                {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
              </div>
            </div>
            <p className="mt-1 text-gray-700 dark:text-gray-300">{r.comment}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
