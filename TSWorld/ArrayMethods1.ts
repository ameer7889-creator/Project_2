let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: string[] = ["Apple", "Banana", "mango", "Avacado"];

//length is an attribute, not a method
console.log(numbers.length);
console.log(fruits.length);

//1. Push() - Adds single/mulitple elements to the end of an Array
numbers.push(6, 7);
console.log("After push...", numbers);

//2. Pop() - removes the last element of an Array
let removedEle = fruits.pop();
console.log("After pop:", fruits)
console.log("Removed element:", removedEle)

//3. shift() - removes first element of an Array
let firstElement = numbers.shift();
console.log("After shift", numbers);
console.log("Removed number is: ", firstElement);

//4. unshift() - adds single/mulitple elements at the beginnig of an Array

fruits.unshift("Guava", "Grapes");
console.log("after Unshift:", fruits);

//5. Concat() - combines 2 or more arrays of same type
let combinedArray = numbers.concat([7, 8], [9, 10, 11]);
console.log("Concatenated Array:", combinedArray);

//6. Slice() - Extracts a section of an Array

let extractedArray = fruits.slice(2, 5); //(index i, n-1)
console.log("After slice:", extractedArray);

//7. splice() - add/removes elements from an Array from everywhere
//syntax: arr.splice(start, deletecount, item1....item n)

//ex: 1 only removed elements
console.log("Before Splice:", fruits);

let removedele = fruits.splice(1, 2); //'1' represents starting index and '2' represents how many elements to be deleted
console.log("After Splice:", fruits);//[ 'Guava', 'Banana', 'mango' ]
console.log("new Array", removedele);//[ 'Grapes', 'Apple' ]

//Ex: 2 - added elements
fruits.splice(1, 0, 'Pineapple', "CustardApple");
console.log("After Splice addition of elements:", fruits);

//Ex: 3 - both removed and added elements
fruits.splice(0, 2, "Papaya", "GreenApple");
console.log("Latest:", fruits);

//8.indexOf() - finds the index of an element, if element not found returns -1
//Ex:1 
let bananaIndex = fruits.indexOf("Banana");//start searching from begining of an Array
console.log("index of banana is:", bananaIndex);//3

//Ex:2
let appleIndex = fruits.indexOf("apple");
console.log("index of apple is:", appleIndex);//-1

//Ex:3
bananaIndex = fruits.indexOf("Banana", 2);// 2 represents from where search should start
console.log("index of banana is:", bananaIndex);//3

//9. includes() - checks if an element exists
//True or false
let isAppleExist = fruits.includes("apple");
console.log("Does fruits have apple?", isAppleExist);

//10. toString() - converts an Array into String
console.log(numbers)
let numString = numbers.toString();
console.log("converted nums to String:", numString)

//The main difference between slice() and splice() is that 
// slice() returns a shallow copy of a portion of an array without modifying the original, 
// whereas splice() mutates the original array by adding, removing, or replacing elements.

//Quick Comparison

/* Feature	    slice(start, end)	                        splice(start, deleteCount, ...items)
Original Array	Unchanged (immutable)	                    Modified (mutable)
Return Value	A new array containing extracted elements	An array containing the deleted elements
Use Case	Copying or extracting a subset of elements	    Removing, replacing, or inserting elements
Data Types	Works on both Arrays and Strings	            Works only on Arrays
Arguments	Start index and optional end index (exclusive)	Start index, count of items to delete, and items to add
 */

// slice() Examples (Non-Destructive)
// slice() extracts elements from start up to (but not including) end.

const fruits2: string[] = ['apple', 'banana', 'cherry', 'date', 'elderberry'];

// Extract from index 1 up to index 3
const sliced = fruits2.slice(1, 3);

console.log(sliced); // ['banana', 'cherry']
console.log(fruits); // ['apple', 'banana', 'cherry', 'date', 'elderberry'] (Unchanged)


//splice() Examples (Destructive)
//splice() changes the contents of the array in place.

const fruits1: string[] = ['apple', 'banana', 'cherry', 'date', 'elderberry'];

// At index 1, remove 2 elements, and insert 'mango'
const removed = fruits1.splice(1, 2, 'mango');

console.log(removed); // ['banana', 'cherry'] (The deleted items)
console.log(fruits);  // ['apple', 'mango', 'date', 'elderberry'] (Modified)

/* TypeScript Note

In TypeScript, both methods are strictly typed based on the array's element type:
• arr.slice() infers the exact same array type (e.g., string[]).
• arr.splice() requires any newly inserted items (...items) to match the array's declared type, 
preventing accidental type mismatches at compile time.
 */
