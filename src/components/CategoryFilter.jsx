import categories from '../data/categories.js'
import './CategoryFilter.css'

// "All" first, then every category from the data file, so a new
// category gets its own button automatically.
const categoryOptions = ['All', ...categories]

// A row of category pills. App owns the selected category; this
// component only shows it and reports clicks.
function CategoryFilter({ categoryFilter, onChange }) {
  return (
    <div className="category-filter">
      <span className="category-filter-label" id="category-filter-label">
        Category
      </span>

      <div
        className="category-pills"
        role="group"
        aria-labelledby="category-filter-label"
      >
        {categoryOptions.map((name) => {
          const isSelected = name === categoryFilter

          // "Study" -> "pill-study", which picks the badge colour in the CSS
          let className = `category-pill pill-${name.toLowerCase()}`
          if (isSelected) {
            className = className + ' selected'
          }

          return (
            <button
              key={name}
              type="button"
              className={className}
              aria-pressed={isSelected}
              onClick={() => onChange(name)}
            >
              {name}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CategoryFilter
