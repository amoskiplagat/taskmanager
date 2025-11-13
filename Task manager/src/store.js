const STORAGE_KEY = "task_manager_tasks";
const THEME_KEY = "task_manager_theme";

export const store = {
  load() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  save(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  },

  loadTheme() {
    return localStorage.getItem(THEME_KEY) || "light";
  },

  saveTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }
};
