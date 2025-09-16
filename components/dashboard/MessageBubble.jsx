'use client'

import { useState, useEffect, useRef } from 'react'
import { Play, Pause } from 'lucide-react'
import Button from '@/components/ui/Button'
import { audioUtils } from '@/lib/audioUtils'

const MessageBubble = ({ message, isDoctor = true }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlayback = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    // Handle audio content from byte array (according to API documentation)
    if ((message.audioContent || message.audioBlob) && audioRef.current) {
      if (message.audioBlob) {
        // Audio already converted to blob
        audioRef.current.src = URL.createObjectURL(message.audioBlob);
      } else if (message.audioContent) {
        // Convert byte array to audio URL
        audioRef.current.src = audioUtils.bytesToAudioUrl(message.audioContent);
      }
      
      audioRef.current.onended = () => setIsPlaying(false);
      
      // Cleanup function
      return () => {
        if (audioRef.current && audioRef.current.src) {
          URL.revokeObjectURL(audioRef.current.src);
        }
      };
    }
  }, [message.audioContent, message.audioBlob]);

  return (
    <div className={`flex ${isDoctor ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-md px-4 py-3 rounded-lg ${
        isDoctor ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'
      }`}>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold">
            {isDoctor ? 'Doctor' : 'Patient'} ({isDoctor ? 'English' : 'Yoruba'})
          </span>
          {(message.audioContent || message.audioBlob) && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={togglePlayback}
              className={isDoctor ? 'text-white hover:bg-blue-700' : 'text-gray-600 hover:bg-gray-200'}
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </Button>
          )}
        </div>
        
        <p className="text-sm mb-2">{message.originalText}</p>
        
        {message.translatedText && message.translatedText !== message.originalText && (
          <div className={`text-xs p-2 rounded ${
            isDoctor ? 'bg-blue-700 bg-opacity-50' : 'bg-gray-200'
          }`}>
            <strong>Translation:</strong> {message.translatedText}
          </div>
        )}
        
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs opacity-75">
            {new Date(message.sentAt).toLocaleTimeString()}
          </span>
          {message.symptoms && message.symptoms.length > 0 && (
            <div className="flex items-center gap-1">
              <Bot className="h-3 w-3" />
              <span className="text-xs">Symptoms detected</span>
            </div>
          )}
        </div>
        
        <audio ref={audioRef} style={{ display: 'none' }} />
      </div>
    </div>
  )
}

export default MessageBubble