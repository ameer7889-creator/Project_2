/*
Test: Create booking using API
Request Type : POST
Request Body : Dynamic
 */

/* Install Luxon library for working with dates and times in JS
npm install luxon */

import { expect, test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon'

const baseURL = 'https://restful-booker.herokuapp.com';


test('Create booking with faker library', async ({ request }) => {

    //create data using faker library
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({ min: 100, max: 999 })
    const depositPaid = faker.datatype.boolean();
    const checkIn = DateTime.now().toFormat("yyyy-MM-dd");
    const checkOut = DateTime.now().plus({ days: 5 }).toFormat("yyyy-MM-dd");
    const additionalNeeds = "super bowls";

    const requestPayLoad = {
        "firstname": firstName,
        "lastname": lastName,
        "totalprice": totalPrice,
        "depositpaid": depositPaid,
        "bookingdates": {
            "checkin": checkIn,
            "checkout": checkOut
        },
        "additionalneeds": additionalNeeds
    }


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
    
    //Validate booking dates
    expect(booking.bookingdates).toMatchObject(
        {
            checkin: booking.bookingdates.checkin,
            checkout: booking.bookingdates.checkout
        }
    )
})