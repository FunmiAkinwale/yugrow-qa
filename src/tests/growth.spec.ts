// src/tests/growth.spec.ts
// Tests for Yugrow growth goals: create, complete, habit streaks

import { expect } from "chai";
import { DashboardPage } from "../pages/DashboardPage";
import { GrowthPage } from "../pages/GrowthPage";
import { Goals } from "../utils/testData";

describe("Growth & Goals", () => {
  let dashboardPage: DashboardPage;
  let growthPage: GrowthPage;

  before(async () => {
    dashboardPage = new DashboardPage();
    growthPage = new GrowthPage();
    await dashboardPage.goToGrowth();
  });

  it("@smoke should display the growth section", async () => {
    const isEmpty = await growthPage.isEmptyState();
    // Either empty state OR existing goal cards — both are valid initial states
    const hasCards = await growthPage.hasGoalCard();
    expect(isEmpty || hasCards).to.be.true;
  });

  it("@regression should create a new goal", async () => {
    await growthPage.createGoal(Goals.title, Goals.category);
    const hasCard = await growthPage.hasGoalCard();
    expect(hasCard).to.be.true;
  });

  it("@regression should mark a goal as complete", async () => {
    await growthPage.markFirstGoalComplete();
    // Verify completion state — adapt selector if the app shows a checkmark etc.
  });

  it("@regression should display the habit streak section", async () => {
    const isVisible = await growthPage.isHabitStreakVisible();
    expect(isVisible).to.be.true;
  });
});
