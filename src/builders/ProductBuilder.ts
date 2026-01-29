import { IProductBuilder } from "./interfaces";
import { IProduct, IElectronicProduct } from "../products/interfaces";

// конечный продукт, который строится
class CustomProduct implements IElectronicProduct {
  constructor(
    public id: string,
    public name: string,
    public price: number,
    public description: string,
    public brand: string,
    public warrantyMonths: number,
  ) {}

  getDetails(): string {
    return `${this.brand} ${this.name} - $${this.price} (${this.warrantyMonths} months warranty)`;
  }
}

// основной строитель
export class ProductBuilder implements IProductBuilder {
  private id!: string;
  private name!: string;
  private price!: number;
  private description!: string;
  private brand!: string;
  private warrantyMonths!: number;

  constructor() {
    this.reset(); // Инициализация при создании
  }
  // Сброс к дефолтным значениям
  reset(): void {
    this.id = `product-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    this.name = "Unnamed Product";
    this.price = 0;
    this.description = "No description";
    this.brand = "Generic";
    this.warrantyMonths = 12;
  }

  setName(name: string): IProductBuilder {
    this.name = name;
    return this;
  }

  setPrice(price: number): IProductBuilder {
    this.price = price;
    return this;
  }

  setDescription(description: string): IProductBuilder {
    this.description = description;
    return this;
  }

  setBrand(brand: string): IProductBuilder {
    this.brand = brand;
    return this;
  }

  setWarranty(months: number): IProductBuilder {
    this.warrantyMonths = months;
    return this;
  }
  // Создание финального продукта
  build(): IProduct {
    const product = new CustomProduct(
      this.id,
      this.name,
      this.price,
      this.description,
      this.brand,
      this.warrantyMonths,
    );
    this.reset();
    return product;
  }
}

// содержит готовые "наборы"
export class ProductDirector {
  constructor(private builder: ProductBuilder) {}

  buildGamingLaptop(): IProduct {
    return this.builder
      .setName("Ultra Gaming Laptop")
      .setPrice(2499)
      .setDescription("High-end gaming laptop with RTX 4090")
      .setBrand("ASUS")
      .setWarranty(36)
      .build();
  }

  buildBudgetPhone(): IProduct {
    return this.builder
      .setName("Budget Smartphone")
      .setPrice(299)
      .setDescription("Affordable smartphone for everyday use")
      .setBrand("Xiaomi")
      .setWarranty(12)
      .build();
  }
}
