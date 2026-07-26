let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    let input = document.getElementById("task");

    if (input.value === "") return;

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";

    saveTasks();

    displayTasks();

}

function displayTasks(filter = "all") {

    let list = document.getElementById("list");

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        if (
            filter === "active" && task.completed ||
            filter === "completed" && !task.completed
        ) return;

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
        ${task.text}
        <button onclick="toggleTask(${index})">✓</button>
        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
        `;

        list.appendChild(li);

    });

}

function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    displayTasks();

}

function editTask(index) {

    let newTask = prompt("Edit Task", tasks[index].text);

    if (newTask) {

        tasks[index].text = newTask;

        saveTasks();

        displayTasks();

    }

}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();

}

function filterTasks(type) {

    displayTasks(type);

}