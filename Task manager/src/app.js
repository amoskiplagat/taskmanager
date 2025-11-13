import { Task } from "./Task.js";
import { store } from "./store.js";
import { view } from "./view.js";

let tasks = store.load();
let filter = "all";
let searchTerm = "";
let theme = store.loadTheme();

const input = document.getElementById("new-task");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("task-list");
const filterSelect = document.getElementById("filter");
const searchInput = document.getElementById("search");
const darkToggle = document.getElementById("dark-toggle");

if (theme === "dark") {
  document.body.classList.add("dark");
  darkToggle.textContent = "☀️ Light Mode";
}

function render() {
  view.render(tasks, filter, searchTerm);
  store.save(tasks);
}

addBtn.addEventListener("click", () => {
  const title = input.value.trim();
  if (!title) return;
  try {
    const task = new Task(title);
    tasks.push(task);
    input.value = "";
    render();
  } catch (e) {
    alert(e.message);
  }
});

list.addEventListener("click", e => {
  const id = e.target.closest("li")?.dataset.id;
  if (!id) return;

  if (e.target.classList.contains("toggle")) {
    const task = tasks.find(t => t.id === id);
    if (task) task.toggle();
  } else if (e.target.classList.contains("delete")) {
    tasks = tasks.filter(t => t.id !== id);
  }
  render();
});

filterSelect.addEventListener("change", e => {
  filter = e.target.value;
  render();
});

searchInput.addEventListener("input", e => {
  searchTerm = e.target.value;
  render();
});

darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  darkToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  store.saveTheme(isDark ? "dark" : "light");
});

render();
