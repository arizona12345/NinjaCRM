import * as dotenv from 'dotenv';
dotenv.config();
console.log("LOADER FILE EXECUTED");

export const config = {
    baseURL : process.env.BASE_URL!,
    username : process.env.NINJA_USERNAME!,
    password : process.env.NINJA_PASSWORD!,
}