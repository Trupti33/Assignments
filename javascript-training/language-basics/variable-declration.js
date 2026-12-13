//Initialization
var a;
let b;
const c = 10; //mandatory to initialize const at the beginning

//Reassignment
a = 10;
b = 20;
//c = 30; //Type error ...constant variable doesn't allow reassignment

//Re-declaration
var a = "bharath"; //re-declaration is possible for var but not for let and constant
//let b = "ramensh";  //syntax error
//const c = "suresh"; //syntax error

//Scope
{
var x = 100;
let y = 200;
const z = 300;

// console.log(x);
// console.log(y);
// console.log(z);
}

console.log(x);
//console.log(y); //reference error...as let is block scoped
//console.log(z);//reference error...as const is block scoped

const z= 500;
console.log(z)
