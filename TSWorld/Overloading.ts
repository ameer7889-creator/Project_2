//Method overloading and Constructor overloaing in Type Script

//1. Constructor Overloading
class Calculator{
    constructor() //default constructor
    constructor(a:number, b:number)//parameterized constructor

    constructor(a?:number, b?:number)
    {
        if(a!==undefined && b!== undefined){
            console.log("Sum of a & b is:", (a+b));
        }
        else{
            console.log("Default constructor called...");
        }
    }

//Method overlaoding

add(a:number, b:number):number
add(a:number, b:number, c:number):number

add(a:number, b:number, c?:number):number
{
    if(c!==undefined){

        return a+b+c;
    }
    else{
        return a+b;
    }
}
}

//calling the constructors by passing values via objects
let cal1 = new Calculator();
let cal2 = new Calculator(11,22);

//calling methods by passing values via objects
console.log("Sum of a & b", cal1.add(22,333));
console.log("Sum of a, b & c", cal2.add(23,43,555));