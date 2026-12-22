import { useState } from 'react'
import categories from '../data/categories.js'
import { validateTask, getTodayString } from '../utils/validateTask.js'
import './TaskForm.css'

// Worked out once when the page loads; only used to grey out past days
// in the date picker. The real check in validateTask() uses a fresh value.
const todayForPicker = getTodayString()

function TaskForm({ onAddTask, titleInputRef }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [dueDate, setDueDate] = useState('')
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    // Stop the browser from reloading the page
    event.preventDefault()

    const newErrors = validateTask(title, dueDate)
    setErrors(newErrors)

    // Any error message means we stop here
    if (Object.keys(newErrors).length > 0) {
      return
    }

    onAddTask({ title: title.trim(), category, dueDate })

    // Clear the form for the next task (category stays as it was)
    setTitle('')
    setDueDate('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="task-title">Title</label>
        <input
          ref={titleInputRef}
          id="task-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Finish the weather app"
          aria-invalid={errors.title ? 'true' : 'false'}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && (
          <p id="title-error" className="field-error">
            {errors.title}
          </p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="task-category">Category</label>
        <select
          id="task-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="task-due-date">Due date</label>
        <input
          id="task-due-date"
          type="date"
          value={dueDate}
          min={todayForPicker}
          onChange={(event) => setDueDate(event.target.value)}
          aria-invalid={errors.dueDate ? 'true' : 'false'}
          aria-describedby={errors.dueDate ? 'due-date-error' : undefined}
        />
        {errors.dueDate && (
          <p id="due-date-error" className="field-error">
            {errors.dueDate}
          </p>
        )}
      </div>

      <button type="submit" className="add-button">
        Add task
      </button>
    </form>
  )
}

export default TaskForm
