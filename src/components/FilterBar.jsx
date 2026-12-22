import './FilterBar.css'

const statusOptions = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

// A row of filter buttons. App owns the selected filter; this component
// only shows it and reports clicks. counts looks like { all, active, completed }.
function FilterBar({ statusFilter, counts, onChange }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks by status">
      {statusOptions.map((option) => {
        const isSelected = option.value === statusFilter

        return (
          <button
            key={option.value}
            type="button"
            className={isSelected ? 'filter-button selected' : 'filter-button'}
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
          >
            {option.label}
            <span className="filter-count">{counts[option.value]}</span>
          </button>
        )
      })}
    </div>
  )
}

export default FilterBar
