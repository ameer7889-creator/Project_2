// *** forEach(), map(), reduce(), filter(), some(), every() ****

// 1. forEach() - executes a function once for each element in an Array
    // it takes function as parameter and returns void

//syntax array.forEach(function(currentValue, index, array){})
/*  currentValue - the current element being progrssed in an Array
    index -  the index of the current element being progrssed in an Array
    array - the array of the current element belongs to
 */


let fruitList: string[] = [ 'Guava', 'Pineapple', 'CustardApple', 'Banana', 'mango' ]

console.log("Printing fruits along with index using for loop...")
for(let i in fruitList){
    console.log(i, fruitList[i]);
}

// Whenever you want to execute a function for each element in an array, multiple times.. use forEach() method

console.log("Printing fruits along with index using forEach() method......")

fruitList.forEach(function(element, index){
    console.log(`${element}`, `${index}`);

})

// same thing using => funciton

console.log("Printing fruits along with index using => function......")

fruitList.forEach((element, index)=> {
    console.log(`${element}`, `${index}`);//printig using backlit
    console.log(index, element); //printing normally

})

//Ex: 2 capitalizing the words using toUppercase() method...

console.log("Printing capitalized names of fruits using toUppercase() method......")

fruitList.forEach((element)=>{
    console.log(element.toUpperCase());

})

// 2. map() - creates new array with result of calling the function on every element of an Array
// it takes function as parameter
// returns the same number of elements in the original array
//syntax array.map(function(currentValue, index, array){})

// Ex1: get square of all numbers in an Array, ex: [1,2,3] to [1,4,9]

let nums:number[] = [1,2,3,4,5];
let squaredNums =nums.map(function(element){
    return element*element;
})
console.log(squaredNums);

//Ex2: Double each number in an Array. [1,2,3,4,5] to [2,4,6,8,10]

let doubledNums = nums.map((element)=>{
    //return element+element; or below
    return element*2;
})
console.log(doubledNums);

//if you have only one return statement the use this
let singleLineNums = nums.map((element)=> element*2)
console.log(singleLineNums);

// capitalizing the words in array using map function
let singleString = fruitList.map((char)=> char.toUpperCase());
console.log(singleString);

//3. filter() - Creates a new array with all elements that pass/satisfy the function
// it takes function as parameter
// returns either same number or fewer number of elements compared to original array
//syntax array.filter(function(currentValue, index, array){})

//Ex:1 - get only even numbers from an array

let evenNums = nums.filter((num)=> num%2==0);
console.log(evenNums);

//Ex:1 - get only numbers > 3from an array

let numsFiltered = nums.filter((num)=> num>3);
console.log("nums > 3", numsFiltered);

// 4. reduce() - Applies a funcion on every element and returns a single value.

//syntax array.filter(function(accumilator, currentValue, index, array){})

//Ex: get sum of all elements in an array
let summ = nums.reduce((total,num)=>{
    return total+num;
}, 0); //here 0 is default value of accumilator, it can be changed as per needs
console.log("The sum of total nums is:", summ)

//writing reduce() method in a single line

let sums = nums.reduce((total,num)=> total+num,1);
console.log("The sum of total nums is:", sums)

// 5. some() - checks if any element satisfies the condition
// Returns bolleasn 'true' if at lease one element passes the condition, else fail
//syntax array.some(function(currentValue, index, array){})

// Ex: check if an array contains negative values

let hasNegative = nums.some((num)=> num<0);
console.log(hasNegative);

// 6. every() - check if every element is passes the condition
// Returns true if at all elements passes the condition, else fail
//syntax array.every(function(currentValue, index, array){})

//ex:1
let allEven = nums.every((num)=> num%2==0);
console.log("Are all numbers even?:", allEven);

//ex:2
let allGreater = nums.every((num)=> num>=1);
console.log("Are all numbers are greater than 1?:", allGreater);