// src/pages/ProfilePage.ts
// Covers the Yugrow user profile: view details, edit profile, logout

import { BasePage } from "./BasePage";

export class ProfilePage extends BasePage {
  // ── Selectors ──────────────────────────────────────────────────────────────
  private readonly profileName = '~profile-name';
  private readonly profileEmail = '~profile-email';
  private readonly editProfileBtn = '~edit-profile-button';
  private readonly nameInput = '~profile-name-input';
  private readonly saveProfileBtn = '~save-profile-button';
  private readonly logoutBtn = '~logout-button';
  private readonly confirmLogoutBtn = '~confirm-logout-button';
  private readonly settingsBtn = '~settings-button';
  private readonly notificationsToggle = '~notifications-toggle';

  // ── Actions ────────────────────────────────────────────────────────────────

  /** Returns the displayed profile name */
  async getProfileName(): Promise<string> {
    return this.getText(this.profileName);
  }

  /** Returns the displayed profile email */
  async getProfileEmail(): Promise<string> {
    return this.getText(this.profileEmail);
  }

  /** Edit the user's display name */
  async updateName(newName: string): Promise<void> {
    await this.tap(this.editProfileBtn);
    await this.typeText(this.nameInput, newName);
    await this.hideKeyboard();
    await this.tap(this.saveProfileBtn);
  }

  /** Log out of the app */
  async logout(): Promise<void> {
    await this.tap(this.logoutBtn);
    await this.tap(this.confirmLogoutBtn);
  }

  /** Toggle push notifications on/off */
  async toggleNotifications(): Promise<void> {
    await this.tap(this.notificationsToggle);
  }
}
