// Swipe screen test data (wdio demo app carousel, cards are numbered from 0)
export const swipeData = {
    cardsCount: 6,
    firstCard: { index: 0, title: 'FULLY OPEN SOURCE' },
    secondCard: { index: 1, title: 'GREAT COMMUNITY' },
    lastCard: { index: 5, title: 'COMPATIBLE' },
    hiddenText: 'You found me!!!',
};

// Drag screen test data: piece ids, l/c/r = left/center/right column, 1-3 = row
export const dragData = {
    firstPiece: 'l1',
    allPieces: ['l1', 'l2', 'l3', 'c1', 'c2', 'c3', 'r1', 'r2', 'r3'],
};

export const dragMessages = {
    successTitle: 'Congratulations',
    successText: 'You made it, click retry if you want to try it again.',
};
