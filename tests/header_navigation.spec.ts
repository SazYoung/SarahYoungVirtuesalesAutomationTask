import { test, expect } from "@playwright/test";
import { Objects } from "../page_objects/objects";

test.describe("Header Navigation", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("/");
    });
    
    test("Homepage should display all header menu links", async ({ page }) => {
        // The code in the line below is repeated in every test, so I would move it into the beforeEach block above to reduce code duplication.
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

// Further tests:
//I noticed that when I was running the tests, I would sometimes see a blank screen after clicking on the header menu links. If further time allowed, I would investigate this and add appropriate waits and assertions to ensure that the page is displayed correctly.
//I would also add tests to verify that the pages are laoded correctly on different browsers and devices


