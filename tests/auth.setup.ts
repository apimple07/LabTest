import { test as setup, expect} from '@playwright/test'

const authFile = 'playwright/.auth/user.json';

setup('login and Save Session', async ({page})=>{

    await page.goto("https://practicesoftwaretesting.com/");

    await page.getByRole('link', {name:'Sign in'}).click();

    await page.locator('#email').fill('abhipimple02@gmail.com');
    await page.locator('#password').fill('Pimple@3412');
    await page.getByRole('button',{name:'Login'}).click();

    await expect (page).toHaveURL('https://practicesoftwaretesting.com/account');

    await page.context().storageState({path:authFile});


});