import Home from './Home.jsx'
import About from './About.jsx'
import Projects from './Projects.jsx'
import Certifications from './Certifications.jsx'
import Contact from './Contact.jsx'

function PortfolioPage({ profile = {}, projects = [], certifications = [], skills = [], experience = [], education = [], documents = [], isLoading, loadError }) {
  if (loadError) {
    return (
      <main className="section-padding text-center">
        <div className="container">
          <p className="text-danger">{loadError}</p>
          <p className="text-secondary">Please refresh the page or check the backend API connection.</p>
        </div>
      </main>
    )
  }

  if (!profile && isLoading) {
    return (
      <main className="section-padding text-center">
        <div className="container">
          <p className="text-muted">Loading portfolio content...</p>
        </div>
      </main>
    )
  }

  if (!profile) {
    return (
      <main className="section-padding text-center">
        <div className="container">
          <p className="text-muted">Profile data is not available yet.</p>
        </div>
      </main>
    )
  }

  return (
    <main>
      <Home
        profile={profile}
        projectCount={projects.length}
        certificationCount={certifications.length}
        experienceCount={experience.length}
        skills={skills}
      />
      <About experience={experience} education={education} skills={skills} />
      <Projects projects={projects} isLoading={isLoading} />
      <Certifications certifications={certifications} isLoading={isLoading} />
      <Contact profile={profile} documents={documents} />
    </main>
  )
}

export default PortfolioPage
