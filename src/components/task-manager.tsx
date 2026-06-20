"use client";

import { useEffect, useState } from "react";
import type { Task } from "@/lib/types";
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

  // Load saved tasks once, when the component first mounts (browser only).
  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) {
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
        <ul className="space-y-2">
          {tasks.map((task) => (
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
  );
}
