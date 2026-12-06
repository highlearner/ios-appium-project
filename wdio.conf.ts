export const config: WebdriverIO.Config = {
    runner: 'local',
    tsConfigPath: './tsconfig.e2e.json',
    port: 4723,

    // Where the tests live
    specs: ['./test/specs/**/*.ts'],
    exclude: [],

    // Groups of specs: npm run wdio -- --suite auth
    suites: {
        auth: ['./test/specs/auth/*.ts'],
        forms: ['./test/specs/forms/*.ts'],
        gestures: ['./test/specs/gestures/*.ts'],
        webview: ['./test/specs/webview/*.ts'],
        app: ['./test/specs/app/*.ts'],
    },

    // One simulator, one worker
    maxInstances: 1,

    // Device and app settings
    capabilities: [{
        platformName: 'iOS',
        'appium:automationName': 'XCUITest',
        'appium:deviceName': 'iPhone 17',
        'appium:platformVersion': '26.5',
        'appium:app': `${process.cwd()}/apps/wdiodemoapp.app`,
        // Turn off password AutoFill so iOS does not show the "Use Strong Password?" panel on sign up.
        // The capability is missing from the WebdriverIO types, hence the spread
        ...{ 'appium:autoFillPasswords': false } as object,
    }],

    logLevel: 'info',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 600000,
    connectionRetryCount: 3,

    // Appium is started automatically
    services: ['appium'],

    framework: 'mocha',
    reporters: ['spec', ['allure', { outputDir: 'allure-results' }]],

    mochaOpts: {
        ui: 'bdd',
        timeout: 600000,
    },

    // Take a screenshot when a test fails
    afterTest: async function (_test, _context, { passed }) {
        if (!passed) {
            await browser.takeScreenshot();
        }
    },
};