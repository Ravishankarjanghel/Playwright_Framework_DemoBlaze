import { expect, type Locator, type Page, type APIResponse } from "@playwright/test";
import * as allure from "allure-js-commons";

export class assertionUtility {
    async verifyElementVisible(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeVisible();
        });
    }

    async verifyElementNotVisible(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeHidden();
        });
    }

    async verifyElementAttached(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeAttached();
        });
    }

    async verifyElementDetached(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).not.toBeAttached();
        });
    }

    async verifyElementEnabled(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeEnabled();
        });
    }

    async verifyElementDisabled(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeDisabled();
        });
    }

    async verifyElementChecked(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeChecked();
        });
    }

    async verifyElementNotChecked(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).not.toBeChecked();
        });
    }

    async verifyElementEditable(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeEditable();
        });
    }

    async verifyElementFocused(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeFocused();
        });
    }

    async verifyElementInViewport(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeInViewport();
        });
    }

    async verifyElementEmpty(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toBeEmpty();
        });
    }

    async verifyElementNotEmpty(locator: Locator, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).not.toBeEmpty();
        });
    }

    async verifyElementCount(
        locator: Locator,
        count: number,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveCount(count);
        });
    }

    async verifyElementHasText(
        locator: Locator,
        text: string | RegExp | ReadonlyArray<string | RegExp>,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveText(text);
        });
    }

    async verifyElementContainsText(
        locator: Locator,
        text: string | RegExp | ReadonlyArray<string | RegExp>,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toContainText(text);
        });
    }

    async verifyElementHasValue(
        locator: Locator,
        value: string | RegExp,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveValue(value);
        });
    }

    async verifyElementHasValues(
        locator: Locator,
        values: ReadonlyArray<string | RegExp>,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveValues(values);
        });
    }

    async verifyElementHasAttribute(
        locator: Locator,
        attribute: string,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveAttribute(attribute);
        });
    }

    async verifyElementAttributeValue(
        locator: Locator,
        attribute: string,
        value: string | RegExp,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveAttribute(attribute, value);
        });
    }

    async verifyElementHasClass(
        locator: Locator,
        className: string | RegExp | ReadonlyArray<string | RegExp>,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveClass(className);
        });
    }

    async verifyElementHasCss(
        locator: Locator,
        property: string,
        value: string | RegExp,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveCSS(property, value);
        });
    }

    async verifyElementHasId(
        locator: Locator,
        id: string | RegExp,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveId(id);
        });
    }

    async verifyElementHasJsProperty(
        locator: Locator,
        property: string,
        value: unknown,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(locator).toHaveJSProperty(property, value);
        });
    }

    async verifyPageTitle(
        page: Page,
        title: string | RegExp,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(page).toHaveTitle(title);
        });
    }

    async verifyPageUrl(
        page: Page,
        url: string | RegExp,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(page).toHaveURL(url);
        });
    }

    async verifyApiResponseOk(response: APIResponse, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(response).toBeOK();
        });
    }

    async verifyEqual(actual: unknown, expected: unknown, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toEqual(expected);
        });
    }

    async verifySoftEqual(actual: unknown, expected: unknown, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect.soft(actual).toEqual(expected);
        });
    }

    async verifyStrictEqual(actual: unknown, expected: unknown, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toStrictEqual(expected);
        });
    }

    async verifySame(actual: unknown, expected: unknown, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBe(expected);
        });
    }

    async verifyNotEqual(actual: unknown, expected: unknown, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).not.toEqual(expected);
        });
    }

    async verifyTruthy(actual: unknown, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBeTruthy();
        });
    }

    async verifyFalsy(actual: unknown, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBeFalsy();
        });
    }

    async verifyNull(actual: unknown, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBeNull();
        });
    }

    async verifyUndefined(actual: unknown, description: string): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBeUndefined();
        });
    }

    async verifyContains(
        actual: string | readonly unknown[],
        expected: unknown,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toContain(expected);
        });
    }

    async verifyNotContains(
        actual: string | readonly unknown[],
        expected: unknown,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).not.toContain(expected);
        });
    }

    async verifyMatches(
        actual: string,
        expected: string | RegExp,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toMatch(expected);
        });
    }

    async verifyGreaterThan(
        actual: number,
        expected: number,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBeGreaterThan(expected);
        });
    }

    async verifyLessThan(
        actual: number,
        expected: number,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBeLessThan(expected);
        });
    }

    async verifyGreaterThanOrEqual(
        actual: number,
        expected: number,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBeGreaterThanOrEqual(expected);
        });
    }

    async verifyLessThanOrEqual(
        actual: number,
        expected: number,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBeLessThanOrEqual(expected);
        });
    }

    async verifyCloseTo(
        actual: number,
        expected: number,
        precision: number,
        description: string
    ): Promise<void> {
        await allure.step(description, async () => {
            await expect(actual).toBeCloseTo(expected, precision);
        });
    }
}