import { IElectronicProduct } from './interfaces';

//Конкретные классы продуктов
export abstract class ElectronicProduct implements IElectronicProduct {
  constructor(
    public id: string,
    public name: string,
    public price: number,
    public description: string,
    public brand: string,
    public warrantyMonths: number
  ) {}

  abstract getDetails(): string;
}

export class Laptop extends ElectronicProduct {
  getDetails(): string {
    return `${this.brand} ${this.name} - Laptop: $${this.price} (${this.warrantyMonths}m warranty)`;
  }
}

export class Smartphone extends ElectronicProduct {
  getDetails(): string {
    return `${this.brand} ${this.name} - Smartphone: $${this.price} (${this.warrantyMonths}m warranty)`;
  }
}

export class Tablet extends ElectronicProduct {
  getDetails(): string {
    return `${this.brand} ${this.name} - Tablet: $${this.price} (${this.warrantyMonths}m warranty)`;
  }
}