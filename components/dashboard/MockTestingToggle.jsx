'use client'

import { useState, useEffect } from 'react'
import { TestTube, Mic } from 'lucide-react'
import Button from '@/components/ui/Button'

const MockTestingToggle = ({ onToggle }) => {
  const [isMockMode, setIsMockMode] = useState(false);

  // Check localStorage for saved preference
  useEffect(() => {
    const savedMode = localStorage.getItem('audio-mock-mode');
    if (savedMode === 'true') {
      setIsMockMode(true);
      onToggle(true);
    }
  }, [onToggle]);

  const handleToggle = () => {
    const newMode = !isMockMode;
    setIsMockMode(newMode);
    localStorage.setItem('audio-mock-mode', newMode.toString());
    onToggle(newMode);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        onClick={handleToggle}
        variant={isMockMode ? 'primary' : 'secondary'}
        className={`flex items-center gap-2 shadow-lg ${
          isMockMode ? 'bg-orange-600 hover:bg-orange-700' : ''
        }`}
      >
        {isMockMode ? (
          <>
            <TestTube className="h-4 w-4" />
            Mock Mode ON
          </>
        ) : (
          <>
            <Mic className="h-4 w-4" />
            Real Audio
          </>
        )}
      </Button>
      
      {isMockMode && (
        <div className="absolute bottom-full right-0 mb-2 p-2 bg-orange-100 border border-orange-200 rounded-lg shadow-lg max-w-xs">
          <p className="text-xs text-orange-800">
            🧪 Mock testing mode active. Audio recording will be simulated.
          </p>
        </div>
      )}
    </div>
  );
};

export default MockTestingToggle;
