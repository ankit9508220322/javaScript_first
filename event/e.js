// const e = document.getElementById("e")
// e.onclick = function handelclick(){
//     e.textContent = "jai ram ji ki"
//     e.style.color="green"
// }
// ////////////////
const e = document.getElementById("e")
e.addEventListener('mouseenter',()=>{
    e.textContent="mouse inter ho gya"
})
// ///////////////////////////

const f = document.getElementById("f")
f.addEventListener('click',()=>{
    f.textContent = "maggi is best food"
    f.style.color = "red"
    f.style.fontSize = "40px"
})
// ////////// div data
const divdata = document.getElementById("parent")
for(let child of divdata.children){
    child.addEventListener('click',()=>{
        child.textContent = "i am clicked"
    })
}
// ///////////////////////// not work code
const grand = document.getElementById("greand")
grand.addEventListener('click',(e)=>{
    console.log(e.target);
    grand.style.background='yellow'

})
