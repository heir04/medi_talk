'use client'

import { useState } from 'react'
import { MessageSquare, Send } from 'lucide-react'
import Button from '@/components/ui/Button'

const MockTextSimulator = ({ onSendText, disabled = false, label = "Message" }) => {
  const [text, setText] = useState('');
  
  const sampleTexts = [
    "Hello, how are you feeling today?",
    "I have been experiencing some pain in my chest.",
    "Can you describe the pain in more detail?", 
    "The pain is sharp and occurs when I breathe deeply.",
    "When did this pain start?",
    "It started about two days ago.",
    "Have you taken any medication for this?",
    "I took some ibuprofen but it didn't help much."
  ];

  const handleSendText = () => {
    if (text.trim()) {
      onSendText(text.trim());
      setText('');
    }
  };

  const handleQuickText = (quickText) => {
    setText(quickText);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendText();
    }
  };

  return (
    <div className="space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <div className="flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-blue-600" />
        <span className="text-sm font-medium text-blue-800">
          Mock Text Mode: {label}
        </span>
      </div>
      
      {/* Quick text options */}
      <div className="grid grid-cols-2 gap-2">
        {sampleTexts.slice(0, 4).map((sample, index) => (
          <button
            key={index}
            onClick={() => handleQuickText(sample)}
            className="text-left text-xs p-2 bg-white rounded border hover:bg-blue-50 transition-colors"
            disabled={disabled}
          >
            {sample}
          </button>
        ))}
      </div>
      
      {/* Custom text input */}
      <div className="flex gap-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a custom message..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          rows={2}
          disabled={disabled}
        />
        <Button
          onClick={handleSendText}
          disabled={disabled || !text.trim()}
          className="self-end"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
      
      <p className="text-xs text-blue-600">
        💡 In mock mode, text will be converted to audio for testing the API
      </p>
    </div>
  );
};

export default MockTextSimulator;
