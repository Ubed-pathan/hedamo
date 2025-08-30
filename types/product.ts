export type Review = { user: string; rating: number; comment: string };

export type Product = {
  id: number;
  name: string;
  image: string;
  category: string;
  short: string;
  description: string;
  features: string[];
  nutrition: Record<string, string | number>;
  traceability: { origin: string; harvestDate: string; batch: string };
  pricing: { mrp: number; sale?: number; currency: string };
  specs: Record<string, string>;
  reviews: Review[];
};
