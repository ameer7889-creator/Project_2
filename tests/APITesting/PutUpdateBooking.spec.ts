//Create booking----> booking id
//booking id ------> Get the booking(Optional)
//get the token ----> 
//booking id + request paylod(json)+token ------> Partial Update the booking (patch)
//booking id + request paylod(json) +token ------> full Update the booking (put)
//booking id + token ------> Delete the booking

import { test, expect } from '@playwright/test'
import fs from 'fs'

const baseURL = 'https://restful-booker.herokuapp.com';

//Reusable utility function to read the Json files

function readJson(filePath: string) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

test('Update booking - Create, Get and update a bookig record', async ({ request }) => {

    //Step1: getting the payload from json file using below re-usable method and creating post request
    const createBookingData = readJson('Project_2/testData/post_request_body.json');
    const createResponse = await request.post(`${baseURL}/booking`, { data: createBookingData });

    expect(createResponse.status()).toBe(200);
    expect(createResponse.statusText()).toBe('OK');

    const bookingResponseBody = await createResponse.json();
    const bookingId = bookingResponseBody.bookingid; //extracting booking id from response body

    //Step2: Get the created booking useing GET request
    const getResponse = await request.get(`${baseURL}/booking/${bookingId}`);
    expect(getResponse.ok()).toBeTruthy();
    const bookingDetails = await getResponse.json();
    console.log("Booking details before update:", bookingDetails);

    //Step3: Create a token to perform Put, Patch & Delete requests

    const tokenData = readJson('Project_2/testData/token_request_body.json');//username and password
    const tokenResponse = await request.post(`${baseURL}/auth`, { data: tokenData, });

    expect(tokenResponse.status()).toBe(200);
    expect(tokenResponse.statusText()).toBe('OK');

    const tokenJson = await tokenResponse.json();
    const token = tokenJson.token;
    console.log("Token generated: ", token);

    //Step4: Partial update the booking using PATCH request with token in headers
    const partialUpdateData = readJson('Project_2/testData/patch_rquest_body.json');
    const patchResponse = await request.patch(`${baseURL}/booking/${bookingId}`,
        {
            headers: {
                "Content-Type": "application/json",
                'Cookie': `token=${token}`,
            },
            data: partialUpdateData
        }
    );
    console.log("Partial booking successful:", await patchResponse.json());

    expect(patchResponse.status()).toBe(200);
    expect(patchResponse.ok()).toBeTruthy();

    //Step5: Full Update in booking using PUT request and token in header

    const putRequestData = readJson('Project_2/testData/put_request_data.json');
    const putResponse = await request.put(`${baseURL}/booking/${bookingId}`,
        {
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Cookie": `token=${token}`
            },
            data: putRequestData
        })

    const updatedBooking = await putResponse.json();
    console.log("After Full update of booking: ", updatedBooking);

    expect(putResponse.status()).toBeTruthy();
    expect(putResponse.statusText()).toBe('OK');

    //Step5: Delete the booking using Delete request with token

    const deleteResponse = await request.delete(`${baseURL}/booking/${bookingId}`, {
        headers: {
        "Content-Type": "application/json",
        "Cookie": `token=${token}`,
        }
    });

    expect(deleteResponse.status()).toBe(201)
    expect(deleteResponse.statusText()).toBe("Created")

    console.log("Booking detailes are Deleted...")
})