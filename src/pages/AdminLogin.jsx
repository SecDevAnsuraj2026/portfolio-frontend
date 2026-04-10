import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAdminEmail, loginAdmin, verifyAdminSession } from '../services/authService.js'

function AdminLogin({ onLogin }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function checkExistingSession() {
      const hasSession = await verifyAdminSession()
      if (isMounted && hasSession) {
        onLogin()
        navigate('/admin/dashboard', { replace: true })
      }
    }

    checkExistingSession()

    return () => {
      isMounted = false
    }
  }, [navigate, onLogin])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    const result = await loginAdmin(email, password)
    if (result.success) {
      onLogin()
      navigate('/admin/dashboard', { replace: true })
      return
    }

    setError(result.message)
  }

  return (
    <section className="auth-page section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="auth-card p-5">
              <p className="eyebrow text-brand">Admin login</p>
              <h2 className="section-title">Secure admin access</h2>
              <p className="section-copy mb-4">
                Enter the approved credentials to manage portfolio projects,
                certifications, experience, education, and skills.
              </p>
              {error && <div className="alert alert-danger">{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="adminEmail">
                    Admin email
                  </label>
                  <input
                    id="adminEmail"
                    type="email"
                    className="form-control form-control-dark"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder={getAdminEmail()}
                    autoComplete="username"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label" htmlFor="adminPassword">
                    Password
                  </label>
                  <input
                    id="adminPassword"
                    type="password"
                    className="form-control form-control-dark"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    required
                  />
                </div>
                <button className="btn btn-brand w-100" type="submit">
                  Sign in
                </button>
              </form>
              <div className="mt-4 text-muted small">
                Default credentials are configured in the admin module.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdminLogin
