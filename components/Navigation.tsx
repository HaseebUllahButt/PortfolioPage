export default function Navigation() {
  return (
    <nav className="nav-border" style={{
      paddingTop: '1.5rem',
      paddingBottom: '1.5rem',
    }}>
      <div className="notepad-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="typewriter-text" style={{ fontSize: '1.875rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <span className="terminal-prefix">&gt;</span> Haseeb's Portfolio
        </h1>
        <ul style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', listStyle: 'none' }}>
          <li>
            <a href="#projects" className="notepad-link">
              projects
            </a>
          </li>
          <li>
            <a href="#contact" className="notepad-link">
              connect
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
