import { escapeHTML } from "./utils.js";

export const view = {
  render(tasks, filter, searchTerm) {
    const list = document.getElementById("task-list");
    const count = document.getElementById("count");
    list.innerHTML = "";

    let filtered = tasks.filter(t => {
      if (filter === "active") return !t.done;
      if (filter === "done") return t.done;
      return true;
    });

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(t => t.title.toLowerCase().includes(term));
    }

    filtered.forEach(task => {
      const li = document.createElement("li");
      li.dataset.id = task.id;
      li.className = task.done ? "done" : "";
      li.innerHTML = `
        <span>${escapeHTML(task.title)}</span>
        <div>
          <button class="toggle">${task.done ? "Undo" : "Done"}</button>
          <button class="delete">Delete</button>
        </div>
      `;
      list.appendChild(li);
    });

    const matchesText = searchTerm
      ? `${filtered.length} match${filtered.length !== 1 ? "es" : ""}`
      : `${filtered.length} task${filtered.length !== 1 ? "s" : ""} shown`;

    count.textContent = matchesText;
  }
};
