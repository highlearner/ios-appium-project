export const config: WebdriverIO.Config = {
    runner: 'local',
    tsConfigPath: './tsconfig.e2e.json',
    port: 4723,

    // Де лежать тести
    specs: ['./test/specs/**/*.ts'],
    exclude: [],

    // Один симулятор — один потік
    maxInstances: 1,

    // Налаштування пристрою і застосунку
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

    // Appium запускається автоматично
    services: ['appium'],

    framework: 'mocha',
    reporters: ['spec', ['allure', { outputDir: 'allure-results' }]],

    mochaOpts: {
        ui: 'bdd',
        timeout: 600000,
    },

    // Скріншот, якщо тест впав
    afterTest: async function (_test, _context, { passed }) {
        if (!passed) {
            await browser.takeScreenshot();
        }
    },
};