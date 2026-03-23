import {test, expect} from '@playwright/test';
import { LoginPage} from '../pages/login.page.js';
import dotenv from 'dotenv';
dotenv.config();

test.beforeEach(async({page}) => {
    const lp = new LoginPage(page);
    await lp.navigate(process.env.BASE_URL!);
})
test('login to NinjaCRM', async({page}) => {
    const lp = new LoginPage(page);
    await lp.login(process.env.USERNAME!, process.env.PASSWORD!);
    console.log("TITLE AFTER LOGIN:", await page.title());
    await expect(page).toHaveTitle('Ninza CRM');
  //  await expect(page.getByRole('heading', { name: 'Campaigns' })).toBeVisible();
    
})