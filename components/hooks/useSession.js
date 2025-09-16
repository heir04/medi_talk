// hooks/useSessions.js - Sessions management hook
import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api'

export const useSessions = () => {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchSessions = async () => {
    try {
      setLoading(true)
      const result = await apiClient.get('/ConversationSession/GetDoctorSessions')
      if (result.success) {
        setSessions(result.data)
      } else {
        setError(result.message)
      }
    } catch (err) {
      setError('Failed to fetch sessions')
    } finally {
      setLoading(false)
    }
  }

  const getSession = async (sessionId) => {
    try {
      const result = await apiClient.get(`/ConversationSession/Get/${sessionId}`)
      return result
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

  const createSession = async (sessionData) => {
    try {
      const result = await apiClient.post('/ConversationSession/Create', sessionData)
      if (result.success) {
        await fetchSessions() // Refresh sessions list
      }
      return result
    } catch (err) {
      return { success: false, error: err.message }
    }
  }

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
    sendPatientMessage
  }
}
