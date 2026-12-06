import BasePage from '../basePage.ts';

export default class SwipePage extends BasePage {
    constructor() {
        super('Swipe');
    }

    get screen() {
        return $('~Swipe-screen');
    }

    get carousel() {
        return $('~Carousel');
    }

    card(index: number) {
        return $(`~__CAROUSEL_ITEM_${index}__`);
    }

    protected async isOpened(): Promise<boolean> {
        return this.carousel.isDisplayed();
    }

    async swipeLeft(): Promise<void> {
        await this.swipeCarousel('left');
    }

    async swipeRight(): Promise<void> {
        await this.swipeCarousel('right');
    }

    private async swipeCarousel(direction: 'left' | 'right'): Promise<void> {
        await driver.execute('mobile: swipe', { direction, elementId: await this.carousel.elementId });
        await this.waitToStopMoving(this.card(0));
    }

    // Content keeps moving by inertia after a gesture, so wait until the element stops changing position
    private async waitToStopMoving(element: ChainablePromiseElement): Promise<void> {
        let last = '';
        await driver.waitUntil(async () => {
            const current = JSON.stringify(await element.getLocation());
            const stopped = current === last;
            last = current;
            return stopped;
        }, { interval: 300, timeoutMsg: 'Element did not stop moving' });
    }

    // The current card is the one closest to the left edge of the screen
    async currentCardIndex(cardsCount: number): Promise<number> {
        let current = 0;
        let minDistance = Infinity;
        for (let i = 0; i < cardsCount; i++) {
            const { x } = await this.card(i).getLocation();
            if (Math.abs(x) < minDistance) {
                minDistance = Math.abs(x);
                current = i;
            }
        }
        return current;
    }

    async swipeToLastCard(cardsCount: number): Promise<void> {
        for (let i = 0; i < cardsCount; i++) {
            await this.swipeLeft();
        }
    }

    // mobile: swipe and mobile: scroll do not scroll this screen (the swipe lands on the carousel
    // and turns horizontal), so drag a finger along the bottom part of the screen instead
    private async scrollScreen(direction: 'down' | 'up'): Promise<void> {
        const { x, y, width, height } = await driver.getElementRect(await this.screen.elementId);
        const centerX = x + width / 2;
        const lowY = y + height * 0.9;
        const highY = y + height * 0.25;
        const [fromY, toY] = direction === 'down' ? [lowY, highY] : [highY, lowY];
        await driver.execute('mobile: dragFromToForDuration', { duration: 0.2, fromX: centerX, fromY, toX: centerX, toY });
        await this.waitToStopMoving(this.carousel);
    }

    async scrollToText(value: string, maxScrolls = 5): Promise<void> {
        for (let i = 0; i < maxScrolls && !(await this.text(value).isDisplayed()); i++) {
            await this.scrollScreen('down');
        }
    }

    //reset screen: back to the top and to the first card
    async resetScreen(cardsCount: number, maxScrolls = 5): Promise<void> {
        for (let i = 0; i < maxScrolls && !(await this.carousel.isDisplayed()); i++) {
            await this.scrollScreen('up');
        }
        for (let i = 0; i < cardsCount && (await this.currentCardIndex(cardsCount)) !== 0; i++) {
            await this.swipeRight();
        }
    }

    //assertions
    async expectCurrentCard(index: number, title: string, cardsCount: number): Promise<void> {
        expect(await this.currentCardIndex(cardsCount)).toBe(index);
        await this.expectTextVisible(title);
    }
}
