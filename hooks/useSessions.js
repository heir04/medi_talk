import { useState, useEffect, useCallback } from 'react'
import { apiClient } from './useApi'

export const useSessions = () => {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchSessions = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      console.log('Fetching sessions...') // Debug log
      const result = await apiClient.get('/ConversationSession/GetDoctorSessions')
      console.log('Fetch sessions result:', result) // Debug log
      if (result.success) {
        // The API returns data in result.data.data format
        const sessionsData = result.data.data || []
        console.log('Sessions data:', sessionsData) // Debug log
        setSessions(Array.isArray(sessionsData) ? sessionsData : [])
      } else {
        console.log('Fetch sessions failed:', result) // Debug log
        setError(result.data?.message || 'Failed to fetch sessions')
        setSessions([]) // Reset to empty array on error
      }
    } catch (err) {
      console.error('Fetch sessions error:', err) // Debug log
      setError('Failed to fetch sessions')
      setSessions([]) // Reset to empty array on error
    } finally {
      setLoading(false)
    }
  }, []) // Empty dependency array since this function doesn't depend on any values

  const getSession = useCallback(async (sessionId) => {
    try {
      const result = await apiClient.get(`/ConversationSession/Get/${sessionId}`)
      return result
    } catch (err) {
      return { success: false, error: err.message }
    }
  }, []) // Empty dependency array since this function doesn't depend on any values

  // Create a new conversation session
  const createSession = useCallback(async (sessionData) => {
    try {
      console.log('Creating session with data:', sessionData) // Debug log
      const result = await apiClient.post('/ConversationSession/Create', sessionData)
      console.log('Create session API result:', result) // Debug log
      if (result.success) {
        // Refresh sessions list after creating a new one
        await fetchSessions()
      }
      return result
    } catch (err) {
      console.error('Create session error:', err) // Debug log
      return { success: false, error: err.message }
    }
  }, [fetchSessions])

  const sendDoctorMessage = async (sessionId, audioFile) => {
    try {
      const formData = new FormData()
      formData.append('file', audioFile, 'doctor_message.wav')
      
      const result = await apiClient.postFormData(
        `/ConversationSession/CreateDoctorMessage/${sessionId}`,
        formData
      )
      return result
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  const sendPatientMessage = async (sessionId, audioFile) => {
    try {
      const formData = new FormData()
      formData.append('file', audioFile, 'patient_message.wav')
      
      const result = await apiClient.postFormData(
        `/ConversationSession/CreatePatientMessage/${sessionId}`,
        formData
      )
      return result
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  const getSessionMessages = async (sessionId) => {
    try {
      const result = await apiClient.get(`/ConversationSession/GetMessages/${sessionId}`)
      return result
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  useEffect(() => {
    fetchSessions()
  }, [])

  return {
    sessions,
    loading,
    error,
    fetchSessions,
    getSession,
    createSession,
    sendDoctorMessage,
    sendPatientMessage,
    getSessionMessages
  }
}
