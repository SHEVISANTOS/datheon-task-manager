import { useState } from 'react'
import Header from './components/Header.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import FilterBar from './components/FilterBar.jsx'
import './App.css'

// The sentence shown when the list is empty, depending on why it is empty
function getEmptyMessage(totalTasks, statusFilter) {
  if (totalTasks === 0) {
    return 'No tasks yet.'
  }
  if (statusFilter === 'active') {
    return 'No active tasks: all done!'
  }
  if (statusFilter === 'completed') {
    return 'No completed tasks yet.'
  }
  return 'No tasks yet.'
}

function App() {
  // The one list of tasks. Feature 10 swaps this for useLocalStorage.
  const [tasks, setTasks] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')

  // Everything below is worked out from state on every render, never
  // stored separately, so it can never get out of sync with the tasks.
  const completedCount = tasks.filter((task) => task.completed).length
  const counts = {
    all: tasks.length,
    active: tasks.length - completedCount,
    completed: completedCount,
  }

  let visibleTasks = tasks
  if (statusFilter === 'active') {
    visibleTasks = tasks.filter((task) => !task.completed)
  } else if (statusFilter === 'completed') {
    visibleTasks = tasks.filter((task) => task.completed)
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
          <TaskForm onAddTask={addTask} />
        </section>

        <section className="panel list-panel" aria-labelledby="list-heading">
          <h2 id="list-heading">Your tasks</h2>
          <FilterBar
            statusFilter={statusFilter}
            counts={counts}
            onChange={setStatusFilter}
          />
          <TaskList
            tasks={visibleTasks}
            emptyMessage={getEmptyMessage(tasks.length, statusFilter)}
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
