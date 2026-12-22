import TaskItem from './TaskItem.jsx'
import EmptyState from './EmptyState.jsx'
import './TaskList.css'

function TaskList({
  tasks,
  today,
  emptyState,
  onEmptyAction,
  onDeleteTask,
  onEditTask,
  onToggleTask,
}) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        type={emptyState.type}
        title={emptyState.title}
        hint={emptyState.hint}
        actionLabel={emptyState.actionLabel}
        onAction={onEmptyAction}
      />
    )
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
