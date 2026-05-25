import{Page,Locator, expect} from '@playwright/test'

export default class LoginPg{
    readonly page:Page
    readonly cartBtn:Locator

    constructor(page:Page) {
        this.page = page
        this.cartBtn = page.locator('[data-test="nav-cart"]')
    }

    async addProduct1(){
        await this.page.locator('text=Combination Pliers').click()
        await this.page.locator('button:has-text("Add to Cart")').click()
    }

    async addproduct2(){
        await this.page.goto('/')
        await this.page.getByText('Claw Hammer', {exact:true}).click()
        await this.page.locator('button:has-text("Add to Cart")').click()

    }

    async addproduct3(){
        await this.page.goto('/')
        await this.page.locator('text=Slip Joint Pliers').click()
        await this.page.locator('button:has-text("Add to Cart")').click()
        
    }

    async openCart(){
        await this.cartBtn.click()
    }

}

