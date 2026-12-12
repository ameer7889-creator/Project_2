// A callback function is function passed as an argument to another function and executed later

function greetMe(nam:string, callback:(message:string)=> void)
{
    console.log(nam);
    callback("Hello");
}

//call back function

function showMessage(message:string)
{
    console.log(message);
}
greetMe("Ameer",showMessage);

// Exaple 2:

function sum(v1:number, v2:number, callback:(result:number)=> void){

    let result = v1+v2
    callback(result);
}

//callback function
function displayResult(result: number): void
{
    console.log("Result is", result);

}
sum(123,143, displayResult);

/*************** Function Overloading *******************/

console.log("****Funcnton Overloading****");
/* 3 steps to follow for funciton overloading
    Step 1: Write multiple signatures of the function
    Step 2: implement one function
    step 3: call the fucntion
*/

//example 1 with different type of paramters

function getInfo(id: number):string;
function getInfo(nam: string):string;

function getInfo(param: number | string): string {
    if (typeof param === "number") {
        return `User ID, ${param}`;
    }
    else {
        return `Username is, ${param}`;
    }
}
console.log(getInfo(101));
console.log(getInfo("ameer"));

// Example 2 with different number of parameters

function addition(a: number, b:number):number;
function addition(a: number, b:number, c:number):number;

function addition(a: number, b:number, c?:number):number{

    if(c !== undefined){

        return a+b+c;
    }
    return a+b;

}

console.log(addition(22,34));
console.log(addition(22,34,45));

// Example 3: different return types

function processInput(str: string):string;
function processInput(num: number):number;

function processInput(input: string|number): string|number
{
    if (typeof input === "string")
    {
        return input.toUpperCase();
    }   
    else
    {
        return input*33;
    }
}
console.log(processInput("uppercase"));
console.log(processInput(23));

// Example 4 

function greeting(name:string):string;
function greeting(age:number):string;
function greeting(isMarried:boolean):string;

function greeting(value:number|string|boolean):string{

    if(typeof value === "string"){
        return `hello, ${value}`;
    }
    else if(typeof value === "number"){
        return `you are ${value} years old`;
    }
    else{
        let res:string = value? "married":"single" //ternary operation
        return res;
    }
}

console.log(greeting("Ameer"));
console.log(greeting(37));
console.log(greeting(true));
console.log(greeting(false));