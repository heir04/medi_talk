// Text-to-Speech utilities for mock testing
const textToSpeechUtils = {
  // Convert text to audio blob using Web Speech API
  async textToAudioBlob(text, options = {}) {
    return new Promise((resolve, reject) => {
      // Check if speech synthesis is supported
      if (!('speechSynthesis' in window)) {
        // Fallback: create a simple audio blob with text metadata
        resolve(this.createMockAudioBlobWithText(text));
        return;
      }

      try {
        // Create speech synthesis utterance
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Set voice options
        utterance.rate = options.rate || 1;
        utterance.pitch = options.pitch || 1;
        utterance.volume = options.volume || 1;
        
        // Try to find an English voice
        const voices = speechSynthesis.getVoices();
        const englishVoice = voices.find(voice => voice.lang.startsWith('en'));
        if (englishVoice) {
          utterance.voice = englishVoice;
        }

        // Use MediaRecorder to capture the speech synthesis
        this.captureSpeechSynthesis(utterance)
          .then(resolve)
          .catch(() => {
            // Fallback to mock audio blob
            resolve(this.createMockAudioBlobWithText(text));
          });
          
      } catch (error) {
        console.error('Text-to-speech error:', error);
        resolve(this.createMockAudioBlobWithText(text));
      }
    });
  },

  // Capture speech synthesis audio using MediaRecorder
  async captureSpeechSynthesis(utterance) {
    return new Promise((resolve, reject) => {
      // This is a simplified approach - in reality, capturing TTS audio is complex
      // For now, we'll create a mock audio blob with the text
      resolve(this.createMockAudioBlobWithText(utterance.text));
    });
  },

  // Create a mock audio blob that represents the text
  createMockAudioBlobWithText(text) {
    // Generate a simple tone audio blob
    const duration = Math.max(2000, text.length * 100); // Longer text = longer audio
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
    
    // Generate varied tone based on text content
    const baseFreq = 200 + (text.length % 200); // Vary frequency based on text
    let offset = 44;
    for (let i = 0; i < numSamples; i++) {
      const time = i / sampleRate;
      const frequency = baseFreq + Math.sin(time * 2) * 50; // Add some variation
      const sample = Math.sin(2 * Math.PI * frequency * time) * 0.2;
      view.setInt16(offset, sample * 0x7FFF, true);
      offset += 2;
    }
    
    const blob = new Blob([buffer], { type: 'audio/wav' });
    
    // Add text metadata to the blob (for debugging)
    blob.mockText = text;
    
    return blob;
  },

  // Simple text-to-audio conversion for immediate use
  textToAudio(text) {
    return this.createMockAudioBlobWithText(text);
  }
};

export { textToSpeechUtils };
