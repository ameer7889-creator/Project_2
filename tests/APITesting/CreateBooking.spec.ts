/*
Test: Create booking using API
Request Type : POST
Request Body : Static
 */

import { expect, test } from '@playwright/test';
const baseURL = 'https://restful-booker.herokuapp.com';

test('Create booking with static data', async({request})=>{

    const requestBody = {
        firstname: 'tester',
        lastname: 'last1',
        totalprice: 100,
        depositpaid: true,
        bookingdates: {
            checkin: '2023-01-01',
            checkout: '2023-01-10'
        },
        additionalneeds: 'Breakfast'
    }
    
    //sedn the POST request to create a booking
    const response = await request.post(`${baseURL}/booking`,{data: requestBody});
    const responseBody = await response.json();
    console.log(responseBody);

    //Assert the response status code is 200
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    expect(responseBody).toHaveProperty('bookingid');
    expect(responseBody.bookingid).toEqual(expect.any(Number)); //asymetric matcher to check if bookingid is a number

    //Validate booking fields
    const booking = responseBody.booking;
    expect(booking).toMatchObject(requestBody); //validate the booking object matches the request body
    expect(booking.bookingdates).toMatchObject(requestBody.bookingdates); //validate the bookingdates object matches the request body
})