import test, { expect } from "@playwright/test";
import { Pages } from "../pages/AllPages";
import { ProductModel } from "../models/ProductModel";


test('add product, not match', async ({ page }) => {
    let app!: Pages;
    let newProduct!: ProductModel;
    
    await test.step('Initialize test data', async () => {
        app = new Pages(page);

        newProduct = {
            manufacturer: 'Duncan',
            model: 'Safe Product',
            price: 150,
            numberInStock: 10
        };
    });

    await app.navbar.goToHome();
    await app.navbar.goToProductList();
    await app.products.addNewProduct();
    await app.productAdd.addProduct(newProduct);
    const isMatch = await app.products.isProductAMatch(newProduct);
    expect(isMatch).toBe(false);
});

test('add product, match', async ({ page }) => {
    const app = new Pages(page);

    const newProduct = {
        manufacturer: 'Apple',
        model: 'MacBook',
        price: 22,
        numberInStock: 12
    };

    await app.navbar.goToHome();
    await app.navbar.goToProductList();
    await app.products.addNewProduct();
    await app.productAdd.addProduct(newProduct);
    const isMatch = await app.products.isProductAMatch(newProduct);
    expect(isMatch).toBe(true);
});