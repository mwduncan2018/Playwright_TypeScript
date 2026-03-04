import { test, expect } from '@playwright/test';
import { Pages } from '../pages/AllPages';


test.describe('Duncan Safe App - Contact', () => {

    test('Verify Footer Text: (Duncan Safe Product!)', async ({ page }) => {
        const app = new Pages(page);
        const expectedFooterText = "Duncan Safe Product";

        await test.step('The Contact page is viewed', async () => {
            await app.navbar.goToHome();
            await app.navbar.goToContact();
        });

        await test.step('The expected text should display in the footer', async () => {
            const actualText = await app.contact.getFooterText();
            expect(actualText).toContain(expectedFooterText);
        });
    });

    test('Verify GitHub Link', async ({ page }) => {
        const app = new Pages(page);
        const expectedUrl = "https://github.com/mwduncan2018";

        await test.step('The Contact page is viewed', async () => {
            await app.navbar.goToHome();
            await app.navbar.goToContact();
        });

        await test.step('A GitHub link should be provided', async () => {
            const href = await app.contact.getGithubHref();
            expect(href).toContain(expectedUrl);
        });
    });

    const skills = [
        "SpecFlow", "Cucumber", "Selenium", "Appium", "Docker", "Eggplant", "Python",
        "C#", "pytest-bdd", "Java", "Cypress", "Playwright", "TypeScript"
    ];
    for (const skill of skills) {
        test(`Verify Skill Listed: ${skill}`, async ({ page }) => {
            const app = new Pages(page);

            await test.step('The Contact page is viewed', async () => {
                await app.navbar.goToHome();
                await app.navbar.goToContact();
            });

            await test.step(`The skill '${skill}' should be listed`, async () => {
                const allSkills = await app.contact.getAllSkills();
                expect(allSkills).toContain(skill);
            });
        });
    }
});