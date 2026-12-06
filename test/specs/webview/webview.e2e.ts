import WebviewPage from '../../pages/webview/webviewPage.ts';
import { webviewData } from '../../data/appData.ts';

describe('webview tests', () => {
    const webview = new WebviewPage();

    before(async () => {
        await webview.open();
    });

    // A failed test must not leave the next one in the web context
    afterEach(async () => {
        await webview.switchToNative();
    });

    it('WV-01 Context appears', async () => {
        await webview.expectWebviewContext();
    });

    it('WV-02 Web page check', async () => {
        await webview.switchToWebview();
        await webview.expectPageLoaded(webviewData.titlePart, webviewData.headingSelector);
    });

    it('WV-03 Back to native', async () => {
        await webview.switchToWebview();
        await webview.switchToNative();
        await webview.goHome();
        await webview.expectHomeScreenShown();
    });
});
