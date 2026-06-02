import { Locator, Page } from '@playwright/test';

export class Objects {
    readonly homepageHeading: Locator;
    readonly solutionsHeading: Locator;
    readonly featuresHeading: Locator;
    readonly aboutUsHeading: Locator;
    readonly resourcesHeading: Locator;
    readonly solutionsPageHeading: Locator;
    readonly featuresPageHeading: Locator;
    readonly aboutUsPageHeading: Locator;
    readonly resourcesPageHeading: Locator;

    constructor(page: Page) {
        this.homepageHeading = page
          .locator(".color_11.wixui-rich-text__text")
          .getByText(/Enterprise-class publishing software supporting the workflows of world-leading publishers/i);
        this.solutionsHeading = page.locator("#comp-k94af65t0label").getByText(/Solutions/i);
        this.featuresHeading = page.locator("#comp-k94af65t1label").getByText(/Features/i);
        this.aboutUsHeading = page.locator("#comp-k94af65t2label").getByText(/About Us/i);
        this.resourcesHeading = page.locator("#comp-k94af65t3label").getByText(/Resources/i);
        this.solutionsPageHeading = page
          .locator(".color_11.wixui-rich-text__text")
          .getByText(/World-class publishing software,/i);
        this.featuresPageHeading = page
          .locator(".color_11.wixui-rich-text__text")
          .getByText(
            /Cutting edge features giving you complete control of your IP/i,
          );
        this.aboutUsPageHeading = page
            .locator(".wixui-rich-text__text").getByText(/Developing the future of publishing/i);
        this.resourcesPageHeading = page.locator("#comp-mlqocds41").getByText(/Resources/i);
    }

    async navigateToHomepage() {
        await this.homepageHeading.waitFor({ state: 'visible' });
    }

    async verifyHeaderMenuLinks() {
        await this.solutionsHeading.waitFor({ state: 'visible' });
        await this.featuresHeading.waitFor({ state: 'visible' });
        await this.aboutUsHeading.waitFor({ state: 'visible' });
        await this.resourcesHeading.waitFor({ state: 'visible' });
    }
}