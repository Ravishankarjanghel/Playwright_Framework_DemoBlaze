import { test as signupTest } from "../../fixture/customFixture";
import { test as accountTest } from "../../fixture/accountFixtures";
import { dashboardPage } from "../../pages/dashboardPage";
import { assertionUtility } from "../../utility/assertionUtility";
import { screenshotUtil } from "../../utility/screenshotUtil";
import { commonUtils } from "../../utility/commonUtil";
import { getEnvValueUtility } from "../../utility/getEnvValueUtility";
import { waitUtil } from "../../utility/waitUtil";

signupTest.beforeEach(async ({ myPage }) => {
    await myPage.waitForLoadState("domcontentloaded");
    await myPage.waitForTimeout(2000);
});

signupTest.afterEach(async ({ myPage }) => {
    await myPage.close();
});

signupTest("Login with fixture",{tag:'@all'}, async ({ myPage }) => {
    const dashboard = new dashboardPage(myPage);
    const assertions = new assertionUtility();
    const screenshot = new screenshotUtil(myPage);
    const comUtils = new commonUtils();
    const wait = new waitUtil(myPage);
    const username = `${comUtils.getUserName()}${comUtils.getRandomNumber()}`;
    const password = comUtils.getPassword();
    const message = await dashboard.signUpNewAccount(username, password);

    await assertions.verifySoftEqual(message, "Sign up successful.", "Verify the alert message");
    await dashboard.loginAccount(username, password);
    await wait.waitForLocator(dashboard.logoutOption);
    await assertions.verifyElementVisible(dashboard.logoutOption, "Verify the Logout Link is visible");
    await assertions.verifyElementVisible(dashboard.welcomeUsername, "Verify the welcomeUsername Text is visible");
    await assertions.verifyElementContainsText(
        dashboard.welcomeUsername,
        username,
        "Verify the welcomeUsername contains the expected text"
    );
    await screenshot.elementScreenshot(`Welcome_${username}`, dashboard.welcomeUsername);
});

accountTest("Superuser can log in through fixture",{tag:'@all'}, async ({ superUserPage }) => {
    const dashboard = new dashboardPage(superUserPage);
    const assertions = new assertionUtility();
    const envValue = new getEnvValueUtility();
    const screenshot = new screenshotUtil(superUserPage);
    await assertions.verifyElementVisible(dashboard.logoutOption, "Verify the Logout Link is visible");
    await assertions.verifyElementVisible(dashboard.welcomeUsername, "Verify the welcomeUsername Text is visible");
    await assertions.verifyElementContainsText(
        dashboard.welcomeUsername,
        envValue.getEnvValue("SUPERUSER_USERNAME"),
        "Verify the superuser username is displayed"
    );
    await screenshot.elementScreenshot(`Welcome_${envValue.getEnvValue("SUPERUSER_USERNAME")}`,dashboard.welcomeUsername)
});

accountTest("Admin can log in through fixture",{tag:'@all'}, async ({ adminPage }) => {
    const dashboard = new dashboardPage(adminPage);
    const assertions = new assertionUtility();
    const envValue = new getEnvValueUtility();
    const screenshot = new screenshotUtil(adminPage);
    await assertions.verifyElementVisible(dashboard.logoutOption, "Verify the Logout Link is visible");
    await assertions.verifyElementVisible(dashboard.welcomeUsername, "Verify the welcomeUsername Text is visible");
    await assertions.verifyElementContainsText(
        dashboard.welcomeUsername,
        envValue.getEnvValue("ADMIN_USERNAME"),
        "Verify the admin username is displayed"
    );
    await screenshot.elementScreenshot(`Welcome_${envValue.getEnvValue("ADMIN_USERNAME")}`,dashboard.welcomeUsername)
});