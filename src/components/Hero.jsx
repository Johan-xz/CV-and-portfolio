export default function Hero() {
  return (
    <section id="hero" className="hero container">
      <div className="hero-grid">
        <div className="hero-content">
          <h1>Hi — I'm <strong>Johan Gloria</strong></h1>
          <p className="lead long">I build Machine Learning, AI and Data projects that turn data into insights and products. I focus on practical, production-ready solutions and clear visualizations.</p>
          <p className="lead short">ML & AI engineer — models, deployments, dashboards.</p>
          <div className="cta">
            <a className="btn primary" href="#projects">View projects</a>
            <a className="btn" href="/resume.pdf" target="_blank" rel="noreferrer">Download CV</a>
          </div>
        </div>
        <aside className="hero-aside">
          <img src="/src/assets/profile.svg" className="profile-photo" alt="Johan profile photo" />
          <div className="card small">
            <h4>Skills</h4>
            <ul>
              <li>Python, PyTorch, TensorFlow</li>
              <li>scikit-learn, pandas, NumPy</li>
              <li>Data Visualization, Dash, Streamlit</li>
              <li>ML Ops, Docker, CI/CD</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
