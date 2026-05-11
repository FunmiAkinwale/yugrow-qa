// src/tests/coaching.spec.ts
// Tests for Yugrow coaching sessions: browse, start, reflect, complete

import { expect } from "chai";
import { DashboardPage } from "../pages/DashboardPage";
import { CoachingPage } from "../pages/CoachingPage";
import { Reflections } from "../utils/testData";

describe("Coaching Sessions", () => {
  let dashboardPage: DashboardPage;
  let coachingPage: CoachingPage;

  before(async () => {
    dashboardPage = new DashboardPage();
    coachingPage = new CoachingPage();
    await dashboardPage.goToCoaching();
  });

  it("@smoke should display the list of coaching sessions", async () => {
    await coachingPage.waitForSessionList();
  });

  it("@smoke should open a coaching session", async () => {
    await coachingPage.openFirstSession();
    const title = await coachingPage.getSessionTitle();
    expect(title).to.not.be.empty;
  });

  it("@regression should start a coaching session", async () => {
    await coachingPage.startSession();
  });

  it("@regression should accept a reflection response", async () => {
    await coachingPage.submitReflection(Reflections.shortReflection);
  });

  it("@regression should show session complete modal after finishing", async () => {
    // Navigate through remaining questions until complete
    let complete = await coachingPage.isSessionComplete();
    let attempts = 0;
    while (!complete && attempts < 10) {
      try {
        await coachingPage.goToNextQuestion();
      } catch {
        break;
      }
      complete = await coachingPage.isSessionComplete();
      attempts++;
    }
    expect(complete).to.be.true;
  });
});
