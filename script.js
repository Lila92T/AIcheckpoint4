// *********************************************
// TASK MANAGER (TODO APP) - FULL FUNCTIONALITY
// with localStorage persistence
// *********************************************

// ---------- Global Variables ----------
let tasks = []; // Array to store task objects
let currentFilter = "all"; // 'all', 'pending', 'completed'

// DOM Elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const totalTasksSpan = document.getElementById("totalTasks");
const pendingTasksSpan = document.getElementById("pendingTasks");
const filterBtns = document.querySelectorAll(".filter-btn");

// ---------- Helper Functions ----------

// Save tasks to localStorage
function saveToLocalStorage() {
  localStorage.setItem("todoAppTasks", JSON.stringify(tasks));
}

// Load tasks from localStorage when app starts
function loadFromLocalStorage() {
  const storedTasks = localStorage.getItem("todoAppTasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  } else {
    // Default demo tasks if first time user
    tasks = [
      { id: Date.now() + 1, text: "Welcome to TaskFlow! ✅", completed: false },
      {
        id: Date.now() + 2,
        text: "Click checkbox to mark complete",
        completed: true,
      },
      {
        id: Date.now() + 3,
        text: "Delete tasks or clear completed",
        completed: false,
      },
    ];
  }
}

// Update statistics (total tasks & pending tasks)
function updateStats() {
  const total = tasks.length;
  const pending = tasks.filter((task) => !task.completed).length;
  totalTasksSpan.textContent = total;
  pendingTasksSpan.textContent = pending;
}

// Render tasks based on current filter
function renderTasks() {
  // Clear the current list
  taskList.innerHTML = "";

  // Filter tasks according to currentFilter value
  let filteredTasks = [];
  if (currentFilter === "all") {
    filteredTasks = tasks;
  } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter((task) => !task.completed);
  } else if (currentFilter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  }

  // Show empty state message if no tasks
  if (filteredTasks.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-message";
    emptyLi.innerHTML =
      '<i class="fas fa-clipboard-list"></i> No tasks here ✨';
    taskList.appendChild(emptyLi);
    updateStats();
    return;
  }

  // Loop through filtered tasks and create list items
  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;
    li.dataset.id = task.id;

    // Inner structure: checkbox, text, delete button
    li.innerHTML = `
            <div class="task-left">
                <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}>
                <span class="task-text">${escapeHtml(task.text)}</span>
            </div>
            <button class="delete-btn" aria-label="Delete task">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;

    // Attach event listeners
    const checkbox = li.querySelector(".task-checkbox");
    checkbox.addEventListener("change", (e) => {
      toggleTaskCompletion(task.id, checkbox.checked);
    });

    const deleteBtn = li.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
      deleteTaskById(task.id);
    });

    taskList.appendChild(li);
  });

  updateStats();
}

// Simple function to avoid XSS (escape HTML special chars)
function escapeHtml(str) {
  return str
    .replace(/[&<>]/g, function (m) {
      if (m === "&") return "&amp;";
      if (m === "<") return "&lt;";
      if (m === ">") return "&gt;";
      return m;
    })
    .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function (c) {
      return c;
    });
}

// ---------- Core Task Operations ----------

// Add a new task
function addNewTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create task object with unique ID
  const newTask = {
    id: Date.now(), // timestamp as unique ID
    text: taskText,
    completed: false,
  };

  tasks.push(newTask);
  saveToLocalStorage();
  taskInput.value = ""; // clear input field
  renderTasks(); // re-render according to current filter
}

// Toggle task completion status
function toggleTaskCompletion(taskId, isCompleted) {
  const task = tasks.find((t) => t.id === taskId);
  if (task) {
    task.completed = isCompleted;
    saveToLocalStorage();
    renderTasks(); // refresh view
  }
}

// Delete a single task by its ID
function deleteTaskById(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveToLocalStorage();
  renderTasks();
}

// Clear all completed tasks
function clearCompletedTasks() {
  const hadCompleted = tasks.some((task) => task.completed === true);
  if (!hadCompleted) {
    alert("No completed tasks to clear!");
    return;
  }
  tasks = tasks.filter((task) => !task.completed);
  saveToLocalStorage();
  renderTasks();
}

// Set active filter and update UI button states
function setFilter(filterType) {
  currentFilter = filterType;
  // Update active class on filter buttons
  filterBtns.forEach((btn) => {
    if (btn.dataset.filter === filterType) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  renderTasks();
}

// ---------- Event Listeners & Initialization ----------

// Add task with button click
addTaskBtn.addEventListener("click", addNewTask);

// Add task by pressing Enter key
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addNewTask();
  }
});

// Clear completed tasks button
clearCompletedBtn.addEventListener("click", clearCompletedTasks);

// Set up filter button listeners
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filterValue = btn.dataset.filter;
    setFilter(filterValue);
  });
});

// Initialize the application
function init() {
  loadFromLocalStorage(); // get stored tasks or default set
  renderTasks(); // display tasks
  setFilter("all"); // default filter = all
}

// Start the app
init();
