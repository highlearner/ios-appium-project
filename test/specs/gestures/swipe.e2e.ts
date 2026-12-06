import SwipePage from '../../pages/gestures/swipePage.ts';
import { swipeData } from '../../data/gesturesData.ts';

describe('swipe tests', () => {
    const swipe = new SwipePage();
    const { cardsCount, firstCard, secondCard, lastCard } = swipeData;

    before(async () => {
        await swipe.open();
    });

    afterEach(async () => {
        await swipe.resetScreen(cardsCount);
    });

    it('SW-01 Swipe left @smoke', async () => {
        await swipe.swipeLeft();
        await swipe.expectCurrentCard(secondCard.index, secondCard.title, cardsCount);
    });

    it('SW-02 To the last card', async () => {
        await swipe.swipeToLastCard(cardsCount);
        await swipe.expectCurrentCard(lastCard.index, lastCard.title, cardsCount);
        await swipe.swipeLeft();
        await swipe.expectCurrentCard(lastCard.index, lastCard.title, cardsCount);
    });

    it('SW-03 Swipe back', async () => {
        await swipe.swipeLeft();
        await swipe.expectCurrentCard(secondCard.index, secondCard.title, cardsCount);
        await swipe.swipeRight();
        await swipe.expectCurrentCard(firstCard.index, firstCard.title, cardsCount);
    });

    it('SW-04 Hidden element', async () => {
        await swipe.scrollToText(swipeData.hiddenText);
        await swipe.expectTextVisible(swipeData.hiddenText);
    });
});
