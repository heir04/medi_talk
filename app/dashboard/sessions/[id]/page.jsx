'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import ChatInterface from '@/components/dashboard/ChatInterface'
import { useSessions } from '@/hooks/useSessions'

export default function SessionChatPage() {
  const params = useParams()
  const router = useRouter()
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  const { getSession } = useSessions()

  useEffect(() => {
    const loadSession = async () => {
      if (!params.id) {
        setError('Session ID not provided')
        setLoading(false)
        return
      }

      try {
        const result = await getSession(params.id)
        console.log('Get session result:', result); // Debug log
        if (result.success) {
          // Handle nested data structure
          const sessionData = result.data.data || result.data;
          console.log('Extracted session data:', sessionData); // Debug log
          setSession(sessionData)
        } else {
          setError(result.message || 'Failed to load session')
        }
      } catch (err) {
        setError('Failed to load session')
      } finally {
        setLoading(false)
      }
    }

    loadSession()
  }, [params.id]) // Remove getSession from dependencies since it's now stable with useCallback

  const handleBack = () => {
    router.push('/dashboard/sessions')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={handleBack}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Sessions
          </button>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Session Not Found</h2>
          <p className="text-gray-600 mb-4">The requested session could not be found.</p>
          <button 
            onClick={handleBack}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Sessions
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen">
      <ChatInterface 
        session={session} 
        onBack={handleBack}
      />
    </div>
  )
}
