import { useState } from 'react'
import CertificateCard from '../components/CertificateCard.jsx'
import { resolveMediaUrl } from '../utils/media.js'

function Certifications({ certifications, isLoading }) {
  const [activeCertification, setActiveCertification] = useState(null)
  const activeImageUrl = resolveMediaUrl(activeCertification?.imageUrl)

  return (
    <>
      <section id="certifications" className="section-padding soft-section">
        <div className="container">
          <div className="section-heading-split">
            <div className="section-heading">
              <p className="eyebrow text-brand">Certifications</p>
              <h2 className="section-title">Credibility, displayed with more breathing room.</h2>
              <p className="section-copy">
                Credentials now sit in a cleaner gallery so proof points feel distinct instead of crowded.
              </p>
            </div>
            <div className="section-note-card">
              <span>Preview-enabled</span>
              <strong>{certifications.length} certification records</strong>
              <p className="mb-0">Tap or click a card to inspect the certificate image in a focused modal.</p>
            </div>
          </div>

          {isLoading ? (
            <p className="text-secondary">Loading certifications...</p>
          ) : certifications.length === 0 ? (
            <p className="text-secondary">No certifications added yet.</p>
          ) : (
            <div className="row g-4 certification-grid">
              {certifications.map((certification) => (
                <div className="col-12 col-md-6 col-lg-4" key={certification.id}>
                  <CertificateCard
                    certification={certification}
                    onClick={resolveMediaUrl(certification.imageUrl) ? () => setActiveCertification(certification) : undefined}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeCertification && activeImageUrl && (
        <div
          className="certification-modal-backdrop"
          role="presentation"
          onClick={() => setActiveCertification(null)}
        >
          <div
            className="certification-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCertification.title} certificate preview`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
              <div>
                <p className="eyebrow text-brand mb-2">Certification Preview</p>
                <h3 className="h5 mb-1">{activeCertification.title}</h3>
                <p className="text-secondary mb-0">{activeCertification.issuer}</p>
              </div>
              <button type="button" className="btn btn-outline-neutral btn-sm" onClick={() => setActiveCertification(null)}>
                Close
              </button>
            </div>
            <div className="certification-modal-frame">
              <img src={activeImageUrl} alt={`${activeCertification.title} certificate`} />
            </div>
            <div className="d-flex flex-wrap gap-2 mt-3">
              <a className="btn btn-brand btn-sm" href={activeImageUrl} target="_blank" rel="noreferrer">
                Open In New Tab
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Certifications
