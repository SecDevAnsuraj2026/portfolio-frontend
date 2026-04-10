function getApiOrigin() {
  const apiBase = import.meta.env.VITE_API_BASE_URL

  if (typeof apiBase === 'string' && /^https?:\/\//i.test(apiBase)) {
    try {
      return new URL(apiBase).origin
    } catch {
      return ''
    }
  }

  return ''
}

export function resolveMediaUrl(value) {
  if (!value || value === 'N/A') {
    return ''
  }

  if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:')) {
    return value
  }

  if (value.startsWith('/')) {
    return `${getApiOrigin()}${value}`
  }

  return value
}
