import BasePage from '../basePage.ts';
import { typeInto } from '../../helpers/input.ts';

export default class FormsPage extends BasePage {
    constructor() {
        super('Forms');
    }

    get screen() {
        return $('~Forms-screen');
    }

    get textInput() {
        return $('~text-input');
    }

    get inputResult() {
        return $('~input-text-result');
    }

    get switchToggle() {
        return $('~switch');
    }

    get switchText() {
        return $('~switch-text');
    }

    get dropdownField() {
        return $('~text_input');
    }

    // Tapping the field itself does not open the picker, the chevron does
    get dropdownChevron() {
        return $('~dropdown-chevron');
    }

    get pickerWheel() {
        return $('-ios class chain:**/XCUIElementTypePickerWheel');
    }

    get pickerDoneBtn() {
        return $('~done_text');
    }

    get activeBtn() {
        return $('~button-Active');
    }

    get inactiveBtn() {
        return $('~button-Inactive');
    }

    protected async isOpened(): Promise<boolean> {
        return this.screen.isDisplayed();
    }

    async typeText(text: string): Promise<void> {
        await typeInto(this.textInput, text);
        await this.hideKeyboard();
    }

    // The keyboard covers the buttons at the bottom of the screen.
    // driver.hideKeyboard() fails on iOS here, so press Return to end editing
    async hideKeyboard(): Promise<void> {
        if (await driver.isKeyboardShown()) {
            await driver.execute('mobile: keys', { keys: ['\n'] });
            await driver.waitUntil(async () => !(await driver.isKeyboardShown()), {
                timeoutMsg: 'Keyboard did not hide',
            });
        }
    }

    async toggleSwitch(): Promise<void> {
        await this.switchToggle.click();
    }

    async selectDropdownValue(value: string): Promise<void> {
        await this.dropdownChevron.click();
        await this.pickerWheel.waitForDisplayed();
        await this.pickerWheel.setValue(value);
        await this.pickerDoneBtn.click();
    }

    async tapActive(): Promise<void> {
        await this.activeBtn.click();
    }

    async tapInactive(): Promise<void> {
        await this.inactiveBtn.click();
    }

    //reset form
    async resetForm(): Promise<void> {
        await this.closeAlertIfShown();
        if (await this.pickerDoneBtn.isDisplayed()) {
            await this.pickerDoneBtn.click();
        }
        await this.textInput.clearValue();
        await this.hideKeyboard();
    }

    //assertions
    async expectInputResult(text: string): Promise<void> {
        await expect(this.inputResult).toHaveText(text);
    }

    async expectSwitchState(on: boolean, label: string): Promise<void> {
        await expect(this.switchToggle).toHaveAttribute('value', on ? '1' : '0');
        await expect(this.switchText).toHaveText(label);
    }

    async expectDropdownValue(value: string): Promise<void> {
        await expect(this.dropdownField).toHaveAttribute('value', value);
    }

    async expectAlertShown(message: string): Promise<void> {
        await expect(this.alert).toBeDisplayed();
        await this.expectTextVisible(message);
    }

    async expectNoAlert(): Promise<void> {
        await expect(this.alert).not.toExist();
    }

    async expectFormsScreenShown(): Promise<void> {
        await expect(this.textInput).toBeDisplayed();
        await expect(this.activeBtn).toBeDisplayed();
    }
}
