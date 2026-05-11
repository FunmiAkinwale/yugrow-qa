# Yugrow Appium Automation Framework

> End-to-end mobile test automation for **Yugrow** — a behavioural, coaching and growth platform — built with **Appium 2**, **WebdriverIO**, **TypeScript**, **Mocha**, and **Allure Reporting**.

---

## Table of Contents

1. [Project Structure](#project-structure)
2. [Prerequisites](#prerequisites)
3. [Step-by-Step Setup](#step-by-step-setup)
4. [Configuration](#configuration)
5. [Running Tests](#running-tests)
6. [Allure Reporting](#allure-reporting)
7. [Page Object Model (POM)](#page-object-model-pom)
8. [Writing New Tests](#writing-new-tests)
9. [Selector Strategy](#selector-strategy)
10. [Tagging Tests](#tagging-tests)
11. [Troubleshooting](#troubleshooting)

---

## Project Structure

```
yugrow-appium/
├── apps/                        # Place yugrow.apk here
├── src/
│   ├── config/
│   │   └── capabilities.ts      # Appium & WebdriverIO configuration
│   ├── pages/
│   │   ├── BasePage.ts          # Shared interaction helpers
│   │   ├── OnboardingPage.ts    # Splash & onboarding flow
│   │   ├── LoginPage.ts         # Authentication screens
│   │   ├── DashboardPage.ts     # Home / dashboard
│   │   ├── CoachingPage.ts      # Coaching sessions
│   │   ├── GrowthPage.ts        # Goals & habit tracking
│   │   └── ProfilePage.ts       # User profile
│   ├── tests/
│   │   ├── onboarding.spec.ts
│   │   ├── login.spec.ts
│   │   ├── dashboard.spec.ts
│   │   ├── coaching.spec.ts
│   │   ├── growth.spec.ts
│   │   └── profile.spec.ts
│   └── utils/
│       ├── driver.ts            # Appium driver lifecycle
│       ├── hooks.ts             # Mocha root hooks + screenshot on failure
│       └── testData.ts          # Centralised test data
├── allure-results/              # Auto-generated (gitignored)
├── allure-report/               # Auto-generated (gitignored)
├── package.json
├── tsconfig.json
└── README.md
```

---

## Prerequisites

Ensure the following are installed **before** running any tests:

| Tool | Version | Install |
|------|---------|---------|
| Node.js | ≥ 18.x | https://nodejs.org |
| Java JDK | ≥ 11 | https://adoptium.net |
| Android Studio | Latest | https://developer.android.com/studio |
| Appium 2 | ≥ 2.5 | `npm install -g appium` |
| UiAutomator2 driver | Latest | `appium driver install uiautomator2` |
| Allure CLI | Latest | `npm install -g allure-commandline` |

### Environment variables to set

Add these to your shell profile (`~/.zshrc`, `~/.bashrc`, etc.):

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk        # macOS
# export ANDROID_HOME=$HOME/Android/Sdk              # Linux
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
export JAVA_HOME=$(/usr/libexec/java_home)           # macOS
```

Reload your shell: `source ~/.zshrc`

---

## Step-by-Step Setup

### Step 1 — Clone the repository

```bash
git clone https://github.com/your-org/yugrow-appium.git
cd yugrow-appium
```

### Step 2 — Install Node dependencies

```bash
npm install
```

### Step 3 — Add the Yugrow APK

Place the Yugrow APK inside the `apps/` directory and rename it `yugrow.apk`:

```
apps/
└── yugrow.apk
```

> Alternatively, set the `APP_PATH` environment variable to the full path of the APK.

### Step 4 — Start an Android device

**Option A — Android Emulator (recommended for CI)**

1. Open Android Studio → Device Manager
2. Create a virtual device (Pixel 6, API 33+ recommended)
3. Start the emulator
4. Verify it is visible: `adb devices`

**Option B — Physical device**

1. Enable **Developer Options** on the device
2. Enable **USB Debugging**
3. Connect via USB
4. Accept the debugging prompt on the device
5. Verify: `adb devices`

### Step 5 — Find your device UDID and App details

```bash
# List connected devices / emulators
adb devices

# Get the app package and activity (after installing the APK manually once)
adb shell pm list packages | grep yugrow
adb shell dumpsys package com.yugrow.app | grep -i activity | head -5
```

Update `src/config/capabilities.ts` with the correct `appPackage` and `appActivity`, **or** set them via environment variables (see [Configuration](#configuration)).

### Step 6 — Start the Appium server

Open a **new terminal** and run:

```bash
appium --port 4723
```

Leave this terminal running throughout your test session.

### Step 7 — Run the tests

```bash
# Full test suite
npm test

# Smoke tests only
npm run test:smoke

# Regression tests only
npm run test:regression
```

---

## Configuration

All Appium capabilities are managed in `src/config/capabilities.ts`. You can override any value using **environment variables** — no need to edit source files:

| Environment Variable | Default | Description |
|---------------------|---------|-------------|
| `DEVICE_NAME` | `Android Emulator` | AVD name or device label |
| `DEVICE_UDID` | _(empty)_ | Device UDID from `adb devices` |
| `APP_PATH` | `./apps/yugrow.apk` | Absolute or relative path to APK |
| `APP_PACKAGE` | `com.yugrow.app` | App package name |
| `APP_ACTIVITY` | `com.yugrow.app.MainActivity` | App launch activity |
| `APPIUM_HOST` | `localhost` | Appium server host |
| `APPIUM_PORT` | `4723` | Appium server port |

**Example — run against a real device:**

```bash
DEVICE_UDID=R5CRA1234XY npm test
```

---

## Running Tests

```bash
# All tests with Allure reporting
npm test

# Smoke suite only (quick confidence check)
npm run test:smoke

# Full regression suite
npm run test:regression
```

---

## Allure Reporting

Allure results are written to `allure-results/` automatically during a test run. Screenshots are attached for every failed test.

```bash
# Generate the HTML report
npm run allure:generate

# Open the report in your browser
npm run allure:open

# One command — generate and open
npm run report

# Live serve (useful during a test run)
npm run allure:serve
```

---

## Page Object Model (POM)

Each screen in the app has a dedicated **Page Object** class in `src/pages/`.

```
BasePage
  ├── OnboardingPage
  ├── LoginPage
  ├── DashboardPage
  ├── CoachingPage
  ├── GrowthPage
  └── ProfilePage
```

`BasePage` contains all low-level Appium interactions (`tap`, `typeText`, `getText`, `scrollDown`, etc.). Page objects only expose **business-level actions** (e.g. `login(email, password)` not `clickElement(selector)`).

---

## Writing New Tests

### 1. Create a Page Object (if the screen doesn't have one yet)

```typescript
// src/pages/MoodPage.ts
import { BasePage } from "./BasePage";

export class MoodPage extends BasePage {
  private readonly moodSlider = '~mood-slider';
  private readonly submitMoodBtn = '~submit-mood-button';

  async selectMood(level: number): Promise<void> {
    // implement interaction
  }

  async submitMood(): Promise<void> {
    await this.tap(this.submitMoodBtn);
  }
}
```

### 2. Create a test spec

```typescript
// src/tests/mood.spec.ts
import { expect } from "chai";
import { MoodPage } from "../pages/MoodPage";

describe("Mood Check-In", () => {
  let moodPage: MoodPage;

  before(() => {
    moodPage = new MoodPage();
  });

  it("@smoke should open the mood check-in screen", async () => {
    // your test here
  });
});
```

### 3. Run just your new spec

```bash
npx mocha --require ts-node/register --require src/utils/hooks.ts 'src/tests/mood.spec.ts' --timeout 120000
```

---

## Selector Strategy

Selectors are defined as constants at the top of each Page Object. Use this priority order:

| Priority | Strategy | Example |
|---------|----------|---------|
| 1 ✅ | Accessibility ID | `'~submit-button'` |
| 2 ✅ | Resource ID | `'id:com.yugrow.app:id/submit_btn'` |
| 3 ⚠️ | XPath (specific) | `'//android.widget.Button[@text="Submit"]'` |
| 4 ❌ | XPath (generic) | Avoid — brittle and slow |

> **Best practice:** Ask the Yugrow dev team to add `contentDescription` (accessibility IDs) to all interactive elements. This is the most stable selector strategy for Appium.

---

## Tagging Tests

Tag your tests using `@smoke` or `@regression` in the `it()` description:

```typescript
it("@smoke should display the login screen", async () => { ... });
it("@regression should show error for invalid credentials", async () => { ... });
```

Run by tag:

```bash
npm run test:smoke      # only @smoke tests
npm run test:regression # only @regression tests
```

---

## Troubleshooting

### `adb devices` shows no devices
- Ensure USB debugging is enabled
- Try a different USB cable / port
- Run `adb kill-server && adb start-server`

### Appium throws `Could not find a connected Android device`
- Start the emulator before starting Appium
- Set `DEVICE_UDID` to the exact value shown by `adb devices`

### `SessionNotCreatedException` on APK install
- Check `APP_PACKAGE` and `APP_ACTIVITY` are correct
- Try setting `"appium:fullReset": true` in `capabilities.ts` once, then revert

### Elements not found / timeout errors
- Inspect elements using **Appium Inspector** (https://github.com/appium/appium-inspector)
- Update selectors in the relevant Page Object to match the live app
- Increase `waitforTimeout` in `wdioConfig` if the app is slow

### Allure report is empty
- Ensure `mocha-allure-reporter` is listed in `devDependencies` and installed
- Check `allure-results/` is not empty after a test run
- Run `npm run allure:generate` before `npm run allure:open`
