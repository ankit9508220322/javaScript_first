//  foreach loop
const arr = [23,43,45,"ankit","vikash","ajit"]
arr.forEach((number,index)=>{
    console.log(number)
    console.log("index print:")
    console.log(number,index)
})
// ///////////////
console.log("add two number: ")
const s = [12,33,44,55,66,77]
let sum = 0;
s.forEach((number1)=>{
    sum = sum+number1
})
console.log(sum)
// /////////////
console.log("!change line!:")
const x = [8,3,9,3,55,33,87,45,66]
const newArr = x.filter((number)=>number >22);
console.log(newArr)
// ///////////////////////
console.log("! new line !2");
const arr1 = [8,7,6,5,4,3,2,9]
const newa = arr1.map((num1)=> num1*2)
console.log(newa)
// //////////////////////////////
console.log("new line 3")
const products = [

    // Electronics
    { id: 1, name: "Laptop", category: "Electronics", price: 1200, inStock: true },
    { id: 2, name: "Headphones", category: "Electronics", price: 200, inStock: true },
    { id: 3, name: "Smartphone", category: "Electronics", price: 800, inStock: false },
    { id: 4, name: "Monitor", category: "Electronics", price: 300, inStock: true },
    { id: 5, name: "Keyboard", category: "Electronics", price: 75, inStock: true },

    // Books
    { id: 6, name: "The Hobbit", category: "Books", price: 25, inStock: true },
    { id: 7, name: "A Brief History of Time", category: "Books", price: 30, inStock: false },
    { id: 8, name: "Rich Dad Poor Dad", category: "Books", price: 15, inStock: true },

    // Clothing
    { id: 9, name: "T-Shirt", category: "Clothing", price: 20, inStock: true },
    { id: 10, name: "Jeans", category: "Clothing", price: 50, inStock: true },
    { id: 11, name: "Jacket", category: "Clothing", price: 100, inStock: false },

    // Grocery
    { id: 12, name: "Rice", category: "Grocery", price: 40, inStock: true },
    { id: 13, name: "Milk", category: "Grocery", price: 5, inStock: true },
    { id: 14, name: "Cooking Oil", category: "Grocery", price: 15, inStock: false },

    // Mobiles
    { id: 15, name: "Samsung Galaxy", category: "Mobiles", price: 600, inStock: true },
    { id: 16, name: "iPhone", category: "Mobiles", price: 1100, inStock: true },
    { id: 17, name: "OnePlus", category: "Mobiles", price: 700, inStock: false },

    // Sports
    { id: 18, name: "Cricket Bat", category: "Sports", price: 80, inStock: true },
    { id: 19, name: "Football", category: "Sports", price: 35, inStock: true },
    { id: 20, name: "Badminton Racket", category: "Sports", price: 60, inStock: false }

];
// jiska price 50 se jada ho
// const newitem=products.filter((product)=>product.price >80 ).sort((a,b)=>b.price - a.price);
// console.log(newitem)
const ans = products.map((items) => ({
    name: items.name,
    price: items.price
}));

console.log(ans);
// /////////////
console.log("method two: ")
const ans1 = products.map((items) => {
    return {
        id: items.id,
        price: items.price
    };
});

console.log(ans1);
// //////////////////////////////////
console.log("reduce function: ")
const totalprice = products.reduce((A,B)=>{
    return A+B.price
},0);
console.log(totalprice) 