
import { authenticatedAPIContext } from '../auth/auth.setup.api.js'; //Imports the login function wrote earlier.
import fs from 'fs';

async function globalsetup() {   //It has no fixtures ({}) because it doesn’t need page or browser.
    //await authenticatedAPIContext(); //The function authenticatedAPIContext() returns a logged‑in API context
    // Calls your login function. 
    // Save the token or credentials to a file
    const token = await authenticatedAPIContext();
    fs.writeFileSync('api-auth.json', JSON.stringify({token}, null, 2 )); 
};
export default globalsetup;