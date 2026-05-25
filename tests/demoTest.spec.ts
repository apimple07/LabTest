import{test, expect,Locator} from '@playwright/test';

import HomePage from '../pages/HomePage';

import CartPage from '../pages/CartPage';

test('Add and Remove Product', async ({page})=>{

    const home = new HomePage(page)
    const cart = new CartPage(page)

    await page.goto('/');

    await home.addProduct1()
    await home.addproduct2()
    await home.addproduct3()

    await home.openCart()

    await expect(page).toHaveURL(/checkout/)
    await page.waitForTimeout(5000);


    await cart.removeProducts()

    await page.waitForTimeout(5000);
    
})