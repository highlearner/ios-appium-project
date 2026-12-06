// App level actions: state, background, restart
export default class AppPage {
    constructor(private readonly bundleId: string) {}

    get homeScreen() {
        return $('~Home-screen');
    }

    tab(name: string) {
        return $(`~${name}`);
    }

    async state(): Promise<number> {
        return driver.execute('mobile: queryAppState', { bundleId: this.bundleId });
    }

    async sendToBackground(seconds: number): Promise<void> {
        await driver.execute('mobile: backgroundApp', { seconds });
    }

    async restart(): Promise<void> {
        await driver.execute('mobile: terminateApp', { bundleId: this.bundleId });
        await driver.execute('mobile: activateApp', { bundleId: this.bundleId });
    }

    //assertions
    async expectState(expected: number): Promise<void> {
        expect(await this.state()).toBe(expected);
    }

    // The selected tab has value "1"
    async expectTabSelected(name: string): Promise<void> {
        await expect(this.tab(name)).toHaveAttribute('value', '1');
    }

    async expectHomeScreenShown(): Promise<void> {
        await expect(this.homeScreen).toBeDisplayed();
    }
}
