import { useState, useEffect, useRef } from 'react'
import formatDate from '../utils/formatDate.js'
import './TaskItem.css'

// One task card. Features 5 and 6 add the edit and complete buttons.
function TaskItem({ task, onDelete }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  // Refs give us the real button elements, so we can move keyboard focus
  const deleteButtonRef = useRef(null)
  const cancelButtonRef = useRef(null)
  const wasConfirmingRef = useRef(false)

  // Move focus to the right button whenever the confirm row opens or closes
  useEffect(() => {
    if (isConfirmingDelete) {
      // Cancel is the safe choice, so it gets focus first
      cancelButtonRef.current.focus()
    } else if (wasConfirmingRef.current) {
      // The row just closed: put focus back on the trash button
      deleteButtonRef.current.focus()
    }
    wasConfirmingRef.current = isConfirmingDelete
  }, [isConfirmingDelete])

  function handleConfirmKeyDown(event) {
    if (event.key === 'Escape') {
      setIsConfirmingDelete(false)
    }
  }

  // "Work" -> "badge-work", which picks the colour in TaskItem.css
  const badgeClassName = `category-badge badge-${task.category.toLowerCase()}`

  return (
    <li className="task-item">
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>

        <div className="task-meta">
          <span className={badgeClassName}>{task.category}</span>
          <span className="task-due">
            Due <time dateTime={task.dueDate}>{formatDate(task.dueDate)}</time>
          </span>
        </div>
      </div>

      {!isConfirmingDelete && (
        <div className="task-actions">
          <button
            ref={deleteButtonRef}
            type="button"
            className="icon-button delete-button"
            aria-label={`Delete task: ${task.title}`}
            title="Delete task"
            onClick={() => setIsConfirmingDelete(true)}
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        </div>
      )}

      {isConfirmingDelete && (
        <div
          className="delete-confirm"
          role="group"
          aria-label="Confirm delete"
          onKeyDown={handleConfirmKeyDown}
        >
          <span className="delete-question">Delete this task?</span>
          <div className="delete-confirm-buttons">
            <button
              type="button"
              className="confirm-button confirm-delete"
              onClick={() => onDelete(task.id)}
            >
              Delete
            </button>
            <button
              ref={cancelButtonRef}
              type="button"
              className="confirm-button confirm-cancel"
              onClick={() => setIsConfirmingDelete(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </li>
  )
}

export default TaskItem
