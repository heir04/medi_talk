'use client'

import { useState, useRef, useEffect } from 'react'
import { Mic, MicOff, Play, Pause, Send, RotateCcw, PlayCircle, PauseCircle, TestTube } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useAudio } from '@/components/hooks/useAudio'
import { useMockAudio } from '@/components/hooks/useMockAudio'

const AudioRecorder = ({ onSendAudio, disabled = false, isMockMode = false }) => {
  const realAudio = useAudio();
  const mockAudio = useMockAudio();
  
  // Use mock or real audio based on mode
  const { isRecording, audioBlob, startRecording, stopRecording, resetRecording } = 
    isMockMode ? mockAudio : realAudio;
    
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleSend = () => {
    if (audioBlob) {
      onSendAudio(audioBlob);
      resetRecording();
    }
  };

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
    if (audioBlob) {
      const url = URL.createObjectURL(audioBlob);
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.onended = () => setIsPlaying(false);
      }
      return () => URL.revokeObjectURL(url);
    }
  }, [audioBlob]);

  return (
    <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
      {isMockMode && (
        <div className="flex items-center gap-2 px-2 py-1 bg-orange-100 text-orange-800 rounded text-xs">
          <TestTube className="h-3 w-3" />
          Mock Mode
        </div>
      )}
      
      {!audioBlob ? (
        <Button
          variant={isRecording ? 'danger' : 'primary'}
          onClick={isRecording ? stopRecording : startRecording}
          disabled={disabled}
          className={isMockMode ? 'ring-2 ring-orange-300' : ''}
        >
          {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          {isRecording ? 
            (isMockMode ? 'Simulating...' : 'Stop Recording') : 
            (isMockMode ? 'Simulate Recording' : 'Record Message')
          }
        </Button>
      ) : (
        <>
          <Button variant="ghost" onClick={togglePlayback}>
            {isPlaying ? <PauseCircle className="h-5 w-5" /> : <PlayCircle className="h-5 w-5" />}
          </Button>
          <div className="flex-1 text-sm text-gray-600">
            {isMockMode ? 'Mock audio generated' : 'Audio recorded'} • Click play to review
          </div>
          <Button variant="ghost" onClick={resetRecording}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button onClick={handleSend}>
            <Send className="h-4 w-4" />
            Send
          </Button>
        </>
      )}
      <audio ref={audioRef} style={{ display: 'none' }} />
    </div>
  );
};

export default AudioRecorder;