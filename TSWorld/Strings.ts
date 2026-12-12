let str1:string = 'This is a String with single quote';
let str2:string = "This is a String with double quote";
let str3:string = `This is a String with backlit`;

console.log(str1);
console.log(str2);
console.log(str3);

//when to use backlit`?
let num:number = 10;
console.log (`The number is ${num}`);

//String methods
let str = "Hello TypeSript!";

//1. lenght - finds the length og string
console.log("Lenght of a String:",str.length);

// 2. toUpperCase() and toLowerCase()
console.log(str.toLowerCase());
console.log(str.toUpperCase());

//3. charAt() - returns the index and indexOf() -returns the string at the desired index 
console.log("Character at 4th index is:", str.charAt(4)); //o
console.log("Index of Type:", str.indexOf("Type")); //6

//4. substring(starting index, ending index) - returns a sub string based on the starting index and ending index
// ending index is exclusive (n-1)
console.log(str.substring(6,15));

//5. includes():- returns true or false (boolean)
// string value is case sensitive

console.log(str.includes("abc")); //false
console.log(str.includes("12Type")); //false
console.log(str.includes("Type")); //true

//6. startsWith(), endsWith() -- returns boolean value
// string value is case sensitive

console.log(str.startsWith("H"));
console.log(str.endsWith('!'));

//7. replace("old string", "new string") - replaces string with new string

console.log("Replaced String is:", str.replace("Hello", "Welcome to"));

//8. split() - breaks the string into multiple parts based on the delimiter, returns an Array
//Ex:1
let word:string[]= str.split(" ");
console.log("After spliting the string:", word);

//Ex:2
let myString:string = "abc@gmail.com, password123";
let newStr = myString.split(",");
console.log(newStr[0]);
console.log(newStr[1]);

//9. trim(), trimStart(), trimEnd()
myString = "   Welcome to My TypeScript world!   ";

console.log("Orginal String is: ", myString);
console.log("After trim: ", myString.trim()); // removes the spaces at the start and end of the string
console.log("After trimStart: ", myString.trimStart());//removes the spaces at the start
console.log("After trimEnd: ", myString.trimEnd());//removes the spaces at the end

//10. concat() - joins the strings and returns a string
str1 = "Welcome "
str2 = "Home!"
console.log("After concat using concat method:", str1.concat(str2));
console.log("After concat using + operator:", str1+str2);//alternative but not recommended

console.log("Welcome to ".concat("typeScript!!"));
console.log("Mulitple concates:", str1.concat(str2).concat(str));//multiple concate can be used

//Concept of string immutability - original string is immutable means cannot change original value

// Multiline String - possible with backtick ` only

let multiline: string = `Welcome
                        Home!!`
console.log(multiline);
