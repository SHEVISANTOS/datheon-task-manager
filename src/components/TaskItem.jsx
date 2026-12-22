import formatDate from '../utils/formatDate.js'
import './TaskItem.css'

// One task card. Feature 4–6 add the delete, edit and complete buttons.
function TaskItem({ task }) {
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
    </li>
  )
}

export default TaskItem
