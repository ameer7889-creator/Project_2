// single line comment - cmd+/
// multi line comment - shift+option+a

console.log("Hello, TypeScript World!");
// var, let , const - var, let, and const are called variable declaration keywords

var ag = 30;
console.log(ag);

// var vs let vs const
/* things to consider when using var, let and const
    1. scope - 2types (functional & block)
    2. declaration/value assignment
    3. re-declaration
    4. re-initialization/re-assignment
    5. hoisting
*/
 // var is function scoped, can be re-declared and re-assigned, and is hoisted. avoid using var in modern JavaScript/TypeScript code.
 // becuase it can lead to unexpected behavior and bugs. Instead, use let and const for block-scoped variables.

 // let is block scoped, can be re-assigned but cannot be re-declared in the same scope, and is hoisted but not initialized. 
 // use let when you need to re-assign a variable's value.

 // const is block scoped, cannot be re-assigned or re-declared, and is hoisted but not initialized.
 // use const when you don't need to re-assign a variable's value.

 // TypeScript is a statically typed language, which means that the type of a variable is known at compile time.

 let data: number|string = 10; //ex: union type

data = "ten"; //compile time error
console.log(data)
console.log(typeof data); // string
console.log(data); // thirty

/////////////////////////////////////////////////

// Topic:  TypeScript Variables 

/////////////////////////////////////////////////////


//Syntax of variable declaration:
// keyword(var/let/const) variablename : datatype(optional) = value

//Uasge of different keywords:
//var - We do not use this in Modern JS/TS. Avoid var because it has function scope and can lead to unexpected issues.
//let - Use let when you need a variable that can change.
//const - Use const when the variable value should not change.



// =======================================
// 1. Scope : Function Scope vs. Block Scope
// =======================================

// Example 1: var (Function Scope)
function varScope() {
    if (true) {
        var msg = "Hello, World!";
    }
    console.log(msg); // Works! (function-scoped)
}

varScope();   // calling function



// Example 2: let and const (Block Scope)
function blockScope() {
    if (true) {
        let msg = "Hello, let!";
        const greet = "Hello, const!";
        console.log(msg);  // Allowed within the same scope
        console.log(greet); // Allowed within the same scope
    }
    // console.log(msg);  // Error: msg is not defined
    // console.log(greet); // Error: greet is not defined
}

blockScope();



// Example 3: Scope Difference (Function vs. Block Scope)

function scopeDiff() {
    if (true) {
        var num1 = 10;
        let num2 = 20;
        const num3 = 30;
        console.log(num1); // Works (function-scoped)
        console.log(num2); // Works: (block-scoped)
        console.log(num3); // Works: (block-scoped)
    }
    //console.log(num1); // Works (function-scoped)
    // console.log(num2); // Error: num2 is not defined (block-scoped)
    // console.log(num3); // Error: num3 is not defined (block-scoped)
}

scopeDiff();




// =======================================
// 2. Value Assignment/Initialize at Declaration
// =======================================

// Example 1: var can be declared without initialization
var x1;
console.log(x); // Output: undefined


// Example 2: let can also be declared without initialization
let y1;
console.log(y); // Output: undefined


// Example 3: const must be initialized at declaration
// const z; // Error: Missing initializer in `const` declaration
const z = 60; // Works
console.log(z);



// =======================================
// 3. Re-declaration 
// =======================================

//var - allows the Re-declaration
//let and const - not allows the Re-declaration (making code safer)


// Example 1: var allows re-declaration
var city = "New York";
var city = "Los Angeles"; // var allows re-declaration in the same scope, which can lead to accidental overwriting.
console.log(city); // Los Angeles 



//Example2 : let (Not allowed Re-declaration)
let country = "USA";
// let country = "Canada"; //Error: Cannot redeclare block-scoped variable 'country'
console.log(country);



//Example 3: const (Not allowed Re-declaration)
const planet = "Earth";
// const planet = "Mars"; //Error: Cannot redeclare block-scoped variable 'planet'
console.log(planet);


// =======================================
// 4. Re-assignment/Reinitialization
// =======================================

//var and let - Re-assignment Allowed
//const  - Re-assignment Not allowed (Only constants allowed- cannot change the value)

// Example 1: var allows re-assignment
var age1 = 25;
age = 30; // Allowed
console.log(age); // 30



// Example 2: let allows re-assignment
let score = 50;
score = 60; // Allowed
console.log(score); // 60



// Example 3: const does not allow re-assignment
const pi = 3.14;
// pi = 3.14159;  // Error: Assignment to constant variable
console.log(pi);




// =======================================
// 5. Hoisting 
// ======================================


//Example1 : var (Hoisted with undefined) , let and const (Not Initialized)

//console.log(a); // Undefined (var is hoisted)
var a1 = 10;
console.log(a)


//console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b1 = 20;
console.log(b1)


//console.log(c); // ReferenceError: Cannot access 'c' before initialization
const c1 = 30;
console.log(c1)

