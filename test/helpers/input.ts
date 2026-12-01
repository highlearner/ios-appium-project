// Plain fields: wait for the keyboard (otherwise the first characters get lost) and type the whole string.
// Secure fields: addValue drops letters there, so type key by key via mobile: keys.
// On sign up forms iOS shows the "Use Strong Password?" panel instead of the keyboard,
// and keys typed while it is open get lost, so close it first
export async function typeInto(field: ChainablePromiseElement, text: string): Promise<void> {
    const isSecure = await field.getAttribute('type') === 'XCUIElementTypeSecureTextField';

    await field.clearValue();
    await field.click();

    if (isSecure) {
        await driver.pause(500);
        await dismissStrongPasswordPanel();
        if (text) {
            await driver.execute('mobile: keys', { keys: text.split('') });
        }
        return;
    }

    await driver.waitUntil(() => driver.isKeyboardShown(), {
        timeoutMsg: 'Keyboard did not appear',
    });
    if (text) {
        await field.addValue(text);
    }
}

async function dismissStrongPasswordPanel(): Promise<void> {
    if (await $('~GenerateStrongPasswordButton').isExisting()) {
        await $('~xmark').click();
        await driver.pause(300);
    }
}
