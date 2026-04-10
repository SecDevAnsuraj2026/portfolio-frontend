function AdminSidebar({ activeSection, onChangeSection, onLogout, counts }) {
  const items = [
    { id: 'overview', label: 'Overview', meta: 'Command center' },
    { id: 'profile', label: 'Profile', meta: 'Brand and contact' },
    { id: 'projects', label: 'Projects', meta: `${counts.projects} items` },
    { id: 'experience', label: 'Experience', meta: `${counts.experience} items` },
    { id: 'education', label: 'Education', meta: `${counts.education} items` },
    { id: 'certifications', label: 'Certifications', meta: `${counts.certifications} items` },
    { id: 'skills', label: 'Skills', meta: `${counts.skills} items` },
    { id: 'documents', label: 'Documents', meta: `${counts.documents || 0} docs` },
    { id: 'password', label: 'Password', meta: 'Security controls' },
  ]
  const totalEntries = counts.projects + counts.certifications + counts.experience + counts.education + counts.skills

  return (
    <aside className="admin-sidebar glass-panel">
      <div className="admin-sidebar-header">
        <p className="eyebrow text-brand mb-2">Admin panel</p>
        <h3 className="h5 mb-2">Portfolio control center</h3>
        <p className="admin-sidebar-copy mb-0">Manage public content from a cleaner workspace.</p>
        <div className="admin-sidebar-badge">{totalEntries} managed records</div>
      </div>

      <nav className="nav flex-column gap-2 admin-sidebar-nav">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onChangeSection(item.id)}
            className={`nav-link text-start btn btn-ghost w-100 ${
              activeSection === item.id ? 'active' : ''
            }`}
          >
            <span>{item.label}</span>
            <small>{item.meta}</small>
          </button>
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        <button
          type="button"
          onClick={onLogout}
          className="btn btn-outline-danger w-100"
        >
          Log out
        </button>
      </div>
    </aside>
  )
}

export default AdminSidebar
