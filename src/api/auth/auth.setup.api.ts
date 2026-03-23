import {request as pwRequest} from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();


export async function authenticatedAPIContext() { //The function authenticatedAPIContext() returns a logged‑in API context
    const apiContext = await pwRequest.newContext({ //Creates a new API request context (like an HTTP client).
        baseURL: process.env.BASE_URL!,             //Sets the base URL for all API calls.
        httpCredentials: {
            username: process.env.NINJA_USERNAME!, // ! tells TypeScript “I promise this env variable exists”.
            password: process.env.NINJA_PASSWORD!
        }                   
    });                                             //Sends Basic Auth credentials with every request.
    const response = await apiContext.get('/login');
     console.log("STATUS:", response.status());
     console.log("TEXT:", await response.text()); //Calls the /login endpoint to verify credentials.
    if(response.status() != 202)
    {
        throw new Error('Login failed : {response.status()}');
    }
    const body = await response.json();
    console.log("LOGIN RESPONSE BODY:", body);
    
    //return apiContext;
    return body.jwtToken; // API returns jwt
}