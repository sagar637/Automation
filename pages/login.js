import { test, expect } from '@playwright/test';
import { userinfomation } from '../data/user';

export class Loginpage {

    constructor(page) {
        this.page = page,
            this.username = page.locator('#user-name'),
            this.password = page.locator('#password'),
            this.loginbutton = page.locator('#login-button')

    }

    async gotologinpage(url) {

        await this.page.goto(url);
        await expect(this.page).toHaveTitle("Swag Labs");

    }

    async Login() {

        await this.username.fill(userinfomation.username),
            await this.password.fill(userinfomation.password),
            await this.loginbutton.click()
    }

}