const STORAGE_KEY = "082-todo-list-tasks";

// Ignore malformed saved data so the list can still open.
export const loadTasks = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem("tasks") ?? "[]");
        if (!Array.isArray(saved)) return [];

        return saved.filter(task =>
            task &&
            (typeof task.id === "string" || typeof task.id === "number") &&
            typeof task.text === "string" &&
            typeof task.completed === "boolean"
        );
    } catch {
        return [];
    }
};

// Save tasks to Local Storage
export const saveTasks = (tasks) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
        // The list remains usable in memory when browser storage is unavailable.
    }
};
