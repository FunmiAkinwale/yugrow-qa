// src/pages/CoachingPage.ts
// Covers Yugrow coaching sessions: session list, session detail, reflection prompts

import { BasePage } from "./BasePage";

export class CoachingPage extends BasePage {
  // ── Selectors ──────────────────────────────────────────────────────────────
  private readonly sessionList = '~coaching-session-list';
  private readonly firstSession = '~coaching-session-item-0';
  private readonly sessionTitle = '~session-title';
  private readonly startSessionBtn = '~start-session-button';
  private readonly reflectionInput = '~reflection-input';
  private readonly submitReflectionBtn = '~submit-reflection-button';
  private readonly sessionCompleteModal = '~session-complete-modal';
  private readonly progressBar = '~session-progress-bar';
  private readonly nextQuestionBtn = '~next-question-button';

  // ── Actions ────────────────────────────────────────────────────────────────

  /** Wait for the coaching session list to load */
  async waitForSessionList(): Promise<void> {
    await this.findElement(this.sessionList);
  }

  /** Open the first available coaching session */
  async openFirstSession(): Promise<void> {
    await this.tap(this.firstSession);
  }

  /** Get the title of the current session */
  async getSessionTitle(): Promise<string> {
    return this.getText(this.sessionTitle);
  }

  /** Start the coaching session */
  async startSession(): Promise<void> {
    await this.tap(this.startSessionBtn);
  }

  /** Submit a reflection answer */
  async submitReflection(text: string): Promise<void> {
    await this.typeText(this.reflectionInput, text);
    await this.hideKeyboard();
    await this.tap(this.submitReflectionBtn);
  }

  /** Move to the next question in a session */
  async goToNextQuestion(): Promise<void> {
    await this.tap(this.nextQuestionBtn);
  }

  /** Returns true if the session completion modal is shown */
  async isSessionComplete(): Promise<boolean> {
    return this.isVisible(this.sessionCompleteModal);
  }
}
