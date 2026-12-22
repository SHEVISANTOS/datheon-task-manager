import { useState } from 'react'
import categories from '../data/categories.js'
import './TaskForm.css'

const MAX_TITLE_LENGTH = 100

// Today as "YYYY-MM-DD" in the user's own time zone, the same format a
// date input uses. (toISOString() would use UTC and can be a day off.)
function getTodayString() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// Worked out once when the page loads; only used to grey out past days
// in the date picker. The real check in validate() uses a fresh value.
const todayForPicker = getTodayString()

// Returns an object with a message for each field that has a problem.
// An empty object means everything is fine.
function validate(title, dueDate) {
  const errors = {}
  const cleanTitle = title.trim()

  if (cleanTitle === '') {
    errors.title = 'Please enter a task title.'
  } else if (cleanTitle.length > MAX_TITLE_LENGTH) {
    errors.title = `Keep the title under ${MAX_TITLE_LENGTH} characters.`
  }

  if (dueDate === '') {
    errors.dueDate = 'Please pick a due date.'
  } else if (dueDate < getTodayString()) {
    // "YYYY-MM-DD" strings compare correctly as plain text
    errors.dueDate = 'The due date cannot be in the past.'
  }

  return errors
}

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [dueDate, setDueDate] = useState('')
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    // Stop the browser from reloading the page
    event.preventDefault()

    const newErrors = validate(title, dueDate)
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
