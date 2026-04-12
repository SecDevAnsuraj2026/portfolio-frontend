import { useEffect, useState } from 'react'
import { getDocumentByType } from '../services/api'

function Footer({ profile = {} }) {
  const [hasResume, setHasResume] = useState(false)
  const [hasCv, setHasCv] = useState(false)
  const [loading, setLoading] = useState(true)

  const apiBase = import.meta.env.VITE_API_BASE_URL || '/api'
  const contactEmail = profile.email || 'Add your email in admin'

  useEffect(() => {
    const loadDocuments = async () => {
      try {
        const resume = await getDocumentByType('resume')
        if (resume?.fileUrl) {
          setHasResume(true)
        }
      } catch (error) {
        console.error('Error loading resume:', error)
      }

      try {
        const cv = await getDocumentByType('cv')
        if (cv?.fileUrl) {
          setHasCv(true)
        }
      } catch (error) {
        console.error('Error loading CV:', error)
      }

      setLoading(false)
    }

    loadDocuments()
  }, [])

  return (
    <footer className="site-footer py-5">
      <div className="container footer-shell">
        <div className="footer-meta d-flex flex-column gap-2">
          <p className="eyebrow mb-1">Let's Connect</p>
          <h3 className="footer-title">
            {profile.email ? (
              <a className="text-reset text-decoration-none" href={`mailto:${profile.email}`}>
                {`Email: ${contactEmail}`}
              </a>
            ) : (
              `Email: ${contactEmail}`
            )}
          </h3>
          <p className="mb-0">Bhopal, India</p>
        </div>

        <div className="footer-downloads d-flex flex-column flex-sm-row gap-2">
          <a
            className="btn btn-brand"
            href={hasResume ? `${apiBase}/documents/download/resume` : '#'}
            download={hasResume ? 'Ansuraj-Resume.pdf' : undefined}
            style={{ opacity: loading || !hasResume ? 0.6 : 1, cursor: hasResume ? 'pointer' : 'not-allowed' }}
            onClick={(e) => {
              if (!hasResume) {
                e.preventDefault()
              }
            }}
          >
            {loading ? 'Loading Resume...' : 'Download Resume'}
          </a>
          <a
            className="btn btn-outline-light"
            href={hasCv ? `${apiBase}/documents/download/cv` : '#'}
            download={hasCv ? 'Ansuraj-CV.pdf' : undefined}
            style={{ opacity: loading || !hasCv ? 0.6 : 1, cursor: hasCv ? 'pointer' : 'not-allowed' }}
            onClick={(e) => {
              if (!hasCv) {
                e.preventDefault()
              }
            }}
          >
            {loading ? 'Loading CV...' : 'Download CV'}
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
