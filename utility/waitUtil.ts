import {Page, Locator} from "playwright"
import * as allure from "allure-js-commons"

export class waitUtil{
    page:Page;
    constructor(page:Page){
        this.page = page;
    }
    
    //wait for locator
    async waitForLocator(locator:Locator){
        await locator.waitFor({timeout:30000});
    }
}