import { Link } from 'react-router-dom'

function Navbar({ isAdmin, onLogout }) {
  const links = [
    { href: '/#home', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#certifications', label: 'Certifications' },
    { href: '/#contact', label: 'Contact' },
  ]

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-white" to="/">
          <span className="brand-mark">AR</span>
          <span className="brand-copy">
            <strong>Ansu Raj</strong>
            <small>Portfolio-Studio</small>
          </span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#portfolioNavbar"
          aria-controls="portfolioNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="portfolioNavbar">
          <ul className="navbar-nav ms-auto gap-lg-2 align-items-center">
            {links.map((link) => (
              <li className="nav-item" key={link.href}>
                <a className="nav-link text-white" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="nav-item">
              <Link className="nav-link nav-cta" to={isAdmin ? '/admin/dashboard' : '/admin'}>
                Admin
              </Link>
            </li>
            {isAdmin && (
              <li className="nav-item">
                <button
                  type="button"
                  onClick={onLogout}
                  className="nav-link btn btn-link text-white p-0"
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
