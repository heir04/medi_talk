'use client'

import { useState, useEffect } from 'react'
import { User, Mail, Globe, Edit3, Save, X } from 'lucide-react'
import DashboardHeader from '@/components/dashboard/DashboardHeader'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useAuth } from '@/app/contexts/AuthContext'
import { apiClient } from '@/hooks/useApi'

export default function ProfilePage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [tempProfile, setTempProfile] = useState(null)

  // Fetch profile data from API
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.id) return;
      
      try {
        setLoading(true);
        setError(null);
        
        const response = await apiClient.get(`/Doctor/Get/${user.id}`);
        
        if (response.success && response.data) {
          const doctorData = response.data.data || response.data;
          
          const profileData = {
            fullName: doctorData.fullName || '',
            email: doctorData.email || '',
            specialty: doctorData.specialty || 'Not specified',
            preferredLanguage: doctorData.preferredLanguage || 'en'
          };
          
          setProfile(profileData);
          setTempProfile(profileData);
        } else {
          setError('Failed to load profile data');
        }
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.id, user?.email]);

  useEffect(() => {
    if (profile) {
      setTempProfile(profile);
    }
  }, [profile]);

  const handleEdit = () => {
    setEditing(true)
    setTempProfile(profile)
  }

  const handleCancel = () => {
    setEditing(false)
    setTempProfile(profile)
  }

  const handleSave = async () => {
    if (!user?.id) return;
    
    setSaving(true)
    
    try {
      // Map profile structure back to API format - only include available fields
      const updateData = {
        fullName: tempProfile.fullName,
        email: tempProfile.email,
        specialty: tempProfile.specialty,
        preferredLanguage: tempProfile.preferredLanguage
      };
      
      const response = await apiClient.put(`/Doctor/${user.id}`, updateData);
      
      if (response.success) {
        setProfile(tempProfile);
        setEditing(false);
      } else {
        setError('Failed to update profile');
      }
    } catch (err) {
      console.error('Error updating profile:', err);
      setError('Failed to update profile');
    } finally {
      setSaving(false);
    }
  }

  const handleChange = (field, value) => {
    setTempProfile(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'yo', name: 'Yoruba' },
    { code: 'ig', name: 'Igbo' },
    { code: 'ha', name: 'Hausa' }
  ]

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to load profile</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  // Show message if no profile data
  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No profile found</h2>
          <p className="text-gray-600">Unable to load profile data.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Error alert */}
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">{error}</p>
        </div>
      )}
      
      <DashboardHeader 
        title="Profile" 
        subtitle="Manage your professional information"
        actions={[
          !editing ? (
            <Button
              key="edit"
              onClick={handleEdit}
              variant="secondary"
              className="flex items-center gap-2"
            >
              <Edit3 className="h-4 w-4" />
              Edit Profile
            </Button>
          ) : (
            <div key="edit-actions" className="flex gap-2">
              <Button
                onClick={handleCancel}
                variant="secondary"
                className="flex items-center gap-2"
              >
                <X className="h-4 w-4" />
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          )
        ]}
      />

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Overview */}
        <Card>
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <User className="h-12 w-12 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {editing ? (
                  <input
                    type="text"
                    value={tempProfile?.fullName || ''}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ) : (
                  profile?.fullName || 'Loading...'
                )}
              </h2>
              <p className="text-gray-600 mb-4">
                {editing ? (
                  <input
                    type="text"
                    value={tempProfile?.specialty || ''}
                    onChange={(e) => handleChange('specialty', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ) : (
                  profile?.specialty || 'Loading...'
                )}
              </p>
            </div>
          </div>
        </Card>

        {/* Contact Information */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-gray-400" />
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              {editing ? (
                <input
                  type="email"
                  value={tempProfile?.email || ''}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-900">{profile?.email || 'Loading...'}</p>
              )}
            </div>
          </div>
        </Card>

        {/* Professional Information */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Information</h3>
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-gray-400" />
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Language</label>
              {editing ? (
                <select
                  value={tempProfile?.preferredLanguage || 'en'}
                  onChange={(e) => handleChange('preferredLanguage', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>{lang.name}</option>
                  ))}
                </select>
              ) : (
                <p className="text-gray-900">
                  {languages.find(lang => lang.code === profile?.preferredLanguage)?.name || 'Loading...'}
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* Statistics */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">24</div>
              <p className="text-gray-600">Total Sessions</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">18</div>
              <p className="text-gray-600">Patients Helped</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">12 min</div>
              <p className="text-gray-600">Avg Session Time</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
