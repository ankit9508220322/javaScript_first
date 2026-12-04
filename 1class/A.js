const { log, type, stringConcat } = require("firebase/firestore/pipelines");

let a = 3;
let b = 4;
console.log(a+b);

const w = 99;
console.log(w)
var name = "ankit"
console.log(name)
// data type
// there are two data tupe 
// (1)primptive -> (2) non primptive
// number
let A = 10;
console.log(A)
console.log(typeof(A))
A = 30;
console.log(A)
// ///////////////////////
// string
let c = "Ankit";
let v = "chaubey";
console.log(c,v)
v = "vikash";
console.log(v)
console.log(typeof(v))
// ///////////////////
// boolean
let logi = true;
console.log(logi)
console.log(typeof(logi))
logi = false;
console.log(logi)
// /////////////////////
var user;
console.log(user)
console.log(typeof(user))
// /////////////////////
// bigint
var an = 1234567875567877777777777777777777n
console.log(an)
console.log(typeof(an))
// ///////////////////////
// null
let num = null;
console.log(num)
// /////////////////
// symbol
const id = Symbol("ankit")
console.log(id)
// ///////////////
// non primptive data type
let arr = [2,3,4,5,6,"ankit",true]
console.log(arr)
arr[3]=99;
arr.push(200) 
console.log(arr)
arr.pop(3)
console.log(arr)
// /////////////////////
// object
var obj = {
    name:"ankit",
    class:"bca",
    village:"Andour",
    rool:"webdevloper"
}
console.log(obj)
obj.name
console.log(obj)
// ///////////
// function
function num1(){
    console.log("name ankit");
}
num1();
////////////////////// NEW CHAPTER ///////////////////////
///////////////////// OPERATORS ///////////////////////////
// Arthimatic operators
let a1 = 8;
let b1 = 3;
console.log(a1 + b1);
console.log(a1 - b1);
console.log(a1 * b1);
console.log(a1 /b1);
console.log(a1 % b1);
// Assignment operators =
let q = 8;
let s = 3;
q = q + s;
s = q-s
console.log(q);
console.log(s)
// /////////////////////////////////
// comparision operatoers
let d = 4;
let f = 3;
console.log(d >f)
console.log(d <= f)
console.log(s < f)
console.log(s >= f)
console.log( s == f)
// convert string to numner
let n = "10";
let n1 = Number(n)
console.log(n1)
console.log(typeof n1)
// /////////////////////
// var y = 20;
// var y1 = string(y)
// console.log(y1)
// console.log(typeof y)
// //////////////
let q2 = 0.11;
let q3 = 0.33;
console.log(q2 + q3)
// ///////////////////
console.log(null >= 0)
console.log(null <= 0)
console.log(null > 0)
console.log(null< 0)
////////// Looping ///////////
for(var i=0; i < 10; i++){
    console.log(i)
}
// //////// while loop
let i1 = 0;
while(i1 <11){
    console.log(i1);
    i1++
    
} 
// /////////do while loop
// let t = 0
// do{
//     console.log("do loop",1);
//     t++;
// }while(t <20);
// ////////////////////////
// ///////conditional statment
// if else
let age = 18;
if(age <= 2){
    console.log("your eligable")
}else{
    console.log("not eligable")
}
/////////// else if///////////////
let age1 = 20;
if(age < 18){
    console.log("you old")
}else if( age1 > 33){
    console.log("old")
}else{
    console.log("young")
}
// //////////// Logical operators///////
console.log(true && true)
console.log(true && false)
console.log(false && false)
console.log(false && true)

let l = "ankit"
let u = "vikas"
console.log(l && u)
// ////////////////////
console.log(true || true)
console.log(true || false)
console.log(false || false)
console.log(false || true)

let v2 = 30
let v3 = 10
console.log( v2 || v3)