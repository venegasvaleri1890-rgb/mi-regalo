const PASSWORD = "04122026";

function checkPassword() {

    const entered =
        document.getElementById("password").value;

    const error =
        document.getElementById("error");

    if (entered === PASSWORD) {

        document.getElementById("login")
            .classList.add("hidden");

        document.getElementById("surprise")
            .classList.remove("hidden");

        error.textContent = "";

    } else {

        error.textContent =
            "Contraseña incorrecta ❤️ Inténtalo nuevamente.";

    }
}

function openLetter() {

    const letter =
        document.getElementById("letter");

    letter.classList.remove("hidden");

    letter.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}