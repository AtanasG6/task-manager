# Task Manager

A simple, clean task manager built while learning modern full-stack web development.
Add tasks, mark them complete, delete them, and filter by status — with everything
saved in your browser so your list survives a page refresh.

## Screenshots

All tasks, with a live count of remaining items:

![Task Manager — all tasks](docs/screenshot-all.png)

Filtered to completed tasks only:

![Task Manager — completed filter](docs/screenshot-completed.png)

## Features

- Add tasks (with empty-input validation)
- Mark tasks as complete (with strikethrough styling)
- Delete tasks
- Filter by All / Active / Completed, with a live count of remaining tasks
- Automatic persistence via localStorage (tasks survive a refresh)
- Accessible (label-linked checkboxes, ARIA labels)

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) components

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command         | Description                                   |
| --------------- | --------------------------------------------- |
| `npm run dev`   | Start the development server (with Turbopack) |
| `npm run build` | Create an optimized production build          |
| `npm run start` | Run the production build                       |
| `npm run lint`  | Run ESLint                                     |

## Project Structure

```
src/
├─ app/
│  ├─ layout.tsx         # Root layout (Server Component)
│  └─ page.tsx           # Home page (Server Component)
├─ components/
│  ├─ task-manager.tsx   # Owns all state and logic (Client Component)
│  ├─ task-item.tsx      # Presents a single task (receives props)
│  └─ ui/                # shadcn/ui components
└─ lib/
   ├─ types.ts           # Data model (Task, TaskFilter)
   └─ utils.ts           # cn() class-merging helper
```

The architecture follows a common React pattern: one smart component
(`TaskManager`) holds the state and logic, while presentational components
(`TaskItem`) simply render the data passed to them via props.

## License

This project is for learning purposes.
