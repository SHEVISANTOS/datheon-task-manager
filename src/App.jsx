import { useState } from 'react'
import Header from './components/Header.jsx'
import TaskForm from './components/TaskForm.jsx'
import './App.css'

function App() {
  // The one list of tasks. Feature 10 swaps this for useLocalStorage.
  const [tasks, setTasks] = useState([])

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

  return (
    <>
      <Header />

      <main className="app-layout">
        <section className="panel form-panel" aria-labelledby="form-heading">
          <h2 id="form-heading">Add a task</h2>
          <TaskForm onAddTask={addTask} />
        </section>

        {/* Feature 3 puts the task cards here */}
        <section className="panel list-panel" aria-labelledby="list-heading">
          <h2 id="list-heading">Your tasks</h2>
          <p className="placeholder-text" aria-live="polite">
            {tasks.length === 1 ? '1 task added.' : `${tasks.length} tasks added.`}
          </p>
        </section>
      </main>
    </>
  )
}

export default App
