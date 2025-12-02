const loginToggle = document.getElementById("loginToggle");
const registerToggle = document.getElementById("registerToggle");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

// Form Toggle Logic
loginToggle.addEventListener("click", () => {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    loginToggle.classList.add("active");
    registerToggle.classList.remove("active");
});

registerToggle.addEventListener("click", () => {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    registerToggle.classList.add("active");
    loginToggle.classList.remove("active");
});

// LOGIN VALIDATION
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.querySelector('#loginEmail').value.trim();
    let password = document.querySelector('#loginPass').value.trim();

    let emailError = document.querySelector("#loginEmailErr");
    let passwordError = document.querySelector("#loginPassErr");

    let isFormValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.innerText = "Enter email";
        isFormValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.innerText = "Enter valid email";
        isFormValid = false;
    } else {
        emailError.innerText = "";
    }

    if (password === "") {
        passwordError.innerText = "Enter password";
        isFormValid = false;
    } else {
        passwordError.innerText = "";
    }

    if (isFormValid) {
        alert("✅ Login request sent!");
    }
});

// REGISTER VALIDATION
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let fullName = document.querySelector("#regName").value.trim();
    let dob = document.querySelector("#regDOB").value.trim();
    let genderSelected = document.querySelector("input[name='regGender']:checked");
    let gender = genderSelected ? genderSelected.value : ""
    let email = document.querySelector("#regEmail").value.trim();
    let password = document.querySelector("#regPass").value.trim();
    let confirmPass = document.querySelector("#regConfirmPass").value.trim();

    let fullNameError = document.querySelector("#regNameErr");
    let dobError = document.querySelector("#regDOBErr");
    let genderError = document.querySelector("#regGenderErr");
    let emailError = document.querySelector("#regEmailErr");
    let passwordError = document.querySelector("#regPassErr");
    let confirmPasswordError = document.querySelector("#regConfirmPassErr");

    let isFormValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (fullName === "") {
        fullNameError.innerText = "Enter FullName";
        isFormValid = false;
    } else {
        fullNameError.innerText = "";
    }

    if (dob === "") {
        dobError.innerText = "Enter Date of birth";
        isFormValid = false;
    } else {
        dobError.innerText = "";
    }

    if (gender === "") {
        genderError.innerText = "Select Gender";
        isFormValid = false;
    } else {
        genderError.innerText = "";
    }

    if (email === "") {
        emailError.innerText = "Enter Email";
        isFormValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.innerText = "Enter valid Email";
        isFormValid = false;
    } else {
        emailError.innerText = "";
    }

    if (password === "") {
        passwordError.innerText = "Enter password";
        isFormValid = false;
    } else if (password.length < 6) {
        passwordError.innerText = "Password length should not be less than 6 char";
        isFormValid = false;
    } else {
        passwordError.innerText = "";
    }

    if (confirmPass === "") {
        confirmPasswordError.innerText = "Enter confirm password";
        isFormValid = false;
    } else if (password != confirmPass) {
        confirmPasswordError.innerText = "Password not matched";
        isFormValid = false;
    } else {
        confirmPasswordError.innerText = "";
    }

    if (isFormValid) {
        alert("all set");
    }

});
