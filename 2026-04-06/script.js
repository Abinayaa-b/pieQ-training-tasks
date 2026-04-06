// ================= BACKGROUND CHANGE =================
function changeColor() {
    const colors = ["#ffadad", "#ffd6a5", "#caffbf", "#9bf6ff", "#bdb2ff", "#ffc6ff"];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    document.body.style.backgroundColor = randomColor;
}


// ================= TODO LIST =================
let button = document.getElementById("addBtn");

button.addEventListener("click", addItem);

function addItem() {

    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}


// ================= FORM VALIDATION =================
let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    let errorContainer = document.getElementById("errorContainer");

    errorContainer.innerHTML = "";

    if (name === "" || email === "") {

        event.preventDefault();

        let error = document.createElement("p");
        error.textContent = "Name and Email are required!";

        errorContainer.appendChild(error);
    }
});