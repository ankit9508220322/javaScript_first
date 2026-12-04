console.log("jai rm ji kiṇ")
// function
function first(){
    console.log("first function");
}
first()
// ////////////////
function ad(){
    let num = 22;
    let num1 = 33;
    console.log(num+num1);
}
ad()
// ///////////////////
function add(a,b){
    let total = a + b;
    console.log(total);
}
add(20,50);
// add defaut value
function add1(c,d,e=0,f=0){
    let adds = c+d+e+f;
    console.log(adds)
}
add1(2,7,4)
// ////////////////// unlimited number add
function add2(...num2){
    let sum = 0;
    for(let n of num2){
        sum = sum+n;
    }
    console.log("all array:= ",num2)
    console.log("total sum:= ",sum)

}
add2(33,44,55,66,77)
// /////////////////
console.log("method two create function")
const add3 = function(A,B){
    return A+B;
}
console.log(add3(20,80))
// /////////////////////////////
// console.log("change this line")
// const add4 = function(A1,B1){
//     let C1 = A1 + B1;
//     console.log(C1)
// }
// add4(400,200)
console.log("change this line");

const add4 = function(...A1){
    let C1 = 0;
    for(let i = 0; i < A1.length; i++){
        C1 = C1 + A1[i];
    }

    console.log(C1);
}

add4(400,200,99,77,66);
// //////////////////////
console.log("change the line Arrow function")
const add5 = ()=>{
    console.log("arrow function")
}
add5()
// //////////////
console.log("change this line")
let add6=(s,d)=>{
    let f = s+d;
    console.log(f)
}
add6(30,30);
// ////////////////////////
console.log("new function")
const t = (z,x)=>z+x;
console.log(t(44,4))
// /////////////////
console.log("change this line")
const greet = () => ({
    name: "ankit",
    last: "chaubey",
    cource: "bca"
});

console.log(greet());
// ///////////////////
console.log("change line:")
const greet1 = () => {
    return {
        name: "ankit",
        last: "chaubey",
        cource: "bca"
    };
}

console.log(greet1());
// //////////////////////////
console.log("change line:")
const greet2 = (name, last, cource) => {
    console.log({
        name: name,
        last: last,
        cource: cource
    });
}

greet2("ankit", "chaubey", "bca");
// //////////////////////////
const greets = (name, last, cource) => ({
    name,
    last,
    cource
});

console.log(greets("ankit5", "chaubey6", "bca6"));
// /////////////////////////////////

// console.log("Immediately Invoked Function Expression ")
// (function greet2(){
//     console.log("jai ram ji")
// })();
// ////////////////////////////
console.log("call back function: ");

function call(){
    console.log("jai ram ji");
}

function call1(callback){
    console.log("jai sita mata ji:");
    callback();
}

call1(call);
// /////////////////////////

