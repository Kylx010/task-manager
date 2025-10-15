// ====== SELECTORS ======
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const filterCategory = document.getElementById("filterCategory");
const themeToggle = document.getElementById("themeToggle");

// Modal selectors
const editModal = new bootstrap.Modal(document.getElementById("editModal"));
const editForm = document.getElementById("editForm");
const editId = document.getElementById("editId");
const editTitle = document.getElementById("editTitle");
const editCategory = document.getElementById("editCategory");
const editDueDate = document.getElementById("editDueDate");

// ====== STATE ======
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ====== FUNCTIONS ======
const saveTasks = () => localStorage.setItem("tasks", JSON.stringify(tasks));

const renderTasks = (filter = "all") => {
  taskList.innerHTML = "";
  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const col = document.createElement("div");
    col.className = "col-md-4";

    const card = document.createElement("div");
    card.className = `card p-3 shadow-sm ${task.completed ? "completed" : ""}`;
    card.innerHTML = `
      <h5>${task.title}</h5>
      <p class="mb-1"><strong>Category:</strong> ${task.category}</p>
      <p class="mb-2"><strong>Due:</strong> ${task.dueDate}</p>
      <div class="d-flex justify-content-between">
        <button class="btn btn-sm btn-success complete-btn">${task.completed ? "Undo" : "Complete"}</button>
        <button class="btn btn-sm btn-info edit-btn">Edit</button>
        <button class="btn btn-sm btn-danger delete-btn">Delete</button>
      </div>
    `;

    // Button listeners
    card.querySelector(".complete-btn").addEventListener("click", () => toggleComplete(task.id));
    card.querySelector(".edit-btn").addEventListener("click", () => openEditModal(task));
    card.querySelector(".delete-btn").addEventListener("click", () => deleteTask(task.id, col));

    col.appendChild(card);
    taskList.appendChild(col);
  });
};

const toggleComplete = id => {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveTasks();
  renderTasks(filterCategory.value);
};

const deleteTask = (id, element) => {
  element.classList.add("fade-out");
  setTimeout(() => {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks(filterCategory.value);
  }, 300);
};

const openEditModal = task => {
  editId.value = task.id;
  editTitle.value = task.title;
  editCategory.value = task.category;
  editDueDate.value = task.dueDate;
  editModal.show();
};

// ====== EVENT LISTENERS ======
taskForm.addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value.trim();
  const category = document.getElementById("taskCategory").value.trim();
  const dueDate = document.getElementById("taskDueDate").value;

  if (title && category && dueDate) {
    const newTask = {
      id: Date.now(),
      title,
      category,
      dueDate,
      completed: false,
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks(filterCategory.value);
    taskForm.reset();
  }
});

filterCategory.addEventListener("change", e => renderTasks(e.target.value));

editForm.addEventListener("submit", e => {
  e.preventDefault();
  const id = parseInt(editId.value);
  tasks = tasks.map(t =>
    t.id === id
      ? { ...t, title: editTitle.value, category: editCategory.value, dueDate: editDueDate.value }
      : t
  );
  saveTasks();
  renderTasks(filterCategory.value);
  editModal.hide();
});

// Dark/Light Mode Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// ====== INIT ======
renderTasks();
