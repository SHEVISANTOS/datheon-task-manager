# PLAN — Task 2: Task Manager

Required: create, read, update, delete tasks; categories (Work, Personal, Study);
due dates; mark complete; filter All / Active / Completed; tasks survive page
reloads via localStorage.

## Features

1. [x] App layout: header, add-task form area, task list area
2. [x] Add task (title, category, due date) with validation
3. [x] Display tasks as cards with category badge and due date
4. [x] Delete task (with a confirm step)
5. [x] Edit task inline
6. [x] Toggle complete (strike-through style)
7. [x] Filter bar: All / Active / Completed, with counts
8. [x] Category filter
9. [x] Overdue highlight (due date before today)
10. [x] Save and load from localStorage (useLocalStorage hook)
11. [x] Empty states ("No tasks yet")
12. [x] Extra: progress bar ("5 of 8 done")

## Structure

```
src/
├── components/  TaskForm.jsx  TaskItem.jsx  TaskList.jsx  FilterBar.jsx
├── hooks/       useLocalStorage.js
├── App.jsx
└── index.css
```

## Test before each commit

- Add 5 tasks, refresh the page (they must stay)
- Edit one, complete two, filter each way, delete one
- Try an empty title, and a phone width of 360px

## Deploy

- [x] Push to GitHub (datheon-task-manager)
- [x] Vercel: build `npm run build`, output `dist` — https://mbogo-task-manager.vercel.app/
- [x] Live link in README and repo About section
