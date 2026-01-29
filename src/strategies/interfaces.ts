import { IProduct } from '../products/interfaces';

// Интерфейс стратегии
export interface ISortingStrategy {
  sort(products: IProduct[]): IProduct[];
}