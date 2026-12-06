import DragPage from '../../pages/gestures/dragPage.ts';
import { dragData, dragMessages } from '../../data/gesturesData.ts';

describe('drag tests', () => {
    const drag = new DragPage();

    before(async () => {
        await drag.open();
    });

    afterEach(async () => {
        await drag.resetPuzzle();
    });

    it('DR-01 One puzzle piece @smoke', async () => {
        await drag.dragPiece(dragData.firstPiece);
        await drag.expectPiecePlaced(dragData.firstPiece);
    });

    it('DR-02 Full puzzle', async () => {
        await drag.dragPieces(dragData.allPieces);
        await drag.expectPuzzleSolved(dragMessages.successTitle, dragMessages.successText);
    });

    it('DR-03 Reset', async () => {
        await drag.dragPieces(dragData.allPieces);
        await drag.expectPuzzleSolved(dragMessages.successTitle, dragMessages.successText);
        await drag.retry();
        await drag.expectInitialState(dragData.allPieces, dragMessages.successTitle);
    });
});
