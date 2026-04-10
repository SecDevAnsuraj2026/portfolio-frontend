import { resolveMediaUrl } from '../utils/media.js'

function ProjectCard({ project, featured = false }) {
  const techStack = Array.isArray(project.techStack)
    ? project.techStack
    : String(project.techStack || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
  const imageUrl = resolveMediaUrl(project.imageUrl)
  const hasImage = Boolean(imageUrl)
  const hasGithubUrl = project.githubUrl && project.githubUrl !== 'N/A'
  const hasLiveUrl = project.liveUrl && project.liveUrl !== 'N/A'
  const wrapperClassName = featured ? 'card portfolio-card featured-project-card h-100' : 'card portfolio-card h-100'

  return (
    <article className={wrapperClassName}>
      {hasImage && (
        <img
          src={imageUrl}
          className="card-img-top project-img"
          alt={`${project.title} project preview`}
        />
      )}
      <div className="card-body d-flex flex-column">
        <div className="project-card-topline">
          <span>{featured ? 'Featured build' : 'Project snapshot'}</span>
          {project.status && (
            <span className="project-status-pill">{project.status}</span>
          )}
        </div>
        <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
          <h3 className="h5 card-title mb-0">{project.title}</h3>
        </div>
        <p className="card-text text-secondary flex-grow-1">
          {project.description}
        </p>
        {techStack.length > 0 && (
          <div className="d-flex flex-wrap gap-2 mb-4">
            {techStack.map((technology) => (
              <span className="skill-pill" key={technology}>
                {technology}
              </span>
            ))}
          </div>
        )}
        <div className="d-flex flex-wrap gap-2 mt-auto">
          {hasGithubUrl && (
            <a
              className="btn btn-outline-neutral btn-sm"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              View code
            </a>
          )}
          {hasLiveUrl && (
            <a
              className="btn btn-brand btn-sm"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open live site
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
