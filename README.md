# ios-appium-project

iOS mobile test automation for the [WebdriverIO native demo app](https://github.com/webdriverio/native-demo-app) with **WebdriverIO 10**, **Appium 3** and the **XCUITest** driver, written in TypeScript with the Page Object Model.

## Requirements

- macOS with Xcode and an **iPhone 17** simulator on **iOS 26.5** (change `wdio.conf.ts` for another device)
- Node.js 20+
- Java 17+ (only for the Allure report)

## Setup

```bash
npm install
```

The app is not stored in the repo. Download the iOS simulator build (`ios.simulator.wdio.native.app.*.zip`) from the
[native-demo-app releases](https://github.com/webdriverio/native-demo-app/releases), unzip it and put it here:

```
apps/wdiodemoapp.app
```

Appium is started automatically by `@wdio/appium-service`, no separate server is needed.

## Running tests

```bash
npm run smoke                     # smoke: tests tagged @smoke, the critical happy paths
npm run regression                # regression: all tests
npm run wdio -- --suite auth      # one group: auth, forms, gestures, app
npm run wdio -- --spec test/specs/forms/forms.e2e.ts   # one file
npm run report                    # build and open the Allure report
npm run typecheck                 # TypeScript check
npm run inspector                 # Appium server with the Inspector plugin
```

## Project structure

```
test/
├── data/       test data and expected messages
├── helpers/    typing into fields, opening tabs
├── pages/      Page Objects, all tab screens extend BasePage
└── specs/      tests grouped by app area
wdio.conf.ts    capabilities, suites, reporters
```

## Covered scenarios

| Area | Tests |
|---|---|
| Login | valid login, invalid email, short password, empty fields, closing the alert, hidden password |
| Sign up | successful sign up, passwords do not match, invalid email, short password, switching forms |
| Forms | text input, switch, dropdown, active button alert, alert buttons, inactive button |
| Swipe | swipe left, to the last card, swipe back, scroll to a hidden element |
| Drag | one puzzle piece, full puzzle, reset with Retry |
| App state | app is active, backgrounding, restart |

Smoke tests (`@smoke` in the test title): valid login, successful sign up, text input, switch,
swipe left, one puzzle piece, app is active. To add a test to smoke, append ` @smoke` to its title.

## Notes

- The app is not restarted between tests: each spec opens its tab once and resets the screen in `afterEach`.
- Password fields are typed key by key with `mobile: keys`, because `setValue` drops letters in secure fields on this simulator (`test/helpers/input.ts`).
- `appium:autoFillPasswords: false` turns off the iOS "Use Strong Password?" panel on the sign up form.
- Sign up passwords do not start with an uppercase letter: a leading capital is typed differently in the two password fields on this simulator.
- Landscape is not tested: the iPhone build of the app supports portrait only.
