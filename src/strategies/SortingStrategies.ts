import { ISortingStrategy } from './interfaces';
import { IProduct } from '../products/interfaces';

// Конкретные стратегии
export class PriceSortingStrategy implements ISortingStrategy {
  sort(products: IProduct[]): IProduct[] {
    return [...products].sort((a, b) => a.price - b.price);
  }
}

export class NameSortingStrategy implements ISortingStrategy {
  sort(products: IProduct[]): IProduct[] {
    return [...products].sort((a, b) => a.name.localeCompare(b.name));
  }
}

export class ReversePriceSortingStrategy implements ISortingStrategy {
  sort(products: IProduct[]): IProduct[] {
    return [...products].sort((a, b) => b.price - a.price);
  }
}