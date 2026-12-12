// named function without paramters and return type
function greet():void{
    console.log("TS world!");
}

greet(); // calling the function

// named function with parameters and return type

/* function addNumbers(a: number, b: number): number {
    return a + b;
}
const add = addNumbers(5, 10);
console.log("Sum is: " + add); // Output: Sum of 5 and 10 is: 15

    // difference between function declaration and function expression
     -> function declaration - the function is hoisted and can be called before its definition
     -> function expression - the function is not hoisted and can only be called after its definition

console.log("Function Declaration Example:");
console.log(addNumbers(15, 10)); // Output: Sum of 5 and 10 is: 15

    -> function : can be created without an object and class
    -> Methods : can be created only inside an object and class. 
    -> if a function is created inside an object or class, it is called a method.*/

// named function with Rest parameters and return type
// Rest parameters dont restrict the number of arguments passed to the function. It allows us to pass any number of arguments to the function.

console.log("Function with Rest Parameters Example:");
function addNumbers(...numbersArray: number[]){
    let i;
    let sum: number=0;
    for(i=0; i<numbersArray.length;i++){
        sum = sum+numbersArray[i];
    }
    console.log("Sum is: " + sum);
}


addNumbers(5, 10); // Output: Sum is: 15
addNumbers(5, 10, 15, 20); // Output: Sum is: 50
addNumbers(100, 222, 333, 444, 555); // Output: Sum is: 1654


// Named function with REST parameters with multiple types
console.log("Function with Rest Parameters and multiple types:");

function findElements(...elements:(number | string)[]): number
{
    return elements.length;

}
console.log(findElements(1,2,"test", 5,"eng"));//6
console.log(findElements(1,2,3,4,5,6,7,8)); //8
console.log(findElements("TS","test","eng")); //3

// Named function with Optional Parameters
// syntax for optional parameter is ?

/* console.log("Function with Optional Parameters:");
function displayDetails(id: number, name: string, mailID?: string): void
{
    console.log("ID:", id);
    console.log("name:", name);
    if(mailID !== undefined){
    console.log("Email:", mailID);
    }

}

displayDetails(123, "tester", "test123@gmail.com");
displayDetails(123, "tester"); */

// Named function with default parameters
console.log("Function with default Parameters:");

function calDiscount(price: number, rate: number=0.50): void{

    let discount:number = price * rate;
    console.log("Discount Amount:", discount);

}
calDiscount(1000, 0.40);//400
calDiscount(1000);//500

// Anonymous fucntion, funciton without name
// instead, it is assigned to a variable which acts as it's name
/* syntax
let variable = function(parameters)
{
function body
}
variable();
*/
console.log("Anonymous function")
let msg = function():string{
return "Hello! Type Script";

}
console.log(msg());

// Anonymous function with parameters
console.log("Anonymous function with parameters")

let multiply = function(e:number, f:number):number
{
    return e*f;
}
console.log(multiply(20,30));

// Arrow functions or lambda functions
console.log("Arrow functions or lambda functions");
/* There are 3 parts to the lambda function
    1. Parameters - a function may have optional parameters
    2. The fat arrow notation (=>) it is also called as 'goes to operator'
    3. Statements - represent the fucntions instructions set

    Syntax:

    let obj = (parameters)=> 
    {
        function body
    }

    obj(); 
*/

// Arrow function with no parameter, return type and value

let obj = (): void =>
{
    console.log("Arrow function")
}
obj();

// Arrow function with parametrs andn return value

let add = (g: number, h: number):number =>
{
    return g+h;
}
console.log(add(12,23));

// Arrow function with implicit return

let subtraction = (m: number, n: number): number => m*n;
console.log(subtraction(99, 88));

// Arrow function with optional parameter

console.log("Function with Optional Parameters:");
let displayDetails = (id: number, name: string, mailID?: string): void =>
{
    console.log("ID:", id);
    console.log("name:", name);

    if(mailID !== undefined){
    console.log("Email:", mailID);
    }

}
displayDetails(123, "tester", "test123@gmail.com");
displayDetails(123, "tester");

// Arrow funciton with default parameters

let discount = (price: number, rate: number=0.15): void =>
    {
    let discount:number = price * rate;
    console.log("Discount Amount:", discount);
}
discount(1000, 0.50);//500
discount(1000);//150

// Arrow function with REST parameters

let random = (...elements:(number | string)[]): number =>
{
    return elements.length;

}
console.log(random(1,2,"test", 5,"eng"));//6
console.log(random(1,2,3,4,5,6,7,8)); //8
console.log(random("TS","test","eng")); //3