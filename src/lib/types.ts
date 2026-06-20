// Which tasks the user wants to see.
export type TaskFilter = "all" | "active" | "completed";

// A single task in our task manager.
export interface Task {
  // Unique identifier, so we can tell tasks apart (e.g. when deleting).
  id: string;
  // The text the user typed, e.g. "Buy groceries".
  title: string;
  // Whether the task is done or not.
  completed: boolean;
  // When the task was created, stored as a timestamp (milliseconds).
  createdAt: number;
}
