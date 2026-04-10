import portfolioData from '../data/portfolioData.js'

const STORAGE_KEY = 'portfolioAppData'
const STORAGE_VERSION = 1

function readPortfolioStorage() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (stored && stored.version === STORAGE_VERSION) {
      return stored
    }
  } catch {
    // Fall back to initial data
  }

  return null
}

function writePortfolioStorage(payload) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  return payload
}

export function loadPortfolioData() {
  const stored = readPortfolioStorage()

  if (stored) {
    return stored
  }

  const initialState = {
    version: STORAGE_VERSION,
    ...portfolioData,
  }

  return writePortfolioStorage(initialState)
}

function createItem(collection, item) {
  const current = loadPortfolioData()
  const entry = {
    ...item,
    id: `${collection}-${Date.now()}`,
  }

  const updated = {
    ...current,
    [collection]: [entry, ...(current[collection] || [])],
  }

  writePortfolioStorage(updated)
  return entry
}

export function addProject(project) {
  return createItem('projects', project)
}

export function addSkill(skill) {
  return createItem('skills', skill)
}
