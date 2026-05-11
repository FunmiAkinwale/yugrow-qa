// src/tests/profile.spec.ts
// Tests for Yugrow profile: view, edit, logout

import { expect } from "chai";
import { DashboardPage } from "../pages/DashboardPage";
import { ProfilePage } from "../pages/ProfilePage";
import { ValidUser } from "../utils/testData";

describe("User Profile", () => {
  let dashboardPage: DashboardPage;
  let profilePage: ProfilePage;

  before(async () => {
    dashboardPage = new DashboardPage();
    profilePage = new ProfilePage();
    await dashboardPage.goToProfile();
  });

  it("@smoke should display the user's profile email", async () => {
    const email = await profilePage.getProfileEmail();
    expect(email).to.equal(ValidUser.email);
  });

  it("@regression should display the user's display name", async () => {
    const name = await profilePage.getProfileName();
    expect(name).to.not.be.empty;
  });

  it("@regression should allow the user to update their name", async () => {
    await profilePage.updateName("Updated Tester");
    const updatedName = await profilePage.getProfileName();
    expect(updatedName).to.equal("Updated Tester");
  });

  it("@regression should log out the user successfully", async () => {
    await profilePage.logout();
    // After logout, user should land back on the login screen
  });
});
