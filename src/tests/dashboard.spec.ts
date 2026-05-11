// src/tests/dashboard.spec.ts
// Tests for the Yugrow home dashboard

import { expect } from "chai";
import { DashboardPage } from "../pages/DashboardPage";

describe("Dashboard", () => {
  let dashboardPage: DashboardPage;

  before(() => {
    dashboardPage = new DashboardPage();
  });

  it("@smoke should display the main dashboard after login", async () => {
    await dashboardPage.waitForDashboard();
  });

  it("@smoke should display the progress ring on the dashboard", async () => {
    const isVisible = await dashboardPage.isProgressRingVisible();
    expect(isVisible).to.be.true;
  });

  it("@regression should display the user's current streak", async () => {
    const streak = await dashboardPage.getStreakText();
    expect(streak).to.match(/\d+\s*day/i);
  });

  it("@regression should navigate to the Coaching tab", async () => {
    await dashboardPage.goToCoaching();
    // Assert coaching section header visible
  });

  it("@regression should navigate to the Growth tab", async () => {
    await dashboardPage.goToGrowth();
    // Assert growth section header visible
  });

  it("@regression should navigate to the Profile tab", async () => {
    await dashboardPage.goToProfile();
    // Assert profile section visible
  });
});
