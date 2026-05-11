// src/utils/driver.ts
// Manages the WebdriverIO/Appium driver session lifecycle

import { remote, Browser } from "webdriverio";
import { capabilities, wdioConfig } from "../config/capabilities";

let driver: Browser | null = null;

export async function getDriver(): Promise<Browser> {
  if (!driver) {
    throw new Error("Driver not initialised. Call initDriver() first.");
  }
  return driver;
}

export async function initDriver(): Promise<Browser> {
  driver = await remote({
    ...wdioConfig,
    capabilities,
  });
  return driver;
}

export async function quitDriver(): Promise<void> {
  if (driver) {
    await driver.deleteSession();
    driver = null;
  }
}
