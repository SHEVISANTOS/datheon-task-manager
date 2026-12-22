import './EmptyState.css'

// The picture for each kind of empty list
function EmptyIcon({ type }) {
  let shape = null

  if (type === 'start') {
    // Clipboard: nothing added yet
    shape = (
      <>
        <rect x="6" y="4" width="12" height="17" rx="2" />
        <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
        <line x1="9" y1="10" x2="15" y2="10" />
        <line x1="9" y1="14" x2="13" y2="14" />
      </>
    )
  } else if (type === 'done') {
    // Check mark in a circle: everything finished
    shape = (
      <>
        <circle cx="12" cy="12" r="9" />
        <polyline points="8 12.5 11 15.5 16 9.5" />
      </>
    )
  } else {
    // Magnifying glass: the filters hide everything
    shape = (
      <>
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16" y2="16" />
      </>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shape}
    </svg>
  )
}

// Shown instead of the task list when there is nothing to show.
// type is 'start', 'done' or 'filtered'.
function EmptyState({ type, title, hint, actionLabel, onAction }) {
  return (
    <div className="empty-state" role="status">
      <span className={`empty-icon empty-icon-${type}`}>
        <EmptyIcon type={type} />
      </span>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-hint">{hint}</p>
      <button type="button" className="empty-action" onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  )
}

export default EmptyState
