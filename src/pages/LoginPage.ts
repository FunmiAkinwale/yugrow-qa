// src/pages/LoginPage.ts
// Handles authentication screens: login, register, forgot password

import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  // ── Selectors ──────────────────────────────────────────────────────────────
  private readonly emailInput = "//android.widget.EditText[1]";
  private readonly passwordInput = "//android.widget.EditText[2]";
  private readonly loginBtn = "~Sign In";
  private readonly registerLink = "~register-link";
  private readonly forgotPasswordLink = "~forgot-password-link";
  private readonly errorToast = "~error-toast";
  private readonly googleSignInBtn = "~google-signin-button";
  private readonly loadingSpinner = "~loading-spinner";

  // ── Actions ────────────────────────────────────────────────────────────────

  /** Enter credentials and submit login form */
  async login(email: string, password: string): Promise<void> {
    await this.waitForVisible(this.emailInput, 30000);

    await this.typeText(this.emailInput, email);
    await this.typeText(this.passwordInput, password);

    try {
      await this.hideKeyboard();
    } catch (error) {
      console.log("Keyboard was not open or could not be hidden");
    }

    await this.waitForVisible(this.loginBtn, 15000);
    await this.tap(this.loginBtn);

    try {
      await this.waitForHidden(this.loadingSpinner, 30000);
    } catch (error) {
      console.log("Loading spinner was not visible or already hidden");
    }
  }

  /** Navigate to the registration screen */
  async goToRegister(): Promise<void> {
    await this.tap(this.registerLink);
  }

  /** Navigate to forgot password screen */
  async goToForgotPassword(): Promise<void> {
    await this.tap(this.forgotPasswordLink);
  }

  /** Returns the text of the error toast/message */
  async getErrorMessage(): Promise<string> {
    return this.getText(this.errorToast);
  }

  /** Returns true if the error toast is shown */
  async hasError(): Promise<boolean> {
    return this.isVisible(this.errorToast);
  }

  /** Returns true if the login button is visible */
  async isOnLoginScreen(): Promise<boolean> {
    return this.isVisible(this.loginBtn);
  }
}