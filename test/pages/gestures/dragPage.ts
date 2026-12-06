import BasePage from '../basePage.ts';

export default class DragPage extends BasePage {
    constructor() {
        super('Drag');
    }

    get screen() {
        return $('~Drag-drop-screen');
    }

    // Resets the puzzle at any moment
    get renewBtn() {
        return $('~renew');
    }

    get retryBtn() {
        return $('~button-Retry');
    }

    // Piece in the bottom panel
    piece(id: string) {
        return $(`~drag-${id}`);
    }

    // Empty slot on the image
    slot(id: string) {
        return $(`~drop-${id}`);
    }

    protected async isOpened(): Promise<boolean> {
        return this.screen.isDisplayed();
    }

    async dragPiece(id: string): Promise<void> {
        await this.piece(id).dragAndDrop(this.slot(id));
    }

    async dragPieces(ids: string[]): Promise<void> {
        for (const id of ids) {
            await this.dragPiece(id);
        }
    }

    async retry(): Promise<void> {
        await this.retryBtn.click();
    }

    //reset puzzle
    async resetPuzzle(): Promise<void> {
        if (await this.retryBtn.isExisting()) {
            await this.retry();
        } else {
            await this.renewBtn.click();
        }
    }

    //assertions
    // A placed piece leaves the panel and fills its slot, so both elements disappear
    async expectPiecePlaced(id: string): Promise<void> {
        await expect(this.piece(id)).not.toExist();
        await expect(this.slot(id)).not.toExist();
    }

    async expectPuzzleSolved(title: string, message: string): Promise<void> {
        await this.expectTextVisible(title);
        await this.expectTextVisible(message);
        await expect(this.retryBtn).toBeDisplayed();
    }

    async expectInitialState(ids: string[], title: string): Promise<void> {
        await expect(this.text(title)).not.toExist();
        for (const id of ids) {
            await expect(this.piece(id)).toBeDisplayed();
            await expect(this.slot(id)).toExist();
        }
    }
}
