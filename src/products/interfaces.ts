// Базовый интерфейс продукта
export interface IProduct {
  id: string;
  name: string;
  price: number;
  description: string;
  getDetails(): string;
}

// Интерфейс для продуктов с расширенными возможностями
export interface IElectronicProduct extends IProduct {
  warrantyMonths: number;
  brand: string;
}