
let hrs = document.getElementById("hrs")
let min = document.getElementById("min")
let sec = document.getElementById("sec")

setInterval(()=>{
    const times = new Date()

    hrs.innerHTML = String(times.getHours()).padStart(2, "0")
    min.innerHTML = String(times.getMinutes()).padStart(2, "0")
    sec.innerHTML = String(times.getSeconds()).padStart(2, "0")

},1000)



// function updateClock() {
//     let now = new Date();

//     let hrs = now.getHours();
//     let min = now.getMinutes();
//     let sec = now.getSeconds();

//     document.getElementById("hrs").innerText = hrs.toString().padStart(2, "0");
//     document.getElementById("min").innerText = min.toString().padStart(2, "0");
//     document.getElementById("sec").innerText = sec.toString().padStart(2, "0");
// }

// setInterval(updateClock, 1000);

// updateClock();
