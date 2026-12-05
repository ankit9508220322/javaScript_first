let dom = document.getElementById("first");
dom.textContent = "ankit kumar"
dom.style.background = "red"

const list = document.getElementsByTagName("li")
for(let num of list)
    console.log(num)
const arr = [...list]
console.log(arr)
// /////////////////////
const newelement = document.createElement("h2")
newelement.textContent = "mahadev ki jai ho"
newelement.style.color="green"

const m = document.getElementById("first")
m.after(newelement)
// /////////////////////new
const newelement2 = document.createElement("h1")
newelement2.textContent = "first january comming soon"
newelement2.id="third"
newelement2.className = "thiree"
let n = document.getElementById("first")
n.before(newelement2)
newelement2.style.color = "green"
newelement2.style.textJustify="center"
// /////////////////////////
let lis = document.createElement("li");
lis.textContent = 'mango';

let lis1 = document.createElement("li");
lis1.textContent = "banana";

let lis2 = document.createElement("li");
lis2.textContent = 'onion';

const a = document.getElementById("listnew");

// a.append(lis);
// a.append(lis1);
// a.append(lis2);
// append or prepend me ek sath bahut sara list add ho sakta hai
a.prepend(lis,lis1,lis2)

// ///////////////////////
const A = ["ankit", "sanju", "ajit", "manoj", "sasaram"];
const unorder = document.getElementById("arr");

for (let B of A) {
    const list2 = document.createElement("li");
    list2.textContent = B;
    unorder.append(list2);
}
// /////// practice
const pra = ["Apple", "Bat", "Cat", "Dog", "Elephant"];
const getid = document.getElementById("tab");

for (let C of pra) {
    const data2 = document.createElement("li");
    data2.textContent = C;
    getid.append(data2);
}
// ///////////////////// Delet name
const del = document.getElementById("del")
del.remove();
// ////////// day 
const month = document.getElementById("day");

const lister = document.createElement("li");
lister.textContent = "help me";

month.insertAdjacentElement("afterbegin", lister);
// month.insertAdjacentHTML("beforebegin",lister)
// month.insertAdjacentHTML("afterend",lister)
// //////////////////////////



