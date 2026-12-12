/* 
1. Class
2. Read only properties
3. Optional property
4. static variables and methods
    //1. static properties/methods are common shared across all the objects
    //2. static properties/methods are accessed directly by the class name
    //3. static properties/methods can be modified using only class
    //4. this keyword cannot be used for static properites/methods, instead use Class name
*/
class Student
{
    // using Readonly, we can assign value to variable only once, that too only through constructor
    readonly studentID: number; // we can extract value of readonly variable, but cannot modify
    name: string;   //Regular property
    email?: string; // ? represents optional property (can be undefined)
    static schoolName: string = "Imperial school" // static variable shared among all instances/objects

    //static keyword is used when you have common property that is shared by all variables
    //static properties cannot be accessed bny this keyword. they can be accessed by class name directly

    //constructor
    constructor(sid:number,sname:string,email?:string){
    this.studentID = sid;
    this.name = sname;
    this.email = email; //if you dont pass email, it will be undefined. becasue it's optional property
    }
    //methods

    getstudentInfo() {
        console.log("Student ID: ", this.studentID);
        console.log("Student name: ", this.name);

        if(this.email){ //using if else block to print the email based on the input
            console.log("Student emailID: ", this.email);
        }
        else
        {
            console.log("email id not provided");
        }
        console.log("The school name is: ", Student.schoolName);// access static property by class name directly
    }

    static changeSchoolName(newName:string):void{
        //this.schoolName = newName //static properties cannot be accessed by this keyword
       Student.schoolName = newName; //static properties can be accessed by class name directly

    }

}

//creating object and calling methods
let s1= new Student(100,"Ameer");
s1.getstudentInfo();

let s2= new Student(102,"Zohran", "email@abc.com");
s2.getstudentInfo();

//trying to modify read only variable 'sid'

// s1.studentID = 111 // cannot modify read only property

// chaning the school name by invoking the static method

Student.changeSchoolName("Sunrise Academy");

//Display new info of students
console.log("displaying students info after changing the school name")

s1.getstudentInfo();
s2.getstudentInfo();
