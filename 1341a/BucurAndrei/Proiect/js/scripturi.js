// 1. Schimbă stilul între stil1.css și stil2.css și salvează alegerea
function schimbaStil() {
    let link = document.getElementById("stil");
    if (link.getAttribute("href") === "css/stil1.css") {
        link.setAttribute("href", "css/stil2.css");
        localStorage.setItem("stilAles", "css/stil2.css");
    } else {
        link.setAttribute("href", "css/stil1.css");
        localStorage.setItem("stilAles", "css/stil1.css");
    }
}

if (localStorage.getItem("stilAles")) {
    document.getElementById("stil").setAttribute("href", localStorage.getItem("stilAles"));
}

function schimbaFundal() {
    let main = document.getElementById("main");
    if (main.style.backgroundColor === "") {
        main.style.backgroundColor = "#FFF3CD";
    } else {
        main.style.backgroundColor = "";
    }
}