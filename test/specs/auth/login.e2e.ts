import LoginPage from '../../pages/auth/loginPage.ts';
import { loginData, loginMessages } from '../../data/loginData.ts';

describe('login tests', () => {
    const login = new LoginPage();

    before(async () => {
        await login.open();
    });

    afterEach(async () => {
        await login.resetForm();
    });

    it('Enter a valid email and password @smoke', async () => {
        await login.login(loginData.valid.email, loginData.valid.password);
        await login.expectSuccessMessageVisible(loginMessages.success);
    });

    it('Invalid email', async () => {
        await login.login(loginData.invalidEmail.email, loginData.invalidEmail.password);
        await login.expectErrorVisible(loginMessages.invalidEmail);
        await login.expectSuccessMessageHidden(loginMessages.success);
    });

    it('Short password', async () => {
        await login.login(loginData.shortPassword.email, loginData.shortPassword.password);
        await login.expectErrorVisible(loginMessages.shortPassword);
        await login.expectErrorHidden(loginMessages.invalidEmail);
    });

    it('Empty fields', async () => {
        await login.login(loginData.emptyFields.email, loginData.emptyFields.password);
        await login.expectErrorVisible(loginMessages.invalidEmail);
        await login.expectErrorVisible(loginMessages.shortPassword);
    });

    it('Closing the alert', async () => {
        await login.login(loginData.valid.email, loginData.valid.password);
        await login.expectSuccessMessageVisible(loginMessages.success);
        await login.closeAlert();
        await login.expectSuccessMessageHidden(loginMessages.success);
    });

    it('Password is hidden', async () => {
        await login.enterPassword(loginData.valid.password);
        await login.expectPasswordHidden(loginData.valid.password);
    });
});
