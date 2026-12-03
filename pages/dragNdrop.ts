import{Page} from '@playwright/test'

export class dd {
    constructor(private page: Page) {}

    async drgNdrp()
    {
         await this.page.locator('#nav-advanced-elements').click();

        const source = this.page.locator('#drag-source');
        const target = this.page.locator('#drop-target');
         await source.dragTo(target)

    }

}