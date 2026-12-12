import { expect, request, test } from '@playwright/test';

const baseURL = 'https://restful-booker.herokuapp.com';

test('Get booking details by ID - Path Params', async ({ request }) => {
    const bookingid = 1;
    const response = await request.get(`${baseURL}/booking/${bookingid}`);
    const responseBody = await response.json();
    console.log("Request body for ID", responseBody);
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
}
)

test('Get booking details by Name - Query Params', async ({ request }) => {
    const firstname = 'Jim'
    const lastname = 'Brown'

    const response = await request.get(`${baseURL}/booking`,
    {
            params: {
                firstname,
                lastname
            }
        });

    const responseBody = await response.json();
    console.log(responseBody);

    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');

    // Verify booking id should be a number and should be greater than 0

    for(const item of responseBody){
        expect(item).toHaveProperty('bookingid');
        expect(typeof(item.bookingid)).toBe('number');
        expect(item.bookingid).toBeGreaterThan(0);
        
    }
}
)