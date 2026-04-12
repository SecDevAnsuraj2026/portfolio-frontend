function Contact({ profile = {}, documents = [] }) {
  const socialLinks = [
    { label: 'LinkedIn', value: profile.linkedinUrl },
    { label: 'GitHub', value: profile.githubUrl },
    { label: 'Instagram', value: profile.instagramUrl },
    { label: 'Facebook', value: profile.facebookUrl },
  ]

  const handleDocumentDownload = async (type) => {
    try {
      const response = await fetch(`/api/documents/download/${type}`)
      
      // Check if response is JSON (error) or blob (success)
      const contentType = response.headers.get('content-type')
      if (contentType?.includes('application/json')) {
        const errorData = await response.json()
        throw new Error(errorData.message || `Failed to download ${type}`)
      }
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to download ${type}`)
      }
      
      const blob = await response.blob()
      if (blob.size === 0) {
        throw new Error('Received empty file from server')
      }
      
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${type}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error(`Error downloading ${type}:`, error)
      alert(`Unable to download ${type}. Error: ${error.message}`)
    }
  }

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

            {documents.some(d => d.type === 'resume' || d.type === 'cv') && (
              <div className="contact-documents-section mt-4">
                <p className="eyebrow mb-2">Download CV & Resume</p>
                <div className="d-flex gap-2 flex-wrap">
                  {documents.find(d => d.type === 'resume') && (
                    <button
                      className="btn btn-outline-neutral btn-sm"
                      onClick={() => handleDocumentDownload('resume')}
                    >
                      Download Resume
                    </button>
                  )}
                  {documents.find(d => d.type === 'cv') && (
                    <button
                      className="btn btn-outline-neutral btn-sm"
                      onClick={() => handleDocumentDownload('cv')}
                    >
                      Download CV
                    </button>
                  )}
                </div>
              </div>
            )}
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
