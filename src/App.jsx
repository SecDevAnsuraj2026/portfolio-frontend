import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import PortfolioPage from './pages/PortfolioPage.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import Admin from './pages/Admin.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { logoutAdmin, verifyAdminSession } from './services/authService.js'
import {
  getProfile,
  updateProfile,
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getCertifications,
  createCertification,
  updateCertification,
  deleteCertification,
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation,
  getDocuments,
} from './services/api.js'

function App() {
  const [profile, setProfile] = useState(null)
  const [projects, setProjects] = useState([])
  const [certifications, setCertifications] = useState([])
  const [skills, setSkills] = useState([])
  const [experience, setExperience] = useState([])
  const [education, setEducation] = useState([])
  const [documents, setDocuments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [authChecked, setAuthChecked] = useState(false)
  const [loadError, setLoadError] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      setLoadError(null)
      try {
        const [profileData, projectData, certificationData, skillData, experienceData, educationData, documentsData] = await Promise.all([
          getProfile(),
          getProjects(),
          getCertifications(),
          getSkills(),
          getExperience(),
          getEducation(),
          getDocuments(),
        ])

        setProfile(profileData)
        setProjects(projectData)
        setCertifications(certificationData)
        setSkills(skillData)
        setExperience(experienceData)
        setEducation(educationData)
        setDocuments(documentsData)
      } catch (error) {
        console.error('Unable to load portfolio data:', error)
        setLoadError(error?.response?.data?.error || error?.message || 'Unable to load portfolio data.')
      } finally {
        setIsLoading(false)
      }
    }

    const verifySession = async () => {
      try {
        const adminActive = await verifyAdminSession()
        setIsAdmin(adminActive)
      } finally {
        setAuthChecked(true)
      }
    }

    verifySession()
    loadData()
  }, [])

  useEffect(() => {
    const syncAdminSession = async () => {
      const adminActive = await verifyAdminSession()
      setIsAdmin(adminActive)
      setAuthChecked(true)

      if (!adminActive && window.location.pathname.startsWith('/admin/dashboard')) {
        window.location.replace('/')
      }
    }

    const handlePageShow = () => {
      void syncAdminSession()
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void syncAdminSession()
      }
    }

    window.addEventListener('pageshow', handlePageShow)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      window.removeEventListener('pageshow', handlePageShow)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  useEffect(() => {
    if (!isAdmin) {
      return undefined
    }

    let timeoutId = 0
    let sessionRefreshId = 0
    const resetTimeout = () => {
      window.clearTimeout(timeoutId)
      timeoutId = window.setTimeout(() => {
        void logoutAdmin()
        setIsAdmin(false)
      }, 30 * 60 * 1000)
    }

    const refreshSession = async () => {
      const stillAuthenticated = await verifyAdminSession()
      if (!stillAuthenticated) {
        setIsAdmin(false)
      }
    }

    const events = ['mousemove', 'keydown', 'mousedown', 'touchstart']
    events.forEach((event) => window.addEventListener(event, resetTimeout))
    resetTimeout()
    sessionRefreshId = window.setInterval(() => {
      void refreshSession()
    }, 5 * 60 * 1000)

    return () => {
      window.clearTimeout(timeoutId)
      window.clearInterval(sessionRefreshId)
      events.forEach((event) => window.removeEventListener(event, resetTimeout))
    }
  }, [isAdmin])

  const handleLogin = useCallback(() => {
    setIsAdmin(true)
  }, [])

  const handleLogout = useCallback(async () => {
    await logoutAdmin()
    setIsAdmin(false)
    setAuthChecked(true)
    window.location.replace('/')
  }, [])

  const handleUpdateProfile = useCallback(async (profileUpdates) => {
    const updated = await updateProfile(profileUpdates)
    setProfile(updated)
    return updated
  }, [])

  const handleAddProject = useCallback(async (project) => {
    const newProject = await createProject(project)
    setProjects((current) => [newProject, ...(current || [])])
    return newProject
  }, [])

  const handleDeleteProject = useCallback(async (projectId) => {
    await deleteProject(projectId)
    setProjects((current) => current.filter((item) => String(item.id) !== String(projectId)))
  }, [])

  const handleUpdateProject = useCallback(async (projectId, project) => {
    const updatedProject = await updateProject(projectId, project)
    setProjects((current) => current.map((item) => (String(item.id) === String(projectId) ? updatedProject : item)))
    return updatedProject
  }, [])

  const handleAddCertification = useCallback(async (certification) => {
    const newCertification = await createCertification(certification)
    setCertifications((current) => [newCertification, ...(current || [])])
    return newCertification
  }, [])

  const handleDeleteCertification = useCallback(async (certificationId) => {
    await deleteCertification(certificationId)
    setCertifications((current) => current.filter((item) => String(item.id) !== String(certificationId)))
  }, [])

  const handleUpdateCertification = useCallback(async (certificationId, certification) => {
    const updatedCertification = await updateCertification(certificationId, certification)
    setCertifications((current) => current.map((item) => (String(item.id) === String(certificationId) ? updatedCertification : item)))
    return updatedCertification
  }, [])

  const handleAddSkill = useCallback(async (skill) => {
    const newSkill = await createSkill(skill)
    setSkills((current) => [newSkill, ...(current || [])])
    return newSkill
  }, [])

  const handleDeleteSkill = useCallback(async (skillId) => {
    await deleteSkill(skillId)
    setSkills((current) => current.filter((item) => String(item.id) !== String(skillId)))
  }, [])

  const handleUpdateSkill = useCallback(async (skillId, skill) => {
    const updatedSkill = await updateSkill(skillId, skill)
    setSkills((current) => current.map((item) => (String(item.id) === String(skillId) ? updatedSkill : item)))
    return updatedSkill
  }, [])

  const handleAddExperience = useCallback(async (experienceItem) => {
    const newExperience = await createExperience(experienceItem)
    setExperience((current) => [newExperience, ...(current || [])])
    return newExperience
  }, [])

  const handleUpdateExperience = useCallback(async (experienceId, experienceItem) => {
    const updatedExperience = await updateExperience(experienceId, experienceItem)
    setExperience((current) => current.map((item) => (String(item.id) === String(experienceId) ? updatedExperience : item)))
    return updatedExperience
  }, [])

  const handleDeleteExperience = useCallback(async (experienceId) => {
    await deleteExperience(experienceId)
    setExperience((current) => current.filter((item) => String(item.id) !== String(experienceId)))
  }, [])

  const handleAddEducation = useCallback(async (educationItem) => {
    const newEducation = await createEducation(educationItem)
    setEducation((current) => [newEducation, ...(current || [])])
    return newEducation
  }, [])

  const handleUpdateEducation = useCallback(async (educationId, educationItem) => {
    const updatedEducation = await updateEducation(educationId, educationItem)
    setEducation((current) => current.map((item) => (String(item.id) === String(educationId) ? updatedEducation : item)))
    return updatedEducation
  }, [])

  const handleDeleteEducation = useCallback(async (educationId) => {
    await deleteEducation(educationId)
    setEducation((current) => current.filter((item) => String(item.id) !== String(educationId)))
  }, [])

  if (!profile && isLoading) {
    return (
      <div className="loading-shell">
        <p>Loading portfolio data…</p>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar isAdmin={isAdmin} onLogout={handleLogout} />
        <Routes>
          <Route
            path="/"
            element={
              <PortfolioPage
                profile={profile}
                projects={projects}
                certifications={certifications}
                skills={skills}
                experience={experience}
                education={education}
                documents={documents}
                isLoading={isLoading}
                loadError={loadError}
              />
            }
          />
          <Route path="/admin" element={<AdminLogin onLogin={handleLogin} />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute isAllowed={isAdmin} isChecking={!authChecked}>
                <Admin
                  profile={profile}
                  projects={projects}
                  certifications={certifications}
                  skills={skills}
                  experience={experience}
                  education={education}
                  onUpdateProfile={handleUpdateProfile}
                  onAddProject={handleAddProject}
                  onUpdateProject={handleUpdateProject}
                  onDeleteProject={handleDeleteProject}
                  onAddCertification={handleAddCertification}
                  onUpdateCertification={handleUpdateCertification}
                  onDeleteCertification={handleDeleteCertification}
                  onAddSkill={handleAddSkill}
                  onUpdateSkill={handleUpdateSkill}
                  onDeleteSkill={handleDeleteSkill}
                  onAddExperience={handleAddExperience}
                  onUpdateExperience={handleUpdateExperience}
                  onDeleteExperience={handleDeleteExperience}
                  onAddEducation={handleAddEducation}
                  onUpdateEducation={handleUpdateEducation}
                  onDeleteEducation={handleDeleteEducation}
                  onLogout={handleLogout}
                />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer profile={profile} />
      </div>
    </BrowserRouter>
  )
}

export default App
