import dotenv from "dotenv";
import { test as base, type Page } from "@playwright/test";
import { getEnvValueUtility } from "../utility/getEnvValueUtility";

dotenv.config();

const envValue = new getEnvValueUtility();

export type CustomFixture = {
    myPage: Page;
};

export const test = base.extend<CustomFixture>({
    myPage: async ({ page }, use) => {
        const baseUrl = envValue.getEnvValue("BASE_URL");
        await page.goto(baseUrl);
        await use(page);
    }
});