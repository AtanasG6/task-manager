import type { Task } from "@/lib/types";

// The props this component accepts. For now, just the task to display.
interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  return (
    <li className="flex items-center gap-3 rounded-md border bg-card px-4 py-3">
      <span className="flex-1">{task.title}</span>
    </li>
  );
}
