import { test, expect } from "@playwright/test";
import { Objects } from "../page_objects/objects";

test.describe("Header Navigation", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("/");
    });
    
    test("Homepage should display all header menu links", async ({ page }) => {
        const objects = new Objects(page);
        await objects.verifyHeaderMenuLinks();
    });

    test("Solutions page navigation", async ({ page }) => {
        const objects = new Objects(page);
        await objects.solutionsHeading.click();
        await expect(page).toHaveURL(/.*solutions/);
        await expect(objects.solutionsPageHeading).toBeVisible();
    });

    test("Features page navigation", async ({ page }) => {
        const objects = new Objects(page);
        await objects.featuresHeading.click();
        await expect(page).toHaveURL(/.*features/);
        await expect(objects.featuresPageHeading).toBeVisible();
    });

    test("About Us page navigation", async ({ page }) => {
        const objects = new Objects(page);
        await objects.aboutUsHeading.click();
        await expect(page).toHaveURL(/.*about-us/);
        await expect(objects.aboutUsPageHeading).toBeVisible();
    });

    test("Resources page navigation", async ({ page }) => {
        const objects = new Objects(page);
        await objects.resourcesHeading.click();
        await expect(page).toHaveURL(/.*resources/);
        await expect(objects.resourcesPageHeading).toBeVisible();
    });

});


