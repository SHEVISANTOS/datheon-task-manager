import { useState, useEffect, useRef } from 'react'
import Header from './components/Header.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import FilterBar from './components/FilterBar.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import ProgressBar from './components/ProgressBar.jsx'
import { getTodayString } from './utils/validateTask.js'
import useLocalStorage from './hooks/useLocalStorage.js'
import './App.css'

// What to show when the list is empty, depending on why it is empty.
// type picks the icon and the button: 'start', 'done' or 'filtered'.
function getEmptyState(totalTasks, tasksInCategoryCount, statusFilter, categoryFilter) {
  if (totalTasks === 0) {
    return {
      type: 'start',
      title: 'No tasks yet',
      hint: 'Add your first task with the form.',
      actionLabel: 'Add a task',
    }
  }

  // "Study " when a category is picked, nothing when it is "All"
  let categoryWord = ''
  if (categoryFilter !== 'All') {
    categoryWord = categoryFilter + ' '
  }

  if (tasksInCategoryCount === 0) {
    return {
      type: 'filtered',
      title: `No ${categoryWord}tasks`,
      hint: 'Try another category.',
      actionLabel: 'Clear filters',
    }
  }

  if (statusFilter === 'active') {
    return {
      type: 'done',
      title: 'All done!',
      hint: `No active ${categoryWord}tasks left. Nice work.`,
      actionLabel: 'Show all',
    }
  }

  return {
    type: 'filtered',
    title: `No completed ${categoryWord}tasks`,
    hint: 'Tick a task when you finish it.',
    actionLabel: 'Clear filters',
  }
}

function App() {
  // The one list of tasks, saved in the browser so it survives a refresh.
  // Everything else in App uses it exactly like useState.
  const [tasks, setTasks] = useLocalStorage('datheon-tasks', [])
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('All')

  // Today's date ("YYYY-MM-DD"), used to spot overdue tasks.
  // Passing the function (not calling it) runs it only on the first render.
  const [today, setToday] = useState(getTodayString)

  // Check the date once a minute, so tasks turn overdue at midnight even
  // if the app stays open. If the date has not changed, React sees the
  // same string and skips the re-render.
  useEffect(() => {
    const timerId = setInterval(() => {
      setToday(getTodayString())
    }, 60 * 1000)

    // Stop the timer if App is ever removed from the page
    return () => clearInterval(timerId)
  }, [])

  // A handle on the form's Title input, so the empty state's
  // "Add a task" button can put the cursor there
  const titleInputRef = useRef(null)

  function focusTitleInput() {
    titleInputRef.current.focus()
  }

  function clearFilters() {
    setStatusFilter('all')
    setCategoryFilter('All')
  }

  // Everything below is worked out from state on every render, never
  // stored separately, so it can never get out of sync with the tasks.

  // Step 1: keep only the chosen category
  let tasksInCategory = tasks
  if (categoryFilter !== 'All') {
    tasksInCategory = tasks.filter((task) => task.category === categoryFilter)
  }

  // The status counts follow the category, so they match the cards shown
  const completedCount = tasksInCategory.filter((task) => task.completed).length
  const counts = {
    all: tasksInCategory.length,
    active: tasksInCategory.length - completedCount,
    completed: completedCount,
  }

  // Step 2: apply the status filter to what is left
  let visibleTasks = tasksInCategory
  if (statusFilter === 'active') {
    visibleTasks = tasksInCategory.filter((task) => !task.completed)
  } else if (statusFilter === 'completed') {
    visibleTasks = tasksInCategory.filter((task) => task.completed)
  }

  const emptyState = getEmptyState(
    tasks.length,
    tasksInCategory.length,
    statusFilter,
    categoryFilter
  )

  // "Add a task" goes to the form; every other button clears the filters
  let emptyStateAction = clearFilters
  if (emptyState.type === 'start') {
    emptyStateAction = focusTitleInput
  }

  // TaskForm sends { title, category, dueDate }; App adds the rest
  function addTask(formValues) {
    const newTask = {
      id: crypto.randomUUID(),
      title: formValues.title,
      category: formValues.category,
      dueDate: formValues.dueDate,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    // Newest task first. A new array, so React notices the change.
    setTasks([newTask, ...tasks])
  }

  // Keep every task except the one with this id
  function deleteTask(id) {
    const remainingTasks = tasks.filter((task) => task.id !== id)
    setTasks(remainingTasks)
  }

  // Replace only the task with this id; every other task stays the same.
  // { ...task, ...changes } keeps id, completed and createdAt, and
  // overwrites title, category and dueDate with the new values.
  function updateTask(id, changes) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, ...changes }
      }
      return task
    })
    setTasks(updatedTasks)
  }

  // Flip one task between done and not done
  function toggleTask(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }
      return task
    })
    setTasks(updatedTasks)
  }

  return (
    <>
      <Header />

      <main className="app-layout">
        <section className="panel form-panel" aria-labelledby="form-heading">
          <h2 id="form-heading">Add a task</h2>
          <TaskForm onAddTask={addTask} titleInputRef={titleInputRef} />
        </section>

        <section className="panel list-panel" aria-labelledby="list-heading">
          <h2 id="list-heading">Your tasks</h2>
          <ProgressBar
            done={counts.completed}
            total={counts.all}
            categoryFilter={categoryFilter}
          />
          <FilterBar
            statusFilter={statusFilter}
            counts={counts}
            onChange={setStatusFilter}
          />
          <CategoryFilter
            categoryFilter={categoryFilter}
            onChange={setCategoryFilter}
          />
          <TaskList
            tasks={visibleTasks}
            today={today}
            emptyState={emptyState}
            onEmptyAction={emptyStateAction}
            onDeleteTask={deleteTask}
            onEditTask={updateTask}
            onToggleTask={toggleTask}
          />
        </section>
      </main>
    </>
  )
}

export default App
