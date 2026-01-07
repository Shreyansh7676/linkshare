import { useMemo } from 'react';

const ChatMessage = ({ message, timestamp }) => {
  const formattedTime = useMemo(() => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  }, [timestamp]);

  // Function to detect and linkify URLs
  const renderMessage = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    
    return parts.map((part, index) => {
      if (urlRegex.test(part)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="group flex items-start gap-3 py-3 px-4 hover:bg-neutral-900 transition-colors rounded-xl">
      <div className="w-2 h-2 rounded-full bg-neutral-600 mt-2 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-neutral-200 leading-relaxed break-words">
          {renderMessage(message)}
        </p>
        <span className="text-xs text-neutral-500 mt-1 block">{formattedTime}</span>
      </div>
    </div>
  );
};

export default ChatMessage;
