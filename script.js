const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const congratsPopup = document.getElementById("congratsPopup");
const tipsBox = document.createElement("div"); 
tipsBox.className = "tips-box";
document.querySelector(".container").appendChild(tipsBox);

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const tips = [
    "Break big tasks into smaller steps.",
    "Use the Pomodoro technique (25 mins work, 5 mins break).",
    "Prioritize tasks using the Eisenhower Matrix.",
    "Avoid multitasking – focus on one task at a time.",
    "Plan tomorrow’s tasks today."
];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span>${task.text}</span>
            <small>Added: ${new Date(task.startTime).toLocaleTimeString()}</small>
            ${task.completed ? `<br><small>✅ Completed in ${task.duration}</small>` : ""}
            <div>
                <button onclick="toggleTask(${index})">${task.completed ? "Undo" : "Done"}</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateProgress();
}

function addTask() {
    if (taskInput.value.trim() === "") return;

    const newTask = {
        text: taskInput.value,
        completed: false,
        startTime: Date.now(),
        endTime: null,
        duration: null
    };

    tasks.push(newTask);
    saveTasks();
    taskInput.value = "";
    renderTasks();
}

function toggleTask(index) {
    let task = tasks[index];

    if (!task.completed) {
        task.endTime = Date.now();
        let diff = Math.floor((task.endTime - task.startTime) / 60000); // minutes
        task.duration = diff > 0 ? `${diff} min(s)` : "less than a minute";
        task.completed = true;

        // Show motivational tip
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        tipsBox.innerHTML = `
            <p>🎉 You completed "${task.text}" in ${task.duration}!</p>
            <p>💡 Tip: ${randomTip}</p>
        `;
    } else {
        task.completed = false;
        task.endTime = null;
        task.duration = null;
        tipsBox.innerHTML = "";
    }

    saveTasks();
    renderTasks();

    // Check if all tasks are done
    if (tasks.length > 0 && tasks.every(t => t.completed)) {
        congratsPopup.style.display = "block";
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function updateProgress() {
    let total = tasks.length;
    let completedTasks = tasks.filter(t => t.completed).length;

    if (total === 0) {
        progressBar.style.width = "0%";
        progressText.innerText = "No tasks yet. Add one to get started!";
        return;
    }

    let percent = Math.round((completedTasks / total) * 100);
    progressBar.style.width = percent + "%";
    progressText.innerText = `Progress: ${percent}% (${completedTasks}/${total} tasks completed)`;
}


function closePopup() {
    congratsPopup.style.display = "none";
}

renderTasks();
