// API utility functions
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api'

export const apiClient = {
  get: async (endpoint) => {
    const token = localStorage.getItem('auth-token')
    console.log('API GET request to:', `${API_BASE_URL}${endpoint}`) // Debug log
    console.log('Using token:', token ? 'Token present' : 'No token') // Debug log
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` })
      }
    })
    const data = await response.json()
    console.log('API GET response:', { success: response.ok, data, status: response.status }) // Debug log
    return { success: response.ok, data, status: response.status }
  },

  post: async (endpoint, data) => {
    const token = localStorage.getItem('auth-token')
    console.log('API POST request to:', `${API_BASE_URL}${endpoint}`) // Debug log
    console.log('POST data:', data) // Debug log
    console.log('Using token:', token ? 'Token present' : 'No token') // Debug log
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` })
      },
      body: JSON.stringify(data)
    })
    const responseData = await response.json()
    console.log('API POST response:', { success: response.ok, data: responseData, status: response.status }) // Debug log
    return { success: response.ok, data: responseData, status: response.status }
  },

  postFormData: async (endpoint, formData) => {
    try {
      const token = localStorage.getItem('auth-token')
      console.log('API postFormData request to:', `${API_BASE_URL}${endpoint}`) // Debug log
      console.log('Using token:', token ? 'Token present' : 'No token') // Debug log
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: formData
      })
      const data = await response.json()
      console.log('API postFormData response:', { success: response.ok, data, status: response.status }) // Debug log
      return { success: response.ok, data, status: response.status, error: !response.ok ? data : null }
    } catch (error) {
      console.error('API postFormData error:', error) // Debug log
      return { success: false, data: null, status: 0, error: error.message }
    }
  },

  put: async (endpoint, data) => {
    const token = localStorage.getItem('auth-token')
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` })
      },
      body: JSON.stringify(data)
    })
    const responseData = await response.json()
    return { success: response.ok, data: responseData, status: response.status }
  },

  delete: async (endpoint) => {
    const token = localStorage.getItem('auth-token')
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` })
      }
    })
    const data = await response.json()
    return { success: response.ok, data, status: response.status }
  }
}

// API hook for common API operations
export const useApi = () => {
  const apiCall = async (endpoint, options = {}) => {
    const token = localStorage.getItem('auth-token')
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers
      })
      const data = await response.json()
      return { success: response.ok, data, status: response.status }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  return { apiCall }
}
