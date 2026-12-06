import SignupPage from '../../pages/auth/signupPage.ts';
import { signupData, signupMessages } from '../../data/signupData.ts';

describe('sign up tests', () => {
    const signup = new SignupPage();

    before(async () => {
        await signup.open();
    });

    afterEach(async () => {
        await signup.resetForm();
    });

    it('Successful sign up @smoke', async () => {
        const { email, password, repeatPassword } = signupData.valid;
        await signup.signUp(email, password, repeatPassword);
        await signup.expectSuccessMessageVisible(signupMessages.success);
    });

    it('Passwords do not match', async () => {
        const { email, password, repeatPassword } = signupData.passwordsDoNotMatch;
        await signup.signUp(email, password, repeatPassword);
        await signup.expectErrorVisible(signupMessages.passwordsDoNotMatch);
        await signup.expectErrorHidden(signupMessages.shortPassword);
    });

    it('Invalid email', async () => {
        const { email, password, repeatPassword } = signupData.invalidEmail;
        await signup.signUp(email, password, repeatPassword);
        await signup.expectErrorVisible(signupMessages.invalidEmail);
        await signup.expectErrorHidden(signupMessages.passwordsDoNotMatch);
    });

    it('Short password', async () => {
        const { email, password, repeatPassword } = signupData.shortPassword;
        await signup.signUp(email, password, repeatPassword);
        await signup.expectErrorVisible(signupMessages.shortPassword);
        await signup.expectErrorHidden(signupMessages.invalidEmail);
    });

    it('Switching forms', async () => {
        await signup.expectSignUpFormShown();
        await signup.openLoginForm();
        await signup.expectLoginFormShown();
        await signup.openSignUpForm();
        await signup.expectSignUpFormShown();
    });
});
