import {
  AppleProductFactory,
  SamsungProductFactory,
} from "./factories/ProductFactory";
import { ProductBuilder, ProductDirector } from "./builders/ProductBuilder";
import {
  PriceSortingStrategy,
  NameSortingStrategy,
  ReversePriceSortingStrategy,
} from "./strategies/SortingStrategies";
import { SortingContext } from "./strategies/SortingContext";
import { IProduct } from "./products/interfaces";

class ProductSystemDemo {
  run() {
    console.log("Product System Demo\n");

    //1.Abstract Factory Demo
    console.log("1. Abstract Factory Demo:\n");

    const appleFactory = new AppleProductFactory();
    const samsungFactory = new SamsungProductFactory();

    const appleProducts = [
      appleFactory.createLaptop(),
      appleFactory.createSmartphone(),
      appleFactory.createTablet(),
    ];

    const samsungProducts = [
      samsungFactory.createLaptop(),
      samsungFactory.createSmartphone(),
      samsungFactory.createTablet(),
    ];

    console.log("Apple Products:");
    appleProducts.forEach((p) => console.log(`  ${p.getDetails()}`));

    console.log("Samsung Products:");
    samsungProducts.forEach((p) => console.log(`  ${p.getDetails()}`));

    //2.Builder Demo
    console.log("2. Builder Pattern Demo:\n");

    const builder = new ProductBuilder();
    const director = new ProductDirector(builder);

    // Сборка стандартной конфигурации через директора
    const gamingLaptop = director.buildGamingLaptop();
    const budgetPhone = director.buildBudgetPhone();

    // Кастомная сборка через строителя
    const customProduct = builder
      .setName("Custom Workstation")
      .setPrice(3499)
      .setDescription("Professional workstation for developers")
      .setBrand("Dell")
      .setWarranty(48)
      .build();

    console.log("Built Products:");
    console.log(`  ${gamingLaptop.getDetails()}`);
    console.log(`  ${budgetPhone.getDetails()}`);
    console.log(`  ${customProduct.getDetails()}`);

    // 3.Strategy Demo
    console.log("3. Strategy Pattern Demo:\n");

    // Собираем все продукты
    const allProducts: IProduct[] = [
      ...appleProducts,
      ...samsungProducts,
      gamingLaptop,
      budgetPhone,
      customProduct,
    ];

    const sortingContext = new SortingContext();

    // Сортировка по цене (по возрастанию)
    sortingContext.setStrategy(new PriceSortingStrategy());
    const priceSorted = sortingContext.sortProducts(allProducts);

    console.log("Sorted by Price (Ascending):");
    priceSorted.forEach((p, i) => {
      console.log(`  ${i + 1}. ${p.name}: $${p.price}`);
    });

    // Сортировка по имени
    sortingContext.setStrategy(new NameSortingStrategy());
    const nameSorted = sortingContext.sortProducts(allProducts);

    console.log("Sorted by Name:");
    nameSorted.forEach((p, i) => {
      console.log(`  ${i + 1}. ${p.name}`);
    });

    // Сортировка по цене (по убыванию)
    sortingContext.setStrategy(new ReversePriceSortingStrategy());
    const reversePriceSorted = sortingContext.sortProducts(allProducts);

    console.log("Sorted by Price (Descending):");
    reversePriceSorted.forEach((p, i) => {
      console.log(`  ${i + 1}. ${p.name}: $${p.price}`);
    });

    console.log("\nDemo Complete");
  }
}

// Запуск демо
const demo = new ProductSystemDemo();
demo.run();
