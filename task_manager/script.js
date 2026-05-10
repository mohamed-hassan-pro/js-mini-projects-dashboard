/**
 * Task Master (To-Do List)
 * A modern task management application with real-time DOM updates.
 */

let tasks = [];

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

/**
 * Adds a new task from the input field
 */
function addTask() {
    const value = taskInput.value.trim();
    if (value !== "") {
        tasks.push(value);
        taskInput.value = "";
        renderTasks();
    }
}

/**
 * Event Listeners for adding tasks
 */
addTaskBtn.addEventListener("click", addTask);

// Support for 'Enter' key submission
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

/**
 * Renders the task list into the UI
 * Uses dynamic element creation and event binding
 */
function renderTasks() {
    taskList.innerHTML = "";
    
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task-item";
        
        // Construct item structure with action buttons
        li.innerHTML = `
            <span class="task-text">${task}</span>
            <div class="task-actions">
                <button class="task-btn task-edit" id="edit-${index}">Edit</button>
                <button class="task-btn task-remove" id="remove-${index}">Remove</button>
            </div>
        `;
        taskList.appendChild(li);

        // Bind event listeners to dynamic buttons
        document.getElementById(`remove-${index}`).addEventListener("click", () => removeTask(index));
        document.getElementById(`edit-${index}`).addEventListener("click", () => editTask(index));
    });
}

/**
 * Deletes a task by its index
 * @param {number} index 
 */
function removeTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

/**
 * Edits an existing task using a prompt
 * @param {number} index 
 */
function editTask(index) {
    const newText = prompt("Update task:", tasks[index]);
    if (newText !== null && newText.trim() !== "") {
        tasks[index] = newText.trim();
        renderTasks();
    }
}

// Initial Render (Start empty)
renderTasks();