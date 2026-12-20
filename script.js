let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");
let filterBtns = document.querySelectorAll(".filter-btn");
let filter = "filterAll";
let saveTasks = () => {
    let tasks = [];
    taskList.querySelectorAll("li").forEach(task => {
        tasks.push({
            text: task.querySelector("span").textContent,
            completed: task.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
};
let showTasks = () => {
    taskList.querySelectorAll("li").forEach(task => {
        let completed = task.classList.contains("completed");
        if (filter === "filterAll" ||
            (filter === "filterCompleted" && completed === true) ||
            (filter === "filterUncompleted" && completed === false)) {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }
    });
};
let createTask = (taskText, completed) => {
    let task = document.createElement("li");
    let text = document.createElement("span");
    text.textContent = taskText;
    if (completed === true) {
        task.classList.add("completed");
    }
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Удалить";
    text.addEventListener("click", () => {
        task.classList.toggle("completed");
        saveTasks();
        showTasks();
    });
    deleteBtn.addEventListener("click", () => {
        task.remove();
        saveTasks();
    });
    task.appendChild(text);
    task.appendChild(deleteBtn);
    taskList.appendChild(task);
};
addTaskBtn.addEventListener("click", () => {
    let taskText = taskInput.value.trim();
    if (taskText === "") {
        return;
    }
    createTask(taskText, false);
    saveTasks();
    showTasks();
    taskInput.value = "";
});
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filter = btn.id;
        filterBtns.forEach(button => {
            button.classList.remove("active");
        });
        btn.classList.add("active");
        showTasks();
    });
});
let savedTasks = localStorage.getItem("tasks");
if (savedTasks !== null) {
    JSON.parse(savedTasks).forEach(task => {
        createTask(task.text, task.completed);
    });
}