export class Task {
  constructor(title, done = false, id = null) {
    this.id = id || crypto.randomUUID();
    this.title = title.trim();
    this.done = !!done;
    if (!this.title) throw new Error("Task title cannot be empty");
  }

  toggle() {
    this.done = !this.done;
  }
}
