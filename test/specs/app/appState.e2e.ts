import AppPage from '../../pages/app/appPage.ts';
import FormsPage from '../../pages/forms/formsPage.ts';
import LoginPage from '../../pages/auth/loginPage.ts';
import { appData, appStates } from '../../data/appData.ts';

describe('app state tests', () => {
    const app = new AppPage(appData.bundleId);
    const forms = new FormsPage();
    const login = new LoginPage();

    it('AS-01 App is active @smoke', async () => {
        await app.expectState(appStates.runningInForeground);
    });

    it('AS-02 Backgrounding', async () => {
        await forms.open();
        await forms.typeText(appData.formsText);
        await app.sendToBackground(appData.backgroundSeconds);
        await app.expectState(appStates.runningInForeground);
        await app.expectTabSelected('Forms');
        await expect(forms.textInput).toHaveAttribute('value', appData.formsText);
        await forms.expectInputResult(appData.formsText);
    });

    // The only test that closes the app: closing it is the scenario itself
    it('AS-03 Restart', async () => {
        await login.open();
        await app.restart();
        await app.expectState(appStates.runningInForeground);
        await app.expectHomeScreenShown();
        await app.expectTabSelected('Home');
    });
});
