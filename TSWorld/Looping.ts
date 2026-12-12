// while loop - checks the condition first and then executes the code block if the condition is true
/* 
while(condition){
    //code to be executed
} */

// Example 1: Print numbers from 1 to 10 using while loop

/* let i: number = 1;

while(i<=10){
    console.log(i);
    ++i;
} */

//Exaple 2: Print even numbers from 1 to 20 using while loop

/* let j:number = 2;

while(j<=20){
    console.log(j);
    j+=2; //j = j + 2
} */

//example 3: using if condition inside while loop to print even numbers from 1 to 20

/* let k:number = 1;

while(k<=10){
    if(k%2==0){
    console.log(k);
    }
    k++;
} */

    //printng odd nuumbers

/* let k:number = 1;

while(k<=10){
    if(k%2!=0){
    console.log(k);
    }
    k++;
}  */

// print numbers in descending order from 10 to 1 using while loop

/* let l:number = 10;

while(l>=1){
    console.log(l);
    l--
} */

// do while loop - executes the code block first and then checks the condition, if the condition is true, it will execute the code block again
/* 
do{
    //code to be executed
}while(condition);
*/

// Example 1: Print numbers from 1 to 10 using do while loop
/* let i: number = 1;
do{
    console.log(i);
    ++i;
}while(i<=10); */

// print in descending order from 10 to 1 using do while loop
/* let i: number = 10;
do{
    console.log(i);
    --i;
}while(i>=1); */

// for loop - executes the code block for a specific number of times
/* 
for(initialization; condition; increment/decrement){
    //code to be executed
} */

// Example 1: Print numbers from 1 to 10 using for loop
/* for(let i: number = 1; i<=10; ++i){
    console.log(i);
    } 
    console.log(i);
    */

// Example 2: Print even numbers from 1 to 20 using for loop
/* for(let i=1; i<=20; i++){
    if(i%2==0){
        console.log(i);
    }
    
} */

    //for loop without block and ends with ;

   /*  let i: number;
    for(i=1; i<=10; ++i);
        console.log(i); //11 */

//break and continue statements

// break statement - used to exit the loop when a specific condition is met
/* for(let i=1; i<=10; i++){
    if(i==5){
        break;
    }
    console.log(i);
}  */

// continue statement - used to skip the current iteration of the loop when a specific condition is met
for(let i=1; i<=10; i++){
    if(i==5 || i==7 || i==9){
        continue;
    }
    console.log(i);
}
