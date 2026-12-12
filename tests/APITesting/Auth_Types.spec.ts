import { test, expect } from '@playwright/test';
import dotenv from 'dotenv'; // Import the dotenv package to load environment variables
dotenv.config(); // Load environment variables from the .env file
import buffer, { resolveObjectURL } from 'buffer'; // Import the buffer module to handle binary data and encoding

test.describe('API Authentication types and examples', async () => {

    //1. No Auth type
    test('1. No Authentication', async ({ request }) => {
        //Step 1: Send GET request
        const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
        //Step 2: Verify status response code
        expect(response.status()).toBe(200);
        //Step: Read the body of response with .json() method
        const responseBody = await response.json();
        console.log(responseBody);
        //Validations on the response
        expect(responseBody.userId).toBe(1);
        expect(responseBody.id).toBe(1);
        expect(responseBody).toHaveProperty('body');
        expect(responseBody).toHaveProperty('title');

    });

    //2. Basic Auth Type- uses Uses username and password encoded with Base64.

    /* https://postman-echo.com/basic-auth
    username: postman
    password: password */
    // Architecture:  Client(user)----->Server (Application)
    test('2. Basic Auth', async ({ request }) => {

        const username = process.env.BASIC_AUth_USERNAME;
        const password = process.env.BASIC_AUth_PASSWORD;

        //this will ocnvert the credentilas to encoded string format
        const base64Credentials = Buffer.from(`${username}:${password}`).toString('base64');
        console.log(base64Credentials); //cG9zdG1hbjpwYXNzd29yZA==

        const response = await request.get('https://postman-echo.com/basic-auth', {
            headers: {
                // manually setting basic auth header (alternative method)
                Authorization: `Basic ${base64Credentials}`
            }
        });

        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        console.log(responseBody);
        expect(responseBody.authenticated).toBe(true);

    });

    //3. API Key authentication Type
    //Note: we have to sign up for a free api key at 'https://openweathermap.org/api'
    //https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key} - practice endpoint
    // Architecture: Developer(we) ----> Client(application)----->Server(API provider)

    test('3. API key authentication(open weather API)', async ({ request }) => {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        const city = 'Hyderabad'

        /*  if (!apiKey) {
             test.skip(true, 'Set OPENWEATHER_API_KEY in Project_2/.env to run this test.');
             return;
         } */

        const response = await request.get('https://api.openweathermap.org/data/2.5/weather',
            {
                params: {
                    q: "Hyderabad",
                    appid: apiKey!,
                },
            });
        expect(response.status()).toBe(200);
        const weatherData = await response.json();
        console.log(weatherData);

        expect(weatherData.name).toBe(city);
        expect(weatherData).toHaveProperty('main');
        expect(weatherData).toHaveProperty('sys');
    });

    //4. Bearer Token (JWT - Json Web Token)
    //Architecture: Client ---> Auth Server(auth token provider) ---->API Server
    //Github - https://api.github.com/user/repos - api endpoint

    test('4. Bearer Token Authentication for github - Get User Repositories', async ({ request }) => {
        const token = process.env.GITHUB_TOKEN;
        const response = await request.get('https://api.github.com/user/repos',
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
        expect(response.status()).toBe(200);
        const repositories = await response.json();
        //console.log(repositories);

        for(const repository of repositories){
            console.log(repository.name, repository.id);
        }

    })






});