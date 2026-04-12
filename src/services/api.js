import axios from 'axios'
import { clearAdminAuthState, getAdminToken } from './adminAuthStorage.js'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000, // Increased to 30s for file uploads to Cloudinary
  withCredentials: true,
})

// Request interceptor: Set longer timeout for upload endpoints
api.interceptors.request.use(
  (config) => {
    const uploadEndpoints = ['/upload', '/documents/upload', '/projects', '/certifications']
    const isUploadRequest = uploadEndpoints.some(endpoint => config.url?.includes(endpoint))
    const adminToken = getAdminToken()
    
    if (isUploadRequest) {
      config.timeout = 60000 // 60 seconds for uploads
    }

    if (adminToken) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${adminToken}`,
      }
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle timeout errors specifically
    if (error.code === 'ECONNABORTED') {
      error.message = 'Request timeout. File upload took too long. Please check your internet connection and try again.'
    }
    
    if (error.response?.status === 401) {
      clearAdminAuthState()

      const requestUrl = error.config?.url || ''
      const isAdminDashboard = typeof window !== 'undefined' && window.location.pathname.startsWith('/admin/dashboard')
      const isPassiveSessionCheck = requestUrl.includes('/admin/session')
      const isLoginRequest = requestUrl.includes('/admin/login')

      if (isAdminDashboard && !isPassiveSessionCheck && !isLoginRequest) {
        window.location.href = '/admin'
      }
    }
    return Promise.reject(error)
  },
)

function safeList(result, key) {
  return Array.isArray(result?.data?.[key]) ? result.data[key] : []
}

function appendFormValue(formData, key, value) {
  if (value === undefined || value === null) {
    return
  }

  if (typeof File !== 'undefined' && value instanceof File) {
    formData.append(key, value)
    return
  }

  if (Array.isArray(value)) {
    formData.append(key, value.join(', '))
    return
  }

  if (typeof value === 'string' && value.trim() === '') {
    return
  }

  formData.append(key, value)
}

function buildImagePayload(payload, entityType) {
  const formData = new FormData()

  Object.entries(payload || {}).forEach(([key, value]) => {
    if (key === 'imageFile') {
      appendFormValue(formData, 'image', value)
      return
    }

    appendFormValue(formData, key, value)
  })

  const nameField = entityType === 'project' ? 'project_name' : 'certification_name'
  appendFormValue(formData, nameField, payload?.title)
  return formData
}

export async function getProfile() {
  const { data } = await api.get('/profile')
  return data.profile
}

export async function updateProfile(profile) {
  const { data } = await api.put('/profile', profile)
  return data.profile
}

export async function getProjects() {
  const result = await api.get('/projects')
  return safeList(result, 'projects')
}

export async function createProject(project) {
  const { data } = await api.post('/projects', buildImagePayload(project, 'project'))
  return data.project
}

export async function updateProject(projectId, project) {
  const { data } = await api.put(`/projects/${projectId}`, buildImagePayload(project, 'project'))
  return data.project
}

export async function deleteProject(projectId) {
  const { data } = await api.delete(`/projects/${projectId}`)
  return data.project
}

export async function getCertifications() {
  const result = await api.get('/certifications')
  return safeList(result, 'certifications')
}

export async function createCertification(certification) {
  const { data } = await api.post('/certifications', buildImagePayload(certification, 'certification'))
  return data.certification
}

export async function updateCertification(certificationId, certification) {
  const { data } = await api.put(`/certifications/${certificationId}`, buildImagePayload(certification, 'certification'))
  return data.certification
}

export async function deleteCertification(certificationId) {
  const { data } = await api.delete(`/certifications/${certificationId}`)
  return data.certification
}

export async function getSkills() {
  const result = await api.get('/skills')
  return safeList(result, 'skills')
}

export async function createSkill(skill) {
  const { data } = await api.post('/skills', skill)
  return data.skill
}

export async function updateSkill(skillId, skill) {
  const { data } = await api.put(`/skills/${skillId}`, skill)
  return data.skill
}

export async function deleteSkill(skillId) {
  const { data } = await api.delete(`/skills/${skillId}`)
  return data.skill
}

export async function getExperience() {
  const result = await api.get('/experience')
  return safeList(result, 'experience')
}

export async function createExperience(experience) {
  const { data } = await api.post('/experience', experience)
  return data.experience
}

export async function updateExperience(experienceId, experience) {
  const { data } = await api.put(`/experience/${experienceId}`, experience)
  return data.experience
}

export async function deleteExperience(experienceId) {
  const { data } = await api.delete(`/experience/${experienceId}`)
  return data.experience
}

export async function getEducation() {
  const result = await api.get('/education')
  return safeList(result, 'education')
}

export async function createEducation(education) {
  const { data } = await api.post('/education', education)
  return data.education
}

export async function updateEducation(educationId, education) {
  const { data } = await api.put(`/education/${educationId}`, education)
  return data.education
}

export async function deleteEducation(educationId) {
  const { data } = await api.delete(`/education/${educationId}`)
  return data.education
}

export async function getDocuments() {
  const result = await api.get('/documents')
  return safeList(result, 'data')
}

export async function getDocumentByType(type) {
  const { data } = await api.get(`/documents/${type}`)
  return data.data
}

export async function uploadDocument(type, documentFile) {
  const formData = new FormData()
  formData.append('type', type)
  formData.append('document', documentFile)
  const { data } = await api.post('/documents/upload', formData)
  return data
}

export async function deleteDocument(type) {
  const { data } = await api.delete(`/documents/${type}`)
  return data
}

export async function downloadDocument(type) {
  try {
    const response = await api.get(`/documents/download/${type}`, {
      responseType: 'blob',
    })
    
    // Check if response is actually a blob or JSON error
    if (response.headers['content-type']?.includes('application/json')) {
      // Parse JSON error response
      const text = await response.data.text()
      const errorData = JSON.parse(text)
      throw new Error(errorData.message || 'Failed to download document')
    }
    
    return response.data
  } catch (error) {
    // Handle axios errors
    if (error.response?.data instanceof Blob) {
      try {
        const text = await error.response.data.text()
        const errorData = JSON.parse(text)
        throw new Error(errorData.message || 'Failed to download document')
      } catch (parseError) {
        throw new Error('Download failed: ' + error.message)
      }
    }
    throw error
  }
}

export default api
