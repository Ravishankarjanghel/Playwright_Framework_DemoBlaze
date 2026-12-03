import {Page, Locator} from "playwright";
import {test,expect} from "@playwright/test"
import * as allure from "allure-js-commons"
import { screenshotUtil } from "../utility/screenshotUtil";
import { alertUtil } from "../utility/alertUtil";

export class dashboardPage{
    //Locators
    homeOption:Locator;
    contactOption:Locator;
    aboutUsOption:Locator;
    logInOption:Locator;
    cartOption:Locator;
    signUpOption:Locator;
    logo:Locator;
    contactEmailTextbox:Locator;
    contactNameTextbox:Locator;
    contactMessageTextBox:Locator;
    contactCloseButton:Locator;
    contactSendEmailButton:Locator;
    contactNewMessageLabel:Locator;
    loginLabel:Locator;
    loginUsernameTextbox:Locator;
    loginPasswordTextbox:Locator;
    loginCloseButton:Locator;
    loginButton:Locator;
    signupLabel:Locator;
    signupUsernameTextbox:Locator;
    signupPasswordTextbox:Locator;
    signupCloseButton:Locator;
    signupButton:Locator;
    logoutOption:Locator;
    welcomeUsername:Locator;

    //other Objects
    page:Page;
    takeScreenshot:screenshotUtil;
    alert:alertUtil;

    constructor(page:Page){
        this.page = page;
        this.takeScreenshot = new screenshotUtil(page);
        this.alert = new alertUtil(page);

        this.homeOption = page.locator("//a[contains(text(),'Home')]");
        this.contactOption = page.locator("//a[contains(text(),'Home')]");
        this.aboutUsOption = page.locator("//a[contains(text(),'Contact')]");
        this.cartOption = page.locator("//a[contains(text(),'Cart')]");
        this.logInOption = page.locator("//a[contains(text(),'Log in')]");
        this.signUpOption = page.locator("//a[contains(text(),'Sign up')]");
        this.logo = page.locator("//a[contains(text(),'PRODUCT STORE')]");
        
        this.contactNewMessageLabel = page.locator("#exampleModalLabel");
        this.contactEmailTextbox = page.getByLabel("Contact Email:");
        this.contactNameTextbox = page.getByLabel("Contact Name:");
        this.contactMessageTextBox = page.getByLabel("Message:");
        this.contactCloseButton = page.getByRole("button",{name:/Close/}).nth(1);
        this.contactSendEmailButton = page.getByRole("button",{name:/Send message/});

        this.loginLabel = page.locator("#logInModalLabel");
        this.loginUsernameTextbox = page.locator("#loginusername");
        this.loginPasswordTextbox = page.locator("#loginpassword");
        this.loginCloseButton = page.getByRole("button",{name:/Close/}).nth(5);
        this.loginButton = page.getByRole("button",{name:/Log in/});

        this.signupLabel = page.locator("#signInModalLabel");
        this.signupUsernameTextbox = page.locator("#sign-username");
        this.signupPasswordTextbox = page.locator("#sign-password");
        this.signupCloseButton = page.getByRole("button",{name:/Close/}).nth(3);
        this.signupButton = page.getByRole("button",{name:/Sign up/});

        this.logoutOption = page.locator("#logout2");
        this.welcomeUsername = page.locator("#nameofuser");
    }
    
    //Navigate to Home Page.
    async goToHome(){
        await allure.step("Navigate to Home Page.",async()=>{
            await this.homeOption.click();
            await this.homeOption.waitFor();
            await this.takeScreenshot.takescreenshot("Navigated_to_Home_Page");
        })
    }

    //Navigate to contact Page.
    async goToContact(){
        await allure.step("Navigate to Contact Page.",async()=>{
            await this.contactOption.click();
            await this.takeScreenshot.takescreenshot("Navigated_to_Contact_Page");
        })
    }

    //Navigate to About Us Page.
    async goToAboutUs(){
        await allure.step("Navigate to About Us Page.",async()=>{
            await this.aboutUsOption.click();
            await this.takeScreenshot.takescreenshot("Navigated_to_About_us_Page");
        })
    }

    //Navigate to Login Page.
    async goToLogIn(){
        await allure.step("Navigate to Login Page.",async()=>{
            await this.logInOption.click();
            await this.loginUsernameTextbox.waitFor();
            await this.takeScreenshot.takescreenshot("Navigated_to_Login_Page");
        })
    }

    //Navigate to Cart Page.
    async goToCart(){
        await allure.step("Navigate to Cart Page.",async()=>{
            await this.cartOption.click();
            await this.takeScreenshot.takescreenshot("Navigated_to_Cart_Page");
        })
    }

    //Navigate to Sign Up Page.
    async goToSignUp(){
        await allure.step("Navigate to Sign Up Page.",async()=>{
            await this.signUpOption.click();
            await this.signupUsernameTextbox.waitFor();
            await this.takeScreenshot.takescreenshot("Navigated_to_Sign_up_Page");
        })
    }

    async signUpNewAccount(username:string,password:string):Promise<string>{
        const message = await allure.step(`Sign up with new Account: ${username}`,async():Promise<string>=>{
            await this.goToSignUp();
            await this.page.waitForTimeout(2000);
            await this.signupUsernameTextbox.clear();
            await this.signupUsernameTextbox.pressSequentially(username);
            await this.signupPasswordTextbox.clear();
            await this.signupPasswordTextbox.pressSequentially(password);
            const alertMessagePromise = this.alert.handleAlertGetAlertMessageAccept();
            //const alertMessagePromise = this.alert.handleAlertGetAlertMessageAccept1(); // here I have called dialog event with 'on'
            await this.signupButton.click();
            let alertMessage = await alertMessagePromise;
            return alertMessage;
        })
        return message;
    }

    async loginAccount(username:string,password:string){
        await allure.step(`Log in with new Account: ${username}`,async()=>{
            await this.goToLogIn();
            await this.page.waitForTimeout(2000);
            await this.loginUsernameTextbox.clear();
            await this.loginUsernameTextbox.pressSequentially(username);
            await this.takeScreenshot.takescreenshot("Username_entered")
            await this.loginPasswordTextbox.clear();
            await this.loginPasswordTextbox.pressSequentially(password);
            await this.takeScreenshot.takescreenshot("Password_entered")
            await this.loginButton.click();
        })
        
    }
}