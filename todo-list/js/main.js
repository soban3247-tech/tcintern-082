import { loadTasks, saveTasks } from "./storage.js";

import {
    addTask,
    deleteTask,
    toggleTask,
    editTask,
    getTaskById
} from "./taskManager.js";

import { renderTasks } from "./ui.js";

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskError = document.getElementById("taskError");
const filterButtons = document.querySelectorAll(".filter-btn");

const elements = {
    taskList: document.getElementById("taskList"),
    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyDescription: document.getElementById("emptyDescription"),
    totalTasks: document.getElementById("totalTasks"),
    completedTasks: document.getElementById("completedTasks"),
    pendingTasks: document.getElementById("pendingTasks")
};

let tasks = loadTasks();
let currentFilter = "all";

const refreshUI = () => {

    saveTasks(tasks);

    renderTasks(
        tasks,
        currentFilter,
        elements,
        {
            onToggle: handleToggle,
            onEdit: handleEdit,
            onDelete: handleDelete
        }
    );

};


// Add Task
const handleAddTask = () => {

    const text = taskInput.value.trim();

    if (!text) {

        taskError.textContent = "Please enter a task.";
        taskInput.focus();

        return;

    }

    tasks = addTask(tasks, text);

    taskInput.value = "";
    taskError.textContent = "";

    refreshUI();

};


// Delete Task
const handleDelete = (id) => {

    tasks = deleteTask(tasks, id);

    refreshUI();

};


// Toggle Task
const handleToggle = (id) => {

    tasks = toggleTask(tasks, id);

    refreshUI();

};


// Edit Task
const handleEdit = (id) => {

    const task = getTaskById(tasks, id);

    if (!task) return;

    const updatedText = prompt(
        "Edit your task:",
        task.text
    );

    if (updatedText === null) return;

    if (!updatedText.trim()) {

        alert("Task cannot be empty.");

        return;

    }

    tasks = editTask(
        tasks,
        id,
        updatedText.trim()
    );

    refreshUI();

};

addTaskBtn.addEventListener(
    "click",
    handleAddTask
);

taskInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            handleAddTask();

        }

    }
);

taskInput.addEventListener("input", () => {
    taskError.textContent = "";
});

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            currentFilter = button.dataset.filter;

            refreshUI();

        }
    );

});


// Initial Render
refreshUI();
