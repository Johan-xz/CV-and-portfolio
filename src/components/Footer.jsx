export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Johan. Built with React + Vite.</p>
        <p className="muted">Find me on <a href="#contact">email</a> or <a href="#projects">GitHub</a>.</p>
      </div>
    </footer>
  )
}
