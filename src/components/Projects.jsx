import { useState } from 'react'
import ProjectCard from './ProjectCard'
import projects from '../data/projects'

const CATEGORIES = ['All', 'ML', 'AI', 'Data']

export default function Projects() {
  const [category, setCategory] = useState('All')
  const filtered = category === 'All' ? projects : projects.filter(p => p.category === category)

  return (
    <section id="projects" className="container">
      <h2>Projects</h2>
      <p className="muted">A selection of projects in Machine Learning, Artificial Intelligence and Data.</p>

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
