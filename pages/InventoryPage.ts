import { Page , Locator } from '@playwright/test'

export class InventoryPage {
    readonly title: Locator
    readonly cartBadge: Locator
    readonly cartLink: Locator

    constructor (private readonly page: Page) {
        this.title = page.locator('.title')
        this.cartBadge = page.locator('.shopping_cart_badge')
        this.cartLink = page.locator('.shopping_cart_link')
    }

    async addProduct(productName: string) {
        await this.page.locator('.inventory_item_description')
        .filter({hasText: productName})
        .getByRole('button', {name: 'Add to cart'})
        .click()
    }

    async goToCart() {
        await this.cartLink.click()
    }
}