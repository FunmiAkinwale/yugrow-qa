// src/utils/hooks.ts
// Mocha root hooks — wires up driver lifecycle and Allure screenshots on failure

import { initDriver, quitDriver, getDriver } from "./driver";
import * as fs from "fs";
import * as path from "path";

const ALLURE_DIR = path.resolve(process.cwd(), "allure-results");

if (!fs.existsSync(ALLURE_DIR)) {
  fs.mkdirSync(ALLURE_DIR, { recursive: true });
}

export const mochaHooks = {
  async beforeAll(this: Mocha.Context) {
    await initDriver();
  },

  async afterAll() {
    await quitDriver();
  },

  async afterEach(this: Mocha.Context) {
    // Capture screenshot on test failure and attach to Allure
    if (this.currentTest?.state === "failed") {
      try {
        const driver = await getDriver();
        const screenshot = await driver.takeScreenshot();
        const fileName = `${Date.now()}-failure.png`;
        const filePath = path.join(ALLURE_DIR, fileName);
        fs.writeFileSync(filePath, screenshot, "base64");

        // Write Allure attachment descriptor
        const attachmentMeta = {
          name: "Screenshot on failure",
          source: fileName,
          type: "image/png",
        };
        fs.writeFileSync(
          path.join(ALLURE_DIR, `${Date.now()}-attachment.json`),
          JSON.stringify(attachmentMeta)
        );
      } catch {
        console.warn("Could not capture screenshot on failure.");
      }
    }
  },
};
