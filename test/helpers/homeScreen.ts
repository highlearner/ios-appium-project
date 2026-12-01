const APP_NAME = 'wdiodemoapp';
const BUNDLE_ID = 'org.wdiodemoapp';

//appicon
export const appIcon = () => $(`~${APP_NAME}`);

//go to home screen
export async function goToHomeScreen() {
    await driver.execute('mobile: pressButton', { name: 'home' });
}

//Searh app icon on screens
export async function openAppFromHomeScreen(maxPages = 5) {
    for (let page = 0; page < maxPages; page++) {
        if (await appIcon().isDisplayed()) {
            await appIcon().click();
            await driver.waitUntil(
                async () => (await driver.execute('mobile: queryAppState', { bundleId: BUNDLE_ID })) === 4,
                { timeoutMsg: `${APP_NAME} did not open after tapping its icon` },
            );
            return;
        }
        await driver.execute('mobile: swipe', { direction: 'left' });
    }
}
