import ProjectCard from '../components/ProjectCard.jsx'

function Projects({ projects, isLoading }) {
  const [featuredProject, ...otherProjects] = projects

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <div className="section-heading-split">
          <div className="section-heading">
            <p className="eyebrow text-brand">Projects</p>
            <h2 className="section-title">Selected builds with stronger contrast and clearer emphasis.</h2>
            <p className="section-copy">
              The featured project leads the story, while the rest stay readable and quick to scan on smaller screens.
            </p>
          </div>
          <div className="section-note-card">
            <span>Showcase view</span>
            <strong>{projects.length} live portfolio entries</strong>
            <p className="mb-0">Featured work now gets the visual weight it deserves instead of blending into a uniform grid.</p>
          </div>
        </div>

        {isLoading ? (
          <p className="text-secondary">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="text-secondary">No projects available.</p>
        ) : (
          <div className="project-showcase">
            <div className="featured-project-wrap">
              <ProjectCard project={featuredProject} featured />
            </div>
            {otherProjects.length > 0 && (
              <div className="row g-4">
                {otherProjects.map((project) => (
                  <div className="col-12 col-md-6 col-xl-4" key={project.id}>
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
