
const password = document.getElementById("password");
const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");
const message = document.getElementById("message");

const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }
});

password.addEventListener("input", function () {

    const value = password.value;

    const checks = {
        length: value.length >= 8,
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        special: /[^A-Za-z0-9]/.test(value)
    };

    let score = 0;

    for (const key in checks) {
        const element = document.getElementById(key);

        if (checks[key]) {
            score++;
            element.classList.add("valid");
            element.textContent =
                "✔ " + element.textContent.slice(2);
        } else {
            element.classList.remove("valid");
            element.textContent =
                "✖ " + element.textContent.slice(2);
        }
    }

    if (value.length === 0) {
        strengthText.textContent = "Not Checked";
        strengthFill.style.width = "0%";
        message.textContent = "Enter a password to check its strength.";
    }
    else if (value.length < 8 || score <= 2) {
        strengthText.textContent = "Weak";
        strengthFill.style.width = "25%";
        strengthFill.style.background = "#dc2626";
        message.textContent = "Your password is weak. Try improving it.";
    }
    else if (score <= 3) {
        strengthText.textContent = "Medium";
        strengthFill.style.width = "60%";
        strengthFill.style.background = "#f59e0b";
        message.textContent = "Good! Add more security features.";
    }
    else {
        strengthText.textContent = "Strong";
        strengthFill.style.width = "100%";
        strengthFill.style.background = "#16a34a";
        message.textContent = "Excellent! Your password meets all checks.";
    }

});
