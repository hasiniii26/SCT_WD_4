const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const priority = document.getElementById("priority");
const addTaskBtn = document.getElementById("addTask");

const taskCount = document.getElementById("taskCount");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

const addTab = document.getElementById("addTab");
const viewTab = document.getElementById("viewTab");

const addSection = document.getElementById("addSection");
const viewSection = document.getElementById("viewSection");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editingIndex = -1;

// Initial Render
renderTasks();

// Add Task
addTaskBtn.addEventListener("click", () => {

    if(taskInput.value.trim() === ""){
        alert("Please enter a task!");
        return;
    }

    const taskData = {
        text: taskInput.value.trim(),
        date: taskDate.value,
        time: taskTime.value,
        priority: priority.value,
        completed:false
    };

    if(editingIndex === -1){

        tasks.push(taskData);

    }else{

        taskData.completed =
            tasks[editingIndex].completed;

        tasks[editingIndex] = taskData;

        editingIndex = -1;

        addTaskBtn.innerHTML =
            "➕ Add Task";
    }

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
    priority.value = "Medium";

    renderTasks();
});

// Save Tasks
function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

// Render Tasks
function renderTasks() {

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    let remainingTasks = 0;

    tasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.className =
            task.completed
                ? "task completed"
                : "task";

        li.innerHTML = `
            <div class="task-header">

                <strong>
                    📝 ${task.text}
                </strong>

                <span class="priority-${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>

            </div>

            <div class="task-info">
                <p>📅 ${task.date || "No Date"}</p>
                <p>⏰ ${task.time || "No Time"}</p>
            </div>

            <div class="buttons">

                <button
                    class="complete-btn"
                    onclick="toggleComplete(${index})">
                    ${task.completed ? "↩️ Undo" : "✅ Complete"}
                </button>

                <button
                    class="edit-btn"
                    onclick="editTask(${index})">
                    ✏️ Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${index})">
                    🗑️ Delete
                </button>

            </div>
        `;

        if (task.completed) {
            completedList.appendChild(li);
        } else {
            pendingList.appendChild(li);
            remainingTasks++;
        }
    });

    taskCount.textContent = remainingTasks;

    if (pendingList.children.length === 0) {
        pendingList.innerHTML = `
            <p class="empty">
                🌸 No pending tasks
            </p>
        `;
    }

    if (completedList.children.length === 0) {
        completedList.innerHTML = `
            <p class="empty">
                ✨ No completed tasks
            </p>
        `;
    }
}

// Complete Task
function toggleComplete(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();
    renderTasks();
}

// Delete Task
function deleteTask(index) {

    if (confirm("Delete this task?")) {

        tasks.splice(index, 1);

        saveTasks();
        renderTasks();
    }
}

// Edit Task
function editTask(index){

    taskInput.value =
        tasks[index].text;

    taskDate.value =
        tasks[index].date;

    taskTime.value =
        tasks[index].time;

    priority.value =
        tasks[index].priority;

    editingIndex = index;

    addTaskBtn.innerHTML =
        "💾 Update Task";

    addSection.style.display =
        "block";

    viewSection.style.display =
        "none";

    addTab.classList.add(
        "active-tab"
    );

    viewTab.classList.remove(
        "active-tab"
    );

    taskInput.focus();
}

// Tabs

addTab.addEventListener("click", () => {

    addSection.style.display = "block";
    viewSection.style.display = "none";

    addTab.classList.add("active-tab");
    viewTab.classList.remove("active-tab");
});

viewTab.addEventListener("click", () => {

    addSection.style.display = "none";
    viewSection.style.display = "block";

    viewTab.classList.add("active-tab");
    addTab.classList.remove("active-tab");
});