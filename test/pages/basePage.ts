import { openTab } from '../helpers/navigation.ts';

// Shared parts of all tab screens: opening the tab, texts and alerts
export default abstract class BasePage {
    constructor(private readonly tabName: string) {}

    // Each screen tells how to recognise that it is opened
    protected abstract isOpened(): Promise<boolean>;

    async open(): Promise<void> {
        await openTab(this.tabName, () => this.isOpened());
    }

    // Texts have 2 elements with the same id (container and text), hence strict: false
    text(value: string) {
        return $(`~${value}`, { strict: false });
    }

    get alert() {
        return $('-ios class chain:**/XCUIElementTypeAlert');
    }

    alertBtn(name: string) {
        return $(`~${name}`);
    }

    async closeAlert(button = 'OK'): Promise<void> {
        await this.alertBtn(button).click();
        await this.alert.waitForExist({ reverse: true });
    }

    async closeAlertIfShown(button = 'OK'): Promise<void> {
        if (await this.alert.isExisting()) {
            await this.closeAlert(button);
        }
    }

    //assertions
    async expectTextVisible(value: string): Promise<void> {
        await expect(this.text(value)).toBeDisplayed();
    }

    async expectTextHidden(value: string): Promise<void> {
        await expect(this.text(value)).not.toBeDisplayed();
    }
}
