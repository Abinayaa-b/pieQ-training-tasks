// Get button
let button = document.getElementById("addBtn");

// Add click event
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