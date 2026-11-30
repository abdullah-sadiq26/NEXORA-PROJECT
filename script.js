const closeBtn = document.getElementById("closeBtn");
const sideBar = document.getElementById("sideBar");
const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", () => {
    sideBar.style.right = "0px";
});

closeBtn.addEventListener("click", () => {
    sideBar.style.right = "";
});

