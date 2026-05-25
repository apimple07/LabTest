import {Page, Locator} from '@playwright/test'

export default class CartPage{

    readonly page:Page
    readonly deleteBtn: Locator

    constructor (page: Page){
        this.page=page
        this.deleteBtn = page.locator('button:has-text("Delete")')
    }

    async removeProducts(){
        const count = await this.deleteBtn.count()
        for(let i=0; i<count; i++){
            await this.deleteBtn.first().click()
        }
    }



}
