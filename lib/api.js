const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api'

export const apiClient = {
  get: async (endpoint) => {
    const token = localStorage.getItem('auth-token')
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` })
      }
    })
    return await response.json()
  },

  post: async (endpoint, data) => {
    const token = localStorage.getItem('auth-token')
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` })
      },
      body: JSON.stringify(data)
    })
    return await response.json()
  },

  postFormData: async (endpoint, formData) => {
    const token = localStorage.getItem('auth-token')
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` })
      },
      body: formData
    })
    return await response.json()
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
    return await response.json()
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
    return await response.json()
  }
}