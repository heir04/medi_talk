// lib/audioUtils.js - Audio utility functions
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
  }
}