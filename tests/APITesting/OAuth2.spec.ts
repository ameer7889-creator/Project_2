/* 
API end point: https://docs.github.com/en/rest/repos?apiVersion=2026-03-10

==============================================
Github OAuth 2.0 Authentication + API chaining
==============================================

Core OAuth 2.0 Structure

• Resource Owner: The user who owns the data and grants access.
• Client: The application requesting access to the user's data.
• Authorization Server: Verifies the user's identity, gets consent, and issues tokens.
• Resource Server: Hosts the protected API/data and validates access tokens.
• Key Artifacts:
    • Client ID & Client Secret: Credentials identifying the client app (keep the secret on the backend).
    • Scopes: Specific permissions requested (e.g., contacts.readonly).
    • Authorization Code: A short-lived code sent via redirect to swap for tokens.
    • Access Token: A short-lived token used to call protected APIs.
    • Refresh Token: A long-lived token used to get a new access token when it expires.

Pre-Requisite:
-------------
Step 1: Manually create/register an 3rd party OAuth App in Github server
                        
Step 2: Manually get the Client ID and Client scecret ID for the above OAuth App
Client ID:
Ov23liLsZBQI8urBdRbU

Client Secret:
27fd05bb1300dfdff208b873cc03f52fc5406ad1

Step 3: Generate the Authorization Code manually by opening the authorization URL in the browser with client id.
https://github.com/login/oauth/authorize?client_id=Ov23liLsZBQI8urBdRbU&scope=repo,user,delete_repo&redirect_uri=http://localhost:3000/callback
Store the Authorization code in the .env file
AuthORIZATION code = 51e4f6f21b7a8e8905c3

By using client ID, client secret and auth code we have to get the access token

Step 4: Exchnage the Authorization (Server-to-Server) for access token
(This will be done automatically in the first test)

Step 5: Re-use the same Access Token in all remaining tests

Flow:
    
Generate Access Token  
    ⬇
Create Repository
    ⬇
Get Repository
    ⬇
Udate Repository
    ⬇
Verify Update
    ⬇
Delete Repository
    ⬇
Verify Deletion

*/

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { access } from 'node:fs';
import { request } from 'node:http';
import { resourceUsage } from 'node:process';
import { json } from 'node:stream/consumers';
dotenv.config();

const GITHUB_Config = {
    clientId: process.env.GITHUB_CLIENT_ID!,
    clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    autorizationCode: process.env.GITHUB_AUTHORIZATION_CODE!,
    tokenURL: process.env.GITHUB_TOKEN_URL!,
    apiBaseURL: process.env.GITHUB_API_BASE_URL!,
    owner: process.env.GITHUB_USERNAME!
};
let accessToken = '';
let repoName = '';
let updatedDescription = 'Repository updated by Playwright'

test.describe.serial('OAuth Feature', () => {

    //=============================
    //Step 1: Generate Access Token
    //=============================
    test('1 .Generate OAuth2 Access Token', async ({ request }) => {

        const response = await request.post(GITHUB_Config.tokenURL, {
            headers: {
                'Accept': 'application/json',
            },
            form: {
                client_id: GITHUB_Config.clientId,
                client_secret: GITHUB_Config.clientSecret,
                code: GITHUB_Config.autorizationCode,
            }
        })
        expect(response.status()).toBe(200);
        const body = await response.json();
        accessToken = body.access_token;
        console.log("Token:", accessToken);
        expect(accessToken).toBeTruthy();
        console.log("Access Token generated successfully:");
    })

    test('2. Create a new repository', async ({ request }) => {
        repoName = `playwright-repo-${Date.now()}`;
        const response = await request.post(
            `${GITHUB_Config.apiBaseURL}/user/repos`,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    Accept: 'application/vnd.github+json'
                },
                data: {
                    name: repoName,
                    description: 'Repository created using Playwright',
                    private: false
                }
            }
        )
        expect(response.status()).toBe(201);
        const body = await response.json();
        expect(body.name).toBe(repoName);
        console.log("Repository created successfully");

    });

    test('3. Get the repository info', async ({ request })=> {
        const response = await request.get(
            `${GITHUB_Config.apiBaseURL}/repos/${GITHUB_Config.owner}/${repoName}`,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    Accept: 'application/vnd.github+json'
                }
            }
        )
        expect(response.status()).toBe(200);
        const body = await response.json();
        console.log("Repository info: ", body);
        expect(body.name).toBe(repoName);
        expect(body.owner.login).toBe(GITHUB_Config.owner);
        console.log("Repository retrieved successfully");
    });

    test('4. Update Respository', async({request})=>{
        const response = await request.patch(
            `${GITHUB_Config.apiBaseURL}/repos/${GITHUB_Config.owner}/${repoName}`,
            {
                headers:{
                    Authorization: `Bearer ${accessToken}`,
                    Accept: 'application/vnd.github+json'
                },
                data:
                {
                    description: updatedDescription,
                    homepage:'https://playwright.dev',
                    has_issues:true
                }
            }
        )
        expect(response.status()).toBe(200);
        const body = await response.json();
        console.log("Updated body", body);
        expect(body.description).toBe(updatedDescription);
        console.log("Repository updated successfully");
    })

    test('5. Delete Repository', async({request})=>{
        const deletedResponse = await request.delete(
            `${GITHUB_Config.apiBaseURL}/repos/${GITHUB_Config.owner}/${repoName}`,
            {
                headers:{
                    Authorization: `Bearer ${accessToken}`,
                    Accept: 'application/vnd.github+json'
                }
            }
        )
        console.log("Deleted repository response status:", deletedResponse.status());
        expect(deletedResponse.status()).toBe(204);
        console.log("Repositroy deleted successfully");
    });

    test('5. Verify Repository Deletion', async({request})=>{
        const response = await request.get(`${GITHUB_Config.apiBaseURL}/repos/${GITHUB_Config.owner}/${repoName}`,
            {
                headers:{
                    Authorization: `Bearer ${accessToken}`,
                    Accept: 'application/vnd.github+json'
                }
            }
        )
        console.log('Verify Repository Deletion response status: ', response.status());
        expect(response.status()).toBe(404);
        console.log('Repository Deletion verified successfully');
        
    })


})