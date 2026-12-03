import { getTaskCounts, filterTasks } from "./utils.js";

export const renderTasks = (tasks, currentFilter, elements, handlers) => {
    const {
        taskList,
        emptyState,
        emptyTitle,
        emptyDescription,
        totalTasks,
        completedTasks,
        pendingTasks
    } = elements;

    const { onToggle, onEdit, onDelete } = handlers;
    const filteredTasks = filterTasks(tasks, currentFilter);
    const counts = getTaskCounts(tasks);

    taskList.replaceChildren();
    emptyState.style.display = filteredTasks.length === 0 ? "block" : "none";

    totalTasks.textContent = counts.total;
    completedTasks.textContent = counts.completed;
    pendingTasks.textContent = counts.pending;

    if (counts.total === 0) {
        emptyTitle.textContent = "No Tasks Yet";
        emptyDescription.textContent = "Add your first task to get started.";
    } else if (currentFilter === "completed") {
        emptyTitle.textContent = "No Completed Tasks";
        emptyDescription.textContent = "Finish a task to see it here.";
    } else if (currentFilter === "pending") {
        emptyTitle.textContent = "No Pending Tasks";
        emptyDescription.textContent = "Everything is done for now.";
    }

    filteredTasks.forEach(({ id, text, completed }) => {
        const item = document.createElement("li");
        item.className = "task-item";

        const label = document.createElement("label");
        label.className = "task-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = completed;
        checkbox.addEventListener("change", () => onToggle(id));

        const taskText = document.createElement("span");
        taskText.className = `task-text ${completed ? "completed" : ""}`;
        taskText.textContent = text;
        label.append(checkbox, taskText);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "edit-btn";
        editButton.setAttribute("aria-label", `Edit ${text}`);
        editButton.addEventListener("click", () => onEdit(id));

        const editIcon = document.createElement("i");
        editIcon.className = "fa-solid fa-pen";
        editIcon.setAttribute("aria-hidden", "true");
        editButton.append(editIcon);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.setAttribute("aria-label", `Delete ${text}`);
        deleteButton.addEventListener("click", () => onDelete(id));

        const deleteIcon = document.createElement("i");
        deleteIcon.className = "fa-solid fa-trash";
        deleteIcon.setAttribute("aria-hidden", "true");
        deleteButton.append(deleteIcon);

        actions.append(editButton, deleteButton);
        item.append(label, actions);
        taskList.append(item);
    });
};
