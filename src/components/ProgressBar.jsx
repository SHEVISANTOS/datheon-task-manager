import './ProgressBar.css'

// "5 of 8 done" with a bar that fills up as tasks are completed.
// done and total come from the counts App already works out, so the bar
// follows the category filter just like the filter buttons do.
function ProgressBar({ done, total, categoryFilter }) {
  // Nothing to measure yet; the empty state explains what to do
  if (total === 0) {
    return null
  }

  const percent = Math.round((done / total) * 100)

  // "Study: " when a category is picked, nothing when it is "All"
  let prefix = ''
  if (categoryFilter !== 'All') {
    prefix = categoryFilter + ': '
  }

  let summary = `${prefix}${done} of ${total} done`
  if (done === total) {
    summary = `${prefix}All ${total} done!`
  }

  return (
    <div className="progress">
      <div className="progress-text">
        <span>{summary}</span>
        <span className="progress-percent">{percent}%</span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-label="Task progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={summary}
      >
        {/* The width is the only style that depends on data */}
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export default ProgressBar
