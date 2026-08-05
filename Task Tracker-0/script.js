// =============================
// Select Elements
// =============================

const taskInput = document.getElementById("taskName");
const dateInput = document.getElementById("taskDate");
const statusInput = document.getElementById("taskStatus");

const addBtn = document.getElementById("addTask");
const filter = document.getElementById("filter");

const taskList = document.getElementById("taskList");

// =============================
// Variables
// =============================

let tasks = [];
let editIndex = -1;

// =============================
// Event Listeners
// =============================

addBtn.addEventListener("click", addTask);

filter.addEventListener("change", applyFilter);

// =============================
// Add / Update Task
// =============================

function addTask() {

    const taskName = taskInput.value.trim();
    const taskDate = dateInput.value;
    const taskStatus = statusInput.value;

    if (taskName === "" || taskDate === "") {
        alert("Please fill all fields");
        return;
    }

    const task = {
        name: taskName,
        date: taskDate,
        status: taskStatus
    };

    // Add Task

    if (editIndex === -1) {

        tasks.push(task);

    }

    // Update Task

    else {

        tasks[editIndex] = task;

        editIndex = -1;

        addBtn.textContent = "Add Task";

    }

    taskInput.value = "";
    dateInput.value = "";
    statusInput.value = "Pending";

    applyFilter();

}

// =============================
// Filter Tasks
// =============================

function applyFilter() {

    const option = filter.value;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let filteredTasks;

    if (option === "all") {

        filteredTasks = tasks;

    }

    else if (option === "upcoming") {

        filteredTasks = tasks.filter(function (task) {

            const taskDate = new Date(task.date);

            taskDate.setHours(0, 0, 0, 0);

            return taskDate >= today;

        });

    }

    else if (option === "past") {

        filteredTasks = tasks.filter(function (task) {

            const taskDate = new Date(task.date);

            taskDate.setHours(0, 0, 0, 0);

            return taskDate < today;

        });

    }

    renderTasks(filteredTasks);

}

// =============================
// Render Tasks
// =============================

function renderTasks(taskArray) {

    taskList.innerHTML = "";

    if (taskArray.length === 0) {

        taskList.innerHTML = "<h3>No Tasks Found</h3>";

        return;

    }

    taskArray.forEach(function (task) {

        const index = tasks.indexOf(task);

        const li = document.createElement("li");

        li.innerHTML = `

            <strong>${task.name}</strong>

            <br><br>

            📅 ${task.date}

            <br>

            ✅ ${task.status}

            <br><br>

            <button onclick="editTask(${index})">
                Edit
            </button>

            <button onclick="deleteTask(${index})">
                Delete
            </button>

        `;

        taskList.appendChild(li);

    });

}

// =============================
// Edit Task
// =============================

function editTask(index) {

    taskInput.value = tasks[index].name;

    dateInput.value = tasks[index].date;

    statusInput.value = tasks[index].status;

    editIndex = index;

    addBtn.textContent = "Update Task";

}

// =============================
// Delete Task
// =============================

function deleteTask(index) {

    tasks.splice(index, 1);

    applyFilter();

}

// =============================
// Initial Render
// =============================

applyFilter();