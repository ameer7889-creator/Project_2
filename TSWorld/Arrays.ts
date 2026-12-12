//Arrays
//approach 1 : using literal - means using keyword and type
let names: string []=[]; //declaring an array accepts only strings

//initialization of an Array
names[0] = "Tester1";
names[1] = "Tester2";
names[2] = "Tester3";
names[3] = "Tester4";

//Way to declare and initialization
let names1: string []=["Abc", "hello", "GM"]; //declration + initialization
console.log(names1[2]);

// Approach 2 - using generic Array<T> type

let empNames:Array <string> = ['jon', "Ameer", "Raj", "Dan"];

let empID:Array<number> = [1010,1012, 1024, 1122];

let empData:Array <string|number> = ["test",223,"new",333]

let mixedData:Array<any> = [1,"abcd", null, true];

console.log("The employee names are......");

//Example 1 using for loop

for(let i=0; i<empNames.length;i++){ //"i<=empNames.length-1" can also be used

    console.log(empNames[i]);
}

//example 2 using 'for..in' loop (indexes)
console.log("The employee id's are......");
for(let i in empID){
    console.log(empID[i]);

}

// example 3 using 'for... of' loop (values). this is similar to 'for each' loop
console.log("The mixed data is......");
for(let values of empData){
    console.log(values);
}

//Passing an Array to the function
// search an element in an Array using function
console.log("searching an element in an Array using function......")
function search(ele:number, arr:number[]):boolean
{
    for(let i=0; i<arr.length; i++){
        if(arr[i]===ele){
            return true;    
        }
    }
    return false;
}

let arr:number[] = [10,20,30,40];
console.log(search(40,arr));
console.log(search(20,arr));
console.log(search(60,arr));

// example 5; A function takes an array and returns an array

function capitalLetters(arrStr:string[]):string[]
{
    let resultArr:string[] = [];
    for(let i=0; i<arrStr.length; i++){
        resultArr[i] = arrStr[i].toUpperCase();
    }
    return resultArr;
}

let words:string[] = ["hello", "WelcomE", "gOOdDay", "HaPPyLearNinG"];
console.log(capitalLetters(words));

// Tuple is fixed length Array where each element has a specific type
// It helps storing multiple fields of different types together
// Example: Tuple with 2 values

console.log("*********** Tuple *******************");
let person:[string, number] = ["Ameer", 135];
console.log(person[0]);
console.log(person[1]);

let user:[number, string, boolean] = [786,"Tuple",true];
console.log(user);

//Iterating over a tuple using traditional for loop
for(let i=0; i<user.length; i++)
{
    console.log(user[i]);
}

//Example: Array of tuples
console.log("******* Array of Tuples****")
let students:[number, string][] = [[100, 'user1'],[101, 'test'],[103, 'tuple'], [104, 'random']];
console.log(students.length);
console.log(students[1]);
console.log(students[2][1]);
for(const student of students){
    console.log(student);
}