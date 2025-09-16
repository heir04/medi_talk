'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, MessageCircle, Calendar, Search } from 'lucide-react'
import DashboardHeader from '@/components/dashboard/DashboardHeader'
import SessionCard from '@/components/dashboard/SessionCard'
import ChatInterface from '@/components/dashboard/ChatInterface'
import MockTestingToggle from '@/components/dashboard/MockTestingToggle'
import Button from '@/components/ui/Button'
import { useSessions } from '@/hooks/useSessions'
import { useAuth } from '@/app/contexts/AuthContext'

// New Session Modal Component
const NewSessionModal = ({ isOpen, onClose, onCreateSession }) => {
  const [sessionName, setSessionName] = useState('')
  const [doctorLanguage, setDoctorLanguage] = useState('en')
  const [patientLanguage, setPatientLanguage] = useState('yo')
  const [creating, setCreating] = useState(false)

  const handleCreate = async () => {
    if (!sessionName.trim()) return
    
    setCreating(true)
    await onCreateSession({
      name: sessionName,
      doctorLanguage,
      patientLanguage
    })
    setCreating(false)
    onClose()
    setSessionName('')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 backdrop-blur bg-white/30 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
        <h3 className="text-xl font-semibold mb-4">Create New Session</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Session Name
            </label>
            <input
              type="text"
              value={sessionName}
              onChange={(e) => setSessionName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Patient consultation session"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Doctor Language
              </label>
              <select
                value={doctorLanguage}
                onChange={(e) => setDoctorLanguage(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="en">English</option>
                <option value="yo">Yoruba</option>
                <option value="ig">Igbo</option>
                <option value="ha">Hausa</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Patient Language
              </label>
              <select
                value={patientLanguage}
                onChange={(e) => setPatientLanguage(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="en">English</option>
                <option value="yo">Yoruba</option>
                <option value="ig">Igbo</option>
                <option value="ha">Hausa</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 mt-6">
          <Button
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreate}
            disabled={creating || !sessionName.trim()}
            className="flex-1"
          >
            {creating ? 'Creating...' : 'Create Session'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function SessionsPage() {
  const router = useRouter()
  const { user, isLoading: authLoading } = useAuth()
  const [showNewSessionModal, setShowNewSessionModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [isMockMode, setIsMockMode] = useState(false)
  
  const { 
    sessions, 
    loading, 
    error, 
    fetchSessions, 
    createSession 
  } = useSessions()

  // Check authentication
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [user, authLoading, router])

  // Note: useSessions hook already calls fetchSessions on mount, 
  // so we don't need to call it again here
  // useEffect(() => {
  //   fetchSessions()
  // }, [fetchSessions])

  const handleCreateSession = async (sessionData) => {
    const result = await createSession(sessionData)
    console.log('Create session result:', result) // Debug log
    if (!result.success) {
      alert(`Failed to create session: ${result.error || 'Unknown error'}`)
    } else {
      // Redirect to the newly created session
      // Check both possible locations for the session ID
      const sessionId = result.data?.data?.id || result.data?.id
      console.log('Session data:', result.data) // Debug log
      console.log('Extracted session ID:', sessionId) // Debug log
      if (sessionId) {
        console.log('Redirecting to session:', sessionId) // Debug log
        router.push(`/dashboard/sessions/${sessionId}`)
      } else {
        console.log('No session ID found in response, checking alternative fields:', result.data) // Debug log
        alert('Session created successfully!')
      }
    }
    setShowNewSessionModal(false)
  }

  const filteredSessions = (sessions || []).filter(session =>
    session.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    session.patientLanguage?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <DashboardHeader 
        title="Conversation Sessions" 
        subtitle="Manage your patient conversations and consultations"
        actions={[
          <Button
            key="refresh"
            variant="secondary"
            onClick={fetchSessions}
            className="flex items-center gap-2"
          >
            Refresh
          </Button>,
          <Button
            key="new-session"
            onClick={() => setShowNewSessionModal(true)}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            New Session
          </Button>
        ]}
      />

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search sessions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-600">{error}</p>
        </div>
      ) : (
        <>
          {/* Debug information
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800 text-sm">
              Debug: Found {sessions?.length || 0} sessions. Loading: {loading.toString()}. Error: {error || 'none'}
            </p>
            <p className="text-yellow-800 text-sm">
              User: {user ? `${user.email} (ID: ${user.id})` : 'Not logged in'}. Auth Loading: {authLoading.toString()}
            </p>
            <p className="text-yellow-800 text-sm">
              Token: {typeof window !== 'undefined' && localStorage.getItem('auth-token') ? 'Present' : 'Missing'}
            </p>
          </div> */}
          
          <div className="grid gap-4">
            {filteredSessions.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No sessions found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm ? 'No sessions match your search.' : 'Get started by creating your first session.'}
              </p>
              {!searchTerm && (
                <Button onClick={() => setShowNewSessionModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Session
                </Button>
              )}
            </div>
          ) : (
            filteredSessions.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                onSelect={() => {
                  console.log('Session clicked:', session.id) // Debug log
                  router.push(`/dashboard/sessions/${session.id}`)
                }}
              />
            ))
          )}
          </div>
        </>
      )}

      <NewSessionModal
        isOpen={showNewSessionModal}
        onClose={() => setShowNewSessionModal(false)}
        onCreateSession={handleCreateSession}
      />
      
      {/* Mock Testing Toggle - only show on sessions list page */}
      <MockTestingToggle onToggle={setIsMockMode} />
    </div>
  )
}
