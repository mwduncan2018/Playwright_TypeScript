import { test, expect } from '@playwright/test';
import { EntryModel } from '../models/EntryModel';
import { ProductModel } from '../models/ProductModel';
import { Pages } from '../pages/AllPages';


test.describe('Duncan Safe App - Fuzzy Matching', () => {

    const matchData = [
        { pm: "Wendys", pmo: "Taco Salad", em: "Wendys", emo: "Taco Salad" },
        { pm: "Wendys", pmo: "Apple Pecan Salad", em: "Wendys", emo: "Apple Pecan Salad" },
        { pm: "Wendys", pmo: "Jalapeno Popper Salad", em: "Wendys", emo: "Jalapeno Popper Salad" },
        { pm: "Wendys", pmo: "Bourbon Bacon Cheeseburger", em: "Wendys", emo: "Bourbon Bacon Cheeseburger" },
    ];
    for (const data of matchData) {
        test(`Product: ${data.pm} ${data.pmo}, Model: ${data.em} ${data.emo}`, async ({ page }) => {
            const app = new Pages(page);
            const product: ProductModel = { manufacturer: data.pm, model: data.pmo, price: 10, numberInStock: 5 };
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

            await test.step("Fuzzy matching is enabled", async () => {
                await app.navbar.goToProductList();
                await app.products.enableFuzzyMatching();
            });

            await test.step("The product should be a standard match", async () => {
                const isMatch = await app.products.isProductAMatch(product);
                expect(isMatch).toBe(true);
            });
        });
    }

    const noMatchData = [
        { pm: "Taco Bell", pmo: "Grilled Cheese Burrito", em: "Burger King", emo: "Impossible Whopper" },
        { pm: "Taco Bell", pmo: "Veggie Burrito Supreme", em: "Burger King", emo: "Texas Double Whopper" },
    ];
    for (const data of noMatchData) {
        test(`No Match - Product: ${data.pm} ${data.pmo}, Model: ${data.em} ${data.emo}`, async ({ page }) => {
            const app = new Pages(page);
            const product: ProductModel = { manufacturer: data.pm, model: data.pmo, price: 10, numberInStock: 5 };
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

            await test.step("Fuzzy matching is enabled", async () => {
                await app.navbar.goToProductList();
                await app.products.enableFuzzyMatching();
            });

            await test.step("The product should not be a match", async () => {
                expect(await app.products.isProductAMatch(product)).toBe(false);
                expect(await app.products.isProductAFuzzyMatch(product)).toBe(false);
            });
        });
    }

    const fuzzyMatchData = [
        { pm: "Burger King", pmo: "Italian Original Chicken", em: "Burger King", emo: "Four nuggets" },
        { pm: "Burger King", pmo: "Spicy Chicken Sandwich", em: "Burger King", emo: "Chicken Deluxe Sandwich" },
        { pm: "Popeyes", pmo: "Chicken Sandwich", em: "Burger King", emo: "Chicken Sandwich" },
        { pm: "McDonalds", pmo: "Hamburger", em: "Sonic", emo: "Hamburger" },
    ];
    for (const data of fuzzyMatchData) {
        test(`Fuzzy Match - Product: ${data.pm} ${data.pmo}, Model: ${data.em} ${data.emo}`, async ({ page }) => {
            const app = new Pages(page);
            const product: ProductModel = { manufacturer: data.pm, model: data.pmo, price: 10, numberInStock: 5 };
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

            await test.step("Fuzzy matching is enabled", async () => {
                await app.navbar.goToProductList();
                await app.products.enableFuzzyMatching();
            });

            await test.step("The product should be a fuzzy match", async () => {
                expect(await app.products.isProductAFuzzyMatch(product)).toBe(true);
            });
        });
    }
});