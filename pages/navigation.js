import { test, expect } from '@playwright/test';
import { urls } from '../urls/urls';

export class Navigationinventory {

    constructor(page) {
        this.page = page;



    }

    async gotonavigation(navurl) {

        await this.page.goto(urls.Inventorypage);
        await expect(this.page).toHaveURL(urls.Inventorypage);

    }
}