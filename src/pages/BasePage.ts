// src/pages/BasePage.ts
// All page objects extend this class for shared Appium interaction helpers

import { Browser, Element } from "webdriverio";
import { getDriver } from "../utils/driver";

export abstract class BasePage {
  protected async driver(): Promise<Browser> {
    return getDriver();
  }

  /** Wait for and return a single element */
  protected async findElement(selector: string): Promise<import("webdriverio").ChainablePromiseElement> {
    const d = await this.driver();
    const el = await d.$(selector);
    await el.waitForDisplayed({ timeout: 15000 });
    return el;
  }

  /** Tap an element by selector */
  protected async tap(selector: string): Promise<void> {
    const el = await this.findElement(selector);
    await el.click();
  }

  /** Type text into an input field */
  protected async typeText(selector: string, text: string): Promise<void> {
    const el = await this.findElement(selector);
    await el.clearValue();
    await el.setValue(text);
  }

  /** Get visible text of an element */
  protected async getText(selector: string): Promise<string> {
    const el = await this.findElement(selector);
    return el.getText();
  }

  /** Check if an element is visible */
  protected async isVisible(selector: string): Promise<boolean> {
    try {
      const d = await this.driver();
      const el = await d.$(selector);
      return el.isDisplayed();
    } catch {
      return false;
    }
  }

  /** Wait for an element to disappear (e.g. loading spinners) */
  protected async waitForHidden(selector: string, timeout = 10000): Promise<void> {
    const d = await this.driver();
    const el = await d.$(selector);
    await el.waitForDisplayed({ timeout, reverse: true });
  }

  /** Scroll down on the screen */
  protected async scrollDown(): Promise<void> {
    const d = await this.driver();
    const { width, height } = await d.getWindowSize();
    await d.touchAction([
      { action: "press", x: width / 2, y: height * 0.8 },
      { action: "moveTo", x: width / 2, y: height * 0.2 },
      { action: "release" },
    ]);
  }

  /** Hide keyboard if visible */
  protected async hideKeyboard(): Promise<void> {
    const d = await this.driver();
    try {
      await d.hideKeyboard();
    } catch {
      // keyboard may not be visible — safe to ignore
    }
  }

  async waitForVisible(selector: string, timeout: number): Promise<void> {

    const element = await this.findElement(selector);

    await element.waitForDisplayed({ timeout });

  }

}
