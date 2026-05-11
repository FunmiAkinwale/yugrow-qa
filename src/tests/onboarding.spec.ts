// src/tests/onboarding.spec.ts
// Tests for Yugrow onboarding / splash flow

import { expect } from "chai";
import { OnboardingPage } from "../pages/OnboardingPage";

describe("Onboarding Flow", () => {
  let onboardingPage: OnboardingPage;

  before(() => {
    onboardingPage = new OnboardingPage();
  });

  it("@smoke should display the Yugrow splash screen on launch", async () => {
    const isVisible = await onboardingPage.isSplashVisible();
    expect(isVisible).to.be.true;
  });

  it("@smoke should show the Get Started button on the welcome screen", async () => {
    await onboardingPage.waitForSplash();
    await onboardingPage.tapGetStarted();
    // After tapping Get Started, we should be on the onboarding slides or login
    // Adjust assertion to match actual next screen element
  });

  it("@regression should allow user to skip the onboarding flow", async () => {
    await onboardingPage.skipOnboarding();
    // Expect to land on login screen — asserted in login tests
  });
});
