import { Item } from '@/types';

function monthsAgoDate(monthsAgo: number, day: number): string {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() - monthsAgo, day).toISOString().slice(0, 10);
}

let seq = 0;
function mk(partial: Pick<Item, 'brand' | 'category' | 'purchasePrice' | 'status'> & Partial<Item>): Item {
  seq += 1;
  return { id: `demo-${seq}`, extraCosts: 0, isDemo: true, size: '', condition: 'good', sellingPrice: 0, soldDate: null, ...partial };
}

export function demoItems(): Item[] {
  seq = 0;
  return [
    mk({ brand: 'Nike', category: 'hoodie', size: 'M', condition: 'good', purchasePrice: 8, sellingPrice: 32, extraCosts: 3, status: 'sold', soldDate: monthsAgoDate(5, 12) }),
    mk({ brand: 'Levi\u2019s', category: 'jeans', size: '32', condition: 'good', purchasePrice: 12, sellingPrice: 45, extraCosts: 4, status: 'sold', soldDate: monthsAgoDate(5, 24) }),
    mk({ brand: 'The North Face', category: 'jacket', size: 'L', condition: 'like_new', purchasePrice: 25, sellingPrice: 85, extraCosts: 5, status: 'sold', soldDate: monthsAgoDate(4, 8) }),
    mk({ brand: 'Adidas', category: 'sneakers', size: '43', condition: 'good', purchasePrice: 18, sellingPrice: 60, extraCosts: 6, status: 'sold', soldDate: monthsAgoDate(4, 20) }),
    mk({ brand: 'Ralph Lauren', category: 'shirt', size: 'M', condition: 'like_new', purchasePrice: 9, sellingPrice: 38, extraCosts: 3, status: 'sold', soldDate: monthsAgoDate(3, 15) }),
    mk({ brand: 'Carhartt', category: 'jacket', size: 'L', condition: 'good', purchasePrice: 22, sellingPrice: 75, extraCosts: 5, status: 'sold', soldDate: monthsAgoDate(3, 27) }),
    mk({ brand: "Levi's", category: 'jeans', size: '34', condition: 'fair', purchasePrice: 7, sellingPrice: 28, extraCosts: 3, status: 'sold', soldDate: monthsAgoDate(2, 10) }),
    mk({ brand: 'Patagonia', category: 'sweater', size: 'M', condition: 'like_new', purchasePrice: 15, sellingPrice: 55, extraCosts: 4, status: 'sold', soldDate: monthsAgoDate(2, 22) }),
    mk({ brand: 'Converse', category: 'sneakers', size: '42', condition: 'good', purchasePrice: 10, sellingPrice: 35, extraCosts: 5, status: 'sold', soldDate: monthsAgoDate(1, 5) }),
    mk({ brand: 'Champion', category: 'hoodie', size: 'S', condition: 'good', purchasePrice: 6, sellingPrice: 26, extraCosts: 3, status: 'sold', soldDate: monthsAgoDate(1, 18) }),
    mk({ brand: "Lululemon", category: 't-shirt', size: 'M', condition: 'like_new', purchasePrice: 8, sellingPrice: 30, extraCosts: 2, status: 'sold', soldDate: monthsAgoDate(0, 3) }),
    mk({ brand: 'Stone Island', category: 'shirt', size: 'L', condition: 'good', purchasePrice: 20, sellingPrice: 70, extraCosts: 4, status: 'sold', soldDate: monthsAgoDate(0, 9) }),
    mk({ brand: 'Nike', category: 't-shirt', size: 'L', condition: 'good', purchasePrice: 5, status: 'available' }),
    mk({ brand: 'Zara', category: 'dress', size: 'S', condition: 'like_new', purchasePrice: 7, status: 'available' }),
    mk({ brand: 'Timberland', category: 'boots', size: '44', condition: 'good', purchasePrice: 24, status: 'available' }),
    mk({ brand: 'Hugo Boss', category: 'shirt', size: 'M', condition: 'like_new', purchasePrice: 14, status: 'available' }),
    mk({ brand: 'Uniqlo', category: 'sweater', size: 'M', condition: 'new', purchasePrice: 9, status: 'available' }),
  ];
}
