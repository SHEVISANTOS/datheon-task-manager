import { useState, useEffect, useRef } from 'react'
import categories from '../data/categories.js'
import { validateTask, getTodayString } from '../utils/validateTask.js'
import './TaskEditForm.css'

// Worked out once when the page loads; only used for the date picker
const todayForPicker = getTodayString()

// Small form shown inside a task card while editing it.
// It keeps its own copies of the values, so nothing changes until Save.
function TaskEditForm({ task, onSave, onCancel }) {
  const [title, setTitle] = useState(task.title)
  const [category, setCategory] = useState(task.category)
  const [dueDate, setDueDate] = useState(task.dueDate)
  const [errors, setErrors] = useState({})

  const titleInputRef = useRef(null)

  // When the form opens, put the cursor in the title field
  useEffect(() => {
    titleInputRef.current.focus()
  }, [])

  function handleSubmit(event) {
    event.preventDefault()

    // Passing task.dueDate lets an overdue task keep its old date
    const newErrors = validateTask(title, dueDate, task.dueDate)
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    onSave({ title: title.trim(), category, dueDate })
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      onCancel()
    }
  }

  // An overdue task's own date must stay pickable
  let earliestDate = todayForPicker
  if (task.dueDate < todayForPicker) {
    earliestDate = task.dueDate
  }

  // Each card has its own form, so the ids include the task id to stay unique
  const titleId = `edit-title-${task.id}`
  const categoryId = `edit-category-${task.id}`
  const dueDateId = `edit-due-date-${task.id}`

  return (
    <form
      className="task-edit-form"
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      noValidate
      aria-label={`Edit task: ${task.title}`}
    >
      <div className="form-field">
        <label htmlFor={titleId}>Title</label>
        <input
          ref={titleInputRef}
          id={titleId}
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-invalid={errors.title ? 'true' : 'false'}
          aria-describedby={errors.title ? `${titleId}-error` : undefined}
        />
        {errors.title && (
          <p id={`${titleId}-error`} className="field-error">
            {errors.title}
          </p>
        )}
      </div>

      <div className="edit-row">
        <div className="form-field">
          <label htmlFor={categoryId}>Category</label>
          <select
            id={categoryId}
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
          <label htmlFor={dueDateId}>Due date</label>
          <input
            id={dueDateId}
            type="date"
            value={dueDate}
            min={earliestDate}
            onChange={(event) => setDueDate(event.target.value)}
            aria-invalid={errors.dueDate ? 'true' : 'false'}
            aria-describedby={errors.dueDate ? `${dueDateId}-error` : undefined}
          />
          {errors.dueDate && (
            <p id={`${dueDateId}-error`} className="field-error">
              {errors.dueDate}
            </p>
          )}
        </div>
      </div>

      <div className="edit-buttons">
        <button type="submit" className="edit-save">
          Save
        </button>
        <button type="button" className="edit-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default TaskEditForm
