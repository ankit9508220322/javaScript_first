const change = document.getElementById("parent");

change.addEventListener('click', (e) => {

    const child = e.target;

    if (child.tagName === "BUTTON") {

        const body = document.querySelector("body");

        body.style.backgroundColor = child.id;

    }

});
