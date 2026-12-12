/* Pre-Requisite:
Install the required packages:
npm i ajv

AJV is used for schema validation
AJV stands for "Another JSon Schema Validator"

avj.compile returns a validator function
Validate (data) checks if the response matches the schema
 */

import { test, expect } from '@playwright/test';
import ajv, { Ajv } from 'ajv';
//Example 1

test('Scheman Json Validation', async ({ request }) => {
    // Step1. Send the request and get the response

    const response = await request.get('https://mocktarget.apigee.net/json');
    const responseBody = await response.json();
    console.log(responseBody);

    //Step2. Define the schema
    const schema = {
        "type": "object",
        "additionalProperties": false,
        "properties": {
            "firstName": {
                "type": "string"
            },
            "lastName": {
                "type": "string"
            },
            "city":{
                "type":"string"
            },
            "state":{
                "type":"string"
            },
        },
        "required": [
            "firstName",
            "lastName",
            "city",
            "state"
        ],
        "title": "Welcome"
    }

    //Check response against schema

    const ajv = new Ajv();
    const validator = ajv.compile(schema); //ajv.compile returns validator

    const isValid = validator(responseBody);
    expect(isValid).toBeTruthy();

})

//Example 2:  

test.only('Validate JSON response with schema2', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const responsebody = await response.json();
    console.log(responsebody);
    
    // Define the JSON schema
    const schema = {
        type: 'object',
        properties: {
            userId: { type: 'integer' },
            id: { type: 'integer' },
            title: { type: 'string' },
            body: { type: 'string' },
        },
        required: ['userId', 'id', 'title', 'body'],
        additionalProperties: false,
    };

    const ajv = new Ajv();   // Initialize Ajv
    const validate = ajv.compile(schema); //returns a validator function
    const isValid = validate(responsebody); //checks if the response matches the schema

    expect(isValid).toBeTruthy();

});

