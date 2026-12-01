import { typeInto } from '../../helpers/input.ts';

export default class SignupPage {
    get loginTab() {
        return $('~Login');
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

    get alertOkBtn() {
        return $('~OK');
    }

    // Opens the Login tab from the start screen; the tab id is unique only outside the Login screen
    async open(): Promise<void> {
        await this.loginTab.click();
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

    async closeAlert(): Promise<void> {
        await this.alertOkBtn.click();
    }

    // Resets the form between tests without restarting the app.
    // Error texts stay, but they are re-evaluated on the next SIGN UP tap
    async resetForm(): Promise<void> {
        if (await this.alertOkBtn.isExisting()) {
            await this.closeAlert();
        }
        await this.emailField.clearValue();
        await this.passwordField.clearValue();
        if (await this.repeatPasswordField.isDisplayed()) {
            await this.repeatPasswordField.clearValue();
        }
    }

    //assertions
    async expectSuccessMessageVisible(msg: string): Promise<void> {
        await expect($(`~${msg}`)).toBeDisplayed();
    }

    // Error text has 2 elements with the same id (container and text), hence strict: false
    errorText(msg: string) {
        return $(`~${msg}`, { strict: false });
    }

    async expectErrorVisible(msg: string): Promise<void> {
        await expect(this.errorText(msg)).toBeDisplayed();
    }

    async expectErrorHidden(msg: string): Promise<void> {
        await expect(this.errorText(msg)).not.toBeDisplayed();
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
