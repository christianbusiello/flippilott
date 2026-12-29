import { createContext } from 'react';
import { Item } from '@/types';

interface ItemsContextValue {
  items: Item[];
  setItems: React.Dispatch<React.SetStateAction<Item[]>>;
}

export const ItemsContext = createContext<ItemsContextValue | null>(null);
