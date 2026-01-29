import {
  AppleProductFactory,
  SamsungProductFactory,
} from "../src/factories/ProductFactory";
import {
  ProductBuilder,
  ProductDirector,
} from "../src/builders/ProductBuilder";
import {
  PriceSortingStrategy,
  NameSortingStrategy,
  ReversePriceSortingStrategy,
} from "../src/strategies/SortingStrategies";
import { SortingContext } from "../src/strategies/SortingContext";
import { IProduct, IElectronicProduct } from "../src/products/interfaces";

describe("Product System Tests", () => {
  // Abstract Factory Tests
  describe("Abstract Factory Pattern", () => {
    test("AppleFactory creates Apple products with correct brand", () => {
      const factory = new AppleProductFactory();
      const laptop = factory.createLaptop();
      const phone = factory.createSmartphone();
      const tablet = factory.createTablet();

      // Приводим к IElectronicProduct для доступа к brand
      expect((laptop as IElectronicProduct).brand).toBe("Apple");
      expect((phone as IElectronicProduct).brand).toBe("Apple");
      expect((tablet as IElectronicProduct).brand).toBe("Apple");
    });

    test("SamsungFactory creates Samsung products with correct brand", () => {
      const factory = new SamsungProductFactory();
      const laptop = factory.createLaptop();
      const phone = factory.createSmartphone();
      const tablet = factory.createTablet();

      expect((laptop as IElectronicProduct).brand).toBe("Samsung");
      expect((phone as IElectronicProduct).brand).toBe("Samsung");
      expect((tablet as IElectronicProduct).brand).toBe("Samsung");
    });

    test("Apple products are more expensive than Samsung counterparts", () => {
      const appleFactory = new AppleProductFactory();
      const samsungFactory = new SamsungProductFactory();

      const appleLaptop = appleFactory.createLaptop();
      const samsungLaptop = samsungFactory.createLaptop();

      expect(appleLaptop.price).toBeGreaterThan(samsungLaptop.price);
    });
  });

  // Builder Pattern Tests
  describe("Builder Pattern", () => {
    let builder: ProductBuilder;

    beforeEach(() => {
      builder = new ProductBuilder();
    });

    test("Builder creates product with custom name", () => {
      const product = builder.setName("Test Product").setPrice(999).build();

      expect(product.name).toBe("Test Product");
      expect(product.price).toBe(999);
    });

    test("Builder resets after building", () => {
      const product1 = builder.setName("First Product").setPrice(1000).build();

      // После build() builder сбрасывается
      const product2 = builder
        .setName("Second Product") // Начинаем с чистого листа
        .build();

      expect(product1.name).toBe("First Product");
      expect(product2.name).toBe("Second Product");
      expect(product2.price).toBe(0); // Дефолтная цена после reset()
    });

    test("Director creates predefined configurations", () => {
      const director = new ProductDirector(builder);

      const gamingLaptop = director.buildGamingLaptop();
      const budgetPhone = director.buildBudgetPhone();

      expect(gamingLaptop.name).toBe("Ultra Gaming Laptop");
      expect((gamingLaptop as IElectronicProduct).brand).toBe("ASUS");
      expect(gamingLaptop.price).toBe(2499);

      expect(budgetPhone.name).toBe("Budget Smartphone");
      expect((budgetPhone as IElectronicProduct).brand).toBe("Xiaomi");
      expect(budgetPhone.price).toBe(299);
    });

    test("Builder can create product with partial configuration", () => {
      const product = builder.setName("Simple Product").setPrice(500).build(); // Без установки бренда и гарантии

      expect(product.name).toBe("Simple Product");
      expect(product.price).toBe(500);
      expect((product as IElectronicProduct).brand).toBe("Generic"); // Дефолтное значение
      expect(product.description).toBe("No description"); // Дефолтное значение
    });
  });

  // Strategy Pattern Tests
  describe("Strategy Pattern", () => {
    let products: IProduct[];

    beforeEach(() => {
      // Создаем тестовые продукты
      const builder = new ProductBuilder();
      products = [
        builder.setName("Product C").setPrice(300).build(),
        builder.setName("Product A").setPrice(100).build(),
        builder.setName("Product B").setPrice(200).build(),
      ];
    });

    test("PriceSortingStrategy sorts by price ascending", () => {
      const strategy = new PriceSortingStrategy();
      const sorted = strategy.sort(products);

      expect(sorted[0].price).toBe(100);
      expect(sorted[1].price).toBe(200);
      expect(sorted[2].price).toBe(300);
    });

    test("NameSortingStrategy sorts by name alphabetically", () => {
      const strategy = new NameSortingStrategy();
      const sorted = strategy.sort(products);

      expect(sorted[0].name).toBe("Product A");
      expect(sorted[1].name).toBe("Product B");
      expect(sorted[2].name).toBe("Product C");
    });

    test("ReversePriceSortingStrategy sorts by price descending", () => {
      const strategy = new ReversePriceSortingStrategy();
      const sorted = strategy.sort(products);

      expect(sorted[0].price).toBe(300);
      expect(sorted[1].price).toBe(200);
      expect(sorted[2].price).toBe(100);
    });

    test("SortingContext can switch strategies", () => {
      const context = new SortingContext(new PriceSortingStrategy());
      const priceSorted = context.sortProducts(products);

      context.setStrategy(new NameSortingStrategy());
      const nameSorted = context.sortProducts(products);

      expect(priceSorted[0].price).toBe(100); // Сортировка по цене
      expect(nameSorted[0].name).toBe("Product A"); // Сортировка по имени
    });

    test("SortingContext uses PriceSortingStrategy by default", () => {
      const context = new SortingContext(); // Без указания стратегии
      const sorted = context.sortProducts(products);

      expect(sorted[0].price).toBe(100); // Должна использоваться стратегия по цене
    });
  });

  // Integration Tests
  describe("Integration Tests", () => {
    test("Full system workflow", () => {
      // 1. Create factories
      const appleFactory = new AppleProductFactory();
      const samsungFactory = new SamsungProductFactory();

      // 2. Create products via factories
      const appleProducts = [
        appleFactory.createLaptop(),
        appleFactory.createSmartphone(),
      ];

      const samsungProducts = [
        samsungFactory.createSmartphone(),
        samsungFactory.createTablet(),
      ];

      // 3. Create custom products via builder
      const builder = new ProductBuilder();
      const director = new ProductDirector(builder);

      const customProduct = builder
        .setName("Custom Laptop")
        .setPrice(1500)
        .setBrand("CustomBrand")
        .build();

      const gamingLaptop = director.buildGamingLaptop();

      // 4. Combine all products
      const allProducts: IProduct[] = [
        ...appleProducts,
        ...samsungProducts,
        customProduct,
        gamingLaptop,
      ];

      // 5. Sort products
      const sortingContext = new SortingContext(new PriceSortingStrategy());
      const sorted = sortingContext.sortProducts(allProducts);

      // 6. Verify results
      expect(allProducts.length).toBe(6); // 2 apple + 2 samsung + 2 custom
      expect(sorted[0].price).toBeLessThanOrEqual(sorted[1].price); // Sorted ascending

      // Verify product details can be retrieved
      allProducts.forEach((product) => {
        expect(typeof product.getDetails()).toBe("string");
        expect(product.getDetails()).toContain(product.name);
        expect(product.getDetails()).toContain(
          (product as IElectronicProduct).brand,
        );
        expect(product.getDetails()).toContain(product.price.toString());
      });
    });

    test("Products implement IProduct interface correctly", () => {
      const builder = new ProductBuilder();
      const product = builder
        .setName("Test")
        .setPrice(100)
        .setDescription("Test Description")
        .build();

      // Проверяем, что продукт соответствует интерфейсу
      expect(product).toHaveProperty("id");
      expect(product).toHaveProperty("name");
      expect(product).toHaveProperty("price");
      expect(product).toHaveProperty("description");
      expect(product).toHaveProperty("getDetails");
      expect(typeof product.getDetails).toBe("function");
    });
  });
});
