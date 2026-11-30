// Dom selection
const form = document.getElementById("form");
const checkbox = document.getElementById("checkbox");
const emailMsg = document.getElementById("emailMsg");
const passMsg = document.getElementById("passMsg");
const checkMsg = document.getElementById("checkMsg");
const eyeOpen = document.getElementById("eyeOpen")
const eyeClose = document.getElementById("eyeClose")

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const userEmail = document.getElementById("userEmail").value.trim();
    const userPass = document.getElementById("userPass").value;

    let okEmail = /^\S+@\S+\.\S+$/.test(userEmail);
    let okPass = userPass.length >= 8;

    if (userEmail === "" || !okEmail) {
        emailMsg.classList.remove("hidden");
    } else {
        emailMsg.classList.add("hidden");
    }

    if (userPass === "" || !okPass) {
        passMsg.classList.remove("hidden");
    } else {
        passMsg.classList.add("hidden");
    }

    if (!checkbox.checked) {
        checkMsg.classList.remove("hidden");
    } else {
        checkMsg.classList.add("hidden");
    }

    if (okEmail && okPass && checkbox.checked) {
        setTimeout(() => {
            document.getElementById("userEmail").value = "";
            document.getElementById("userPass").value = "";
        }, 2000);
    }
});

eyeClose.addEventListener("click", () => {
    if (userPass.type === "password") {
        userPass.type = "text"
        eyeOpen.classList.remove("hidden!")
        eyeClose.classList.add("hidden!")
    }
})
eyeOpen.addEventListener("click", () => {
    if (userPass.type === "text") {
        userPass.type = "password"
        eyeOpen.classList.add("hidden!")
        eyeClose.classList.remove("hidden!")
    }
})

const loader = document.getElementById("loader");
document.body.classList.add("overflow-hidden");
window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("opacity-0", "pointer-events-none");
        document.body.classList.remove("overflow-hidden");
    }, 3000);
});