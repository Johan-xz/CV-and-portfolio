export default function Hero() {
  return (
    <section id="hero" className="hero container">
      <div className="hero-grid">
        <div className="hero-content">
          <h1>Hi — I'm <strong>Johan Gloria</strong></h1>
          <p className="lead long">Full-stack engineer building AI/ML solutions, backend systems, and data-driven products. I specialize in end-to-end project delivery from model development to production deployment.</p>
          <p className="lead short">AI | ML | Backend | Data Analysis — End-to-end solutions.</p>
          <div className="cta">
            <a className="btn primary" href="#projects">View projects</a>
            <a className="btn" href="/resume.pdf" target="_blank" rel="noreferrer">Download CV</a>
          </div>
        </div>
        <aside className="hero-aside">
          <img src="/src/assets/profile.svg" className="profile-photo" alt="Johan profile photo" />
          <div className="card small">
            <h4>Core Skills</h4>
            <ul>
              <li>ML/AI: PyTorch, TensorFlow, Transformers</li>
              <li>Backend: Python, FastAPI, Java, Spring Boot, REST APIs, system design</li>
              <li>Data: pandas, SQL, Visualization</li>
              <li>DevOps: Docker, CI/CD, MLOps</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
