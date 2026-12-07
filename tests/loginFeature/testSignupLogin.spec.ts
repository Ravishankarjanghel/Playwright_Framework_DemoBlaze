import {test} from "@playwright/test";
import dotenv from "dotenv"
import { dashboardPage } from "../../pages/dashboardPage";
import { assertionUtility } from "../../utility/assertionUtility";
import { screenshotUtil } from "../../utility/screenshotUtil";
import { commonUtils } from "../../utility/commonUtil";

dotenv.config();

test.beforeEach(async({page})=>{
    await page.goto(process.env.BASE_URL!)
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(2000);
})

test.afterEach(async({page})=>{
    await page.close();
})

test("Login with Harcoded username and Password",{tag:'@regression @all'},async({page})=>{
    const dashboard = new dashboardPage(page);
    const assertions = new assertionUtility();
    const screenshot = new screenshotUtil(page);
    const comUtils = new commonUtils();
    const username = `${comUtils.getUserName()}${comUtils.getRandomNumber()}`;
    const password = comUtils.getPassword();
    const message = await dashboard.signUpNewAccount(username,password);
    await assertions.verifySoftEqual(message, "Sign up successful.", "Verify the alert message");
    await dashboard.loginAccount(username,password)
    await assertions.verifyElementVisible(dashboard.logoutOption, "Verify the Logout Link is visible");
    await assertions.verifyElementVisible(dashboard.welcomeUsername, "Verify the welcomeUsername Text is visible");
    await assertions.verifyElementContainsText(
        dashboard.welcomeUsername,
        username,
        "Verify the welcomeUsername contains the expected text"
    );
    await screenshot.elementScreenshot(`Welcome_${username}`,dashboard.welcomeUsername)
})
