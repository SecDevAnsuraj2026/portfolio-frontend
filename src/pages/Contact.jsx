function Contact({ profile = {} }) {
  const socialLinks = [
    { label: 'LinkedIn', value: profile.linkedinUrl },
    { label: 'GitHub', value: profile.githubUrl },
    { label: 'Instagram', value: profile.instagramUrl },
    { label: 'Facebook', value: profile.facebookUrl },
  ]

  return (
    <section id="contact" className="section-padding soft-section">
      <div className="container">
        <div className="contact-shell">
          <div>
            <p className="eyebrow text-brand">Contact</p>
            <h2 className="section-title">Let's make the next version of your product feel sharper</h2>
            <p className="section-copy">
              Available for full-stack builds, secure API development, database optimization, and end-to-end admin panel engineering
            </p>

            <div className="contact-highlight-card">
              <span>Best for</span>
              <strong>Secure Backend Architect | Hardened APIs | Scalable System Design</strong>
            </div>
          </div>

          <div className="contact-list d-grid gap-3">
            <a className="contact-link" href={profile.mobile ? `tel:${profile.mobile}` : '#contact'}>
              <strong>Mobile</strong>
              <p className="mb-0">{profile.mobile || 'Not available'}</p>
            </a>
            <a className="contact-link" href={profile.email ? `mailto:${profile.email}` : '#contact'}>
              <strong>Email</strong>
              <p className="mb-0">{profile.email || 'Not available'}</p>
            </a>
            {socialLinks.map((link) =>
              link.value ? (
                <a
                  key={link.label}
                  className="contact-link"
                  href={link.value}
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>{link.label}</strong>
                  <span className="d-block text-muted">{link.value}</span>
                </a>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
