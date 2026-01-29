import { ISortingStrategy } from './interfaces';
import { IProduct } from '../products/interfaces';
import { PriceSortingStrategy } from './SortingStrategies';

//Контекст для стратегии
export class SortingContext {
  private strategy: ISortingStrategy;

  constructor(strategy: ISortingStrategy = new PriceSortingStrategy()) {
    this.strategy = strategy;
  }

  setStrategy(strategy: ISortingStrategy): void {
    this.strategy = strategy;
  }

  sortProducts(products: IProduct[]): IProduct[] {
    return this.strategy.sort(products);
  }
}