import { test, expect, request as pwRequest} from '@playwright/test'
import { authenticatedAPIContext} from './auth.setup.api.spec'
  
test('Login via API', async() => {
    const api = await authenticatedAPIContext();

    const response = await api.get('/login');
    expect(response.status()).toBe(202);
    console.log('API authentication successful..');
});
