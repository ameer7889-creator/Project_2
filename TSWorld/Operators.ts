let a: number = 10, b: number = 20, c = 2;

//arithmetic operators
console.log("****Arithmetic Operators****");
console.log("Addition: " + (a + b));
console.log("Subtraction: " + (b-a));
console.log("Multiplication: " + (a * b));
console.log("Division: " + (b / a)); //plain division
console.log("Modulus: " + (b % a)); //remainder
console.log("(floor)Quotient is: ", Math.floor(17/5))
console.log("(trunc)Quotient is: ", Math.trunc(17/5))
console.log(a**c);  //exponentiation operator(a square)
console.log(5**3);  //exponentiation operator(5cube)

//assignment operators
a = 100;
b = 200;

a+=b // a = a + b

console.log("****Assignment Operators****");
console.log(a)
console.log(a+=b) // a = a + b
console.log(a-=b) // a = a - b
console.log(a*=b) // a = a * b
console.log(a/=b) // a = a / b
console.log(a%=b) // a = a % b

//Relational operators always return boolean value
// > < >= <= ==(equality) !=(inequality) ===(strict equality) !==(strict inequality)

a = 25;
b = 35;
console.log("****Relational Operators****");
console.log(a>b);   
console.log(a<b);
console.log(a>=b);
console.log(a<=b);
console.log(a==b);
console.log(a!=b);
console.log(a===b); //strict equality operator checks both value and type
console.log(a!==b); //strict inequality operator checks both value and type

console.log("difference between == and === operator");
let x: any = 10; //number type
let y: any = "10"; // string type
console.log(x==y); //true because == operator only checks for value and not type
console.log(x===y); //false because === operator checks for both value and type

//logical operators && || !
console.log("****Logical Operators****");
// B1        B2            &&         ||          !B1   
// true     true         true       true        false
// true     false        false      true        false
// false    true         false      true        true
// false    false        false      false       true

let B1: boolean = true;
let B2: boolean = false;

console.log(B1 && B2); //false
console.log(B1 || B2); //true
console.log(!B1); //false
console.log(!B2); //true
console.log("****mixing logical operators with relational operators*****");

console.log(10>5 && 20>10);//true
console.log(10<20 || 5>10);//true

// increment and decrement operators
console.log("****Increment and Decrement Operators****");

let d:number = 10;
//d++; //post increment
//console.log(d); //11

// ++d; //pre increment
// console.log(d); //11

//difference between pre and post increment
console.log("****Difference between pre and post increment****");

/* let res:number = d++; //post increment - value assigned first and increment happen later
console.log(res); //10
console.log(d); //11 */
//in Post increment, the value of d is assigned to res first and then d is incremented by 1. 
// that's y res is 10 and d is 11

/* let res: number = ++d; //pre increment - value increment happen first and then assigned
console.log(res);//11
console.log(d);//11 */
//in Pre increment, the value of d is incremented by 1 first and then assigned to res. 
// that's y res is 11 and d is 11

//Post Decrement
/* d--;
console.log(d); //9 */

//pre Decrement
/* --d;
console.log(d); //9 */

/* let res: number = d--; //post decrement - value assigned first and decrement happen later
console.log(res); //10
console.log(d); //9 */
//in Post decrement, the value of d is assigned to res first and then d is decremented by 1. 
// that's y res is 10 and d is 9

let res: number = --d; //pre decrement - value decrement happen first and then assigned
console.log(res);//9
console.log(d);//9 
//in Pre decrement, the value of d is decremented by 1 first and then assigned to res. 
// that's y res is 9 and d is 9

// Ternary operator (conditional operator)
console.log("****Ternary Operator****");
// ?:
// condition ? expression1 : expression2
// if the condition is true, expression1 is executed, otherwise expression2 is executed.

let num1: number = 100, num2: number = 200;
let max = (num1 > num2) ? num1 : num2; //if the condition (num1>num2) is true, then num1 is assigned to max, otherwise num2 is assigned to max.
console.log("Max value is: " + max);

let max1 = (num1<num2) ? num1: num2;
console.log("Min value is: " + max1);

let personAge: number = 19;

let isAdult = (personAge>=18) ? "Yes" : "No";
console.log("Is person an adult? " + isAdult);

let res1: string = (personAge>=18) ? "Adult" : "Minor";
console.log("Person is: " + res1);