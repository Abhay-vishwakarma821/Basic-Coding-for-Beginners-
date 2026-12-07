
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-link").forEach((link) => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

        document.querySelectorAll(".nav-link").forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });

});


// SIGNUP FORM VALIDATION

const signupForm = document.getElementById("signupForm");

const formMessage = document.getElementById("formMessage");

signupForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!signupForm.checkValidity()) {

        signupForm.reportValidity();
        return;

    }

    const name = document.getElementById("fullName").value.trim();

    formMessage.textContent =
        `Thanks, ${name}! Your demo form looks complete. No information has been sent or stored.`;

    signupForm.reset();

});


// RESET FORM MESSAGE

signupForm.addEventListener("reset", () => {

    formMessage.textContent = "";

});
