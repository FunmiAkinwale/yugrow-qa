// src/pages/DashboardPage.ts
// Covers the main Yugrow home screen: mood check-in, daily goals, progress ring

import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  // ── Selectors ──────────────────────────────────────────────────────────────
  private readonly welcomeBanner = '~dashboard-welcome-banner';
  private readonly moodCheckInCard = '~mood-checkin-card';
  private readonly progressRing = '~progress-ring';
  private readonly dailyGoalsList = '~daily-goals-list';
  private readonly coachingTab = '~nav-coaching';
  private readonly growthTab = '~nav-growth';
  private readonly profileTab = '~nav-profile';
  private readonly notificationBell = '~notification-bell';
  private readonly streakBadge = '~streak-badge';

  // ── Actions ────────────────────────────────────────────────────────────────

  /** Confirm the user has landed on the dashboard */
  async waitForDashboard(): Promise<void> {
    await this.findElement(this.welcomeBanner);
  }

  /** Tap the mood check-in card to start a mood log */
  async openMoodCheckIn(): Promise<void> {
    await this.tap(this.moodCheckInCard);
  }

  /** Navigate to the Coaching tab */
  async goToCoaching(): Promise<void> {
    await this.tap(this.coachingTab);
  }

  /** Navigate to the Growth tab */
  async goToGrowth(): Promise<void> {
    await this.tap(this.growthTab);
  }

  /** Navigate to the Profile tab */
  async goToProfile(): Promise<void> {
    await this.tap(this.profileTab);
  }

  /** Returns true if the daily progress ring is displayed */
  async isProgressRingVisible(): Promise<boolean> {
    return this.isVisible(this.progressRing);
  }

  /** Returns the streak badge text (e.g. "7 days") */
  async getStreakText(): Promise<string> {
    return this.getText(this.streakBadge);
  }
}
