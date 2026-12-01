export const config: WebdriverIO.Config = {
    runner: 'local',
    tsConfigPath: './tsconfig.e2e.json',
    port: 4723,

    // Where the tests live
    specs: ['./test/specs/**/*.ts'],
    exclude: [],

    // One simulator, one worker
    maxInstances: 1,

    // Device and app settings
    capabilities: [{
        platformName: 'iOS',
        'appium:automationName': 'XCUITest',
        'appium:deviceName': 'iPhone 17',
        'appium:platformVersion': '26.5',
        'appium:app': `${process.cwd()}/apps/wdiodemoapp.app`,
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