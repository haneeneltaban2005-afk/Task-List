const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const remainingCount = document.getElementById("remainingCount");
const deleteCompleted = document.getElementById("deleteCompleted");
const filterButtons = document.querySelectorAll(".filter");

let tasks = [];
let currentFilter = "all";

// إضافة مهمة جديدة
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("يرجى كتابة المهمة أولاً!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    renderTasks();
});

// عرض المهام
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(function(task) {
        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        const label = document.createElement("label");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.textContent = task.text;

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            renderTasks();
        });

        label.appendChild(checkbox);
        label.appendChild(span);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "حذف";
        deleteButton.className = "remove-btn";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(item => item.id !== task.id);
            renderTasks();
        });

        li.appendChild(label);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    // إظهار رسالة عدم وجود مهام
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    // حساب المهام المتبقية
    const remaining = tasks.filter(task => !task.completed).length;

    remainingCount.textContent = remaining;
}

// تصفية المهام
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();
    });
});

// حذف جميع المهام المكتملة
deleteCompleted.addEventListener("click", function() {
    tasks = tasks.filter(task => !task.completed);

    renderTasks();
});

// عرض الصفحة عند البداية
renderTasks();