import { useState } from 'react';

const VoiceAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      setIsProcessing(true);
      // Simulate processing
      setTimeout(() => {
        setIsProcessing(false);
      }, 2000);
    } else {
      setIsListening(true);
    }
  };

  return (
    <div className="flex items-center space-x-3">
      {/* Voice Status Indicator */}
      {(isListening || isProcessing) && (
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className={`w-1 h-4 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full ${isListening ? 'animate-pulse' : ''}`}></div>
            <div className={`w-1 h-6 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full ${isListening ? 'animate-pulse' : ''} animation-delay-100`}></div>
            <div className={`w-1 h-3 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full ${isListening ? 'animate-pulse' : ''} animation-delay-200`}></div>
            <div className={`w-1 h-5 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full ${isListening ? 'animate-pulse' : ''} animation-delay-300`}></div>
          </div>
          <span className="text-sm text-gray-300">
            {isListening ? 'Listening...' : isProcessing ? 'Processing...' : ''}
          </span>
        </div>
      )}

      {/* Voice Assistant Button */}
      <button
        onClick={toggleListening}
        className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
          isListening
            ? 'bg-gradient-to-r from-red-500 to-pink-500 shadow-red-500/25 animate-pulse'
            : isProcessing
              ? 'bg-gradient-to-r from-yellow-500 to-orange-500 shadow-yellow-500/25'
              : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-blue-500/25'
        }`}
        disabled={isProcessing}
      >
        {/* Microphone Icon */}
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
          />
        </svg>

        {/* Pulsing Ring Animation */}
        {isListening && (
          <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-ping"></div>
        )}
      </button>
    </div>
  );
};

export default VoiceAssistant;