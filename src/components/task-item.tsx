import { Trash2 } from "lucide-react";
import type { Task } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

// The props this component accepts.
interface TaskItemProps {
  task: Task;
  // Called when the user toggles the checkbox.
  onToggle: (id: string) => void;
  // Called when the user clicks the delete button.
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li className="flex items-center gap-3 rounded-md border bg-card px-4 py-3">
      <Checkbox
        id={`task-${task.id}`}
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
      />
      <label
        htmlFor={`task-${task.id}`}
        className={cn(
          "flex-1 cursor-pointer text-sm",
          task.completed && "text-muted-foreground line-through",
        )}
      >
        {task.title}
      </label>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Delete task"
        onClick={() => onDelete(task.id)}
      >
        <Trash2 />
      </Button>
    </li>
  );
}
