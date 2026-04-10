import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children, isAllowed, isChecking }) {
  if (isChecking) {
    return (
      <main className="loading-shell">
        <p>Checking secure session...</p>
      </main>
    )
  }

  if (!isAllowed) {
    return <Navigate to="/admin" replace />
  }

  return children
}

export default ProtectedRoute
