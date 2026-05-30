export default function About() {
  return (
    <section id="about" className="about-section">
      <h2>About me</h2>
      <div className="about-grid">
        <div>
          <p>I'm a full-stack engineer with deep expertise in AI/ML systems, backend development, and data analysis. I build production-ready solutions from research to deployment, with a focus on scalability, reliability, and clear communication.</p>
          <ul>
            <li><strong>AI/ML:</strong> Computer vision, NLP, recommendation systems, transformers</li>
            <li><strong>Backend:</strong> Python, FastAPI, Java, Spring Boot, REST APIs, system design</li>
            <li><strong>Data:</strong> ETL pipelines, analytics, SQL, visualization</li>
            <li><strong>DevOps:</strong> Docker, CI/CD, MLOps, monitoring</li>
          </ul>
        </div>
        <div>
          <div className="card small">
            <h4>What I deliver</h4>
            <p className="muted">End-to-end solutions: from model research and prototyping to production APIs, data pipelines, and monitoring dashboards.</p>
          </div>
        </div>
      </div>
    </section>
  )
} 
