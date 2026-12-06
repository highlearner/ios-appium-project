import BasePage from '../basePage.ts';
import { typeInto } from '../../helpers/input.ts';

export default class SignupPage extends BasePage {
    constructor() {
        super('Login');
    }

    get signUpFormBtn() {
        return $('~button-sign-up-container');
    }

    get loginFormBtn() {
        return $('~button-login-container');
    }

    get emailField() {
        return $('~input-email');
    }

    get passwordField() {
        return $('~input-password');
    }

    get repeatPasswordField() {
        return $('~input-repeat-password');
    }

    get signUpBtn() {
        return $('~button-SIGN UP');
    }

    get loginBtn() {
        return $('~button-LOGIN');
    }

    protected async isOpened(): Promise<boolean> {
        return this.emailField.isDisplayed();
    }

    // The Login tab opens the login form, switch to sign up after it
    async open(): Promise<void> {
        await super.open();
        await this.openSignUpForm();
    }

    async openSignUpForm(): Promise<void> {
        await this.signUpFormBtn.click();
        await this.repeatPasswordField.waitForDisplayed();
    }

    async openLoginForm(): Promise<void> {
        await this.loginFormBtn.click();
        await this.loginBtn.waitForDisplayed();
    }

    async enterEmail(email: string): Promise<void> {
        await typeInto(this.emailField, email);
    }

    async enterPassword(password: string): Promise<void> {
        await typeInto(this.passwordField, password);
    }

    async enterRepeatPassword(password: string): Promise<void> {
        await typeInto(this.repeatPasswordField, password);
    }

    async signUp(email: string, password: string, repeatPassword: string): Promise<void> {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.enterRepeatPassword(repeatPassword);
        await this.signUpBtn.click();
    }

    // Resets the form between tests without restarting the app.
    // Error texts stay, but they are re-evaluated on the next SIGN UP tap
    async resetForm(): Promise<void> {
        await this.closeAlertIfShown();
        await this.emailField.clearValue();
        await this.passwordField.clearValue();
        if (await this.repeatPasswordField.isDisplayed()) {
            await this.repeatPasswordField.clearValue();
        }
    }

    //assertions
    async expectSuccessMessageVisible(msg: string): Promise<void> {
        await this.expectTextVisible(msg);
    }

    async expectErrorVisible(msg: string): Promise<void> {
        await this.expectTextVisible(msg);
    }

    async expectErrorHidden(msg: string): Promise<void> {
        await this.expectTextHidden(msg);
    }

    async expectSignUpFormShown(): Promise<void> {
        await expect(this.repeatPasswordField).toBeDisplayed();
        await expect(this.signUpBtn).toBeDisplayed();
        await expect(this.loginBtn).not.toBeDisplayed();
    }

    async expectLoginFormShown(): Promise<void> {
        await expect(this.loginBtn).toBeDisplayed();
        await expect(this.repeatPasswordField).not.toBeDisplayed();
        await expect(this.signUpBtn).not.toBeDisplayed();
    }
}
