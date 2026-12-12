// if (condition)

/* let voteAge: number = 17;

if(voteAge>=18){
    console.log("Eligible to vote");
}
else{
    console.log("Not Eligible to vote");
} */
// backlit ` is used to parameterize the string and use variables inside the string using ${variableName} syntax
    /* let num: number = 11;
    if(num%2==0){
        //console.log(num + " is Even number");
        console.log(`${num} is Even number`)
    }
    else{
        console.log(num + " is Odd number");
        //console.log(`${num} is Odd number`); 
    } */

// Nested if else statements
console.log("****Nested if else statements****");

// Example 1: Grade calculation

/* let marks: number = 40;

if(marks>=90 && marks<=100){
    console.log("Grade: A");
}
else if(marks>=75 && marks<90){
    console.log("Grade: B");
}
else if(marks>=60 && marks<75){
    console.log("Grade: C");
}
else{
    console.log("Grade: D");
} */

//Example 2: Browser selection

/* let browser: string = "Firefox";

if(browser === "Chrome"){
    console.log("Chrome browser selected");
}
else if(browser =="Firefox"){
    console.log("Firefox browser selected");
}
else if(browser =="Edge"){
    console.log("Edge browser selected");
}
else if(browser =="Safari"){
    console.log("Safari browser selected");
}
else{
    console.log("Invalid browser selected");
} */

//Switch case statement
console.log("****Switch case statement****");
/* switch (expression){
case value1: statement1;
break;
case value2: statement2;
break;
default: statement3;
}

difference between condition and expression.
"condition" returns a boolean value (true or false)
while "expression" returns a value (string, number, boolean, etc.) based on the evaluation of the expression. */

//expmple : print the day of the week based on the number (1-7) using switch case statement
/* let day: number = 7;
switch(day){ //variable
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day number");
} */


//example for expression in switch case statement
let g:number = 10, h:number = 50;
switch(g+h){ //expression
    case 10:
        console.log("Sum is 10");
        break;
    case 20:
        console.log("Sum is 20");
        break;
    case 30:
        console.log("Sum is 30");
        break;
    default:
        console.log("Sum is not 10, 20 or 30");
}
