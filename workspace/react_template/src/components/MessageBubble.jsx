const MessageBubble = ({ message }) => {
  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className={`flex ${message.isAI ? 'justify-start' : 'justify-end'} animate-in slide-in-from-bottom-2 fade-in duration-300`}>
      <div className={`flex max-w-[80%] ${message.isAI ? 'flex-row' : 'flex-row-reverse'} items-end space-x-2`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          message.isAI 
            ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/25' 
            : 'bg-gradient-to-r from-gray-600 to-gray-700'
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
          <div className={`rounded-2xl px-4 py-3 shadow-lg backdrop-blur-sm border ${
            message.isAI
              ? 'bg-gradient-to-r from-blue-600/90 to-blue-700/90 border-blue-500/30 text-white shadow-blue-500/20'
              : 'bg-gradient-to-r from-gray-700/90 to-gray-800/90 border-gray-600/30 text-white shadow-gray-500/20'
          } ${message.isAI ? 'rounded-bl-md' : 'rounded-br-md'}`}>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
          </div>
          <span className="text-xs text-gray-500 mt-1 px-2">
            {formatTime(message.timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;