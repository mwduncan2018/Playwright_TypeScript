import { test, expect } from '@playwright/test';
import { EntryModel } from '../models/EntryModel';
import { ProductModel } from '../models/ProductModel';
import { Pages } from '../pages/AllPages';


test.describe('Duncan Safe App - Standard Matching', () => {

    const fullMatchData = [
        { pm: "Porsche", pmo: "Cayenne", em: "Porsche", emo: "Cayenne" },
        { pm: "Porsche", pmo: "Boxster", em: "Porsche", emo: "Boxster" },
    ];
    for (const data of fullMatchData) {
        test(`Product: ${data.pm} ${data.pmo}, Model: ${data.em} ${data.emo}`, async ({ page }) => {
            const app = new Pages(page);
            const product: ProductModel = { manufacturer: data.pm, model: data.pmo, price: 50000, numberInStock: 1 };
            const entry: EntryModel = { manufacturer: data.em, model: data.emo };

            await test.step(`A product is added: ${data.pm} ${data.pmo}`, async () => {
                await app.navbar.goToHome();
                await app.navbar.goToProductList();
                await app.products.addNewProduct();
                await app.productAdd.addProduct(product);
            });

            await test.step(`An entry is added to watch list: ${data.em} ${data.emo}`, async () => {
                await app.navbar.goToWatchList();
                await app.watchlist.addNewEntry();
                await app.watchlistAdd.addEntry(entry);
            });

            await test.step("Standard matching is confirmed", async () => {
                await app.navbar.goToProductList();
                const isMatch = await app.products.isProductAMatch(product);
                expect(isMatch).toBe(true);
            });
        });
    }

    const mismatchData = [
        { pm: "Porsche", pmo: "911", em: "Toyota", emo: "Corolla", title: "No Match" },
        { pm: "Porsche", pmo: "Cayman", em: "Toyota", emo: "Camry", title: "No Match" },
        { pm: "Porsche", pmo: "Taycan", em: "Porsche", emo: "Panamera", title: "Partial Match (Model Mismatch)" },
        { pm: "Toyota", pmo: "Land Cruiser", em: "Toyota", emo: "Supra", title: "Partial Match (Model Mismatch)" },
        { pm: "BMW", pmo: "Sports Car", em: "Tesla", emo: "Sports Car", title: "Partial Match (Manufacturer Mismatch)" },
        { pm: "Honda", pmo: "SUV", em: "General Motors", emo: "SUV", title: "Partial Match (Manufacturer Mismatch)" },
    ];
    for (const data of mismatchData) {
        test(`${data.title} - Product: ${data.pm} ${data.pmo}, Model: ${data.em} ${data.emo}`, async ({ page }) => {
            const app = new Pages(page);
            const product: ProductModel = { manufacturer: data.pm, model: data.pmo, price: 40000, numberInStock: 2 };
            const entry: EntryModel = { manufacturer: data.em, model: data.emo };

            await test.step(`A product is added: ${data.pm} ${data.pmo}`, async () => {
                await app.navbar.goToHome();
                await app.navbar.goToProductList();
                await app.products.addNewProduct();
                await app.productAdd.addProduct(product);
            });

            await test.step(`An entry is added to watch list: ${data.em} ${data.emo}`, async () => {
                await app.navbar.goToWatchList();
                await app.watchlist.addNewEntry();
                await app.watchlistAdd.addEntry(entry);
            });

            await test.step("Verify the product is NOT a match", async () => {
                await app.navbar.goToProductList();
                const isMatch = await app.products.isProductAMatch(product);
                expect(isMatch).toBe(false);
            });
        });
    }
});