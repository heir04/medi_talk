'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Send, Mic, Play, Pause } from 'lucide-react'
import Button from '@/components/ui/Button'
import MessageBubble from './MessageBubble'
import AudioRecorder from './AudioRecorder'
import MockTestingToggle from './MockTestingToggle'
import MockTextSimulator from './MockTextSimulator'
import { apiClient } from '@/hooks/useApi'
import { audioUtils } from '@/lib/audioUtils'
import { textToSpeechUtils } from '@/lib/textToSpeechUtils'

const ChatInterface = ({ session, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMockMode, setIsMockMode] = useState(false);

  console.log('ChatInterface render - session:', session?.id, 'messages count:', messages.length);

  // Debug: Track messages state changes
  useEffect(() => {
    console.log('Messages state changed to:', messages);
  }, [messages]);

  // Load session messages
  useEffect(() => {
    const loadSession = async () => {
      if (!session?.id) {
        setLoading(false);
        return;
      }
      
      // If session already has messages, use them instead of making another API call
      if (session.messages && session.messages.length > 0) {
        console.log('Using messages from session prop:', session.messages);
        setMessages(session.messages);
        setLoading(false);
        return;
      }
      
      // If session is passed but doesn't have messages, still avoid duplicate API call
      // if the session was just loaded (indicated by session having other properties)
      if (session.title || session.date || session.patientName) {
        console.log('Session exists but no messages, initializing empty messages');
        setMessages([]);
        setLoading(false);
        return;
      }
      
      console.log('Loading session from API...');
      const result = await apiClient.get(`/ConversationSession/Get/${session.id}`);
      console.log('Load session result:', result); // Debug log
      if (result.success) {
        console.log('Result.data:', result.data); // Debug log
        console.log('Result.data.data:', result.data.data); // Debug log
        
        // Handle the nested API response structure based on the payload
        let sessionData;
        let messagesData = [];
        
        if (result.data && result.data.data) {
          // Nested structure: result.data.data contains the session
          sessionData = result.data.data;
          console.log('Using nested structure, sessionData:', sessionData); // Debug log
        } else if (result.data) {
          // Flat structure: result.data contains the session
          sessionData = result.data;
          console.log('Using flat structure, sessionData:', sessionData); // Debug log
        }
        
        if (sessionData && sessionData.messages) {
          messagesData = sessionData.messages;
          console.log('Found messages:', messagesData); // Debug log
        } else {
          console.log('No messages found in sessionData:', sessionData); // Debug log
        }
        
        console.log('About to set messages:', messagesData); // Debug log
        setMessages(messagesData);
        console.log('Messages set in state'); // Debug log
      } else {
        console.log('API call failed:', result); // Debug log
      }
      setLoading(false);
    };
    loadSession();
  }, [session?.id]); // Only depend on session.id, not the entire session object

  const handleSendDoctorMessage = async (audioBlob) => {
    const formData = new FormData();
    formData.append('file', audioBlob, 'doctor_message.wav');

    const result = await apiClient.postFormData(`/ConversationSession/CreateDoctorMessage/${session.id}`, formData);

    if (result.success) {
      // According to API doc, response includes audioContent as byte array
      const newMessage = {
        ...result.data,
        audioBlob: result.data.audioContent ? audioUtils.bytesToAudioBlob(result.data.audioContent) : null
      };
      setMessages(prev => [...prev, newMessage]);
    } else {
      console.error('Failed to send doctor message:', result.error || result.data || `HTTP ${result.status}`);
    }
  };

  const handleSendPatientMessage = async (audioBlob) => {
    const formData = new FormData();
    formData.append('file', audioBlob, 'patient_message.wav');

    const result = await apiClient.postFormData(`/ConversationSession/CreatePatientMessage/${session.id}`, formData);

    if (result.success) {
      // According to API doc, response includes audioContent as byte array
      const newMessage = {
        ...result.data,
        audioBlob: result.data.audioContent ? audioUtils.bytesToAudioBlob(result.data.audioContent) : null
      };
      setMessages(prev => [...prev, newMessage]);
    } else {
      console.error('Failed to send patient message:', result.error || result.data || `HTTP ${result.status}`);
    }
  };

  // Mock mode handlers for text input
  const handleSendDoctorText = async (text) => {
    const audioBlob = textToSpeechUtils.textToAudio(text);
    await handleSendDoctorMessage(audioBlob);
  };

  const handleSendPatientText = async (text) => {
    const audioBlob = textToSpeechUtils.textToAudio(text);
    await handleSendPatientMessage(audioBlob);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
          Back to Sessions
        </Button>
        <div>
          <h2 className="text-xl font-bold">{session.name || 'Unnamed Session'}</h2>
          <p className="text-sm text-gray-600">
            Doctor ({(session?.doctorLanguage || 'Unknown').toUpperCase()}) ↔ Patient ({(session?.patientLanguage || 'Unknown').toUpperCase()})
          </p>
        </div>
      </div>

      <div className="flex-1 bg-gray-50 rounded-lg p-4 mb-6 overflow-y-auto max-h-96">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble 
              key={message.id}
              message={message} 
              isDoctor={message.senderType === 'Doctor'} 
            />
          ))
        )}
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-gray-900 mb-2">Doctor Message (English)</h4>
          {isMockMode ? (
            <div className="space-y-3">
              <MockTextSimulator 
                onSendText={handleSendDoctorText} 
                label="Doctor (English)"
              />
              <div className="text-xs text-gray-500 text-center">- OR -</div>
              <AudioRecorder onSendAudio={handleSendDoctorMessage} isMockMode={isMockMode} />
            </div>
          ) : (
            <AudioRecorder onSendAudio={handleSendDoctorMessage} isMockMode={isMockMode} />
          )}
        </div>
        
        <div>
          <h4 className="font-medium text-gray-900 mb-2">
            Patient Message ({session?.patientLanguage?.toUpperCase() || 'YO'})
          </h4>
          {isMockMode ? (
            <div className="space-y-3">
              <MockTextSimulator 
                onSendText={handleSendPatientText} 
                label={`Patient (${session?.patientLanguage?.toUpperCase() || 'YO'})`}
              />
              <div className="text-xs text-gray-500 text-center">- OR -</div>
              <AudioRecorder onSendAudio={handleSendPatientMessage} isMockMode={isMockMode} />
            </div>
          ) : (
            <AudioRecorder onSendAudio={handleSendPatientMessage} isMockMode={isMockMode} />
          )}
        </div>
      </div>
      
      {/* Mock Testing Toggle */}
      <MockTestingToggle onToggle={setIsMockMode} />
    </div>
  )
}

export default ChatInterface