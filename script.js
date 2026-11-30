const closeBtn = document.getElementById("closeBtn");
const sideBar = document.getElementById("sideBar");
const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", () => {
    sideBar.style.right = "0px";
});

closeBtn.addEventListener("click", () => {
    sideBar.style.right = "";
});

const loader = document.getElementById("loader");
document.body.classList.add("overflow-hidden");
window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("opacity-0", "pointer-events-none");
        document.body.classList.remove("overflow-hidden");
    }, 3000);
});