// Taps a tab in the bottom bar until the expected screen is shown.
// The first tap right after launch can get lost while the app is still loading, so retry it.
// Taps only while the screen is not opened: on the Login screen the "Login" id matches several elements
export async function openTab(tab: string, isOpened: () => Promise<boolean>, attempts = 3): Promise<void> {
    for (let i = 0; i < attempts; i++) {
        if (await isOpened()) {
            return;
        }
        await $(`~${tab}`).click();
        const opened = await driver.waitUntil(isOpened, { timeout: 3000 }).catch(() => false);
        if (opened) {
            return;
        }
    }
    throw new Error(`${tab} tab did not open`);
}

// Most screens have a container with the "<Name>-screen" accessibility id
export async function openTabWithScreen(tab: string, screenId: string): Promise<void> {
    await openTab(tab, () => $(`~${screenId}`).isDisplayed());
}
