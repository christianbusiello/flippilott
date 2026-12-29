export type ItemStatus = 'available' | 'sold';
export type Condition = 'new' | 'like_new' | 'good' | 'fair';

export interface Item {
  id: string;
  brand: string;
  category: string;
  size: string;
  condition: Condition;
  purchasePrice: number;
  sellingPrice: number;
  extraCosts: number;
  status: ItemStatus;
  soldDate: string | null;
  isDemo?: boolean;
}

export const CONDITIONS: Condition[] = ['new', 'like_new', 'good', 'fair'];

export const CATEGORIES = ['t-shirt', 'shirt', 'hoodie', 'sweater', 'jacket', 'coat', 'jeans', 'trousers', 'shorts', 'dress', 'skirt', 'sneakers', 'boots', 'bag', 'accessory'] as const;

export function itemCost(it: Item): number {
  return it.purchasePrice + it.extraCosts;
}

export function itemProfit(it: Item): number {
  if (it.status !== 'sold') return 0;
  return it.sellingPrice - itemCost(it);
}
