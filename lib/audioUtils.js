// Audio utility functions for handling audio operations
export const audioUtils = {
  // Convert byte array to audio blob
  bytesToAudioBlob: (byteArray) => {
    const uint8Array = new Uint8Array(byteArray)
    return new Blob([uint8Array], { type: 'audio/wav' })
  },

  // Convert byte array to audio URL
  bytesToAudioUrl: (byteArray) => {
    const blob = audioUtils.bytesToAudioBlob(byteArray)
    return URL.createObjectURL(blob)
  },

  // Play audio from byte array
  playAudioFromBytes: (byteArray) => {
    const url = audioUtils.bytesToAudioUrl(byteArray)
    const audio = new Audio(url)
    
    audio.onended = () => {
      URL.revokeObjectURL(url) // Clean up
    }
    
    return audio.play()
  },

  // Get audio duration
  getAudioDuration: (audioBlob) => {
    return new Promise((resolve) => {
      const audio = new Audio()
      audio.onloadedmetadata = () => {
        resolve(audio.duration)
      }
      audio.src = URL.createObjectURL(audioBlob)
    })
  },

  // Format duration in MM:SS format
  formatDuration: (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  },

  // Convert audio file to base64
  audioToBase64: (audioBlob) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        const base64 = reader.result.split(',')[1]
        resolve(base64)
      }
      reader.onerror = reject
      reader.readAsDataURL(audioBlob)
    })
  },

  // Check if browser supports audio recording
  isRecordingSupported: () => {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)
  },

  // Get available audio devices
  getAudioDevices: async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices()
      const audioInputs = devices.filter(device => device.kind === 'audioinput')
      const audioOutputs = devices.filter(device => device.kind === 'audiooutput')
      
      return {
        inputs: audioInputs,
        outputs: audioOutputs
      }
    } catch (error) {
      console.error('Error getting audio devices:', error)
      return { inputs: [], outputs: [] }
    }
  },

  // Request microphone permission
  requestMicrophonePermission: async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.getTracks().forEach(track => track.stop()) // Stop the stream immediately
      return true
    } catch (error) {
      console.error('Microphone permission denied:', error)
      return false
    }
  }
}
