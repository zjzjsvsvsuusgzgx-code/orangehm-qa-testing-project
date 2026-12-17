// @ts-check
import { defineConfig, devices } from '@playwright/test';
import "dotenv/config";

/** @type {Array<"chromium" | "firefox" | "webkit">} */
const browsers = ["chromium", "firefox", "webkit"];
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  //workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  //reporter: 'html',
  reporter: [
  ['list'],
  ['html']
],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    //trace: 'on-first-retry',
    trace:'on',
  },

  /* Configure projects for major browsers */
  projects: [
    //added by tina
    {
      name: "setup_admin",
      testMatch: "/auth/admin.setup.js",
    },

    {
      name: "setup_ess",
      testMatch: "/auth/ess.setup.js",
    },


    ...browsers.map(browserName=>({
      name:`ui-${browserName}`,
      testMatch:"/ui/*.spec.js",
      dependencies:["setup_admin"],
      use:{
        browserName,
        storageState:"playwright/.auth/admin.json",
      }
    })),

    ...browsers.map(browserName=>({
      name:`api-${browserName}`,
      testMatch:"/api/*.spec.js",
      dependencies:["setup_admin"],
      use:{
        browserName,
        storageState:"playwright/.auth/admin.json",
      }
    })),

    ...browsers.map(browserName=>({
      name:`integration-${browserName}`,
      testMatch:"/integration/*.spec.js",
      dependencies:["setup_admin"],
      use:{
        browserName,
        //storageState:"playwright/.auth/admin.json",
      }
    })),


    {
      name: "api",
      testMatch: "/api/*.spec.js",
      dependencies: ["setup_admin"],
      use: {
        storageState: "playwright/.auth/admin.json",
      },
    },





//  {
//    name: "e2e",
//    testMatch: "**/E2E/**/*.spec.js",
//    dependencies: ["setup_admin"],
//    use: {
//      //storageState: "playwright/.auth/admin.json",
//    },
//  },
//
//
//
//
//  {
//    name: 'chromium',
//    testMatch: [//"**/ui/**/*.spec.js",
//      "**/scenarios/**/*.spec.js",
//    ],
//     dependencies: ["setup_admin"],
//    use: { ...devices['Desktop Chrome'] ,
//    storageState: "playwright/.auth/admin.json"
//  }
//},
//
//  {
//    name: 'firefox',
//     testMatch: [//"**/ui/**/*.spec.js",
//      "**/scenarios/**/*.spec.js",
//    ],
//    dependencies: ["setup_admin"],
//    use: { ...devices['Desktop Firefox'],
//      storageState: "playwright/.auth/admin.json"
//     },
//  },
//
//  {
//    name: 'webkit',
//     testMatch: [//"**/ui/**/*.spec.js",
//      "**/scenarios/**/*.spec.js",
//    ],
//     dependencies: ["setup_admin"],
//    use: { ...devices['Desktop Safari'],
//       storageState: "playwright/.auth/admin.json"
//     },
//  },
//
//
//
//
//  /* Test against mobile viewports. */
//  // {
//  //   name: 'Mobile Chrome',
//  //   use: { ...devices['Pixel 5'] },
//  // },
//  // {
//  //   name: 'Mobile Safari',
//  //   use: { ...devices['iPhone 12'] },
//  // },
//
//  /* Test against branded browsers. */
//  // {
//  //   name: 'Microsoft Edge',
//  //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
//  // },
//  // {
//  //   name: 'Google Chrome',
//  //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
//  // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },


});


