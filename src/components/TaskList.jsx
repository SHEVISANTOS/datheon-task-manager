import TaskItem from './TaskItem.jsx'
import './TaskList.css'

function TaskList({
  tasks,
  today,
  emptyMessage,
  onDeleteTask,
  onEditTask,
  onToggleTask,
}) {
  // Simple message for now; feature 11 makes the empty states nicer
  if (tasks.length === 0) {
    return <p className="task-list-empty">{emptyMessage}</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          today={today}
          onDelete={onDeleteTask}
          onEdit={onEditTask}
          onToggle={onToggleTask}
        />
      ))}
    </ul>
  )
}

export default TaskList
