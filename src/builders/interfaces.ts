import { IProduct } from "../products/interfaces";

// Интерфейс строителя
export interface IProductBuilder {
  reset(): void;
  setName(name: string): IProductBuilder;
  setPrice(price: number): IProductBuilder;
  setDescription(description: string): IProductBuilder;
  setWarranty(months: number): IProductBuilder;
  setBrand(brand: string): IProductBuilder;
  build(): IProduct;
}
