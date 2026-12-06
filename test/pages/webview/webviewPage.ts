import BasePage from '../basePage.ts';
import { openTabWithScreen } from '../../helpers/navigation.ts';

export default class WebviewPage extends BasePage {
    constructor() {
        super('Webview');
    }

    get homeScreen() {
        return $('~Home-screen');
    }

    // The tab has no "-screen" container, so wait for the web context instead
    protected async isOpened(): Promise<boolean> {
        return (await this.webviewContext()) !== undefined;
    }

    async contexts(): Promise<string[]> {
        return (await driver.getContexts()).map(String);
    }

    async webviewContext(): Promise<string | undefined> {
        return (await this.contexts()).find((context) => context.startsWith('WEBVIEW'));
    }

    async switchToWebview(): Promise<void> {
        const context = await this.webviewContext();
        if (!context) {
            throw new Error('No WEBVIEW context found');
        }
        await driver.switchContext(context);
    }

    async switchToNative(): Promise<void> {
        await driver.switchContext('NATIVE_APP');
    }

    async goHome(): Promise<void> {
        await openTabWithScreen('Home', 'Home-screen');
    }

    //assertions
    async expectWebviewContext(): Promise<void> {
        const contexts = await this.contexts();
        expect(contexts).toContain('NATIVE_APP');
        expect(contexts.some((context) => context.startsWith('WEBVIEW'))).toBe(true);
    }

    // Must be called inside the WEBVIEW context, CSS selectors work only there
    async expectPageLoaded(titlePart: string, selector: string): Promise<void> {
        await expect(browser).toHaveTitle(expect.stringContaining(titlePart));
        await expect($(selector)).toBeDisplayed();
    }

    async expectHomeScreenShown(): Promise<void> {
        expect(await driver.getContext()).toBe('NATIVE_APP');
        await expect(this.homeScreen).toBeDisplayed();
    }
}
