import { createTask } from "./utils.js";

export const addTask = (tasks, text) => {

    const newTask = createTask(text);

    return [...tasks, newTask];

};

export const deleteTask = (tasks, id) => {

    return tasks.filter(({ id: taskId }) => taskId !== id);

};

export const toggleTask = (tasks, id) => {

    return tasks.map(task =>

        task.id === id

            ? { ...task, completed: !task.completed }

            : task

    );

};
export const editTask = (tasks, id, updatedText) => {

    return tasks.map(task =>

        task.id === id

            ? { ...task, text: updatedText }

            : task

    );

};
export const getTaskById = (tasks, id) => {

    return tasks.find(({ id: taskId }) => taskId === id);

};