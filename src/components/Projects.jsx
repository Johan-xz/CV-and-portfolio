import { useState } from 'react'
import ProjectCard from './ProjectCard'
import projects from '../data/projects'

const CATEGORIES = ['All', 'AI', 'ML', 'Backend', 'Data']

export default function Projects() {
  const [category, setCategory] = useState('All')
  const filtered = category === 'All' ? projects : projects.filter(p => p.category === category)

  return (
    <section id="projects" className="container">
      <h2>Projects</h2>
      <p className="muted">AI, ML, Backend systems, and Data Analysis projects—from research to production.</p>

      <div className="filters">
        {CATEGORIES.map(cat => (
          <button key={cat} className={`filter ${category === cat ? 'active' : ''}`} onClick={() => setCategory(cat)}>{cat}</button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map(p => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  )
}
