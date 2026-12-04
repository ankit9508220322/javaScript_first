let arr = 100;
let arr1 = 99;
let arr2 = 44;

console.log(arr,arr1,arr2)
// ////////////////////
let arr3 = [33,44,55,66,77,88]
console.log(arr3)
console.log(arr3.length)
console.log(arr3[5])
arr3[4] = 300;
console.log(arr3)
arr3.push(222)
arr3.push("ram ji ki jai")
arr3.pop()
console.log(arr3)
//  add number starting point
arr3.unshift(88)
arr3.unshift(444)
console.log(arr3)

// ///////////////
let arr4 = [22,33,44,55,[54,62,97,[99,66,90,29,22]]]
console.log(arr4)
console.log(arr4[3][2])
console.log(typeof arr4)
arr4.flat(Infinity)
console.log(arr4)
// ///////////////////
let arr5 = [100,200,300,400,500,600,700,800,90]

for(let i = 0; i < arr5.length; i++ ){
    console.log(arr5[i])
}
// ////////////// for of lop
console.log("for of loop")
for(let num of arr5){
    console.log(num);
}
// ///////////////////
// ///////////////////
let rr = [77,83,22,78,66,55,44]
let rr1 = rr.slice(4,5)
console.log(rr)
// //////// add array 
let tt = [54,34,65,23,6]
let tt1 = ["a,b,y,u,c"]
let tt2 = tt.concat(tt1)
console.log(tt2)
////////////// sperad operator
let y = ["s,d,e,t"]
let y1 = ["r,t,y,u,i"]
let y2 = ["e,x,s,a,v"]
let y3 = [...y,...y1,...y2]
console.log(y3)
// ///////// join operations aap kis based par join karana chahte hai
let j = ["alic","bob","charli","ankit","bikash","mohit","vikash"]
console.log(j.toString())
console.log(j.join("-"))
console.log(j.lastIndexOf("bob"))
console.log(j.includes("alic"))
console.log(j.sort())
console.log(j.reverse())
// ////////////
const ct = [22,54,34,99,54,13]
// this sort value character base not trit the number (asky base number par )
console.log(ct.sort())
// //////////////
ct.sort((a,b)=> a-b);
console.log(ct)