// different ways to create objects in JS/TS
/* 
1. using 'object' type - directly define the values of a variable (JS & TS)
2. Inline Type Object - we also define the data typs of the keys (only TS)
3. using the type alias (TS)
4. using the classes (JS, after ES16 & TS)
*/

//1. using 'object' type - directly define the values of a variable (JS & TS)
//The TypeScript 'object' type represents all values that are not in primitive types

let employee = {
    name: "Bob", 
    age: 30, 
    role: "Lead",
    salary: 50000,
    getDetails:function(){
       // console.log(this.name,this.age, this.role, this.salary);
       return `${this.name},is ${this.age} years old, working as a ${this.role}, and the salary is: ${this.salary}`;
    }
}
console.log(typeof employee);
// accessing object - approach 1 using dot notation

console.log(employee.name, employee.age, employee.salary);
console.log(employee.getDetails());

// accessing object - approach 2 using bracket notation
console.log("accesssing object and method using bracker[] notation.....")
console.log(employee["name"], employee["age"],employee["role"], employee["salary"]);
console.log(employee["getDetails"]()); //calling method using bracket notation

//Modiftying the value of an attribute

employee.role = "Manager";
console.log("Updated role:", employee.role);
console.log(employee.getDetails());

//2. Inline Type Object - we also define the data typs of the keys (only TS)
// problem with this approach is you have to repeat the same structure for other objects too

let student:{
    name:string,
    age:number,
    class:string,
    grade:number|string,
    getSummary: ()=>string 
} = 
{   name: "Habib",
    age: 35,
    class:"degree",
    grade:'A1',
    getSummary: function()
    {
    return `${this.name} is ${this.age} old and he scored ${this.grade} in ${this.class}`;
    }
}
console.log(student.getSummary());

//3. using the type alias (JS & TS) - allows creating a newname for existing type

// Ex:1 -- creating a structure 
type Product ={ //using type keyword we can create customized object. it's non-primitive
    name:string,
    price: number,
    getInfo: ()=> string
};

// using above structure to create multiple objects as alias
let book1:Product=
{   
    name: "Learn TS",
    price: 1000,
    getInfo: function(){
        return `${this.name} costs ${this.price}`;
    }

}

let book2:Product=
{   
    name: "Learn Python",
    price: 999,
    getInfo: function(){
        return `${this.name} costs ${this.price}`;
    }

}

let book3:Product=
{   
    name: "Learn Java",
    price: 555,
    getInfo: function(){
        return `${this.name} costs ${this.price}`;
    }

}
console.log(book1.getInfo());
console.log(book2.getInfo());

//ex2: intersection types:

type person1={
    name:string,
    age:number

}
 type contact = {
    email: string,
    contact:number

 }

 //combining 2 types

 type Candidate = person1 & contact & 
 {
    getContactInfo: ()=> string;
 }

 let candidate:Candidate ={
    name:"tester1",
    age: 30,
    email: "abc@gmail.com",
    contact: 9876543210,
    getContactInfo: function(){
        return `${this.name} is ${this.age} yeasr old and contact number is ${this.contact}`;
    }
 }
console.log(candidate.getContactInfo());

//4. using the classes (JS, after ES16 & TS)

class Person{
    ssn:string;
    FN: string;
    LN: string;
//constructor never returns any value. it is used to assign the data/values to calls variables
// constructor will invoke automatically at the time of creating object

constructor(ssn:string, FN:string, LN:string)
{
    this.ssn = ssn;
    this.FN = FN;
    this.LN = LN;
}

//method retunrs a vlaue and it should be invoked using object
    getFullName():string{
        return `${this.FN} ${this.LN}`;
    }
    getDetails(): string{

        return `SSN: ${this.ssn} name:${this.getFullName()}`;
    }
}

// creating object of the class Person

let per1 = new Person("secret123", "Ameer", "Shaik");
console.log(per1.getDetails());

let per2 = new Person("242423423", "Test", "Lead");
console.log(per2.getDetails());

let per3 = new Person("SSN#6789", "Manager", "Test");
console.log(per3.getDetails());