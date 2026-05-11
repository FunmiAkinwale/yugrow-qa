// src/config/capabilities.ts
// Central Appium desired capabilities for Yugrow Android APK

export const capabilities = {
  platformName: "Android",
  "appium:automationName": "UiAutomator2",
  "appium:deviceName": process.env.DEVICE_NAME || "Android Emulator",
  "appium:udid": process.env.DEVICE_UDID || "",
  "appium:app": process.env.APP_PATH || `${process.cwd()}/apps/yugrow.apk`,
  "appium:appPackage": process.env.APP_PACKAGE || "com.yu.yugrow.dev",
  "appium:appActivity": process.env.APP_ACTIVITY || "com.yu.yugrow.MainActivity",
  "appium:noReset": false,
  "appium:fullReset": false,
  "appium:autoGrantPermissions": true,
  "appium:newCommandTimeout": 90,
  "appium:androidInstallTimeout": 90000,
  "appium:adbExecTimeout": 60000,
};

export const wdioConfig = {
  hostname: process.env.APPIUM_HOST || "localhost",
  port: parseInt(process.env.APPIUM_PORT || "4723"),
  path: "/",
  logLevel: "error" as const,
  waitforTimeout: 15000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
};