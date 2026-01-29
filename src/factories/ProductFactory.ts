import { IProductFactory } from "./interfaces";
import { IElectronicProduct } from "../products/interfaces";
import { Laptop, Smartphone, Tablet } from "../products/electronicProducts";

// Базовая фабрика
export abstract class BaseProductFactory implements IProductFactory {
  // Абстрактные методы
  abstract createLaptop(): IElectronicProduct;
  abstract createSmartphone(): IElectronicProduct;
  abstract createTablet(): IElectronicProduct;

  // Общий метод для создания ID
  protected generateId(prefix: string): string {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  // Общий метод для получения бренда
  protected abstract getBrand(): string;
}

// Конкретные фабрики
export class AppleProductFactory extends BaseProductFactory {
  protected getBrand(): string {
    return "Apple";
  }

  createLaptop(): IElectronicProduct {
    return new Laptop(
      this.generateId("apple-macbook"),
      "MacBook Pro",
      1999,
      "Apple laptop with M2 chip",
      this.getBrand(),
      24,
    );
  }

  createSmartphone(): IElectronicProduct {
    return new Smartphone(
      this.generateId("apple-iphone"),
      "iPhone 15",
      999,
      "Latest Apple smartphone",
      this.getBrand(),
      12,
    );
  }

  createTablet(): IElectronicProduct {
    return new Tablet(
      this.generateId("apple-ipad"),
      "iPad Pro",
      1099,
      "Professional Apple tablet",
      this.getBrand(),
      12,
    );
  }
}

export class SamsungProductFactory extends BaseProductFactory {
  protected getBrand(): string {
    return "Samsung";
  }

  createLaptop(): IElectronicProduct {
    return new Laptop(
      this.generateId("samsung-galaxy-book"),
      "Galaxy Book",
      1299,
      "Samsung laptop",
      this.getBrand(),
      24,
    );
  }

  createSmartphone(): IElectronicProduct {
    return new Smartphone(
      this.generateId("samsung-galaxy"),
      "Galaxy S23",
      899,
      "Samsung flagship smartphone",
      this.getBrand(),
      24,
    );
  }

  createTablet(): IElectronicProduct {
    return new Tablet(
      this.generateId("samsung-galaxy-tab"),
      "Galaxy Tab S9",
      849,
      "Samsung tablet",
      this.getBrand(),
      12,
    );
  }
}
