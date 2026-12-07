import { type Page } from "@playwright/test";
import { test as base } from "./customFixture";
import { dashboardPage } from "../pages/dashboardPage";
import { getEnvValueUtility } from "../utility/getEnvValueUtility";

type AccountFixtures = {
    superUserPage: Page;
    adminPage: Page;
};

const envValue = new getEnvValueUtility();

export const test = base.extend<AccountFixtures>({
    superUserPage: async ({ myPage }, use) => {
        await new dashboardPage(myPage).loginAccount(
            envValue.getEnvValue("SUPERUSER_USERNAME"),
            envValue.getEnvValue("SUPERUSER_PASSWORD")
        );
        await use(myPage);
    },
    adminPage: async ({ myPage }, use) => {
        await new dashboardPage(myPage).loginAccount(
            envValue.getEnvValue("ADMIN_USERNAME"),
            envValue.getEnvValue("ADMIN_PASSWORD")
        );
        await use(myPage);
    }
});
