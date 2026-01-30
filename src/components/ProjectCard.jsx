export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-body">
        <h3>{project.title}</h3>
        <p className="muted">{project.description}</p>
        <div className="tags">
          {project.tags.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>
      </div>
      <div className="project-card-actions">
        {project.demo && <a className="btn" href={project.demo} target="_blank" rel="noreferrer">Live</a>}
        {project.repo && <a className="btn" href={project.repo} target="_blank" rel="noreferrer">Repo</a>}
      </div>
    </article>
  )
}
