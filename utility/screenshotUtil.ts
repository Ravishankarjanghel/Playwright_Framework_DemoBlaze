import {Page, Locator} from "playwright"
import * as allure from "allure-js-commons"

export class screenshotUtil{
    page:Page;

    constructor(page:Page){
        this.page = page;
    }

    //screenshot for focused page.
    async takescreenshot(message:string){
        const screenshot = await this.page.screenshot();
        await allure.attachment(message,screenshot,"image/png")
    }

    //screenshot for locator.
    async elementScreenshot(message:string,element:Locator){
        const screenshot = await element.screenshot();
        await allure.attachment(message,screenshot,"image/png")
    }

    //screenshot for full page.
    async fullPageScreenshot(message:string){
        const screenshot = await this.page.screenshot({
            fullPage:true
        }
        );
        await allure.attachment(message,screenshot,"image/png")
    }
}