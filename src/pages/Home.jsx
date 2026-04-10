import heroImage from '../assets/hero.png'

function Home({ profile = {}, projectCount, certificationCount, experienceCount, skills = [] }) {
  const socialLinks = [
    { label: 'LinkedIn', url: profile.linkedinUrl },
    { label: 'GitHub', url: profile.githubUrl },
    { label: 'Instagram', url: profile.instagramUrl },
    { label: 'Facebook', url: profile.facebookUrl },
  ].filter((link) => link.url)
  const featuredSkills = skills.slice(0, 5)
  const heroSummary = profile.summary || 'A professional developer building secure, modern portfolio experiences.'
  const heroStats = [
    { label: 'Projects shipped', value: projectCount },
    { label: 'Certifications', value: certificationCount },
    { label: 'Experience tracks', value: experienceCount },
  ]

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Welcome To My portfolio-Website</p>
            <div className="hero-kicker">
              <span>Tech Enthusiast</span>
              <span>Software Developer</span>
              <span>Tech Enthusiast</span>
            </div>
            <h1 className="hero-title">{profile.name || 'Portfolio Owner'}</h1>
            <p className="hero-lead">{heroSummary}</p>

            <div className="hero-contact-grid" aria-label="Primary contact details">
              <a className="hero-contact-card" href={profile.email ? `mailto:${profile.email}` : '#contact'}>
                <span>Email</span>
                <strong>{profile.email || 'Add your email in admin'}</strong>
              </a>
              <a className="hero-contact-card" href={profile.mobile ? `tel:${profile.mobile}` : '#contact'}>
                <span>Phone</span>
                <strong>{profile.mobile || 'Add your mobile in admin'}</strong>
              </a>
            </div>

            <div className="hero-actions">
              <a className="btn btn-brand btn-lg" href="#contact">
                Start a conversation
              </a>
              <a className="btn btn-outline-light btn-lg" href="#projects">
                Explore projects
              </a>
            </div>

            {socialLinks.length > 0 && (
              <div className="hero-socials" aria-label="Social links">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    className="hero-social-link"
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="hero-bento" aria-label="Portfolio highlights">
            <article className="hero-card hero-spotlight-card">
              <div className="hero-card-copy">
                <p className="eyebrow mb-2">Current focus</p>
                <h2>B.Tech CSE (Cybersecurity) student and Full-Stack Developer</h2>
                <p>
                  Melds backend engineering with national-level experience in cybercrime investigation to deliver secure, high-performance digital solutions
                </p>
              </div>
              <div className="hero-spotlight-image">
                <img src={heroImage} alt="Portfolio hero preview" />
              </div>
            </article>

            {heroStats.map((item) => (
              <article className="hero-card hero-stat-card" key={item.label}>
                <p>{item.label}</p>
                <strong>{item.value}</strong>
              </article>
            ))}

            <article className="hero-card hero-skill-card">
              <p className="eyebrow mb-2">Core stack</p>
              <div className="hero-skill-cloud">
                {featuredSkills.length > 0 ? (
                  featuredSkills.map((skill) => (
                    <span className="skill-pill skill-pill-dark" key={skill.id || skill.name}>
                      {skill.name}
                    </span>
                  ))
                ) : (
                  <span className="hero-muted">Add skills from the admin dashboard to highlight your stack here.</span>
                )}
              </div>
            </article>

            
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
