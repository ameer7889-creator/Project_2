/*
Test: Create booking using API
Request Type : POST
Request Body : Json
 */

import { expect, test } from '@playwright/test';
import fs from 'fs';

const baseURL = 'https://restful-booker.herokuapp.com';


test('Create booking with JSON data', async ({ request }) => {

    //Read data from JSON file
    const jsonFile = 'Project_2/testData/post_request_body.json';
    const requestPayLoad = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));


    //send the POST request to create a booking
    const response = await request.post(`${baseURL}/booking`, { data: requestPayLoad });
    const responseBody = await response.json();
    console.log(responseBody);

    //Assert the response status code is 200
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(responseBody).toHaveProperty('bookingid');
    expect(responseBody.bookingid).toEqual(expect.any(Number)); //asymetric matcher to check if bookingid is a number

    //Validate booking fields
    const booking = responseBody.booking;
    expect(booking).toMatchObject(requestPayLoad); //validate the booking object matches the request payload
    

    //Validate booking dates
    expect(booking.bookingdates).toMatchObject(
        {
            checkin: booking.bookingdates.checkin,
            checkout: booking.bookingdates.checkout
        }
    )
})