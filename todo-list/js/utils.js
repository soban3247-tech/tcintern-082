// Create a new task object
export const createTask = (text) => ({
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    text,
    completed: false
});

// Calculate task statistics
export const getTaskCounts = (tasks) => {

    const completed = tasks.filter(({ completed }) => completed).length;

    return {
        total: tasks.length,
        completed,
        pending: tasks.length - completed
    };
};

export const filterTasks = (tasks, filter) => {

    switch (filter) {

        case "completed":
            return tasks.filter(({ completed }) => completed);

        case "pending":
            return tasks.filter(({ completed }) => !completed);

        default:
            return [...tasks];
    }

};

// Merge multiple task arrays 
export const mergeTaskLists = (...taskLists) => {

    return taskLists.flat();

};

// Display task information 
export const getTaskMessage = ({ text, completed }) => {

    return `Task "${text}" is ${completed ? "Completed" : "Pending"}`;

};
