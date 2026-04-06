// Get form
let form = document.getElementById("contactForm");

// Listen for submit event
form.addEventListener("submit", function(event) {

    // Get values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    let errorContainer = document.getElementById("errorContainer");

    // Clear previous error
    errorContainer.innerHTML = "";

    // Validation
    if (name === "" || email === "") {

        // Stop form submission
        event.preventDefault();

        // Create error message
        let error = document.createElement("p");
        error.textContent = "Name and Email are required!";

        // Show on screen
        errorContainer.appendChild(error);
    }
});