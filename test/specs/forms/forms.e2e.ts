import FormsPage from '../../pages/forms/formsPage.ts';
import { formsData, formsMessages } from '../../data/formsData.ts';

describe('forms tests', () => {
    const forms = new FormsPage();

    before(async () => {
        await forms.open();
    });

    afterEach(async () => {
        await forms.resetForm();
    });

    it('FM-01 Text input @smoke', async () => {
        await forms.typeText(formsData.inputText);
        await forms.expectInputResult(formsData.inputText);
    });

    it('FM-02 Switch @smoke', async () => {
        await forms.expectSwitchState(false, formsMessages.switchOff);
        await forms.toggleSwitch();
        await forms.expectSwitchState(true, formsMessages.switchOn);
        await forms.toggleSwitch();
        await forms.expectSwitchState(false, formsMessages.switchOff);
    });

    it('FM-03 Dropdown', async () => {
        await forms.selectDropdownValue(formsData.dropdownValue);
        await forms.expectDropdownValue(formsData.dropdownValue);
    });

    it('FM-04 Active button', async () => {
        await forms.tapActive();
        await forms.expectAlertShown(formsMessages.activeAlert);
        for (const button of formsData.alertButtons) {
            await expect(forms.alertBtn(button)).toBeDisplayed();
        }
    });

    it('FM-05 Alert buttons', async () => {
        for (const button of formsData.alertButtons) {
            await forms.tapActive();
            await forms.expectAlertShown(formsMessages.activeAlert);
            await forms.closeAlert(button);
            await forms.expectNoAlert();
            await forms.expectFormsScreenShown();
        }
    });

    it('FM-06 Inactive button', async () => {
        await forms.tapInactive();
        // Give a possible alert time to show up before checking it is not there
        await driver.pause(1000);
        await forms.expectNoAlert();
    });
});
