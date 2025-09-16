'use client'

import { useState, useEffect } from 'react'
import { Download, Calendar, BarChart3, FileText, Filter } from 'lucide-react'
import DashboardHeader from '@/components/dashboard/DashboardHeader'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useSessions } from '@/hooks/useSessions'

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState('last30')
  const [reportType, setReportType] = useState('all')
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)
  
  const { sessions } = useSessions()

  // Calculate real statistics from sessions data
  const dashboardStats = {
    totalSessions: sessions?.length || 0,
    patientsServed: Math.ceil((sessions?.length || 0) * 0.75), // Estimate: 75% unique patients
    avgSessionTime: '12m', // Would need session duration data from API
    successRate: '94%' // Would need success metrics from API
  }

  useEffect(() => {
    // Note: API documentation doesn't include reports endpoints
    // Using mock data until Reports API is implemented
    const mockReports = [
      {
        id: 1,
        name: 'Monthly Session Summary',
        type: 'session_summary',
        date: '2024-01-15',
        generatedAt: '2024-01-15T10:30:00Z',
        size: '2.3 MB',
        status: 'completed',
        sessions: 45,
        patients: 38
      },
      {
        id: 2,
        name: 'Patient Language Analysis',
        type: 'language_analytics',
        date: '2024-01-10',
        generatedAt: '2024-01-10T14:20:00Z',
        size: '1.8 MB',
        status: 'completed',
        sessions: 32,
        patients: 28
      },
      {
        id: 3,
        name: 'Translation Accuracy Report',
        type: 'patient_insights',
        date: '2024-01-05',
        generatedAt: '2024-01-05T09:15:00Z',
        size: '3.1 MB',
        status: 'completed',
        sessions: 67,
        patients: 52
      }
    ]
    
    setReports(mockReports)
    setLoading(false)
  }, [dateRange, reportType])

  const handleGenerateReport = async () => {
    setGenerating(true)
    // Note: This would need a reports API endpoint
    // Simulating report generation for now
    setTimeout(() => {
      const newReport = {
        id: Date.now(),
        name: `Generated Report ${new Date().toLocaleDateString()}`,
        type: reportType,
        date: new Date().toISOString().split('T')[0],
        generatedAt: new Date().toISOString(),
        size: '1.5 MB',
        status: 'completed',
        sessions: Math.floor(Math.random() * 50) + 10,
        patients: Math.floor(Math.random() * 40) + 8
      }
      setReports(prev => [newReport, ...prev])
      setGenerating(false)
    }, 2000)
  }

  const handleDownload = (report) => {
    // Simulate download
    const link = document.createElement('a')
    link.href = '#'
    link.download = `${report.name}.pdf`
    link.click()
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getReportTypeLabel = (type) => {
    const types = {
      'all': 'All Reports',
      'session_summary': 'Session Summary',
      'language_analytics': 'Language Analytics',
      'patient_insights': 'Patient Insights'
    }
    return types[type] || type
  }

  return (
    <div>
      <DashboardHeader 
        title="Reports & Analytics" 
        subtitle="Generate and download detailed reports of your consultations"
        actions={[
          <Button
            key="generate"
            onClick={handleGenerateReport}
            disabled={generating}
            className="flex items-center gap-2"
          >
            {generating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Generating...
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" />
                Generate Report
              </>
            )}
          </Button>
        ]}
      />

      {/* Filters */}
      <Card className="mb-6">
        <div className="flex items-center gap-4">
          <Filter className="h-5 w-5 text-gray-400" />
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date Range
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="last7">Last 7 days</option>
                <option value="last30">Last 30 days</option>
                <option value="last90">Last 3 months</option>
                <option value="last365">Last year</option>
                <option value="custom">Custom range</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Report Type
              </label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Reports</option>
                <option value="session_summary">Session Summary</option>
                <option value="language_analytics">Language Analytics</option>
                <option value="patient_insights">Patient Insights</option>
              </select>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Sessions</p>
              <p className="text-3xl font-bold text-gray-900">{dashboardStats.totalSessions}</p>
            </div>
            <BarChart3 className="h-8 w-8 text-blue-600" />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Patients Served</p>
              <p className="text-3xl font-bold text-gray-900">{dashboardStats.patientsServed}</p>
            </div>
            <Calendar className="h-8 w-8 text-green-600" />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Session Time</p>
              <p className="text-3xl font-bold text-gray-900">{dashboardStats.avgSessionTime}</p>
            </div>
            <FileText className="h-8 w-8 text-purple-600" />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-3xl font-bold text-gray-900">{dashboardStats.successRate}</p>
            </div>
            <BarChart3 className="h-8 w-8 text-orange-600" />
          </div>
        </Card>
      </div>

      {/* Reports List */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Available Reports</h3>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {reports.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Reports Available</h3>
                <p className="text-gray-600">
                  Generate your first report using the button above.
                </p>
              </div>
            ) : (
              reports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{report.name}</h4>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                      <span>{getReportTypeLabel(report.type)}</span>
                      <span>•</span>
                      <span>{formatDate(report.generatedAt)}</span>
                      <span>•</span>
                      <span>{report.size}</span>
                      <span>•</span>
                      <span>{report.sessions} sessions, {report.patients} patients</span>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleDownload(report)}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                </div>
              ))
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
