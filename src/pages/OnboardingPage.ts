// src/pages/OnboardingPage.ts

import { BasePage } from "./BasePage";

declare const browser: any;

export class OnboardingPage extends BasePage {
  private readonly signInButton = "~Sign In";

  async waitForOnboardingScreen(): Promise<void> {
    await this.waitForVisible(this.signInButton, 60000);
  }

  async tapLogin(): Promise<void> {
    await this.waitForOnboardingScreen();

    // Wait for the welcome screen to fully settle
    await browser.pause(3000);

    // Tap Sign In using button bounds center
    await browser.execute("mobile: clickGesture", {
      x: 640,
      y: 2605,
    });

    await browser.pause(3000);
  }
}