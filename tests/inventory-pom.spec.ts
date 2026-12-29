import { test, expect } from '@playwright/test'
import { InventoryPage } from '../pages/InventoryPage'
import { SauceLoginPage } from '../pages/SauceLoginPage'

test(' User should login and add a product to the cart', async ({ page }) => {
    const loginPage = new SauceLoginPage(page)
    const inventoryPage = new InventoryPage(page)

    await loginPage.goToLogin()
    await loginPage.login('standard_user', 'secret_sauce')

    await expect(inventoryPage.title).toHaveText('Products')

    await inventoryPage.addProduct('Sauce Labs Backpack')

    await expect(inventoryPage.cartBadge).toHaveText('1')

    await inventoryPage.goToCart()

})



