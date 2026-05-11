// src/tests/login.spec.ts
// Tests for Yugrow authentication: valid login, invalid credentials, form validation

import { expect } from "chai";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { ValidUser, InvalidUser } from "../utils/testData";
import { OnboardingPage} from "../pages/OnboardingPage";

describe("Login / Authentication", () => {
  const onboardingPage = new OnboardingPage();
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  before(() => {
    loginPage = new LoginPage();
    dashboardPage = new DashboardPage();
  });

  it("@smoke should display the login screen", async () => {
    const isVisible = await loginPage.isOnLoginScreen();
    expect(isVisible).to.be.true;
  });

  it("@smoke should login successfully with valid credentials", async () => {
    await onboardingPage.tapLogin();
    await loginPage.login(ValidUser.email, ValidUser.password);
    await dashboardPage.waitForDashboard();
    // If waitForDashboard does not throw, login was successful
  });

  // it("@regression should show error with invalid credentials", async () => {
  //   await loginPage.login(InvalidUser.email, InvalidUser.password);
  //   const hasError = await loginPage.hasError();
  //   expect(hasError).to.be.true;

  //   const errorMsg = await loginPage.getErrorMessage();
  //   expect(errorMsg.toLowerCase()).to.include("invalid");
  // });

  // it("@regression should navigate to the registration screen", async () => {
  //   await loginPage.goToRegister();
  //   // Assert registration screen is visible (add RegPage if needed)
  // });

  // it("@regression should navigate to forgot password screen", async () => {
  //   await loginPage.goToForgotPassword();
  //   // Assert forgot password screen is visible
  // });
});
