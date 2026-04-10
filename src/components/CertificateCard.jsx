import { resolveMediaUrl } from '../utils/media.js'

function CertificateCard({ certification, onClick }) {
  const imageUrl = resolveMediaUrl(certification.imageUrl)
  const isClickable = typeof onClick === 'function' && Boolean(imageUrl)

  return (
    <article
      className={`card portfolio-card h-100 ${isClickable ? 'certification-card-button' : ''}`}
      onClick={isClickable ? onClick : undefined}
      onKeyDown={isClickable ? (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onClick()
        }
      } : undefined}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          className="card-img-top certificate-img"
          alt={`${certification.title} certificate`}
        />
      )}
      <div className="card-body d-flex flex-column">
        <h3 className="h5 card-title">{certification.title}</h3>
        <p className="text-secondary mb-1">{certification.issuer}</p>
        <p className="small text-uppercase text-muted mb-0">{certification.date}</p>
        {isClickable && <p className="small text-brand mt-3 mb-0">Click to preview certificate</p>}
      </div>
    </article>
  )
}

export default CertificateCard
