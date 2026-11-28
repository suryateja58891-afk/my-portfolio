const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("result");

    if (!name || !email || !message) {
        result.textContent = "Please fill all fields.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        result.textContent = "Please enter a valid email.";
        return;
    }

    result.textContent = "Form submitted successfully!";
    form.reset();
});