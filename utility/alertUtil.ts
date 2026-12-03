import {Page, Locator} from "playwright"
import * as allure from "allure-js-commons"

export class alertUtil{
    page:Page;

    constructor(page:Page){
        this.page = page;
    }

    async handleAlertWithAccept(){
        this.page.once("dialog",async(perform)=>{
            await perform.accept();
        })
    }

    async handleAlertWithDismiss(){
        this.page.once("dialog",async(perform)=>{
            await perform.dismiss();
        })
    }

    async handleAlertGetAlertMessageAccept():Promise<string>{
        const dialog = await this.page.waitForEvent("dialog");
        let alertMessage = await dialog.message();
        await dialog.accept();
        return alertMessage;
    }

    async handleAlertGetAlertMessageAccept1():Promise<string>{
        let alertMessage = "";
        this.page.on("dialog",async perform =>{
            alertMessage = await perform.message();
            await perform.accept();
        })
        return alertMessage;
    }

    async handleAlertGetAlertMessageDismiss():Promise<string>{
        const dialog = await this.page.waitForEvent("dialog");
        let alertMessage = await dialog.message();
        await dialog.dismiss();
        return alertMessage;
    }
}