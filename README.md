# Task Manager — Datheon Internship (Task 2)

A task manager to plan work, study and personal tasks with due dates. Tasks are saved in the browser, so they are still there after a refresh. Built with React + Vite as Task 2 of the Datheon Full Stack Web Development internship.

🔗 **Live demo:** https://mbogo-task-manager.vercel.app/

## Screenshots

| Desktop (dark) | Desktop (light) |
|---|---|
| ![Desktop dark mode](docs/screenshots/desktop-dark.png) | ![Desktop light mode](docs/screenshots/desktop-light.png) |

| Mobile (dark) | Mobile (light) | Empty state |
|---|---|---|
| <img src="docs/screenshots/mobile-dark.png" alt="Mobile dark mode" width="240"> | <img src="docs/screenshots/mobile-light.png" alt="Mobile light mode" width="240"> | <img src="docs/screenshots/empty-state.png" alt="Empty state" width="320"> |

## Features

- **Add tasks** with a title, category (Work, Personal, Study) and due date, with validation: no empty titles, max 100 characters, no past dates
- **Task cards** with a coloured category badge and a readable due date ("Wed, 23 Dec 2026")
- **Edit inline** — the card turns into a small form; Escape or Cancel leaves the task unchanged
- **Delete with a confirm step** inside the card (focus starts on Cancel, so Enter can't delete by accident)
- **Mark complete** with a round checkbox — finished tasks are struck through and faded
- **Filter by status** (All / Active / Completed) with a count on each button
- **Filter by category** — works together with the status filter, e.g. only active Study tasks
- **Overdue highlight** — red edge and "Overdue" label for unfinished tasks past their due date
- **Saved in localStorage** through a `useLocalStorage` custom hook
- **Empty states** with a helpful message and a button ("Add a task", "Clear filters", "Show all")
- **Progress bar** ("2 of 6 done · 33%") that follows the category filter — my extra feature
- **Dark / light mode**, keyboard-friendly, and mobile-first (checked at 360px, 768px and 1280px)

## Tech stack

React 19, Vite, plain CSS (CSS variables, Flexbox, Grid), localStorage, Oxlint

No extra npm packages — the icons are small inline SVGs.

## Getting started

```bash
git clone https://github.com/SHEVISANTOS/datheon-task-manager.git
cd datheon-task-manager
npm install
npm run dev
```

Other commands:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint      # check the code with Oxlint
```

## Project structure

```
src/
├── components/   one component per file, each with its own CSS file
│                 (TaskForm, TaskList, TaskItem, TaskEditForm, FilterBar,
│                  CategoryFilter, ProgressBar, EmptyState, Header, ThemeToggle)
├── hooks/        useLocalStorage.js — the only place that saves tasks
├── utils/        formatDate.js and validateTask.js (shared by both forms)
├── data/         categories.js — Work, Personal, Study
├── App.jsx       holds the tasks and filters, and passes them down
└── index.css     colour variables (dark + light) and shared form styles
docs/screenshots/ images used in this README
```

## How it works

All tasks live in one array in `App.jsx`, each shaped like `{ id, title, category, dueDate, completed, createdAt }`. App is the only place that changes it: `addTask`, `updateTask`, `toggleTask` and `deleteTask` each build a **new** array (with `map`, `filter` or the spread operator) and pass it to the setter, so React re-renders. The components below App only receive data and call these functions through props.

The list is stored with a custom hook, `useLocalStorage('datheon-tasks', [])`, which works like `useState` but also saves. It reads localStorage once on the first render and writes after every change with `JSON.stringify`. If the saved data is broken it falls back to an empty list instead of crashing.

Filtering is **derived, not stored**. Only the two filter choices are state. On every render App keeps the tasks in the chosen category, works out the counts and the progress from those, then applies the status filter. Because nothing is copied into extra state, the counts, the progress bar and the cards can never disagree.

## Challenges and what I learned

**Due dates can show the wrong day in some time zones.** `new Date("2027-01-10")` is read as midnight UTC, so in a time zone behind UTC (like the Americas) it becomes the evening of 9 January. I fixed it by splitting the string and building the date with `new Date(year, month - 1, day)`, which uses the local time zone. I tested it with the browser set to Los Angeles time. The same idea is behind `getTodayString()`: `toISOString()` gives the UTC date, so I build today's date from its local parts instead.

**"Overdue" needed two fixes.** First, a task due *today* is not overdue yet, so the check is `dueDate < today`, not `<=`. Second, if "today" were only worked out once, a task would never turn overdue while the app stayed open overnight. So `today` is state in App, and a `setInterval` in a `useEffect` checks the date every minute (with a cleanup function that clears the timer). When the date has not changed React gets the same string and skips the re-render. I tested it by moving the browser clock past midnight.

**Editing an overdue task needed its own rule.** The edit form uses the same validation as the add form, which rejects past dates — so without a special case, you could not save an overdue task even to fix a typo in its title. I moved the rules into `utils/validateTask.js` and added an `originalDueDate` parameter: an overdue task can keep its old date, but it cannot be moved to a different past day.

## Author

**Mbogo Kategile Zabron**

- Portfolio: [mbogo-datheon-portfolio-two.vercel.app](https://mbogo-datheon-portfolio-two.vercel.app/)
- GitHub: [SHEVISANTOS](https://github.com/SHEVISANTOS)
- LinkedIn: [shevi-santos](https://www.linkedin.com/in/shevi-santos-785895293/)
