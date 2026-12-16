// TaskFlow - prosta lista zadań zapisywana w localStorage przeglądarki.

const STORAGE_KEY = "taskflow.tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("task-counter");
const clearDoneButton = document.getElementById("clear-done");
const filterButtons = document.querySelectorAll(".filter");

const FILTERS = {
  all: () => true,
  active: (task) => !task.done,
  done: (task) => task.done,
};

const EMPTY_MESSAGES = {
  all: "Brak zadań. Dodaj pierwsze!",
  active: "Brak aktywnych zadań.",
  done: "Brak zrobionych zadań.",
};

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.warn("Nie udało się odczytać zadań:", error);
  }
  // Przykładowe dane na start
  return [
    { id: 1, title: "Przygotować agendę spotkania", done: false },
    { id: 2, title: "Odpisać na maila od klienta", done: true },
    { id: 3, title: "Zrobić przegląd tygodnia", done: false },
  ];
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn("Nie udało się zapisać zadań:", error);
  }
}

function addTask(title) {
  tasks.push({ id: Date.now(), title, done: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
}

function clearDone() {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
}

function setFilter(filter) {
  if (!FILTERS[filter]) return;
  currentFilter = filter;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  render();
}

// Polska odmiana słowa "zadanie": 1 zadanie, 2-4 zadania (ale 12-14 zadań), reszta zadań.
function pluralizeTasks(count) {
  if (count === 1) {
    return "zadanie";
  }
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
    return "zadania";
  }
  return "zadań";
}

function updateCounter() {
  const remaining = tasks.filter((task) => !task.done).length;
  counter.textContent = `Pozostało: ${remaining} ${pluralizeTasks(remaining)}`;
}

function render() {
  list.innerHTML = "";

  const visibleTasks = tasks.filter(FILTERS[currentFilter]);

  if (visibleTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = EMPTY_MESSAGES[currentFilter];
    list.appendChild(empty);
  }

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = task.done ? "task task--done" : "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Oznacz jako zrobione: ${task.title}`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const title = document.createElement("span");
    title.className = "task__title";
    title.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.className = "task__delete";
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", `Usuń zadanie: ${task.title}`);
    deleteButton.textContent = "×";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    item.append(checkbox, title, deleteButton);
    list.appendChild(item);
  });

  updateCounter();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  addTask(title);
  input.value = "";
  input.focus();
});

clearDoneButton.addEventListener("click", clearDone);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

render();
