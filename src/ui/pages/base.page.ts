import type { Page, Locator} from '@playwright/test';
import { expect } from '@playwright/test';

//BasePage contains reusable functions like navigation, waits, clicks, 
// and common utilities so all page classes can inherit them and avoid code duplication.

export class BasePage { 
  constructor(protected page: Page) {} 

  async navigate(url: string) {
    await this.page.goto(url);
    await this.page.waitForLoadState('load');
  }

  async click(locator: Locator) {
    await locator.waitFor({ state: 'visible' });
    await expect(locator).toBeEnabled();
    await locator.click();
  }

  async fill(locator : Locator, value:string){
    await locator.waitFor({ state: 'visible' });
    await expect(locator).toBeEnabled();
    await locator.fill(value);       
   // await this.page.fill(locator,value);
   // await this.page.locator(locator).fill(value);
  }

  async select(locator: string, value: string) {
    await this.page.locator(locator).selectOption(value);
  }
  async getText(Locator : string) {
    return await this.page.textContent(Locator);
  }

  async getTitle() {
    return await this.page.title();
  }

  async  waitForElement(Locator : string) {
    await this.page.waitForSelector(Locator, { state: 'visible' });
  }

  async isElementVisible(Locator: string) {
    return await this.page.isVisible(Locator);
  }
}   