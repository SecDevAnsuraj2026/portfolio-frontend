function formatDate(value) {
  if (!value) {
    return 'Present'
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function groupSkills(skills) {
  return skills.reduce((groups, skill) => {
    const type = skill.type || 'other'
    groups[type] = [...(groups[type] || []), skill]
    return groups
  }, {})
}

function takeSkillNames(items = [], fallback = []) {
  const names = items.map((item) => item.name).filter(Boolean)
  return names.length > 0 ? names.slice(0, 4) : fallback
}

function About({ experience = [], education = [], skills = [] }) {
  const groupedSkills = groupSkills(skills)
  const serviceCards = [
    {
      eyebrow: 'Experience Design',
      title: 'Premium frontend storytelling',
      description: 'Landing pages, portfolio sections, and product surfaces shaped with stronger hierarchy, motion, and mobile readability.',
      tags: takeSkillNames(groupedSkills.framework, ['React', 'Responsive UI', 'Visual hierarchy']),
    },
    {
      eyebrow: 'Management Flows',
      title: 'Admin tools that stay easy to manage',
      description: 'Practical CRUD screens, upload workflows, and dashboard views that help content updates feel lighter and faster.',
      tags: takeSkillNames([...(groupedSkills.tool || []), ...(groupedSkills.database || [])], ['Dashboards', 'Forms', 'Data views']),
    },
    {
      eyebrow: 'Trust Layer',
      title: 'Security-aware implementation',
      description: 'Interfaces built with careful defaults, cleaner session behavior, and a product mindset that balances polish with reliability.',
      tags: takeSkillNames([...(groupedSkills.language || []), ...(groupedSkills.tool || [])], ['Validation', 'Session handling', 'Secure UX']),
    },
  ]

  return (
    <section id="about" className="section-padding section-surface">
      <div className="container">
        <div className="section-heading-split">
          <div className="section-heading">
            <p className="eyebrow text-brand">Services</p>
            <h2 className="section-title">A clearer capability story, not just a list of sections.</h2>
            <p className="section-copy">
              The site now leads with what you can do, then supports it with experience, education, and stack depth.
            </p>
          </div>
          <div className="section-note-card">
            <span>Service-first hierarchy</span>
            <strong>{skills.length} skills arranged into clearer capability groups</strong>
            <p className="mb-0">This gives visitors a faster answer to "what do you actually help with?"</p>
          </div>
        </div>

        <div className="services-grid">
          {serviceCards.map((card) => (
            <article className="service-card" key={card.title}>
              <p className="eyebrow mb-2">{card.eyebrow}</p>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <div className="service-tag-row">
                {card.tags.map((tag) => (
                  <span className="skill-pill" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="about-bento-grid">
          <div className="info-panel h-100">
            <div className="panel-heading">
              <p className="eyebrow mb-2">Timeline</p>
              <h3 className="h5 mb-0">Experience</h3>
            </div>
            <div className="timeline-list">
              {experience.length === 0 ? (
                <p className="text-secondary">No experience data found.</p>
              ) : (
                experience.map((item) => (
                  <article className="timeline-item" key={item.id}>
                    <p className="timeline-date">
                      {formatDate(item.startDate)} - {formatDate(item.endDate)}
                    </p>
                    <h4>{item.role}</h4>
                    <p className="timeline-meta">
                      {item.organization}
                      {item.location ? `, ${item.location}` : ''}
                    </p>
                    <p>{item.description}</p>
                    {item.url && item.url !== 'N/A' && (
                      <a
                        className="btn btn-outline-neutral btn-sm mt-2"
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Visit link
                      </a>
                    )}
                  </article>
                ))
              )}
            </div>
          </div>

          <div className="info-panel h-100">
            <div className="panel-heading">
              <p className="eyebrow mb-2">Stack</p>
              <h3 className="h5 mb-0">Skill architecture</h3>
            </div>
            {skills.length === 0 ? (
              <p className="text-secondary">No skills have been added yet.</p>
            ) : (
              <div className="stack-cluster">
                {Object.entries(groupedSkills).map(([type, items]) => (
                  <div className="skill-group" key={type}>
                    <p>{type}</p>
                    <div className="d-flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span className="skill-pill" key={skill.id}>
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="info-panel h-100">
            <div className="panel-heading">
              <p className="eyebrow mb-2">Foundation</p>
              <h3 className="h5 mb-0">Education</h3>
            </div>
            <div className="timeline-list">
              {education.length === 0 ? (
                <p className="text-secondary">No education records found.</p>
              ) : (
                education.map((item) => (
                  <article className="timeline-item" key={item.id}>
                    <p className="timeline-date">{item.year}</p>
                    <h4>{item.degree}</h4>
                    <p className="timeline-meta">{item.institution}</p>
                    <p>{item.score}</p>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
