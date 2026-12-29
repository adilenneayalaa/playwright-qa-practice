import {Page, Locator} from '@playwright/test'

export class SauceLoginPage {
    readonly username: Locator
    readonly password: Locator
    readonly loginButton: Locator

    constructor(private readonly page: Page) {
        this.username = page.locator('#user-name')
        this.password = page.locator('#password')
        this.loginButton = page.locator('.submit-button')
    }

    async goToLogin() {
        await this.page.goto('https://www.saucedemo.com/')
    }

    async login(user: string, pass: string) {
        await this.username.fill(user)
        await this.password.fill(pass)
        await this.loginButton.click()
    }
}
