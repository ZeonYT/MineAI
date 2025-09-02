import { useState, useRef, useEffect } from 'react';

const ChatInterface = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI assistant. How can I help you today?",
      isAI: true,
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hello! It's wonderful to meet you! 👋 I'm here to help with any questions or tasks you have. What would you like to explore together?";
    } else if (lowerMessage.includes('how are you')) {
      return "I'm doing fantastic, thank you for asking! 😊 I'm energized and ready to help you with whatever you need. How has your day been going?";
    } else if (lowerMessage.includes('what can you do') || lowerMessage.includes('help') || lowerMessage.includes('capabilities')) {
      return "I'm quite versatile! Here's what I can help you with:\n\n🧠 **Problem Solving** - Complex questions and analysis\n💻 **Coding** - Programming help and debugging\n✍️ **Writing** - Essays, emails, creative content\n🎨 **Creative Tasks** - Brainstorming and ideation\n📚 **Learning** - Explanations and tutorials\n💬 **Conversation** - Just chatting about anything!\n\nWhat specific area interests you most?";
    } else if (lowerMessage.includes('weather')) {
      return "I don't have access to real-time weather data, but I'd recommend checking:\n\n🌤️ Weather.com or AccuWeather\n📱 Your phone's built-in weather app\n🗺️ Google Weather (just search 'weather')\n\nIs there anything weather-related I can help you plan for?";
    } else if (lowerMessage.includes('time') || lowerMessage.includes('date')) {
      const now = new Date();
      return `⏰ Current time: ${now.toLocaleTimeString()}\n📅 Today's date: ${now.toLocaleDateString()}\n\nNeed help with scheduling or time management?`;
    } else if (lowerMessage.includes('joke') || lowerMessage.includes('funny')) {
      const jokes = [
        "Why don't scientists trust atoms? Because they make up everything! ⚛️",
        "Why did the scarecrow win an award? He was outstanding in his field! 🌾",
        "Why don't eggs tell jokes? They'd crack each other up! 🥚",
        "What do you call a fake noodle? An impasta! 🍝",
        "Why did the math book look so sad? Because it had too many problems! 📚"
      ];
      return jokes[Math.floor(Math.random() * jokes.length)] + "\n\nWant to hear another one? 😄";
    } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      return "You're absolutely welcome! 🙏 It's my pleasure to help. Feel free to ask me anything else - I'm here whenever you need assistance!";
    } else if (lowerMessage.includes('code') || lowerMessage.includes('programming')) {
      return "I love helping with coding! 💻 I can assist with:\n\n🐍 Python, JavaScript, React, Node.js\n🌐 HTML, CSS, web development\n🔧 Debugging and optimization\n📖 Code explanations and best practices\n🏗️ Architecture and design patterns\n\nWhat programming challenge are you working on?";
    } else if (lowerMessage.includes('creative') || lowerMessage.includes('story') || lowerMessage.includes('write')) {
      return "I'd love to help with creative projects! ✨ I can assist with:\n\n📝 Creative writing and storytelling\n🎭 Character development\n💡 Brainstorming ideas\n📖 Plot development\n✍️ Editing and feedback\n🎨 Creative concepts\n\nWhat kind of creative project are you working on?";
    } else {
      const responses = [
        "That's a fascinating topic! 🤔 Let me share some thoughts on that.",
        "Great question! I'd love to dive deeper into this with you. 💭",
        "Interesting perspective! Here's what I think about that topic:",
        "I'm excited to explore this with you! 🚀 Let me break this down:",
        "That's definitely worth discussing! Here's my take on it:",
        "Excellent point! Let me provide some insights on this:",
        "I appreciate you bringing this up! 🌟 Here's how I see it:",
        "That's a thoughtful question! Let me give you a comprehensive answer:",
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      return `${randomResponse}\n\nCould you provide a bit more context about what specifically interests you? That way I can give you a more detailed and helpful response! 😊`;
    }
  };

  const handleSendMessage = async (text) => {
    if (!text.trim() || isTyping) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: text.trim(),
      isAI: false,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time with more realistic delay
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: generateAIResponse(text),
        isAI: true,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200); // Random delay between 0.8-2 seconds
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const clearChat = () => {
    setMessages([{
      id: 1,
      text: "Chat cleared! How can I help you today?",
      isAI: true,
      timestamp: new Date()
    }]);
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const themeClasses = isDarkMode 
    ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900'
    : 'bg-gradient-to-br from-gray-100 via-white to-gray-200';

  const headerClasses = isDarkMode 
    ? 'bg-black/80 backdrop-blur-md border-b border-gray-800/50'
    : 'bg-white/80 backdrop-blur-md border-b border-gray-300/50';

  const inputClasses = isDarkMode
    ? 'bg-gray-800/50 border-gray-700/50 text-white placeholder-gray-400'
    : 'bg-white/50 border-gray-300/50 text-gray-900 placeholder-gray-500';

  return (
    <div className={`flex flex-col h-screen ${themeClasses} transition-all duration-500`}>
      {/* Header */}
      <div className={`${headerClasses} p-4 flex-shrink-0`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25 animate-pulse">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h1 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                AI Assistant
              </h1>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {isTyping ? 'Typing...' : 'Always here to help'}
              </p>
            </div>
          </div>
          
          {/* Header Controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gray-800/50 hover:bg-gray-700/50 text-yellow-400' 
                  : 'bg-gray-200/50 hover:bg-gray-300/50 text-gray-700'
              }`}
              title="Toggle theme"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button
              onClick={clearChat}
              className={`p-2 rounded-xl transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gray-800/50 hover:bg-gray-700/50 text-gray-400 hover:text-white' 
                  : 'bg-gray-200/50 hover:bg-gray-300/50 text-gray-600 hover:text-gray-900'
              }`}
              title="Clear chat"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.isAI ? 'justify-start' : 'justify-end'} animate-in slide-in-from-bottom-2 fade-in duration-500`}>
            <div className={`flex max-w-[85%] ${message.isAI ? 'flex-row' : 'flex-row-reverse'} items-end space-x-2`}>
              {/* Avatar */}
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.isAI 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/25' 
                  : isDarkMode
                    ? 'bg-gradient-to-r from-gray-600 to-gray-700'
                    : 'bg-gradient-to-r from-gray-400 to-gray-500'
              }`}>
                {message.isAI ? (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
              </div>

              {/* Message Content */}
              <div className={`flex flex-col ${message.isAI ? 'items-start' : 'items-end'}`}>
                <div className={`rounded-2xl px-4 py-3 shadow-lg backdrop-blur-sm border transition-all duration-300 hover:shadow-xl ${
                  message.isAI
                    ? 'bg-gradient-to-r from-blue-600/90 to-blue-700/90 border-blue-500/30 text-white shadow-blue-500/20 hover:shadow-blue-500/30'
                    : isDarkMode
                      ? 'bg-gradient-to-r from-gray-700/90 to-gray-800/90 border-gray-600/30 text-white shadow-gray-500/20 hover:shadow-gray-500/30'
                      : 'bg-gradient-to-r from-gray-300/90 to-gray-400/90 border-gray-400/30 text-gray-900 shadow-gray-400/20 hover:shadow-gray-400/30'
                } ${message.isAI ? 'rounded-bl-md' : 'rounded-br-md'}`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                </div>
                <span className={`text-xs mt-1 px-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                  {formatTime(message.timestamp)}
                </span>
              </div>
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start animate-in slide-in-from-bottom-2 fade-in duration-300">
            <div className="flex max-w-[85%] flex-row items-end space-x-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/25">
                <svg className="w-5 h-5 text-white animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className="bg-gradient-to-r from-blue-600/90 to-blue-700/90 border border-blue-500/30 rounded-2xl rounded-bl-md px-4 py-3 shadow-lg shadow-blue-500/20 backdrop-blur-sm">
                <div className="flex items-center space-x-1">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-white/70 text-sm ml-2">AI is thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className={`${headerClasses} p-4 flex-shrink-0`}>
        <div className="flex space-x-3 mb-3">
          <div className="flex-1 relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={isTyping ? "AI is typing..." : "Type your message... (Press Enter to send)"}
              disabled={isTyping}
              rows={1}
              className={`w-full ${inputClasses} rounded-2xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent resize-none disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300`}
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
            {inputValue.length > 0 && (
              <div className={`absolute bottom-2 right-3 text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                {inputValue.length}
              </div>
            )}
          </div>

          <button
            onClick={() => handleSendMessage(inputValue)}
            disabled={!inputValue.trim() || isTyping}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg transform hover:scale-105 ${
              !inputValue.trim() || isTyping
                ? isDarkMode 
                  ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed' 
                  : 'bg-gray-300/50 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-blue-500/25 hover:shadow-blue-500/40'
            }`}
          >
            {isTyping ? (
              <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            )}
          </button>
        </div>

        {/* Enhanced Quick suggestions */}
        <div className="flex flex-wrap gap-2">
          {[
            { text: '👋 Hello!', action: 'Hello!' },
            { text: '🤖 What can you do?', action: 'What can you do?' },
            { text: '😄 Tell me a joke', action: 'Tell me a joke' },
            { text: '💻 Help with coding', action: 'Help with coding' },
            { text: '✍️ Creative writing', action: 'Help with creative writing' }
          ].map((suggestion) => (
            <button
              key={suggestion.text}
              onClick={() => !isTyping && handleSendMessage(suggestion.action)}
              disabled={isTyping}
              className={`text-xs px-3 py-2 rounded-full border transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
                isDarkMode
                  ? 'bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 hover:text-white border-gray-700/30 hover:border-gray-600/50'
                  : 'bg-gray-200/50 hover:bg-gray-300/50 text-gray-700 hover:text-gray-900 border-gray-300/30 hover:border-gray-400/50'
              }`}
            >
              {suggestion.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;