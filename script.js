// DOM elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAll");
const prioritySelect = document.getElementById("priority");

// Add task function
function addTask() {
  const text = taskInput.value.trim();
  const priority = prioritySelect.value;

  if (text === "") return;

  // Create task element
  const li = document.createElement("li");
  li.className = `task-item ${priority}`;
  li.innerHTML = `
    <span>${text}</span>
    <button>❌</button>
  `;

  // Toggle complete
  li.querySelector("span").addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Delete button
  li.querySelector("button").addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
  });

  // Append task
  taskList.appendChild(li);

  // Reset input
  taskInput.value = "";
  prioritySelect.value = "low";
}

// Clear all tasks
clearAllBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
});

// Add button click
addBtn.addEventListener("click", addTask);

// Enter key add
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});