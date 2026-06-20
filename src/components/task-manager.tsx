"use client";

import { useEffect, useState } from "react";
import type { Task, TaskFilter } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TaskItem } from "@/components/task-item";

export function TaskManager() {
  // The list of tasks. Starts empty.
  const [tasks, setTasks] = useState<Task[]>([]);
  // The text currently typed in the input field.
  const [title, setTitle] = useState("");
  // Whether we've already loaded saved tasks from localStorage.
  const [loaded, setLoaded] = useState(false);
  // Which tasks the user currently wants to see.
  const [filter, setFilter] = useState<TaskFilter>("all");

  // Load saved tasks once, when the component first mounts (browser only).
  // We intentionally read localStorage in an effect (not during render) so the
  // server and the first client render match (no hydration mismatch). The extra
  // render this causes is expected here, so we silence the lint rule on purpose.
  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is browser-only; loading after mount is the correct pattern
      setTasks(JSON.parse(stored) as Task[]);
    }
    setLoaded(true);
  }, []);

  // Save tasks whenever they change — but only after the initial load,
  // so we don't overwrite saved data with the empty starting list.
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, loaded]);

  function handleAddTask(event: React.FormEvent<HTMLFormElement>) {
    // Stop the browser from reloading the page on submit.
    event.preventDefault();

    const trimmed = title.trim();
    // Ignore empty input.
    if (trimmed === "") return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: trimmed,
      completed: false,
      createdAt: Date.now(),
    };

    // Add the new task to the front of the list (newest first).
    setTasks((prev) => [newTask, ...prev]);
    // Clear the input for the next task.
    setTitle("");
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  // Derived (computed) values — recalculated on every render from `tasks`.
  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; // "all"
  });
  const activeCount = tasks.filter((task) => !task.completed).length;

  // The available filters, as data we can map over (no repetition).
  const filters: { value: TaskFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "completed", label: "Completed" },
  ];

  return (
    <div className="space-y-6">
      <form onSubmit={handleAddTask} className="flex gap-2">
        <Input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What needs to be done?"
        />
        <Button type="submit">Add</Button>
      </form>

      {tasks.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground">
          No tasks yet. Add your first one above.
        </p>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-2">
              {filters.map((option) => (
                <Button
                  key={option.value}
                  variant={filter === option.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(option.value)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {activeCount} left
            </span>
          </div>

          {visibleTasks.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              No {filter} tasks.
            </p>
          ) : (
            <ul className="space-y-2">
              {visibleTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
