// for(let i = 1; i<=11; i++){
//     if(i %2 == 0){
//         console.log(i)
//     }
// }
// ////////////////////////////
let sum = 0;
for(let sum1 = 1; sum1 <=20; sum1++){
    if(sum1 %2 == 0){
        sum = sum+sum1;
    }
}
console.log(sum)
// //////////////////////////////////
// let num = 5;
// for (let i = 1; i <= 10; i++) {
//     console.log((6 * i));
// }
// Q10. Find the factorial of a number.
// let fac = 5;
// let fact = 1;
// for(let i = 1; i <= fac; i++){
//     fact = fact*i;
// }
// console.log("factorial",fact)
// /////////////////////////////////
for (let i = 1; i <= 5; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}
