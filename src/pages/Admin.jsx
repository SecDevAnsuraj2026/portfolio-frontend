import { useMemo, useState, useEffect } from 'react'
import AdminSidebar from '../components/AdminSidebar.jsx'
import { changeAdminPassword } from '../services/authService.js'
import { resolveMediaUrl } from '../utils/media.js'
import {
  getDocuments,
  uploadDocument,
  deleteDocument,
} from '../services/api.js'

const emptyProject = { title: '', description: '', techStack: '', githubUrl: '', liveUrl: '', imageUrl: '' }
const emptyCertification = { title: '', issuer: '', date: '', imageUrl: '' }
const emptyExperience = { role: '', organization: '', location: '', startDate: '', endDate: '', description: '', url: '' }
const emptyEducation = { degree: '', institution: '', year: '', score: '' }
const emptySkill = { name: '', type: 'language' }
const IMAGE_MANAGED_KEYS = new Set(['project', 'certification'])
const IMAGE_HELP_TEXT = 'Max Size: 2MB. Allowed Formats: JPG, PNG, WEBP.'
const IMAGE_ACCEPT = '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp'
const DOCUMENT_HELP_TEXT = 'Max Size: 2MB. Allowed Format: PDF.'
const DOCUMENT_ACCEPT = '.pdf,application/pdf'
const SKILL_TYPE_LABELS = {
  language: 'Languages',
  framework: 'Frameworks',
  database: 'Databases',
  tool: 'Tools',
  other: 'Other',
}

function toDateInput(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? String(value).slice(0, 10) : date.toISOString().slice(0, 10)
}

function clampPercentage(value) {
  return Math.max(0, Math.min(100, Math.round(value)))
}

function AdminListItem({ title, meta, body, onEdit, onDelete }) {
  return (
    <div className="admin-list-item">
      <div>
        <h5>{title}</h5>
        {meta && <p className="admin-list-meta">{meta}</p>}
        {body && <p className="text-secondary mb-0">{body}</p>}
      </div>
      <div className="admin-list-actions">
        <button type="button" className="btn btn-sm btn-outline-neutral" onClick={onEdit}>Edit</button>
        <button type="button" className="btn btn-sm btn-outline-danger" onClick={onDelete}>Delete</button>
      </div>
    </div>
  )
}

function AdminMetricCard({ label, value, detail, accent = 'brand' }) {
  return (
    <article className={`admin-metric-card accent-${accent}`}>
      <p>{label}</p>
      <h3>{value}</h3>
      <span>{detail}</span>
    </article>
  )
}

function Admin({
  profile = {},
  projects = [],
  certifications = [],
  skills = [],
  experience = [],
  education = [],
  onUpdateProfile,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onAddCertification,
  onUpdateCertification,
  onDeleteCertification,
  onAddSkill,
  onUpdateSkill,
  onDeleteSkill,
  onAddExperience,
  onUpdateExperience,
  onDeleteExperience,
  onAddEducation,
  onUpdateEducation,
  onDeleteEducation,
  onLogout,
}) {
  const [activeSection, setActiveSection] = useState('overview')
  const [profileForm, setProfileForm] = useState(null)
  const [forms, setForms] = useState({
    project: emptyProject,
    certification: emptyCertification,
    experience: emptyExperience,
    education: emptyEducation,
    skill: emptySkill,
  })
  const [editing, setEditing] = useState({})
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [passwordState, setPasswordState] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [passwordMessage, setPasswordMessage] = useState('')
  const [selectedFiles, setSelectedFiles] = useState({ project: null, certification: null })
  const [fileInputKeys, setFileInputKeys] = useState({ project: 0, certification: 0 })
  const [documents, setDocuments] = useState([])
  const [documentFiles, setDocumentFiles] = useState({ resume: null, cv: null })
  const [documentFileKeys, setDocumentFileKeys] = useState({ resume: 0, cv: 0 })
  const [uploading, setUploading] = useState({})

  useEffect(() => {
    loadDocuments()
  }, [])

  const loadDocuments = async () => {
    try {
      const docs = await getDocuments()
      setDocuments(docs || [])
    } catch (error) {
      console.error('Error loading documents:', error)
    }
  }

  const profileDefaults = useMemo(
    () => ({
      summary: profile.summary || '',
      mobile: profile.mobile || '',
      linkedinUrl: profile.linkedinUrl || '',
      githubUrl: profile.githubUrl || '',
      instagramUrl: profile.instagramUrl || '',
      facebookUrl: profile.facebookUrl || '',
    }),
    [profile.facebookUrl, profile.githubUrl, profile.instagramUrl, profile.linkedinUrl, profile.mobile, profile.summary],
  )

  const currentProfileForm = profileForm || profileDefaults
  const counts = {
    projects: projects.length,
    certifications: certifications.length,
    experience: experience.length,
    education: education.length,
    skills: skills.length,
    documents: documents.length,
  }
  const totalManagedEntries = counts.projects + counts.certifications + counts.experience + counts.education + counts.skills
  const profileFields = [
    profile.name,
    profile.email,
    profile.summary,
    profile.mobile,
    profile.linkedinUrl,
    profile.githubUrl,
  ]
  const profileCompleteness = clampPercentage((profileFields.filter(Boolean).length / profileFields.length) * 100)
  const contentBreakdown = [
    { label: 'Projects', value: counts.projects, tone: 'brand' },
    { label: 'Certifications', value: counts.certifications, tone: 'accent' },
    { label: 'Experience', value: counts.experience, tone: 'sun' },
    { label: 'Education', value: counts.education, tone: 'neutral' },
    { label: 'Skills', value: counts.skills, tone: 'brand' },
  ]
  const skillBreakdown = Object.entries(SKILL_TYPE_LABELS)
    .map(([key, label]) => ({
      key,
      label,
      value: skills.filter((skill) => (skill.type || 'other') === key).length,
    }))
    .filter((item) => item.value > 0)
  const strongestSkillGroup = skillBreakdown[0]?.label || 'Not defined yet'
  const latestProjectTitle = projects[0]?.title || 'Add your first project'

  const clearMessages = () => {
    setMessage('')
    setError('')
    setPasswordMessage('')
  }

  const resetSelectedFile = (key) => {
    if (!IMAGE_MANAGED_KEYS.has(key)) {
      return
    }

    setSelectedFiles((current) => ({ ...current, [key]: null }))
    setFileInputKeys((current) => ({ ...current, [key]: current[key] + 1 }))
  }

  const setSelectedFile = (key, file) => {
    setSelectedFiles((current) => ({ ...current, [key]: file || null }))
  }

  const hasDisplayImage = (value) => Boolean(value && value !== 'N/A')

  const updateForm = (key, name, value) => {
    setForms((current) => ({ ...current, [key]: { ...current[key], [name]: value } }))
  }

  const onFieldChange = (setter, fallback = {}) => (event) => {
    const { name, value } = event.target
    setter((current) => ({ ...(current || fallback), [name]: value }))
  }

  const setEdit = (key, id, value) => {
    setEditing((current) => ({ ...current, [key]: id }))
    setForms((current) => ({ ...current, [key]: value }))
    resetSelectedFile(key)
    clearMessages()
  }

  const cancelEdit = (key, emptyValue) => {
    setEditing((current) => ({ ...current, [key]: null }))
    setForms((current) => ({ ...current, [key]: emptyValue }))
    resetSelectedFile(key)
    clearMessages()
  }

  const resetCrudForm = (key, emptyValue) => {
    setEditing((current) => ({ ...current, [key]: null }))
    setForms((current) => ({ ...current, [key]: emptyValue }))
    resetSelectedFile(key)
  }

  const handleDeleteItem = async (key, id) => {
    clearMessages()
    const config = crud[key]

    try {
      await config.delete(id)
      if (editing[key] === id) {
        resetCrudForm(key, config.empty)
      }
      setMessage(`${config.title} deleted successfully.`)
    } catch (deleteError) {
      console.error(deleteError)
      setError(`Unable to delete ${config.title}. Try again later.`)
    }
  }

  const crud = {
    project: {
      title: 'project',
      empty: emptyProject,
      items: projects,
      form: forms.project,
      add: onAddProject,
      update: onUpdateProject,
      delete: onDeleteProject,
      toForm: (item) => ({
        title: item.title || '',
        description: item.description || '',
        techStack: Array.isArray(item.techStack) ? item.techStack.join(', ') : item.techStack || '',
        githubUrl: item.githubUrl || '',
        liveUrl: item.liveUrl || '',
        imageUrl: item.imageUrl || '',
      }),
      toPayload: (form) => ({
        ...form,
        techStack: form.techStack.split(',').map((item) => item.trim()).filter(Boolean),
        imageFile: selectedFiles.project,
      }),
      describe: (item) => ({
        title: item.title,
        meta: Array.isArray(item.techStack) ? item.techStack.join(', ') : item.techStack,
        body: item.description,
      }),
      fields: [
        ['title', 'Title', 'text', true],
        ['techStack', 'Tech stack', 'text', false, 'React, Node.js, PostgreSQL'],
        ['description', 'Description', 'textarea', true],
        ['githubUrl', 'GitHub URL', 'url'],
        ['liveUrl', 'Live URL', 'url'],
        ['imageFile', 'Project image', 'file'],
      ],
    },
    certification: {
      title: 'certification',
      empty: emptyCertification,
      items: certifications,
      form: forms.certification,
      add: onAddCertification,
      update: onUpdateCertification,
      delete: onDeleteCertification,
      toForm: (item) => ({
        title: item.title || '',
        issuer: item.issuer || '',
        date: item.date || '',
        imageUrl: item.imageUrl || '',
      }),
      toPayload: (form) => ({ ...form, imageFile: selectedFiles.certification }),
      describe: (item) => ({ title: item.title, meta: item.issuer, body: item.date || '' }),
      fields: [
        ['title', 'Title', 'text', true],
        ['issuer', 'Issuer', 'text', true],
        ['date', 'Date range', 'text', true, 'Jan 2024 - Mar 2024'],
        ['imageFile', 'Certification image', 'file'],
      ],
    },
    experience: {
      title: 'experience',
      empty: emptyExperience,
      items: experience,
      form: forms.experience,
      add: onAddExperience,
      update: onUpdateExperience,
      delete: onDeleteExperience,
      toForm: (item) => ({
        role: item.role || '',
        organization: item.organization || '',
        location: item.location || '',
        startDate: toDateInput(item.startDate),
        endDate: toDateInput(item.endDate),
        description: item.description || '',
        url: item.url || '',
      }),
      toPayload: (form) => ({ ...form, endDate: form.endDate || null }),
      describe: (item) => ({
        title: item.role,
        meta: `${item.organization}${item.location ? `, ${item.location}` : ''}`,
        body: item.url ? `${item.description}${item.description ? ' | ' : ''}${item.url}` : item.description,
      }),
      fields: [
        ['role', 'Role', 'text', true],
        ['organization', 'Organization', 'text', true],
        ['location', 'Location'],
        ['startDate', 'Start date', 'date', true],
        ['endDate', 'End date', 'text', false, 'Present or 2026-01-15'],
        ['url', 'URL', 'url'],
        ['description', 'Description', 'textarea'],
      ],
    },
    education: {
      title: 'education',
      empty: emptyEducation,
      items: education,
      form: forms.education,
      add: onAddEducation,
      update: onUpdateEducation,
      delete: onDeleteEducation,
      toForm: (item) => ({ degree: item.degree || '', institution: item.institution || '', year: item.year || '', score: item.score || '' }),
      toPayload: (form) => form,
      describe: (item) => ({ title: item.degree, meta: `${item.institution}${item.year ? ` / ${item.year}` : ''}`, body: item.score }),
      fields: [
        ['degree', 'Degree', 'text', true],
        ['institution', 'Institution', 'text', true],
        ['year', 'Year'],
        ['score', 'Score'],
      ],
    },
    skill: {
      title: 'skill',
      empty: emptySkill,
      items: skills,
      form: forms.skill,
      add: onAddSkill,
      update: onUpdateSkill,
      delete: onDeleteSkill,
      toForm: (item) => ({ name: item.name || '', type: item.type || 'language' }),
      toPayload: (form) => form,
      describe: (item) => ({ title: item.name, meta: item.type }),
      fields: [
        ['name', 'Skill name', 'text', true],
        ['type', 'Skill type', 'select', true],
      ],
    },
  }

  const saveCrud = async (event, key) => {
    event.preventDefault()
    clearMessages()
    const config = crud[key]
    const payload = config.toPayload(config.form)

    try {
      if (editing[key]) {
        await config.update(editing[key], payload)
        setMessage(`${config.title} updated successfully.`)
      } else {
        await config.add(payload)
        setMessage(`${config.title} added successfully.`)
      }
      resetCrudForm(key, config.empty)
    } catch (saveError) {
      console.error(saveError)
      setError(`Unable to save ${config.title}. Try again later.`)
    }
  }

  const renderField = (key, field) => {
    const [name, label, type = 'text', required = false, placeholder = ''] = field
    const config = crud[key]
    const id = `${key}-${name}`

    if (type === 'file') {
      return (
        <div className="col-12" key={name}>
          <label className="form-label" htmlFor={id}>{label}</label>
          <input
            key={`${id}-${fileInputKeys[key]}`}
            id={id}
            name={name}
            type="file"
            accept={IMAGE_ACCEPT}
            className="form-control form-control-dark"
            onChange={(event) => setSelectedFile(key, event.target.files?.[0] || null)}
          />
          <p className="form-text text-muted mb-0">{IMAGE_HELP_TEXT}</p>
          {selectedFiles[key] && (
            <p className="small text-secondary mt-2 mb-0">Selected file: {selectedFiles[key].name}</p>
          )}
        </div>
      )
    }

    const common = {
      id,
      name,
      className: type === 'select' ? 'form-select form-select-dark' : 'form-control form-control-dark',
      value: config.form[name],
      onChange: (event) => updateForm(key, name, event.target.value),
      required,
    }

    return (
      <div className={type === 'textarea' ? 'col-12' : 'col-12 col-md-6'} key={name}>
        <label className="form-label" htmlFor={id}>{label}</label>
        {type === 'textarea' ? (
          <textarea {...common} rows="4" />
        ) : type === 'select' ? (
          <select {...common}>
            <option value="language">Language</option>
            <option value="framework">Framework</option>
            <option value="database">Database</option>
            <option value="tool">Tool</option>
          </select>
        ) : (
          <input {...common} type={type} placeholder={placeholder} />
        )}
      </div>
    )
  }

  const renderImagePanel = (key) => {
    if (!IMAGE_MANAGED_KEYS.has(key)) {
      return null
    }

    const imageUrl = resolveMediaUrl(forms[key].imageUrl)
    const label = key === 'project' ? 'Current project image' : 'Current certification image'

    return (
      <div className="col-12">
        <div className="info-panel">
          <div className="d-flex flex-wrap justify-content-between gap-3 align-items-start">
            <div>
              <p className="eyebrow mb-2">Image Specs</p>
              <h4 className="h6 mb-2">{label}</h4>
              <p className="text-secondary mb-0">{IMAGE_HELP_TEXT}</p>
            </div>
            {editing[key] && (
              <button className="btn btn-outline-neutral btn-sm" type="submit">
                Update Image
              </button>
            )}
          </div>
          {hasDisplayImage(imageUrl) ? (
            <div className="preview-frame mt-3">
              <img src={imageUrl} alt={`${forms[key].title || key} preview`} />
            </div>
          ) : (
            <p className="text-secondary mt-3 mb-0">No image uploaded yet. Saving without an image stores `N/A`.</p>
          )}
        </div>
      </div>
    )
  }

  const renderCrudSection = (key) => {
    const config = crud[key]
    return (
      <div className="admin-section-shell">
        <div className="admin-section-header">
          <div>
            <p className="eyebrow text-brand mb-2">Content management</p>
            <h3 className="section-title admin-section-title">{editing[key] ? `Editing ${config.title}` : `Manage ${config.title}s`}</h3>
            <p className="section-copy mb-0">Create, update, and remove {config.title} entries from one cleaner workspace.</p>
          </div>
          <div className="admin-section-badge">{config.items.length} items</div>
        </div>

        <div className="admin-workspace-grid">
          <form className="admin-form" onSubmit={(event) => saveCrud(event, key)}>
            <div className="admin-form-heading">
              <h3 className="h5 mb-0">{editing[key] ? `Edit ${config.title}` : `Add ${config.title}`}</h3>
              {editing[key] && (
                <button type="button" className="btn btn-sm btn-outline-neutral" onClick={() => cancelEdit(key, config.empty)}>
                  Cancel edit
                </button>
              )}
            </div>
            <div className="row g-3">
              {config.fields.map((field) => renderField(key, field))}
              {renderImagePanel(key)}
            </div>
            <button className="btn btn-brand mt-4" type="submit">{editing[key] ? `Update ${config.title}` : `Save ${config.title}`}</button>
          </form>

          <div className={`admin-list-panel ${key === 'skill' ? 'admin-list-grid' : ''}`}>
            <div className="admin-list-heading">
              <h4>Existing {config.title}{key === 'skill' ? 's' : ''}</h4>
              <span>{config.items.length} saved</span>
            </div>
            <div className={key === 'skill' ? 'row g-3' : undefined}>
              {config.items.length === 0 && (
                <p className="text-secondary mb-0">No {config.title} entries yet. Add one using the form.</p>
              )}
              {config.items.map((item) => {
                const description = config.describe(item)
                const listItem = (
                  <AdminListItem
                    title={description.title}
                    meta={description.meta}
                    body={description.body}
                    onEdit={() => setEdit(key, item.id, config.toForm(item))}
                    onDelete={() => void handleDeleteItem(key, item.id)}
                  />
                )
                return key === 'skill' ? (
                  <div key={item.id} className="col-12">{listItem}</div>
                ) : (
                  <div key={item.id}>{listItem}</div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const handleProfileSubmit = async (event) => {
    event.preventDefault()
    clearMessages()
    try {
      await onUpdateProfile(currentProfileForm)
      setMessage('Profile saved successfully.')
    } catch (saveError) {
      console.error(saveError)
      setError('Unable to save profile changes. Try again later.')
    }
  }

  const handleDocumentUpload = async (type) => {
    clearMessages()
    const file = documentFiles[type]

    if (!file) {
      setError('Please select a file to upload.')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('File is too large. Maximum size is 2MB.')
      return
    }

    if (file.type !== 'application/pdf') {
      setError('Only PDF files are allowed.')
      return
    }

    setUploading((current) => ({ ...current, [type]: true }))

    try {
      const response = await uploadDocument(type, file)
      setMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} uploaded successfully.`)
      setDocumentFiles((current) => ({ ...current, [type]: null }))
      setDocumentFileKeys((current) => ({ ...current, [type]: current[type] + 1 }))
      await loadDocuments()
    } catch (uploadError) {
      console.error('Upload error:', uploadError)
      const errorMessage = uploadError?.response?.data?.message || 
                          uploadError?.message || 
                          `Unable to upload ${type}. Try again later.`
      setError(errorMessage)
    } finally {
      setUploading((current) => ({ ...current, [type]: false }))
    }
  }

  const handleDocumentDelete = async (type) => {
    clearMessages()

    if (!window.confirm(`Are you sure you want to delete the ${type}?`)) {
      return
    }

    try {
      await deleteDocument(type)
      setMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully.`)
      await loadDocuments()
    } catch (deleteError) {
      console.error(deleteError)
      setError(`Unable to delete ${type}. Try again later.`)
    }
  }

  const renderDocumentSection = () => {
    const resumeDoc = documents.find((d) => d.type === 'resume')
    const cvDoc = documents.find((d) => d.type === 'cv')

    return (
      <div className="admin-section-shell">
        <div className="admin-section-header">
          <div>
            <p className="eyebrow text-brand mb-2">Document management</p>
            <h3 className="section-title admin-section-title">Manage documents</h3>
            <p className="section-copy mb-0">Upload and manage your resume and CV documents. These are stored securely on Cloudinary.</p>
          </div>
          <div className="admin-section-badge">{documents.length} docs</div>
        </div>

        <div className="row g-4">
          {['resume', 'cv'].map((docType) => {
            const doc = docType === 'resume' ? resumeDoc : cvDoc
            const labelText = docType.charAt(0).toUpperCase() + docType.slice(1)

            return (
              <div key={docType} className="col-12 col-md-6">
                <div className="dashboard-card h-100">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <p className="eyebrow mb-1">{docType.toUpperCase()}</p>
                      <h4 className="h5 mb-0">{labelText} document</h4>
                    </div>
                    {doc && (
                      <span className="badge text-bg-success">Active</span>
                    )}
                  </div>

                  {doc ? (
                    <div className="mb-3">
                      <div className="d-flex flex-column gap-2 mb-3">
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-outline-neutral"
                        >
                          View current {labelText}
                        </a>
                        <small className="text-secondary">
                          Uploaded: {new Date(doc.updatedAt).toLocaleDateString()}
                        </small>
                      </div>
                    </div>
                  ) : (
                    <p className="text-secondary mb-3">No {docType} uploaded yet.</p>
                  )}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      handleDocumentUpload(docType)
                    }}
                  >
                    <div className="mb-3">
                      <label className="form-label" htmlFor={`${docType}-file`}>
                        {doc ? 'Upload new' : 'Upload'} {docType}
                      </label>
                      <input
                        key={`${docType}-${documentFileKeys[docType]}`}
                        id={`${docType}-file`}
                        type="file"
                        accept={DOCUMENT_ACCEPT}
                        className="form-control form-control-dark"
                        onChange={(e) => setDocumentFiles((current) => ({ ...current, [docType]: e.target.files?.[0] || null }))}
                      />
                      <p className="form-text text-muted mb-0 mt-2">{DOCUMENT_HELP_TEXT}</p>
                      {documentFiles[docType] && (
                        <p className="small text-secondary mt-2 mb-0">Selected: {documentFiles[docType].name}</p>
                      )}
                    </div>

                    <div className="d-flex gap-2">
                      <button
                        type="submit"
                        className="btn btn-sm btn-brand flex-grow-1"
                        disabled={!documentFiles[docType] || uploading[docType]}
                      >
                        {uploading[docType] ? 'Uploading...' : doc ? 'Replace' : 'Upload'}
                      </button>
                      {doc && (
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDocumentDelete(docType)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const handlePasswordSubmit = async (event) => {
    event.preventDefault()
    clearMessages()
    if (passwordState.newPassword !== passwordState.confirmPassword) {
      setPasswordMessage('New passwords do not match.')
      return
    }
    const result = await changeAdminPassword(passwordState.currentPassword, passwordState.newPassword)
    setPasswordMessage(result.message)
    if (result.success) setPasswordState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  }

  return (
    <section className="admin-panel section-padding soft-section">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-xl-3">
            <AdminSidebar activeSection={activeSection} onChangeSection={setActiveSection} onLogout={onLogout} counts={counts} />
          </div>
          <div className="col-12 col-xl-9">
            <div className="glass-panel admin-main">
              <div className="admin-header">
                <div>
                  <p className="eyebrow text-brand">Admin Dashboard</p>
                  <h2 className="section-title mb-2">Manage portfolio details with less friction.</h2>
                  <p className="section-copy">The dashboard is now organized like a small control center: overview first, editing second, clutter reduced.</p>
                </div>
                <div className="admin-count-grid">
                  <span>Total records <strong>{totalManagedEntries}</strong></span>
                  <span>Profile health <strong>{profileCompleteness}%</strong></span>
                  <span>Top skill group <strong>{strongestSkillGroup}</strong></span>
                  <span>Lead project <strong>{latestProjectTitle}</strong></span>
                </div>
              </div>

              {message && <div className="alert alert-success text-capitalize">{message}</div>}
              {error && <div className="alert alert-danger">{error}</div>}

              {activeSection === 'overview' && (
                <div className="admin-overview-grid">
                  <div className="admin-hero-card">
                    <div>
                      <p className="eyebrow mb-2">Studio snapshot</p>
                      <h3>Everything important is visible before you open a form.</h3>
                      <p className="mb-0">This view surfaces portfolio volume, skill shape, and profile completeness so you can decide what to edit next in one glance.</p>
                    </div>
                    <div className="admin-quick-actions">
                      {[
                        ['Profile', 'profile'],
                        ['Projects', 'projects'],
                        ['Certifications', 'certifications'],
                        ['Skills', 'skills'],
                      ].map(([label, section]) => (
                        <button key={section} type="button" className="btn btn-outline-neutral btn-sm" onClick={() => setActiveSection(section)}>
                          Open {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="admin-metric-grid">
                    <AdminMetricCard label="Projects" value={counts.projects} detail="Public case studies" />
                    <AdminMetricCard label="Certifications" value={counts.certifications} detail="Proof points and credentials" accent="accent" />
                    <AdminMetricCard label="Experience" value={counts.experience} detail="Timeline entries" accent="sun" />
                    <AdminMetricCard label="Skills" value={counts.skills} detail="Capability tags" accent="neutral" />
                  </div>

                  <div className="dashboard-card">
                    <div className="admin-chart-heading">
                      <div>
                        <p className="eyebrow mb-2">Content mix</p>
                        <h3 className="h5 mb-0">Collection volume</h3>
                      </div>
                      <span>{totalManagedEntries} entries</span>
                    </div>
                    <div className="admin-bar-list">
                      {contentBreakdown.map((item) => {
                        const width = totalManagedEntries ? clampPercentage((item.value / totalManagedEntries) * 100) : 0
                        return (
                          <div className="admin-bar-row" key={item.label}>
                            <div className="admin-bar-meta">
                              <strong>{item.label}</strong>
                              <span>{item.value}</span>
                            </div>
                            <div className="admin-bar-track">
                              <span className={`admin-bar-fill tone-${item.tone}`} style={{ width: `${Math.max(width, item.value > 0 ? 12 : 0)}%` }} />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="dashboard-card admin-progress-card">
                    <div className="progress-ring" style={{ '--progress': `${profileCompleteness}%` }}>
                      <span>{profileCompleteness}%</span>
                    </div>
                    <div>
                      <p className="eyebrow mb-2">Profile completeness</p>
                      <h3 className="h5">Public profile readiness</h3>
                      <p className="text-secondary mb-0">Keep summary, phone, GitHub, and LinkedIn filled so the hero and contact sections feel complete.</p>
                    </div>
                  </div>

                  <div className="dashboard-card">
                    <div className="admin-chart-heading">
                      <div>
                        <p className="eyebrow mb-2">Skill map</p>
                        <h3 className="h5 mb-0">Distribution by category</h3>
                      </div>
                      <span>{skills.length} skills</span>
                    </div>
                    <div className="admin-bar-list">
                      {skillBreakdown.length > 0 ? (
                        skillBreakdown.map((item) => {
                          const width = skills.length ? clampPercentage((item.value / skills.length) * 100) : 0
                          return (
                            <div className="admin-bar-row" key={item.key}>
                              <div className="admin-bar-meta">
                                <strong>{item.label}</strong>
                                <span>{item.value}</span>
                              </div>
                              <div className="admin-bar-track">
                                <span className="admin-bar-fill tone-brand" style={{ width: `${Math.max(width, 12)}%` }} />
                              </div>
                            </div>
                          )
                        })
                      ) : (
                        <p className="text-secondary mb-0">No skills added yet. Add them to generate the breakdown.</p>
                      )}
                    </div>
                  </div>

                  <div className="dashboard-card admin-checklist-card">
                    <p className="eyebrow mb-2">What to improve next</p>
                    <h3 className="h5">Recommended actions</h3>
                    <div className="admin-checklist">
                      <div>
                        <strong>{profile.summary ? 'Complete' : 'Missing'}</strong>
                        <span>Professional summary</span>
                      </div>
                      <div>
                        <strong>{projects.length > 0 ? 'Ready' : 'Add one'}</strong>
                        <span>Featured project showcase</span>
                      </div>
                      <div>
                        <strong>{certifications.length > 0 ? 'Visible' : 'Add one'}</strong>
                        <span>Trust-building credentials</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'profile' && (
                <div className="admin-workspace-grid">
                  <form className="admin-form" onSubmit={handleProfileSubmit}>
                    <h3 className="h5 mb-4">Edit profile details</h3>
                    <div className="row g-3">
                      <div className="col-12 col-md-6">
                        <label className="form-label" htmlFor="profileName">Name (read-only)</label>
                        <input id="profileName" className="form-control form-control-dark" value={profile.name || ''} disabled />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label" htmlFor="profileMobile">Mobile number</label>
                        <input id="profileMobile" name="mobile" className="form-control form-control-dark" value={currentProfileForm.mobile} onChange={onFieldChange(setProfileForm, profileDefaults)} required />
                      </div>
                      <div className="col-12">
                        <label className="form-label" htmlFor="profileSummary">Professional summary</label>
                        <textarea id="profileSummary" name="summary" className="form-control form-control-dark" rows="5" value={currentProfileForm.summary} onChange={onFieldChange(setProfileForm, profileDefaults)} required />
                      </div>
                      {['linkedinUrl', 'githubUrl', 'instagramUrl', 'facebookUrl'].map((name) => (
                        <div className="col-12 col-md-6" key={name}>
                          <label className="form-label" htmlFor={name}>{name.replace('Url', ' URL')}</label>
                          <input id={name} name={name} className="form-control form-control-dark" value={currentProfileForm[name]} onChange={onFieldChange(setProfileForm, profileDefaults)} />
                        </div>
                      ))}
                    </div>
                    <button className="btn btn-brand mt-4" type="submit">Save profile</button>
                  </form>

                  <div className="admin-side-stack">
                    <div className="dashboard-card">
                      <p className="eyebrow mb-2">Public preview cues</p>
                      <h3 className="h5">What visitors notice first</h3>
                      <div className="admin-checklist">
                        <div>
                          <strong>{profile.name || 'Missing'}</strong>
                          <span>Name in navbar and hero</span>
                        </div>
                        <div>
                          <strong>{profile.email || 'Missing'}</strong>
                          <span>Email CTA cards</span>
                        </div>
                        <div>
                          <strong>{currentProfileForm.mobile || 'Missing'}</strong>
                          <span>Phone CTA card</span>
                        </div>
                      </div>
                    </div>
                    <div className="dashboard-card">
                      <p className="eyebrow mb-2">Profile health</p>
                      <h3 className="h5">Completion score</h3>
                      <div className="admin-bar-track">
                        <span className="admin-bar-fill tone-brand" style={{ width: `${Math.max(profileCompleteness, 10)}%` }} />
                      </div>
                      <p className="text-secondary mt-3 mb-0">{profileCompleteness}% of key profile fields are currently filled.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'projects' && renderCrudSection('project')}
              {activeSection === 'certifications' && renderCrudSection('certification')}
              {activeSection === 'experience' && renderCrudSection('experience')}
              {activeSection === 'education' && renderCrudSection('education')}
              {activeSection === 'skills' && renderCrudSection('skill')}
              {activeSection === 'documents' && renderDocumentSection()}

              {activeSection === 'password' && (
                <div className="admin-workspace-grid">
                  <form className="admin-form" onSubmit={handlePasswordSubmit}>
                    <h3 className="h5 mb-4">Change password</h3>
                    {passwordMessage && <div className="alert alert-info">{passwordMessage}</div>}
                    <div className="row g-3">
                      <div className="col-12 col-md-6">
                        <label className="form-label" htmlFor="currentPassword">Current password</label>
                        <input id="currentPassword" name="currentPassword" type="password" className="form-control form-control-dark" value={passwordState.currentPassword} onChange={onFieldChange(setPasswordState)} autoComplete="current-password" required />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label" htmlFor="newPassword">New password</label>
                        <input id="newPassword" name="newPassword" type="password" className="form-control form-control-dark" value={passwordState.newPassword} onChange={onFieldChange(setPasswordState)} minLength="12" autoComplete="new-password" required />
                        <p className="form-text text-muted mb-0">Use at least 12 characters with upper, lower, number, and symbol.</p>
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="form-label" htmlFor="confirmPassword">Confirm password</label>
                        <input id="confirmPassword" name="confirmPassword" type="password" className="form-control form-control-dark" value={passwordState.confirmPassword} onChange={onFieldChange(setPasswordState)} minLength="12" autoComplete="new-password" required />
                      </div>
                    </div>
                    <button className="btn btn-brand mt-4" type="submit">Update password</button>
                  </form>

                  <div className="dashboard-card">
                    <p className="eyebrow mb-2">Security note</p>
                    <h3 className="h5">Keep admin access deliberate</h3>
                    <div className="admin-checklist">
                      <div>
                        <strong>12+ chars</strong>
                        <span>Longer passwords reduce predictable patterns</span>
                      </div>
                      <div>
                        <strong>Mixed symbols</strong>
                        <span>Blend upper, lower, numbers, and symbols</span>
                      </div>
                      <div>
                        <strong>Session aware</strong>
                        <span>The dashboard auto-logs out after inactivity</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Admin
