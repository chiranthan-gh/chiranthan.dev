function Navbar({ lightTheme, onToggleTheme }) {
  return (
    <header className="site-header">
      <nav className="navbar">
        <div className="logo">CS</div>

        <ul className="nav-links">
          <li>
            <a href="#about">About</a>
          </li>

          <li>
            <a href="#skills">Skills</a>
          </li>

          <li>
            <a href="#project">Projects</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
        >
          {lightTheme ? "🌞" : "🌛"}
        </button>
      </nav>
    </header>
  )
}

export default Navbar