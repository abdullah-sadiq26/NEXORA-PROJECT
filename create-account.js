const form = document.getElementById("form");
const emailMsg = document.getElementById("emailMsg");
const passMsg = document.getElementById("passMsg");
const usernameMsg = document.getElementById("usernameMsg");
const companyMsg = document.getElementById("companyMsg");
const eyeOpen = document.getElementById("eyeOpen");
const eyeClose = document.getElementById("eyeClose");
const userPassInput = document.getElementById("userPass");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const userEmail = document.getElementById("userEmail").value.trim();
    const userPass = userPassInput.value;
    const userName = document.getElementById("userName").value.trim();
    const userCompany = document.getElementById("userCompany").value.trim();

    const okEmail = /^\S+@\S+\.\S+$/.test(userEmail);
    const okPass = userPass.length >= 8;
    const okCompany = userCompany.length >= 2;
    const okName = userName.length >= 3;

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

    if (userName === "" || !okName) {
        usernameMsg.classList.remove("hidden");
    } else {
        usernameMsg.classList.add("hidden");
    }

    if (userCompany === "" || !okCompany) {
        companyMsg.classList.remove("hidden");
    } else {
        companyMsg.classList.add("hidden");
    }

    if (okEmail && okPass && okCompany && okName) {
        window.createNexoraAccount(userName, userEmail, userCompany, userPass);

        setTimeout(() => {
            document.getElementById("userEmail").value = "";
            document.getElementById("userPass").value = "";
            document.getElementById("userName").value = "";
            document.getElementById("userCompany").value = "";
        }, 2000);
    }
});

eyeClose.addEventListener("click", () => {
    if (userPassInput.type === "password") {
        userPassInput.type = "text";
        eyeOpen.classList.remove("hidden!");
        eyeClose.classList.add("hidden!");
    }
});

eyeOpen.addEventListener("click", () => {
    if (userPassInput.type === "text") {
        userPassInput.type = "password";
        eyeOpen.classList.add("hidden!");
        eyeClose.classList.remove("hidden!");
    }
});

const loader = document.getElementById("loader");
document.body.classList.add("overflow-hidden");

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("opacity-0", "pointer-events-none");
        document.body.classList.remove("overflow-hidden");

    }, 3000);
});