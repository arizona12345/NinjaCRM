import { test as apiFixture, request } from '@playwright/test';
import type { APIRequestContext } from '@playwright/test';
import { authenticatedAPIContext } from '../auth/auth.setup.api.js';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

type APIFixtures = {
    api : APIRequestContext;
}
export const test = apiFixture.extend<APIFixtures>({
    api : async({}, use) => {
        const { token } = JSON.parse(fs.readFileSync('api-auth.json', 'utf-8'));
        const apiContext = await request.newContext({
            baseURL: process.env.BASE_URL!,
            extraHTTPHeaders: {
                Authorization: `Bearer ${token}`
            }
        })
        await use(apiContext); 
    }
});
 
export const expect = test.expect;