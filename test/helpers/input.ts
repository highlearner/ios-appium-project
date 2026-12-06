// Plain fields: wait for the keyboard (otherwise the first characters get lost) and type the whole string.
// Secure fields: addValue drops letters there, so type key by key via mobile: keys.
// The "Use Strong Password?" panel is turned off by the appium:autoFillPasswords capability
export async function typeInto(field: ChainablePromiseElement, text: string): Promise<void> {
    const isSecure = await field.getAttribute('type') === 'XCUIElementTypeSecureTextField';

    await field.clearValue();
    await field.click();
    await driver.waitUntil(() => driver.isKeyboardShown(), {
        timeoutMsg: 'Keyboard did not appear',
    });

    if (!text) {
        return;
    }
    if (isSecure) {
        await driver.execute('mobile: keys', { keys: text.split('') });
    } else {
        await field.addValue(text);
    }
}
