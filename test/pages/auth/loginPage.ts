export default class LoginPage {
    get loginTab() {
        return $('~Login');
    }

    get emailField() {
        return $('~input-email');
    }

    get passwordField() {
        return $('~input-password');
    }

    get loginBtn(){
        return $('~button-LOGIN');
    }

    get alertOkBtn() {
        return $('~OK');
    }

    async open(): Promise<void> {
        await this.loginTab.click();
        await this.emailField.waitForDisplayed();
    }

    // setValue/addValue на цьому симуляторі губить символи (у полі пароля — всі літери),
    // тому фокусуємо поле і друкуємо через mobile: keys
    private async typeInto(field: ChainablePromiseElement, text: string): Promise<void> {
        await field.clearValue();
        await field.click();
        await driver.waitUntil(() => driver.isKeyboardShown(), {
            timeoutMsg: 'Клавіатура не з\'явилась',
        });
        if (text) {
            await driver.execute('mobile: keys', { keys: text.split('') });
        }
    }

    async enterEmail(email: string): Promise<void> {
        await this.typeInto(this.emailField, email);
    }

    async enterPassword(password: string): Promise<void> {
        await this.typeInto(this.passwordField, password);
    }

    async login(email: string, password: string): Promise<void> {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.loginBtn.click();
    }

    async closeAlert(): Promise<void> {
        await this.alertOkBtn.click();
    }

    //reset form
    async resetForm(): Promise<void> {
        if (await this.alertOkBtn.isExisting()) {
            await this.closeAlert();
        }
        await this.emailField.clearValue();
        await this.passwordField.clearValue();
    }

    //assertions
    async expectSuccessMessageVisible(msg: string): Promise<void>{
        await expect($(`~${msg}`)).toBeDisplayed();
    }

    async expectSuccessMessageHidden(msg: string): Promise<void> {
        await expect($(`~${msg}`)).not.toBeDisplayed();
    }

    // Текст помилки має 2 елементи з однаковим id (контейнер і сам текст), тому strict: false
    errorText(msg: string) {
        return $(`~${msg}`, { strict: false });
    }

    async expectErrorVisible(msg: string): Promise<void> {
        await expect(this.errorText(msg)).toBeDisplayed();
    }

    async expectErrorHidden(msg: string): Promise<void> {
        await expect(this.errorText(msg)).not.toBeDisplayed();
    }

    async expectPasswordHidden(password: string): Promise<void> {
        await expect(this.passwordField).toHaveAttribute('type', 'XCUIElementTypeSecureTextField');
        await expect(this.passwordField).not.toHaveAttribute('value', password);
    }
}
