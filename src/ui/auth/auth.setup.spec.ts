import { test as setup} from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
require('dotenv').config();


setup('authenticate user-login', async({page}) => {
    const lp = new LoginPage(page); 
    await lp.navigate(process.env.BASE_URL!);
    await lp.login(process.env.NINJA_USERNAME!, process.env.NINJA_PASSWORD!);
    await page.waitForURL('**/campaigns'); // adjust to your app
    await page.context().storageState({path: './utils/auth_user.json'});
});