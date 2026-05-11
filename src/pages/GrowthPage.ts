// src/pages/GrowthPage.ts
// Covers the Yugrow Growth section: goal creation, tracking, habit streaks

import { BasePage } from "./BasePage";

export class GrowthPage extends BasePage {
  // ── Selectors ──────────────────────────────────────────────────────────────
  private readonly addGoalBtn = '~add-goal-button';
  private readonly goalTitleInput = '~goal-title-input';
  private readonly goalCategoryDropdown = '~goal-category-dropdown';
  private readonly saveGoalBtn = '~save-goal-button';
  private readonly goalCard = '~goal-card-0';
  private readonly goalCompletedCheckbox = '~goal-completed-checkbox-0';
  private readonly habitStreakSection = '~habit-streak-section';
  private readonly emptyState = '~growth-empty-state';

  // ── Actions ────────────────────────────────────────────────────────────────

  /** Create a new growth goal */
  async createGoal(title: string, category: string): Promise<void> {
    await this.tap(this.addGoalBtn);
    await this.typeText(this.goalTitleInput, title);
    await this.tap(this.goalCategoryDropdown);
    // Select category by accessibility text (adjust as needed per UI)
    const d = await this.driver();
    const option = await d.$(`~category-${category.toLowerCase()}`);
    await option.click();
    await this.tap(this.saveGoalBtn);
  }

  /** Mark the first goal as complete */
  async markFirstGoalComplete(): Promise<void> {
    await this.tap(this.goalCompletedCheckbox);
  }

  /** Returns true if the habit streak section is visible */
  async isHabitStreakVisible(): Promise<boolean> {
    return this.isVisible(this.habitStreakSection);
  }

  /** Returns true if the empty state message is shown (no goals yet) */
  async isEmptyState(): Promise<boolean> {
    return this.isVisible(this.emptyState);
  }

  /** Returns true if a goal card is displayed */
  async hasGoalCard(): Promise<boolean> {
    return this.isVisible(this.goalCard);
  }
}
