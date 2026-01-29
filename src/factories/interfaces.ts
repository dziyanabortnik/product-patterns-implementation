import { IProduct, IElectronicProduct } from "../products/interfaces";

//Интерфейс фабрики
export interface IProductFactory {
  createLaptop(): IElectronicProduct;
  createSmartphone(): IElectronicProduct;
  createTablet(): IElectronicProduct;
}
