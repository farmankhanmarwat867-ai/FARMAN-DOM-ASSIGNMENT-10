// Select Elements
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const clearAllBtn = document.getElementById("clearAllBtn");

// Task 5: Initialize tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("myTodoTasks")) || [];

// Render initial tasks
renderTasks();

// Task 1: Add New Task
addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  if (text === "") return alert("Task cannot be empty!");

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  tasks.push(newTask);
  saveAndRender();
  todoInput.value = "";
});

// Task 3, 4 & 2: Handle Actions (Event Delegation)
todoList.addEventListener("click", (e) => {
  const id = e.target.closest("li")?.dataset.id;
  if (!id) return;

  // Delete Task
  if (e.target.classList.contains("delete-btn")) {
    tasks = tasks.filter((t) => t.id != id);
  }
  // Edit Task
  else if (e.target.classList.contains("edit-btn")) {
    const newText = prompt(
      "Update your task:",
      e.target.parentElement.previousElementSibling.innerText,
    );
    if (newText) {
      tasks = tasks.map((t) => (t.id == id ? { ...t, text: newText } : t));
    }
  }
  // Toggle Completed
  else {
    tasks = tasks.map((t) =>
      t.id == id ? { ...t, completed: !t.completed } : t,
    );
  }

  saveAndRender();
});

// Task 6: Clear All
clearAllBtn.addEventListener("click", () => {
  if (confirm("Clear all tasks?")) {
    tasks = [];
    saveAndRender();
  }
});

// Helper: Save to LocalStorage and update UI
function saveAndRender() {
  localStorage.setItem("myTodoTasks", JSON.stringify(tasks));
  renderTasks();
}

// Helper: Create the HTML for the list
function renderTasks() {
  todoList.innerHTML = tasks
    .map(
      (task) => `
        <li data-id="${task.id}" class="${task.completed ? "completed" : ""}">
            <span class="task-text">${task.text}</span>
            <div class="btn-group">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        </li>
    `,
    )
    .join("");
}
