import { TaskManager } from "@/components/task-manager";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col gap-8 px-6 py-16">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Task Manager</h1>
        <p className="text-muted-foreground">
          Keep track of what you need to get done.
        </p>
      </header>

      <TaskManager />
    </main>
  );
}
