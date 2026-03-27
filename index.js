const form = document.getElementById("registrationForm");

//elements
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

//errors
const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

//load saved username
window.addEventListener("DOMContentLoaded", () => {
    const savedUserName = localStorage.getItem("username");
    if (savedUserName) {
        username.value = savedUserName;
    }
});

//add event listeners
username.addEventListener("input", () => validationInput(username, usernameError));
email.addEventListener("input", () => validationInput(email, emailError));
password.addEventListener("input", () => validationInput(password, passwordError));
confirmPassword.addEventListener("input", () => validationInput(confirmPassword, confirmPasswordError));

//check validity
function validationInput(input, errorElement) {
    if (input.validity.valueMissing) {
        errorElement.textContent = "This is a Required Field.";
    }
    else if (input.validity.tooShort) {
        errorElement.textContent = "Must have at least " + input.minLength + " characters.";
    }
    else if (input.validity.typeMismatch) {
        errorElement.textContent = "Please enter a valid value.";
    }
    else if (input.validity.patternMismatch) {
        errorElement.textContent = Password must be at least 8 characters long, include an uppercase letter, a lowercase letter, and a number.";
    }
    else {
        errorElement.textContent = "";
        input.classList.add("valid");
    }
}

//confirm password
function validateConfirmPassword() {
    if (confirmPassword.value !== password.value) {
        confirmPasswordError.textContent = "Passwords do not match. Please re-enter.";
        return false;
    } else {
        confirmPasswordError.textContent = "";
        return true;
    }
}

//form submission
form.addEventListener("submit", (event) => {
    event.preventDefault();

    //validate each field
    validateInput(username, usernameError);
    validateInput(email, emailError);
    validateInput(password, passwordError);

    if (
    username.checkValidity() &&
    email.checkValidity() &&
    password.checkValidity() &&)
    {localStorage.setItem("username", username.value);
        alert("You have successfully registered.");

        for.reset();
    } else {
        //show invalid field
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) {
            firstInvalid.focus();
        }
    }
})
