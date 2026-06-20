"use client";

import { useState } from "react";
import type { Task } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function TaskManager() {
  // The list of tasks. Starts empty.
  const [tasks, setTasks] = useState<Task[]>([]);
  // The text currently typed in the input field.
  const [title, setTitle] = useState("");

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

      <ul className="space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="rounded-md border px-4 py-2">
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
