//Syntax = Declaration Variable =  Data

//1. Arithmetic Operators- +, - , * , / , %
let a = 10;
let b = 20;

console.log(a++) //post increment
console.log(a)

console.log(b--) //post decrement

let c = 40
let d = 50

console.log(++c)//pre increment
console.log(--d)//pre decrement

//2. Assignment Operators- = , += , -= , *= , /= , %=

let p = 20;
console.log("Initial value of p : " +p)

p+=10;
console.log("After using += operator : " +p);

p-=10;
console.log("After using -= operator : " +p);

p*=10;
console.log("After using *= operator : " +p);

//3. Comparison Operators- == , === , !=, !== , < , > ,<= , >=
// == represents loose equality ...compare only values not the nature/type of data
// === represents strict equality... compares both value and type of data
let x= 10;
let y= "10"; // when using quotes (single/double/back tick), it will be treated as text

console.log("Loose equality with == : "+(x==y))
console.log("Strict equality with === : "+(x===y))
console.log("Not Equal with != : "+(x!=y))
console.log("Greater than with > : "+(x>y))
console.log("Less than with < : "+(x<y))
console.log("Greater than or equal to with >= : "+(x>=y))
console.log("Less than or equal to with <= : "+(x<=y))

//4. Logical Operators - &&, || , !

let i = 10;
let j = 20;
console.log((i<j) && (i==j));
console.log((i<j) || (i==j));
console.log(!(i<j) && (i==j));

//5. Ternenary Operator
//let result = (condition) ? valueIfTrue : valueIfTrue

let age = 17;
let result = (age >= 18) ? "Eligible To Vote" :  "Not Eligible To Vote"
console.log(result)