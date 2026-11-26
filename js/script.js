// ===== Elements pakadna =====
const subjectForm = document.getElementById("subjectForm");
const subjectInput = document.getElementById("subjectInput");
const subjectList = document.getElementById("subjectList");

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskSubject = document.getElementById("taskSubject");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");

// ===== Saved data load karna (refresh ke baad bhi rahe) =====
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveData() {
  localStorage.setItem("subjects", JSON.stringify(subjects));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Delete button banane ka function
function createDeleteButton(onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-sm btn-danger";
  button.innerHTML = '<i class="bi bi-trash"></i>';
  button.addEventListener("click", onClick);
  return button;
}

// ===== Subjects screen par dikhana =====
function showSubjects() {
  subjectList.innerHTML = "";
  taskSubject.innerHTML = '<option value="">Select subject</option>';

  subjects.forEach(function (subject, index) {
    const item = document.createElement("div");
    item.className = "subject-item text-white";

    const name = document.createElement("span");
    name.textContent = subject;

    const deleteButton = createDeleteButton(function () {
      subjects.splice(index, 1);
      saveData();
      showSubjects();
    });

    item.append(name, deleteButton);
    subjectList.appendChild(item);

    // Dropdown mein bhi subject add karna
    const option = document.createElement("option");
    option.value = subject;
    option.textContent = subject;
    taskSubject.appendChild(option);
  });
}

// ===== Tasks screen par dikhana =====
function showTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const item = document.createElement("div");
    item.className = "task-item";

    const left = document.createElement("div");
    left.className = "d-flex align-items-center gap-2";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", function () {
      task.completed = checkbox.checked;
      saveData();
      showTasks();
    });

    