export default function About() {
  return (
    <section id="about" className="about-section">
      <h2>About me</h2>
      <div className="about-grid">
        <div>
          <p>I am a Machine Learning and Data enthusiast with experience building models and data products end-to-end. I enjoy working on applied ML problems, model deployment, and communicating results through visualizations and clean reports.</p>
          <ul>
            <li>Experience: ML models, data pipelines, dashboards</li>
            <li>Education: [Your degree / bootcamp]</li>
            <li>Contact: <a href="mailto:johanglgzz@gmail.com">johanglgzz@gmail.com</a></li>
          </ul>
        </div>
        <div>
          <div className="card small">
            <h4>Quick facts</h4>
            <p className="muted">Open to collaborations on ML, data engineering and visualization projects.</p>
          </div>
        </div>
      </div>
    </section>
  )
} 
