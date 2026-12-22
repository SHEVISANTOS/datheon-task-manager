import ThemeToggle from './ThemeToggle.jsx'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div>
          <h1 className="header-title">
            Task Manager<span className="title-dot">.</span>
          </h1>
          <p className="header-subtitle">Plan your work, study and personal tasks</p>
        </div>

        <ThemeToggle />
      </div>
    </header>
  )
}

export default Header
