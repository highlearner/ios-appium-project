import BasePage from '../basePage.ts';
import { typeInto } from '../../helpers/input.ts';

export default class LoginPage extends BasePage {
    constructor() {
        super('Login');
    }

    get emailField() {
        return $('~input-email');
    }

    get passwordField() {
        return $('~input-password');
    }

    get loginBtn() {
        return $('~button-LOGIN');
    }

    protected async isOpened(): Promise<boolean> {
        return this.emailField.isDisplayed();
    }

    async enterEmail(email: string): Promise<void> {
        await typeInto(this.emailField, email);
    }

    async enterPassword(password: string): Promise<void> {
        await typeInto(this.passwordField, password);
    }

    async login(email: string, password: string): Promise<void> {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.loginBtn.click();
    }

    //reset form
    async resetForm(): Promise<void> {
        await this.closeAlertIfShown();
        await this.emailField.clearValue();
        await this.passwordField.clearValue();
    }

    //assertions
    async expectSuccessMessageVisible(msg: string): Promise<void> {
        await this.expectTextVisible(msg);
    }

    async expectSuccessMessageHidden(msg: string): Promise<void> {
        await this.expectTextHidden(msg);
    }

    async expectErrorVisible(msg: string): Promise<void> {
        await this.expectTextVisible(msg);
    }

    async expectErrorHidden(msg: string): Promise<void> {
        await this.expectTextHidden(msg);
    }

    async expectPasswordHidden(password: string): Promise<void> {
        await expect(this.passwordField).toHaveAttribute('type', 'XCUIElementTypeSecureTextField');
        await expect(this.passwordField).not.toHaveAttribute('value', password);
    }
}
