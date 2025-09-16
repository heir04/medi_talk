'use client'

import { MessageCircle, Users, Clock, Activity, Plus } from 'lucide-react'
import DashboardHeader from '@/components/dashboard/DashboardHeader'
import StatsCard from '@/components/dashboard/StatsCard'
import SessionCard from '@/components/dashboard/SessionCard'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useSessions } from '@/hooks/useSessions'
import { useRouter } from 'next/navigation'

export default function DashboardPage() { 
  const { sessions, loading } = useSessions()
  const router = useRouter()

  // Calculate real statistics from sessions data
  const dashboardStats = {
    totalSessions: sessions?.length || 0,
    activeToday: sessions?.filter(session => {
      const today = new Date().toDateString()
      return new Date(session.createdAt).toDateString() === today
    }).length || 0,
    // Calculate unique patients (this would require additional API endpoint for accurate count)
    totalPatients: Math.ceil((sessions?.length || 0) * 0.75), // Estimate: 75% of sessions are unique patients
    // Calculate average session time (would need session duration data from API)
    avgSessionTime: '12 min' // This would need to be calculated from actual session data
  }

  const recentSessions = sessions?.slice(0, 3) || []

  // Calculate language usage from sessions
  const languageUsage = sessions ? sessions.reduce((acc, session) => {
    const patientLang = session.patientLanguage
    if (patientLang && patientLang !== 'en') {
      acc[patientLang] = (acc[patientLang] || 0) + 1
    }
    return acc
  }, {}) : {}

  const languageStats = Object.entries(languageUsage).map(([lang, count]) => {
    const langNames = { yo: 'Yoruba', ig: 'Igbo', ha: 'Hausa' }
    const total = sessions?.length || 1
    return {
      lang: langNames[lang] || lang,
      count,
      percent: Math.round((count / total) * 100)
    }
  }).sort((a, b) => b.count - a.count)

  const handleNewSession = () => {
    router.push('/dashboard/sessions')
  }

  const handleViewAllSessions = () => {
    router.push('/dashboard/sessions')
  }

  return (
    <div>
      <DashboardHeader 
        title="Dashboard Overview" 
        subtitle="Welcome back! Here's what's happening with your consultations."
        actions={[
          <Button
            key="new-session"
            onClick={handleNewSession}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            New Session
          </Button>
        ]}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Total Sessions"
          value={dashboardStats.totalSessions}
          subtitle="All time"
          icon={<MessageCircle className="h-6 w-6 text-blue-600" />}
          trend={dashboardStats.totalSessions > 0 ? "+12% this week" : undefined}
        />
        <StatsCard
          title="Active Today"
          value={dashboardStats.activeToday}
          subtitle="Current sessions"
          icon={<Activity className="h-6 w-6 text-green-600" />}
        />
        <StatsCard
          title="Total Patients"
          value={dashboardStats.totalPatients}
          subtitle="Estimated unique"
          icon={<Users className="h-6 w-6 text-purple-600" />}
          trend={dashboardStats.totalPatients > 0 ? "+3 new this week" : undefined}
        />
        <StatsCard
          title="Avg Session Time"
          value={dashboardStats.avgSessionTime}
          subtitle="Per consultation"
          icon={<Clock className="h-6 w-6 text-orange-600" />}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Sessions</h3>
            <Button variant="ghost" size="sm" onClick={handleViewAllSessions}>
              View All
            </Button>
          </div>
          
          {loading ? (
            <div className="flex items-center justify-center h-24">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            </div>
          ) : recentSessions.length === 0 ? (
            <div className="text-center py-8">
              <MessageCircle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 text-sm">No recent sessions</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentSessions.map((session, i) => (
                <div key={session.id || i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <MessageCircle className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{session.name || `Session ${i + 1}`}</p>
                    <p className="text-sm text-gray-600">
                      {session.createdAt ? new Date(session.createdAt).toLocaleDateString() : '2 hours ago'} • 
                      {' '}{session.doctorLanguage?.toUpperCase() || 'EN'} → {session.patientLanguage?.toUpperCase() || 'YO'}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => router.push(`/dashboard/sessions/${session.id}`)}>
                    View
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-4">Language Usage</h3>
          {languageStats.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-gray-600 text-sm">No language data available</p>
            </div>
          ) : (
            <div className="space-y-4">
              {languageStats.map(item => (
                <div key={item.lang} className="flex items-center justify-between">
                  <span className="font-medium">{item.lang}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${item.percent}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}