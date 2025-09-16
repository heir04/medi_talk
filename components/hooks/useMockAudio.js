import { useState, useRef } from 'react'

// Mock audio data - a simple sine wave tone for testing
const generateMockAudioBlob = (duration = 3000) => {
  const sampleRate = 44100;
  const numSamples = Math.floor(sampleRate * (duration / 1000));
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);
  
  // WAV header
  const writeString = (offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, numSamples * 2, true);
  
  // Generate sine wave at 440Hz (A note)
  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const sample = Math.sin(2 * Math.PI * 440 * i / sampleRate) * 0.3;
    view.setInt16(offset, sample * 0x7FFF, true);
    offset += 2;
  }
  
  return new Blob([buffer], { type: 'audio/wav' });
};

const useMockAudio = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const recordingTimeoutRef = useRef(null);

  const startRecording = async () => {
    try {
      setIsRecording(true);
      
      // Simulate recording for 3 seconds
      recordingTimeoutRef.current = setTimeout(() => {
        stopRecording();
      }, 3000);
      
    } catch (error) {
      console.error('Error starting mock recording:', error);
    }
  };

  const stopRecording = () => {
    if (recordingTimeoutRef.current) {
      clearTimeout(recordingTimeoutRef.current);
    }
    
    if (isRecording) {
      // Generate mock audio blob
      const mockBlob = generateMockAudioBlob(3000);
      setAudioBlob(mockBlob);
      setIsRecording(false);
    }
  };

  const resetRecording = () => {
    if (recordingTimeoutRef.current) {
      clearTimeout(recordingTimeoutRef.current);
    }
    setAudioBlob(null);
    setIsRecording(false);
  };

  return { isRecording, audioBlob, startRecording, stopRecording, resetRecording };
};

export { useMockAudio };
